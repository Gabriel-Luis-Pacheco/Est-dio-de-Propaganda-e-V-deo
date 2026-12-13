// Z4 · Pai com o GPS em inglês: "fit?" → "VIRA, ROBERTO!" → "Recalculating" → "Recalcula você, porra!"
// Gancho 0–3 s: buzina + tela do GPS em close com a seta + "In five hundred feet".
import { reel, place, bitmap, el, css, fade, clamp, E } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { carStreetSVG, carFrontSVG } from './reels-scenes.js';

const SEG = {
  g1: ['z4G1', null, null, 'In five hundred feet, turn left.', 'gps'],
  b1: ['z4B1', null, null, 'Fit? Quanto é um fit, Vera?!', 'pai'],
  v1: ['z4V1', null, null, 'VIRA, ROBERTO!', 'mae'],
  g2: ['z4G2', null, null, 'Recalculating.', 'gps'],
  b2: ['z4B2', null, null, 'Recalcula você, porra!', 'pai'],
  g3: ['z4G3', null, null, 'Make a U-turn. If possible.', 'gps'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    car: { svg: carStreetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      pai: place('pai', 480, 1880, 2.0, D.gus),
      mae: place('mae', 1000, 1880, 2.1, D.vera),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['g1', 'g2', 'g3']),
    hi: { gps: '#7FE3D5', pai: '#F8C637', mae: '#FF9BD8' },
    names: { gps: 'GPS', pai: 'Pai', mae: 'Mãe' },
    punch: { g1: 'five hundred feet,', b1: 'fit,', v1: 'VIRA,', g2: 'Recalculating.', b2: 'porra!', g3: 'U-turn.' },
    trans: { g1: 'Em 500 pés, vire à esquerda.', g2: 'Recalculando.', g3: 'Faça o retorno. Se possível.' }, transBig: true,
    title: 'Meu pai dirigindo com<br>o GPS em inglês 🚗💀',
    question: 'Marca quem dirige<br>exatamente assim 🚗',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('g1', 0.0, { at: 0.35, gain: 1.0 }); put('b1', 0.06, { gain: 1.15 }); put('v1', 0.0, { gain: 1.2 });
      c.skid = S.v1.end + 0.02; at(c.skid + 0.6); put('g2', 0, { gain: 1.0 }); put('b2', 0.08, { gain: 1.2 });
      put('g3', 0.1, { gain: 1.0 });
      c.cta = S.g3.end + 0.35; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('car.pai', 'wheel', X.DEADPAN, [0.2, 0], 0.1);
      xk('car.pai', S.b1.at - 0.05, X.WORRY, 0.1); tk('car.pai', S.b1.at, 0.35, 0.2); mv('car.pai', 'sweat', S.b1.at, S.g3.end);
      xk('car.pai', S.v1.at, X.SHOCK, 0.06); mv('car.pai', 'shake', c.skid, c.skid + 0.8, { amp: 3, f: 8 });
      xk('car.pai', S.b2.at, X.FURIOUS, 0.08); pk('car.pai', S.b2.at, 'point', 0.15); mv('car.pai', 'shake', S.b2.at, S.b2.end, { amp: 1.8, f: 6 });
      xk('car.pai', S.g3.end - 0.3, X.BLANK, 0.2); pk('car.pai', S.g3.end, 'wheel', 0.3);
      init('car.mae', 'hands', X.DEADPAN, [-0.5, 0], -0.1);
      xk('car.mae', S.v1.at - 0.05, X.FURIOUS, 0.06); pk('car.mae', S.v1.at, 'pointL', 0.12); mv('car.mae', 'hop', S.v1.at, S.v1.at + 0.4, { h: 16 });
      mv('car.mae', 'shake', c.skid, c.skid + 0.8, { amp: 3, f: 8 }); xk('car.mae', c.skid + 0.2, X.SHOCK, 0.1);
      xk('car.mae', S.b2.end, X.TIRED, 0.15); pk('car.mae', S.b2.end, 'facepalm', 0.25);
    },
    shots({ c, S, FR }) {
      const P = (s) => FR('car', 'pai', s, 540, 900), M = (s) => FR('car', 'mae', s, 540, 900);
      return [
        { scene: 'car', t0: 0, t1: S.b1.at - 0.05, f: P(1.4), f2: P(1.55) },
        { scene: 'car', t0: S.b1.at - 0.05, t1: S.v1.at - 0.03, f: P(2.0), bump: S.b1.at, amp: 0.04 },
        { scene: 'car', t0: S.v1.at - 0.03, t1: c.skid, f: M(2.1), bump: S.v1.at, amp: 0.07 },
        { scene: 'car', t0: c.skid, t1: S.g2.at - 0.05, f: { s: 0.75, cx: 720, cy: 1450 }, shake: c.skid },
        { scene: 'car', t0: S.g2.at - 0.05, t1: S.b2.at - 0.03, f: P(1.6) },
        { scene: 'car', t0: S.b2.at - 0.03, t1: S.g3.at - 0.05, f: P(2.3), bump: S.b2.at, amp: 0.06 },
        { scene: 'car', t0: S.g3.at - 0.05, t1: c.duration + 1, f: { s: 0.95, cx: 740, cy: 1400 }, creep: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.skid, S.g2.end + 0.1], [S.g3.at - 0.1, S.g3.end + 0.1]], bpm: 116, gain: 0.2, stages: [[0, 4], [S.b2.at, 5], [c.cta, 6]] });
      sfx('horn', 0.0, { gain: 0.5, len: 0.45 }); sfx('ding', 0.3, { gain: 0.3 });
      sfx('horn', S.v1.at + 0.1, { gain: 0.35, len: 0.3 }); sfx('skid', c.skid, { gain: 0.55 }); sfx('thud', c.skid + 0.75, { gain: 0.3 });
      sfx('ding', S.g2.at - 0.1, { gain: 0.25 }); sfx('ding', S.g3.at - 0.1, { gain: 0.25 });
      sfx('sample', S.g3.end, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.38 });
    },
    props({ sceneL, front, c, S }) {
      const car = el(sceneL.car.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1270px', width: '1440px', height: '1100px' });
      bitmap(carFrontSVG(), 1440, 1100, 0.8).then((u) => { car.src = u; });
      const gps = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:60px;background:#1B1F2A"></div>
        <div style="position:absolute;inset:22px;border-radius:44px;overflow:hidden;background:#DCE8D8">
          <div style="position:absolute;left:0;right:0;top:0;height:220px;background:#1E6B4F;color:#fff;display:flex;align-items:center;gap:30px;padding:0 40px">
            <div class="arr" style="font:700 150px/1 var(--ui)">↰</div><div><div class="dist" style="font:700 78px/1 var(--ui)">500 ft</div><div class="sub" style="font:600 40px/1.2 var(--ui);opacity:.85">turn left</div></div></div>
          <div style="position:absolute;left:60px;right:60px;top:300px;bottom:60px;background:linear-gradient(90deg,transparent 46%,#fff 46% 54%,transparent 54%),linear-gradient(0deg,transparent 46%,#fff 46% 54%,transparent 54%);opacity:.9"></div>
          <div style="position:absolute;left:50%;top:62%;width:70px;height:70px;margin:-35px;border-radius:50%;background:#2E7CF6;border:10px solid #fff"></div></div>`, { position: 'absolute', left: '540px', top: '870px', width: '720px', height: '720px', transform: 'translate(-50%,-50%)' });
      const dist = gps.querySelector('.dist'), sub = gps.querySelector('.sub'), arr = gps.querySelector('.arr');
      fade(gps, 0);
      return (t) => {
        const on = t < S.b1.at - 0.05 || (t >= S.g2.at - 0.05 && t < S.b2.at - 0.03) || t >= S.g3.at - 0.05 && t < S.g3.end + 0.1;
        fade(gps, on ? 1 : 0);
        const k = clamp((t - 0.0) / 0.25); css(gps, { transform: `translate(-50%,-50%) scale(${(0.9 + 0.1 * E.spring(k)).toFixed(3)})` });
        if (t < S.g2.at - 0.1) { dist.style.fontSize = ''; dist.textContent = '500 ft'; sub.textContent = 'turn left'; arr.textContent = '↰'; }
        else if (t < S.g3.at - 0.1) { dist.textContent = 'Recalculating'; dist.style.fontSize = '54px'; sub.textContent = ''; arr.textContent = '⟳'; }
        else { dist.style.fontSize = ''; dist.textContent = 'U-turn'; sub.textContent = 'if possible'; arr.textContent = '↶'; }
      };
    },
    hideCap: () => false,
  });
}
