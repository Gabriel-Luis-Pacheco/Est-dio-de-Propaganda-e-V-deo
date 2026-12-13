// Z16 · "Domingo. 7h02. De novo." Prédio em corte: cada vizinho entra com um barulho que vira uma camada da batida
// (furadeira = bumbo, chinelo da vó = caixa, panela de pressão = chimbal, liquidificador = baixo, a moça estudando
// inglês = vocal, pandeiro, vassoura no teto + caminhão do gás = drop). O Caio grita "É DOMINGO!!!", tudo apaga,
// só o vizinho que dormiu o tempo todo acorda. A câmera volta ao primeiro quadro: o vídeo emenda em loop.
import { reel, place, el, css, clamp, E, STROKE } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { withProps } from './predio-outfits.js';
import { predioSVG, PW, PH, COL, ROW, FLOOR, CX, CY, blanketSVG, drillSVG, chineloSVG, pandeiroSVG, broomSVG, roachSVG, steamSVG, truckSVG, burstSVG } from './predio-scene.js';

const BPM = 116, B = 60 / BPM, BAR = 4 * B, T0 = 1.1;
const SEG = { c1: ['z16Gf', null, null, 'TEM GENTE QUE TRABALHA AMANHÃ, PORRA!!!', 'caio'], m1: ['z16M1', null, null, 'Ô! Tem gente que trabalha amanhã, hein!', 'marcos'] };
for (let i = 0; i < 6; i++) SEG[`y${i}`] = ['z16Y1', null, null, 'The book is on the table!', 'yasmin'];
const M = { A4: 69, C5: 72, D5: 74, E5: 76, G4: 67, G5: 79 };
// Für Elise (domínio público), como o caminhão do gás toca: [16ª, nota, duração em 16ªs]
const GAS = [[0, 'A4', 2], [4, 'C5'], [6, 'A4', 2], [10, 'E5'], [12, 'D5'], [14, 'C5', 2], [16, 'A4', 2], [20, 'C5'], [22, 'A4'], [24, 'G4', 2], [28, 'A4', 4],
  [32, 'A4', 2], [36, 'C5'], [38, 'A4', 2], [42, 'E5'], [44, 'G5'], [46, 'E5', 2], [48, 'D5', 2], [52, 'C5', 2], [56, 'A4', 6]];

