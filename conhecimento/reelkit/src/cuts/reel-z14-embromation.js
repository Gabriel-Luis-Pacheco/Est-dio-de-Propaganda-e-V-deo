// Z14 · Cantando música em inglês no carro: "Ai uóna rôu iú…" → "What does that mean?" → "Não faço a menor ideia." → os dois cantando.
import { reel, place, bitmap, el } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { carStreetSVG, carFrontSVG } from './reels-scenes.js';
import { pops } from './reels-pops.js';

const SEG = {
  m1: ['z14M1', null, null, '♪ Ai uóna rôu iú, bêibi,|tchu tchu uá! ♪', 'ju'],
  s1: ['z14S1', null, null, '…What does that mean?', 'gringo'],
  m2: ['z14M2', null, null, 'Não faço a menor ideia.', 'ju'],
  m3: ['z14M3', null, null, '♪ UÓÓÓU, IÉÉÉ! ♪', 'ju'],
  s2: ['z14S2', null, null, '♪ Uóóóu, iééé! ♪', 'gringo'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    car: { svg: carStreetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      ju: place('ju', 470, 1700, 2.1, D.mina),
      gringo: place('gringo', 1000, 1880, 2.0, D.jax),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['s1']),
    hi: { ju: '#FF9BD8', gringo: '#7FE3D5' },
    names: { ju: 'Ju', gringo: 'Gringo' },
    punch: { m1: 'tchu tchu uá!', s1: 'mean?', m2: 'menor ideia.', m3: 'UÓÓÓU,', s2: 'iééé!' },
    trans: { s1: '…O que isso significa?' }, transBig: true,
    title: 'Eu cantando música em<br>inglês no carro 🎤🚗',
    question: 'Marca quem canta em<br>"embromation" 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('m1', 0.0, { at: 0.05, gain: 1.15 }); put('s1', 0.35, { gain: 1.05 });
      put('m2', 0.25, { gain: 1.1 }); put('m3', 0.2, { gain: 1.2 }); put('s2', 0.1, { gain: 1.15 });
      c.cta = S.s2.end + 0.45; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('car.ju', 'explain', X.BLISS, [0, -0.2], 0.1);
      mv('car.ju', 'sway', 0, S.m1.end, { amp: 5, f: 1.6 }); mv('car.ju', 'bounce', S.m1.at, S.m1.end, { amp: 8, f: 2.4 });
      xk('car.ju', S.s1.at + 0.3, X.SWEET, 0.15); tk('car.ju', S.s1.at + 0.2, 0.4, 0.2);
      xk('car.ju', S.m2.at - 0.05, X.SMUG, 0.12);
      xk('car.ju', S.m3.at - 0.05, X.BLISS, 0.06); pk('car.ju', S.m3.at, 'openWide', 0.2); mv('car.ju', 'bounce', S.m3.at, c.duration, { amp: 12, f: 2.6 });
      init('car.gringo', 'hands', X.DEADPAN, [-0.5, 0], -0.1);
      xk('car.gringo', S.m1.at + 1.0, X.WORRY, 0.2); pk('car.gringo', S.m1.at + 1.2, 'scratch', 0.3);
      xk('car.gringo', S.s1.at - 0.05, X.DEADPAN, 0.1); pk('car.gringo', S.s1.at, 'explain', 0.2);
      xk('car.gringo', S.m2.end, X.SHOCK, 0.08); pk('car.gringo', S.m2.end, 'shrink', 0.2);
      xk('car.gringo', S.s2.at - 0.1, X.BLISS, 0.1); pk('car.gringo', S.s2.at, 'cheer', 0.2); mv('car.gringo', 'bounce', S.s2.at, c.duration, { amp: 12, f: 2.6 });
    },
    shots({ c, S, FR }) {
      const J = (s) => FR('car', 'ju', s, 540, 900), G = (s) => FR('car', 'gringo', s, 540, 900);
      return [
        { scene: 'car', t0: 0, t1: S.s1.at - 0.05, f: J(1.9), f2: J(2.15), bump: 0.05, amp: 0.05 },
        { scene: 'car', t0: S.s1.at - 0.05, t1: S.m2.at - 0.05, f: G(2.1), bump: S.s1.at, amp: 0.03 },
        { scene: 'car', t0: S.m2.at - 0.05, t1: S.m3.at - 0.05, f: J(2.5), creep: 0.05 },
        { scene: 'car', t0: S.m3.at - 0.05, t1: S.s2.at - 0.05, f: J(2.0), bump: S.m3.at, amp: 0.09 },
        { scene: 'car', t0: S.s2.at - 0.05, t1: S.s2.end - 0.2, f: G(2.3), bump: S.s2.at, amp: 0.07 },
        { scene: 'car', t0: S.s2.end - 0.2, t1: c.duration + 1, f: { s: 0.95, cx: 740, cy: 1400 }, shake: S.s2.end - 0.2 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.s1.at - 0.1, S.m2.end + 0.1]], bpm: 122, gain: 0.24, stages: [[0, 5], [S.s1.at, 2], [S.m3.at, 6], [c.cta, 6]] });
      sfx('horn', 0.0, { gain: 0.3, len: 0.3 }); sfx('scratch', S.s1.at - 0.15, { gain: 0.35 }); sfx('crickets', S.m2.end, { gain: 0.2 });
      sfx('impact', S.m3.at, { gain: 0.35 }); sfx('rock', S.m3.at, { gain: 0.25 }); sfx('horn', S.s2.end, { gain: 0.3, len: 0.4 });
    },
    props({ sceneL, front, c, S }) {
      const car = el(sceneL.car.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1270px', width: '1440px', height: '1100px' });
      bitmap(carFrontSVG(), 1440, 1100, 0.8).then((u) => { car.src = u; });
      return pops(front, [
        { html: '🎶', x: 260, y: 560, size: 130, t0: 0.15, t1: S.s1.at - 0.1, wob: 10, rot: -10 },
        { html: '🎤', x: 820, y: 620, size: 120, t0: 0.5, t1: S.s1.at - 0.1, wob: 10, rot: 10 },
        { html: '❓', x: 800, y: 560, size: 150, t0: S.s1.at + 0.2, t1: S.m2.at - 0.05, wob: 5 },
        { html: '🤷‍♀️', x: 260, y: 600, size: 140, t0: S.m2.at + 0.3, t1: S.m3.at - 0.05, wob: 4 },
        { html: '🎶', x: 250, y: 560, size: 140, t0: S.m3.at, t1: c.cta + 1.6, wob: 12, rot: -12 },
        { html: '🎸', x: 830, y: 560, size: 140, t0: S.s2.at, t1: c.cta + 1.6, wob: 12, rot: 12 },
      ]);
    },
    hideCap: () => false,
  });
}
