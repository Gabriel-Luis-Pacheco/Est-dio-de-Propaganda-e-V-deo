// Z3 · O primo voltou de 3 meses no Canadá e "esqueceu" o português — até a mãe falar do Pix.
import { reel, place, bitmap, el } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { livingBackSVG, lunchFrontSVG } from './reels-scenes.js';

const SEG = {
  t1: ['z3T1', null, null, 'Gente, sorry, três meses em Toronto…|como é que fala o "fork"?', 'thiago'],
  v1: ['z3V1', null, null, 'Garfo, Thiago.', 'mae'],
  t2: ['z3T2', null, null, 'Gár-fô. Uau. Muito difícil.', 'thiago'],
  v2: ['z3V2', null, null, 'E o Pix dos dois mil que você me deve?', 'mae'],
  t3: ['z3T3', null, null, 'Mãe, caiu sexta, eu te mandei|o comprovante no zap, tá?', 'thiago'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    lunch: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'murmur', chars: {
      thiago: place('thiago', 470, 1760, 2.6, D.cam),
      mae: place('mae', 1010, 1760, 3.0, D.vera),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set([]),
    hi: { thiago: '#7FE3D5', mae: '#FF9BD8' },
    names: { thiago: 'Thiago', mae: 'Mãe' },
    punch: { t1: '"fork"?', v1: 'Garfo,', t2: 'difícil.', v2: 'Pix', t3: 'comprovante' },
    title: 'O primo que voltou de<br>3 meses no Canadá ✈️🍁',
    question: 'Marca o primo que voltou<br>"esquecendo" o português 🙄',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('t1', 0.0, { gain: 1.1 }); put('v1', 0.08, { gain: 1.1 }); put('t2', 0.08, { gain: 1.1 });
      c.pix = S.t2.end + 0.15; at(c.pix); put('v2', 0, { gain: 1.1 }); c.pixW = S.v2.words[2]?.t ?? S.v2.at + 0.4;
      put('t3', 0.06, { gain: 1.15 });
      c.cta = S.t3.end + 0.3; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, mv, X, c, S }) {
      init('lunch.thiago', 'explain', X.SMUG, [0.3, 0], 0.15);
      xk('lunch.thiago', 0.05, 'speaking', 0.1); mv('lunch.thiago', 'sway', 0, S.t1.end, { amp: 2, f: 1.2 });
      pk('lunch.thiago', S.t1.words[8]?.t ?? S.t1.at + 3, 'think', 0.25); xk('lunch.thiago', S.t1.words[8]?.t ?? S.t1.at + 3, X.WORRY, 0.15);
      pk('lunch.thiago', S.t2.at, 'chest', 0.25); xk('lunch.thiago', S.t2.at, X.SMUG, 0.1);
      xk('lunch.thiago', c.pixW, X.SHOCK, 0.06); pk('lunch.thiago', c.pixW, 'shrink', 0.12); mv('lunch.thiago', 'flinch', c.pixW, c.pixW + 0.5, { amp: 1.6 }); mv('lunch.thiago', 'sweat', c.pixW, c.duration);
      pk('lunch.thiago', S.t3.at, 'explain', 0.2); xk('lunch.thiago', S.t3.at, 'speaking', 0.08); mv('lunch.thiago', 'shake', S.t3.at, S.t3.end, { amp: 1.4, f: 7 });
      init('lunch.mae', 'hands', X.DEADPAN, [-0.6, 0], -0.2);
      xk('lunch.mae', S.v1.at, X.TIRED, 0.15); xk('lunch.mae', S.t2.end - 0.3, X.DEADPAN, 0.15);
      xk('lunch.mae', S.v2.at, X.SMUG, 0.12); pk('lunch.mae', S.v2.at, 'point', 0.2); tk('lunch.mae', S.v2.at, -0.3, 0.2);
      xk('lunch.mae', S.t3.end, X.SWEET, 0.15); pk('lunch.mae', S.t3.end, 'thumb', 0.25);
    },
    shots({ c, S, FR }) {
      const T = (s, ey = 900) => FR('lunch', 'thiago', s, 540, ey), M = (s) => FR('lunch', 'mae', s, 540, 900);
      return [
        { scene: 'lunch', t0: 0, t1: S.v1.at - 0.05, f: T(1.9), f2: T(2.1), bump: 0.02, amp: 0.05 },
        { scene: 'lunch', t0: S.v1.at - 0.05, t1: S.t2.at - 0.05, f: M(2.0), bump: S.v1.at, amp: 0.04 },
        { scene: 'lunch', t0: S.t2.at - 0.05, t1: c.pix, f: T(1.8), creep: 0.05 },
        { scene: 'lunch', t0: c.pix, t1: c.pixW + 0.05, f: M(1.9), f2: M(2.2) },
        { scene: 'lunch', t0: c.pixW + 0.05, t1: S.t3.at - 0.02, f: T(2.6, 880), shake: c.pixW + 0.05 },
        { scene: 'lunch', t0: S.t3.at - 0.02, t1: c.duration + 1, f: T(1.9), bump: S.t3.at, amp: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.pix - 0.05, S.t3.at]], bpm: 110, gain: 0.2, stages: [[0, 3], [S.t3.at, 5], [c.cta, 6]] });
      sfx('whoosh', 0.0, { gain: 0.3 }); sfx('chirp', 0.1, { gain: 0.3 });
      sfx('crickets', S.t2.end, { gain: 0.25 });
      sfx('impact', c.pixW + 0.02, { gain: 0.4 }); sfx('scratch', c.pixW, { gain: 0.3 });
      sfx('sample', S.t3.end - 0.2, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 1.8, fadeOut: 0.7, gain: 0.4 });
    },
    props({ sceneL }) {
      const lunch = el(sceneL.lunch.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1450px', width: '1440px', height: '700px' });
      bitmap(lunchFrontSVG(), 1440, 700, 0.8).then((u) => { lunch.src = u; });
      return () => {};
    },
    hideCap: () => false,
  });
}
