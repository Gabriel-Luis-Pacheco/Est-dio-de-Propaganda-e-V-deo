// Palco da prática dentro do filme: a tela é gerada pelo PRÓPRIO código do produto
// (practice-v2.js / product-experience.js / character-rig.js / tato-guide.js, com o
// site.css do app). O filme só escolhe o estado de cada quadro — as mesmas chaves
// que app.js escreve em syncVoice/syncPracticeV2 — e dirige a atuação (Sora e Tato)
// por funções puras do tempo. Nenhum relógio do app roda aqui.
import { practiceStageV2, practiceResultV2, syncPracticeV2 } from '/practice-v2.js';
import { createSession, hintLadderMarkup, hintButtonLabel, voiceIcon } from '/product-experience.js';
import { renderCharacter } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';
import { residentFor } from '/character-places.js';
import { CITY_DATA } from '/city-experience.js';
import { rigParts, paintTato } from './core/tato-motor.js';

const q = new URLSearchParams(location.search);
const root = document.querySelector('#app');
const NPC_STATE = { preparing: 'preparando a voz…', requesting: 'aguardando o microfone', speaking: 'falando', processing: 'preparando resposta…', listening: 'ouvindo você', paused: 'em pausa', error: 'aguardando', idle: 'pronto para começar' };
const MAIN_LABEL = { idle: 'Começar', speaking: 'Responder agora', listening: 'Enviar resposta', processing: 'O Tato está pensando…' };

let S = null;           // { state, s, node, resident, rig, result }
const last = {};        // o que já foi escrito (evita reescrever o DOM à toa)
const setText = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
const setStyle = (el, key, v) => { if (el && el.style[key] !== v) el.style[key] = v; };

/** Monta a sessão real do lugar (lesson path, como em produção) já na etapa pedida. */
function build({ ci = 1, pi = 0, level = 'A1', turn = 3, transcripts = [] } = {}) {
  const s = createSession(ci, pi, level, 0);
  const steps = s.lesson.steps;
  for (let i = 0; i < turn && i < steps.length; i++) {
    s.records.push({ kind: 'answer', objective: steps[i].objective, prompt: steps[i].prompt, transcript: transcripts[i] || steps[i].example, notes: [], hintsUsed: 0, attempts: 1, ai: true, verified: true });
  }
  s.turn = Math.min(turn, steps.length); s.step = s.records.length;
  s.phase = 'listening'; s.spoken = steps[Math.min(turn, steps.length - 1)]?.prompt || '';
  const state = { session: s, preferences: { captions: true, sound: false }, avatarId: 'batata', level };
  return { state, s };
}

