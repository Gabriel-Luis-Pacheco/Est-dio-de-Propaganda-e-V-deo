// Z11 · "Eu já penso em inglês." O amigo pisa no pé dele → "AI, PUTA QUE PARIU!" → "Pensou em inglês, né?" → "…Ouch."
import { reel, place } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { livingBackSVG } from './reels-scenes.js';
import { pops } from './reels-pops.js';

const SEG = {
  a1: ['z11A1', null, null, 'Mano, eu já penso em inglês.|Até sonho em inglês.', 'thiago'],
  a2: ['z11A2', null, null, 'AI, PUTA QUE PARIU!', 'thiago'],
  m1: ['z11M1', null, null, 'Pensou em inglês, né?', 'amigo'],
  a3: ['z11A3', null, null, '…Ouch.', 'thiago'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = { sala: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'room', chars: {
    amigo: place('amigo', 960, 1780, 3.0, D.malik),
    thiago: place('thiago', 500, 1780, 3.0, D.cam),
  } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['a3']),
    hi: { thiago: '#F8C637', amigo: '#7FE3D5' },
    names: { thiago: 'Thiago', amigo: 'Amigo' },
    punch: { a1: 'penso em inglês.', a2: 'PUTA QUE PARIU!', m1: 'inglês,', a3: 'Ouch.' },
    trans: { a3: '…Ai.' }, transBig: true,
    title: 'O amigo que diz que<br>"já pensa em inglês" 🧠',
    question: 'Marca o amigo que<br>"sonha em inglês" 🙄',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('a1', 0.0, { at: 0.05, gain: 1.1 });
      c.stomp = S.a1.end + 0.95; at(c.stomp + 0.12); put('a2', 0, { gain: 1.25 });
      put('m1', 0.2, { gain: 1.1 }); put('a3', 0.35, { gain: 1.1 });
      c.cta = S.a3.end + 0.45; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('sala.thiago', 'explain', X.SMUG, [0.6, 0], 0.15);
      pk('sala.thiago', S.a1.at + 1.3, 'chest', 0.25); mv('sala.thiago', 'sway', 0, c.stomp, { amp: 2, f: 1.2 });
      xk('sala.thiago', c.stomp + 0.02, X.FURIOUS, 0.04); pk('sala.thiago', c.stomp + 0.02, 'clench', 0.08);
      mv('sala.thiago', 'hop', c.stomp + 0.05, c.stomp + 0.5, { h: 40 }); mv('sala.thiago', 'shake', S.a2.at, S.a2.end + 0.2, { amp: 3, f: 9 });
      xk('sala.thiago', S.a2.end + 0.1, X.WORRY, 0.15); pk('sala.thiago', S.a2.end + 0.1, 'shrink', 0.25); tk('sala.thiago', S.m1.at, 0.4, 0.2);
      xk('sala.thiago', S.a3.at - 0.05, X.TIRED, 0.12); pk('sala.thiago', S.a3.at, 'pointMeek', 0.2);
      init('sala.amigo', 'hands', X.DEADPAN, [-0.6, 0], -0.15);
      xk('sala.amigo', S.a1.at + 1.0, X.DEADPAN, 0.2); pk('sala.amigo', c.stomp - 0.25, 'hands', 0.2);
      mv('sala.amigo', 'walk', c.stomp - 0.9, c.stomp - 0.3, { x0: 0, x1: -230, dir: -1, f: 2.6 }); mv('sala.amigo', 'walk', c.stomp - 0.25, c.stomp, { x0: 0, x1: -90, dir: -1, f: 1 }); xk('sala.amigo', c.stomp - 0.9, X.SMUG, 0.1);
      mv('sala.amigo', 'hop', c.stomp - 0.25, c.stomp + 0.02, { h: 46 });
      mv('sala.amigo', 'walk', c.stomp + 0.1, c.stomp + 0.5, { x0: 0, x1: 320, dir: 1, f: 2.6 });
      xk('sala.amigo', S.m1.at - 0.05, X.SMUG, 0.1); pk('sala.amigo', S.m1.at, 'explain', 0.2);
      xk('sala.amigo', S.a3.end, X.SMUG, 0.15); pk('sala.amigo', S.a3.end, 'thumb', 0.25);
    },
    shots({ c, S, FR }) {
      const T = (s) => FR('sala', 'thiago', s, 540, 900), M = (s) => FR('sala', 'amigo', s, 540, 900);
      return [
        { scene: 'sala', t0: 0, t1: c.stomp - 0.9, f: T(1.9), f2: T(2.1) },
        { scene: 'sala', t0: c.stomp - 0.9, t1: c.stomp - 0.3, f: { s: 1.1, cx: 720, cy: 1400 }, noSplit: true },
        { scene: 'sala', t0: c.stomp - 0.3, t1: S.a2.at - 0.05, f: { s: 1.9, cx: 600, cy: 1660 }, shake: c.stomp, noSplit: true },
        { scene: 'sala', t0: S.a2.at - 0.05, t1: S.m1.at - 0.05, f: T(2.5), bump: S.a2.at, amp: 0.1, shake: S.a2.at },
        { scene: 'sala', t0: S.m1.at - 0.05, t1: S.a3.at - 0.05, f: M(2.2), bump: S.m1.at, amp: 0.04 },
        { scene: 'sala', t0: S.a3.at - 0.05, t1: c.cta, f: T(2.7), bump: S.a3.at, amp: 0.03 },
        { scene: 'sala', t0: c.cta, t1: c.duration + 1, f: { s: 0.95, cx: 730, cy: 1350 }, creep: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.stomp - 0.3, S.m1.end + 0.1], [S.a3.at - 0.1, S.a3.end + 0.2]], bpm: 118, gain: 0.2, stages: [[0, 4], [c.cta, 6]] });
      sfx('whoosh', 0.0, { gain: 0.3 }); sfx('whoosh', c.stomp - 0.22, { gain: 0.3 });
      sfx('impact', c.stomp, { gain: 0.6 }); sfx('thud', c.stomp, { gain: 0.5 });
      sfx('crickets', S.m1.end, { gain: 0.25 }); sfx('boing', S.a3.end + 0.05, { gain: 0.3 });
      sfx('sample', c.cta - 0.2, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.36 });
    },
    props({ front, c, S }) {
      return pops(front, [
        { html: '💥', x: 420, y: 1140, size: 300, t0: c.stomp, t1: S.a2.at - 0.05, rot: -12 },
        { html: '👟', x: 560, y: 560, size: 1, t0: 0, t1: 0 },
        { html: '🧠💭', x: 820, y: 560, size: 120, t0: S.a1.at + 0.4, t1: c.stomp - 0.9, wob: 4 },
        { html: '🤫', x: 820, y: 560, size: 130, t0: S.a3.end, t1: c.cta, wob: 3 },
      ]);
    },
    hideCap: () => false,
  });
}
