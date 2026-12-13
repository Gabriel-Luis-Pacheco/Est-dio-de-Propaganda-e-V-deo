// Z5 · A atendente que só sabe "YES". O gringo testa: "Is your name Banana?" "YES!" … e o dono grita "Ô BANANA!".
import { reel, place } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { cafeSVG, CAFE } from './cafe-room.js';

const SEG = {
  k1: ['z5K1', null, null, 'Hi! Can I get a coffee?', 'gringo'],
  j1: ['z5J1', null, null, 'Yes!', 'banana'],
  k2: ['z5K2', null, null, 'With milk?', 'gringo'],
  j2: ['z5J2', null, null, 'Yes!!', 'banana'],
  k3: ['z5K3', null, null, '…Do you understand me?', 'gringo'],
  j3: ['z5J3', null, null, 'YES!', 'banana'],
  k4: ['z5K4', null, null, 'Is your name Banana?', 'gringo'],
  j4: ['z5J4', null, null, 'YES!', 'banana'],
  d1: ['z5D1', null, null, 'Ô BANANA! Leva o café do moço!', 'dono'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      banana: place('banana', 430, 1650, 3.3, D.june),
      gringo: place('gringo', 960, 1640, 3.3, D.jax),
      dono: place('dono', 1450, 1660, 3.0, D.dante),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['k1', 'k2', 'k3', 'k4']),
    hi: { gringo: '#7FE3D5', banana: '#F8C637', dono: '#FF9BD8' },
    names: { gringo: 'Gringo', banana: 'Atendente', dono: 'Dono' },
    punch: { j1: 'Yes!', j2: 'Yes!!', j3: 'YES!', k4: 'Banana?', j4: 'YES!', d1: 'BANANA!' },
    trans: { k1: 'Oi! Me vê um café?', k2: 'Com leite?', k3: '…Você tá me entendendo?', k4: 'Seu nome é Banana?' }, transBig: true,
    title: 'O gringo testou se a atendente<br>entendia inglês ☕💀',
    question: 'Marca a pessoa que responde<br>"yes" pra tudo 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('k1', 0.0, { gain: 1.0 }); put('j1', 0.02, { gain: 1.15 }); put('k2', 0.04, { gain: 1.0 }); put('j2', 0.0, { gain: 1.15 });
      put('k3', 0.12, { gain: 1.0 }); put('j3', 0.02, { gain: 1.25 }); put('k4', 0.15, { gain: 1.0 }); put('j4', 0.02, { gain: 1.25 });
      c.yell = S.j4.end + 0.2; at(c.yell); put('d1', 0, { gain: 1.2 });
      c.react = S.d1.end + 0.05; c.cta = c.react + 0.9; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('cafe.banana', 'hands', X.SWEET, [0.7, 0], 0.15);
      for (const k of ['j1', 'j2', 'j3', 'j4']) { xk('cafe.banana', S[k].at - 0.05, 'excited', 0.06); pk('cafe.banana', S[k].at, 'thumb', 0.12); mv('cafe.banana', 'hop', S[k].at, S[k].at + 0.35, { h: 10 + (k === 'j3' || k === 'j4' ? 10 : 0) }); xk('cafe.banana', S[k].end + 0.15, X.SWEET, 0.2); pk('cafe.banana', S[k].end + 0.25, 'hands', 0.3); }
      xk('cafe.banana', S.d1.at + 0.2, X.SHOCK, 0.08); tk('cafe.banana', S.d1.at + 0.2, 0.4, 0.15); xk('cafe.banana', c.react + 0.3, X.BLISS, 0.15); pk('cafe.banana', c.react + 0.3, 'wave', 0.25);
      init('cafe.gringo', 'hands', X.SWEET, [-0.7, 0], -0.15);
      xk('cafe.gringo', S.k3.at - 0.1, X.DEADPAN, 0.15); pk('cafe.gringo', S.k3.at, 'explain', 0.25);
      xk('cafe.gringo', S.k4.at - 0.05, X.SMUG, 0.12); pk('cafe.gringo', S.k4.at, 'think', 0.25);
      xk('cafe.gringo', S.j4.end, X.SMUG, 0.15);
      xk('cafe.gringo', S.d1.words[1]?.t ?? S.d1.at + 0.4, X.SHOCK, 0.06); pk('cafe.gringo', S.d1.words[1]?.t ?? S.d1.at + 0.4, 'shrink', 0.12); mv('cafe.gringo', 'flinch', S.d1.at + 0.4, S.d1.at + 0.9, { amp: 1.5 });
      tk('cafe.gringo', S.d1.at + 0.3, 0.45, 0.2); lk('cafe.gringo', S.d1.at + 0.3, [0.9, 0]);
      init('cafe.dono', 'hands', X.DEADPAN, [-0.8, 0], -0.25);
      xk('cafe.dono', S.d1.at - 0.05, 'speaking', 0.08); pk('cafe.dono', S.d1.at, 'pointL', 0.15); mv('cafe.dono', 'lean', S.d1.at, S.d1.end + 0.3, { rot: -6 });
    },
    shots({ c, S, FR }) {
      const B = (s) => FR('cafe', 'banana', s * 0.72, 540, 1000), G = (s) => FR('cafe', 'gringo', s * 0.72, 540, 1000), O = (s) => FR('cafe', 'dono', s * 0.72, 540, 1000);
      const sh = [];
      const seq = [['k1', 'G', 1.7], ['j1', 'B', 1.9], ['k2', 'G', 1.9], ['j2', 'B', 2.1], ['k3', 'G', 2.0], ['j3', 'B', 2.35], ['k4', 'G', 2.15], ['j4', 'B', 2.6]];
      seq.forEach(([k, w, s], i) => { const t0 = i === 0 ? 0 : S[k].at - 0.05, t1 = i < seq.length - 1 ? S[seq[i + 1][0]].at - 0.05 : c.yell; sh.push({ scene: 'cafe', t0, t1, f: w === 'G' ? G(s) : B(s), bump: i === 0 ? 0.02 : S[k].at, amp: w === 'B' ? 0.06 : 0.03 }); });
      sh.push({ scene: 'cafe', t0: c.yell, t1: S.d1.end - 0.4, f: O(2.0), bump: c.yell, amp: 0.06 });
      sh.push({ scene: 'cafe', t0: S.d1.end - 0.4, t1: c.react + 0.4, f: G(2.6), shake: S.d1.end - 0.35 });
      sh.push({ scene: 'cafe', t0: c.react + 0.4, t1: c.duration + 1, f: { s: 0.86, cx: 950, cy: 1220 }, creep: 0.04 });
      return sh;
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.k3.at - 0.05, S.k3.end], [c.yell - 0.1, S.d1.end + 0.6]], bpm: 120, gain: 0.2, stages: [[0, 3], [S.k4.at, 4], [c.cta, 6]] });
      sfx('notif', 0.0, { gain: 0.3 });
      for (const k of ['j1', 'j2', 'j3', 'j4']) sfx('pop', S[k].at, { gain: k === 'j4' ? 0.45 : 0.3 });
      sfx('scratch', S.d1.end - 0.38, { gain: 0.35 }); sfx('impact', S.d1.end - 0.38, { gain: 0.3 });
      sfx('sample', c.react, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.2, fadeOut: 0.8, gain: 0.4 });
    },
    props() { return () => {}; },
    hideCap: () => false,
  });
}
