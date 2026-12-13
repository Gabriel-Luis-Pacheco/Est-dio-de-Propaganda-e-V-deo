// "TIPOS DE BRASILEIRO QUANDO A GRINGA PEDE AJUDA" (05/11): roteiro v2 em docs/tipos-brasileiro-roteiro-v2.md
// (revisado por 4 agentes). A mesma gringa (Helena) pergunta o ponto de ônibus a 5 brasileiros, um tipo por vez:
// 1 o do yes (Marcos) · 2 o do fone (Guto) · 3 o do tradutor (Yasmin) · 4 o do sorry (Caio) · 5 o que trava (Nina).
// O ponto de ônibus está atrás dela o tempo todo; no fim ela vira, e o ônibus passa e vai embora.
// Mesmo motor de atuação dos cortes "dias" (molas, expressões que se misturam, visemas pela voz).
import { E, clamp, lerp, inv, el, css, fade, AudioList } from './kit.js';
import { residentMouth } from '../core/visemes.js';
import { renderCharacter, EXPRESSIONS, mergeDesign } from '/character-rig.js';
import { align, segVoice } from './creator.js';
import { streetSVG } from './dias-scenes.js';
import { helenaBag, marcosThumb, gutoOn, gutoOff, yasminPhone, caioTipos, ninaTipos, busSVG } from './tipos-outfits.js';

const LEAD = 0.025;
// [arquivo, a, b, texto, quem]
const SEG = {
  n0: ['tqN0', 0.36, 2.18, 'Ela só queria o ponto de ônibus.', 'nar'],
  h1: ['tqH1', 0.05, 1.86, "Sorry, where's the bus stop?", 'helena'],
  m1: ['tqB1', 0.03, 0.68, 'Yes!', 'marcos'],
  h2: ['tqH2', 1.28, 1.7, 'Where?', 'helena'],
  m2: ['tqB2', 0.0, 0.58, 'Yes.', 'marcos'],
  g1: ['tqG1', 0.9, 3.3, 'Huh? Oh, thank you!', 'guto'],
  y1: ['tpY1', 0.18, 2.48, 'Fica ali do lado da padaria.', 'yasmin'],
  a1: ['tpA1', 0.0, 2.72, 'IT STAYS THERE BESIDE THE BAKERY.', 'app'],
  h3: ['tqH3', 0.0, 1.35, '…It stays?', 'helena'],
  c1: ['tpC1', 0.0, 0.82, 'Sorry…', 'caio'],
  c1c: ['tpC1', 2.6, 3.42, 'my English…', 'caio'],
  h4: ['tqH4', 0.1, 2.14, 'Oh, your English is lovely!', 'helena'],
  c2: ['tpC2', 0.24, 0.95, '…sorry.', 'caio'],
  n1: ['tqN1', 0.32, 0.74, '…ali.', 'nina'],
  h5: ['tqH5', 0.15, 0.85, '…Oh.', 'helena'],
};
const EN = new Set(['h1', 'm1', 'h2', 'm2', 'g1', 'a1', 'h3', 'c1', 'c1c', 'h4', 'c2', 'h5']);
const HI = { nar: '#F8C637', helena: '#FF9BD8', marcos: '#F8C637', guto: '#FFB36B', yasmin: '#7FE3D5', app: '#B8F27A', caio: '#7FE3D5', nina: '#D3B4FF' };
const NAME = { nar: 'Narrador', helena: 'Helena', marcos: 'Marcos', guto: 'Guto', yasmin: 'Yasmin', app: 'Tradutor', caio: 'Caio', nina: 'Nina' };
const PUNCH = { m2: 'Yes.', g1: 'thank you!', h3: 'stays?', c2: '…sorry.', n1: '…ali.', h5: '…Oh.', n0: 'ônibus.' };
// tradução pequena embaixo: tudo que é inglês precisa funcionar no mudo
const TRANS = {
  h1: 'Desculpa, cadê o ponto de ônibus?', m1: 'Sim!', h2: 'Onde?', m2: 'Sim.', g1: 'Hã? Ah, obrigado!',
  a1: '(tradução literal de "fica")', h3: '"Fica"? Tipo… ele mora lá?', c1: 'Desculpa… meu inglês…', h4: 'Ah, seu inglês é ótimo!', c2: '…desculpa.', h5: 'Ah.',
};

// ------------------------------------------------------------------ poses (braços [braço, antebraço ABSOLUTO, mão, objeto?])
const POSE = {
  rest: { armL: [10, 4, 'rest'], armR: [10, 4, 'rest'] },
  bag: { armL: [12, 6, 'rest', 'bag'], armR: [10, 4, 'rest'] },
  bagAsk: { armL: [12, 6, 'rest', 'bag'], armR: [30, -40, 'open'] },
  bagTap: { armL: [12, 6, 'rest', 'bag'], armR: [10, 4, 'rest'] },
  tap: { armL: [70, 74, 'point'], armR: [10, 4, 'rest'] },
  bagOpen: { armL: [12, 6, 'rest', 'bag'], armR: [36, -60, 'open'] },
  bagHeart: { armL: [12, 6, 'rest', 'bag'], armR: [20, -140, 'open'] },
  thumb: { armL: [10, 4, 'rest'], armR: [30, -150, 'fist', 'thumb'] },
  thumbHi: { armL: [10, 4, 'rest'], armR: [64, -168, 'fist', 'thumb'] },
  hands: { armL: [10, 4, 'rest'], armR: [10, 4, 'rest'] },
  ear: { armL: [52, -172, 'open'], armR: [10, 4, 'rest'] },
  held: { armL: [26, -140, 'fist', 'held'], armR: [10, 4, 'rest'] },
  wave: { armL: [26, -140, 'fist', 'held'], armR: [70, 150, 'open'] },
  phoneMouth: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] },
  phoneOut: { armL: [10, 4, 'rest'], armR: [74, 70, 'rest', 'phone'] },
  pray: { armL: [22, -150, 'open'], armR: [22, -150, 'open'] },
  shrink: { armL: [18, -150, 'fist'], armR: [18, -150, 'fist'] },
  point: { armL: [10, 4, 'rest'], armR: [84, 92, 'point'] },
  pointMeek: { armL: [10, 4, 'rest'], armR: [50, 40, 'point'] },
  think: { armL: [16, -96, 'fist'], armR: [20, -158, 'point'] },
};
const DEADPAN = { eyes: { open: 0.55, lid: 6 }, brows: { y: -0.1 }, mouth: { curve: -0.05, w: 0.7 } };
const SHOCK = { eyes: { open: 1.15, pupil: 0.55 }, brows: { y: 0.95 }, mouth: { t: 'wobble', w: 0.55 } };
const SWEET = { eyes: { open: 0.7, low: 0.35 }, brows: { y: 0.45, rot: -8 }, mouth: { curve: 0.8, w: 0.9 } };
const LOST = { eyes: { open: 1.0, look: [0.6, -0.3] }, brows: { y: 0.55, rot: -10 }, mouth: { curve: -0.1, w: 0.6 } };
const BLANK = { eyes: { open: 1.05, pupil: 0.6 }, brows: { y: 0.2 }, mouth: { curve: 0, w: 0.55 } };
const WHISTLE = { eyes: { open: 0.6, look: [-0.3, -0.9] }, brows: { y: 0.4 }, mouth: { t: 'o', open: 0.35 } };
const FROZEN = { eyes: { open: 1.12, pupil: 0.55 }, brows: { y: 0.8, rot: -6 }, mouth: { t: 'wobble', w: 0.5 } };

