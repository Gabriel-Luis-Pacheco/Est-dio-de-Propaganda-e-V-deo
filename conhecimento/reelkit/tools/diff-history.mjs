// Diagnóstico do contrato de tempo: o quadro em t numa página nova (primeira visita) contra
// o MESMO t depois de visitar outros tempos. Mostra onde os pixels mudam.
//   node v8-publica/tools/diff-history.mjs --cut master --format 16x9 --t 12.3 --via 15.8,26.2
// → review/qc/diff-<cut>-<format>-<t>.png (primeira | depois | diferença ×8)
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { CAPTURE_ARGS } from './chrome.mjs';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const cut = opt('--cut', 'master'), format = opt('--format', '16x9'), t = +opt('--t', 12.3), via = opt('--via', '15.8').split(',').map(Number), pre = (opt('--pre', '') || '').split(',').filter(Boolean).map(Number);
const W = format === '9x16' ? 1080 : 1920, H = format === '9x16' ? 1920 : 1080;
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: CAPTURE_ARGS });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 180000 });
await page.evaluate(() => window.__film.ready());
const cdp = await page.context().newCDPSession(page);
const shot = async (x) => { await page.evaluate((v) => window.__film.seek(v), x); return Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'); };
for (const v of pre) await shot(v);   // seeks antes da 1ª captura (reproduz a ordem de um teste)
const first = await shot(t);
for (const v of via) await shot(v);
const after = await shot(t);
await browser.close(); await srv.close();
const [a, b] = await Promise.all([sharp(first).removeAlpha().raw().toBuffer(), sharp(after).removeAlpha().raw().toBuffer()]);
const d = Buffer.alloc(a.length);
let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0, maxd = 0, mx = 0, my = 0, big = 0;
for (let i = 0; i < a.length; i += 3) {
  const m = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
  d[i] = d[i + 1] = d[i + 2] = Math.min(255, m * 8);
  if (m > 0) { n++; if (m > 16) big++; if (m > maxd) { maxd = m; mx = (i / 3) % W; my = Math.floor(i / 3 / W); } const p = i / 3, x = p % W, y = Math.floor(p / W); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
}
console.log(n ? `diferem ${n} px (máx ${maxd} níveis em ${mx},${my}; ${big} px acima de 16) em x ${x0}–${x1}, y ${y0}–${y1}` : 'idênticos');
if (n) { const cx = Math.max(0, Math.min(W - 240, mx - 120)), cy = Math.max(0, Math.min(H - 240, my - 120)); const crop = await Promise.all([first, after].map((p) => sharp(p).extract({ left: cx, top: cy, width: 240, height: 240 }).resize(480, 480, { kernel: 'nearest' }).toBuffer())); await sharp({ create: { width: 968, height: 480, channels: 3, background: '#14241c' } }).composite([{ input: crop[0], left: 0, top: 0 }, { input: crop[1], left: 488, top: 0 }]).png().toFile(path.join(here, '..', 'review', 'qc', `diff-zoom-${cut}-${format}-${t}.png`)); }
await mkdir(path.join(here, '..', 'review', 'qc'), { recursive: true });
const s = format === '9x16' ? 0.3 : 0.25, tw = Math.round(W * s), th = Math.round(H * s);
const tiles = await Promise.all([first, after, await sharp(d, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer()].map((x) => sharp(x).resize(tw, th).toBuffer()));
const out = path.join(here, '..', 'review', 'qc', `diff-${cut}-${format}-${t}.png`);
await sharp({ create: { width: tw * 3 + 16, height: th, channels: 3, background: '#14241c' } }).composite(tiles.map((input, i) => ({ input, left: i * (tw + 8), top: 0 }))).png().toFile(out);
console.log(out);
