// R5 · "E se seu avô aprendesse inglês todo dia?" (vô Augusto, a neta Nina e a vó Vera). Regra: o vô descobre
// para que serve o inglês: despachar telemarketing, até despachar a própria esposa.
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { kitchenSVG } from './reels-scenes.js';
import { withPhone, plain } from './reels-outfits.js';

const SEG = {
  n0: ['r5N', 0.18, 2.95, 'E se seu avô aprendesse inglês todo dia?', 'nar'],
  g1: ['r5G1', 0.25, 2.1, 'Gúdi mórnin, Nina!', 'vo'],
  n1: ['r5N1', 0.05, 2.9, 'Vô… são três da tarde.', 'nina'],
  g2: ['r5G2', 0.2, 2.12, 'Ráu ar iú?', 'vo'],
  a1: ['r5A1', 0.15, 1.97, 'Desculpe, não entendi.', 'speaker'],
  g3: ['r5G3', 0.1, 1.95, 'Nem ela fala inglês.', 'vo'],
  t1: ['r5T1', 0.1, 3.38, 'Bom dia, senhor Augusto! Temos uma oferta—', 'tele'],
  g4: ['r5G4', 0.15, 3.55, 'Hello. This is Augusto. How can I help YOU?', 'vo'],
  t2: ['r5T2', 0.1, 1.0, '…Foi engano.', 'tele'],
  g5: ['r5G5', 0.15, 1.32, 'Wrong number.', 'vo'],
  v1: ['r5V1', 0.12, 2.1, 'AUGUSTO, O JANTAR!', 'vo_'],
  g6: ['r5G5', 0.15, 1.32, 'Wrong number.', 'vo'],
  v2: ['r5V2', 0.1, 1.1, 'AUGUSTO.', 'vo_'],
};

