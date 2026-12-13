// Z23 · "Minhas expressões brasileiras favoritas" — mecanismo do ref (gringo lista as gírias com a tradução e
// fecha com uma pergunta que puxa comentário). Cada expressão vira um cartão PT grande + EN embaixo; a virada
// é "Saudade… there's no word for that." (sincero, música cai). Fecha com "Which one did I miss?".
import { reel, place, el, css, clamp, E } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { livingBackSVG } from './reels-scenes.js';

const LIST = [
  ['g2', 'Caraca!', 'No way!'],
  ['g3', 'Sei lá.', "I don't know."],
  ['g4', 'Tá ligado?', 'You know?'],
  ['g5', 'Bora!', "Let's go!"],
  ['g6', 'Nossa!', 'Oh my God!'],
  ['g7', 'Saudade', 'there\'s no word for that 🥺'],
];
const SEG = {
  g1: ['z23G1', null, null, 'My favorite Brazilian sayings.', 'gringo'],
  g2: ['z23G2', null, null, 'Caraca! No way!', 'gringo'],
  g3: ['z23G3', null, null, "Sei lá. I don't know.", 'gringo'],
  g4: ['z23G4', null, null, 'Tá ligado? You know?', 'gringo'],
  g5: ['z23G5', null, null, "Bora! Let's go!", 'gringo'],
  g6: ['z23G6', null, null, 'Nossa! Oh my God!', 'gringo'],
  g7: ['z23G7', null, null, "Saudade… there's no word for that.", 'gringo'],
  g8: ['z23G8', null, null, 'Which one did I miss?', 'gringo'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = { sala: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'room', chars: {
    gringo: place('gringo', 720, 1800, 3.2, D.jax),
  } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1, slam: false,
    karaoke: { max: 3 }, capFont: '800 76px/1.1 var(--display)', capX: 540, capW: 940, capY: () => 1560,
    en: new Set(Object.keys(SEG)),
    nocap: new Set([]),
    hi: { gringo: '#F8C637' },
    names: { gringo: 'Gringo' },
    trans: { g1: 'Minhas expressões brasileiras favoritas.', g8: 'Qual eu esqueci?' },
    title: 'Minhas expressões<br>brasileiras favoritas 💚💛',
    question: 'Qual ele esqueceu?<br>Comenta 👇',
    titleY: 160, questionY: 160,
    timeline({ put, at, c, S }) {
      at(0.1); put('g1', 0, { gain: 1.1 });
      for (const k of ['g2', 'g3', 'g4', 'g5', 'g6']) put(k, 0.28, { gain: 1.15 });
      put('g7', 0.6, { gain: 1.15 }); put('g8', 0.6, { gain: 1.15 });
      c.cta = S.g8.end + 0.4; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.8;
    },
    stages: () => [],
    act({ init, pk, xk, mv, lk, X, c, S }) {
      const G = 'sala.gringo';
      init(G, 'chest', X.SWEET, [0, 0], 0);
      xk(G, S.g1.at, 'excited', 0.1); pk(G, S.g1.at + 0.1, 'openWide', 0.25);
      xk(G, S.g2.at - 0.05, X.SHOCK, 0.06); pk(G, S.g2.at, 'openWide', 0.15); mv(G, 'hop', S.g2.at, S.g2.at + 0.4, { h: 34 });
      xk(G, S.g2.at + 1.2, X.SWEET, 0.12); pk(G, S.g2.at + 1.2, 'explain', 0.2);
      xk(G, S.g3.at - 0.05, X.DEADPAN, 0.08); pk(G, S.g3.at, 'hands', 0.2);
      xk(G, S.g4.at - 0.05, X.SMUG, 0.08); pk(G, S.g4.at, 'point', 0.2); mv(G, 'sway', S.g4.at, S.g4.end, { amp: 3, f: 1.6 });
      xk(G, S.g5.at - 0.05, 'excited', 0.08); pk(G, S.g5.at, 'cheer', 0.15); mv(G, 'hop', S.g5.at + 0.05, S.g5.at + 0.5, { h: 44 });
      xk(G, S.g6.at - 0.05, X.SHOCK, 0.06); pk(G, S.g6.at, 'facepalm', 0.15);
      xk(G, S.g7.at - 0.2, X.SWEET, 0.3); pk(G, S.g7.at - 0.1, 'chest', 0.4); lk(G, S.g7.at + 0.8, [0.4, -0.5]); lk(G, S.g7.end - 0.4, [0, 0]);
      xk(G, S.g8.at - 0.05, X.SMUG, 0.1); pk(G, S.g8.at, 'point', 0.2);
      xk(G, c.cta + 0.1, X.BLISS, 0.15); pk(G, c.cta + 0.1, 'wave', 0.25);
    },
    shots({ c, S, FR }) {
      const F = (s) => FR('sala', 'gringo', s, 540, 1320);
      const sc = { g1: 1.7, g2: 2.3, g3: 1.9, g4: 2.4, g5: 1.6, g6: 2.5, g7: 2.0, g8: 2.2 };
      const keys = Object.keys(SEG);
      const sh = keys.map((k, i) => ({ scene: 'sala', t0: i ? S[k].at - 0.04 : 0, t1: i < keys.length - 1 ? S[keys[i + 1]].at - 0.04 : c.cta, f: F(sc[k]), ...(k === 'g7' ? { f2: F(2.6), lin: true } : {}), bump: S[k].at, amp: k === 'g2' || k === 'g6' ? 0.08 : 0.035, ...(k === 'g2' ? { shake: S.g2.at } : {}) }));
      sh.push({ scene: 'sala', t0: c.cta, t1: c.duration + 1, f: F(1.5), creep: 0.03 });
      return sh;
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.g7.at - 0.35, S.g7.end + 0.15]], bpm: 118, gain: 0.2, stages: [[0, 3], [S.g4.at, 4], [S.g8.at, 5], [c.cta, 6]] });
      for (const [k] of LIST) sfx(k === 'g7' ? 'motif' : 'pop', S[k].at - 0.02, { gain: k === 'g7' ? 0.25 : 0.3 });
      sfx('whoosh', 0.02, { gain: 0.25 }); sfx('boing', S.g6.at + 0.1, { gain: 0.25 });
      sfx('sample', c.cta - 0.1, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 1.8, fadeOut: 0.8, gain: 0.3 });
    },
    props({ front, c, S }) {
      const cards = LIST.map(([k, pt, en]) => {
        const n = el(front, 'div', '', `<div style="font:800 ${k === 'g7' ? 128 : 140}px/1 var(--display);color:#FFFDF7;-webkit-text-stroke:16px #14241C;paint-order:stroke fill;text-shadow:0 10px 0 rgba(20,36,28,.3)">“${pt}”</div><div style="margin-top:22px;display:inline-block;padding:12px 30px;border-radius:24px;background:${k === 'g7' ? '#D7261E' : '#1E6B4F'};color:#fff;font:800 58px/1.1 var(--display)">= ${en}</div>`,
          { position: 'absolute', left: '540px', top: '520px', transform: 'translate(-50%,0)', textAlign: 'center', whiteSpace: 'nowrap', opacity: '0' });
        return { k, n };
      });
      const flag = el(front, 'div', '', '<svg width="220" height="154" viewBox="0 0 20 14"><rect width="20" height="14" rx="1.4" fill="#1E9E50"/><path d="M10 1.6 L18.2 7 L10 12.4 L1.8 7Z" fill="#F8D23A"/><circle cx="10" cy="7" r="3.2" fill="#24409A"/><path d="M6.9 6.4 q3.1 -1 6.2 0.9" stroke="#fff" stroke-width=".5" fill="none"/></svg>', { position: 'absolute', left: '800px', top: '700px', opacity: '0', filter: 'drop-shadow(0 8px 0 rgba(20,36,28,.3))' });
      return (t) => {
        cards.forEach(({ k, n }, i) => {
          const t0 = S[k].at - 0.04, t1 = i < cards.length - 1 ? S[cards[i + 1].k].at - 0.04 : S.g8.at - 0.04;
          const on = t >= t0 && t < t1, u = clamp((t - t0) / 0.22);
          css(n, { opacity: on ? '1' : '0', transform: `translate(-50%,0) scale(${(on ? 0.6 + 0.4 * E.spring(u) : 1).toFixed(3)}) rotate(${(i % 2 ? 2 : -2)}deg)` });
        });
        const fu = clamp((t - S.g1.at) / 0.3);
        css(flag, { opacity: t >= S.g1.at && t < S.g2.at - 0.04 ? '1' : '0', transform: `scale(${(0.5 + 0.5 * E.spring(fu)).toFixed(3)}) rotate(${(Math.sin(t * 6) * 8).toFixed(1)}deg)` });
      };
    },
    hideCap: () => false,
  });
}
