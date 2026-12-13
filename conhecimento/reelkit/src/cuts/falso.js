// FALSO AMIGO ep.1 — "constipated" (Reels, série "erro → reação", ~16 s, SEM VOZ). No Café Central o
// Caio, gripado, pede um chá com "I'm constipated" achando que quer dizer resfriado; o Kenji (o
// barista) congela e imagina o que ele entendeu; o Tato pula no balcão e sopra a dica
// ("resfriado = I have a cold"); o Caio acerta e a pergunta do Kenji emenda no começo.
// Funciona mudo: a fala vai na legenda palavra a palavra, a piada se lê no rosto + 2 adesivos.
// Sem TTS (gasto zero): bocas animadas por ritmo e "digitação" sonora nas palavras.
// Mesmo mecanismo do imigracao-tt.js (cenas, rig do produto, Tato do filme), outro cenário.
import { E, clamp, lerp, inv, pulse, el, css, fade, TatoActor, AudioList } from './kit.js';
import { renderCharacter, EXPRESSIONS } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';
import { CAFE, cafeBitmap, cafeCounterSVG } from './cafe-room.js';
import { align, stick, buildPages, focusLines } from './creator.js';

const COUNTER_TOP = 1290;
const CH = { caio: { x: 300, k: 3.5, eyeH: 267, eye: 716 }, kenji: { x: 830, k: 3.5, eyeH: 227, eye: 837 } };
for (const c of Object.values(CH)) c.feet = c.eye + c.eyeH * c.k;
const at = (who, s, ex, ey) => ({ s, cx: CH[who].x - (ex - 540) / s, cy: CH[who].eye - (ey - 960) / s });
const TATO = { x: 660, y: COUNTER_TOP + 8, h: 300 };
const FR = {
  TWO: { s: 1, cx: 565, cy: 1050 },
  MED2: { s: 1.15, cx: 565, cy: 990 - (800 - 960) / 1.15 },
  C_CU: at('caio', 1.9, 470, 900),
  K_CU: at('kenji', 1.9, 610, 900),
  K_XCU: at('kenji', 2.5, 540, 740),
  T_CU: { s: 1.9, cx: TATO.x, cy: (TATO.y - 0.6 * TATO.h) - (940 - 960) / 1.9 },
};
const POSE = {
  caio: {
    rest: { armL: [10, 4, 'rest'], armR: [16, -50, 'rest'] },
    proud: { armL: [10, 4, 'rest'], armR: [22, -118, 'open'] },
    huh: { armL: [30, 100, 'open'], armR: [30, 100, 'open'] },
    cheer: { armL: [120, 140, 'fist'], armR: [120, 150, 'fist'] },
  },
  kenji: {
    desk: { armL: [36, -70, 'rest'], armR: [14, -40, 'rest'] },
    shock: { armL: [34, 120, 'open'], armR: [34, 120, 'open'] },
    point: { armL: [80, 70, 'point'], armR: [14, -40, 'rest'] },
  },
};
const DES = { caio: DESIGNS.cam, kenji: DESIGNS.sora };
const SHOCK = { eyes: { open: 1.15, pupil: 0.55 }, brows: { y: 0.95 }, mouth: { t: 'wobble', w: 0.55 } };
const DEADPAN = { eyes: { open: 0.55, lid: 6 }, brows: { y: -0.1 }, mouth: { curve: -0.05, w: 0.7 } };
const SICK = { eyes: { open: 0.7, lid: 4 }, brows: { y: 0.3, rot: 4 }, mouth: { curve: 0.25, w: 0.8 } };
const HI = { caio: '#7FE3D5', kenji: '#FF9A8A', tato: '#F8C637' };

