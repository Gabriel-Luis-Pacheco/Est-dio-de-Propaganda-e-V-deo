// Mede onde ficam as peças da prática (palco real) em cada viewport do filme,
// para o enquadramento da câmera e a âncora da onda.  node v8-publica/tools/stage-rects.mjs
import { chromium } from 'playwright';
import { serve } from './serve.mjs';

const srv = await serve();
const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-gpu'] });
const SEL = ['.pv2-top', '.pv2-line', '.pv2-line figcaption', '.pv2-caption', '.pv2-stage [data-npc]', '.pv2-stage [data-npc] svg', '.pv2-you', '.pv2-guide', '.pv2-guide__tato', '.pv2-guide__bubble', '.pv2-dock', '.pv2-goal', '.pv2-hint', '.pv2-mic', '[data-practice-help]', '.pv2-said', '.pv2-result__card'];
const VPS = process.env.VPS ? JSON.parse(process.env.VPS) : [[1280, 880], [390, 693]];
for (const [w, h] of VPS) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(`${srv.url}/batatalk-launch-video/v8-publica/stage.html?ci=${process.env.CI ?? 1}&pi=${process.env.PI ?? 0}&turn=3`, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => window.__stageReady);
  for (const [tag, d] of Object.entries({
    closed: { phase: 'listening', spoken: 'For here or to go?', hintsShown: 0, guideSay: 'Sua vez.', npc: { pose: 'listen', expr: 'listening' } },
    help1: { phase: 'listening', spoken: 'For here or to go?', hintsShown: 1, guideSay: 'Sua vez.', npc: { pose: 'listen', expr: 'listening' } },
    answered: { phase: 'speaking', spoken: 'Perfect. Coming right up!', hintsShown: 1, said: 'To go, please.', chip: 'Entendido', guideSay: 'Boa! Sora entendeu.', npc: { pose: 'speak', expr: 'speaking' } },
    result: { phase: 'speaking', result: 1, resultPop: 1 },
  })) {
    await page.evaluate((x) => window.__stage.frame(x), d);
    const rects = await page.evaluate((sels) => Object.fromEntries(sels.map((s) => { const el = document.querySelector(s); if (!el) return [s, null]; const r = el.getBoundingClientRect(); return [s, [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]]; })), SEL);
    console.log(`\n${w}x${h} ${tag}`);
    for (const [s, r] of Object.entries(rects)) if (r) console.log(`  ${s.padEnd(28)} x${r[0]} y${r[1]} w${r[2]} h${r[3]}`);
  }
  await page.close();
}
await browser.close(); await srv.close();
