// Quadros do filme em tempos escolhidos (revisão rápida de composição — não é prova
// de ritmo, voz ou sincronismo; isso só o MP4 mostra).
//   node v8-publica/tools/stills.mjs --cut master --format 16x9 1.0 3.2 6.5 …
//   node v8-publica/tools/stills.mjs --cut master --format 9x16 --every 2 [--sheet]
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
const flags = new Set(args.filter((a) => a.startsWith('--')));
const cut = opt('--cut', 'master'), format = opt('--format', '16x9');
const out = path.resolve(opt('--out', path.join(here, '..', 'review', 'stills')));
await mkdir(out, { recursive: true });
const times = args.filter((a, i) => /^\d+(\.\d+)?$/.test(a) && !['--every', '--scale'].includes(args[i - 1])).map(Number);
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: CAPTURE_ARGS });
const W = format === '9x16' ? 1080 : 1920, H = format === '9x16' ? 1920 : 1080;
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded', timeout: 120000 });
await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 120000 });
const bootErr = await page.evaluate(() => window.__filmError);
if (bootErr) { console.error(bootErr); process.exit(1); }
await page.evaluate(() => window.__film.ready());
const { duration, cues } = await page.evaluate(() => ({ duration: window.__film.duration, cues: window.__film.cues }));
console.log(`${cut} ${format}: ${duration.toFixed(2)} s`);
if (flags.has('--cues')) console.log(JSON.stringify(cues, (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v)));
const every = opt('--every', null);
const list = times.length ? times : every ? Array.from({ length: Math.floor(duration / +every) + 1 }, (_, i) => +(i * +every).toFixed(2)) : [0];
const files = [];
for (const t of list) {
  await page.evaluate((x) => window.__film.seek(x), t);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const file = path.join(out, `${cut}-${format}-${t.toFixed(2).padStart(5, '0')}.png`);
  await page.screenshot({ path: file });
  files.push([t, file]);
}
console.log(`${files.length} quadros em ${out}`);
if (errors.length) console.log('ERROS:', [...new Set(errors)].slice(0, 12));
if (flags.has('--sheet')) {
  const cols = format === '9x16' ? 6 : 4, tw = format === '9x16' ? 270 : 480, th = Math.round(tw * H / W);
  const rows = Math.ceil(files.length / cols);
  const comp = await Promise.all(files.map(async ([t, f], i) => ({ input: await sharp(f).resize(tw, th).toBuffer(), left: (i % cols) * tw, top: Math.floor(i / cols) * (th + 26) + 26 })));
  const labels = files.map(([t], i) => ({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="26"><rect width="100%" height="100%" fill="#14241c"/><text x="8" y="18" font-family="Arial" font-size="15" fill="#fffdf7">${t.toFixed(2)} s</text></svg>`), left: (i % cols) * tw, top: Math.floor(i / cols) * (th + 26) }));
  const sheet = path.join(out, `${cut}-${format}-sheet.jpg`);
  await sharp({ create: { width: cols * tw, height: rows * (th + 26), channels: 3, background: '#14241c' } }).composite([...comp, ...labels]).jpeg({ quality: 82 }).toFile(sheet);
  console.log('folha:', sheet);
}
await browser.close(); await srv.close();
