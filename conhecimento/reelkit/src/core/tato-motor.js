// O Tato do filme mexe com o MESMO motor do produto (tato-motion.js): as mesmas
// poses, os mesmos gestos, as mesmas molas e o mesmo mapeamento canal → parte do
// rig de tato-guide.js. Três diferenças, todas por determinismo:
//   1. o relógio é o do filme (o roteiro diz o humor, os gestos, piscadas e olhares
//      em segundos); nada é sorteado na hora — o "acaso" vem de uma semente;
//   2. o motor é simulado uma vez, a 240 Hz, do início ao fim (`bakeTato`), e cada
//      quadro só lê o estado guardado e avança o resto do passo: qualquer t, em
//      qualquer ordem, dá o mesmo desenho;
//   3. a boca segue visemas da fala (em vez do "chatter" senoidal do app).
import { clamp, rng } from './time.js';

// ------------------------------------------------------- copiado do produto
const REST = { lean: 0, lift: 0, arm: 0, left: 0, mouth: .62, wide: 0, wobble: 0, gaze: 0, gazeY: 0, brow: 0, browTilt: 0, browSkew: 0, squint: 0, blush: .42, energy: .35, tilt: 0, puff: 0, markAlpha: 0, spark: 0 };
export const CHANNELS = Object.keys(REST);
const SPRING = { lean: [125, 19], lift: [155, 20], arm: [95, 14], left: [95, 14], mouth: [430, 42], wide: [230, 28], wobble: [220, 27], gaze: [175, 25], gazeY: [175, 25], brow: [250, 29], browTilt: [250, 29], browSkew: [210, 27], squint: [380, 39], blush: [80, 19], energy: [70, 17], tilt: [135, 20], puff: [200, 25], markAlpha: [85, 19], spark: [70, 18] };
const pose = (p) => ({ ...REST, mark: 'none', ...p });
export const POSES = {
  idle: pose({ arm: 6, left: 6 }),
  greeting: pose({ lean: -4, lift: -2, arm: 108, left: 14, mouth: .95, wide: .45, brow: -3, energy: .85, blush: .52 }),
  speaking: pose({ lean: -2, lift: -1, arm: 20, left: 16, mouth: 1, wide: .3, brow: -2, energy: 1, blush: .46 }),
  listening: pose({ lean: 5, lift: 1, arm: -26, left: -20, mouth: .3, wide: .15, gaze: 3, brow: -3, squint: .12, energy: .22, tilt: 4, markAlpha: .85, mark: 'note' }),
  processing: pose({ wobble: .55, lean: -5, arm: -42, left: -14, mouth: .24, gaze: -3, gazeY: -2, brow: 2, browSkew: 4, squint: .25, energy: .16, tilt: -5, markAlpha: .85, mark: 'dots' }),
  celebrating: pose({ lift: -5, arm: 124, left: 118, mouth: 1, wide: .7, brow: -5, squint: .35, energy: 1.35, blush: .75, markAlpha: .85, mark: 'spark', spark: .9 }),
  proud: pose({ lean: -1, lift: -3, arm: 22, left: 20, mouth: .7, wide: .6, brow: -4, squint: .3, energy: .7, blush: .6, puff: .03, markAlpha: .85, mark: 'spark', spark: .45 }),
  encouraging: pose({ lean: -6, lift: -1, arm: 96, left: 28, mouth: .8, wide: .5, brow: -4, gazeY: 1, energy: .75, blush: .55 }),
  curious: pose({ wobble: .35, lean: -4, lift: -1, arm: 14, left: 22, mouth: .5, wide: .15, gaze: 2, gazeY: -2, brow: -6, squint: -.15, energy: .45, tilt: -6, markAlpha: .85, mark: 'question' }),
  surprised: pose({ lean: -3, lift: -4, arm: 52, left: 44, mouth: .95, wide: -.15, brow: -7, squint: -.25, energy: .6, puff: .04, markAlpha: .85, mark: 'exclaim' }),
  pointing: pose({ lean: -5, arm: 100, left: 6, mouth: .6, wide: .35, gaze: 4, brow: -3, energy: .6 }),
  waiting: pose({ wobble: .4, lean: 1, arm: -24, left: -20, mouth: .34, gaze: -2, brow: 1, squint: .2, energy: .12, tilt: 2 }),
  cheeky: pose({ lean: -3, lift: -1, arm: 34, left: -32, mouth: .42, wide: .6, brow: -3, browSkew: 6, squint: .44, blush: .62, energy: .55, tilt: -5 }),
  focused: pose({ lean: -4, lift: -1, arm: -28, left: -22, mouth: .22, wide: .05, brow: 1, browTilt: 5, squint: .28, gazeY: 1, energy: .2 }),
  laughing: pose({ lean: -3, lift: -2, arm: 30, left: 26, mouth: 1, wide: .75, brow: -4, squint: .7, energy: 1.1, blush: .7, spark: .25 }),
  shy: pose({ wobble: .5, lean: 6, lift: 1, arm: -52, left: -46, mouth: .3, wide: .25, gaze: -5, gazeY: 2, brow: -2, browTilt: -4, squint: .45, blush: .95, energy: .15, tilt: 8 }),
};
const bell = (u) => Math.sin(Math.PI * u);
const smoothF = (x) => x * x * (3 - 2 * x);
const bump = (u, c, w) => { const d = Math.abs(u - c) / w; return d >= 1 ? 0 : Math.cos(d * Math.PI / 2) ** 2; };
const anticip = (u, back = .26, at = .2) => u < at ? -Math.sin(Math.PI * u / at) * back : Math.sin(Math.PI * (u - at) / (1 - at));
const jump = (u) => u < .2 ? { lift: 0, squash: -Math.sin(Math.PI * u / .2) * .055 } : u < .86 ? { lift: -18 * Math.sin(Math.PI * (u - .2) / .66), squash: Math.sin(Math.PI * (u - .2) / .66) * .07 } : { lift: 0, squash: -Math.sin(Math.PI * (u - .86) / .14) * .045 };
export const GESTURES = {
  nod: { dur: .9, fn: (u) => { const e = bell(u), s = Math.sin(u * Math.PI * 4); return { gazeY: 3.4 * s * e, lift: 1.8 * s * e, brow: -1.5 * e }; } },
  shake: { dur: .8, fn: (u) => { const e = bell(u), s = Math.sin(u * Math.PI * 5); return { gaze: 5.5 * s * e, tilt: 3.5 * s * e, browSkew: -2 * e }; } },
  hop: { dur: .75, fn: (u) => jump(u) },
  pop: { dur: .42, fn: (u) => { const e = anticip(u, .3, .26), h = Math.max(0, e); return { puff: .08 * e, lift: -3 * e, brow: -2 * h }; } },
  wave: { dur: 1.5, fn: (u) => { const e = anticip(u, .22, .18), h = Math.max(0, e); return { arm: 104 * e + 18 * Math.sin(u * Math.PI * 6) * h, lean: -2 * h, wide: .3 * h, mouth: .2 * h, brow: -2 * h, blush: .12 * h }; } },
  wink: { dur: .6, fn: (u) => { const e = bell(u) ** 1.4; return { winkR: e, wide: .35 * e, tilt: 2 * e, blush: .2 * e }; } },
  blinkTwice: { dur: .7, fn: (u) => ({ blink: Math.max(bump(u, .12, .24), bump(u, .44, .24)) }) },
  tiltHead: { dur: 1.2, fn: (u) => { const e = bell(u); return { tilt: 8 * e, gaze: 2 * e, browSkew: 3 * e }; } },
  peek: { dur: 1.4, fn: (u) => { const e = bell(u); return { squint: -.22 * e, gaze: 3 * e, brow: -4 * e, lean: -2 * e }; } },
  think: { dur: 1.6, mark: 'dots', fn: (u) => { const e = bell(u); return { tilt: -6 * e, gaze: -3 * e, gazeY: -2 * e, arm: -46 * e, browSkew: 4 * e, markAlpha: e }; } },
  gasp: { dur: 1, mark: 'exclaim', fn: (u) => { const e = anticip(u, .18, .14), h = Math.max(0, e); return { lift: -5 * e, puff: .05 * e, mouth: .6 * h, wide: -.1 * h, brow: -7 * h, squint: -.3 * h, lean: -3 * h, markAlpha: h }; } },
  cheer: { dur: 1.7, mark: 'spark', fn: (u) => { const e = anticip(u, .24, .18), h = Math.max(0, e); return { arm: 112 * e, left: 106 * e, lift: -11 * Math.abs(Math.sin(u * Math.PI * 3)) * h, mouth: .4 * h, wide: .55 * h, brow: -4 * h, squint: .3 * h, blush: .3 * h, markAlpha: h, spark: .9 * h }; } },
  shrug: { dur: 1.3, fn: (u) => { const e = bell(u); return { arm: 30 * e, left: 30 * e, lift: -2 * e, browSkew: 4 * e, squint: .2 * e, wide: .15 * e }; } },
  sparkle: { dur: 1.4, mark: 'spark', fn: (u) => { const e = bell(u); return { markAlpha: e, brow: -2 * e, wide: .2 * e, spark: .8 * e }; } },
  wiggle: { dur: 1.1, fn: (u) => { const e = bell(u), s = Math.sin(u * Math.PI * 8); return { lean: 3.5 * s * e, tilt: -2 * s * e, arm: 14 * e, left: 12 * e, wide: .25 * e, blush: .15 * e }; } },
  bow: { dur: 1.6, fn: (u) => { const e = anticip(u, .3, .2), h = Math.max(0, e); return { lean: -13 * e, lift: 3 * h, tilt: -4 * e, arm: -34 * h, left: -28 * h, squint: .35 * h, gazeY: 2 * e }; } },
  point: { dur: 1.3, fn: (u) => { const e = anticip(u, .3, .2), h = Math.max(0, e); return { arm: 96 * e, lean: -4 * h, gaze: 4 * e, brow: -3 * h, wide: .2 * h }; } },
  // ---- gestos novos do filme (mesma gramática: começam e terminam em zero) ----
  // Olha, entende e assente devagar: "percebi".
  notice: { dur: .9, fn: (u) => { const e = anticip(u, .2, .18), h = Math.max(0, e); return { brow: -6 * h, squint: -.2 * h, lift: -2 * e, puff: .025 * h }; } },
  // Cuidado de relojoeiro: inclina, aperta os olhos, a boca vira linha concentrada.
  careful: { dur: 2.2, fn: (u) => { const hold = bump(u, .5, .62); return { lean: 6 * hold, tilt: -7 * hold, squint: .42 * hold, wobble: .75 * hold, mouth: -.2 * hold, brow: 2 * hold, browTilt: 4 * hold, arm: -40 * hold, left: -54 * hold, gazeY: 3 * hold }; } },
  // Satisfeito: pequeno estufar de peito e um brilho, sem comemoração grande.
  satisfied: { dur: 1.2, mark: 'spark', fn: (u) => { const e = anticip(u, .2, .2), h = Math.max(0, e); return { puff: .04 * e, lift: -3 * e, wide: .45 * h, squint: .35 * h, markAlpha: .8 * h, spark: .4 * h, brow: -3 * h }; } },
};
const EXTRA = { squash: 0, blink: 0, winkL: 0, winkR: 0 };
const MARKS = ['spark', 'note', 'dots', 'heart', 'drop', 'zzz', 'question', 'exclaim'];

