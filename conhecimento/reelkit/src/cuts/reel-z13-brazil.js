// Z13 · "I'm from Brazil." → "BRAZIL?! Samba! Carnival! The beach!" → "Sou de Curitiba. Lá tá fazendo cinco graus." → "…Neymar?" "…Neymar sim."
import { reel, place } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { airportSVG, AIRPORT } from './airport-room.js';
import { pops } from './reels-pops.js';

const SEG = {
  e1: ['z13E1', null, null, 'Where are you from?', 'gringa'],
  p1: ['z13P1', null, null, "I'm from Brazil.", 'bia'],
  e2: ['z13E2', null, null, 'BRAZIL?! Samba! Carnival! The beach!', 'gringa'],
  p2: ['z13P2', null, null, 'Sou de Curitiba.|Lá tá fazendo cinco graus.', 'bia'],
  e3: ['z13E3', null, null, '…Neymar?', 'gringa'],
  p3: ['z13P3', null, null, '…Neymar sim.', 'bia'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    gate: { svg: airportSVG, texts: AIRPORT.texts, w: 1800, h: 2600, amb: 'murmur', blur: 1.6, chars: {
      bia: place('bia', 600, 1830, 3.2, D.priya),
      gringa: place('gringa', 1220, 1830, 3.2, D.june),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['e1', 'p1', 'e2', 'e3']),
    hi: { gringa: '#7FE3D5', bia: '#F8C637' },
    names: { gringa: 'Gringa', bia: 'Bia' },
    punch: { p1: 'Brazil.', e2: 'Samba!', p2: 'cinco graus.', e3: 'Neymar?', p3: 'sim.' },
    trans: { e1: 'De onde você é?', p1: 'Sou do Brasil.', e2: 'BRASIL?! Samba! Carnaval! Praia!', e3: '…Neymar?' }, transBig: true,
    title: 'Quando você fala que é<br>brasileiro no exterior 🌎',
    question: 'Marca o amigo de Curitiba<br>que vive passando frio 🥶',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('e1', 0.0, { at: 0.05, gain: 1.05 }); put('p1', 0.08, { gain: 1.1 });
      c.party = S.p1.end + 0.05; put('e2', 0.05, { gain: 1.15 });
      c.cold = S.e2.end + 0.08; at(c.cold + 0.25); put('p2', 0, { gain: 1.1 });
      put('e3', 0.4, { gain: 1.05 }); put('p3', 0.3, { gain: 1.1 });
      c.cta = S.p3.end + 0.45; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('gate.bia', 'hands', X.SWEET, [0.7, 0], 0.15);
      xk('gate.bia', S.p1.at - 0.05, X.SMUG, 0.1); pk('gate.bia', S.p1.at, 'chest', 0.2);
      xk('gate.bia', S.e2.at + 0.4, X.DEADPAN, 0.2); pk('gate.bia', S.e2.at + 0.5, 'hands', 0.3);
      xk('gate.bia', c.cold, X.TIRED, 0.15); pk('gate.bia', c.cold, 'clench', 0.25); mv('gate.bia', 'shake', c.cold, S.p2.end + 0.2, { amp: 1.6, f: 14 });
      xk('gate.bia', S.p3.at - 0.05, X.DEADPAN, 0.1); pk('gate.bia', S.p3.at, 'thumb', 0.25);
      init('gate.gringa', 'hands', X.SWEET, [-0.7, 0], -0.15);
      pk('gate.gringa', S.e1.at, 'wave', 0.2);
      xk('gate.gringa', S.e2.at - 0.05, X.BLISS, 0.06); pk('gate.gringa', S.e2.at, 'cheer', 0.15); mv('gate.gringa', 'bounce', S.e2.at, S.e2.end, { amp: 12, f: 3.2 });
      xk('gate.gringa', S.p2.at + 0.5, X.SHOCK, 0.1); pk('gate.gringa', S.p2.at + 0.5, 'shrink', 0.2);
      xk('gate.gringa', S.e3.at - 0.05, X.WORRY, 0.12); pk('gate.gringa', S.e3.at, 'pointMeek', 0.2);
      xk('gate.gringa', S.p3.end, X.BLISS, 0.15); pk('gate.gringa', S.p3.end, 'cheer', 0.2); mv('gate.gringa', 'hop', S.p3.end, S.p3.end + 0.5, { h: 20 });
    },
    shots({ c, S, FR }) {
      const B = (s) => FR('gate', 'bia', s, 540, 900), G = (s) => FR('gate', 'gringa', s, 540, 900);
      return [
        { scene: 'gate', t0: 0, t1: S.p1.at - 0.05, f: G(1.9), bump: 0.05, amp: 0.03 },
        { scene: 'gate', t0: S.p1.at - 0.05, t1: S.e2.at - 0.05, f: B(2.0), bump: S.p1.at, amp: 0.03 },
        { scene: 'gate', t0: S.e2.at - 0.05, t1: c.cold, f: G(2.4), bump: S.e2.at, amp: 0.08 },
        { scene: 'gate', t0: c.cold, t1: S.e3.at - 0.05, f: B(2.5), creep: 0.05 },
        { scene: 'gate', t0: S.e3.at - 0.05, t1: S.p3.at - 0.05, f: G(2.6), bump: S.e3.at, amp: 0.02 },
        { scene: 'gate', t0: S.p3.at - 0.05, t1: c.cta, f: B(2.7), bump: S.p3.at, amp: 0.03 },
        { scene: 'gate', t0: c.cta, t1: c.duration + 1, f: { s: 0.85, cx: 900, cy: 1300 }, creep: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.cold - 0.1, S.p2.end + 0.2], [S.e3.at - 0.1, S.p3.end + 0.1]], bpm: 126, gain: 0.22, stages: [[0, 3], [S.e2.at, 6], [c.cold, 2], [c.cta, 6]] });
      sfx('whoosh', 0.0, { gain: 0.25 }); sfx('whistle', S.e2.at, { gain: 0.35 }); sfx('pop', S.e2.at + 0.6, { gain: 0.3 }); sfx('pop', S.e2.at + 1.2, { gain: 0.3 });
      sfx('scratch', c.cold, { gain: 0.4 }); sfx('crickets', S.p2.end, { gain: 0.25 });
      sfx('ding', S.p3.end, { gain: 0.25 });
      sfx('sample', c.cta - 0.2, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.36 });
    },
    props({ front, c, S }) {
      const w = (S.e2.end - S.e2.at) / 3;
      return pops(front, [
        { html: '💃', x: 250, y: 600, size: 140, t0: S.e2.at + 0.2, t1: c.cold, wob: 8, rot: -10 },
        { html: '🎉', x: 540, y: 520, size: 140, t0: S.e2.at + 0.2 + w, t1: c.cold, wob: 8 },
        { html: '🏖️', x: 830, y: 600, size: 140, t0: S.e2.at + 0.2 + 2 * w, t1: c.cold, wob: 8, rot: 10 },
        { html: '❄️ 5°C', x: 540, y: 1060, size: 120, t0: c.cold + 0.3, t1: S.e3.at - 0.05, wob: 3, stroke: true },
        { html: '⚽', x: 800, y: 600, size: 140, t0: S.p3.end, t1: c.cta, wob: 6 },
      ]);
    },
    hideCap: () => false,
  });
}
