// Motor comum dos Reels "E se você…?" (01/12/2026): o mesmo motor de atuação do campeão (dias11.js) e do
// "Tipos" (tipos.js), agora num só lugar. Cada Reel descreve cenas, falas, linha do tempo, atuação, planos e
// objetos; o motor desenha o elenco pelo rig, faz câmera com mola, legenda com tradução e punch em cor, chip
// do dia (entra grande no centro e sobe), título do gancho e a pergunta final. Funções puras do tempo.
import { E, clamp, lerp, inv, el, css, fade, AudioList } from './kit.js';
import { residentMouth } from '../core/visemes.js';
import { blinkTimes, isBlinking } from '../core/time.js';
import { renderCharacter, EXPRESSIONS, mergeDesign } from '/character-rig.js';
import { align, segVoice } from './creator.js';

export { E, clamp, lerp, inv, el, css, fade };
export const springResp = (u, w = 15, z = 0.5) => { if (u <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + ((z * w) / wd) * Math.sin(wd * u)); };
export const bell = (u) => Math.sin(Math.PI * clamp(u));
export const pulse01 = (t, a, b) => (t < a || t > b ? 0 : bell((t - a) / (b - a)));

// ------------------------------------------------------------------ poses e expressões comuns
export const POSE = {
  rest: { armL: [10, 4, 'rest'], armR: [10, 4, 'rest'] },
  phone: { armL: [10, 4, 'rest'], armR: [34, -128, 'rest', 'phone'] },
  phoneMouth: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] },
  phoneOut: { armL: [10, 4, 'rest'], armR: [74, 70, 'rest', 'phone'] },
  phoneLook: { armL: [26, -120, 'rest'], armR: [30, -132, 'rest', 'phone'] },
  armsOut: { armL: [66, 40, 'open'], armR: [66, 40, 'open'] },
  cheer: { armL: [148, 168, 'fist'], armR: [148, 168, 'fist'] },
  clench: { armL: [22, -140, 'fist'], armR: [22, -140, 'fist'] },
  point: { armL: [10, 4, 'rest'], armR: [84, 92, 'point'] },
  pointL: { armL: [84, -92, 'point'], armR: [10, 4, 'rest'] },
  pointMeek: { armL: [10, 4, 'rest'], armR: [50, 40, 'point'] },
  explain: { armL: [38, -30, 'open'], armR: [40, -24, 'open'] },
  openWide: { armL: [78, -70, 'open'], armR: [78, -70, 'open'] },
  chest: { armL: [10, 4, 'rest'], armR: [20, -120, 'open'] },
  scratch: { armL: [10, 4, 'rest'], armR: [60, -168, 'open'] },
  laugh: { armL: [26, -120, 'open'], armR: [26, -120, 'open'] },
  laughBelly: { armL: [22, -26, 'open'], armR: [22, -26, 'open'] },
  facepalm: { armL: [10, 4, 'rest'], armR: [44, -172, 'open'] },
  shrink: { armL: [18, -150, 'fist'], armR: [18, -150, 'fist'] },
  pray: { armL: [22, -150, 'open'], armR: [22, -150, 'open'] },
  think: { armL: [16, -96, 'fist'], armR: [20, -158, 'point'] },
  wave: { armL: [10, 4, 'rest'], armR: [70, 150, 'open'] },
  mic: { armL: [34, -40, 'open'], armR: [52, -148, 'fist', 'mic'] },
  micUp: { armL: [62, -96, 'open'], armR: [74, -172, 'fist', 'mic'] },
  wheel: { armL: [40, -60, 'fist'], armR: [40, -60, 'fist'] },
  type: { armL: [30, -70, 'rest'], armR: [30, -70, 'rest'] },
  hands: { armL: [26, -60, 'open'], armR: [26, -60, 'open'] },
  thumb: { armL: [10, 4, 'rest'], armR: [30, -150, 'fist'] },
  remote: { armL: [10, 4, 'rest'], armR: [40, -100, 'fist'] },
};
export const X = {
  DEADPAN: { eyes: { open: 0.55, lid: 6 }, brows: { y: -0.1 }, mouth: { curve: -0.05, w: 0.7 } },
  SHOCK: { eyes: { open: 1.15, pupil: 0.55 }, brows: { y: 0.95 }, mouth: { t: 'wobble', w: 0.55 } },
  ASLEEP: { eyes: { closed: 'blink' }, brows: { y: 0.1 }, mouth: { curve: 0.4, w: 0.7 } },
  SMUG: { eyes: { open: 0.7, low: 0.3 }, brows: { y: 0.3, rot: -4 }, mouth: { curve: 0.7, w: 0.9, asym: 0.3 } },
  WORRY: { eyes: { open: 1.05, look: [0.3, 0.2] }, brows: { y: 0.7, rot: -14 }, mouth: { curve: -0.4, w: 0.7 } },
  TIRED: { eyes: { open: 0.5, lid: 8, look: [0, -0.9] }, brows: { y: -0.3, rot: 6 }, mouth: { curve: -0.25, w: 0.6 } },
  BLISS: { eyes: { closed: 'happy' }, brows: { y: 0.5, rot: -6 }, mouth: { t: 'open', open: 0.8, curve: 1, w: 1.1 } },
  SWEET: { eyes: { open: 0.7, low: 0.35 }, brows: { y: 0.45, rot: -8 }, mouth: { curve: 0.8, w: 0.9 } },
  FURIOUS: { eyes: { open: 0.8, lid: 10 }, brows: { y: -0.7, rot: 20 }, mouth: { t: 'grit', open: 0.5, w: 1.05 } },
  BLANK: { eyes: { open: 1.05, pupil: 0.6 }, brows: { y: 0.2 }, mouth: { curve: 0, w: 0.55 } },
};

