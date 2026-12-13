// Contrato de tempo do renderer próprio: o mesmo t precisa dar o MESMO quadro, venha
// o seek em ordem, fora de ordem, repetido ou numa página nova (como um pedaço retomado).
//   node v8-publica/tools/verify-determinism.mjs --cut master --format 16x9
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CAPTURE_ARGS, WARMUP } from './chrome.mjs';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const cut = opt('--cut', 'master'), format = opt('--format', '16x9');
const W = format === '9x16' ? 1080 : 1920, H = format === '9x16' ? 1920 : 1080;
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: CAPTURE_ARGS });
async function open() {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 180000 });
  await page.evaluate(() => window.__film.ready());
  const cdp = await page.context().newCDPSession(page);
  const shot = async (t) => {
    // mesmo protocolo do render (tools/render.mjs): seek e captura direta
    await page.evaluate((x) => window.__film.seek(x), t);
    await cdp.send('Page.captureScreenshot', WARMUP);   // mesmo aquecimento do render (chrome.mjs)
    const png = Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'png' })).data, 'base64');
    return { hash: createHash('sha1').update(png).digest('hex').slice(0, 16), raw: await sharp(png).removeAlpha().raw().toBuffer() };
  };
  return { page, shot };
}
// Igualdade de bytes é o ideal, mas o rasterizador do Chromium (Skia por blocos, sem GPU)
// pontilha gradientes e sombras conforme a origem do bloco, que depende do que foi pintado
// antes: sobra ruído de 1–5 níveis (de 255) em áreas grandes. Isso some sob o grão do render
// (±4,5 níveis) e o H.264. Conteúdo errado (elemento fora do lugar, palco desatualizado) dá
// dezenas a centenas de níveis em centenas de pixels. Critério declarado: no máximo 16 pixels
// acima de 8 níveis (serrilhado de borda isolado) e PSNR ≥ 45 dB.
const TOL = { levels: 8, maxPixelsAbove: 16, minPsnr: 45 };
function compare(a, b) {
  let n = 0, max = 0, se = 0, above = 0, x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let i = 0; i < a.length; i += 3) {
    const d0 = a[i] - b[i], d1 = a[i + 1] - b[i + 1], d2 = a[i + 2] - b[i + 2]; se += d0 * d0 + d1 * d1 + d2 * d2;
    const m = Math.max(Math.abs(d0), Math.abs(d1), Math.abs(d2));
    if (m) { n++; if (m > max) max = m; if (m > TOL.levels) { above++; const p = i / 3, x = p % W, y = (p - x) / W; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } }
  }
  const mse = se / a.length;
  return { pixels: n, above, share: n / (a.length / 3), maxLevels: max, psnr: mse ? +(10 * Math.log10(255 * 255 / mse)).toFixed(1) : Infinity, box: above ? [x0, y0, x1, y1] : null };
}
// quando falha, guarda o trecho divergente lado a lado (ampliado) para ver O QUE mudou
async function saveFailCrop(t, a, b, box) {
  const pad = 40, l = Math.max(0, box[0] - pad), tp = Math.max(0, box[1] - pad), w = Math.min(W - l, box[2] - box[0] + 1 + 2 * pad), h = Math.min(H - tp, box[3] - box[1] + 1 + 2 * pad);
  const crop = (raw) => sharp(raw, { raw: { width: W, height: H, channels: 3 } }).extract({ left: l, top: tp, width: w, height: h }).resize(Math.min(600, w * 3), null, { kernel: 'nearest' }).png().toBuffer();
  const [ca, cb] = await Promise.all([crop(a), crop(b)]);
  const m = await sharp(ca).metadata();
  const file = path.join(here, '..', 'review', 'qc', `determinism-fail-${cut}-${format}-${t}.png`);
  await sharp({ create: { width: m.width * 2 + 8, height: m.height, channels: 3, background: '#d0312d' } }).composite([{ input: ca, left: 0, top: 0 }, { input: cb, left: m.width + 8, top: 0 }]).png().toFile(file);
  console.log(`  recorte da divergência em t=${t}: x ${box[0]}–${box[2]}, y ${box[1]}–${box[3]} → ${path.relative(process.cwd(), file)}`);
}
const A = await open();
const dur = await A.page.evaluate(() => window.__film.duration);
const times = [0.4, 2.9, 5.6, 7.4, 10.2, 12.3, 15.8, 19.4, 23.9, 26.2, dur - 1.2].filter((t) => t < dur);
const forward = {}; for (const t of times) forward[t] = await A.shot(t);
const backward = {}; for (const t of [...times].reverse()) backward[t] = await A.shot(t);
const B = await open();   // página nova = pedaço retomado
const fresh = {}; for (const t of [times[5], times[1], times[8], times[0], times[3]]) fresh[t] = await B.shot(t);
const rows = times.map((t) => {
  const vsBack = compare(forward[t].raw, backward[t].raw), vsFresh = fresh[t] ? compare(forward[t].raw, fresh[t].raw) : null;
  const worst = [vsBack, vsFresh].filter(Boolean).reduce((w, c) => ({ maxLevels: Math.max(w.maxLevels, c.maxLevels), above: Math.max(w.above, c.above), share: Math.max(w.share, c.share), pixels: Math.max(w.pixels, c.pixels), psnr: Math.min(w.psnr, c.psnr) }), { maxLevels: 0, above: 0, share: 0, pixels: 0, psnr: Infinity });
  const identical = forward[t].hash === backward[t].hash && (!fresh[t] || fresh[t].hash === forward[t].hash);
  const bad = [[vsBack, backward[t]], [vsFresh, fresh[t]]].find(([c]) => c && c.above > TOL.maxPixelsAbove);
  return { t: +t.toFixed(3), identical, worst, pass: worst.above <= TOL.maxPixelsAbove && worst.psnr >= TOL.minPsnr, bad };
});
await mkdir(path.join(here, '..', 'review', 'qc'), { recursive: true });
for (const r of rows) if (r.bad) await saveFailCrop(r.t, forward[r.t].raw, r.bad[1].raw, r.bad[0].box);
for (const r of rows) delete r.bad;
const pass = rows.every((r) => r.pass);
for (const r of rows) console.log(`${r.pass ? 'PASS' : 'FAIL'} t=${r.t.toFixed(2)}  ${r.identical ? 'bytes idênticos' : `${r.worst.pixels} px diferem (${r.worst.above} acima de ${TOL.levels} níveis; máx ${r.worst.maxLevels}), PSNR ${r.worst.psnr} dB`}`);
await mkdir(path.join(here, '..', 'review', 'qc'), { recursive: true });
await writeFile(path.join(here, '..', 'review', 'qc', `determinism-${cut}-${format}.json`), JSON.stringify({ cut, format, date: new Date().toISOString(), tolerance: TOL, pass, rows }, null, 1));
console.log(pass ? `PASS: mesmo quadro em ordem, fora de ordem e em página nova (≤ ${TOL.maxPixelsAbove} px acima de ${TOL.levels} níveis e PSNR ≥ ${TOL.minPsnr} dB).` : 'FAIL: há quadros que dependem da ordem do seek além da tolerância.');
await browser.close(); await srv.close();
process.exit(pass ? 0 : 1);
