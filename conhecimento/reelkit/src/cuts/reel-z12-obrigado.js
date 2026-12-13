// Z12 · O gringo fala "obrigado" e a padaria inteira surta: "Esse aí já é brasileiro!" → "pão de queijo" → "Já pode tirar o CPF!"
import { reel, place } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { cafeSVG, CAFE } from './cafe-room.js';
import { pops } from './reels-pops.js';

const SEG = {
  g1: ['z12G1', null, null, 'Obrigado!', 'gringo'],
  n1: ['z12N1', null, null, 'GENTE. Ele falou obrigado!', 'atendente'],
  d1: ['z12D1', null, null, 'Esse aí já é brasileiro!', 'dono'],
  n2: ['z12N2', null, null, 'Fala "pão de queijo"!', 'atendente'],
  g2: ['z12G2', null, null, 'Pão… di… queijô?', 'gringo'],
  d2: ['z12D2', null, null, 'Já pode tirar o CPF, irmão!', 'dono'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      atendente: place('atendente', 430, 1650, 3.3, D.nia),
      gringo: place('gringo', 960, 1640, 3.3, D.jax),
      dono: place('dono', 1450, 1660, 3.0, D.dante),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set([]),
    hi: { gringo: '#7FE3D5', atendente: '#FF9BD8', dono: '#F8C637' },
    names: { gringo: 'Gringo', atendente: 'Atendente', dono: 'Dono' },
    punch: { g1: 'Obrigado!', n1: 'obrigado!', d1: 'brasileiro!', n2: '"pão de queijo"!', g2: 'queijô?', d2: 'CPF,' },
    title: 'Quando o gringo fala UMA<br>palavra em português 😭',
    question: 'Marca quem surta quando<br>gringo fala português 😭',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('g1', 0.0, { at: 0.1, gain: 1.1 });
      c.gasp = S.g1.end + 0.1; at(c.gasp + 0.25); put('n1', 0, { gain: 1.2 }); put('d1', 0.05, { gain: 1.15 });
      put('n2', 0.1, { gain: 1.15 }); put('g2', 0.15, { gain: 1.1 });
      c.boom = S.g2.end + 0.05; at(c.boom + 0.2); put('d2', 0, { gain: 1.2 });
      c.cta = S.d2.end + 0.5; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('cafe.gringo', 'hands', X.SWEET, [-0.7, 0], -0.15);
      pk('cafe.gringo', S.g1.at, 'wave', 0.2); xk('cafe.gringo', c.gasp + 0.2, X.SHOCK, 0.08); pk('cafe.gringo', c.gasp + 0.25, 'shrink', 0.2);
      tk('cafe.gringo', S.n1.at, 0.45, 0.2); lk('cafe.gringo', S.n1.at, [-0.9, 0]); lk('cafe.gringo', S.d1.at, [0.9, 0]);
      xk('cafe.gringo', S.g2.at - 0.05, X.WORRY, 0.1); pk('cafe.gringo', S.g2.at, 'think', 0.25); lk('cafe.gringo', S.g2.at, [0, 0]);
      xk('cafe.gringo', S.d2.at + 0.3, X.BLISS, 0.15); pk('cafe.gringo', c.boom + 0.2, 'cheer', 0.25); mv('cafe.gringo', 'hop', S.d2.end, S.d2.end + 0.5, { h: 14 });
      init('cafe.atendente', 'hands', X.DEADPAN, [0.7, 0], 0.15);
      xk('cafe.atendente', c.gasp, X.SHOCK, 0.06); pk('cafe.atendente', c.gasp, 'shrink', 0.12);
      xk('cafe.atendente', S.n1.at + 0.4, 'excited', 0.08); pk('cafe.atendente', S.n1.at + 0.5, 'pointL', 0.15); mv('cafe.atendente', 'hop', S.n1.at + 0.5, S.n1.at + 1.0, { h: 26 });
      pk('cafe.atendente', S.n2.at, 'pray', 0.2); mv('cafe.atendente', 'shake', S.n2.at, S.n2.end, { amp: 1.5, f: 7 });
      xk('cafe.atendente', c.boom, X.BLISS, 0.08); pk('cafe.atendente', c.boom, 'cheer', 0.15); mv('cafe.atendente', 'hop', c.boom, c.boom + 0.6, { h: 34 });
      init('cafe.dono', 'hands', X.DEADPAN, [-0.8, 0], -0.25);
      xk('cafe.dono', c.gasp + 0.1, X.SHOCK, 0.08);
      xk('cafe.dono', S.d1.at - 0.05, X.BLISS, 0.08); pk('cafe.dono', S.d1.at, 'chest', 0.2);
      xk('cafe.dono', S.d2.at - 0.05, 'excited', 0.06); pk('cafe.dono', S.d2.at, 'cheer', 0.15); mv('cafe.dono', 'hop', S.d2.at, S.d2.at + 0.5, { h: 30 });
    },
    shots({ c, S, FR }) {
      const G = (s) => FR('cafe', 'gringo', s * 0.72, 540, 1000), N = (s) => FR('cafe', 'atendente', s * 0.72, 540, 1000), O = (s) => FR('cafe', 'dono', s * 0.72, 540, 1000);
      return [
        { scene: 'cafe', t0: 0, t1: c.gasp, f: G(2.2), bump: 0.05, amp: 0.04 },
        { scene: 'cafe', t0: c.gasp, t1: S.n1.at - 0.05, f: { s: 0.9, cx: 950, cy: 1250 }, bump: c.gasp, amp: 0.05 },
        { scene: 'cafe', t0: S.n1.at - 0.05, t1: S.d1.at - 0.05, f: N(2.3), bump: S.n1.at + 0.4, amp: 0.07 },
        { scene: 'cafe', t0: S.d1.at - 0.05, t1: S.n2.at - 0.05, f: O(2.1), bump: S.d1.at, amp: 0.05 },
        { scene: 'cafe', t0: S.n2.at - 0.05, t1: S.g2.at - 0.05, f: N(2.5), bump: S.n2.at, amp: 0.04 },
        { scene: 'cafe', t0: S.g2.at - 0.05, t1: c.boom, f: G(2.7), creep: 0.06 },
        { scene: 'cafe', t0: c.boom, t1: S.d2.end - 0.1, f: { s: 0.86, cx: 950, cy: 1230 }, shake: c.boom },
        { scene: 'cafe', t0: S.d2.end - 0.1, t1: c.duration + 1, f: G(1.8), creep: 0.03 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.gasp - 0.05, S.n1.at + 0.3], [S.g2.at - 0.1, c.boom + 0.1]], bpm: 124, gain: 0.2, stages: [[0, 3], [S.n1.at, 5], [c.boom, 6]] });
      sfx('ding', 0.0, { gain: 0.3 }); sfx('scratch', c.gasp, { gain: 0.35 });
      sfx('pop', S.n1.at + 0.5, { gain: 0.35 }); sfx('tick', S.g2.at + 0.3, { gain: 0.2 }); sfx('tick', S.g2.at + 0.7, { gain: 0.2 });
      sfx('impact', c.boom, { gain: 0.4 }); sfx('whistle', c.boom + 0.05, { gain: 0.3 });
      sfx('sample', c.boom, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.2, len: 3.0, fadeOut: 1.0, gain: 0.5 });
    },
    props({ front, c, S }) {
      return pops(front, [
        { html: '😱', x: 300, y: 620, size: 150, t0: c.gasp, t1: S.n1.at + 0.3, rot: -10 },
        { html: '💚💛', x: 780, y: 600, size: 150, t0: S.d1.at + 0.3, t1: S.n2.at - 0.05, wob: 6 },
        { html: '🧀', x: 790, y: 640, size: 130, t0: S.g2.at, t1: c.boom, wob: 5 },
        { html: '💚💛', x: 230, y: 560, size: 120, t0: c.boom, t1: c.cta, wob: 8, rot: -14 },
        { html: '🎉', x: 820, y: 520, size: 140, t0: c.boom + 0.08, t1: c.cta, wob: 8, rot: 12 },
        { html: '🪪', x: 540, y: 980, size: 150, t0: S.d2.at + 0.6, t1: c.cta, wob: 5 },
      ]);
    },
    hideCap: () => false,
  });
}