const ampX = (e, k = 1) => {
  const o = JSON.parse(JSON.stringify(e || {}));
  if (o.brows) { if (o.brows.y != null) o.brows.y *= k; if (o.brows.rot != null) o.brows.rot *= k; }
  if (o.mouth) { if (o.mouth.curve != null) o.mouth.curve *= Math.min(1.25, k); if (o.mouth.open != null) o.mouth.open = Math.min(1, o.mouth.open * (0.55 + 0.45 * k)); }
  if (o.eyes?.open != null && o.eyes.open > 1) o.eyes.open = 1 + (o.eyes.open - 1) * k;
  if (o.eyes?.lid != null) o.eyes.lid *= k;
  if (o.head) { if (o.head.rot != null) o.head.rot *= k; if (o.head.nod != null) o.head.nod *= k; }
  return o;
};
const resolveExpr = (D, e) => (typeof e === 'string' ? mergeDesign(ampX(EXPRESSIONS[e] || {}, D.amp), D.expressions?.[e]) : e);
function blendExpr(a, b, k) {
  if (k <= 0) return a; if (k >= 1) return b;
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, k);
  if (Array.isArray(a) && Array.isArray(b)) return a.map((x, i) => blendExpr(x, b[i] ?? x, k));
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const o = {};
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = key in a && key in b ? blendExpr(a[key], b[key], k) : key in b ? b[key] : a[key];
    return o;
  }
  return k < 0.5 ? a : b;
}
/** Personagem no mundo da cena: pés em `feet`, centro em `x`, escala `k` (1 = altura do rig). */
export const place = (who, x, feet, k, D, o = {}) => ({ who, x, feet, k, D, eye: feet - D.height * 0.62 * k, ...o });

