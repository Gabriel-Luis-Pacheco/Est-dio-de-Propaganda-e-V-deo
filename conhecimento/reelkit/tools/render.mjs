// Renderer da V8 pública: Playwright (Edge) → quadros → FFmpeg, em pedaços retomáveis.
// Herda o método do renderer anterior (render.js / tools/render-chunks.mjs): subquadros
// somados para motion blur real, grão aplicado no Node, RGB cru direto no FFmpeg.
// Diferenças: cache por hash das fontes (pedaço velho nunca entra num filme novo), um
// navegador por pedaço (pouca RAM), seek fora de ordem testado em tools/verify-determinism.mjs.
//
//   node v8-publica/tools/render.mjs --cut master --format 16x9 [--fps 60] [--draft] [--chunk 2]
//   → %TEMP%/batatalk-v8p/<cut>-<format>-<fps>[-draft]-<hash>/video.mkv (sem perdas)
import { chromium } from 'playwright';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CAPTURE_ARGS, WARMUP } from './chrome.mjs';
import { serve, REPO } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const flag = (n) => args.includes(n);
const cut = opt('--cut', 'master'), format = opt('--format', '16x9');
const draft = flag('--draft');
const fps = +opt('--fps', draft ? 30 : 60);
const chunk = +opt('--chunk', 2);
const W = format === '9x16' ? 1080 : 1920, H = format === '9x16' ? 1920 : 1080;
// recorte (ganchos e corpo dos anúncios): [from, to) do tempo do corte; o vídeo começa em 0
const winFrom = opt('--from', null) != null ? +opt('--from') : null, winTo = opt('--to', null) != null ? +opt('--to') : null;
const winTag = winFrom != null || winTo != null ? `-w${(winFrom ?? 0).toFixed(2)}_${winTo != null ? winTo.toFixed(2) : 'end'}` : '';

// ------------------------------------------------------------ hash das fontes
async function filesUnder(dir, filter) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['out', 'review', 'node_modules', 'captures'].includes(e.name)) out.push(...await filesUnder(p, filter)); }
    else if (filter(p)) out.push(p);
  }
  return out;
}
async function sourceHash() {
  const film = await filesUnder(root, (p) => /\.(js|mjs|css|html|json|wav)$/.test(p) && !p.includes(`${path.sep}tools${path.sep}`) && !p.includes(`${path.sep}audio${path.sep}out`));
  // V8P_HASH_SCOPE=film: só as fontes do filme. Para quando outra sessão edita o app ao mesmo tempo
  // (app.js, onboarding…) e cada edição abortaria o render; o palco usa só practice-v2 e o cenário.
  const filmOnly = process.env.V8P_HASH_SCOPE === 'film';
  const product = filmOnly ? [] : (await readdir(REPO)).filter((f) => /\.(js|css)$/.test(f)).map((f) => path.join(REPO, f));
  const assets = filmOnly ? [] : await filesUnder(path.join(REPO, 'assets', 'interiors'), () => true);
  const h = createHash('sha256');
  // V8P_HASH_IGNORE=<regex>: deixa fora do hash arquivos de OUTRO corte que outra sessão está editando ao mesmo tempo
  // (05/11: a sessão do corte "numeros" mexia em vozes e .bak e abortava o render do "tipos").
  const ign = process.env.V8P_HASH_IGNORE ? new RegExp(process.env.V8P_HASH_IGNORE) : null;
  for (const f of [...film, ...product, ...assets].sort()) { if (ign && ign.test(f.split(path.sep).join('/'))) continue; h.update(path.relative(REPO, f)); h.update(await readFile(f)); }
  h.update(`${cut}|${format}|${fps}|${draft}|v1`);
  return h.digest('hex').slice(0, 12);
}
const hash = await sourceHash();
const cacheRoot = process.env.V8P_CACHE || path.join(os.tmpdir(), 'batatalk-v8p');
const dir = path.join(cacheRoot, `${cut}-${format}-${fps}${draft ? '-draft' : ''}${winTag}-${hash}`);
await mkdir(dir, { recursive: true });
console.log(`render ${cut} ${format} ${fps} fps${draft ? ' (rascunho, sem blur)' : ''} · fontes ${hash} · cache ${dir}`);

