// Captura os estados REAIS da prática no Café Central (etapa 4: "For here or to go?")
// a partir do app local, para a matriz de verdade do produto (VERDADE-DO-PRODUTO.md)
// e como referência de fidelidade da demonstração animada da V8.
//
//   node v8-publica/tools/capture-product.mjs [--base http://localhost:4401/] [--out v8-publica/captures/product]
//
// As APIs são simuladas como no QA do próprio app (qa/verify-practice-v2.mjs):
// nenhuma conta, cobrança ou chamada de IA real acontece. O microfone é um oscilador.
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const base = opt('--base', 'http://localhost:4401/');
const out = path.resolve(opt('--out', path.join(here, '..', 'captures', 'product')));
await mkdir(out, { recursive: true });

const SESSION = '33333333-3333-3333-3333-333333333333';
const log = [];
const note = (entry) => { log.push(entry); console.log(`${entry.viewport} ${entry.state}: ${entry.file}`); };

const browser = await chromium.launch({ channel: 'msedge', headless: true, args: ['--disable-gpu', '--renderer-process-limit=1', '--force-color-profile=srgb'] });

async function run({ width, height, scale, label, mobile }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: mobile, hasTouch: mobile, colorScheme: 'light', locale: 'pt-BR' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, 'getUserMedia', { value: async () => { const c = new AudioContext(); await c.resume(); const o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination(); g.gain.value = .3; o.connect(g).connect(d); o.start(); return d.stream; } });
    localStorage.setItem('batatalk-preferences-v1', JSON.stringify({ sound: false, captions: true }));
    localStorage.setItem('batatalk-appearance-v1', JSON.stringify({ theme: 'light', scale: 'md', reduceMotion: false, contrast: false }));
  });
  // Resposta da etapa 4 como o servidor devolveria uma avaliação aprovada. A reação
  // do morador numa aula real é gerada pelo modelo; aqui fica um exemplo plausível.
  const ok = (transcript, npcResponse, nextStepIndex) => ({ transcript, source: 'model', evaluation: { category: 'VALID_LESSON_RESPONSE', understood: true, stepCompleted: true, communicationSuccess: true, feedback: { grammar: [], naturalness: [], vocabulary: [] }, npcResponse, nextStepIndex } });
  // As três primeiras etapas passam com os exemplos da própria aula; a fala seguinte
  // do morador é o prompt do catálogo (é o que o avaliador local devolve, lesson-context.js).
  const turns = [
    ok("Hi! I'm good, thanks.", 'What would you like to drink?', 1),
    ok("I'd like a latte, please.", 'Sure. What size would you like?', 2),
    ok('A medium, please.', 'For here or to go?', 3),
    ok('To go, please.', 'Perfect. One medium latte to go.', 4),
  ];
  await page.route('**/api/**', async (route) => {
    const p = new URL(route.request().url()).pathname;
    let body = {};
    if (p === '/api/me') body = { user: { id: 'fixture', name: 'Ana', goal: 2, level: 0, plan: 'free', preferences: { sound: false, captions: true } }, progress: {}, trails: [] };
    else if (p === '/api/health') body = { ai: { speech: false, transcription: true, status: 'ok' }, paidPlans: true, launchMode: 'commercial' };
    else if (p === '/api/voice/sessions') body = { id: SESSION, stage: 0, speechSig: 'fixture' };
    else if (p.endsWith('/turn')) body = turns.shift() || {};
    await route.fulfill({ json: body });
  });
  const shot = async (state, desc) => {
    await page.evaluate(async () => { const end = performance.now() + 500; while (performance.now() < end) await new Promise(requestAnimationFrame); });
    const file = `${label}-${state}.png`;
    await page.screenshot({ path: path.join(out, file) });
    const dom = await page.evaluate(() => {
      const t = (s) => document.querySelector(s)?.innerText?.trim() || null;
      const vis = (s) => { const el = document.querySelector(s); return el ? el.checkVisibility?.() ?? !el.hidden : false; };
      return {
        phase: document.querySelector('.pv2')?.dataset.voicePhase || null,
        outcome: document.querySelector('.pv2')?.dataset.outcome || null,
        where: t('.pv2-where'), who: t('.pv2-line__who'), npcState: t('[data-v2-npc-state]'),
        caption: t('[data-voice-caption]'), said: vis('[data-voice-said]') ? t('[data-voice-said]') : null,
        goal: t('[data-v2-goal]'), hintButton: t('[data-voice-action="hint"] span'),
        ladder: vis('[data-practice-help]') ? [...document.querySelectorAll('[data-hint-ladder] li')].map((li) => li.innerText.trim().replace(/\s+/g, ' ')) : [],
        guide: t('[data-v2-guide-say]'), chip: vis('[data-v2-chip]') ? t('[data-v2-chip]') : null,
        mainLabel: t('[data-voice-main-label]'), status: t('[data-voice-status]'),
      };
    });
    note({ viewport: `${width}x${height}@${scale}`, state, desc, file, dom });
  };

  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__batatalk?.enterApp, null, { timeout: 60000 });
  await page.evaluate(() => window.__batatalk.enterApp({ goal: 2, level: 0 }));
  await page.waitForTimeout(600);
  // O mesmo atalho que os botões do app usam (data-practice-city/poi): Batata City · Café Central.
  // O app delega os cliques em #app: o botão precisa nascer dentro dele.
  await page.evaluate(() => { const b = document.createElement('button'); b.dataset.practiceCity = '1'; b.dataset.practicePoi = '0'; b.id = 'v8-open-cafe'; b.style.cssText = 'position:fixed;left:0;top:0;width:4px;height:4px;opacity:0;z-index:99999'; document.querySelector('#app').append(b); });
  await page.evaluate(() => document.querySelector('#v8-open-cafe').click());
  await page.locator('.pv2').waitFor({ timeout: 15000 });
  await page.waitForTimeout(900);
  await shot('01-chegada', 'Chegada no Café Central: situação sobre a cena, só "Começar".');

  await page.click('[data-voice-action="main"]');
  await page.waitForFunction(() => document.querySelector('.pv2')?.dataset.voicePhase === 'listening', null, { timeout: 20000 });
  await shot('02-etapa1-ouvindo', 'Etapa 1, vez do aluno (fala do morador sem TTS: speech desligado no mock).');

  // Responde como verify-practice-v2.mjs: espera ouvir o oscilador e envia.
  const answer = async (tag) => {
    for (let attempt = 0; attempt < 4; attempt++) {
      await page.waitForFunction(() => document.querySelector('.pv2')?.dataset.voicePhase === 'listening', null, { timeout: 20000 });
      await page.evaluate(async () => { const end = performance.now() + 8000; while (performance.now() < end && !/Estou te ouvindo/.test(document.querySelector('[data-voice-status]')?.textContent || '')) await new Promise(requestAnimationFrame); });
      if (tag) await shot(tag, 'Microfone ouvindo a voz, antes de enviar.');
      const before = await page.evaluate(() => document.querySelectorAll('.pv2-beats li.is-done').length);
      await page.click('[data-voice-action="main"]');
      const moved = await page.waitForFunction((b) => document.querySelectorAll('.pv2-beats li.is-done').length > b || document.querySelector('.pv2-result, .voice-feedback-card, .pv2-done'), before, { timeout: 9000 }).then(() => true, () => false);
      if (moved) return true;
    }
    return false;
  };
  for (let i = 0; i < 3; i++) if (!(await answer())) throw new Error(`etapa ${i + 1} não avançou`);
  await page.waitForFunction(() => document.querySelector('.pv2')?.dataset.voicePhase === 'listening', null, { timeout: 20000 });
  await page.waitForTimeout(600);
  await shot('03-etapa4-ouvindo', 'Etapa 4 ("For here or to go?") na vez do aluno, ajuda fechada.');

  await page.click('[data-voice-action="hint"]');
  await page.waitForTimeout(500);
  await shot('04-ajuda-1', '"Preciso de ajuda" tocado: primeiro degrau da escada.');

  await page.click('[data-voice-action="hint"]');
  await page.waitForTimeout(500);
  await shot('05-ajuda-2', '"Mais uma dica": segundo degrau.');

  await answer('06-ouvindo-voz');
  await page.waitForTimeout(250);
  await shot('07-resposta-aceita', 'Logo depois de "To go, please.": retorno do Tato e reação do morador.');
  await page.waitForTimeout(2500);
  await shot('08-conclusao', 'Tela seguinte (conclusão da visita).');
  if (errors.length) note({ viewport: `${width}x${height}@${scale}`, state: 'pageerrors', file: '-', dom: errors });
  await ctx.close();
}

for (const vp of [
  { width: 1280, height: 720, scale: 1.5, label: 'desktop-1280', mobile: false },
  { width: 390, height: 844, scale: 2, label: 'mobile-390', mobile: true },
]) {
  try { await run(vp); } catch (err) { console.error(vp.label, err.message); log.push({ viewport: vp.label, error: err.message }); }
}
await browser.close();
await writeFile(path.join(out, 'capture-log.json'), JSON.stringify({ date: new Date().toISOString(), base, note: 'APIs simuladas (sem IA, sem conta real); speech desligado; microfone = oscilador.', log }, null, 2));
console.log('done:', out);