async function init(opts = {}) {
  const { state, s } = build({ ci: +(q.get('ci') ?? opts.ci ?? 1), pi: +(q.get('pi') ?? opts.pi ?? 0), level: q.get('level') || opts.level || 'A1', turn: +(q.get('turn') ?? opts.turn ?? 3) });
  root.innerHTML = practiceStageV2(state);
  const node = root.querySelector('[data-v2-root]');
  // O morador é desenhado aqui, quadro a quadro: o animador do app (timers) não liga.
  const host = node.querySelector('.pv2-stage [data-npc]');
  if (host) host._anim = { set() {} };
  syncPracticeV2(root, s);
  // Resultado real (para o fim da cena): mesma função do app, com a etapa 4 confirmada com ajuda.
  const done = build({ ci: s.cityIndex, pi: s.poiIndex, level: s.lesson.level, turn: 4, transcripts: [null, null, null, 'To go, please.'] });
  done.s.records[3].hintsUsed = 1;
  done.s.feedback = { best: 'To go, please.', notes: [], good: '' };
  done.s.phase = 'feedback';
  const holder = document.createElement('div');
  holder.className = 'v8-result';
  holder.innerHTML = practiceResultV2(done.state);
  holder.style.cssText = 'position:fixed;inset:0;z-index:46;opacity:0;pointer-events:none';
  document.body.append(holder);
  const guideSvg = node.querySelector('.pv2-guide__tato svg');
  S = { state, s, node, host, resident: residentFor(s.cityIndex, s.poiIndex), rig: guideSvg ? rigParts(guideSvg) : null, result: holder };
  // Render quadro a quadro: o app pede `loading="lazy"` e `decoding="async"` (certo para a
  // página), mas aqui isso faz o Chromium redecodificar a arte em outra escala em paralelo e
  // a captura pegar ora a versão antiga, ora a nova. No palco do filme toda imagem é
  // carregada já e decodificada no próprio quadro — inclusive as que entrarem depois.
  const syncImages = (rootEl) => { for (const img of rootEl.querySelectorAll ? rootEl.querySelectorAll('img') : []) { img.loading = 'eager'; img.decoding = 'sync'; } };
  syncImages(document);
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.tagName === 'IMG') { n.loading = 'eager'; n.decoding = 'sync'; } else syncImages(n); } }).observe(document.documentElement, { childList: true, subtree: true });
  await document.fonts.ready;
  await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
  await Promise.all([...document.images].map((img) => (img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = img.onerror = r; }))));
  return { place: CITY_DATA[s.cityIndex].pois[s.poiIndex].name, resident: S.resident, steps: s.lesson.steps.map((x) => ({ objective: x.objective, prompt: x.prompt, hints: x.hints })) };
}

const pop = (el, k, dy = 8) => {   // pv2-pop: opacidade + 8 px + .98 → 1, curva --e-out
  if (!el) return;
  const e = k >= 1 ? 1 : 1 - (1 - Math.max(0, k)) ** 3;
  setStyle(el, 'opacity', String(+e.toFixed(3)));
  setStyle(el, 'transform', e >= 1 ? '' : `translateY(${((1 - e) * dy).toFixed(2)}px) scale(${(0.98 + 0.02 * e).toFixed(4)})`);
};