// ------------------------------------------------------------ grão (multiplicativo, como no renderer anterior)
const GRAIN = draft ? 0 : 0.035;
let grain = null;
if (GRAIN) {
  const tile = await sharp(path.join(REPO, 'batatalk-launch-video', 'src', 'assets', 'grain.png')).greyscale().raw().toBuffer({ resolveWithObject: true });
  grain = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) grain[y * W + x] = 1 - GRAIN + (GRAIN * tile.data[(y % tile.info.height) * tile.info.width + (x % tile.info.width)]) / 255;
}

function encoder(file) {
  const ff = spawn(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(fps), '-i', '-', '-c:v', 'libx264rgb', '-qp', '0', '-preset', 'ultrafast', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
  return { write: (b) => new Promise((r) => (ff.stdin.write(b) ? r() : ff.stdin.once('drain', r))), end: async () => { ff.stdin.end(); await closed; } };
}

const srv = await serve();
// vigia: um pedaço que trava (página que não responde) é fechado e refeito, em vez de
// prender a fila inteira. O limite é folgado: o pior pedaço real leva poucos minutos.
const CHUNK_TIMEOUT = +(process.env.V8P_CHUNK_TIMEOUT || 20 * 60 * 1000);
let current = null;
function withWatchdog(i, a, b, file) {
  let timer;
  const job = renderChunk(i, a, b, file);
  job.catch(() => {});
  const stall = new Promise((_, rej) => { timer = setTimeout(() => { current?.close().catch(() => {}); rej(new Error(`pedaço ${i} travou (> ${Math.round(CHUNK_TIMEOUT / 60000)} min)`)); }, CHUNK_TIMEOUT); });
  return Promise.race([job, stall]).finally(() => clearTimeout(timer));
}
async function renderChunk(i, a, b, file) {
  const browser = await chromium.launch({ channel: 'msedge', headless: true, args: [...CAPTURE_ARGS, '--renderer-process-limit=2'] });
  current = browser;
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded', timeout: 180000 });
    await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 180000 });
    const err = await page.evaluate(() => window.__filmError);
    if (err) throw new Error(err);
    const duration = await page.evaluate(async (from) => { await window.__film.ready({ from }); return window.__film.duration; }, a);
    const cdp = await page.context().newCDPSession(page);
    const enc = encoder(file);
    const acc = new Float32Array(W * H * 3);
    const f0 = Math.round(a * fps), f1 = Math.min(Math.round(b * fps), Math.round(endT * fps));
    for (let f = f0; f < f1; f++) {
      const got = draft ? 1 : await page.evaluate((t) => window.__film.samples(t), f / fps);
      const [n, shut] = Array.isArray(got) ? got : [got, 0.5];
      acc.fill(0);
      for (let k = 0; k < n; k++) {
        const t = (f + (n > 1 ? shut * ((k + 0.5) / n - 0.5) : 0)) / fps;
        await page.evaluate((x) => window.__film.seek(x), Math.max(0, t));
        // quadro de aquecimento (8×8, descartado): o primeiro quadro composto depois de uma mudança
        // grande de escala pode sair com máscara de canto ou bloco ainda não rasterizado (canto
        // preto em portas e cartões); o segundo sai completo — tools/verify-determinism.mjs
        await cdp.send('Page.captureScreenshot', WARMUP);
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
        const { data } = await sharp(Buffer.from(shot.data, 'base64')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        for (let p = 0; p < data.length; p++) acc[p] += data[p];
      }
      const frame = Buffer.allocUnsafe(W * H * 3);
      if (grain) for (let p = 0, q = 0; p < W * H; p++, q += 3) { const m = grain[p] / n; frame[q] = Math.min(255, acc[q] * m + 0.5); frame[q + 1] = Math.min(255, acc[q + 1] * m + 0.5); frame[q + 2] = Math.min(255, acc[q + 2] * m + 0.5); }
      else for (let p = 0; p < frame.length; p++) frame[p] = Math.min(255, acc[p] / n + 0.5);
      await enc.write(frame);
    }
    await enc.end();
    if (errors.length) console.warn(`  pedaço ${i}: avisos da página`, [...new Set(errors)].slice(0, 5));
    return { duration, frames: f1 - f0 };
  } finally { current = null; await browser.close().catch(() => {}); }
}

