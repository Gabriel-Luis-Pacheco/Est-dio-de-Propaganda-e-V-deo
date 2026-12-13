// Emenda dos anúncios: o corpo de A, B e C é o MESMO render (adA de H ao fim), então cada
// gancho precisa entregar a cena ao corpo sem pulo. Mede, sem motion blur:
//  · convergência — o quadro em H de B e C comparado ao de A (o que o corpo mostra);
//  · emenda — último quadro do gancho (H − 1/fps) ao lado do primeiro quadro do corpo.
//   node v8-publica/tools/ad-seam.mjs [--fps 30] [--hook 4]
// → review/qc/ad-seam.json e review/stills/ad-seam.jpg
import { chromium } from 'playwright';
import sharp from 'sharp';
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { CAPTURE_ARGS } from './chrome.mjs';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const fps = +opt('--fps', 30), H = +opt('--hook', 4);
const W = 1080, Hpx = 1920;
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: CAPTURE_ARGS });
const page = await browser.newPage({ viewport: { width: W, height: Hpx } });
const shots = {};
for (const cut of ['adA', 'adB', 'adC']) {
  await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=9x16&cut=${cut}`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 120000 });
  const err = await page.evaluate(() => window.__filmError);
  if (err) throw new Error(`${cut}: ${err}`);
  await page.evaluate(() => window.__film.ready());
  shots[cut] = {};
  for (const [k, t] of [['last', (Math.round(H * fps) - 1) / fps], ['first', H], ['after', H + 0.5]]) {
    await page.evaluate((x) => window.__film.seek(x), t);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    shots[cut][k] = await page.screenshot();
  }
}
await browser.close(); await srv.close();

const raw = async (b) => (await sharp(b).removeAlpha().raw().toBuffer());
async function diff(a, b) {
  const [x, y] = await Promise.all([raw(a), raw(b)]);
  let sum = 0, big = 0;
  for (let i = 0; i < x.length; i++) { const d = Math.abs(x[i] - y[i]); sum += d; if (d > 24) big++; }
  return { mean: +(sum / x.length).toFixed(3), changedPct: +(100 * big / x.length).toFixed(3) };
}
const report = { fps, hook: H, note: 'mean = diferença média por canal (0–255); changedPct = % de amostras com diferença > 24. Em H, B e C devem chegar a ~0 em relação a A.', convergence: {}, seam: {} };
for (const v of ['adB', 'adC']) {
  report.convergence[v] = { atH: await diff(shots[v].first, shots.adA.first), atHplus05: await diff(shots[v].after, shots.adA.after) };
}
for (const v of ['adA', 'adB', 'adC']) report.seam[v] = await diff(shots[v].last, shots.adA.first);
await mkdir(path.join(here, '..', 'review', 'qc'), { recursive: true });
await writeFile(path.join(here, '..', 'review', 'qc', 'ad-seam.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));

// tira: para cada variante, último quadro do gancho → primeiro quadro do corpo
const tw = 270, th = 480, pad = 26;
const tiles = [];
for (const [row, v] of ['adA', 'adB', 'adC'].entries()) {
  for (const [col, b] of [shots[v].last, shots.adA.first].entries()) tiles.push({ input: await sharp(b).resize(tw, th).toBuffer(), left: col * (tw + 8), top: row * (th + pad) + pad });
  tiles.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw * 2 + 8}" height="${pad}"><rect width="100%" height="100%" fill="#14241c"/><text x="8" y="18" font-family="Arial" font-size="15" fill="#fffdf7">${v} gancho ${((Math.round(H * fps) - 1) / fps).toFixed(3)} s → corpo ${H.toFixed(3)} s</text></svg>`), left: 0, top: row * (th + pad) });
}
const out = path.join(here, '..', 'review', 'stills', 'ad-seam.jpg');
await sharp({ create: { width: tw * 2 + 8, height: 3 * (th + pad), channels: 3, background: '#14241c' } }).composite(tiles).jpeg({ quality: 84 }).toFile(out);
console.log('tira:', out);