/** Um quadro. Tudo que não vier no descritor fica como estava no quadro anterior. */
function frame(d) {
  if (!S) return;
  const { s, node } = S;
  const $ = (sel) => node.querySelector(sel);
  // ---- estado da conversa (o que app.js escreve) ----
  const phase = d.phase || 'listening';
  if (node.dataset.voicePhase !== phase) node.dataset.voicePhase = phase;
  s.phase = phase;
  if (d.turn != null && s.turn !== d.turn) { s.turn = d.turn; }
  node.querySelectorAll('[data-turn]').forEach((el) => { const i = +el.dataset.turn, done = i < (d.beatsDone ?? s.turn); el.classList.toggle('is-done', done); el.classList.toggle('is-current', !done && i === s.turn); });
  setText($('[data-voice-caption]'), d.spoken ?? s.spoken);
  setText($('[data-v2-npc-state]'), NPC_STATE[phase] || '');
  setText($('[data-voice-main-label]'), d.mainLabel ?? MAIN_LABEL[phase] ?? 'Continuar');
  setText($('[data-voice-status]'), d.status ?? '');
  setText($('[data-voice-time]'), d.clock ?? '0:05');
  const icon = $('[data-lesson-icon]');
  const iconKey = ({ listening: 'mic', speaking: 'sound', processing: 'sound', idle: 'play' })[phase] || 'mic';
  if (icon && last.icon !== iconKey) { last.icon = iconKey; icon.innerHTML = voiceIcon(iconKey, 26); }
  node.style.setProperty('--voice-level', String(+(d.voiceLevel ?? 0).toFixed(3)));
  // ---- ajuda (escada real) ----
  const shown = d.hintsShown ?? 0;
  if (last.hints !== shown) {
    last.hints = shown; s.hintsShown = shown;
    const help = $('[data-practice-help]'), ladder = $('[data-hint-ladder]'), btn = $('[data-voice-action="hint"]');
    if (help) help.hidden = shown === 0;
    if (ladder) ladder.innerHTML = hintLadderMarkup(s);
    btn?.setAttribute('aria-expanded', String(shown > 0));
    setText(btn?.querySelector('span'), hintButtonLabel(s));
    node.style.setProperty('--dock-h', ($('.pv2-dock')?.offsetHeight || 230) + 'px');
  }
  // Como no app (practice-v2.js, fim de syncPracticeV2): --dock-h = altura REAL do dock a cada
  // sincronização — com a linha de status, a ajuda, tudo. O filme só soma um atraso que
  // decai a zero quando a ajuda abre ou fecha, para a sala deslizar em vez de saltar.
  const dockNode = $('.pv2-dock');
  if (dockNode) node.style.setProperty('--dock-h', `${(dockNode.offsetHeight + (d.dockDelta ?? 0)).toFixed(2)}px`);
  if (d.rungPop != null) pop(node.querySelector('[data-hint-ladder] li:last-child'), d.rungPop, 6);
  // ---- sua fala e o retorno do Tato ----
  const said = $('[data-voice-said]');
  if (said) { said.hidden = !d.said; setText(said, d.said || ''); if (d.said) pop(said, d.saidPop ?? 1); }
  const chip = $('[data-v2-chip]');
  if (chip) {
    chip.hidden = !d.chip;
    const html = d.chip ? `<span class="pv2-chip__ok">✓ ${d.chip}</span>` : '';
    if (last.chip !== html) { last.chip = html; chip.innerHTML = html; }
    if (d.chip) pop(chip, d.chipPop ?? 1);
  }
  node.dataset.outcome = d.chip ? 'accepted' : 'none';
  const guide = $('[data-v2-guide]');
  if (guide) {
    guide.hidden = false;
    guide.dataset.voicePhase = ({ speaking: 'listening', listening: 'listening', processing: 'processing' })[phase] || 'idle';
    setText(guide.querySelector('[data-v2-guide-say]'), d.guideSay ?? '');
    const bubble = guide.querySelector('.pv2-guide__bubble');
    setStyle(bubble, 'opacity', String(d.guideBubble ?? 1));
    if (d.guideBubblePop != null) pop(bubble, d.guideBubblePop);
  }
  // ---- camadas inteiras (o filme revela o palco aos poucos) ----
  for (const [sel, key] of [['.pv2-top', 'top'], ['.pv2-line', 'line'], ['.pv2-you', 'you'], ['.pv2-dock', 'dock'], ['.pv2-shade', 'shade']]) {
    const v = d.show?.[key];
    if (v != null) setStyle($(sel), 'opacity', String(+v.toFixed(3)));
  }
  if (d.lineFigcaption != null) setStyle($('.pv2-line figcaption'), 'opacity', String(d.lineFigcaption));
  if (d.captionPop != null) pop($('.pv2-caption'), d.captionPop);
  // microfone: anel que "respira" ouvindo (pv2-breathe, 1,6 s) e gira pensando (pv2-spin, .9 s)
  const ring = $('.pv2-mic__ring'), t = d.t || 0;
  if (ring) {
    if (phase === 'listening') { const b = (1 - Math.cos((t % 1.6) / 1.6 * Math.PI * 2)) / 2; setStyle(ring, 'transform', `scale(${(1 + 0.08 * b).toFixed(4)})`); setStyle(ring, 'opacity', String(+(1 - 0.5 * b).toFixed(3))); }
    else if (phase === 'processing') { setStyle(ring, 'transform', `rotate(${(((t % 0.9) / 0.9) * 360).toFixed(1)}deg)`); setStyle(ring, 'opacity', '1'); }
    else { setStyle(ring, 'transform', ''); setStyle(ring, 'opacity', '1'); }
  }
  if (d.hintPress != null) setStyle($('.pv2-hint'), 'transform', `scale(${(1 - 0.05 * d.hintPress).toFixed(4)})`);
  if (d.micPress != null) setStyle($('.pv2-mic'), 'transform', `translateY(${(3 * d.micPress).toFixed(2)}px)`);
  // ---- morador e Tato ----
  if (S.host && d.npc) {
    const D = DESIGNS[S.resident];
    const key = JSON.stringify(d.npc);
    if (last.npc !== key) { last.npc = key; S.host.innerHTML = renderCharacter(D, d.npc); }
    const svg = S.host.firstElementChild;
    if (svg) { svg.style.transformOrigin = '50% 100%'; svg.style.transform = d.npcBreath || ''; }
  }
  if (S.rig && d.tato) paintTato(S.rig, d.tato);
  // ---- toque (indicador como numa gravação de tela) ----
  const tap = document.querySelector('[data-v8-tap]');
  if (tap) {
    if (d.tap && d.tap.k > 0 && d.tap.k < 1) {
      const r = node.querySelector(d.tap.sel)?.getBoundingClientRect();
      if (r) { tap.style.left = `${r.left + r.width / 2}px`; tap.style.top = `${r.top + r.height / 2}px`; }
      const k = d.tap.k; tap.style.opacity = String(+(Math.sin(Math.PI * k)).toFixed(3)); tap.style.transform = `scale(${(0.6 + 0.7 * k).toFixed(3)})`;
    } else tap.style.opacity = '0';
  }
  // ---- onda da voz (metáfora do filme): mora ENTRE a sala e a interface ----
  if (d.wave !== undefined) {
    let layer = node.querySelector('.v8-wave');
    if (!layer) {
      layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      layer.setAttribute('class', 'v8-wave');
      layer.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;z-index:6;overflow:visible;pointer-events:none');
      node.querySelector('.pv2-stage')?.after(layer);
    }
    if (last.wave !== d.wave) { last.wave = d.wave; layer.innerHTML = d.wave || ''; }
  }
  const tag = node.querySelector('.v8-uh') || (() => { const el = document.createElement('span'); el.className = 'v8-uh'; el.style.cssText = 'position:absolute;z-index:6;font:600 22px/1 Fredoka,sans-serif;color:#fffdf7;background:#1c3a2b;padding:6px 12px 7px;border-radius:14px 14px 14px 4px;box-shadow:0 10px 24px -12px rgba(0,0,0,.5);pointer-events:none;opacity:0'; node.append(el); return el; })();
  if (d.uh) { setText(tag, d.uh.text || 'Uh…'); tag.style.left = `${d.uh.x}px`; tag.style.top = `${d.uh.y}px`; tag.style.opacity = String(+(d.uh.o ?? 1).toFixed(3)); tag.style.transform = `scale(${(d.uh.s ?? 1).toFixed(3)}) rotate(${(d.uh.r ?? -4).toFixed(2)}deg)`; tag.style.fontSize = `${d.uh.size || 22}px`; }
  else tag.style.opacity = '0';
  // ---- conclusão real ----
  const res = S.result;
  if (res) {
    const v = d.result ?? 0;
    setStyle(res, 'opacity', String(+v.toFixed(3)));
    const card = res.querySelector('.pv2-result__card');
    if (card && d.resultPop != null) { const e = 1 - (1 - Math.min(1, Math.max(0, d.resultPop))) ** 3; setStyle(card, 'transform', `translateY(${((1 - e) * 18).toFixed(1)}px)`); setStyle(card, 'opacity', String(+e.toFixed(3))); }
  }
}

/** Retângulo de um elemento, em px CSS deste documento (para o filme ancorar a onda). */
function rect(sel) {
  const el = (S?.node || document).querySelector(sel) || document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
}

window.__stage = { init, frame, rect, ready: false };
window.__stageReady = init().then((info) => { window.__stage.ready = true; window.__stage.info = info; return info; });
