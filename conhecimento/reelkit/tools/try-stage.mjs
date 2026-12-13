// Abre o palco da prática (stage.html) sozinho e fotografa alguns estados, para
// conferir a fidelidade com as capturas do app (captures/product/).
//   node v8-publica/tools/try-stage.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'review', 'stage');
await mkdir(out, { recursive: true });
const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-gpu', '--force-color-profile=srgb'] });
for (const [w, h, sc, tag] of (process.env.VPS ? JSON.parse(process.env.VPS) : [[1280, 720, 1.5, "desktop"], [390, 693, 2.77, "mobile"]])) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: sc });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', (r) => errors.push('FAILED ' + r.url()));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/stage.html?ci=1&pi=0&turn=3`, { waitUntil: 'domcontentloaded' });
  const info = await page.evaluate(() => window.__stageReady);
  console.log(tag, JSON.stringify(info).slice(0, 300));
  const states = {
    a: { t: 1, phase: 'listening', spoken: 'For here or to go?', hintsShown: 0, voiceLevel: 0.2, guideSay: 'Sua vez. Se travar, toque em “Preciso de ajuda”.', npc: { pose: 'listen', expr: 'listening' }, status: 'Fale em inglês, do seu jeito.' },
    b: { t: 6, phase: 'listening', spoken: 'For here or to go?', hintsShown: 1, voiceLevel: 0.1, guideSay: 'Sua vez. Se travar, toque em “Preciso de ajuda”.', npc: { pose: 'wait', expr: 'smallSmile' }, status: 'Fale em inglês, do seu jeito.' },
    c: { t: 11, phase: 'speaking', spoken: 'Perfect. Coming right up!', hintsShown: 1, said: 'To go, please.', chip: 'Entendido', guideSay: 'Boa! Sora entendeu.', beatsDone: 4, npc: { pose: 'speak', expr: 'speaking' } },
    d: { t: 22, phase: 'speaking', result: 1, resultPop: 1 },
  };
  for (const [k, st] of Object.entries(states)) {
    await page.evaluate((d) => window.__stage.frame(d), st);
    await page.screenshot({ path: path.join(out, `${tag}-${k}.png`) });
  }
  console.log(tag, 'errors:', errors.length ? errors.slice(0, 8) : 'none');
  await page.close();
}
await browser.close();
await srv.close();