export async function create(ctx) {
  const D = DESIGNS, k = 1.12;
  const chars = {
    nina: place('nina', CX(0) - 30, FLOOR(0), k, withProps('nia')),
    yasmin: place('yasmin', COL(1) + 200, FLOOR(0), k, D.mina),
    marcos: place('marcos', COL(2) + 300, FLOOR(0) + 10, k, D.malik),
    juliana: place('juliana', CX(0) - 40, FLOOR(1), k, D.june),
    caio: place('caio', COL(1) + 270, FLOOR(1) + 10, k, D.cam),
    beto: place('beto', COL(2) + 330, FLOOR(1), k, withProps('dante')),
    guto: place('guto', COL(0) + 205, FLOOR(2), k, D.gus),
    vo: place('vo', COL(1) + 360, FLOOR(2), k, withProps('evelyn')),
    kenji: place('kenji', COL(2) + 220, FLOOR(2), k, D.sora),
    vera: place('vera', COL(0) + 240, FLOOR(3), k, withProps('vera')),
    thiago: place('thiago', COL(2) + 250, FLOOR(3), k, D.jax),
  };
  const scenes = { predio: { svg: predioSVG, w: PW, h: PH, amb: 'city', blur: 1.2, chars } };
  const START = { s: 1.32, cx: COL(1) + 420, cy: CY(1) + 40 };

  return reel(ctx, {
    scenes, seg: SEG, tempo: 1, slam: false,
    nocap: new Set(Object.keys(SEG)),
    hi: { caio: '#F8C637', yasmin: '#7FE3D5' },
    names: { caio: 'Caio', yasmin: 'Yasmin' },
    poses: {
      voUp: { armL: [14, -10, 'rest'], armR: [150, 172, 'fist', 'chin'] }, voHit: { armL: [14, -10, 'rest'], armR: [62, 38, 'fist', 'chin'] },
      drillR: { armR: [16, -30, 'rest'], armL: [80, 90, 'fist', 'drill'] },
      pandUp: { armL: [20, -40, 'rest'], armR: [132, 165, 'fist', 'pand'] }, pandDn: { armL: [20, -40, 'rest'], armR: [104, 128, 'fist', 'pand'] },
      broomUp: { armL: [150, 178, 'fist'], armR: [140, 172, 'fist', 'broom'] }, broomDn: { armL: [120, 150, 'fist'], armR: [112, 140, 'fist', 'broom'] },
      blend: { armL: [52, 66, 'open'], armR: [14, -24, 'rest'] },
    },
    title: '<span style="font-size:64px">2h47. De novo.</span>',
    question: '',
    capY: () => 1235, titleY: 300, questionY: 300,
    timeline({ put, c }) {
      c.L = Array.from({ length: 7 }, (_, i) => T0 + i * BAR);
      c.drop = c.L[6]; c.yell = c.drop + 3 * BAR;
      const H = (c.H = { drill: [], kick: [], slap: [], hiss: [], bass: [], jingle: [], knock: [], gas: [], chop: [], sub: [] });
      for (let bar = 0; ; bar++) {
        const t = T0 + bar * BAR; if (t >= c.yell - 0.01) break;
        const e = (q) => t + q * B / 2, x = (q) => t + q * B / 4;
        H.drill.push([e(0), 0.24], [e(3), 0.13], [e(4), 0.24]); if (bar % 2) H.drill.push([e(7), 0.1]);
        if (t >= c.L[1] - 0.01) { H.slap.push(e(2), e(6)); H.kick.push(e(0), e(4)); }
        if (t >= c.L[2] - 0.01) for (let q = 0; q < 8; q++) H.hiss.push([e(q), q % 2 ? 0.3 : 0.14, q === 7 ? 0.28 : 0.1]);
        if (t >= c.L[3] - 0.01) { const f = bar % 2 ? 49 : 55; H.bass.push([e(0), f], [e(3), f], [e(6), bar % 2 ? 58 : 65]); }
        if (t >= c.L[4] - 0.01) H.chop.push(t);
        if (t >= c.L[5] - 0.01) for (let q = 0; q < 16; q++) if (q % 2 || q % 4 === 0) H.jingle.push([x(q), q % 4 === 2 ? 0.32 : 0.2]);
        if (t >= c.drop - 0.01) { H.knock.push(e(2), e(6)); H.kick.push(e(3), e(7)); H.sub.push(e(0), e(4)); }
      }
      for (const [q, n, len = 1] of GAS) H.gas.push([c.drop + q * B / 4, n, len * B / 4]);
      H.chop.forEach((t, i) => put(`y${i}`, 0, { at: t, gain: 0.95 }));
      const yl = put('c1', 0, { at: c.yell - 0.05, gain: 1.5 });
      c.lightsOut = yl.end + 0.12; c.wake = c.lightsOut + 0.5;
      c.m1 = c.wake + 0.32; const ml = put('m1', 0, { at: c.m1, gain: 1.05 });
      c.react = ml.end + 0.1; c.back = c.react + 0.75; c.titleEnd = 2.9;
      const tk0 = T0 - 2 * B; let n = Math.ceil((c.back + 1.3 - tk0) / B); c.end = tk0 + n * B;
      c.ticks = [tk0, tk0 + B]; for (let t = c.end + tk0 - B; t > c.lightsOut + 0.6; t -= B) c.ticks.push(t); c.cta = c.end + 5;
      return c.end;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      const H = c.H, Y = c.yell;
      // Caio: dorme → acorda na 1ª furadeira → aguenta camada por camada → grita → volta a dormir (quadro final = inicial)
      init('predio.caio', 'rest', X.ASLEEP, [0, 0], 0.05); mv('predio.caio', 'sleep', 0, T0);
      xk('predio.caio', T0 + 0.02, X.SHOCK, 0.04); mv('predio.caio', 'hop', T0, T0 + 0.4, { h: 34 }); lk('predio.caio', T0 + 0.3, [0.9, 0]);
      xk('predio.caio', T0 + 0.9, X.TIRED, 0.2);
      xk('predio.caio', c.L[1] + 0.05, X.WORRY, 0.12); lk('predio.caio', c.L[1] + 0.05, [0.3, 0.9]);
      xk('predio.caio', c.L[2] + 0.05, X.DEADPAN, 0.12); lk('predio.caio', c.L[2] + 0.05, [0.9, 0.7]);
      pk('predio.caio', c.L[3] + 0.05, 'facepalm', 0.25); xk('predio.caio', c.L[3] + 0.05, X.TIRED, 0.12);
      pk('predio.caio', c.L[4] + 0.05, 'rest', 0.25); lk('predio.caio', c.L[4] + 0.05, [0, -0.9]); xk('predio.caio', c.L[4] + 0.05, X.BLANK, 0.1);
      pk('predio.caio', c.L[5] + 0.05, 'pray', 0.25); xk('predio.caio', c.L[5] + 0.05, X.WORRY, 0.12); lk('predio.caio', c.L[5] + 0.05, [0, -0.5]);
      pk('predio.caio', c.drop + 0.05, 'clench', 0.2); xk('predio.caio', c.drop + 0.05, X.FURIOUS, 0.1); lk('predio.caio', c.drop, [0, 0]);
      mv('predio.caio', 'shake', c.drop, Y - 0.4, { amp: 1.6, f: 7 });
      xk('predio.caio', Y - 0.45, X.FURIOUS, 0.1);
      pk('predio.caio', Y - 0.08, 'cheer', 0.08); xk('predio.caio', Y - 0.1, { eyes: { open: 1.15, pupil: 0.5 }, brows: { y: -0.6, rot: 22 }, mouth: { t: 'open', open: 1, w: 1.2 } }, 0.05); mv('predio.caio', 'shake', Y, Y + 1.2, { amp: 6, f: 12 }); mv('predio.caio', 'hop', Y - 0.08, Y + 0.3, { h: 40 });
      xk('predio.caio', S.c1.end + 0.05, X.SMUG, 0.2); pk('predio.caio', S.c1.end + 0.05, 'rest', 0.3);
      xk('predio.caio', c.react, X.BLANK, 0.06); lk('predio.caio', c.react, [0.6, -0.9]); mv('predio.caio', 'flinch', c.react, c.react + 0.3);
      xk('predio.caio', c.react + 0.45, X.DEADPAN, 0.15); pk('predio.caio', c.react + 0.45, 'shrink', 0.25);
      pk('predio.caio', c.back + 0.2, 'rest', 0.4); lk('predio.caio', c.back + 0.2, [0, 0]);
      xk('predio.caio', c.back + 0.35, X.ASLEEP, 0.3); mv('predio.caio', 'sleep', c.back + 0.35, 1e6);
      // Marcos (403) dorme o vídeo inteiro; só acorda com o grito
      init('predio.marcos', 'rest', X.ASLEEP, [0, 0], -0.05); mv('predio.marcos', 'sleep', 0, c.wake);
      xk('predio.marcos', c.wake, X.TIRED, 0.1); mv('predio.marcos', 'hop', c.wake, c.wake + 0.35, { h: 24 }); lk('predio.marcos', c.wake + 0.1, [-0.8, 0.7]);
      xk('predio.marcos', c.m1, X.FURIOUS, 0.12); pk('predio.marcos', c.m1, 'pointL', 0.2); tk('predio.marcos', c.m1, -0.3, 0.3);
      pk('predio.marcos', c.react + 0.4, 'rest', 0.3); xk('predio.marcos', c.react + 0.4, X.ASLEEP, 0.3); mv('predio.marcos', 'sleep', c.react + 0.5, 1e6);
      // Beto (303) fura a parede do Caio
      init('predio.beto', 'drillR', X.DEADPAN, [-0.8, 0], -0.35);
      for (const [t, len] of H.drill) mv('predio.beto', 'shake', t, t + len, { amp: 3.5, f: 22 });
      xk('predio.beto', c.L[2], X.SMUG, 0.2);
      // Vó (202) caça a barata no chinelo, na caixa
      init('predio.vo', 'voUp', X.WORRY, [-0.7, 0.8], -0.25); xk('predio.vo', c.L[1] - 0.2, X.FURIOUS, 0.1);
      for (const t of H.slap) { pk('predio.vo', t - 0.18, 'voUp', 0.12); pk('predio.vo', t - 0.02, 'voHit', 0.05); mv('predio.vo', 'hop', t - 0.02, t + 0.16, { h: 10 }); }
      pk('predio.vo', Y - 0.3, 'voUp', 0.2);
      // Kenji (203) e a panela de pressão
      init('predio.kenji', 'hands', X.SWEET, [0.8, 0.3], 0.3); xk('predio.kenji', c.L[2] + 0.4, X.BLISS, 0.2);
      mv('predio.kenji', 'sway', c.L[2], Y, { amp: 4, f: BPM / 120 });
      // Guto (201) no liquidificador
      init('predio.guto', 'blend', X.DEADPAN, [0.8, 0.2], 0.3);
      for (const [t] of H.bass) mv('predio.guto', 'shake', t, t + 0.3, { amp: 3, f: 16 });
      xk('predio.guto', c.L[4], X.SMUG, 0.2);
      // Yasmin (402) estudando inglês em voz alta
      init('predio.yasmin', 'explain', X.SWEET, [0.5, 0.2], 0.2); mv('predio.yasmin', 'nod', c.L[4], Y, { amp: 3, f: BPM / 60 });
      for (const t of H.chop) { pk('predio.yasmin', t, 'explain', 0.2); pk('predio.yasmin', t + B * 2, 'point', 0.2); }
      // Nina (401) no pandeiro, Juliana (301) dançando
      init('predio.nina', 'pandUp', X.BLISS, [0, 0], 0.1); mv('predio.nina', 'bounce', c.L[5], Y, { amp: 8, f: BPM / 60 });
      for (let t = c.L[5]; t < Y - 0.1; t += B / 2) pk('predio.nina', t, Math.round((t - c.L[5]) / (B / 2)) % 2 ? 'pandDn' : 'pandUp', 0.08);
      init('predio.juliana', 'rest', X.TIRED, [0.4, 0], 0.1);
      for (let t = c.L[5]; t < Y - 0.1; t += B) pk('predio.juliana', t, Math.round((t - c.L[5]) / B) % 2 ? 'cheer' : 'armsOut', 0.12);
      xk('predio.juliana', c.L[5], X.BLISS, 0.15); mv('predio.juliana', 'bounce', c.L[5], Y, { amp: 12, f: BPM / 60 });
      // Vera (101) bate a vassoura no teto (e vira parte da música); Thiago (103) filma tudo
      init('predio.vera', 'broomDn', X.DEADPAN, [0, -0.8], 0.15); xk('predio.vera', c.drop - 0.3, X.FURIOUS, 0.1);
      for (const t of H.knock) { pk('predio.vera', t - 0.14, 'broomUp', 0.1); mv('predio.vera', 'hop', t - 0.12, t + 0.12, { h: 16 }); pk('predio.vera', t + 0.06, 'broomDn', 0.16); }
      init('predio.thiago', 'phone', X.SMUG, [0, 0], 0.1); mv('predio.thiago', 'nod', c.drop, Y, { amp: 4, f: BPM / 60 });
      const roam = (id, t0, every, dx, dur) => { const path = []; for (let t = t0, s = 1; t + 2 * every <= Y - 0.15; t += 2 * every) { mv(`predio.${id}`, 'walk', t, t + dur, { x0: 0, x1: dx, dir: Math.sign(dx), f: 2.6, lean: 2 }); mv(`predio.${id}`, 'walk', t + every, t + every + dur, { x0: 0, x1: -dx, dir: -Math.sign(dx), f: 2.6, lean: 2 }); path.push([t, t + dur, 0, dx], [t + every, t + every + dur, dx, 0]); } return path; };
      c.paths = { vo: roam('vo', c.L[1] + B * 0.1, BAR, -170, B * 1.2), kenji: roam('kenji', c.L[2] + BAR, BAR, 150, B * 1.1), yasmin: roam('yasmin', c.L[4] + BAR, BAR, -110, B * 1.2), nina: roam('nina', c.L[5] + B, 2 * B, 90, B * 0.8), juliana: roam('juliana', c.L[5], 2 * B, 150, B * 0.9), thiago: roam('thiago', c.drop + B, BAR, 130, B * 1.3), guto: roam('guto', c.L[4], BAR, 70, B * 0.6) };
      c.on = { beto: c.L[0], vo: c.L[1], kenji: c.L[2], guto: c.L[3], yasmin: c.L[4], nina: c.L[5], juliana: c.L[5], vera: c.drop, thiago: c.drop };
      for (const [id, t0] of Object.entries(c.on)) { mv(`predio.${id}`, 'nod', t0, Y, { amp: 3, f: BPM / 60 }); mv(`predio.${id}`, 'bounce', t0 + BAR, Y, { amp: 5, f: BPM / 60 }); }
      mv('predio.caio', 'nod', c.drop, Y - 0.5, { amp: 2, f: BPM / 60 });
      // o grito congela todo mundo (olham pro 302)
      for (const [id, look] of [['beto', [-0.9, 0]], ['vo', [0, -0.9]], ['kenji', [-0.9, -0.7]], ['guto', [0.9, -0.9]], ['yasmin', [0, 0.9]], ['nina', [0.9, 0.9]], ['juliana', [0.9, 0]], ['vera', [0.8, -0.9]], ['thiago', [-0.7, -0.9]]]) {
        xk(`predio.${id}`, Y + 0.05, X.SHOCK, 0.05); lk(`predio.${id}`, Y + 0.1, look); mv(`predio.${id}`, 'flinch', Y, Y + 0.35);
        pk(`predio.${id}`, Y + 0.05, 'shrink', 0.15);
      }
    },
    shots({ c, S }) {
      const L = c.L, Y = c.yell;
      const K = [
        [-0.01, START], [T0, { s: 1.22, cx: COL(1) + 460, cy: CY(1) + 50 }],
        [L[1], { s: 0.98, cx: COL(1) + 540, cy: CY(1) + 160 }], [L[2], { s: 0.82, cx: COL(1) + 540, cy: ROW(2) + 40 }],
        [L[3], { s: 0.7, cx: COL(1) + 380, cy: ROW(2) + 40 }], [L[4], { s: 0.61, cx: COL(1) + 300, cy: ROW(1) + 300 }],
        [L[5], { s: 0.54, cx: PW / 2, cy: ROW(1) + 200 }], [c.drop, { s: 0.47, cx: PW / 2, cy: PH / 2 - 60 }],
      ];
      const out = [];
      for (let i = 0; i < K.length - 1; i++) out.push({ scene: 'predio', t0: K[i][0], t1: K[i + 1][0], f: K[i][1], f2: K[i + 1][1], lin: i > 0, noSplit: true });
      const d = c.drop;
      out.push({ scene: 'predio', t0: d, t1: d + BAR, f: { s: 0.45, cx: PW / 2, cy: PH / 2 }, f2: { s: 0.48, cx: PW / 2, cy: PH / 2 - 40 }, lin: true, bump: d, amp: 0.06, noSplit: true });
      out.push({ scene: 'predio', t0: d + BAR, t1: d + 2 * BAR, f: { s: 0.78, cx: PW / 2, cy: ROW(3) + 300 }, f2: { s: 0.84, cx: PW / 2 - 140, cy: ROW(3) + 260 }, lin: true, bump: d + BAR, amp: 0.05, noSplit: true });
      out.push({ scene: 'predio', t0: d + 2 * BAR, t1: Y - 0.06, f: { s: 0.5, cx: PW / 2, cy: ROW(1) + 400 }, f2: { s: 0.95, cx: COL(1) + 300, cy: CY(1) }, bump: d + 2 * BAR, amp: 0.04, noSplit: true });
      out.push({ scene: 'predio', t0: Y - 0.06, t1: c.lightsOut, f: { s: 2.25, cx: COL(1) + 270, cy: FLOOR(1) - 260 }, f2: { s: 2.45, cx: COL(1) + 270, cy: FLOOR(1) - 260 }, lin: true, shake: Y, bump: Y, amp: 0.1, noSplit: true });
      out.push({ scene: 'predio', t0: c.lightsOut, t1: c.wake - 0.05, f: { s: 0.5, cx: PW / 2, cy: ROW(1) + 330 }, f2: { s: 0.52, cx: PW / 2, cy: ROW(1) + 300 }, lin: true, noSplit: true });
      out.push({ scene: 'predio', t0: c.wake - 0.05, t1: c.react, f: { s: 1.5, cx: COL(2) + 300, cy: CY(0) + 40 }, f2: { s: 1.62, cx: COL(2) + 300, cy: CY(0) + 40 }, lin: true, bump: c.m1, amp: 0.03, noSplit: true });
      out.push({ scene: 'predio', t0: c.react, t1: c.back, f: { s: 1.8, cx: COL(1) + 270, cy: FLOOR(1) - 240 }, bump: c.react, amp: 0.05, noSplit: true });
      out.push({ scene: 'predio', t0: c.back, t1: c.end, f: { s: 0.62, cx: COL(1) + 400, cy: ROW(1) + 330 }, f2: START, noSplit: true });
      out.push({ scene: 'predio', t0: c.end, t1: c.end + 1, f: START, noSplit: true });
      return out;
    },
    audio({ sfx, c }) {
      const H = c.H, P = (n) => 440 * 2 ** ((M[n] - 69) / 12);
      c.ticks.forEach((t, i) => sfx(Math.round((t - (T0 - 2 * B)) / B) % 2 ? 'tock' : 'tick', t, { gain: 0.38, pan: 0.35 }));
      for (const t of Object.values(c.on)) if (t > 0 && t < 1e8) sfx('tap', t, { gain: 0.3 });
      for (const [t, len] of H.drill) sfx('drill', t, { len, gain: 0.42, pan: 0.15 });
      for (const t of H.kick) sfx('kick', t, { gain: 0.55 });
      for (const t of H.slap) { sfx('slap', t, { gain: 0.6 }); sfx('thud', t, { gain: 0.12 }); }
      for (const [t, g, len] of H.hiss) sfx('hiss', t, { len, gain: g, pan: 0.25 });
      for (const [t, f] of H.bass) sfx('blender', t, { f, len: 0.36, gain: 0.42, pan: -0.2 });
      for (const [t, g] of H.jingle) sfx('jingle', t, { gain: g, pan: -0.25 });
      for (const t of H.sub) sfx('blender', t, { f: 41, len: 0.42, gain: 0.5 });
      for (const t of H.knock) { sfx('tap', t, { gain: 0.5 }); sfx('thud', t, { gain: 0.3 }); }
      for (const [t, n, len] of H.gas) { const u = clamp((t - c.drop) / (c.yell - c.drop)); sfx('gasnote', t, { f: P(n), len: Math.max(0.12, len * 0.92), gain: 0.5, pan: 0.6 - 1.2 * u }); }
      sfx('impact', c.drop, { gain: 0.35 }); sfx('whoosh', c.drop - 0.2, { gain: 0.25 });
      sfx('impact', c.yell, { gain: 0.5 }); sfx('pop', c.lightsOut, { gain: 0.25 }); sfx('crickets', c.lightsOut + 0.1, { gain: 0.18 });
      sfx('tap', c.wake, { gain: 0.45 }); sfx('crickets', c.react + 0.2, { gain: 0.16 }); sfx('tap', c.back + 0.05, { gain: 0.3 });
    },
    props({ sceneL, front, c }) {
      const W = sceneL.predio.front, Y = c.yell, H = c.H;
      const add = (html, x, y, z = 1) => el(W, 'div', '', html, { position: 'absolute', left: `${x}px`, top: `${y}px`, transformOrigin: '50% 50%', zIndex: z });
      // cobertores (os dois que dormem) e objetos de cena na frente do corpo
      add(blanketSVG(470, 200, '#2F7F78'), COL(1) + 40, FLOOR(1) - 170);
      const mb = add(blanketSVG(470, 200, '#8C7BC4'), COL(2) + 90, FLOOR(0) - 170);
      const drill = add(drillSVG, COL(2) + 24, FLOOR(1) - 250);
      const chin = add(chineloSVG, COL(1) + 175, FLOOR(2) - 250);
      const roach = add(roachSVG, COL(1) + 330, FLOOR(2) - 52, 2);
      const pand = add(pandeiroSVG, CX(0) + 60, FLOOR(0) - 330);
      const broom = add(broomSVG, COL(0) + 360, ROW(3) + 4);
      for (const n of [drill, chin, pand, broom]) css(n, { display: 'none' });
      // ---- luz e vida em cada quarto ----
      const off = (path, t) => { let x = 0; for (const [a, b, f0, f1] of path || []) { if (t >= b) x = f1; else if (t >= a) { const u = (t - a) / (b - a); x = f0 + (f1 - f0) * (u * u * (3 - 2 * u)); } } return x; };
      const box = (x, y, w, h, st = {}, html = '') => el(W, 'div', '', html, { position: 'absolute', left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, zIndex: 2, pointerEvents: 'none', ...st });
      // 301: festa — globo espelhado, feixes coloridos, varal de luz e manchas de luz no chão
      const PARTY = ['#FF5FA2', '#5FE3FF', '#FFE45F', '#9B7BFF', '#7CFF8A'];
      const party = (cx, ry, big) => {
        const g = { beams: [], bulbs: [], spots: [] };
        g.ball = box(cx - 40, ry + 40, 80, 80, { borderRadius: '50%', background: 'repeating-conic-gradient(#E9EEF5 0 10deg,#9AA6B8 10deg 20deg)', boxShadow: '0 0 40px #FFFFFF', opacity: '0', zIndex: 3 });
        g.cord = box(cx - 2, ry, 4, 42, { background: '#2A2340', opacity: '0' });
        for (let i = 0; i < (big ? 4 : 2); i++) g.beams.push(box(cx - 150, ry + 80, 300, 560, { background: `linear-gradient(to bottom, ${PARTY[i]}AA, ${PARTY[i]}00)`, clipPath: 'polygon(46% 0,54% 0,100% 100%,0 100%)', transformOrigin: '50% 0', mixBlendMode: 'screen', opacity: '0' }));
        for (let i = 0; i < 9; i++) g.bulbs.push(box(cx - 290 + i * 70, ry + 22 + Math.sin(i * 0.9) * 10, 22, 30, { borderRadius: '50% 50% 45% 45%', opacity: '0', zIndex: 3 }));
        g.wire = box(cx - 300, ry + 14, 600, 30, { borderBottom: '4px solid #2A2340', borderRadius: '0 0 50% 50%', opacity: '0', zIndex: 3 });
        for (let i = 0; i < (big ? 3 : 0); i++) g.spots.push(box(cx - 80, ry + 560, 160, 50, { borderRadius: '50%', background: PARTY[i + 1], filter: 'blur(6px)', mixBlendMode: 'screen', opacity: '0' }));
        g.wash = box(cx - 300, ry, 600, 640, { mixBlendMode: 'soft-light', opacity: '0' });
        return g;
      };
      const p301 = party(CX(0), ROW(1), true), p401 = party(CX(0), ROW(0), false);
      // 201: liquidificador batendo (copo colorido que treme)
      const jar = box(COL(0) + 293, ROW(2) + 300, 72, 120, { background: 'linear-gradient(to top,#F27AA0,#F8C637 60%,#FFFFFF00)', borderRadius: '8px 8px 4px 4px', opacity: '0' });
      // 303: poeira saindo da parede a cada furada
      const dust = Array.from({ length: 6 }, (_, i) => box(COL(2) + 70 + (i % 3) * 30, ROW(1) + 280 + Math.floor(i / 3) * 40, 26, 26, { borderRadius: '50%', background: '#E9E2D3', opacity: '0' }));
      // 101: reboco caindo do teto a cada vassourada
      const crumbs = Array.from({ length: 7 }, (_, i) => box(COL(0) + 300 + i * 22, ROW(3) + 30, 12, 12, { borderRadius: '3px', background: '#D9C9B0', opacity: '0', zIndex: 3 }));
      // 103: ring light do Thiago gravando
      const ring = box(COL(2) + 10, ROW(3) + 230, 120, 120, { borderRadius: '50%', border: '16px solid #FFF6D8', boxShadow: '0 0 50px #FFF6D8, inset 0 0 30px #FFF6D8', opacity: '0' });
      const ringPole = box(COL(2) + 66, ROW(3) + 350, 8, 290, { background: '#2A2340', opacity: '0' });
      const rec = box(COL(2) + 420, ROW(3) + 120, 120, 50, { borderRadius: '12px', background: '#E7505A', color: '#FFF', font: '700 34px/50px var(--ui)', textAlign: 'center', opacity: '0', zIndex: 3 }, '● REC');

      const steam = add(steamSVG, COL(2) + 410, ROW(2) + 170);
      const truck = add(truckSVG, PW + 200, 3600, 2);
      // TV da vó pisca; gato no telhado (rabo balançando, olhos que piscam e acompanham)
      const tv = el(W, 'div', '', '', { position: 'absolute', left: `${COL(1) + 432}px`, top: `${ROW(2) + 392}px`, width: '136px', height: '104px', borderRadius: '4px', zIndex: 2, background: '#9FD2F0' });
      const cat = add(`<svg width="220" height="200" viewBox="0 0 220 200"><path d="M40 200 q-10 -90 50 -110 l-6 -40 l26 24 h26 l26 -24 l-6 40 q50 20 40 110z" fill="#0B0920"/></svg>`, 1580, 262, 1);
      const catTail = add(`<svg width="140" height="120" viewBox="0 0 140 120"><path d="M10 110 q60 0 70 -50 q6 -40 40 -46" stroke="#0B0920" stroke-width="16" fill="none" stroke-linecap="round"/></svg>`, 1760, 346, 1);
      const catEyes = add(`<div style="position:relative;width:80px;height:20px"><div style="position:absolute;left:0;width:18px;height:18px;border-radius:50%;background:#F8E27A;box-shadow:0 0 10px #F8E27A"></div><div style="position:absolute;left:40px;width:18px;height:18px;border-radius:50%;background:#F8E27A;box-shadow:0 0 10px #F8E27A"></div></div>`, 1652, 340, 2);
      const truckTag = el(truck, 'div', '', 'TUNTS!', { position: 'absolute', left: '360px', top: '-90px', transform: 'translate(-50%,0)', ...STROKE, font: '700 92px/1 var(--display)', whiteSpace: 'nowrap', color: '#E9B8FF' });
      // luz apagada dos apês que ainda não entraram (e de todos depois do grito)
      const dimOn = { '401': c.L[5], '402': c.L[4], '403': 1e9, '301': c.L[5], '302': -1, '303': c.L[0], '201': c.L[3], '202': c.L[1], '203': c.L[2], '101': c.drop, '102': 1e9, '103': c.drop };
      const dims = [];
      for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) {
        const id = `${4 - r}0${col + 1}`;
        dims.push({ id, on: dimOn[id], n: el(W, 'div', '', '', { position: 'absolute', left: `${COL(col)}px`, top: `${ROW(r)}px`, width: '600px', height: '640px', background: '#0B0A26', zIndex: 3 }), f: el(W, 'div', '', '', { position: 'absolute', left: `${COL(col)}px`, top: `${ROW(r)}px`, width: '600px', height: '640px', background: '#FFF6D8', zIndex: 3, opacity: '0' }) });
      }
      const eyes = Object.entries(chars).filter(([id]) => id !== 'caio').map(([id, p], i) => ({ id, ph: i * 0.37, n: el(W, 'div', '', `<div style="position:absolute;left:${-26 * p.k}px;top:0;width:${14 * p.k}px;height:${20 * p.k}px;border-radius:50%;background:#FFFDF7;box-shadow:0 0 14px #FFF3C4"></div><div style="position:absolute;left:${12 * p.k}px;top:0;width:${14 * p.k}px;height:${20 * p.k}px;border-radius:50%;background:#FFFDF7;box-shadow:0 0 14px #FFF3C4"></div>`, { position: 'absolute', left: `${p.x}px`, top: `${p.eye - 10}px`, zIndex: 4, opacity: '0' }) }));
      // onomatopeias presas ao apê, pulsando a cada batida do instrumento
      const lab = (html, x, y, t0, t1, hits, size = 120, rot = -6, color = '#FFFDF7') => ({ t0, t1, hits, rot, n: add(`<div style="font:700 ${size}px/1 var(--display);color:${color};-webkit-text-stroke:16px #14241C;paint-order:stroke fill;white-space:nowrap;transform:translate(-50%,-50%)">${html}</div>`, x, y, 4) });
      const L = c.L, hitT = (a) => a.map((v) => (Array.isArray(v) ? v[0] : v));
      const labs = [
        lab('z', COL(1) + 360, ROW(1) + 170, 0, T0, [], 80, -8, '#BFE3F4'),
        lab('BRRRT', COL(2) + 230, ROW(1) + 130, T0, L[1] + 0.3, hitT(H.drill), 130, -8),
        lab('PÁ!', COL(1) + 330, ROW(2) + 140, L[1], L[2] + 0.3, hitT(H.slap), 140, 6, '#FFE27A'),
        lab('TSSS', COL(2) + 300, ROW(2) + 110, L[2], L[3] + 0.3, hitT(H.hiss).filter((_, i) => i % 2), 130, -5),
        lab('VRUUM', COL(0) + 390, ROW(2) + 120, L[3], L[4] + 0.3, hitT(H.bass), 120, 5, '#7FE3D5'),
        lab('TCHI', COL(0) + 300, ROW(0) + 150, L[5], c.drop + 0.3, hitT(H.jingle).filter((_, i) => i % 3 === 0), 120, 6),
        lab('TUM!', COL(0) + 300, ROW(3) + 150, c.drop, c.drop + 2.0, H.knock, 130, -6, '#FFE27A'),
        lab('z', COL(2) + 360, ROW(0) + 180, 0, c.wake, [], 80, -8, '#BFE3F4'),
        lab('?!', COL(2) + 330, ROW(0) + 170, c.wake, c.m1, [], 150, 8, '#FFE27A'),
        lab('z', COL(2) + 360, ROW(0) + 180, c.react + 0.6, c.end + 1, [], 80, -8, '#BFE3F4'),
        lab('z', COL(1) + 360, ROW(1) + 170, c.back + 0.6, c.end + 1, [], 80, -8, '#BFE3F4'),
      ];
      // o grito, na tela inteira
      const yell = el(front, 'div', '', `<div style="position:absolute;left:0;top:0">${burstSVG(1000, 460)}</div><div style="position:absolute;left:500px;top:230px;transform:translate(-50%,-50%) rotate(-4deg);text-align:center;font:700 92px/1.02 var(--display);color:#FFFDF7;-webkit-text-stroke:16px #14241C;paint-order:stroke fill;white-space:nowrap">TEM GENTE QUE<br>TRABALHA AMANHÃ!!!</div>`, { position: 'absolute', left: '40px', top: '170px', width: '1000px', height: '460px', opacity: '0', transformOrigin: '50% 50%' });
      const last = (arr, t) => { let v = -9; for (const h of arr) { if (h <= t) v = h; else break; } return v; };
      return (t) => {
        const DK = 0.9;
        const beat = (t - T0) / B, live = t < c.lightsOut;
        for (const [g, t0] of [[p301, c.L[5]], [p401, c.L[5]]]) {
          const on = live && t >= t0 - 0.05, o = on ? '1' : '0';
          css(g.ball, { opacity: o, transform: `rotate(${(t * 160) % 360}deg)` }); css(g.cord, { opacity: o }); css(g.wire, { opacity: o });
          g.beams.forEach((n, i) => css(n, { opacity: on ? (0.45 + 0.25 * Math.sin(t * 5 + i)).toFixed(3) : '0', transform: `rotate(${(Math.sin(t * 1.9 + i * 1.7) * 38).toFixed(1)}deg)` }));
          g.bulbs.forEach((n, i) => { const col = PARTY[(i + Math.floor(beat)) % 5]; css(n, { opacity: on ? '1' : '0', background: col, boxShadow: `0 0 18px ${col}` }); });
          g.spots.forEach((n, i) => css(n, { opacity: on ? '0.55' : '0', transform: `translateX(${(Math.sin(t * 2.3 + i * 2.1) * 200).toFixed(1)}px)` }));
          css(g.wash, { opacity: on ? (0.35 + 0.25 * Math.exp(-((beat % 1) * 4))).toFixed(3) : '0', background: PARTY[Math.floor(beat / 2) % 5] });
        }
        const bh = Math.exp(-Math.max(0, t - last(H.bass.map((b) => b[0]), t)) * 7);
        css(jar, { opacity: live && t >= c.L[3] ? '0.85' : '0', transform: `translate(${(Math.sin(t * 80) * 4 * bh).toFixed(1)}px,0) rotate(${(Math.sin(t * 60) * 3 * bh).toFixed(1)}deg)`, filter: `hue-rotate(${(t * 90) % 360}deg)` });
        const dl = last(hitT(H.drill), t), du = clamp((t - dl) / 0.5);
        dust.forEach((n, i) => css(n, { opacity: live && t >= c.L[0] && du < 1 ? (0.9 * (1 - du)).toFixed(3) : '0', transform: `translate(${(-40 - i * 14) * du}px, ${(-30 + i * 12) * du}px) scale(${0.6 + du * 1.2})` }));
        const kl = last(H.knock, t), ku = clamp((t - kl) / 0.6);
        crumbs.forEach((n, i) => css(n, { opacity: live && t >= c.drop && ku < 1 ? '1' : '0', transform: `translate(${(i - 3) * 8 * ku}px, ${(380 * ku * ku + i * 10).toFixed(1)}px) rotate(${ku * 300 * (i % 2 ? 1 : -1)}deg)` }));
        // a barata foge sempre um passo à frente do chinelo
        { const pv = c.paths.vo || []; let dir = -1; for (const [a, , f0, f1] of pv) if (t >= a) dir = Math.sign(f1 - f0) || dir; const sl = Math.exp(-Math.max(0, t - last(H.slap, t)) * 10);
          css(roach, { transform: `translateX(${(off(pv, t + 0.25) + dir * 150).toFixed(1)}px) translateY(${(-24 * sl).toFixed(1)}px) scaleX(${-dir})` }); }
        const ro = live && t >= c.drop - 0.05 ? '1' : '0';
        css(ring, { opacity: ro }); css(ringPole, { opacity: ro }); css(rec, { opacity: live && t >= c.drop && Math.floor(t * 2) % 2 ? '1' : '0' });
        const tvc = ['#9FD2F0', '#B7E3C8', '#8FB7E0', '#F2C6D8', '#A8C9F0'][Math.floor(t * 3.1) % 5];
        css(tv, { background: tvc, opacity: (0.55 + 0.25 * Math.abs(Math.sin(t * 7.3))).toFixed(3) });
        css(catTail, { transformOrigin: '8% 92%', transform: `rotate(${(Math.sin(t * 2.2) * 9 + (t > c.drop && t < Y ? Math.sin(t * Math.PI * 2 * BPM / 60) * 8 : 0)).toFixed(1)}deg)` });
        css(cat, { transformOrigin: '50% 100%', transform: `translateY(${(t > c.drop && t < Y ? -Math.abs(Math.sin(t * Math.PI * BPM / 60)) * 10 : 0).toFixed(1)}px)` });
        css(catEyes, { opacity: ((t * 0.7) % 3.1) < 0.14 ? '0' : '1', transform: `translateX(${(t > Y - 0.1 && t < c.back ? -10 : 0)}px)` });
        const su = clamp((t - c.wake) / 0.25) * (1 - clamp((t - c.react - 0.4) / 0.4));
        css(mb, { transform: `translateY(${(120 * E.spring(su)).toFixed(1)}px)` });
        for (const d of dims) {
          let o = t < d.on ? DK : 0;
          const fl = t >= d.on && t < d.on + 0.25 ? 1 - (t - d.on) / 0.25 : 0;
          css(d.f, { opacity: (0.45 * fl).toFixed(3) });
          if (d.id === '102') o = DK;
          if (d.id === '403') { const lit = t >= c.wake + 0.25 && t < c.react + 0.45; o = lit ? 0 : DK; css(d.f, { opacity: (t >= c.wake + 0.25 && t < c.wake + 0.5 ? 0.45 * (1 - (t - c.wake - 0.25) / 0.25) : 0).toFixed(3) }); }
          if (d.id === '302') o = 0;
          else if (t >= c.lightsOut && d.id !== '403') o = Math.max(o, DK * clamp((t - c.lightsOut) / 0.06));
          css(d.n, { opacity: o.toFixed(3) });
        }
        for (const e of eyes) {
          const awake = e.id === 'marcos' ? t >= c.wake && t < c.wake + 0.25 : t >= c.lightsOut + 0.2 && t < c.back + 0.5;
          const blink = ((t * 0.9 + e.ph) % 2.3) < 0.12;
          css(e.n, { opacity: awake && !blink ? '1' : '0' });
        }
        for (const l of labs) {
          const on = t >= l.t0 && t < l.t1, u = clamp((t - l.t0) / 0.22), hp = Math.exp(-Math.max(0, t - last(l.hits, t)) * 12);
          const out = clamp((l.t1 - t) / 0.15);
          css(l.n, { opacity: on ? (Math.min(1, out * 1.5)).toFixed(3) : '0', transform: `scale(${(on ? (0.5 + 0.5 * E.spring(u)) * (1 + 0.16 * hp) * (0.6 + 0.4 * out) : 1).toFixed(3)}) rotate(${l.rot}deg)` });
        }
        const dh = Math.exp(-Math.max(0, t - last(hitT(H.drill), t)) * 18), ch = Math.exp(-Math.max(0, t - last(H.slap, t)) * 14);
        const sh = Math.exp(-Math.max(0, t - last(hitT(H.hiss).filter((_, i) => i % 2), t)) * 8);
        css(steam, { opacity: t >= c.L[2] && t < c.lightsOut ? (0.4 + 0.6 * sh).toFixed(3) : '0', transform: `translateY(${(-30 * sh).toFixed(1)}px) scale(${(0.8 + 0.3 * sh).toFixed(3)})` });
        const tu = clamp((t - (c.drop - 0.7)) / (Y - c.drop + 0.4));
        css(truck, { transformOrigin: '50% 100%', left: `${(PW + 120 - tu * (PW + 1000)).toFixed(1)}px`, opacity: t > c.drop - 0.8 && t < Y + 0.3 ? '1' : '0', transform: `translateY(${(Math.abs(Math.sin(t * 9)) * -6).toFixed(1)}px) scale(1.45)` });
        css(truckTag, { transform: `translate(-50%,0) scale(${(1 + 0.12 * Math.exp(-Math.max(0, t - last(H.gas.map((g) => g[0]), t)) * 10)).toFixed(3)})` });
        const yu = clamp((t - (Y - 0.06)) / 0.2), yon = t >= Y - 0.06 && t < c.lightsOut + 0.25;
        css(yell, { opacity: yon ? '1' : '0', transform: `scale(${(yon ? 0.4 + 0.6 * E.spring(yu) : 1).toFixed(3)}) rotate(${(Math.sin(t * 40) * 2 * (yon ? 1 : 0)).toFixed(1)}deg)` });
      };
    },
    hideCap: () => true,
  });
}
