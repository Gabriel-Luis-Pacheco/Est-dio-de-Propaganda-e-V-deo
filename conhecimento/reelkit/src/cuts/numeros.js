// "NÚMERO GRANDE EM INGLÊS" 9:16 (Reels, ~36 s) — v2, 05/11. Formato da @fluently.mey: a criadora fala para a
// câmera enquanto a escada 1, 10, 100 … 10^18 fica na tela e a palavra em inglês acende ao lado de cada número
// quando é dita. Aqui a criadora é a Yasmin (design "mina") no quarto de Batata City.
// v1 reprovada pelo dono ("bugado, travado, pacing ruim, voz ruim, animação ruim"). Causas medidas e o que mudou:
//  • voz em frases soltas com ~1,4 s de ar entre números → agora blocos "um, one. dez, ten…" cortados nos respiros
//    com tempos REAIS de palavra (Whisper), um número a cada ~1,2 s;
//  • 22% dos quadros eram idênticos (movimento calmo demais, dois planos quase iguais) → uma câmera contínua
//    (aproximação + mão), beats a cada número (cabeça, braço, olhar para a escada), expressão que cresce com o número;
//  • escada pulava de escala → agora uma barra suave desliza até a linha da vez.
import { E, clamp, lerp, inv, el, css, fade, AudioList } from './kit.js';
import { residentMouth, envAt } from '../core/visemes.js';
import { renderCharacter, EXPRESSIONS } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';
import { roomSVG, ROOM } from './room.js';
import { stick, buildPages, segVoice } from './creator.js';

const K = 6, Y0 = 124;
const POSE = {
  rest: { armL: [10, 4, 'rest'], armR: [10, 4, 'rest'] },
  explain: { armL: [34, -32, 'open'], armR: [36, -22, 'open'] },
  tada: { armL: [62, 115, 'open'], armR: [62, 115, 'open'] },
  count1: { armL: [10, 4, 'rest'], armR: [24, -150, 'point'] },
  count2: { armL: [24, -150, 'point'], armR: [24, -150, 'point'] },
  ten: { armL: [118, 150, 'open'], armR: [118, 150, 'open'] },
  shrug: { armL: [30, 100, 'open'], armR: [30, 100, 'open'] },
  cheer: { armL: [120, 140, 'fist'], armR: [120, 140, 'fist'] },
  pointR: { armL: [12, -20, 'rest'], armR: [84, 92, 'point'] },
};
const SMUG = { eyes: { open: 0.7, low: 0.3 }, brows: { y: 0.3, rot: -4 }, mouth: { curve: 0.7, w: 0.9, asym: 0.3 } };
// pose e expressão por número da escada (k = expoente 0…18): cresce com o tamanho do número
const poseOf = (k) => (k < 9 ? (k % 2 ? 'explain' : 'count1') : k < 12 ? 'ten' : k < 15 ? 'shrug' : k < 18 ? 'count2' : 'cheer');
const exprOf = (k) => (k < 4 ? 'smallSmile' : k < 9 ? 'excited' : k < 15 ? 'surprised' : k < 18 ? 'excited' : 'proud');
// câmera: UM plano contínuo (a Yasmin à direita, a escada ocupa a esquerda); o quarto tem escala própria
const CAM = { s0: 0.7, s1: 0.76, cx: 410, cy0: 1060, cy1: 1082 };
const ROOMS = 0.78, ROOMCY = 1369;
const NAMES = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion'];
const ladderWord = (k) => `${['One', 'Ten', 'One hundred'][k % 3]}${k >= 3 ? ' ' + NAMES[Math.floor(k / 3)] : ''}`;
const ENG = /^(one|ten|hundred|thousand|million|billion|trillion|quadrillion|quintillion)$/;
const tok = (w) => w.w.toLowerCase().replace(/[^a-z]/g, '');
const bell = (u) => Math.sin(Math.PI * clamp(u));
const smooth = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };

export async function create(ctx) {
  const { W, H, overlay, voices: V } = ctx;
  const A = new AudioList();
  const segs = [], hit = [], pairT = [], SPD = {};
  let T = 0.03;
  /** Um trecho [a, b] (s, no arquivo) posto na linha do tempo; devolve o segmento com palavras em tempo de filme. */
  const sped = (id) => { const sp = /^nmN/.test(id) ? 1.12 : 1.1, v = V.lines[id]; if (SPD[id]) return SPD[id]; const env = []; for (let j = 0; j * sp <= v.env.length - 1; j++) { const x = j * sp, k = Math.floor(x), u = x - k; env.push(v.env[k] * (1 - u) + (v.env[k + 1] ?? v.env[k]) * u); } return (SPD[id] = { ...v, sp, file: `audio/voices/final/${sp === 1.1 ? 'fast' : 'fast-' + sp}/${id}.wav`, on: v.on / sp, off: v.off / sp, duration: v.duration ? v.duration / sp : undefined, spans: v.spans.map(([x, y]) => [x / sp, y / sp]), env, words: v.words.map((w) => ({ ...w, t: w.t / sp, e: w.e / sp })) }); };
  const put = (id, a0, b0, gap) => {
    T += gap;
    const v = sped(id), a = a0 / v.sp, bb = Math.min(b0 / v.sp + 0.12, v.duration ?? b0);
    A.clip(id, T, a, bb, V, { file: v.file }); A.items[A.items.length - 1].normWhole = true;
    const inw = v.words.filter((w) => w.t >= a - 0.02 && w.t < bb);
    const sg = { id, at: T, end: T + bb - a, a, b: bb, voice: segVoice(v, a, bb, inw), words: inw.map((w) => ({ w: w.w, t: w.t - a + T, e: Math.min(w.e, bb) - a + T })) };
    segs.push(sg); T = sg.end;
    return sg;
  };
  // gancho: duas frases, com o respiro cortado
  const wH = sped('nmH').words;
  const hi = wH.findIndex((w) => tok(w) === 'repete');
  put('nmH', 0.0, (wH[hi - 1].e + 0.1) * 1.1, 0);
  const hookEnd = T;
  const sgH2 = put('nmH', (wH[hi].t - 0.06) * 1.1, V.lines.nmH.duration, 0.07);
  // a escada: um trecho de voz por número (nmN0…nmN18, cada um gravado e conferido sozinho), sem cortar por tempo de palavra
  for (let k = 0; k < 19; k++) {
    const id = 'nmN' + k, v = V.lines[id];
    const sg = put(id, Math.max(0, v.on - 0.04), v.off, k === 0 ? 0.12 : 0.5);
    pairT.push(sg.at); hit.push(sg.at + 0.04);
  }
  if (hit.length !== 19) throw new Error(`escada: ${hit.length} números, esperava 19`);
  const quint = hit[18], ladderEnd = T;
  // a piada: "Pronto." … beat … "Agora só falta você ter um quintilhão."
  const wE = sped('nmE').words, ei = wE.findIndex((w) => tok(w) === 'agora');
  put('nmE', 0.0, (wE[ei - 1].e + 0.1) * 1.1, 0.4);
  const sgE2 = put('nmE', (wE[ei].t - 0.06) * 1.1, V.lines.nmE.duration, 0.25);
  const sgQ = put('nmQ', 0.0, V.lines.nmQ.duration, 0.3);
  const endAt = T + 0.3, duration = +(endAt + 1.8).toFixed(3);

  // ------------------------------------------------------------ som
  A.cue('music', 0, { sections: [[0, 'vlog'], [duration, 'out']], drops: [[ladderEnd + 0.02, sgE2.at + 0.02]], bpm: 104 });
  hit.forEach((t, i) => A.sfx(i === 18 ? 'stamp' : i % 3 === 2 ? 'chip' : 'pop', t - 0.02, { gain: i === 18 ? 0.6 : i % 3 === 2 ? 0.35 : 0.14 }));
  A.sfx('whoosh', 0.02, { gain: 0.3 });
  A.sfx('chip', sgE2.words[3].t, { gain: 0.5 });
  A.sfx('motif-end', endAt - 0.1, { gain: 0.5 });

  // ------------------------------------------------------------ cena
  const scene = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, overflow: 'hidden', background: '#F1CDBC' });
  const roomL = el(scene, 'div', 'layer', '', { width: `${ROOM.w}px`, height: `${ROOM.h}px` });
  const roomImg = el(roomL, 'img', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${ROOM.w}px`, height: `${ROOM.h}px` });
  roomImg.src = await roomBitmap(); await roomImg.decode();
  const worldL = el(scene, 'div', 'layer', '', {});
  el(worldL, 'div', '', '', { position: 'absolute', left: '20px', top: '240px', width: '1040px', height: '1640px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(120,52,60,.20), rgba(120,52,60,0))' });
  const minaBox = el(worldL, 'div', '', '', { position: 'absolute', left: `${540 - 125 * K}px`, top: `${Y0}px`, width: `${250 * K}px`, height: `${296 * K}px` });
  el(scene, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'linear-gradient(90deg, rgba(28,20,24,.66) 0%, rgba(28,20,24,.46) 40%, rgba(28,20,24,0) 72%)' });
  el(scene, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'radial-gradient(ellipse 78% 62% at 50% 44%, rgba(0,0,0,0) 58%, rgba(70,24,34,.30) 100%)' });

  // ------------------------------------------------------------ escada (posições do original: x 10 %, y 30–72 %)
  const LX = 108, LY = 576, RH = 43, FS = 32;
  const ladder = el(overlay, 'div', '', '', { position: 'absolute', left: `${LX}px`, top: `${LY}px`, width: '860px', height: `${19 * RH}px` });
  const bar = el(ladder, 'div', '', '', { position: 'absolute', left: '-18px', top: '0px', width: '800px', height: `${RH - 4}px`, borderRadius: '14px', background: 'rgba(248,198,55,.20)', boxShadow: '0 0 0 3px rgba(248,198,55,.34)' });
  const NUM = ['1', '10', '100', '1,000', '10,000', '100,000', '1,000,000', '10,000,000', '100,000,000', '1,000,000,000', '10,000,000,000', '100,000,000,000', '1,000,000,000,000', '10,000,000,000,000', '100,000,000,000,000', '1,000,000,000,000,000', '10,000,000,000,000,000', '100,000,000,000,000,000', '1,000,000,000,000,000,000'];
  const rows = NUM.map((txt, k) => {
    const row = el(ladder, 'div', '', '', { position: 'absolute', left: '0px', top: `${k * RH}px`, height: `${RH}px`, whiteSpace: 'nowrap', font: `700 ${FS}px/${RH}px var(--display)`, color: '#FFFDF7', WebkitTextStroke: '5px rgba(20,14,18,.88)', paintOrder: 'stroke fill' });
    el(row, 'span', '', txt, { display: 'inline-block', width: `${txt.length * 19.2}px` });
    const word = el(row, 'span', '', ladderWord(k), { color: '#F8C637', marginLeft: '14px', display: 'inline-block', transformOrigin: '0 50%', padding: '0 10px', borderRadius: '12px', background: 'rgba(20,14,18,.5)', fontSize: '27px', WebkitTextStroke: '0px' });
    return { row, word };
  });

  // ------------------------------------------------------------ textos
  const sticker = (html, style = {}) => { const n = el(overlay, 'div', '', html, { position: 'absolute', left: '0px', top: '0px', whiteSpace: 'nowrap', transformOrigin: '50% 50%', ...style }); fade(n, 0); return n; };
  const BOX = { padding: '16px 28px 18px', borderRadius: '22px', background: '#FFFDF7', color: '#1C3A2B', font: '600 54px/1.08 var(--display)', boxShadow: '0 14px 30px -16px rgba(20,36,28,.55)', textAlign: 'center' };
  const st = {
    title: sticker('número <b style="color:#2E7D4F">GRANDE</b><br>em inglês 🔢', { ...BOX, font: '600 64px/1.08 var(--display)' }),
    saldo: sticker('meu saldo: R$ 12,47 💸', { ...BOX, font: '600 50px/1 var(--display)', background: '#1C3A2B', color: '#FFF3C9', border: '6px solid #FFFDF7' }),
  };
  const badge = el(overlay, 'div', '', '<img src="/assets/icons/icon-512.png" alt="" style="width:52px;height:52px;border-radius:14px;display:block"><span>BataTalk</span>', { position: 'absolute', left: '940px', top: '520px', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#FFFDF7', font: '600 28px/1 var(--display)', padding: '10px 16px 12px', borderRadius: '20px', background: 'rgba(20,14,18,.55)' });
  const endCard = el(overlay, 'div', '', '<img src="/assets/icons/icon-512.png" alt="" style="width:170px;height:170px;border-radius:44px;display:block;box-shadow:0 20px 40px -18px rgba(0,0,0,.6)"><span style="margin-top:22px">BataTalk</span><small style="font:500 34px/1.1 var(--display);opacity:.8;margin-top:8px">treine inglês falando</small>', { position: 'absolute', left: '0px', top: '0px', width: `${W}px`, height: `${H}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(24,16,20,.93)', color: '#FFFDF7', font: '700 80px/1 var(--display)' });
  fade(endCard, 0);
  const cap = el(overlay, 'div', '', '', { position: 'absolute', left: '540px', top: '1610px', transform: 'translate(-50%, -50%)', textAlign: 'center', whiteSpace: 'nowrap', font: '700 66px/1.05 var(--display)', color: '#FFFDF7', WebkitTextStroke: '14px #14241C', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(20,36,28,.28)' });
  const ptSegs = segs.filter((s) => ['nmH', 'nmE', 'nmQ'].includes(s.id));
  const PAGES = buildPages(ptSegs.filter((s) => !(s.id === 'nmH' && s === segs[0])).map((s) => s.words));
  const captions = [
    ...ptSegs.map((s) => ({ start: s.at, end: s.end, who: 'Yasmin', text: s.words.map((w) => w.w).join(' '), lang: 'pt' })),
    ...segs.filter((s) => /^nmN/.test(s.id)).map((s) => ({ start: s.at, end: s.end, who: 'Yasmin', text: s.words.map((w) => w.w).join(' '), lang: 'en' })),
  ];

  // ------------------------------------------------------------ Yasmin: direção contínua
  const activeSeg = (t) => segs.find((s) => t >= s.at - 0.03 && t <= s.end + 0.09);
  const kAt = (t) => { let k = -1; for (let i = 0; i < 19; i++) if (pairT[i] - 0.05 <= t) k = i; return k; };
  const PK = [[0, 'explain'], [sgH2.at - 0.05, 'tada']];
  pairT.forEach((t, k) => PK.push([t - 0.2, poseOf(k)]));
  PK.push([sgE2.at - 0.05, 'shrug'], [sgQ.at - 0.05, 'pointR']);
  PK.sort((a, b) => a[0] - b[0]);
  const XK = [[0, 'excited']];
  pairT.forEach((t, k) => { if (k === 0 || exprOf(k) !== exprOf(k - 1)) XK.push([t - 0.1, exprOf(k)]); });
  XK.push([sgE2.at - 0.4, SMUG], [sgQ.at - 0.05, 'smallSmile'], [sgQ.end - 0.5, 'laugh']);
  XK.sort((a, b) => a[0] - b[0]);
  const lastKey = (list, t) => { let r = list[0]; for (const x of list) { if (x[0] <= t) r = x; else break; } return r; };
  function arm(t, side) {
    let i = 0; for (let j = 0; j < PK.length; j++) if (PK[j][0] <= t) i = j;
    const cur = POSE[PK[i][1]][side];
    if (!i) return cur;
    const prev = POSE[PK[i - 1][1]][side], k = E.inOut(clamp(inv(PK[i][0], PK[i][0] + 0.32, t)));
    return [lerp(prev[0], cur[0], k), lerp(prev[1], cur[1], k), k < 0.5 ? prev[2] : cur[2]];
  }
  // olhar: dá uma espiada na escada logo que cada número começa, e volta para a câmera
  const gaze = (t) => {
    let g = [0.05, 0];
    for (const p of pairT) { const u = (t - p) / 0.55; if (u > 0 && u < 1) { const k = bell(u) ** 0.7; g = [lerp(0.05, -0.6, k), lerp(0, 0.38, k)]; } }
    return g;
  };
  const BLINKS = [1.1, 3.3, 5.6, 7.9, 10.4, 12.7, 15.2, 17.4, 19.8, 22.1, 24.6, 26.9, 29.3, 31.6, 33.9];
  const blinkAt = (t) => BLINKS.some((b) => t >= b && t < b + 0.12);
  function minaFrame(t) {
    const expr = lastKey(XK, t)[1], sg = activeSeg(t), k = kAt(t);
    const exprCurve = (typeof expr === 'string' ? EXPRESSIONS[expr]?.mouth?.curve : expr.mouth?.curve) ?? 0.1;
    const ov = { eyes: { look: gaze(t).map((x) => +x.toFixed(3)) } };
    let lvl = 0;
    if (sg) {
      const m = residentMouth(sg.voice, sg.at, t, 0.95);
      if (m && m.t !== 'line') ov.mouth = { ...m, curve: Math.max(m.curve ?? 0, exprCurve * 0.6) };
      for (let q = -4; q <= 4; q++) lvl += envAt(sg.voice, t - sg.at + sg.voice.on + q * 0.05) / 9;
    }
    // a cada número: um aceno de cabeça, um tranco no antebraço e a cabeça inclina para um lado (alternando)
    let nod = 0, gest = 0;
    if (k >= 0) { const u = (t - pairT[k]) / 0.5; if (u > 0 && u < 1) { nod = 3.2 * bell(u); gest = 11 * bell(u); } }
    const prevSign = k > 0 ? (k % 2 ? -1 : 1) : 0, tilt = lerp(prevSign * 2.6, (k % 2 ? 1 : -1) * 2.6, k >= 0 ? smooth((t - pairT[k]) / 0.35) : 0);
    const headExtra = tilt + 1.6 * Math.sin(t * 2 * Math.PI * 0.23 + 0.6);
    const L = arm(t, 'armL'), R = arm(t, 'armR');
    const g = (a, s) => (a[2] === 'rest' ? a : [a[0], +(a[1] + s * gest + 4.5 * Math.sin(t * 2 * Math.PI * 0.55 + (s > 0 ? 0 : 2))).toFixed(2), a[2]]);
    const r2 = (a) => a.map((x) => (typeof x === 'number' ? +x.toFixed(2) : x));
    const bob = k >= 0 ? bell((t - pairT[k]) / 0.5) : 0;
    const pose = { armL: r2(g(L, -1)), armR: r2(g(R, 1)), body: { rot: +(1.7 * Math.sin(t * 2 * Math.PI * 0.21) + 0.6 * Math.sin(t * 2 * Math.PI * 0.53)).toFixed(2), dy: +(-0.8 * lvl - 1.3 * bob - 0.9 * Math.sin(t * 2 * Math.PI * 0.62)).toFixed(2) }, head: { nod: +(nod + 1.2 * Math.sin(t * 2 * Math.PI * 0.31)).toFixed(2), turn: +(0.14 * Math.sin(t * 2 * Math.PI * 0.17)).toFixed(3) }, legL: { x: +(10 + 2.2 * Math.sin(t * 2 * Math.PI * 0.21)).toFixed(2) }, legR: { x: +(10 - 2.2 * Math.sin(t * 2 * Math.PI * 0.21)).toFixed(2) } };
    const o = { pose, expr: t > sgQ.end - 0.5 ? 'laugh' : expr, overlay: ov, blink: blinkAt(t), headExtra: +headExtra.toFixed(2) };
    const key = JSON.stringify(o);
    if (key !== minaBox.dataset.k) { minaBox.dataset.k = key; minaBox.innerHTML = renderCharacter(DESIGNS.mina, o).replace('<svg ', '<svg width="100%" height="100%" style="display:block;overflow:visible" '); }
  }
  // câmera de mão: deriva lenta em duas frequências, aproximação contínua e um soco de zoom nos números grandes
  const hand = (t) => ({ x: 6 * Math.sin(t * 2 * Math.PI * 0.13) + 2.5 * Math.sin(t * 2 * Math.PI * 0.41), y: 4 * Math.sin(t * 2 * Math.PI * 0.11 + 2) + 2 * Math.sin(t * 2 * Math.PI * 0.37 + 1), r: 0.22 * Math.sin(t * 2 * Math.PI * 0.09 + 0.5) });
  const BIG = [hit[9], hit[12], hit[15], hit[18]];
  const punch = (t) => BIG.reduce((s, b) => { const u = (t - (b - 0.04)) / 0.34; return u > 0 && u < 1 ? Math.max(s, Math.sin(Math.PI * u) ** 0.8) : s; }, 0);
  const capCache = { i: -2, cur: -2 };
  const barY = (t) => {
    const k = kAt(t); if (k < 0) return null;
    const u = clamp((t - pairT[k]) / 0.18), from = k ? (k - 1) * RH : k * RH;
    return lerp(from, k * RH, E.out(u));
  };

  function render(t) {
    const u = clamp(t / ladderEnd), cm = { s: lerp(CAM.s0, CAM.s1, E.inOut(u)) * (1 + 0.035 * punch(t)), cx: CAM.cx, cy: lerp(CAM.cy0, CAM.cy1, u) }, hd = hand(t);
    const tw = `translate(${(540 + hd.x).toFixed(2)}px, ${(960 + hd.y).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${cm.s.toFixed(5)}) translate(${(-cm.cx).toFixed(2)}px, ${(-cm.cy).toFixed(2)}px)`;
    if (worldL.style.transform !== tw) worldL.style.transform = tw;
    const rs = ROOMS * (1 + 0.012 * u), rcx = ROOM.cx + (cm.cx - 410) * 0.4;
    const tr = `translate(${(540 + 0.6 * hd.x).toFixed(2)}px, ${(960 + 0.6 * hd.y).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${rs.toFixed(5)}) translate(${(-rcx).toFixed(2)}px, ${(-ROOMCY).toFixed(2)}px)`;
    if (roomL.style.transform !== tr) roomL.style.transform = tr;
    minaFrame(t);
    rows.forEach((r, k) => {
      const t1 = hit[k], on = t >= t1 - 0.02, kIn = on ? clamp(inv(t1 - 0.02, t1 + 0.3, t)) : 0, sp = E.spring(kIn);
      fade(r.word, on ? Math.min(1, kIn * 6) : 0);
      css(r.word, { transform: `scale(${(0.7 + 0.3 * sp).toFixed(4)})` });
      css(r.row, { opacity: t >= pairT[k] - 0.05 ? 1 : 0.62 });
    });
    const by = barY(t);
    fade(bar, by == null || t > quint + 0.9 ? 0 : 1);
    if (by != null) { const kb = Math.max(0, kAt(t)); css(bar, { transform: `translateY(${by.toFixed(2)}px)`, width: `${NUM[kb].length * 19.2 + 14 + ladderWord(kb).length * 13.2 + 34}px` }); }
    stick(st.title, t, -1, hookEnd - 0.05, { x: 540, y: 330, rot: 0 });
    stick(st.saldo, t, sgE2.words[sgE2.words.length - 1].t - 0.05, endAt, { x: 540, y: 330, rot: -2 });
    fade(badge, t < endAt - 0.1 ? 1 : 0);
    fade(endCard, E.out(clamp(inv(endAt, endAt + 0.3, t))));
    let pi = -1; for (let i = 0; i < PAGES.length; i++) if (t >= PAGES[i].start && t < PAGES[i].end) { pi = i; break; }
    if (pi < 0 || t >= endAt) { fade(cap, 0); capCache.i = -1; }
    else {
      const pg = PAGES[pi];
      if (capCache.i !== pi) { capCache.i = pi; capCache.cur = -2; cap.innerHTML = pg.words.map((x, i) => `<span data-i="${i}">${x.w}</span>`).join(' '); }
      let cur = -1; pg.words.forEach((x, i) => { if (t >= x.t - 0.03) cur = i; });
      if (capCache.cur !== cur) { capCache.cur = cur; cap.querySelectorAll('span').forEach((n, i) => { n.style.color = i === cur ? '#F8C637' : '#FFFDF7'; }); }
      const kk = E.out(clamp(inv(pg.start, pg.start + 0.1, t)));
      fade(cap, 1); css(cap, { transform: `translate(-50%, -50%) scale(${(0.88 + 0.12 * kk).toFixed(4)})` });
    }
  }
  const BIGT = BIG.map((b) => b - 0.04);
  const samples = (t) => (BIGT.some((b) => t > b && t < b + 0.34) ? [6, 0.5] : 1);
  return { duration, cues: { duration, quint, ladderEnd, endAt, hit, pairT }, captions, audio: A.items, samples, render, hook: { title: 'Número grande em inglês' }, safe: [120, 270, 960, 1248], async ready() { return true; } };
}

/** O quarto rasterizado uma vez, com os textos na fonte da marca e um desfoque leve de profundidade. */
async function roomBitmap() {
  const url = URL.createObjectURL(new Blob([roomSVG()], { type: 'image/svg+xml' }));
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = ROOM.w; c.height = ROOM.h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0); URL.revokeObjectURL(url);
  await Promise.all(ROOM.texts.map((x) => document.fonts.load(x.font)));
  const { cx, cy, rot } = ROOM.poster;
  for (const x of ROOM.texts) {
    g.save(); g.translate(cx, cy); g.rotate(rot * Math.PI / 180);
    g.font = x.font; g.fillStyle = x.color; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (x.spacing) g.letterSpacing = `${x.spacing}px`;
    g.fillText(x.text, x.x - cx, x.y - cy); g.restore();
  }
  const c2 = document.createElement('canvas'); c2.width = ROOM.w; c2.height = ROOM.h;
  const g2 = c2.getContext('2d'); g2.filter = 'blur(2.2px)'; g2.drawImage(c, 0, 0);
  const out = c2.toDataURL('image/png');
  c.width = c.height = c2.width = c2.height = 1;
  return out;
}