export async function create(ctx) {
  const { W, H, overlay } = ctx;
  const A = new AudioList();

  // ------------------------------------------------------------ linha do tempo (sem voz: tempos escritos)
  const L = {
    c1: ['caio', 0.2, 2.3, "I'm constipated, so… a tea?", 'en'],
    k1: ['kenji', 3.3, 4.1, '…Sir?', 'en'],
    t1: ['tato', 6.55, 8.55, 'Constipated = intestino preso.', 'pt'],
    t2: ['tato', 8.65, 10.0, 'Resfriado é “I have a cold”.', 'pt'],
    c2: ['caio', 10.2, 11.45, 'I have a cold!', 'en'],
    k2: ['kenji', 11.95, 13.2, 'Ohhh. Tea it is.', 'en'],
    k3: ['kenji', 13.55, 14.55, 'Anything else?', 'en'],
  };
  const S = {};
  for (const [key, [who, a, b, text, lang]] of Object.entries(L)) S[key] = { key, who, at: a, end: b, text, lang, words: align(text, [], a, b).map((x) => ({ ...x, who })) };
  const duration = 16.0;
  const c = { duration, thud: 2.45, cutK: 2.55, tato: 6.3, tatoOut: 9.74, cutC: 10.0, cutK2: 11.6, cutEnd: 13.5 };
  const segs = Object.values(S);

  // ------------------------------------------------------------ som
  A.cue('music', 0, { sections: [[0, 'vlog'], [duration, 'out']], drops: [[c.thud, c.tato - 0.1]], bpm: 104 });
  A.cue('ambience', 0, { until: duration });
  A.sfx('tap', 0.02, { gain: 0.5 });
  for (const s of segs) if (s.who !== 'tato') for (const w of s.words) A.sfx('tap', w.t, { gain: 0.16 });
  A.sfx('thud', c.thud, { gain: 0.62 });
  A.sfx('crickets', 3.0, { gain: 0.3 });
  A.sfx('boing', c.tato + 0.05, { gain: 0.6 });
  A.sfx('pop', S.t1.at, { gain: 0.3 }); A.sfx('pop', S.t2.at, { gain: 0.3 });
  A.sfx('chip', S.c2.end + 0.04, { gain: 0.55 });
  A.sfx('whoosh', c.cutEnd - 0.1, { gain: 0.3 });
  A.sfx('motif-end', 14.75, { gain: 0.4 });
  const NAME = { caio: 'Caio', kenji: 'Kenji', tato: 'Tato' };
  const captions = segs.map((s) => ({ start: s.at, end: s.end, who: NAME[s.who], text: s.text, lang: s.lang }));

  // ------------------------------------------------------------ cena
  const scene = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, overflow: 'hidden', background: '#EFD3A4' });
  const roomL = el(scene, 'div', 'layer', '', { width: `${CAFE.w}px`, height: `${CAFE.h}px` });
  el(roomL, 'img', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${CAFE.w}px`, height: `${CAFE.h}px` }).src = await cafeBitmap();
  const worldL = el(scene, 'div', 'layer', '', {});
  const box = {};
  const mkBox = (w) => { const D = DES[w], vb = Math.max(250, D.height * 0.92), h = D.height + 38, C = CH[w]; box[w] = el(worldL, 'div', '', '', { position: 'absolute', left: `${C.x - (vb / 2) * C.k}px`, top: `${C.feet - (D.height + 24) * C.k}px`, width: `${vb * C.k}px`, height: `${h * C.k}px` }); };
  mkBox('kenji');
  const tato = new TatoActor(worldL, { id: 'falsott' });
  el(worldL, 'div', '', cafeCounterSVG(), { position: 'absolute', left: '560px', top: `${COUNTER_TOP - 330}px`, width: '700px', height: '1000px' });
  mkBox('caio');
  el(scene, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'radial-gradient(ellipse 72% 56% at 50% 44%, rgba(0,0,0,0) 56%, rgba(40,30,20,.30) 100%), linear-gradient(100deg, rgba(255,214,150,.14), rgba(0,0,0,0) 45%)' });
  const focus = el(scene, 'div', 'layer', focusLines(), { width: `${W}px`, height: `${H}px` });

  // ------------------------------------------------------------ textos
  const sticker = (html, style = {}) => { const n = el(overlay, 'div', '', html, { position: 'absolute', left: '0px', top: '0px', whiteSpace: 'nowrap', transformOrigin: '50% 50%', ...style }); fade(n, 0); return n; };
  const BOX = { padding: '16px 28px 18px', borderRadius: '22px', background: '#FFFDF7', color: '#1C3A2B', font: '600 54px/1.1 var(--display)', boxShadow: '0 14px 30px -16px rgba(0,0,0,.55)', textAlign: 'center' };
  const st = {
    hook: sticker('gripado pedindo chá<br>no Café Central 🤧', { ...BOX, font: '600 58px/1.14 var(--display)' }),
    series: sticker('<span style="font:700 30px/1 var(--ui);letter-spacing:.1em;text-transform:uppercase;color:#F8C637">falso amigo · ep. 1</span>', { padding: '10px 22px', borderRadius: '16px', background: 'rgba(28,58,43,.9)' }),
    fact: sticker('<span style="color:#F8C637">“constipated”</span><br>= PRISÃO DE VENTRE 💀', { padding: '18px 32px 20px', borderRadius: '24px', background: '#1C3A2B', color: '#FFFDF7', font: '700 54px/1.12 var(--display)', textAlign: 'center', border: '6px solid #FFFDF7', boxShadow: '0 20px 40px -18px rgba(0,0,0,.7)' }),
    thought: sticker('<div style="position:relative;width:170px;height:150px;border-radius:50%;background:#FFFDF7;display:grid;place-items:center;font:400 96px/1 var(--display);box-shadow:0 14px 28px -14px rgba(0,0,0,.5)">🚽</div><div style="position:absolute;left:-26px;bottom:-34px;width:34px;height:34px;border-radius:50%;background:#FFFDF7"></div><div style="position:absolute;left:-54px;bottom:-58px;width:20px;height:20px;border-radius:50%;background:#FFFDF7"></div>', {}),
    right: sticker('<span style="color:#1C3A2B">“I have a cold”</span> = estou resfriado ✅', { ...BOX, font: '600 46px/1.1 var(--display)', background: '#F8C637' }),
    ask: sticker('qual falso amigo<br>já te pegou? 💬', { ...BOX, font: '600 56px/1.12 var(--display)' }),
  };
  const cap = el(overlay, 'div', '', '', { position: 'absolute', left: '540px', top: '1165px', transform: 'translate(-50%, -50%)', textAlign: 'center', whiteSpace: 'nowrap', font: '700 76px/1.05 var(--display)', color: '#FFFDF7', letterSpacing: '-.005em', WebkitTextStroke: '14px #14241C', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(20,36,28,.28)' });
  el(overlay, 'div', '', 'Conteúdo de IA · exemplo animado', { position: 'absolute', left: '540px', top: '1210px', transform: 'translateX(-50%)', whiteSpace: 'nowrap', font: '700 32px/1 Arial, sans-serif', color: '#FFFDF7', background: '#14241C', padding: '0 12px' });
  const PAGES = buildPages(segs.map((s) => s.words));

  // ------------------------------------------------------------ direção das duas
  const K = { caio: { P: [], X: [], L: [] }, kenji: { P: [], X: [], L: [] } };
  const pk = (w, t, p, dur = 0.24, ease = 'inOut') => K[w].P.push([t, p, dur, ease]);
  const xk = (w, t, e) => K[w].X.push([t, e]);
  const lk = (w, t, l, view = w === 'caio' ? 'q34' : 'q34r') => K[w].L.push([t, l, view]);
  pk('caio', 0, 'rest', 0); xk('caio', 0, 'smallSmile'); lk('caio', 0, [0.6, 0]);
  pk('caio', S.c1.at - 0.05, 'proud', 0.2, 'spring'); xk('caio', S.c1.at - 0.05, 'excited');
  pk('caio', S.c1.end + 0.1, 'rest', 0.3); xk('caio', c.thud, 'confused');
  pk('caio', c.tato, 'rest', 0.3); xk('caio', c.tato, 'surprised'); lk('caio', c.tato + 0.1, [0.5, 0.45]);
  xk('caio', S.t2.at, SICK); pk('caio', S.t2.at, 'rest', 0.3);
  pk('caio', S.c2.at - 0.08, 'cheer', 0.16, 'spring'); xk('caio', S.c2.at - 0.08, 'excited'); lk('caio', S.c2.at - 0.08, [0.6, 0]);
  pk('caio', S.c2.end + 0.2, 'rest', 0.35); xk('caio', S.c2.end + 0.2, 'laugh');
  xk('caio', 14.55, 'smallSmile'); lk('caio', 14.55, [0, 0], 'front');
  pk('kenji', 0, 'desk', 0); xk('kenji', 0, 'listening'); lk('kenji', 0, [-0.6, 0]);
  pk('kenji', c.thud, 'shock', 0.14, 'spring'); xk('kenji', c.thud, SHOCK);
  xk('kenji', S.k1.at - 0.05, DEADPAN); lk('kenji', S.k1.at, [-0.3, -0.5]);
  lk('kenji', 5.0, [-0.6, 0.3]);
  pk('kenji', c.tato - 0.1, 'desk', 0.4); xk('kenji', c.tato + 0.1, 'surprised'); lk('kenji', c.tato + 0.12, [-0.55, 0.45]);
  xk('kenji', S.t2.at, 'listening'); lk('kenji', S.c2.at, [-0.6, 0]);
  xk('kenji', S.c2.end + 0.1, 'smallSmile'); pk('kenji', S.k2.at - 0.05, 'point', 0.25, 'out');
  pk('kenji', S.k2.end + 0.1, 'desk', 0.3); xk('kenji', S.k3.at - 0.1, 'smallSmile'); lk('kenji', S.k3.at, [-0.6, 0]);
  for (const w of ['caio', 'kenji']) for (const Lst of Object.values(K[w])) Lst.sort((a, b) => a[0] - b[0]);
  const lastIdx = (list, t) => { let i = 0; for (let j = 0; j < list.length; j++) if (list[j][0] <= t) i = j; return i; };
  function armOf(w, t, side) {
    const P = K[w].P, i = lastIdx(P, t), [t1, n1, d1, ease] = P[i], cur = POSE[w][n1][side];
    if (!d1 || !i) return cur;
    const prev = POSE[w][P[i - 1][1]][side], k = E[ease](clamp(inv(t1, t1 + d1, t)));
    return [lerp(prev[0], cur[0], k), lerp(prev[1], cur[1], k), k < 0.5 ? prev[2] : cur[2], k < 0.5 ? prev[3] : cur[3]];
  }
  function lookOf(w, t) {
    const Ls = K[w].L, i = lastIdx(Ls, t), [t1, l1, v1] = Ls[i];
    if (!i) return { look: l1, view: v1 };
    const [, l0] = Ls[i - 1], k = E.inOut(clamp(inv(t1, t1 + 0.16, t)));
    return { look: [lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k)], view: v1 };
  }
  const BLINK = { caio: [1.3, 4.4, 8.1, 12.5], kenji: [1.7, 5.6, 9.2, 13.9] };
  function draw(w, t) {
    const X = K[w].X; const expr = X[lastIdx(X, t)][1];
    const exprCurve = (typeof expr === 'string' ? EXPRESSIONS[expr]?.mouth?.curve : expr.mouth?.curve) ?? 0.1;
    const sg = segs.find((s) => s.who === w && t >= s.at - 0.04 && t <= s.end + 0.06);
    const { look, view } = lookOf(w, t);
    const ov = { eyes: { look: look.map((x) => +x.toFixed(3)) } };
    let lvl = 0, nod = 0, gest = 0;
    if (sg) {
      const ph = Math.abs(Math.sin((t - sg.at) * Math.PI * 5.2));
      ov.mouth = { open: +(0.12 + 0.55 * ph).toFixed(2), w: 0.8, curve: Math.max(0, exprCurve * 0.6) };
      lvl = ph;
      const u = (t - sg.words[0].t) / 0.45;
      if (u > 0 && u < 1) { const b = Math.sin(Math.PI * u); nod += 2 * b; gest += 4 * b; }
    }
    const g = (a) => (a[2] === 'rest' && !a[3] ? a : [a[0], +(a[1] + gest).toFixed(2), a[2], a[3]]);
    const clean = (a) => a.filter((x) => x !== undefined).map((x) => (typeof x === 'number' ? +x.toFixed(2) : x));
    const ph = w === 'caio' ? 0 : 1.7;
    const hop = w === 'caio' && t > S.c2.at - 0.08 && t < S.c2.at + 0.42 ? 22 * Math.sin(Math.PI * (t - S.c2.at + 0.08) / 0.5) : 0;
    const recoil = w === 'kenji' && t > c.thud ? 10 * Math.exp(-(t - c.thud) * 5) : 0;
    const pose = {
      armL: clean(g(armOf(w, t, 'armL'))), armR: clean(g(armOf(w, t, 'armR'))),
      body: { rot: +(0.6 * Math.sin(t * 2 * Math.PI * 0.17 + ph) - recoil * 0.4).toFixed(2), dy: +(-0.8 * lvl - 0.4 * Math.sin(t * 2 * Math.PI * 0.23 + ph) - hop).toFixed(2) },
      head: { nod: +nod.toFixed(2) },
    };
    const o = { pose, expr, overlay: ov, blink: BLINK[w].some((b) => t >= b && t < b + 0.12), view, headExtra: +(1.6 * Math.sin(t * 2 * Math.PI * 0.11 + ph)).toFixed(2) };
    const key = JSON.stringify(o);
    if (key !== box[w].dataset.k) { box[w].dataset.k = key; box[w].innerHTML = renderCharacter(DES[w], o).replace('<svg ', '<svg width="100%" height="100%" style="display:block;overflow:visible" '); }
  }

  // ------------------------------------------------------------ o Tato no balcão
  const tatoVis = [];
  for (const s of [S.t1, S.t2]) for (let t = s.at; t < s.end; t += 0.09) tatoVis.push([t, 0.35 + 0.5 * Math.abs(Math.sin(t * 31)), 0.8]);
  tato.bake({
    seed: 29, marks: false,
    moods: [[0, 'idle'], [c.tato, 'greeting', { markAlpha: 0 }], [S.t1.at, 'encouraging', { markAlpha: 0, arm: 70 }], [S.t2.at, 'encouraging', { markAlpha: 0, arm: 70 }]],
    gestures: [[c.tato + 0.25, 'wave'], [S.t2.at + 0.2, 'point']],
    blinks: [c.tato + 0.9, S.t2.end + 0.1],
    speech: [{ visemes: tatoVis }],
  }, duration);
  const tatoU = (t) => (t - c.tato) / 0.5;
  const tatoY = (t) => {
    if (t < c.tato) return TATO.y + 420;
    if (t >= c.tatoOut) return TATO.y + 420 * E.in(clamp((t - c.tatoOut) / 0.26));
    const u = tatoU(t); return TATO.y + 420 * (u >= 1 ? 0 : Math.exp(-5.2 * u) * Math.cos(9.5 * u));
  };

  // ------------------------------------------------------------ planos
  const shots = [
    [0, c.cutK, 'TWO', { creep: 0.05, bump: 0.38, amp: 0.04 }],
    [c.cutK, c.tato, 'K_CU', { creep: 0.08, shake: c.cutK }],
    [c.tato, c.cutC, 'T_CU', { creep: 0.05 }],
    [c.cutC, c.cutK2, 'C_CU', { bump: S.c2.at, amp: 0.05, shake: S.c2.at }],
    [c.cutK2, c.cutEnd, 'K_CU', { creep: 0.04 }],
    [c.cutEnd, duration + 1, 'MED2', { creep: 0.05 }],
  ].map(([t0, t1, frame, o = {}]) => ({ t0, t1, frame, ...o }));
  const shotAt = (t) => shots.find((s) => t >= s.t0 && t < s.t1) || shots[shots.length - 1];
  function camAt(t, sh) {
    const f = FR[sh.frame], u = clamp(inv(sh.t0, sh.t1, t));
    const kb = sh.bump != null && t >= sh.bump ? (sh.amp ?? 0.05) * Math.exp(-(t - sh.bump) * 9) : 0;
    const push = (1 + (sh.creep ?? 0.03) * E.inOut(u)) * (1 + kb);
    const ey = sh.frame.startsWith('C_') ? CH.caio.eye : sh.frame.startsWith('K_') ? CH.kenji.eye : f.cy;
    return { s: f.s * push, cx: f.cx, cy: f.cy + (ey - f.cy) * (1 - 1 / push) };
  }
  const shake = (t, sh) => { if (sh.shake == null || t < sh.shake) return [0, 0]; const k = t - sh.shake, a = 14 * Math.exp(-k * 11); return [a * Math.sin(k * 71), a * Math.cos(k * 59)]; };
  const hand = (t) => ({ x: 4 * Math.sin(t * 2 * Math.PI * 0.13), y: 3 * Math.sin(t * 2 * Math.PI * 0.11 + 2), r: 0.15 * Math.sin(t * 2 * Math.PI * 0.09 + 0.5) });

  // ------------------------------------------------------------ quadro
  const capCache = { i: -2, cur: -2 };
  function render(t) {
    const sh = shotAt(t);
    const cm = camAt(t, sh), hd = hand(t), [sx, sy] = shake(t, sh);
    const tw = `translate(${(540 + hd.x + sx).toFixed(2)}px, ${(960 + hd.y + sy).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${cm.s.toFixed(5)}) translate(${(-cm.cx).toFixed(2)}px, ${(-cm.cy).toFixed(2)}px)`;
    if (worldL.style.transform !== tw) worldL.style.transform = tw;
    const rs = 0.8 * cm.s, rcx = CAFE.cx + (cm.cx - 565) / 0.8, rcy = CAFE.cy + (cm.cy - 1050) / 0.8;
    const tr = `translate(${(540 + 0.6 * (hd.x + sx)).toFixed(2)}px, ${(960 + 0.6 * (hd.y + sy)).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${rs.toFixed(5)}) translate(${(-rcx).toFixed(2)}px, ${(-rcy).toFixed(2)}px)`;
    if (roomL.style.transform !== tr) roomL.style.transform = tr;
    draw('caio', t); draw('kenji', t);
    tato.frame(t, { x: TATO.x, y: tatoY(t), h: TATO.h, o: t >= c.tato && t < c.tatoOut + 0.28 ? 1 : 0 });
    const ty = tatoY(t), top = ty - TATO.h * (207 / 220), cut = Math.max(0, top + TATO.h - (COUNTER_TOP + 6));
    tato.n.style.clipPath = `inset(-40px -40px ${cut.toFixed(1)}px -40px)`;
    const u = tatoU(t), sq = t >= c.tato && u < 1.4 ? 0.12 * Math.exp(-3.6 * u) * Math.sin(9.5 * u) : 0;
    tato.n.style.transform = `scale(${(1 - sq).toFixed(4)}, ${(1 + sq).toFixed(4)})`;
    const fk = pulse(t, c.thud, c.cutK + 0.9, 0.03, 0.1);
    fade(focus, fk * 0.6);
    if (fk > 0) css(focus, { transform: `rotate(${(Math.floor(t * 8) % 2 ? 1 : -1).toFixed(1)}deg) scale(1.05)`, transformOrigin: '50% 40%' });
    const s = (n, t0, t1, x, y, rot = 0, sc = 1) => stick(n, t, t0, t1, { x, y, rot, s: sc });
    s(st.hook, -1, c.cutK - 0.3, 540, 400, -2);
    s(st.series, -1, c.cutK - 0.3, 540, 300, 0, 0.9);
    s(st.fact, c.cutK + 0.45, c.tato - 0.3, 540, 385, 0, 0.85);
    s(st.thought, c.cutK + 0.7, c.tato - 0.3, 760, 640, 3);
    fade(st.right, 0); // Redundante com a legenda; removida para liberar o rosto.
    s(st.ask, 14.5, duration + 1, 540, 990, 2);
    let pi = -1; for (let i = 0; i < PAGES.length; i++) if (t >= PAGES[i].start && t < PAGES[i].end) { pi = i; break; }
    if (pi < 0) { fade(cap, 0); capCache.i = -1; }
    else {
      const pg = PAGES[pi], col = HI[pg.words[0].who] || '#F8C637';
      if (capCache.i !== pi) { capCache.i = pi; capCache.cur = -2; cap.innerHTML = pg.words.map((x, i) => `<span data-i="${i}">${x.w}</span>`).join(' '); }
      let cur = -1; pg.words.forEach((x, i) => { if (t >= x.t - 0.03) cur = i; });
      if (capCache.cur !== cur) { capCache.cur = cur; cap.querySelectorAll('span').forEach((n, i) => { n.style.color = i === cur ? col : '#FFFDF7'; }); }
      const k = E.out(clamp(inv(pg.start, pg.start + 0.1, t)));
      fade(cap, 1); css(cap, { transform: `translate(-50%, -50%) scale(${(0.88 + 0.12 * k).toFixed(4)})` });
    }
  }
  const CUTS = shots.map((x) => x.t0).filter((x) => x > 0);
  const samples = (t) => {
    if (CUTS.some((x) => Math.abs(t - x) < 0.02)) return 1;
    const near = (a, w0) => a != null && t > a && t < a + w0;
    if (near(c.tato, 0.6) || near(c.thud, 0.3) || near(S.c2.at - 0.08, 0.5)) return [8, 0.5];
    return 1;
  };
  return { duration, cues: c, captions, audio: A.items, samples, render, hook: { title: 'gripado pedindo chá no Café Central' }, safe: [120, 270, 960, 1248], async ready() { return true; } };
}


