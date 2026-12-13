// Exporta a linha do tempo de um corte (duração, cues, falas, efeitos, seções da música
// e legendas) para generated/timeline-<cut>.json — a trilha e as legendas leem daqui,
// então som e imagem saem da MESMA conta.
//   node v8-publica/tools/export-timeline.mjs --cut master [--format 16x9]
import { chromium } from 'playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const cuts = (opt('--cut', 'master')).split(',');
const format = opt('--format', '16x9');
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-gpu'] });
await mkdir(path.join(here, '..', 'generated'), { recursive: true });
for (const cut of cuts) {
  const page = await browser.newPage({ viewport: format === '9x16' ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/film.html?format=${format}&cut=${cut}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__filmReady || window.__filmError, null, { timeout: 120000 });
  const err = await page.evaluate(() => window.__filmError);
  if (err) throw new Error(err);
  await page.evaluate(() => window.__film.ready());
  const tl = await page.evaluate(() => ({ cut: window.__film.cut, format: window.__film.format, duration: window.__film.duration, cues: window.__film.cues, audio: window.__film.audio, captions: window.__film.captions, provisional: window.__film.provisional, voiceSet: window.V8_VOICES?.set, hook: window.__film.hook }));
  const file = path.join(here, '..', 'generated', `timeline-${cut}.json`);
  await writeFile(file, JSON.stringify(tl, null, 1));
  console.log(`${cut}: ${tl.duration.toFixed(2)} s, ${tl.audio.length} eventos de som, ${tl.captions.length} legendas → ${path.relative(process.cwd(), file)}`);
  await page.close();
}
await browser.close(); await srv.close();