// duração (abre uma vez, barato)
const probe = await chromium.launch({ channel: 'msedge', headless: true, args: CAPTURE_ARGS });
const pp = await probe.newPage({ viewport: { width: W, height: H } });
await pp.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded' });
await pp.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 180000 });
const bootError = await pp.evaluate(() => window.__filmError);
if (bootError) { console.error(`o filme não subiu: ${bootError}`); process.exit(1); }
const fullDuration = await pp.evaluate(() => window.__film.duration);
await probe.close();
const startT = winFrom ?? 0, endT = Math.min(fullDuration, winTo ?? fullDuration);
const duration = endT - startT;
const totalFrames = Math.round(duration * fps);
const chunks = [];
for (let a = startT, i = 0; a < endT - 1e-6; a += chunk, i++) chunks.push([i, a, Math.min(endT, a + chunk)]);
await writeFile(path.join(dir, 'job.json'), JSON.stringify({ cut, format, fps, draft, hash, duration, from: startT, to: endT, fullDuration, totalFrames, chunk, started: new Date().toISOString() }, null, 1));
const t0 = Date.now();
for (const [i, a, b] of chunks) {
  const file = path.join(dir, `c${String(i).padStart(3, '0')}.mkv`);
  if (existsSync(file) && (await stat(file)).size > 1000) { console.log(`  pedaço ${i} (${a.toFixed(1)}–${b.toFixed(1)} s) já pronto`); continue; }
  // cada pedaço carrega as fontes do disco: se alguém mexeu nelas no meio do render, o vídeo
  // misturaria duas versões dentro da pasta de um hash só — para aqui em vez disso
  if ((await sourceHash()) !== hash) throw new Error(`as fontes do filme mudaram durante o render (hash ${hash}); rode de novo para começar uma pasta nova`);
  for (let attempt = 1; ; attempt++) {
    const s = Date.now();
    try {
      const r = await withWatchdog(i, a, b, file + '.part.mkv');
      await rename(file + '.part.mkv', file);
      const done = chunks.filter(([k]) => existsSync(path.join(dir, `c${String(k).padStart(3, '0')}.mkv`))).length;
      console.log(`  pedaço ${i} (${a.toFixed(1)}–${b.toFixed(1)} s): ${r.frames} quadros em ${((Date.now() - s) / 1000).toFixed(0)} s · ${done}/${chunks.length}`);
      break;
    } catch (e) {
      await rm(file + '.part.mkv', { force: true });
      console.log(`  pedaço ${i} falhou (tentativa ${attempt}): ${e.message.split('\n')[0]}`);
      if (attempt >= 4) throw e;
    }
  }
}
const list = path.join(dir, 'list.txt');
await writeFile(list, chunks.map(([i]) => `file '${path.join(dir, `c${String(i).padStart(3, '0')}.mkv`).replace(/\\/g, '/')}'`).join('\n'));
const video = path.join(dir, 'video.mkv');
await new Promise((res, rej) => spawn(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', video], { stdio: 'inherit' }).on('close', (c) => (c === 0 ? res() : rej(new Error('concat')))));
await srv.close();
console.log(`vídeo: ${video} (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
await writeFile(path.join(dir, 'done.json'), JSON.stringify({ video, finished: new Date().toISOString() }, null, 1));