export async function create(ctx) {
  const vo = withPhone('gus');
  const scenes = {
    kitchen: { svg: kitchenSVG, w: 1440, h: 2400, amb: 'room', chars: {
      voF: place('vo', 600, 1760, 2.6, vo, { vis: (t) => t < scenes._d10 }),
      voC: place('vo', 860, 1760, 2.6, vo, { vis: (t) => t >= scenes._d10 && t < scenes._d100 }),
      voP: place('vo', 1150, 1760, 2.6, vo, { vis: (t) => t >= scenes._d100 }),
      nina: place('nina', 1080, 1760, 2.6, plain('nia'), { vis: (t) => t < scenes._d10 }),
      vera: place('vo_', 360, 1760, 2.8, plain('vera'), { vis: (t) => t >= scenes._d1000 }),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['g4', 'g5', 'g6']),
    hi: { nar: '#F8C637', vo: '#F8C637', nina: '#D3B4FF', speaker: '#7FE3D5', tele: '#B8F27A', vo_: '#FF9BD8' },
    names: { nar: 'Narrador', vo: 'Vô Augusto', nina: 'Nina', speaker: 'Assistente', tele: 'Telemarketing', vo_: 'Vó Vera' },
    punch: { n1: 'tarde.', g3: 'inglês.', t2: 'engano.', v2: 'AUGUSTO.' },
    trans: { g1: '(Bom dia, Nina!)', g2: '(Como vai você?)', g4: 'Alô. Aqui é o Augusto. Como posso TE ajudar?', g5: 'Número errado.', g6: 'Número errado.' },
    title: 'E se seu avô aprendesse<br>inglês todo dia?',
    question: 'Seu vô também<br>atende assim? 📞',
    poses: { stick: { armL: [10, 4, 'rest'], armR: [96, -150, 'open'] }, phoneUp: { armL: [10, 4, 'rest'], armR: [26, -160, 'rest', 'phone'] }, hangUp: { armL: [10, 4, 'rest'], armR: [70, 80, 'rest', 'phone'] }, proudArms: { armL: [22, -40, 'fist'], armR: [22, -40, 'fist'] }, hips: { armL: [40, -150, 'fist'], armR: [40, -150, 'fist'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      put('g1', 0.2, { gain: 1.1 }); put('n1', 0.3, { gain: 1.0 });
      c.d10 = S.n1.end + 0.3; scenes._d10 = c.d10; at(c.d10 + 0.2); put('g2', 0, { gain: 1.1 }); put('a1', 0.2, { gain: 0.9, fx: 'phone' }); put('g3', 0.3, { gain: 1.1 });
      c.d100 = S.g3.end + 0.3; scenes._d100 = c.d100; c.ring = c.d100 + 0.2; c.pick = c.ring + 0.35; at(c.pick + 0.25); put('t1', 0, { gain: 1.0, fx: 'phone' }); at(S.t1.end - 0.15); put('g4', 0, { gain: 1.15 }); put('t2', 0.5, { gain: 1.0, fx: 'phone' }); c.tutu = S.t2.end + 0.1; c.power = c.tutu + 0.35;
      c.d1000 = c.power + 0.45; scenes._d1000 = c.d1000; c.ring2 = c.d1000 + 0.2; c.pick2 = c.ring2 + 0.3; at(c.pick2 + 0.15); put('g5', 0, { gain: 1.1 }); put('v1', 0.35, { gain: 1.3 }); put('g6', 0.3, { gain: 1.1 }); put('v2', 0.45, { gain: 1.4 });
      c.cta = S.v2.end + 0.45;
      return c.cta + 2.0;
    },
    stages: (c) => [[0, 'DIA 1', 'na geladeira'], [c.d10, 'DIA 10', 'com a assistente'], [c.d100, 'DIA 100', 'o telemarketing'], [c.d1000, 'DIA 1000', 'na hora da janta']],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('kitchen.voF', 'stick', X.SMUG, [-0.6, -0.2], -0.3); mv('kitchen.voF', 'lean', 0, 1.6, { rot: -4 });
      pk('kitchen.voF', S.g1.at - 0.2, 'wave', 0.3); xk('kitchen.voF', S.g1.at - 0.1, 'excited', 0.12); tk('kitchen.voF', S.g1.at - 0.2, 0.35, 0.3); lk('kitchen.voF', S.g1.at - 0.2, [0.7, 0]);
      xk('kitchen.voF', S.n1.end - 0.4, X.BLANK, 0.2); pk('kitchen.voF', S.n1.end - 0.2, 'rest', 0.3);
      init('kitchen.nina', 'rest', X.SWEET, [-0.7, 0], -0.3); xk('kitchen.nina', S.n1.at - 0.05, X.DEADPAN, 0.15); pk('kitchen.nina', S.n1.at + 0.6, 'pointL', 0.3);
      init('kitchen.voC', 'proudArms', X.SMUG, [-0.7, 0.2], -0.35); mv('kitchen.voC', 'lean', S.g2.at - 0.1, S.g2.end, { rot: 6 });
      xk('kitchen.voC', S.a1.at + 0.2, X.BLANK, 0.2); xk('kitchen.voC', S.g3.at - 0.1, X.DEADPAN, 0.2); pk('kitchen.voC', S.g3.at - 0.1, 'hips', 0.3);
      init('kitchen.voP', 'rest', X.TIRED, [0.7, -0.3], 0.3);
      pk('kitchen.voP', c.pick - 0.2, 'phoneUp', 0.3); xk('kitchen.voP', S.t1.at + 0.4, X.TIRED, 0.2); xk('kitchen.voP', S.g4.at - 0.1, X.SMUG, 0.12); tk('kitchen.voP', S.g4.at - 0.1, 0, 0.3); lk('kitchen.voP', S.g4.at, [0, 0]);
      pk('kitchen.voP', c.tutu, 'hangUp', 0.3); xk('kitchen.voP', c.tutu + 0.1, X.SHOCK, 0.1); xk('kitchen.voP', c.power, 'proud', 0.2); pk('kitchen.voP', c.power, 'proudArms', 0.3); mv('kitchen.voP', 'hop', c.power, c.power + 0.5, { h: 22 });
      pk('kitchen.voP', c.pick2 - 0.2, 'phoneUp', 0.25); xk('kitchen.voP', c.pick2, X.DEADPAN, 0.15); pk('kitchen.voP', S.g5.end + 0.1, 'hangUp', 0.25);
      pk('kitchen.voP', S.v1.end - 0.1, 'phoneUp', 0.0, 'inOut'); xk('kitchen.voP', S.v2.at + 0.05, X.SHOCK, 0.06); mv('kitchen.voP', 'flinch', S.v2.at + 0.05, S.v2.at + 0.5, { amp: 1.5 }); lk('kitchen.voP', S.v2.at + 0.05, [-0.8, 0]); tk('kitchen.voP', S.v2.at + 0.05, -0.4, 0.2);
      init('kitchen.vera', 'hips', X.SWEET, [0.7, 0], 0.3); xk('kitchen.vera', S.v1.at - 0.05, 'speaking', 0.1); xk('kitchen.vera', S.g6.end, X.FURIOUS, 0.15); mv('kitchen.vera', 'lean', S.v2.at - 0.05, S.v2.end + 0.3, { rot: 6 });
    },
    shots({ c, S, FR }) {
      return [
        { scene: 'kitchen', t0: 0, t1: S.g1.at - 0.1, f: FR('kitchen', 'voF', 1.3, 540, 960), f2: FR('kitchen', 'voF', 1.5, 540, 920) },
        { scene: 'kitchen', t0: S.g1.at - 0.1, t1: S.n1.at - 0.05, f: { s: 1.0, cx: 860, cy: 1320 }, creep: 0.03 },
        { scene: 'kitchen', t0: S.n1.at - 0.05, t1: c.d10, f: FR('kitchen', 'nina', 1.6, 540, 900), creep: 0.03 },
        { scene: 'kitchen', t0: c.d10, t1: S.g3.at - 0.1, f: FR('kitchen', 'voC', 1.25, 640, 940), creep: 0.04 },
        { scene: 'kitchen', t0: S.g3.at - 0.1, t1: c.d100, f: FR('kitchen', 'voC', 1.7, 540, 880), bump: S.g3.at, amp: 0.04 },
        { scene: 'kitchen', t0: c.d100, t1: S.g4.at - 0.1, f: FR('kitchen', 'voP', 1.3, 440, 940), creep: 0.04 },
        { scene: 'kitchen', t0: S.g4.at - 0.1, t1: c.d1000, f: FR('kitchen', 'voP', 1.7, 540, 880), creep: 0.04 },
        { scene: 'kitchen', t0: c.d1000, t1: S.v1.at - 0.05, f: FR('kitchen', 'voP', 1.5, 440, 900), creep: 0.03 },
        { scene: 'kitchen', t0: S.v1.at - 0.05, t1: S.g6.at - 0.05, f: FR('kitchen', 'vera', 1.6, 540, 880), creep: 0.03 },
        { scene: 'kitchen', t0: S.g6.at - 0.05, t1: S.v2.at - 0.05, f: FR('kitchen', 'voP', 1.7, 540, 880) },
        { scene: 'kitchen', t0: S.v2.at - 0.05, t1: c.duration + 1, f: { s: 0.82, cx: 760, cy: 1360 }, shake: S.v2.at + 0.05 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[S.n1.at, S.n1.end + 0.4], [S.a1.at, S.g3.end + 0.4], [S.t2.at - 0.1, c.power + 0.2], [S.v1.at - 0.1, S.v2.end + 0.5]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.2, stages: [[0, 1], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      for (const t0 of [c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
      sfx('chip', S.g2.end + 0.05, { gain: 0.25 });
      for (const r of [c.ring, c.ring + 0.35, c.ring2]) sfx('notif', r, { gain: 0.45 });
      for (let i = 0; i < 3; i++) sfx('tick', c.tutu + i * 0.22, { gain: 0.45 });
      sfx('result', c.power, { gain: 0.35 });
    },
    props({ sceneL, c, S }) {
      const note = (txt, x, y, r) => el(sceneL.kitchen.world, 'div', '', txt, { position: 'absolute', left: `${x}px`, top: `${y}px`, padding: '14px 18px', background: '#FFF3A6', boxShadow: '0 6px 0 rgba(0,0,0,.12)', font: '700 46px/1.1 var(--display)', color: '#14241C', transform: `rotate(${r}deg)` });
      note('GÚDI<br>MÓRNIN', 120, 640, -6); note('RÁU AR IÚ', 240, 860, 4); note('UÓTI', 150, 1080, -3);
      const clock = el(sceneL.kitchen.world, 'div', '', '🕒 15:00', { position: 'absolute', left: '560px', top: '600px', padding: '10px 22px', borderRadius: '18px', background: '#14241C', color: '#B8F27A', font: '700 54px/1 var(--display)' });
      const spk = el(sceneL.kitchen.world, 'div', '', '<div style="position:absolute;inset:0;border-radius:40px 40px 20px 20px;background:#3A4256"></div><div id="ring" style="position:absolute;left:10px;right:10px;top:8px;height:16px;border-radius:8px;background:#7FE3D5;opacity:.25"></div>', { position: 'absolute', left: '700px', top: '1060px', width: '120px', height: '170px' });
      const W0 = sceneL.kitchen.world; for (const n of [clock, spk]) W0.insertBefore(n, W0.children[1]);
      const ring = spk.querySelector('#ring');
      const zap = el(sceneL.kitchen.front, 'div', '', '✨', { position: 'absolute', left: '1270px', top: '940px', font: '700 120px/1 var(--display)', opacity: '0' });
      const bell = el(sceneL.kitchen.front, 'div', '', '📞', { position: 'absolute', left: '1300px', top: '700px', font: '700 110px/1 var(--display)', opacity: '0' });
      return (t) => {
        ring.style.opacity = t >= S.a1.at && t < S.a1.end ? (0.6 + 0.4 * Math.abs(Math.sin(t * 12))).toFixed(2) : '0.25';
        css(zap, { opacity: t >= c.power && t < c.power + 1.1 ? '1' : '0', transform: `scale(${(1 + 0.2 * Math.sin(t * 14)).toFixed(3)})` });
        const rg = (t >= c.ring && t < c.pick) || (t >= c.ring2 && t < c.pick2);
        css(bell, { opacity: rg ? '1' : '0', transform: `rotate(${(rg ? 14 * Math.sin(t * 40) : 0).toFixed(1)}deg)` });
        clock.style.opacity = t < c.d10 + 0.5 ? '1' : '0';
      };
    },
  });
}
