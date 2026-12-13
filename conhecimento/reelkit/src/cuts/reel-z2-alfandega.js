// Z2 · A vó na alfândega com a mala "sem comida". Gancho 0–3 s: alarme do raio-x + tela do raio-x com um FRANGO.
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { airportSVG, AIRPORT } from './airport-room.js';
import { officer } from './reels-outfits.js';

const SEG = {
  k1: ['z2K1', null, null, "Ma'am, any food in your bag?", 'agente'],
  h1: ['z2H1', null, null, 'Nô fudi. Nô.', 'vo'],
  k2: ['z2K2', null, null, "Ma'am… that's a whole chicken.", 'agente'],
  h2: ['z2H2', null, null, 'É pro meu neto!|Ele tá magrinho lá no Canadá!', 'vo'],
  k3: ['z2K3', null, null, '…Okay. Go.', 'agente'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    gate: { svg: airportSVG, texts: AIRPORT.texts, w: 1800, h: 2600, amb: 'murmur', blur: 1.6, chars: {
      vo: place('vo', 560, 1830, 3.0, D.evelyn),
      agente: place('agente', 1240, 1830, 3.2, officer()),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['k1', 'k2', 'k3']),
    hi: { agente: '#7FE3D5', vo: '#FF9BD8' },
    names: { agente: 'Agente', vo: 'Vó' },
    punch: { h1: 'Nô.', k2: 'whole chicken.', h2: 'magrinho', k3: 'Go.' },
    trans: { k1: 'Senhora, tem comida na mala?', k2: 'Senhora… isso é um frango inteiro.', k3: '…Tá bom. Pode ir.' }, transBig: true,
    title: 'A vó na imigração com<br>a mala "sem comida" 🍗',
    question: 'Marca a vó que leva<br>farofa até pra Disney 👵✈️',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      c.xray = 0; put('k1', 0.0, { at: 0.22, gain: 1.05 }); put('h1', 0.1, { gain: 1.1 });
      c.items = [S.h1.end + 0.04, S.h1.end + 0.26, S.h1.end + 0.46, S.h1.end + 0.64];
      at(c.items[3] + 0.12); put('k2', 0, { gain: 1.05 }); put('h2', 0.1, { gain: 1.1 });
      c.bite = S.h2.end + 0.15; at(c.bite + 0.32); put('k3', 0, { gain: 1.0 });
      c.cta = S.k3.end + 0.35; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('gate.vo', 'hands', X.SWEET, [0.8, 0.1], 0.2);
      xk('gate.vo', S.h1.at - 0.05, X.SMUG, 0.1); pk('gate.vo', S.h1.at, 'pointMeek', 0.2); mv('gate.vo', 'shake', S.h1.at, S.h1.end, { amp: 1.5, f: 4 });
      xk('gate.vo', c.items[0], X.WORRY, 0.15); mv('gate.vo', 'sweat', c.items[0], S.k2.end);
      xk('gate.vo', S.h2.at, X.FURIOUS, 0.1); pk('gate.vo', S.h2.at, 'explain', 0.2); mv('gate.vo', 'hop', S.h2.at, S.h2.at + 0.5, { h: 14 });
      xk('gate.vo', S.k3.end, X.BLISS, 0.15); pk('gate.vo', S.k3.end, 'cheer', 0.25);
      init('gate.agente', 'hands', X.DEADPAN, [-0.8, 0], -0.2);
      xk('gate.agente', S.k1.at, 'speaking', 0.1); xk('gate.agente', S.k2.at - 0.3, X.DEADPAN, 0.15);
      xk('gate.agente', S.h2.at + 0.6, X.BLANK, 0.15);
      pk('gate.agente', c.bite, 'thumb', 0.25); xk('gate.agente', c.bite + 0.3, X.BLISS, 0.15); mv('gate.agente', 'nod', c.bite + 0.2, S.k3.at, { amp: 3, f: 2.5 });
      xk('gate.agente', S.k3.at, X.SWEET, 0.15); pk('gate.agente', S.k3.at + 0.2, 'wave', 0.3);
    },
    shots({ c, S, FR }) {
      const V = (s) => FR('gate', 'vo', s, 540, 900), K = (s) => FR('gate', 'agente', s, 540, 900);
      return [
        { scene: 'gate', t0: 0, t1: S.h1.at - 0.05, f: K(1.9), bump: 0.02, amp: 0.05 },
        { scene: 'gate', t0: S.h1.at - 0.05, t1: c.items[0], f: V(2.1), bump: S.h1.at, amp: 0.04 },
        { scene: 'gate', t0: c.items[0], t1: S.h2.at - 0.05, f: K(1.8), creep: 0.05 },
        { scene: 'gate', t0: S.h2.at - 0.05, t1: c.bite, f: V(1.9), bump: S.h2.at, amp: 0.05 },
        { scene: 'gate', t0: c.bite, t1: c.duration + 1, f: { s: 0.85, cx: 900, cy: 1300 }, creep: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.h1.end, c.items[3] + 0.3]], bpm: 112, gain: 0.2, stages: [[0, 3], [S.h2.at, 4], [c.cta, 6]] });
      sfx('alarm', 0.0, { gain: 0.55, len: 0.6 });
      for (const t of c.items) sfx('alarm', t, { gain: 0.4, len: 0.18 });
      sfx('impact', S.k2.at + 0.6, { gain: 0.3 });
      sfx('pop', c.bite + 0.1, { gain: 0.35 });
      sfx('sample', S.k3.end, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 1.8, fadeOut: 0.7, gain: 0.4 });
    },
    props({ front, sceneL, c, S }) {
      const H = DESIGNS.sora.height * 3.2;
      const leg = el(sceneL.gate.world, 'div', '', '🍗', { position: 'absolute', left: `${1240 - 0.2 * H}px`, top: `${1830 - 0.6 * H}px`, fontSize: `${0.16 * H}px`, lineHeight: '1', transform: 'translate(-50%,-50%) rotate(-30deg)', opacity: '0' });
      const X_ = (e, x, y, r = 0, s = 1) => `<div style="position:absolute;left:${x}px;top:${y}px;font-size:${190 * s}px;transform:rotate(${r}deg);filter:grayscale(1) invert(1) brightness(1.4) drop-shadow(0 0 14px #9FF);opacity:.92">${e}</div>`;
      const items = ['🍗', '🧀', '🥖', '🫙'];
      const pos = [[300, 860, -12, 1.5], [620, 760, 10, 1], [560, 1040, 70, 1.1], [180, 1130, 0, 0.9]];
      const scr = el(front, 'div', '', `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#123A5A,#06121E)"></div>
        <div style="position:absolute;left:90px;top:640px;width:900px;height:760px;border-radius:60px;border:10px solid rgba(160,255,255,.55)"></div>
        <div style="position:absolute;left:0;right:0;top:470px;text-align:center;font:700 52px/1 var(--ui);color:#9FF;letter-spacing:.2em">RAIO-X · BAGAGEM 2</div>
        ${items.map((e, i) => `<div class="it" style="opacity:0">${X_(e, ...pos[i])}</div>`).join('')}
        <div class="scan" style="position:absolute;left:100px;width:880px;top:650px;height:14px;border-radius:7px;background:linear-gradient(90deg,transparent,#9FF,transparent);box-shadow:0 0 40px 10px rgba(120,255,255,.45)"></div>
        <div class="lbl" style="position:absolute;left:0;right:0;top:560px;text-align:center;font:700 64px/1 var(--display);color:#FF5A5A;opacity:0">⚠ COMIDA DETECTADA</div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      const its = [...scr.querySelectorAll('.it')], lbl = scr.querySelector('.lbl'), scan = scr.querySelector('.scan');
      fade(scr, 0);
      return (t) => {
        const on = (t < S.k1.at + 0.85) || (t >= c.items[0] - 0.02 && t < S.k2.end);
        fade(scr, on ? 1 : 0);
        its.forEach((n, i) => { const t0 = t < c.items[0] - 0.02 ? (i === 0 ? -1 : 99) : c.items[i]; const k = clamp((t - t0) / 0.18); css(n, { opacity: k.toFixed(2), transform: `scale(${(0.6 + 0.4 * E.spring(k)).toFixed(3)})`, transformOrigin: '50% 50%' }); });
        const ph = (t * 0.9) % 1; css(scan, { transform: `translateY(${(Math.abs(ph * 2 - 1) * 720).toFixed(1)}px)` });
        its.forEach((n, i) => { n.firstElementChild.style.translate = `0 ${(6 * Math.sin(t * 5 + i * 1.7)).toFixed(1)}px`; });
        css(leg, { opacity: t >= c.bite ? '1' : '0', transform: `translate(-50%,-50%) rotate(${(-30 + 12 * Math.sin(Math.max(0, t - c.bite) * 9)).toFixed(1)}deg)` });
        css(lbl, { opacity: t >= c.items[3] ? String(0.6 + 0.4 * Math.round((t * 4) % 1)) : '0' });
      };
    },
    hideCap: () => false,
  });
}