/**
 * Roteiro do Tato. Tudo em segundos do filme.
 *  moods:    [[t, nomeDaPose, {sobrescritas de canal}?], …]
 *  gestures: [[t, nome, escala?], …]
 *  blinks:   [t, …]   (piscada natural de .34 s, como no app)
 *  looks:    [[t, gazeX, gazeY], …] (alvo do olhar; os olhos chegam antes da cabeça)
 *  speech:   [{ visemes: [[t, abertura, largura], …] }]  (boca da fala)
 *  marks:    false desliga os balõezinhos de emoção das poses (o filme decide quando)
 */
export function bakeTato(script, duration, hz = 240) {
  const dt = 1 / hz, n = Math.ceil(duration * hz) + 2;
  const moods = (script.moods || [[0, 'idle']]).slice().sort((a, b) => a[0] - b[0]);
  const gestures = (script.gestures || []).map(([t, name, k = 1]) => ({ t, def: GESTURES[name], k })).filter((g) => g.def);
  const blinks = (script.blinks || []).slice().sort((a, b) => a - b);
  const looks = (script.looks || []).slice().sort((a, b) => a[0] - b[0]);
  const vis = (script.speech || []).flatMap((s) => s.visemes || []).sort((a, b) => a[0] - b[0]);
  const seed = script.seed ?? 7;
  const allowMarks = script.marks !== false;
  const moodAt = (t) => { let m = moods[0]; for (const x of moods) { if (x[0] <= t) m = x; else break; } return m; };
  const lookAt = (t) => { let l = [0, 0]; for (const x of looks) { if (x[0] <= t) l = [x[1], x[2]]; else break; } return l; };
  const speechAt = (t) => {
    if (!vis.length || t < vis[0][0] - .12 || t > vis[vis.length - 1][0] + .18) return null;
    let i = 0; while (i + 1 < vis.length && vis[i + 1][0] <= t) i++;
    const a = vis[i], b = vis[i + 1] || a, k = b === a ? 0 : clamp((t - a[0]) / Math.max(.03, b[0] - a[0]));
    const s = k * k * (3 - 2 * k);
    return { open: a[1] + (b[1] - a[1]) * s, wide: a[2] + (b[2] - a[2]) * s };
  };
  const target = (t) => { const [, name, over] = moodAt(t); const p = { ...(POSES[name] || POSES.idle), ...(over || {}) }; if (!allowMarks && !(over && 'markAlpha' in over)) p.markAlpha = 0; return p; };
  const blinkAt = (t) => { for (const b of blinks) { if (t >= b && t < b + .34) return Math.sin((t - b) / .34 * Math.PI) ** 2; if (b > t) break; } return 0; };
  const addAt = (t) => {
    const add = { ...EXTRA }; for (const key of CHANNELS) add[key] = 0;
    let mark = null;
    for (const g of gestures) { const u = (t - g.t) / g.def.dur; if (u < 0 || u >= 1) continue; const d = g.def.fn(u); for (const key in d) add[key] = (add[key] || 0) + d[key] * g.k; if (g.def.mark) mark = g.def.mark; }
    return { add, mark };
  };
  // estado do motor (o que no app vive em `rig`)
  const S = { pose: { ...target(0) }, vel: Object.fromEntries(CHANNELS.map((k) => [k, 0])), eyeX: 0, eyeY: 0, headX: 0, headY: 0, sprout: 0, sproutV: 0, lastAngle: 0, lastLift: 0, stretch: 0, armLag: 0, armLagL: 0, talk: 0, markMix: Object.fromEntries(MARKS.map((m) => [m, 0])) };
  const keys = [...CHANNELS.flatMap((k) => [`p.${k}`, `v.${k}`]), 'eyeX', 'eyeY', 'headX', 'headY', 'sprout', 'sproutV', 'lastAngle', 'lastLift', 'stretch', 'armLag', 'armLagL', 'talk', ...MARKS.map((m) => `m.${m}`)];
  const get = (st, key) => key.startsWith('p.') ? st.pose[key.slice(2)] : key.startsWith('v.') ? st.vel[key.slice(2)] : key.startsWith('m.') ? st.markMix[key.slice(2)] : st[key];
  const set = (st, key, v) => { if (key.startsWith('p.')) st.pose[key.slice(2)] = v; else if (key.startsWith('v.')) st.vel[key.slice(2)] = v; else if (key.startsWith('m.')) st.markMix[key.slice(2)] = v; else st[key] = v; };
  const R = rng(seed);
  // micro-sacadas com semente: posição e intervalo fixos para sempre
  const sacc = []; for (let t = .8 + R() * 1.2; t < duration + 3; t += 1.4 + R() * 2.4) sacc.push([t, (R() * 2 - 1) * 1.7, (R() * 2 - 1) * .9]);
  const saccAt = (t) => { let s = [0, 0]; for (const x of sacc) { if (x[0] <= t) s = [x[1], x[2]]; else break; } return s; };

  function step(st, t, h) {
    const tg = target(t);
    for (const key of CHANNELS) { const [k, d] = SPRING[key]; st.vel[key] += (-k * (st.pose[key] - tg[key]) - d * st.vel[key]) * h; st.pose[key] += st.vel[key] * h; }
    const { add } = addAt(t), p = st.pose;
    const [lx, ly] = lookAt(t), [sx, sy] = saccAt(t);
    const aimX = lx + p.gaze + add.gaze + sx, aimY = ly + p.gazeY + add.gazeY + sy;
    st.eyeX += (aimX - st.eyeX) * (1 - Math.exp(-h * 19)); st.eyeY += (aimY - st.eyeY) * (1 - Math.exp(-h * 19));
    st.headX += (st.eyeX - st.headX) * (1 - Math.exp(-h * 5.5)); st.headY += (st.eyeY - st.headY) * (1 - Math.exp(-h * 5.5));
    const energy = clamp(p.energy + add.energy, 0, 2);
    const sway = Math.sin(t * 1.3 + seed) * energy;
    const lift = clamp(p.lift + add.lift, -34, 22);
    const rise = clamp(-(lift - st.lastLift) / h * .0009, -.05, .05);
    st.stretch += (rise - st.stretch) * (1 - Math.exp(-h * 16));
    const angle = clamp(p.lean + add.lean + sway, -26, 26);
    st.sproutV -= (angle - st.lastAngle) * 15 + (lift - st.lastLift) * 1.8;
    st.sproutV += (-95 * st.sprout - 13 * st.sproutV) * h; st.sprout = clamp(st.sprout + st.sproutV * h, -26, 26);
    st.lastAngle = angle; st.lastLift = lift;
    const gestureSwing = Math.sin(t * 3.05 + seed * 1.7) * energy * 4;
    const armR = clamp(p.arm + add.arm + gestureSwing, -155, 148), armL = clamp(p.left + add.left - gestureSwing * .45, -155, 148);
    st.armLag += (armR - st.armLag) * (1 - Math.exp(-h * 9)); st.armLagL += (armL - st.armLagL) * (1 - Math.exp(-h * 9));
    st.talk += ((speechAt(t) ? 1 : 0) - st.talk) * (1 - Math.exp(-h * 7));
    const markName = addAt(t).mark || tg.mark || 'none';
    for (const m of MARKS) st.markMix[m] += ((m === markName ? 1 : 0) - st.markMix[m]) * (1 - Math.exp(-h * 8));
  }
  // assa: simula do zero ao fim, guarda o estado a cada passo
  const data = new Float64Array(n * keys.length);
  const st = S;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < keys.length; j++) data[i * keys.length + j] = get(st, keys[j]);
    step(st, i * dt, dt);
  }
  const restore = (i) => { const o = { pose: {}, vel: {}, markMix: {} }; for (let j = 0; j < keys.length; j++) set(o, keys[j], data[i * keys.length + j]); return o; };

  /** Estado exato em t: o passo guardado anterior + o pedaço que falta. */
  function stateAt(t) {
    const i = clamp(Math.floor(t * hz), 0, n - 1), o = restore(i), rem = t - i * dt;
    if (rem > 1e-9) step(o, i * dt, rem);
    return o;
  }

  /** Atributos de cada parte do rig em t (mesmas fórmulas do paint do app). */
  function pose_(t) {
    const st = stateAt(t), p = st.pose, { add, mark } = addAt(t), tg = target(t);
    const energy = clamp(p.energy + add.energy, 0, 2);
    const bp = t * 1.75 + seed, breath = (Math.sin(bp) - .3 * Math.sin(2 * bp)) * .92;
    const beat = Math.sin(t * 3.6 + seed), sway = Math.sin(t * 1.3 + seed) * energy;
    const gestureSwing = Math.sin(t * 3.05 + seed * 1.7) * energy * 4;
    const sp = speechAt(t);
    let mouth = clamp(p.mouth + add.mouth, .06, 1.45), wide = p.wide + add.wide;
    if (sp) { mouth = clamp(sp.open, .06, 1.45); wide = (p.wide * .5) + sp.wide; }
    const opened = clamp((mouth - .5) / .45, 0, 1);
    const wobble = clamp(p.wobble + add.wobble - st.talk - opened, 0, 1);
    const swapped = smoothF(clamp((wobble - .3) / .25, 0, 1));
    const natural = blinkAt(t);
    const lid = clamp(p.squint + add.squint + natural + add.blink, -.35, 1), lidR = clamp(lid - natural * .14, -.35, 1);
    const eyeL = clamp(1 - lid - add.winkL, .05, 1.35), eyeR = clamp(1 - lidR - add.winkR, .05, 1.35);
    const lift = clamp(p.lift + add.lift, -34, 22), puff = clamp(p.puff + add.puff, -.12, .2);
    const squash = clamp(add.squash + st.stretch, -.16, .16);
    const angle = clamp(p.lean + add.lean + sway, -26, 26), air = clamp(-Math.min(0, lift) / 16, 0, 1);
    const sx = 1 + puff - squash - breath * .004, sy = 1 + puff + squash + breath * .007;
    const r = (v) => Math.round(v * 1000) / 1000;
    const out = {}, op = {};
    out.body = `translate(0 ${r(lift + breath * .9)}) rotate(${r(angle)} 100 190) translate(100 190) scale(${r(sx)} ${r(sy)}) translate(-100 -190)`;
    const breeze = Math.sin(t * 1.7 + seed * 2) * (1.1 + energy * 1.4);
    out.sprout = `rotate(${r(st.sprout + breeze)} 101 27)`;
    const armR = clamp(p.arm + add.arm + gestureSwing, -155, 148), armL = clamp(p.left + add.left - gestureSwing * .45, -155, 148);
    out['arm-right'] = `rotate(${r(-armR)} 144 128)`; out['arm-left'] = `rotate(${r(armL)} 56 128)`;
    out['hand-right'] = `rotate(${r(clamp((st.armLag - armR) * .6, -34, 34))} 167 156)`;
    out['hand-left'] = `rotate(${r(clamp((armL - st.armLagL) * .6, -34, 34))} 33 156)`;
    out['foot-left'] = `rotate(${r(-angle * .55 - beat * energy)} 82 183)`; out['foot-right'] = `rotate(${r(-angle * .55 + beat * energy)} 121 183)`;
    const tilt = clamp(p.tilt + add.tilt, -22, 22);
    out.face = `translate(${r(st.headX * .5)} ${r(st.headY * .5)}) rotate(${r(tilt - angle * .18)} 100 110)`;
    const ex = r(st.eyeX * .68 - st.headX * .5), ey = r(st.eyeY * .68 - st.headY * .5);
    out['eye-left'] = `translate(${ex} ${ey}) translate(75 101) scale(1 ${r(eyeL)}) translate(-75 -101)`;
    out['eye-right'] = `translate(${ex} ${ey}) translate(125 98) scale(1 ${r(eyeR)}) translate(-125 -98)`;
    out['glint-left'] = out['glint-right'] = `translate(${r(-st.eyeX * .16)} ${r(-st.eyeY * .12)})`;
    const brow = p.brow + add.brow + breath * .25, tiltB = p.browTilt + add.browTilt, skew = p.browSkew + add.browSkew;
    out.brows = `translate(0 ${r(brow)})`;
    out['brow-left'] = `translate(0 ${r(-skew * .55)}) rotate(${r(tiltB)} 73.5 82.5)`; out['brow-right'] = `translate(0 ${r(skew * .55)}) rotate(${r(-tiltB)} 125 79.5)`;
    const slit = r(Math.max(.02, mouth * (1 - swapped))), lip = r(115 + swapped * 5);
    out.mouth = `translate(100 ${lip}) scale(${r(1 + wide * .18 + st.talk * .05)} ${slit}) translate(-100 ${r(-lip)})`; op.mouth = r(1 - swapped);
    out['mouth-line'] = `translate(100 121) scale(${r(1 + wide * .12)} ${r(.35 + swapped * .65)}) translate(-100 -121)`; op['mouth-line'] = r(swapped);
    const blush = clamp(p.blush + add.blush, .1, 1); op.cheeks = r(blush); out.cheeks = `translate(100 114) scale(${r(.88 + blush * .24)}) translate(-100 -114)`;
    out.shadow = `translate(100 207) scale(${r(1 + lift * .012 - breath * .012 - air * .16)} 1) translate(-100 -207)`; op.shadow = r(.27 - air * .12);
    const sparkle = clamp(p.spark + add.spark, 0, 1.2), glow = clamp(sparkle * .7 + Math.max(0, energy - 1.05) * .5, 0, .78);
    op.aura = r(glow * (.8 + .2 * Math.sin(t * 3.1 + seed))); out.aura = `translate(100 118) scale(${r(.9 + glow * .12)}) translate(-100 -118)`;
    for (let i = 0; i < 3; i++) { const ph = t * 2.5 - i * 2.1, pl = clamp(sparkle * (.5 + .5 * Math.sin(ph)), 0, 1); op['spark-' + i] = r(pl); out['spark-' + i] = `translate(0 ${r(-7 * pl)}) rotate(${r(ph * 24)}) scale(${r(.45 + pl * .85)})`; }
    const markAlpha = clamp(p.markAlpha + add.markAlpha, 0, 1);
    out.mark = `translate(163 ${r(46 + Math.sin(t * 2 + seed) * 2.6)}) rotate(${r(Math.sin(t * 1.6 + seed) * 5)}) scale(${r(.86 + markAlpha * .34)})`; op.mark = r(markAlpha);
    const marks = {}; for (const m of MARKS) marks[m] = r(st.markMix[m]);
    return { transform: out, opacity: op, marks, dots: [0, 1, 2].map((i) => r(.3 + .7 * (.5 + .5 * Math.sin(t * 4.4 - i * 1.15)))), mood: moodAt(t)[1], mark: mark || tg.mark,
      num: { lift: lift + breath * .9, angle, sx, sy, armR, armL } };
  }
  return { duration, pose: pose_ };
}

/** Partes do rig de um `tatoFigure` já no DOM (data-rig-part / data-mark). */
export function rigParts(svg) {
  const parts = Object.fromEntries([...svg.querySelectorAll('[data-rig-part]')].map((n) => [n.dataset.rigPart, n]));
  const marks = Object.fromEntries([...svg.querySelectorAll('[data-mark]')].map((n) => [n.dataset.mark, n]));
  const dots = [...svg.querySelectorAll('[data-mark-dot]')];
  return { parts, marks, dots };
}

/** Escreve um quadro do Tato no rig. */
export function paintTato(rig, frame) {
  for (const [part, value] of Object.entries(frame.transform)) rig.parts[part]?.setAttribute('transform', value);
  for (const [part, value] of Object.entries(frame.opacity)) rig.parts[part]?.setAttribute('opacity', value);
  for (const [m, value] of Object.entries(frame.marks)) rig.marks[m]?.setAttribute('opacity', value);
  rig.dots.forEach((d, i) => d.setAttribute('opacity', frame.dots[i]));
}