// ---- utilidades de atuação (as mesmas do corte dias11.js)
const springResp = (u, w = 15, z = 0.5) => { if (u <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(wd * u) + ((z * w) / wd) * Math.sin(wd * u)); };
const bell = (u) => Math.sin(Math.PI * clamp(u));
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

const FEET = 1730;
const eyeH = (D) => D.height * 0.62;
const place = (who, x, k, D) => ({ who, x, k, eye: FEET - eyeH(D) * k, feet: FEET, D });
const BX = 560; // onde fica o brasileiro da vez (na frente da padaria); a Helena fica na frente do ponto
const CHARS = {
  helena: place('helena', 1110, 3.0, helenaBag),
  marcos: place('marcos', BX, 2.42, marcosThumb),
  gutoOn: place('guto', BX, 2.35, gutoOn),
  gutoOff: place('guto', BX, 2.35, gutoOff),
  yasmin: place('yasmin', BX, 2.95, yasminPhone),
  caio: place('caio', BX, 2.3, caioTipos),
  nina: place('nina', BX, 2.7, ninaTipos),
};

async function bitmap(svg, w, h, blur = 1.4) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.filter = `blur(${blur}px)`; g.drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
  const out = c.toDataURL('image/png'); c.width = c.height = 1;
  return out;
}