export async function bitmap(svg, w, h, blur = 1.4, texts = []) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
  if (texts.length) {
    await Promise.all(texts.map((x) => document.fonts.load(x.font)));
    for (const x of texts) { g.save(); g.font = x.font; g.fillStyle = x.color; g.textAlign = 'center'; if (x.spacing) g.letterSpacing = `${x.spacing}px`; g.fillText(x.text, x.x, x.y); g.restore(); }
  }
  if (blur > 0) { const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const g2 = c2.getContext('2d'); g2.filter = `blur(${blur}px)`; g2.drawImage(c, 0, 0); const o2 = c2.toDataURL('image/png'); c.width = c.height = c2.width = c2.height = 1; return o2; }
  const out = c.toDataURL('image/png'); c.width = c.height = 1;
  return out;
}
export const STROKE = { color: '#FFFDF7', WebkitTextStroke: '14px #14241C', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(20,36,28,.28)', textAlign: 'center' };

/**
 * spec: {
 *   scenes: { nome: { svg(), w, h, blur?, amb: 'room'|'city'|'murmur'|'water'|'dream'|'hush', chars: { chave: place(...) } } },
 *   seg: { chave: [arquivo, a, b, texto, quem] }, en: Set, hi: {quem: cor}, names: {quem: nome}, punch: {chave: palavra}, trans: {chave: texto},
 *   nocap: Set, poses: {}, title: 'texto do gancho', question: 'pergunta final (html)',
 *   timeline(api) → define c.* e devolve a duração; api = { put, at(t), c, S }
 *   stages(c) → [[t, 'DIA 1', 'no carro'], ...], audio(api), act(api), shots(api) → [{scene,t0,t1,f,f2,creep,bump,amp,shake,shakes}],
 *   props(api) → (t, cena, plano) => void, fast(c,S) → [[a,b]], capY?(t, cena, plano)
 * }
 */
export async function reel(ctx, spec) {
  const { W, H, overlay, voices: V } = ctx;
  const A = new AudioList();
  const F = V.lines;
  const S = {}, c = {};
  let T = 0.05;
  const put = (key, gap = 0.12, o = {}) => {
    const [id, a0x, b0x, raw, who] = spec.seg[key], text = raw.replace(/\|/g, ' ');
    // a/b nulos = recorte automático pelo início/fim de fala medidos (analyze-voices)
    const a0 = a0x ?? Math.max(0, (F[id]?.on ?? 0.1) - 0.04), b0 = b0x ?? ((F[id]?.off ?? 1) + 0.06);
    // vozes aceleradas (tools/speed-reel-voices.mjs): os recortes são medidos no arquivo lento, então dividem pelo tempo
    const TEMPO = /f$/.test(id) ? 1 : (spec.tempo ?? 1.18), a = a0 / TEMPO, b = b0 / TEMPO;
    T = o.at != null ? o.at : T + (gap > 0.15 ? Math.max(0.1, gap * 0.5) : gap);
    const f = F[id];
    if (!f) throw new Error(`voz ${id} ausente`);
    const words = align(text, f.spans, a, b);
    const { at: _at, ...clipO } = o;
    A.clip(id, T, a, b, V, { file: f.file, ...clipO });
    const off = T - a;
    S[key] = { key, id, who, at: T, end: T + b - a, a, b, voice: segVoice(f, a, b, words), words: words.map((x) => ({ w: x.w, t: x.t + off, e: x.e + off, who })), text, raw };
    T = S[key].end;
    return S[key];
  };
  const duration = +spec.timeline({ put, at: (t) => { T = t; }, now: () => T, c, S }).toFixed(3);
  c.duration = duration;
  const segs = Object.values(S).sort((x, y) => x.at - y.at);
  for (const [k, v] of Object.entries(S)) c[k] = +v.at.toFixed(3);
  const W_ = (key, i) => S[key].words[i]?.t ?? S[key].at;
  const STAGES = spec.stages(c);

  // ------------------------------------------------------------ cenas e elenco
  const sceneL = {}, inst = [];
  for (const [name, sc] of Object.entries(spec.scenes)) {
    if (name.startsWith('_')) continue;
    const L = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, overflow: 'hidden', background: '#000' });
    const world = el(L, 'div', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${sc.w}px`, height: `${sc.h}px`, transformOrigin: '0 0' });
    el(world, 'img', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${sc.w}px`, height: `${sc.h}px` }).src = await bitmap(sc.svg(), sc.w, sc.h, sc.blur ?? 1.4, sc.texts || []);
    for (const [key, p] of Object.entries(sc.chars || {})) {
      const D = p.D, vb = Math.max(250, D.height * 0.92), h = D.height + 38;
      const n = el(world, 'div', '', '', { position: 'absolute', left: `${p.x - (vb / 2) * p.k}px`, top: `${p.feet - (D.height + 24) * p.k}px`, width: `${vb * p.k}px`, height: `${h * p.k}px`, transformOrigin: p.lying ? '50% 12%' : '50% 100%' });
      inst.push({ scene: name, key, p, n, id: `${name}.${key}` });
    }
    sceneL[name] = { L, world, sc, front: el(world, 'div', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${sc.w}px`, height: `${sc.h}px`, pointerEvents: 'none' }) };
  }
  const wEl = (scene, html, style = {}, front = true) => el(front ? sceneL[scene].front : sceneL[scene].world, 'div', '', html, { position: 'absolute', ...style });

  const vign = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'radial-gradient(ellipse 72% 56% at 50% 44%, rgba(0,0,0,0) 56%, rgba(30,20,12,.32) 100%)' });
  const topShade = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'linear-gradient(180deg, rgba(14,20,18,.55) 0%, rgba(14,20,18,0) 38%)' });
  const front = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, pointerEvents: 'none' });
  // ------------------------------------------------------------ textos
  const sticker = (html, style = {}) => { const n = el(overlay, 'div', '', html, { position: 'absolute', left: '0px', top: '0px', whiteSpace: 'nowrap', transformOrigin: '50% 50%', ...style }); fade(n, 0); return n; };
  const title = sticker(spec.title, { ...STROKE, font: '700 78px/1.1 var(--display)' });
  const chip = sticker('', { padding: '8px 30px 12px', borderRadius: '999px', background: '#14241C', color: '#F8C637', font: '700 56px/1 var(--display)', border: '5px solid #FFFDF7', boxShadow: '0 12px 24px -14px rgba(0,0,0,.7)', textAlign: 'center' });
  const ques = sticker(spec.question || '', { ...STROKE, font: '700 82px/1.12 var(--display)' });
  const CAPX = spec.capX ?? 500, CAPW = spec.capW ?? 860;
  const cap = el(overlay, 'div', '', '', { position: 'absolute', left: `${CAPX}px`, top: '1120px', width: `${CAPW}px`, transform: 'translate(-50%, -50%)', ...STROKE, font: spec.capFont ?? '700 72px/1.12 var(--display)' });
  const PAGES = [], KAR = spec.karaoke;
  if (KAR) for (const s of segs) {
    if (spec.nocap?.has(s.key)) continue;
    const ws = s.words.filter((w) => w.w && w.w.trim()), max = KAR.max ?? 3;
    for (let i = 0; i < ws.length;) {
      const g = []; while (i < ws.length && g.length < max) { g.push(ws[i]); i++; if (/[.?!:…,]$/.test(g[g.length - 1].w) && g.length >= 2) break; if (/[.?!:…]$/.test(g[g.length - 1].w)) break; }
      PAGES.push({ s, ws: g, text: g.map((w) => w.w).join(' '), start: g[0].t - 0.05, end: i < ws.length ? ws[i].t - 0.05 : s.end + 0.3 });
    }
  }
  for (const s of KAR ? [] : segs) {
    if (s.key === 'n0' || spec.nocap?.has(s.key)) continue;
    const parts = s.raw.split('|'); let wi = 0;
    parts.forEach((p, k) => {
      const n = p.trim().split(/\s+/).length, ws = s.words.slice(wi, wi + n); wi += n;
      PAGES.push({ s, text: p.trim(), start: (ws[0]?.t ?? s.at) - 0.06, end: k < parts.length - 1 ? (s.words[wi]?.t ?? s.end) - 0.06 : s.end + 0.35 });
    });
  }
  PAGES.sort((x, y) => x.start - y.start);
  for (let i = 0; i < PAGES.length - 1; i++) PAGES[i].end = Math.min(PAGES[i].end, PAGES[i + 1].start);
  const capHTML = (pg) => {
    const col = spec.hi[pg.s.who] || '#F8C637', punch = spec.punch?.[pg.s.key];
    const words = punch && pg.text.includes(punch) ? pg.text.replace(punch, `<span style="color:${col}">${punch}</span>`) : pg.text;
    const big = spec.transBig && spec.trans?.[pg.s.key];
    const tr = spec.trans?.[pg.s.key] ? `<div style="margin-top:10px;font:700 ${big ? 70 : 58}px/1.1 var(--ui);-webkit-text-stroke:11px #14241C;color:${big ? '#FFE27A' : '#FFF3C4'}">${spec.trans[pg.s.key]}</div>` : '';
    return big ? `<div style="font-size:56px">${words}</div>${tr}` : `<div>${words}</div>${tr}`;
  };

  // ------------------------------------------------------------ atuação
  const TR = {};
  const tr = (id) => (TR[id] ??= { P: [], X: [], T: [], L: [], M: [] });
  const pk = (id, t, name, dur = 0.3, ease = 'spring') => tr(id).P.push([t, name, dur, ease]);
  const xk = (id, t, e, dur = 0.14) => tr(id).X.push([t, e, dur]);
  const tk = (id, t, v, dur = 0.4) => tr(id).T.push([t, v, dur]);
  const lk = (id, t, l) => tr(id).L.push([t, l]);
  const mv = (id, type, t0, t1, o = {}) => tr(id).M.push({ type, t0, t1, ...o });
  const init = (id, pose, expr, look = [0, 0], turn = 0) => { pk(id, 0, pose, 0, 'inOut'); xk(id, 0, expr, 0); tk(id, 0, turn, 0); lk(id, 0, look); mv(id, 'breath', 0, 1e6); };
  const POSES = { ...POSE, ...(spec.poses || {}) };
  const sfx = (name, t, o = {}) => A.sfx(name, t, o);
  const api = { front, put, c, S, W_, pk, xk, tk, lk, mv, init, X, A, sfx, duration, wEl, sceneL, sticker, el, css, fade, overlay, STROKE, E, clamp, lerp, inv, bell, springResp, pulse01, segs };
  spec.act(api);

  for (const K of Object.values(TR)) for (const m of K.M) if (m.type === 'walk') { const fq = m.f ?? 2.2; for (let k = 1, tt = m.t0 + 0.5 / fq; tt < m.t1 - 0.08; k++, tt += 0.5 / fq) A.sfx('step', tt, { gain: m.hush ? 0.2 : 0.26, pan: k % 2 ? -0.12 : 0.12 }); }
  for (const k of Object.values(TR)) for (const a of [k.P, k.X, k.T, k.L]) a.sort((x, y) => x[0] - y[0]);
  const lastIdx = (list, t) => { let i = 0; for (let j = 0; j < list.length; j++) if (list[j][0] <= t) i = j; return i; };
  function armOf(K, t, side) {
    const P = K.P, i = lastIdx(P, t), [t1, n1, d1, ease] = P[i], cur = POSES[n1][side];
    if (!i || d1 === 0) return cur;
    const prev = POSES[P[i - 1][1]][side], u = t - t1;
    const k = ease === 'spring' ? springResp(u, 4.4 / d1, 0.5) : E.inOut(clamp(u / d1));
    let a1 = lerp(prev[0], cur[0], k), a2 = lerp(prev[1], cur[1], k);
    const nx = P[i + 1];
    if (nx && nx[3] === 'spring' && t > nx[0] - 0.1 && t < nx[0]) { const w = 0.16 * bell((t - (nx[0] - 0.1)) / 0.1), nxp = POSES[nx[1]][side]; a1 += (cur[0] - nxp[0]) * w; a2 += (cur[1] - nxp[1]) * w; }
    return [a1, a2, k < 0.35 ? prev[2] : cur[2], k < 0.35 ? prev[3] : cur[3]];
  }
  function turnOf(K, t) { const Tn = K.T, i = lastIdx(Tn, t), [t1, v1, d1] = Tn[i]; if (!i || d1 === 0) return v1; return lerp(Tn[i - 1][1], v1, springResp(t - t1, 4.0 / d1, 0.72)); }
  function exprOf(D, K, t) { const Xs = K.X, i = lastIdx(Xs, t), [t1, e1, d1] = Xs[i], cur = resolveExpr(D, e1); if (!i || d1 === 0) return cur; return blendExpr(resolveExpr(D, Xs[i - 1][1]), cur, E.inOut(clamp((t - t1) / d1))); }
  function lookOf(K, t) { const Lk = K.L, i = lastIdx(Lk, t), [t1, l1] = Lk[i]; if (!i) return l1; const [, l0] = Lk[i - 1], k = E.inOut(clamp(inv(t1, t1 + 0.16, t))); return [lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k)]; }
  function applyMoves(K, t, a) {
    for (const m of K.M) {
      if (m.type === 'walk' && t > m.t1) a.x += m.x1;
      if (t < m.t0 || t > m.t1) continue;
      const u = clamp(inv(m.t0, m.t1, t)), tt = t - m.t0;
      switch (m.type) {
        case 'breath': a.body.dy += -0.45 * Math.sin(t * 2 * Math.PI * 0.24); a.sy *= 1 + 0.005 * Math.sin(t * 2 * Math.PI * 0.24); a.head.rot += 0.9 * Math.sin(t * 2 * Math.PI * 0.11); break;
        case 'lean': { const k = springResp(tt, 14, 0.55) * (1 - E.inOut(clamp((t - (m.t1 - 0.25)) / 0.25))); a.body.rot += m.rot * k; a.head.rot += m.rot * 0.35 * k; break; }
        case 'sway': a.body.rot += m.amp * Math.sin(t * 2 * Math.PI * m.f) * Math.min(1, tt / 0.3); a.head.rot -= m.amp * 0.6 * Math.sin(t * 2 * Math.PI * m.f - 0.5); break;
        case 'nod': a.head.nod += m.amp * Math.sin(t * 2 * Math.PI * m.f) * (1 - clamp((t - (m.t1 - 0.2)) / 0.2)); break;
        case 'bow': { const env = Math.min(1, tt / 0.25) * (1 - clamp((t - (m.t1 - 0.3)) / 0.3)); a.head.nod += m.amp * Math.abs(Math.sin(t * Math.PI * m.f)) * env; a.body.rot += 1.5 * Math.sin(t * Math.PI * m.f) * env; break; }
        case 'shake': { const env = Math.min(1, tt / 0.25) * (1 - clamp((t - (m.t1 - 0.4)) / 0.4)); a.body.rot += m.amp * Math.sin(t * 2 * Math.PI * m.f) * env; a.head.nod += m.amp * 0.8 * Math.abs(Math.sin(t * 2 * Math.PI * m.f)) * env; a.sy *= 1 + 0.01 * m.amp * Math.sin(t * 2 * Math.PI * m.f * 1.6) * env; break; }
        case 'flinch': { const k = Math.exp(-tt * 8) * Math.sin(tt * 40); a.x += (m.amp ?? 1) * 10 * k; a.sy *= 1 - 0.05 * (m.amp ?? 1) * Math.exp(-tt * 9); break; }
        case 'sweat': { const ph = clamp(inv(m.t0, m.t1, t)); a.headOver.push({ t: 'ellipse', x: 41, y: -6 + ph * 40, rx: 5, ry: 8, fill: '#8FD3F4', op: 1 - ph * 0.6 }); break; }
        case 'lie': a.rot += m.rot ?? -90; break;
        case 'sleep': a.sy *= 1 + 0.03 * Math.sin(t * 2 * Math.PI * 0.35); a.body.dy += -0.8 * Math.sin(t * 2 * Math.PI * 0.35); a.head.rot += 3; break;
        case 'sit': a.y += m.dy ?? 0; break;
        case 'hop': {
          const d = 0.12, fly = 0.3, q = tt;
          if (q < d) { const k = E.inOut(q / d); a.sy *= 1 - 0.07 * k; a.sx *= 1 + 0.04 * k; a.body.dy += 4 * k; }
          else if (q < d + fly) { const f = (q - d) / fly; a.y -= m.h * 4 * f * (1 - f); a.sy *= 1 + 0.05 * bell(f); a.sx *= 1 - 0.03 * bell(f); a.legL.lift = 4 * bell(f); a.legR.lift = 5 * bell(f); }
          else { const r = q - d - fly, k = Math.exp(-r * 9) * Math.cos(r * 28); a.sy *= 1 - 0.07 * k; a.sx *= 1 + 0.04 * k; a.body.dy += 4 * k; }
          break;
        }
        case 'walk': {
          const e = E.inOut(u), env = Math.min(1, Math.min(tt / 0.12, (m.t1 - t) / 0.14)), ph = (t - m.t0) * 2 * Math.PI * (m.f ?? 2.2), s = Math.sin(ph);
          a.x += lerp(m.x0, m.x1, e);
          a.legL.lift = Math.max(0, s) * 6 * env; a.legR.lift = Math.max(0, -s) * 6 * env;
          a.body.dy += -1.6 * Math.abs(s) * env; a.body.rot += ((m.lean ?? 3) * m.dir * 0.8 + 1.8 * s) * env;
          a.head.rot += 1.2 * s * env; a.y += -Math.abs(s) * 7 * env;
          const sw = 22 * env; a.arm = { w: env, L: [10 + sw * s, 4 + sw * 0.6 * s, 'rest'], R: [10 - sw * s, 4 - sw * 0.6 * s, 'rest'] };
          break;
        }
        case 'slide': { const e = E.inOut(u); a.x += lerp(m.x0 ?? 0, m.x1 ?? 0, e); a.y += lerp(m.y0 ?? 0, m.y1 ?? 0, e); break; }
        case 'bounce': a.y -= (m.amp ?? 6) * Math.abs(Math.sin(t * 2 * Math.PI * (m.f ?? 2))); break;
        default: break;
      }
    }
    for (const m of K.M) if (m.type === 'slide' && t > m.t1) { a.x += m.x1 ?? 0; a.y += m.y1 ?? 0; }
  }
  const BLINKS = {};
  const blinksOf = (id) => (BLINKS[id] ??= blinkTimes(id, duration));
  function draw(I, t) {
    const K = TR[I.id];
    if (!K) return;
    const a = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, body: { dx: 0, dy: 0, rot: 0 }, head: { rot: 0, nod: 0, turn: 0 }, legL: {}, legR: {}, headOver: [], arm: null };
    applyMoves(K, t, a);
    a.head.turn += turnOf(K, t);
    const exprBase = exprOf(I.p.D, K, t), look = lookOf(K, t);
    const sg = segs.find((s) => s.who === I.p.who && t >= s.at - 0.04 && t <= s.end + 0.06 && (!I.p.mute || !I.p.mute(t)));
    const ov = { eyes: { look: look.map((x) => +x.toFixed(3)) } };
    let nod = 0, gest = 0;
    const exprCurve = exprBase?.mouth?.curve ?? 0.1;
    if (sg) {
      const m = residentMouth(sg.voice, sg.at, t + 0.025, I.p.lying ? 0.5 : 0.95);
      if (m && m.t !== 'line') ov.mouth = { ...m, curve: Math.max(m.curve ?? 0, exprCurve * 0.6) };
      const u = (t - sg.words[0].t) / 0.45;
      if (u > 0 && u < 1) { const b = Math.sin(Math.PI * u); nod += 2 * b; gest += 3 * b; }
      // gesto nas palavras fortes: uma a cada três, com peso (cabeça, corpo e braço)
      sg.words.forEach((w, wi) => { if (wi % 3 !== 1) return; const q = (t - w.t) / 0.24; if (q > 0 && q < 1) { const b = Math.sin(Math.PI * q); nod += 2.6 * b; gest += 5 * b; a.body.dy -= 2.4 * b; a.sy *= 1 + 0.012 * b; } });
    }
    const mix = (base, o2, wgt) => (o2 && wgt > 0 ? [lerp(base[0], o2[0], wgt), lerp(base[1], o2[1], wgt), wgt > 0.5 ? o2[2] : base[2], wgt > 0.5 ? undefined : base[3]] : base);
    let L1 = armOf(K, t, 'armL'), R1 = armOf(K, t, 'armR');
    if (a.arm) { L1 = mix(L1, a.arm.L, a.arm.w); R1 = mix(R1, a.arm.R, a.arm.w); }
    const g = (x) => (x[2] === 'rest' && !x[3] ? x : [x[0], +(x[1] + gest).toFixed(2), x[2], x[3]]);
    const clean = (x) => x.filter((y) => y !== undefined).map((y) => (typeof y === 'number' ? +y.toFixed(2) : y));
    const rnd = (x) => +x.toFixed(2);
    const pose = { armL: clean(g(L1)), armR: clean(g(R1)), body: { dx: rnd(a.body.dx), dy: rnd(a.body.dy), rot: rnd(a.body.rot) }, head: { rot: rnd(a.head.rot), nod: rnd(a.head.nod + nod), turn: rnd(a.head.turn) }, legL: { lift: rnd(a.legL.lift || 0) }, legR: { lift: rnd(a.legR.lift || 0) }, headOver: a.headOver };
    const asleep = I.p.asleep && I.p.asleep(t);
    const o = { pose, expr: exprBase, overlay: ov, blink: !asleep && isBlinking(blinksOf(I.id), t), view: 'front', headExtra: 0 };
    I.n.innerHTML = renderCharacter(I.p.D, o).replace('<svg ', '<svg width="100%" height="100%" style="display:block;overflow:visible" ');
    I.n.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px) rotate(${a.rot.toFixed(2)}deg) scale(${a.sx.toFixed(4)}, ${a.sy.toFixed(4)})`;
  }

  // ------------------------------------------------------------ planos, som
  const FR = (scene, key, s, ex = 540, ey = 820) => { const p = spec.scenes[scene].chars[key]; return { s, cx: p.x - (ex - 540) / s, cy: p.eye - (ey - 960) / s }; };
  const shots = spec.shots({ ...api, FR });
  shots.sort((x, y) => x.t0 - y.t0);
  { const spans = [];
    for (const sh of shots) { const kind = spec.scenes[sh.scene].amb || 'room', last = spans[spans.length - 1]; const t1 = Math.min(duration, sh.t1); if (last && last.kind === kind) last.t1 = t1; else spans.push({ t0: sh.t0, t1, kind }); }
    A.cue('ambience', 0, { place: 'dias', spans, gain: spec.ambGain ?? 0.34 }); }
  spec.audio({ ...api, shots });
  const propsUpd = spec.props ? spec.props({ ...api, shots, FR }) : null;
  const captions = segs.map((s) => ({ start: s.at, end: s.end, who: spec.names[s.who] || s.who, text: s.text, lang: spec.en?.has(s.key) ? 'en' : 'pt' })).sort((x, y) => x.start - y.start);
  const hand = (t) => ({ x: 4 * Math.sin(t * 2 * Math.PI * 0.13), y: 3 * Math.sin(t * 2 * Math.PI * 0.11 + 2), r: 0.15 * Math.sin(t * 2 * Math.PI * 0.09 + 0.5) });

  for (const n of [...Object.values(sceneL).map((s) => s.L), vign, topShade, front, title, chip, ques, cap]) overlay.append(n);
  const fitOf = (n) => (n._fit ??= Math.min(1, (spec.safeW ?? 900) / Math.max(1, n.scrollWidth)));
  const pin = (n, t, t0, t1, { x, y, s = 1 }) => {
    s *= fitOf(n);
    if (t < t0 - 0.001 || t > t1 + 0.16) { fade(n, 0); return; }
    const kIn = t0 <= 0 ? 1 : clamp(inv(t0, t0 + 0.3, t)), sp = t0 <= 0 ? 1 : E.spring(kIn), kOut = E.in(clamp(inv(t1, t1 + 0.16, t)));
    fade(n, Math.min(1, kIn * 5) * (1 - kOut));
    const slam = t0 <= 0 && spec.slam !== false ? 1 + 0.1 * Math.exp(-t * 12) : 1;
    css(n, { left: x, top: y, transform: `translate(-50%, -50%) scale(${(s * slam * (0.62 + 0.38 * sp) * (1 - 0.12 * kOut)).toFixed(4)})` });
  };
  const capCache = { i: -2 };
  const midOf = (sh) => { const d = sh.t1 - sh.t0; return (!sh.f2 || sh.t0 === 0) && !sh.noSplit && sh.t1 <= duration && d > 1.9 ? sh.t0 + d * 0.5 : null; };
  const CUTS = shots.flatMap((x) => [x.t0, midOf(x)]).filter((x) => x != null && x > 0);
  const FASTW = spec.fast ? spec.fast(c, S) : [];
  function render(t) {
    const sh = shots.find((x) => t >= x.t0 && t < x.t1) || shots[shots.length - 1], key = sh.scene;
    for (const [name, s] of Object.entries(sceneL)) fade(s.L, name === key ? 1 : 0);
    const sc = sceneL[key];
    // corte de aproximação no meio de plano longo (jump cut): o ritmo não depende de a cena ter sido dividida na mão
    const mid = midOf(sh), second = mid != null && t >= mid;
    const u = sh.win ? clamp(inv(sh.win[0], sh.win[1], t)) : second ? clamp(inv(mid, sh.t1, t)) : clamp(inv(sh.t0, mid ?? sh.t1, t));
    let f = sh.f;
    if (sh.f2 && sh.t0 === 0) f = second ? sh.f2 : sh.f;
    else if (sh.f2) { const e = sh.lin ? u : E.camera(u); f = { s: Math.exp(lerp(Math.log(sh.f.s), Math.log(sh.f2.s), e)), cx: lerp(sh.f.cx, sh.f2.cx, e), cy: lerp(sh.f.cy, sh.f2.cy, e) }; }
    if (second && !sh.f2) f = { s: f.s * 1.2, cx: f.cx, cy: f.cy };
    const kb = sh.bump != null && t >= sh.bump ? (sh.amp ?? 0.05) * Math.exp(-(t - sh.bump) * 9) : 0;
    let sgi = -1; for (let i = 0; i < segs.length; i++) if (segs[i].at <= t) sgi = i;
    const sgs = sgi >= 0 ? segs[sgi] : null, sq = sgs ? t - sgs.at : 9;
    const kv = sgs ? (sgs.key === 'n0' ? 0.05 * Math.exp(-sq * 5) : 0.034 * Math.exp(-sq * 7)) : 0, tilt = sgs && sgs.key !== 'n0' ? (sgi % 2 ? 0.55 : -0.55) * Math.exp(-sq * 6) : 0;
    const s = f.s * (1 + (sh.f2 ? 0 : (sh.creep ?? 0.03)) * E.inOut(u)) * (1 + kb) * (1 + kv) * (spec.slam !== false ? 1 + 0.12 * Math.exp(-t * 7) : 1);
    const hd = hand(t); hd.r += tilt; let sx = 0, sy = 0;
    const hw = 540 / s + 10, hh = 960 / s + 10, fcx = Math.max(hw, Math.min(sc.sc.w - hw, f.cx)), fcy = Math.max(hh, Math.min(sc.sc.h - hh, f.cy));
    for (const sk of sh.shakes || (sh.shake != null ? [sh.shake] : [])) if (t >= sk) { const k = t - sk, am = 14 * Math.exp(-k * 10); sx += am * Math.sin(k * 71); sy += am * Math.cos(k * 59); }
    sc.world.style.transform = `translate(${(540 + hd.x + sx).toFixed(2)}px, ${(960 + hd.y + sy).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${(s * 1.004).toFixed(5)}) translate(${(-fcx).toFixed(2)}px, ${(-fcy).toFixed(2)}px)`;
    for (const I of inst) if (I.scene === key) { const on = !I.p.vis || I.p.vis(t); I.n.style.opacity = on ? '1' : '0'; if (on) draw(I, t); }
    if (propsUpd) propsUpd(t, key, sh);
    // gancho, chip do dia, pergunta final
    pin(title, t, 0, c.titleEnd ?? 2.3, { x: 540, y: spec.titleY ?? 520 });
    let si = -1; STAGES.forEach(([t0], i) => { if (t >= t0) si = i; });
    if (si >= 0 && t < c.cta) {
      const [t0, label, sub] = STAGES[si];
      const k2 = `${label}|${sub}`;
      if (chip.dataset.k !== k2) { chip.dataset.k = k2; chip.innerHTML = `${label}${sub ? `<div style="font:600 30px/1 var(--ui);color:#FFFDF7;margin-top:6px">${sub}</div>` : ''}`; }
      const first = si === 0 && t0 < 0.5;
      const k = first ? clamp(inv(0.2, 0.75, t)) : clamp(inv(t0 + 0.05, t0 + 0.6, t));
      const ke = E.inOut(k), pop = first ? 1 : E.spring(clamp(inv(t0 - 0.02, t0 + 0.2, t)));
      const hideChip = spec.hideChip && spec.hideChip(t);
      fade(chip, hideChip ? 0 : first ? Math.min(1, t / 0.3) : 1);
      css(chip, { left: 540, top: lerp(first ? 330 : 1120, 330, first ? 1 : ke), transform: `translate(-50%, -50%) scale(${(lerp(first ? 1 : 1.8, 1, first ? 1 : ke) * (0.7 + 0.3 * pop)).toFixed(4)})` });
    } else fade(chip, si >= 0 ? Math.max(0, 1 - (t - c.cta) / 0.2) : 0);
    pin(ques, t, Math.max(c.cta, (c.titleEnd ?? 2.3) + 0.17), duration + 1, { x: 540, y: spec.questionY ?? 520 });
    fade(topShade, t < (c.titleEnd ?? 2.3) ? 1 : t >= c.cta ? clamp((t - c.cta) / 0.3) : 0.55);
    // legenda
    let pi = -1; for (let i = 0; i < PAGES.length; i++) if (t >= PAGES[i].start && t < PAGES[i].end) { pi = i; break; }
    const hideCap = spec.hideCap && spec.hideCap(t);
    if (pi < 0 || t >= c.cta - 0.05 || hideCap) { fade(cap, 0); capCache.i = -1; }
    else {
      const pg = PAGES[pi];
      let wi = 0; if (KAR) pg.ws.forEach((w, j) => { if (t >= w.t - 0.03) wi = j; });
      if (capCache.i !== pi || capCache.w !== wi) {
        const newPage = capCache.i !== pi; capCache.i = pi; capCache.w = wi; capCache.wt = KAR ? pg.ws[wi].t : pg.start;
        if (KAR) { const col = spec.hi[pg.s.who] || '#F8C637'; cap.innerHTML = `<div>${pg.ws.map((w, j) => `<span style="color:${j === wi ? col : '#FFFFFF'}">${w.w}</span>`).join(' ')}</div>` + (spec.trans?.[pg.s.key] ? `<div style="margin-top:8px;font:700 50px/1.1 var(--ui);-webkit-text-stroke:10px #14241C;paint-order:stroke;color:#FFF3C4">${spec.trans[pg.s.key]}</div>` : ''); }
        else cap.innerHTML = capHTML(pg);
        if (newPage) { cap.style.transform = 'none'; capCache.fit = Math.min(1, CAPW / Math.max(1, cap.scrollWidth)); }
      }
      const kk = KAR ? E.out(clamp(inv(capCache.wt - 0.03, capCache.wt + 0.09, t))) : E.out(clamp(inv(pg.start, pg.start + 0.1, t)));
      fade(cap, 1); css(cap, { top: spec.capY ? spec.capY(t, key, sh) : 1120, transform: `translate(-50%, -50%) scale(${((0.9 + 0.1 * kk) * (capCache.fit ?? 1)).toFixed(4)})` });
    }
  }
  const samples = (t) => {
    if (CUTS.some((x) => Math.abs(t - x) < 0.02)) return 1;
    return FASTW.some(([a, b]) => t > a && t < b) ? [8, 0.5] : 1;
  };
  return { duration, cues: c, captions, audio: A.items, samples, render, hook: { title: spec.title.replace(/<br>/g, ' ') }, safe: [120, 270, 960, 1248], async ready() { return true; } };
}
