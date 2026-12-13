// Z7 · Motorista de app puxando papo em "ingrês" com o gringo: "Can you turn on the AC?" → "AC/DC!" (riff original sintetizado).
import { reel, place, bitmap, el, css, fade, clamp } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { carStreetSVG, carFrontSVG } from './reels-scenes.js';

const SEG = {
  b1: ['z7B1', null, null, 'HELLO MAI FRENDI!|Iú laike Brazil?', 'tio'],
  k1: ['z7K1', null, null, 'Yes, I love it.', 'gringo'],
  b2: ['z7B2', null, null, 'Iú laike feijoada?|Iú laike Neymar?', 'tio'],
  k2: ['z7K2', null, null, 'Uh… can you turn on the AC?', 'gringo'],
  k3: ['z7K3', null, null, "…I'll take the bus.", 'gringo'],
  b3: ['z7B3', null, null, 'Ei-ci… Ei-ci… AH! AC/DC!', 'tio'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    car: { svg: carStreetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      tio: place('tio', 480, 1880, 2.0, D.gus),
      gringo: place('gringo', 1000, 1880, 2.0, D.jax),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['k1', 'k2', 'k3']),
    hi: { tio: '#F8C637', gringo: '#7FE3D5' },
    names: { tio: 'Motorista', gringo: 'Gringo' },
    punch: { b1: 'FRENDI!', b2: 'Neymar?', k2: 'AC?', b3: 'AC/DC!', k3: 'bus.' },
    trans: { k1: 'Sim, eu amo.', k2: 'Ahn… liga o ar-condicionado?', k3: '…Vou de ônibus.' }, transBig: true,
    title: 'O gringo pegou o tio<br>mais simpático do app 🚗💀',
    question: 'Marca o tio que puxaria<br>esse papo com o gringo 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('b1', 0.0, { at: 0.05, gain: 1.15 }); put('k1', 0.06, { gain: 1.0 }); put('b2', 0.04, { gain: 1.15 });
      put('k2', 0.12, { gain: 1.0 }); put('b3', 0.1, { gain: 1.2 });
      c.rock = S.b3.end - 0.15; at(c.rock + 1.25); put('k3', 0, { gain: 1.2 }); c.cta = S.k3.end + 0.35; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('car.tio', 'wheel', 'excited', [0.6, 0], 0.3);
      xk('car.tio', 0.05, 'speaking', 0.08); pk('car.tio', 0.05, 'wave', 0.15); mv('car.tio', 'bounce', 0, S.b1.end, { amp: 6, f: 2 });
      pk('car.tio', S.b1.end, 'wheel', 0.3); pk('car.tio', S.b2.at, 'thumb', 0.2); xk('car.tio', S.b2.at, 'excited', 0.1);
      pk('car.tio', S.k2.end + 0.05, 'think', 0.25); xk('car.tio', S.b3.at, X.WORRY, 0.12);
      const ah = S.b3.words[2]?.t ?? S.b3.at + 2.4;
      xk('car.tio', ah, X.BLISS, 0.06); pk('car.tio', ah, 'cheer', 0.15); mv('car.tio', 'hop', ah, ah + 0.4, { h: 18 });
      pk('car.tio', c.rock + 0.1, 'clench', 0.2); mv('car.tio', 'bow', c.rock, c.duration, { amp: 9, f: 3.3 });
      init('car.gringo', 'hands', X.SWEET, [-0.6, 0], -0.25);
      xk('car.gringo', S.b1.at + 0.1, X.SHOCK, 0.08); mv('car.gringo', 'flinch', 0.1, 0.6, { amp: 1.2 });
      xk('car.gringo', S.k1.at, X.SWEET, 0.12); xk('car.gringo', S.b2.end - 0.2, X.TIRED, 0.15); mv('car.gringo', 'sweat', S.b2.at, c.duration);
      pk('car.gringo', S.k2.at, 'scratch', 0.25); xk('car.gringo', S.k2.at, X.WORRY, 0.12);
      xk('car.gringo', c.rock + 0.1, X.DEADPAN, 0.1); pk('car.gringo', c.rock + 0.1, 'facepalm', 0.25);
    },
    shots({ c, S, FR }) {
      const T = (s) => FR('car', 'tio', s, 540, 900), G = (s) => FR('car', 'gringo', s, 540, 900);
      return [
        { scene: 'car', t0: 0, t1: S.k1.at - 0.05, f: T(2.0), bump: 0.03, amp: 0.07 },
        { scene: 'car', t0: S.k1.at - 0.05, t1: S.b2.at - 0.05, f: G(2.0) },
        { scene: 'car', t0: S.b2.at - 0.05, t1: S.k2.at - 0.05, f: T(1.8), bump: S.b2.at, amp: 0.04 },
        { scene: 'car', t0: S.k2.at - 0.05, t1: S.b3.at - 0.05, f: G(2.2), creep: 0.04 },
        { scene: 'car', t0: S.b3.at - 0.05, t1: c.rock, f: T(2.2), creep: 0.06 },
        { scene: 'car', t0: c.rock, t1: c.rock + 1.1, f: { s: 0.8, cx: 740, cy: 1430 }, shake: c.rock },
        { scene: 'car', t0: c.rock + 1.1, t1: c.duration + 1, f: G(2.0), shake: c.rock + 1.1 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.k2.at - 0.05, duration + 1]], bpm: 112, gain: 0.2, stages: [[0, 4], [c.cta, 6]] });
      sfx('horn', 0.0, { gain: 0.35, len: 0.25 }); sfx('horn', 0.32, { gain: 0.35, len: 0.25 });
      sfx('tick', S.b3.at + 0.4, { gain: 0.25 }); sfx('tick', S.b3.at + 1.2, { gain: 0.25 });
      sfx('rock', c.rock, { gain: 0.6, len: 2.4 }); sfx('rock', c.rock + 2.4, { gain: 0.22, len: 1.6 });
      sfx('sample', c.rock + 1.4, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.3 });
    },
    props({ sceneL, front, c }) {
      const car = el(sceneL.car.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1270px', width: '1440px', height: '1100px' });
      bitmap(carFrontSVG(), 1440, 1100, 0.8).then((u) => { car.src = u; });
      const notes = [0, 1, 2, 3].map((i) => el(front, 'div', '', i % 2 ? '🤘' : '⚡', { position: 'absolute', left: `${160 + i * 230}px`, top: '700px', font: '700 120px/1 var(--display)', opacity: '0' }));
      return (t) => {
        notes.forEach((n, i) => { const on = t >= c.rock && t < c.cta; const ph = ((t - c.rock) * 1.6 + i * 0.27) % 1; css(n, { opacity: on ? (0.95 * Math.sin(Math.PI * ph)).toFixed(2) : '0', transform: `translateY(${(-ph * 160).toFixed(0)}px) rotate(${(i - 1.5) * 14}deg)` }); });
      };
    },
    hideCap: () => false,
  });
}