export async function create(ctx) {
  const { W, H, overlay, voices: V } = ctx;
  const A = new AudioList();
  const F = V.lines;
  const S = {}, c = {};
  let T = 0.05;
  const put = (key, gap = 0.12, o = {}) => {
    T += gap;
    const [id, a, b, raw, who] = SEG[key], text = raw;
    const f = F[id];
    const words = align(text, f.spans, a, b);
    A.clip(id, T, a, b, V, { file: f.file, ...o });
    const off = T - a;
    S[key] = { key, id, who, at: T, end: T + b - a, a, b, voice: segVoice(f, a, b, words), words: words.map((x) => ({ w: x.w, t: x.t + off, e: x.e + off, who })), text, raw };
    T = S[key].end;
    return S[key];
  };
  // gancho: o narrador dá a causa em 1,7 s ("Ela só queria o ponto de ônibus."), depois a Helena pergunta
  put('n0', 0, { gain: 1.0 }); put('h1', 0.2, { gain: 1.0 });
  // 1 · O DO YES
  c.t1 = S.h1.end + 0.25; T = c.t1 + 0.35; put('m1', 0, { gain: 1.0 }); put('h2', 0.3, { gain: 1.0 }); put('m2', 0.25, { gain: 1.1 });
  // 2 · O DO FONE: ele assobia, ela cutuca, ele tira o fone, "Huh? … Oh, thank you!" e põe de volta
  c.t2 = S.m2.end + 0.75; c.tap = c.t2 + 0.85; c.off = c.tap + 0.3; T = c.off + 0.1; put('g1', 0, { gain: 1.2 });
  const G2 = { at: S.g1.words[1].t - 0.05, end: S.g1.end }; c.on = S.g1.end + 0.25;
  // 3 · O DO TRADUTOR (o celular sobe quando ela ainda está falando)
  c.t3 = c.on + 0.65; T = c.t3 + 0.28; put('y1', 0, { gain: 1.8 }); c.out = S.y1.at + 1.25;
  put('a1', 0.05, { gain: 1.0, fx: 'phone' }); put('h3', 0.1, { gain: 1.0 });
  // 4 · O DO SORRY
  c.t4 = S.h3.end + 0.4; T = c.t4 + 0.28; put('c1', 0, { gain: 1.25 }); put('c1c', 0.15, { gain: 1.25 }); put('h4', 0.25, { gain: 1.0 }); put('c2', 0.4, { gain: 1.8 });
  // 5 · O QUE TRAVA: o balão com a resposta perfeita, o balão estoura, "…ali."
  c.t5 = S.c2.end + 0.5; c.bub = c.t5 + 0.3; c.popB = c.bub + 1.3; T = c.popB + 0.25; put('n1', 0, { gain: 1.8 });
  // revelação: ela olha para cima e vê o ponto; o ônibus passa sem parar; "…Oh."
  c.turn = S.n1.end + 0.3; c.bus = c.turn + 1.2; c.busEnd = c.bus + 1.25;
  T = c.bus + 0.85; put('h5', 0, { gain: 1.6 }); c.miss = S.h5.at;
  c.react = S.h5.end + 0.15; c.cta = c.react + 1.05;
  const duration = +(c.cta + 2.1).toFixed(3);
  c.duration = duration;
  const segs = Object.values(S);
  for (const [k, v] of Object.entries(S)) c[k] = +v.at.toFixed(3);
  c.card1 = c.t1; c.card2 = c.t2; c.card3 = c.t3; c.card4 = c.t4; c.card5 = c.t5; c.endCard = c.cta;

  // ------------------------------------------------------------ som
  const DROPS = [[S.m2.at - 0.1, S.m2.end + 0.4], [G2.at - 0.15, G2.end + 0.35], [S.h3.at - 0.3, S.h3.end + 0.4], [S.c1.at - 0.1, S.c1c.end + 0.2], [S.h4.at - 0.1, S.h4.end + 0.1], [S.c2.at - 0.15, S.c2.end + 0.45], [c.bub, S.n1.end + 0.35], [c.busEnd - 0.55, c.cta - 0.15]];
  A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 104, gain: 0.2, stages: [[0, 0], [c.t1, 1], [c.t2, 2], [c.t3, 3], [c.t4, 2], [c.t5, 1], [c.turn, 4], [c.cta, 6]] });
  [c.t1, c.t2, c.t3, c.t4].forEach((t0, i) => { A.sfx('whoosh', t0 - 0.1, { gain: 0.15 }); A.sfx('chip', t0 + 0.05, { gain: 0.24 + 0.02 * i }); });
  A.sfx('whoosh', c.t5 - 0.1, { gain: 0.15 });
  A.sfx('whistle', c.t2 + 0.1, { gain: 0.4 }); A.sfx('whistle', c.on + 0.05, { gain: 0.34 });
  A.sfx('tap', c.tap, { gain: 0.6 }); A.sfx('tap', c.tap + 0.16, { gain: 0.5 });
  A.sfx('notif', S.a1.at - 0.2, { gain: 0.3 });
  A.sfx('dream', c.bub - 0.05, { gain: 0.4 }); A.sfx('pop', c.popB, { gain: 0.5 });
  A.sfx('bus', c.bus - 0.35, { gain: 0.5 }); A.sfx('crickets', c.react + 0.05, { gain: 0.9 });
  const captions = segs.map((s) => ({ start: s.at, end: s.end, who: NAME[s.who], text: s.text, lang: EN.has(s.key) ? 'en' : 'pt' })).sort((x, y) => x.start - y.start);

  // ------------------------------------------------------------ cena (uma rua só)
  const SW = 1440, SH = 2400;
  const L = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, overflow: 'hidden', background: '#000' });
  const world = el(L, 'div', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${SW}px`, height: `${SH}px`, transformOrigin: '0 0' });
  el(world, 'img', '', '', { position: 'absolute', left: '0px', top: '0px', width: `${SW}px`, height: `${SH}px` }).src = await bitmap(streetSVG(), SW, SH, 1.4);
  // destaque do ponto de ônibus na revelação (anel pulsando + seta)
  const ring = el(world, 'div', '', '', { position: 'absolute', left: '1000px', top: '650px', width: '300px', height: '300px', borderRadius: '50%', border: '14px solid #F8C637', boxShadow: '0 0 40px 10px rgba(248,198,55,.5)', opacity: '0', transformOrigin: '50% 50%' });
  const stopLbl = el(world, 'div', '', 'PONTO DE ÔNIBUS', { position: 'absolute', left: '800px', top: '560px', padding: '10px 28px 14px', borderRadius: '999px', background: '#F8C637', color: '#14241C', font: '700 50px/1 var(--display)', border: '6px solid #FFFDF7', boxShadow: '0 12px 24px -14px rgba(0,0,0,.6)', opacity: '0', whiteSpace: 'nowrap' });
  const likeB = el(world, 'div', '', '👍', { position: 'absolute', left: `${560 + 150}px`, top: '960px', font: '700 150px/1 var(--display)', opacity: '0', transformOrigin: '50% 80%' });
  const notes = [0, 1, 2].map((i) => el(world, 'div', '', '♪', { position: 'absolute', left: `${560 - 190 + i * 40}px`, top: '1000px', font: '700 90px/1 var(--display)', color: '#FFFDF7', WebkitTextStroke: '8px #14241C', paintOrder: 'stroke fill', opacity: '0' }));
  const inst = [];
  for (const [key, p] of Object.entries(CHARS)) {
    const D = p.D, vb = Math.max(250, D.height * 0.92), h = D.height + 38;
    const n = el(world, 'div', '', '', { position: 'absolute', left: `${p.x - (vb / 2) * p.k}px`, top: `${p.feet - (D.height + 24) * p.k}px`, width: `${vb * p.k}px`, height: `${h * p.k}px`, transformOrigin: '50% 100%' });
    inst.push({ key, p, n, id: key });
  }
  const bus = el(world, 'div', '', '', { position: 'absolute', left: '0px', top: '1690px', width: '1180px', height: '674px' });
  { const im = el(bus, 'img', '', '', { width: '1180px', height: '674px', display: 'block' }); im.src = await bitmap(busSVG(), 1180, 674, 0.6); }
  const dustB = Array.from({ length: 10 }, (_, i) => el(world, 'div', '', '', { position: 'absolute', left: `${120 + i * 120}px`, top: `${2180 + (i % 3) * 30}px`, width: '90px', height: '90px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,220,230,.7), rgba(220,220,230,0) 70%)', opacity: '0' }));
  // janela de cada brasileiro (só um na rua por vez)
  const WIN = { marcos: [c.t1 - 0.05, c.t2], gutoOn: [c.t2, c.off], gutoOff: [c.off, c.on], yasmin: [c.t3, c.t4], caio: [c.t4, c.t5], nina: [c.t5, 1e6] };
  WIN.gutoOn2 = [c.on, c.t3];
  const visible = (key, t) => (key === 'helena' ? true : key === 'gutoOn' ? (t >= WIN.gutoOn[0] && t < WIN.gutoOn[1]) || (t >= WIN.gutoOn2[0] && t < WIN.gutoOn2[1]) : t >= WIN[key][0] && t < WIN[key][1]);

  // ------------------------------------------------------------ textos (eixo central, área segura)
  const sticker = (html, style = {}) => { const n = el(overlay, 'div', '', html, { position: 'absolute', left: '0px', top: '0px', whiteSpace: 'nowrap', transformOrigin: '50% 50%', ...style }); fade(n, 0); return n; };
  const STROKE = { color: '#FFFDF7', WebkitTextStroke: '14px #14241C', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(20,36,28,.28)', textAlign: 'center' };
  const title = sticker('5 brasileiros.<br>1 pergunta.', { ...STROKE, font: '700 92px/1.08 var(--display)' });
  const chip = sticker('', { padding: '10px 34px 14px', borderRadius: '999px', background: '#14241C', color: '#F8C637', font: '700 66px/1 var(--display)', border: '5px solid #FFFDF7', boxShadow: '0 12px 24px -14px rgba(0,0,0,.7)', textAlign: 'center' });
  const TYPES = [[c.t1, '1', 'O DO YES', '👍'], [c.t2, '2', 'O DO FONE', '🎧'], [c.t3, '3', 'O DO TRADUTOR', '📱'], [c.t4, '4', 'O DO SORRY', '🙏'], [c.t5, '5', 'O QUE TRAVA', '🫠']];
  const bubble = el(overlay, 'div', '', `<div style="position:absolute;left:0;top:0;width:820px;padding:44px 40px 46px;border-radius:90px;background:#FFFDF7;border:8px solid #14241C;box-shadow:0 22px 0 rgba(20,36,28,.25);text-align:center">
      <div style="font:700 40px/1 var(--ui);color:#8A55F0;margin-bottom:12px">💭 na cabeça dela:</div><div style="font:700 78px/1.08 var(--display);color:#14241C">"It's right<br>behind you!"</div>
      <div style="margin-top:14px;font:700 50px/1.1 var(--ui);color:#5B6B63">(tá bem atrás de você!)</div></div>
    <div style="position:absolute;left:150px;top:400px;width:70px;height:70px;border-radius:50%;background:#FFFDF7;border:8px solid #14241C"></div>
    <div style="position:absolute;left:110px;top:490px;width:40px;height:40px;border-radius:50%;background:#FFFDF7;border:7px solid #14241C"></div>`, { position: 'absolute', left: '0px', top: '0px', width: '820px', height: '540px', transformOrigin: '20% 100%' });
  fade(bubble, 0);
  const shards = Array.from({ length: 12 }, (_, i) => sticker('', { width: '46px', height: '46px', borderRadius: '50%', background: '#FFFDF7', border: '6px solid #14241C' }));
  const phoneUI = el(overlay, 'div', '', `<div style="position:absolute;inset:0;border-radius:60px;background:#1B1F2A"></div>
    <div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:44px;background:#FFFDF7;overflow:hidden">
      <div style="padding:26px 0 18px;text-align:center;font:700 42px/1 var(--ui);color:#FFFDF7;background:#2F6FE0">Tradutor</div>
      <div style="margin:26px 28px 0;font:600 34px/1.1 var(--ui);color:#5B6B63">Português</div>
      <div style="margin:8px 28px 0;font:700 46px/1.12 var(--ui);color:#14241C">Fica ali do lado da padaria.</div>
      <div style="margin:22px 28px 0;height:4px;background:#E3E6EA"></div>
      <div style="margin:22px 28px 0;font:600 34px/1.1 var(--ui);color:#5B6B63">Inglês</div>
      <div style="margin:8px 28px 0;font:700 46px/1.12 var(--ui);color:#2F6FE0">It <span style="background:#FFE07A">stays</span> there beside the bakery.</div>
      <div style="position:absolute;right:30px;bottom:30px;width:110px;height:110px;border-radius:50%;background:#2F6FE0;display:flex;align-items:center;justify-content:center;font:700 54px/1 var(--ui);color:#FFF">🔊</div>
    </div>`, { position: 'absolute', left: '0px', top: '0px', width: '560px', height: '760px', transformOrigin: '50% 50%' });
  fade(phoneUI, 0);
  const endCard = el(overlay, 'div', '', `<div style="text-align:center;${'color:#FFFDF7;-webkit-text-stroke:14px #14241C;paint-order:stroke fill;text-shadow:0 8px 0 rgba(20,36,28,.28)'};font:700 92px/1.06 var(--display)">Qual desses<br>é você?</div>
    <div style="margin-top:44px;display:flex;flex-direction:column;align-items:center;gap:20px">${TYPES.map(([, n, lbl, em]) => `<div class="it" style="display:flex;align-items:center;gap:22px;padding:14px 40px 16px 18px;border-radius:999px;background:#14241C;border:5px solid #FFFDF7;font:700 62px/1 var(--display);color:#FFFDF7;min-width:680px"><span style="display:inline-flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:50%;background:#F8C637;color:#14241C">${n}</span>${lbl.replace('O DO ', 'o do ').replace('O QUE ', 'o que ').toLowerCase()} <span style="margin-left:auto">${em}</span></div>`).join('')}</div><div style="margin-top:36px;text-align:center;font:700 56px/1.1 var(--display);color:#F8C637;-webkit-text-stroke:11px #14241C;paint-order:stroke fill">Marca quem é o nº 1</div>`,
  { position: 'absolute', left: '0px', top: '0px', width: '900px', transformOrigin: '50% 50%' });
  fade(endCard, 0);
  const items = [...endCard.querySelectorAll('.it')];
  const cap = el(overlay, 'div', '', '', { position: 'absolute', left: '540px', top: '1120px', width: '980px', transform: 'translate(-50%, -50%)', ...STROKE, font: '700 74px/1.12 var(--display)' });
  const PAGES = segs.filter((s) => s.key !== 'c1c').map((s) => ({ s, text: s.key === 'c1' ? 'Sorry… my English…' : s.text, start: (s.words[0]?.t ?? s.at) - 0.06, end: (s.key === 'c1' ? S.c1c.end : s.end) + 0.5 })).sort((x, y) => x.start - y.start);
  for (let i = 0; i < PAGES.length - 1; i++) PAGES[i].end = Math.min(PAGES[i].end, PAGES[i + 1].start);
  const capHTML = (pg) => {
    const col = HI[pg.s.who], punch = PUNCH[pg.s.key];
    const words = punch && pg.text.includes(punch) ? pg.text.replace(punch, `<span style="color:${col}">${punch}</span>`) : pg.s.who === 'app' ? `<span style="color:${col}">${pg.text}</span>` : pg.text;
    const lead = pg.s.who === 'app' ? '<span style="font-size:.8em">🤖 </span>' : '';
    const tr = TRANS[pg.s.key] ? `<div style="margin-top:10px;font:700 64px/1.1 var(--ui);-webkit-text-stroke:12px #14241C;color:#FFF3C4">${TRANS[pg.s.key]}</div>` : '';
    return `<div>${lead}${words}</div>${tr}`;
  };

  // ------------------------------------------------------------ atuação
  const TR = {};
  const tr = (id) => (TR[id] ??= { P: [], X: [], T: [], L: [], M: [] });
  const pk = (id, t, name, dur = 0.3, ease = 'spring') => tr(id).P.push([t, name, dur, ease]);
  const xk = (id, t, e, dur = 0.14) => tr(id).X.push([t, e, dur]);
  const tk = (id, t, v, dur = 0.4) => tr(id).T.push([t, v, dur]);
  const lk = (id, t, l) => tr(id).L.push([t, l]);
  const mv = (id, type, t0, t1, o = {}) => tr(id).M.push({ type, t0, t1, ...o });
  const init = (id, pose, expr, look = [0, 0]) => { pk(id, 0, pose, 0, 'inOut'); xk(id, 0, expr, 0); tk(id, 0, 0, 0); lk(id, 0, look); mv(id, 'breath', 0, 1e6); };
  const W_ = (key, i) => S[key].words[i]?.t ?? S[key].at;

  // Helena: perdida, pergunta; reage a cada tipo com uma cara diferente
  init('helena', 'bag', LOST, [0.8, -0.3]); tk('helena', 0, 0.35, 0); tk('helena', 0.12, -0.35, 0.3); lk('helena', 0.12, [-0.7, -0.1]); mv('helena', 'hop', 0.02, 0.4, { h: 10 });
  xk('helena', S.h1.at - 0.05, 'speaking', 0.15); pk('helena', S.h1.at, 'bagAsk', 0.3); lk('helena', S.h1.at, [-0.6, 0]); mv('helena', 'lean', S.h1.at, S.h1.end, { rot: -3 });
  pk('helena', S.h1.end + 0.1, 'bag', 0.3); xk('helena', S.h1.end + 0.1, SWEET, 0.2);
  // 1 yes
  xk('helena', S.m1.end + 0.05, 'confused', 0.15); xk('helena', S.h2.at - 0.05, 'speaking', 0.1); pk('helena', S.h2.at, 'bagOpen', 0.25);
  xk('helena', S.m2.end + 0.08, DEADPAN, 0.2); pk('helena', S.m2.end + 0.1, 'bag', 0.3);
  // 2 fone
  xk('helena', c.t2 + 0.1, SWEET, 0.2); pk('helena', c.tap - 0.25, 'tap', 0.25); mv('helena', 'lean', c.tap - 0.3, c.tap + 0.4, { rot: -7 }); pk('helena', c.tap + 0.35, 'bag', 0.3);
  xk('helena', G2.at + 0.1, 'confused', 0.2); xk('helena', c.on + 0.1, DEADPAN, 0.25);
  // 3 tradutor
  xk('helena', c.t3 + 0.1, SWEET, 0.2); xk('helena', S.a1.at + 0.03, SHOCK, 0.06); mv('helena', 'hop', S.a1.at, S.a1.at + 0.55, { h: 50 }); mv('helena', 'flinch', S.a1.at, S.a1.at + 0.45, { amp: 1.3 });
  xk('helena', S.a1.at + 0.6, 'confused', 0.2); xk('helena', S.h3.at - 0.05, 'confused', 0.1); pk('helena', S.h3.at, 'bagOpen', 0.25); pk('helena', S.h3.end + 0.2, 'bag', 0.3);
  // 4 sorry
  xk('helena', c.t4 + 0.1, SWEET, 0.2); xk('helena', S.c1c.at, 'concerned', 0.3); xk('helena', S.h4.at - 0.05, SWEET, 0.15); pk('helena', S.h4.at, 'bagHeart', 0.3); mv('helena', 'lean', S.h4.at, S.h4.end, { rot: -4 });
  xk('helena', S.c2.end + 0.08, DEADPAN, 0.2); pk('helena', S.c2.end + 0.1, 'bag', 0.3);
  // 5 trava + revelação
  xk('helena', c.t5 + 0.1, SWEET, 0.2); xk('helena', S.n1.end + 0.05, 'confused', 0.15);
  tk('helena', c.turn, 0.9, 0.3); lk('helena', c.turn, [0.9, -1]); xk('helena', c.turn + 0.05, SHOCK, 0.08); mv('helena', 'hop', c.turn, c.turn + 0.55, { h: 30 }); pk('helena', c.turn + 0.1, 'bagOpen', 0.25);
  lk('helena', c.bus, [-0.9, 0.2]); lk('helena', c.bus + 0.6, [0.9, 0.2]); tk('helena', c.bus, 0.3, 0.3); xk('helena', c.bus + 0.1, SHOCK, 0.08); mv('helena', 'flinch', c.bus + 0.05, c.bus + 0.55, { amp: 1.4 });
  xk('helena', S.h5.at - 0.1, DEADPAN, 0.2); tk('helena', S.h5.at - 0.05, 0, 0.3); lk('helena', S.h5.at - 0.05, [0.9, 0.15]); pk('helena', S.h5.at, 'bag', 0.3);
  lk('helena', c.react + 0.15, [0, 0.05]); xk('helena', c.react + 0.2, { eyes: { open: 0.5, lid: 8 }, brows: { y: -0.15 }, mouth: { curve: -0.2, w: 0.6 } }, 0.3);

  // 1 · Marcos: joinha, "Yes!"; ela pergunta "Where?"; joinha mais alto, "Yes."
  init('marcos', 'rest', 'listening', [0.6, 0]); tk('marcos', 0, 0.3, 0);
  xk('marcos', S.m1.at - 0.12, 'excited', 0.1); pk('marcos', S.m1.at - 0.15, 'thumb', 0.22); mv('marcos', 'hop', S.m1.at - 0.18, S.m1.at + 0.4, { h: 18 });
  xk('marcos', S.m1.end + 0.1, 'smallSmile', 0.2);
  xk('marcos', S.m2.at - 0.1, 'proud', 0.12); pk('marcos', S.m2.at - 0.15, 'thumbHi', 0.25); mv('marcos', 'nod', S.m2.at - 0.05, S.m2.at + 0.4, { amp: 3, f: 2.2 });
  // 2 · Guto: assobia de olho no céu; cutucada; tira o fone; "Huh?"; "Thank you!"; põe o fone e volta a assobiar
  init('gutoOn', 'rest', WHISTLE, [-0.3, -0.9]); mv('gutoOn', 'sway', c.t2, c.off, { amp: 2, f: 1.2 }); mv('gutoOn', 'sway', c.on, c.t3, { amp: 2, f: 1.2 });
  xk('gutoOn', c.tap + 0.02, SHOCK, 0.06); tk('gutoOn', c.tap + 0.02, 0.4, 0.2); lk('gutoOn', c.tap + 0.02, [0.7, 0]); pk('gutoOn', c.tap + 0.05, 'ear', 0.22);
  xk('gutoOn', c.on, WHISTLE, 0.2); lk('gutoOn', c.on, [-0.3, -0.9]); tk('gutoOn', c.on, 0, 0.3); pk('gutoOn', c.on, 'rest', 0.25);
  init('gutoOff', 'held', 'confused', [0.7, 0]); tk('gutoOff', 0, 0.4, 0);
  xk('gutoOff', S.g1.at, 'confused', 0.1);
  xk('gutoOff', G2.at - 0.1, 'excited', 0.1); pk('gutoOff', G2.at - 0.1, 'wave', 0.25); mv('gutoOff', 'hop', G2.at - 0.12, G2.at + 0.4, { h: 16 });
  pk('gutoOff', G2.end + 0.02, 'ear', 0.18);
  // 3 · Yasmin: fala no celular; vira o celular para a Helena; o tradutor grita
  init('yasmin', 'phoneMouth', 'speaking', [0.2, 0.3]); tk('yasmin', 0, 0.3, 0);
  mv('yasmin', 'lean', S.y1.at, S.y1.end, { rot: 4 });
  pk('yasmin', c.out, 'phoneOut', 0.3); xk('yasmin', c.out, 'proud', 0.2); lk('yasmin', c.out, [0.7, 0]); mv('yasmin', 'lean', c.out, S.a1.end, { rot: -3 });
  xk('yasmin', S.h3.end + 0.05, 'embarrassed', 0.2);
  // 4 · Caio: mãos juntas, encolhido; o elogio; "…sorry."
  init('caio', 'pray', 'embarrassed', [0.4, 0.4]); tk('caio', 0, 0.25, 0);
  mv('caio', 'bow', S.c1.at, S.c1c.end, { f: 1.4, amp: 5 }); mv('caio', 'sweat', S.c1.at + 0.5, S.c2.end + 0.4);
  xk('caio', S.h4.at + 0.4, 'surprised', 0.15); lk('caio', S.h4.at + 0.4, [0.7, 0]); pk('caio', S.h4.at + 0.4, 'rest', 0.25);
  xk('caio', S.c2.at - 0.1, 'embarrassed', 0.2); pk('caio', S.c2.at - 0.1, 'shrink', 0.3); mv('caio', 'bow', S.c2.at - 0.1, S.c2.end + 0.3, { f: 1.2, amp: 6 }); lk('caio', S.c2.at - 0.1, [0.3, 0.6]);
  // 5 · Nina: entende tudo (balão), trava, "…ali." apontando
  init('nina', 'think', 'thinking', [0.5, -0.3]); tk('nina', 0, 0.3, 0);
  xk('nina', c.bub + 0.1, 'proud', 0.2);
  xk('nina', c.popB, FROZEN, 0.06); pk('nina', c.popB, 'shrink', 0.2); mv('nina', 'flinch', c.popB, c.popB + 0.4, { amp: 1.2 }); mv('nina', 'sweat', c.popB + 0.05, S.n1.end + 0.6);
  xk('nina', S.n1.at - 0.05, BLANK, 0.1); pk('nina', S.n1.at - 0.08, 'pointMeek', 0.25); lk('nina', S.n1.at, [0.7, -0.2]);
  xk('nina', c.turn + 0.2, 'smallSmile', 0.25); pk('nina', c.turn + 0.2, 'point', 0.3);

  for (const k of Object.values(TR)) { for (const a of [k.P, k.X, k.T, k.L]) a.sort((x, y) => x[0] - y[0]); }
  const lastIdx = (list, t) => { let i = 0; for (let j = 0; j < list.length; j++) if (list[j][0] <= t) i = j; return i; };
  function armOf(K, t, side) {
    const P = K.P, i = lastIdx(P, t), [t1, n1, d1, ease] = P[i], cur = POSE[n1][side];
    if (!i || d1 === 0) return cur;
    const prev = POSE[P[i - 1][1]][side], u = t - t1;
    const k = ease === 'spring' ? springResp(u, 4.4 / d1, 0.5) : E.inOut(clamp(u / d1));
    let a1 = lerp(prev[0], cur[0], k), a2 = lerp(prev[1], cur[1], k);
    const nx = P[i + 1];
    if (nx && nx[3] === 'spring' && t > nx[0] - 0.1 && t < nx[0]) { const w = 0.16 * bell((t - (nx[0] - 0.1)) / 0.1), nxp = POSE[nx[1]][side]; a1 += (cur[0] - nxp[0]) * w; a2 += (cur[1] - nxp[1]) * w; }
    return [a1, a2, k < 0.35 ? prev[2] : cur[2], k < 0.35 ? prev[3] : cur[3]];
  }
  function turnOf(K, t) { const Tn = K.T, i = lastIdx(Tn, t), [t1, v1, d1] = Tn[i]; if (!i || d1 === 0) return v1; return lerp(Tn[i - 1][1], v1, springResp(t - t1, 4.0 / d1, 0.72)); }
  function exprOf(D, K, t) { const X = K.X, i = lastIdx(X, t), [t1, e1, d1] = X[i], cur = resolveExpr(D, e1); if (!i || d1 === 0) return cur; return blendExpr(resolveExpr(D, X[i - 1][1]), cur, E.inOut(clamp((t - t1) / d1))); }
  function lookOf(K, t) { const Lk = K.L, i = lastIdx(Lk, t), [t1, l1] = Lk[i]; if (!i) return l1; const [, l0] = Lk[i - 1], k = E.inOut(clamp(inv(t1, t1 + 0.16, t))); return [lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k)]; }
  const whoOf = { helena: 'helena', marcos: 'marcos', gutoOn: 'guto', gutoOff: 'guto', yasmin: 'yasmin', caio: 'caio', nina: 'nina' };
  function applyMoves(K, t, a) {
    for (const m of K.M) {
      if (t < m.t0 || t > m.t1) continue;
      const tt = t - m.t0;
      switch (m.type) {
        case 'breath': a.body.dy += -0.45 * Math.sin(t * 2 * Math.PI * 0.24); a.sy *= 1 + 0.005 * Math.sin(t * 2 * Math.PI * 0.24); a.head.rot += 0.9 * Math.sin(t * 2 * Math.PI * 0.11); break;
        case 'lean': { const k = springResp(tt, 14, 0.55) * (1 - E.inOut(clamp((t - (m.t1 - 0.25)) / 0.25))); a.body.rot += m.rot * k; a.head.rot += m.rot * 0.35 * k; break; }
        case 'sway': a.body.rot += m.amp * Math.sin(t * 2 * Math.PI * m.f) * Math.min(1, tt / 0.3); a.head.rot -= m.amp * 0.8 * Math.sin(t * 2 * Math.PI * m.f - 0.5); break;
        case 'nod': a.head.nod += m.amp * Math.sin(t * 2 * Math.PI * m.f) * (1 - clamp((t - (m.t1 - 0.2)) / 0.2)); break;
        case 'bow': { const env = Math.min(1, tt / 0.25) * (1 - clamp((t - (m.t1 - 0.3)) / 0.3)); a.head.nod += m.amp * Math.abs(Math.sin(t * Math.PI * m.f)) * env; a.body.rot += 1.5 * Math.sin(t * Math.PI * m.f) * env; break; }
        case 'flinch': { const k = Math.exp(-tt * 8) * Math.sin(tt * 40); a.x += m.amp * 10 * k; a.sy *= 1 - 0.05 * m.amp * Math.exp(-tt * 9); break; }
        case 'sweat': { const ph = clamp(inv(m.t0, m.t1, t)); a.headOver.push({ t: 'ellipse', x: 41, y: -6 + ph * 40, rx: 5, ry: 8, fill: 'tear', op: 1 - ph * 0.6 }); break; }
        case 'hop': {
          const d = 0.12, fly = 0.3, q = tt;
          if (q < d) { const k = E.inOut(q / d); a.sy *= 1 - 0.07 * k; a.sx *= 1 + 0.04 * k; a.body.dy += 4 * k; }
          else if (q < d + fly) { const f = (q - d) / fly; a.y -= m.h * 4 * f * (1 - f); a.sy *= 1 + 0.05 * bell(f); a.sx *= 1 - 0.03 * bell(f); a.legL.lift = 4 * bell(f); a.legR.lift = 5 * bell(f); }
          else { const r = q - d - fly, k = Math.exp(-r * 9) * Math.cos(r * 28); a.sy *= 1 - 0.07 * k; a.sx *= 1 + 0.04 * k; a.body.dy += 4 * k; }
          break;
        }
        default: break;
      }
    }
  }
  const BLINK = (k) => Array.from({ length: 12 }, (_, i) => 1.1 + i * 3.1 + k);
  function draw(I, t) {
    const K = TR[I.id];
    if (!K) return;
    const a = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, body: { dx: 0, dy: 0, rot: 0 }, head: { rot: 0, nod: 0, turn: 0 }, legL: {}, legR: {}, headOver: [] };
    applyMoves(K, t, a);
    a.head.turn += turnOf(K, t);
    const exprBase = exprOf(I.p.D, K, t), look = lookOf(K, t);
    const w = whoOf[I.key], sg = w && segs.find((s) => s.who === w && t >= s.at - 0.04 && t <= s.end + 0.06);
    const ov = { eyes: { look: look.map((x) => +x.toFixed(3)) } };
    let nod = 0, gest = 0;
    const exprCurve = exprBase?.mouth?.curve ?? 0.1;
    if (sg) {
      const m = residentMouth(sg.voice, sg.at, t + LEAD, 0.95);
      if (m && m.t !== 'line') ov.mouth = { ...m, curve: Math.max(m.curve ?? 0, exprCurve * 0.6) };
      const u = (t - sg.words[0].t) / 0.45;
      if (u > 0 && u < 1) { const b = Math.sin(Math.PI * u); nod += 2 * b; gest += 3 * b; }
    }
    const L1 = armOf(K, t, 'armL'), R1 = armOf(K, t, 'armR');
    const g = (x) => (x[2] === 'rest' && !x[3] ? x : [x[0], +(x[1] + gest).toFixed(2), x[2], x[3]]);
    const clean = (x) => x.filter((y) => y !== undefined).map((y) => (typeof y === 'number' ? +y.toFixed(2) : y));
    const rnd = (x) => +x.toFixed(2);
    const pose = { armL: clean(g(L1)), armR: clean(g(R1)), body: { dx: rnd(a.body.dx), dy: rnd(a.body.dy), rot: rnd(a.body.rot) }, head: { rot: rnd(a.head.rot), nod: rnd(a.head.nod + nod), turn: rnd(a.head.turn) }, legL: { lift: rnd(a.legL.lift || 0) }, legR: { lift: rnd(a.legR.lift || 0) }, headOver: a.headOver };
    const o = { pose, expr: exprBase, overlay: ov, blink: BLINK((I.id.length * 0.7) % 1.7).some((b) => t >= b && t < b + 0.12), view: 'front', headExtra: 0 };
    I.n.innerHTML = renderCharacter(I.p.D, o).replace('<svg ', '<svg width="100%" height="100%" style="display:block;overflow:visible" ');
    I.n.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px) rotate(${a.rot.toFixed(2)}deg) scale(${a.sx.toFixed(4)}, ${a.sy.toFixed(4)})`;
  }

  // ------------------------------------------------------------ planos
  const FR = (who, s, ex = 540, ey = 800) => { const p = CHARS[who]; return { s, cx: p.x - (ex - 540) / s, cy: p.eye - (ey - 960) / s }; };
  const TWO = { s: 1.15, cx: 850, cy: 1290 };
  const shots = [];
  const shot = (t0, t1, f, o = {}) => shots.push({ t0, t1, f, ...o });
  shot(0, c.t1, FR('helena', 1.2, 540, 880), { f2: FR('helena', 1.55, 540, 860) });
  // cada tipo: plano a dois com empurrão; close no punch
  shot(c.t1, S.m2.at - 0.1, TWO, { f2: { s: 1.12, cx: 850, cy: 1280 } });
  shot(S.m2.at - 0.1, S.m2.end + 0.2, FR('marcos', 1.6, 540, 900), { creep: 0.05 });
  shot(S.m2.end + 0.2, c.t2, FR('helena', 1.6, 540, 900), { creep: 0.04 });
  shot(c.t2, G2.at - 0.1, TWO, { f2: { s: 1.12, cx: 850, cy: 1280 } });
  shot(G2.at - 0.1, c.on + 0.5, FR('gutoOff', 1.6, 540, 900), { creep: 0.05 });
  shot(c.on + 0.5, c.t3, FR('helena', 1.6, 540, 900), { creep: 0.04 });
  shot(c.t3, S.a1.at - 0.05, TWO, { f2: { s: 1.12, cx: 850, cy: 1280 } });
  shot(S.a1.at - 0.05, S.h3.at - 0.1, TWO, { bump: S.a1.at, amp: 0.06, shake: S.a1.at, creep: 0.02 });
  shot(S.h3.at - 0.1, c.t4, FR('helena', 1.6, 540, 900), { creep: 0.05 });
  shot(c.t4, S.c2.at - 0.15, TWO, { f2: { s: 1.12, cx: 850, cy: 1280 } });
  shot(S.c2.at - 0.15, c.t5, FR('caio', 1.7, 540, 900), { creep: 0.05 });
  shot(c.t5, S.n1.at - 0.1, { s: 1.0, cx: 850, cy: 1250 }, { creep: 0.04 });
  shot(S.n1.at - 0.1, c.turn - 0.05, FR('nina', 1.7, 540, 900), { bump: S.n1.at, amp: 0.04 });
  shot(c.turn - 0.05, c.bus - 0.2, { s: 0.95, cx: 1000, cy: 1050 }, { f2: { s: 1.02, cx: 1040, cy: 1040 } });
  shot(c.bus - 0.2, c.react, { s: 0.82, cx: 760, cy: 1380 }, { shake: c.bus + 0.3, creep: 0.02 });
  shot(c.react, c.cta, FR('helena', 1.75, 540, 900), { f2: FR('helena', 2.0, 540, 880) });
  shot(c.cta, duration + 1, { s: 0.82, cx: 760, cy: 1380 }, { f2: { s: 0.86, cx: 760, cy: 1380 } });
  A.cue('ambience', 0, { place: 'dias', spans: [{ t0: 0, t1: duration, kind: 'city' }], gain: 0.32 });
  const hand = (t) => ({ x: 4 * Math.sin(t * 2 * Math.PI * 0.13), y: 3 * Math.sin(t * 2 * Math.PI * 0.11 + 2), r: 0.15 * Math.sin(t * 2 * Math.PI * 0.09 + 0.5) });

  // ------------------------------------------------------------ quadro
  const vign = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'radial-gradient(ellipse 72% 56% at 50% 44%, rgba(0,0,0,0) 56%, rgba(30,20,12,.32) 100%)' });
  const topShade = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'linear-gradient(180deg, rgba(14,20,18,.55) 0%, rgba(14,20,18,0) 38%)' });
  const endShade = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'rgba(14,20,18,.74)' });
  for (const n of [L, vign, topShade, phoneUI, bubble, ...shards, title, chip, cap, endShade, endCard]) overlay.append(n);
  const pin = (n, t, t0, t1, { x, y, s = 1 }) => {
    if (t < t0 - 0.001 || t > t1 + 0.16) { fade(n, 0); return; }
    const kIn = t0 <= 0 ? 1 : clamp(inv(t0, t0 + 0.3, t)), sp = t0 <= 0 ? 1 : E.spring(kIn), kOut = E.in(clamp(inv(t1, t1 + 0.16, t)));
    fade(n, Math.min(1, kIn * 5) * (1 - kOut));
    css(n, { left: x, top: y, transform: `translate(-50%, -50%) scale(${(s * (0.62 + 0.38 * sp) * (1 - 0.12 * kOut)).toFixed(4)})` });
  };
  const capCache = { i: -2 };
  function render(t) {
    const sh = shots.find((x) => t >= x.t0 && t < x.t1) || shots[shots.length - 1];
    const u = clamp(inv(sh.t0, sh.t1, t));
    let f = sh.f;
    if (sh.f2) { const e = E.camera(u); f = { s: Math.exp(lerp(Math.log(sh.f.s), Math.log(sh.f2.s), e)), cx: lerp(sh.f.cx, sh.f2.cx, e), cy: lerp(sh.f.cy, sh.f2.cy, e) }; }
    const kb = sh.bump != null && t >= sh.bump ? (sh.amp ?? 0.05) * Math.exp(-(t - sh.bump) * 9) : 0;
    const s = f.s * (1 + (sh.f2 ? 0 : (sh.creep ?? 0.03)) * E.inOut(u)) * (1 + kb);
    const hd = hand(t); let sx = 0, sy = 0;
    const hw = 540 / s + 10, hh = 960 / s + 10, fcx = Math.max(hw, Math.min(SW - hw, f.cx)), fcy = Math.max(hh, Math.min(SH - hh, f.cy));
    if (sh.shake != null && t >= sh.shake) { const k = t - sh.shake, am = 14 * Math.exp(-k * 8); sx += am * Math.sin(k * 71); sy += am * Math.cos(k * 59); }
    world.style.transform = `translate(${(540 + hd.x + sx).toFixed(2)}px, ${(960 + hd.y + sy).toFixed(2)}px) rotate(${hd.r.toFixed(3)}deg) scale(${(s * 1.004).toFixed(5)}) translate(${(-fcx).toFixed(2)}px, ${(-fcy).toFixed(2)}px)`;
    for (const I of inst) { const on = visible(I.key, t); I.n.style.opacity = on ? '1' : '0'; if (on) draw(I, t); }
    // o ônibus passa da esquerda para a direita, sem parar
    const bu = clamp(inv(c.bus - 0.35, c.busEnd, t));
    css(bus, { opacity: bu > 0 && bu < 1 ? '1' : '0', transform: `translateX(${lerp(-1300, 1600, bu).toFixed(1)}px) translateY(${(4 * Math.sin(t * 40)).toFixed(1)}px)` });
    dustB.forEach((d, i) => { const q = t - (c.bus + i * 0.07); css(d, { opacity: q > 0 && q < 1.0 ? (0.8 * (1 - q)).toFixed(3) : '0', transform: `translate(${(q * 160).toFixed(1)}px, ${(-q * 90).toFixed(1)}px) scale(${(0.6 + q * 1.4).toFixed(3)})` }); });
    const rk = clamp(inv(c.turn + 0.15, c.turn + 0.4, t)), rOut = clamp(inv(c.busEnd - 0.1, c.busEnd + 0.3, t));
    css(stopLbl, { opacity: t >= c.turn + 0.25 && t < c.busEnd + 0.1 ? '1' : '0', transform: `scale(${(0.6 + 0.4 * E.spring(clamp((t - c.turn - 0.25) / 0.25))).toFixed(3)})` });
    for (const [tl, big] of [[S.m1.at - 0.05, 1], [S.m2.at - 0.08, 1.35]]) { const q = t - tl; if (q >= 0 && q < 0.7) css(likeB, { opacity: (1 - clamp((q - 0.45) / 0.25)).toFixed(3), transform: `scale(${((0.4 + 0.6 * E.spring(clamp(q / 0.25))) * big).toFixed(3)}) rotate(${(-10 + 20 * clamp(q / 0.3)).toFixed(1)}deg)` }); else if (t < S.m1.at - 0.1 || (q >= 0.7 && t < S.m2.at - 0.1) || t > S.m2.at + 0.7) css(likeB, { opacity: '0' }); }
    notes.forEach((n, i) => { const wh = (t >= c.t2 + 0.1 && t < c.tap + 0.05) || (t >= c.on + 0.05 && t < c.t3); const ph = (t * 0.9 + i * 0.33) % 1; css(n, { opacity: wh ? (0.95 * bell(ph)).toFixed(3) : '0', transform: `translate(${(ph * 40 + 10 * Math.sin(t * 6 + i)).toFixed(1)}px, ${(-ph * 130).toFixed(1)}px) rotate(${(i * 12 - 10)}deg)` }); });
    css(ring, { opacity: (rk * (1 - rOut)).toFixed(3), transform: `scale(${(0.6 + 0.4 * E.spring(rk) + 0.05 * Math.sin(t * 12)).toFixed(3)})` });
    // título e chip do tipo
    pin(title, t, 0, c.t1 - 0.1, { x: 540, y: 470 });
    let ti = -1; TYPES.forEach(([t0], i) => { if (t >= t0) ti = i; });
    if (ti >= 0 && t < c.turn) {
      const [t0, n, lbl] = TYPES[ti];
      if (chip.dataset.k !== n) { chip.dataset.k = n; chip.innerHTML = `<span style="color:#FFFDF7">${n} ·</span> ${lbl}`; }
      const pop = E.spring(clamp(inv(t0 - 0.02, t0 + 0.25, t)));
      fade(chip, t >= c.out && t < S.h3.at - 0.05 ? 0.0 : 1); css(chip, { left: 540, top: 365, transform: `translate(-50%, -50%) scale(${(0.6 + 0.4 * pop).toFixed(4)})` });
    } else fade(chip, ti >= 0 ? Math.max(0, 1 - (t - c.turn) / 0.2) : 0);
    // celular do tradutor (sobe quando a Yasmin vira o celular)
    if (t >= c.out - 0.02 && t <= S.h3.at - 0.05) {
      const kIn = Math.min(1.06, springResp(t - c.out, 14, 0.6)), kOut = E.in(clamp((t - (S.h3.at - 0.25)) / 0.2));
      fade(phoneUI, Math.min(1, kIn * 4) * (1 - kOut));
      const shk = t >= S.a1.at && t < S.a1.end ? 5 * Math.sin(t * 60) : 0;
      css(phoneUI, { left: 540 + shk, top: lerp(1400, 570, Math.min(1, kIn)) + 600 * kOut, transform: `translate(-50%, -50%) scale(0.6) rotate(${(-4 * (1 - Math.min(1, kIn))).toFixed(2)}deg)` });
    } else fade(phoneUI, 0);
    // balão de pensamento da Nina (estoura)
    if (t >= c.bub && t < c.popB) {
      const kIn = E.spring(clamp((t - c.bub) / 0.35));
      fade(bubble, 1); css(bubble, { left: 110, top: 440, transform: `scale(${(0.4 + 0.6 * kIn + 0.012 * Math.sin(t * 5)).toFixed(4)})` });
    } else fade(bubble, 0);
    shards.forEach((sd, i) => {
      const q = t - c.popB; if (q < 0 || q > 0.6) { fade(sd, 0); return; }
      const ang = (i / shards.length) * Math.PI * 2, r = 120 + 520 * E.out(q / 0.6);
      fade(sd, 1 - q / 0.6); css(sd, { left: 590 + Math.cos(ang) * r, top: 600 + Math.sin(ang) * r * 0.7 + 300 * q * q, transform: `translate(-50%,-50%) scale(${(1 - q).toFixed(3)})` });
    });
    // cartão final: "Qual desses é você?" + os 5 tipos numerados
    if (t >= c.cta) {
      const k = clamp((t - c.cta) / 0.3);
      fade(endShade, E.inOut(k)); fade(endCard, 1); css(endCard, { left: 540, top: 920, transform: `translate(-50%, -50%) scale(${(0.85 + 0.15 * E.spring(k)).toFixed(4)})` });
      items.forEach((it, i) => { const q = E.spring(clamp((t - c.cta - 0.15 - i * 0.06) / 0.25)); it.style.opacity = String(Math.min(1, q * 3)); it.style.transform = `translateY(${((1 - q) * 40).toFixed(1)}px)`; });
    } else { fade(endShade, 0); fade(endCard, 0); }
    fade(topShade, t < c.t1 ? 1 : t < c.turn ? 0.7 : Math.max(0, 0.7 - (t - c.turn) / 0.3));
    // legenda: a fala inteira + a tradução pequena
    let pi = -1; for (let i = 0; i < PAGES.length; i++) if (t >= PAGES[i].start && t < PAGES[i].end) { pi = i; break; }
    if (pi < 0 || t >= c.cta - 0.05) { fade(cap, 0); capCache.i = -1; }
    else {
      const pg = PAGES[pi];
      if (capCache.i !== pi) { capCache.i = pi; cap.innerHTML = capHTML(pg); cap.style.transform = 'none'; capCache.fit = Math.min(1, 1000 / Math.max(1, cap.scrollWidth)); }
      const kk = E.out(clamp(inv(pg.start, pg.start + 0.1, t)));
      fade(cap, 1); css(cap, { top: 1120, transform: `translate(-50%, -50%) scale(${((0.9 + 0.1 * kk) * (capCache.fit ?? 1)).toFixed(4)})` });
    }
  }
  const CUTS = shots.map((x) => x.t0).filter((x) => x > 0);
  const FASTW = [[c.bus - 0.35, c.busEnd], [S.a1.at, S.a1.at + 0.5], [c.popB, c.popB + 0.4], [c.tap, c.tap + 0.3]];
  const samples = (t) => {
    if (CUTS.some((x) => Math.abs(t - x) < 0.02)) return 1;
    return FASTW.some(([a, b]) => t > a && t < b) ? [8, 0.5] : 1;
  };
  return { duration, cues: c, captions, audio: A.items, samples, render, hook: { title: '5 brasileiros. 1 pergunta.' }, safe: [120, 270, 960, 1248], async ready() { return true; } };
}
