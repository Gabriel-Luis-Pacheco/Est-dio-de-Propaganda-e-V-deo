// R1 · "E se você cantasse música em inglês todo dia?" (Thiago). ♪ Forever Yours é uma música fictícia.
// Regra: ele canta sem saber o que a letra diz; a cada marco mais gente ouve, até a letra virar a piada.
import { reel, place, bitmap, el, css, fade, clamp, E } from './reelkit.js';
import { barSVG } from './bar-room.js';
import { carStreetSVG, carFrontSVG, motoFrontSVG, weddingSVG, weddingFrontSVG, bedroomSVG, karaokeScreen } from './reels-scenes.js';
import { withMic, plain } from './reels-outfits.js';

const SEG = {
  n0: ['r1N', 0.18, 3.05, 'E se você cantasse música em inglês todo dia?', 'nar'],
  t1: ['r1T1', 3.6, 6.5, 'iórs, bêibi, uóóóu!', 'thiago'],
  b1: ['r1B1', 0.3, 1.15, 'Hino!', 'beto'],
  t2: ['r1T2', 0.15, 3.4, 'Ai uóna uótchi iór uíndou…', 'thiago'],
  j1: ['r1J1', 0.1, 2.7, 'Gente… essa música é de stalker.', 'juliana'],
  t3: ['r1T3', 0.15, 4.5, '"Vou olhar sua janela… toda noite."', 'thiago'],
  t4: ['r1T4', 0.15, 3.7, 'Eu cantei isso no casamento da minha prima?', 'thiago'],
  t5: ['r1T5', 0.15, 2.1, '…Puta merda.', 'thiago'],
  t6: ['r1T6', 0.18, 4.2, "I'll be watching your window every night…", 'thiago'],
  x1: ['r1X1', 0.1, 1.4, 'STALKER!', 'nina'],
  x2: ['r1X2', 0.15, 1.95, 'STALKER!', 'marcos'],
  x3: ['r1X3', 0.12, 2.15, 'STALKER!', 'beto'],
};

export async function create(ctx) {
  const thiago = withMic('jax');
  const scenes = {
    car: { svg: carStreetSVG, w: 1440, h: 2400, amb: 'city', chars: { thiago: place('thiago', 760, 1880, 2.2, thiago) } },
    moto: { svg: carStreetSVG, w: 1440, h: 2400, amb: 'city', chars: { beto: place('beto', 820, 1960, 2.6, plain('dante')) } },
    stage: { svg: weddingSVG, w: 1440, h: 2400, amb: 'murmur', chars: { thiago: place('thiago', 720, 1760, 2.7, thiago) } },
    table: { svg: weddingSVG, w: 1440, h: 2400, amb: 'murmur', chars: { juliana: place('juliana', 470, 1900, 2.6, plain('june')), nina: place('nina', 990, 1900, 2.6, plain('nia')) } },
    bed: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { thiago: place('thiago', 720, 1930, 2.7, thiago) } },
    karaoke: { svg: barSVG, w: 1800, h: 2600, amb: 'murmur', blur: 1.6, chars: {
      thiago: place('thiago', 520, 1664, 2.9, thiago),
      nina: place('nina', 1040, 1690, 2.7, plain('nia')), marcos: place('marcos', 1330, 1680, 2.6, plain('malik')), beto: place('beto', 1600, 1690, 2.5, plain('dante')),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['t6']),
    hi: { nar: '#F8C637', thiago: '#7FE3D5', beto: '#FFB36B', juliana: '#FF9BD8', nina: '#D3B4FF', marcos: '#F8C637' },
    names: { nar: 'Narrador', thiago: 'Thiago', beto: 'Beto', juliana: 'Juliana', nina: 'Nina', marcos: 'Marcos' },
    punch: { b1: 'Hino!', j1: 'stalker.', t4: 'prima?', t5: 'merda.', x1: 'STALKER!' },
    trans: { t1: '♪ (inglês inventado) ♪', t2: '♪ ele não sabe o que tá cantando ♪', t6: 'vou olhar sua janela toda noite…' },
    nocap: new Set(['x2', 'x3', 't3']),
    title: 'E se você cantasse<br>música em inglês todo dia?',
    question: 'Qual música você canta<br>sem saber o que significa? 👀',
    poses: { sing: { armL: [40, -50, 'open'], armR: [52, -148, 'fist', 'mic'] }, singUp: { armL: [78, -90, 'open'], armR: [70, -170, 'fist', 'mic'] }, bob: { armL: [40, -60, 'fist'], armR: [40, -60, 'fist'] }, readPhone: { armL: [26, -120, 'rest'], armR: [30, -132, 'rest', 'phone'] }, cover: { armL: [30, -160, 'open'], armR: [30, -160, 'open'] }, whisper: { armL: [10, 4, 'rest'], armR: [40, -150, 'open'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      put('t1', 0.1, { gain: 1.0 }); c.moto = S.t1.at + 1.7; put('b1', 0.25, { gain: 1.2 });
      c.d10 = S.b1.end + 0.3; at(c.d10 + 0.3); put('t2', 0, { gain: 1.0 }); put('j1', 0.15, { gain: 1.4 }); c.react10 = S.j1.end + 0.05;
      c.d100 = c.react10 + 0.45; at(c.d100 + 0.25); put('t3', 0, { gain: 1.1 }); put('t4', 0.25, { gain: 1.1 }); put('t5', 0.35, { gain: 1.5 });
      c.d1000 = S.t5.end + 0.35; at(c.d1000 + 0.35); put('t6', 0, { gain: 1.0 });
      c.boo = S.t6.end + 0.15; put('x1', 0, { at: c.boo, gain: 1.2 }); put('x2', 0, { at: c.boo + 0.06, gain: 1.0 }); put('x3', 0, { at: c.boo + 0.12, gain: 1.0 });
      c.cta = S.x3.end + 0.45;
      return c.cta + 2.0;
    },
    stages: (c) => [[0, 'DIA 1', 'no farol'], [c.d10, 'DIA 10', 'no casamento da prima'], [c.d100, 'DIA 100', 'lendo a tradução'], [c.d1000, 'DIA 1000', 'no karaokê']],
    act({ init, pk, xk, tk, lk, mv, X, c, S, W_ }) {
      init('car.thiago', 'bob', X.BLISS, [0, -0.3]); mv('car.thiago', 'sway', 0, c.d10, { amp: 5, f: 1.4 }); mv('car.thiago', 'nod', 0, c.d10, { amp: 3, f: 2.8 });
      xk('car.thiago', S.t1.at - 0.05, X.BLISS, 0.1); pk('car.thiago', S.t1.at, 'cheer', 0.3);
      init('moto.beto', 'bob', X.DEADPAN, [-0.7, 0]); mv('moto.beto', 'nod', c.moto + 0.3, S.b1.end + 0.5, { amp: 5, f: 2.6 }); xk('moto.beto', S.b1.at - 0.1, 'excited', 0.12); pk('moto.beto', S.b1.at - 0.1, 'thumb', 0.25);
      init('stage.thiago', 'sing', X.BLISS, [0, -0.2]); mv('stage.thiago', 'sway', 0, 1e6, { amp: 4, f: 0.8 }); pk('stage.thiago', S.t2.at + 1.4, 'singUp', 0.4);
      init('table.juliana', 'rest', X.SWEET, [0.4, -0.5], 0.3); init('table.nina', 'rest', X.SWEET, [-0.4, -0.5], -0.3);
      xk('table.juliana', S.j1.at - 0.15, X.WORRY, 0.12); pk('table.juliana', S.j1.at - 0.15, 'whisper', 0.25); mv('table.juliana', 'lean', S.j1.at - 0.1, S.j1.end, { rot: 7 }); lk('table.juliana', S.j1.at, [0.8, 0]);
      xk('table.nina', W_('j1', 5) - 0.05, X.SHOCK, 0.06); lk('table.nina', W_('j1', 5), [0.3, -0.6]); mv('table.nina', 'flinch', W_('j1', 5), W_('j1', 5) + 0.4, { amp: 1 });
      init('bed.thiago', 'readPhone', X.SWEET, [0.2, 0.6]);
      xk('bed.thiago', S.t3.at + 1.6, X.WORRY, 0.25); xk('bed.thiago', S.t4.at - 0.1, X.SHOCK, 0.08); lk('bed.thiago', S.t4.at - 0.1, [0, 0]); mv('bed.thiago', 'flinch', S.t4.at - 0.1, S.t4.at + 0.4, { amp: 1.3 });
      xk('bed.thiago', S.t5.at - 0.1, X.DEADPAN, 0.2); pk('bed.thiago', S.t5.at - 0.15, 'cover', 0.3);
      init('karaoke.thiago', 'sing', X.BLISS, [0.3, -0.2]); mv('karaoke.thiago', 'sway', c.d1000, c.boo, { amp: 3, f: 0.7 }); pk('karaoke.thiago', W_('t6', 3), 'singUp', 0.45);
      for (const k of ['nina', 'marcos', 'beto']) { init(`karaoke.${k}`, 'rest', X.SWEET, [-0.7, -0.1]); xk(`karaoke.${k}`, c.boo - 0.1, 'laugh', 0.1); pk(`karaoke.${k}`, c.boo - 0.12, k === 'beto' ? 'cheer' : 'laugh', 0.2); mv(`karaoke.${k}`, 'shake', c.boo, c.boo + 2.2, { amp: 2.5, f: 7 }); }
      xk('karaoke.thiago', c.boo + 0.1, X.SHOCK, 0.06); pk('karaoke.thiago', c.boo + 0.15, 'cover', 0.25); mv('karaoke.thiago', 'sweat', c.boo + 0.2, c.boo + 1.6);
    },
    shots({ c, S, FR }) {
      return [
        { scene: 'car', t0: 0, t1: c.moto, f: FR('car', 'thiago', 1.3, 540, 1060), f2: FR('car', 'thiago', 1.6, 540, 1020) },
        { scene: 'moto', t0: c.moto, t1: S.b1.end + 0.3, f: FR('moto', 'beto', 1.4, 540, 880), creep: 0.04 },
        { scene: 'car', t0: S.b1.end + 0.3, t1: c.d10, f: { s: 0.85, cx: 760, cy: 1500 }, creep: 0.02 },
        { scene: 'stage', t0: c.d10, t1: S.j1.at - 0.1, f: FR('stage', 'thiago', 1.2, 540, 940), f2: FR('stage', 'thiago', 1.4, 540, 900) },
        { scene: 'table', t0: S.j1.at - 0.1, t1: c.react10 + 0.1, f: { s: 1.2, cx: 730, cy: 1430 }, creep: 0.05 },
        { scene: 'stage', t0: c.react10 + 0.1, t1: c.d100, f: FR('stage', 'thiago', 1.5, 540, 900), creep: 0.02 },
        { scene: 'bed', t0: c.d100, t1: S.t4.at - 0.1, f: FR('bed', 'thiago', 1.3, 540, 1300), creep: 0.03 },
        { scene: 'bed', t0: S.t4.at - 0.1, t1: c.d1000, f: FR('bed', 'thiago', 1.8, 540, 880), bump: S.t4.at, amp: 0.05 },
        { scene: 'karaoke', t0: c.d1000, t1: c.boo - 0.05, f: FR('karaoke', 'thiago', 1.3, 540, 980), f2: FR('karaoke', 'thiago', 1.5, 540, 940) },
        { scene: 'karaoke', t0: c.boo - 0.05, t1: c.boo + 1.6, f: { s: 0.95, cx: 1150, cy: 1300 }, shake: c.boo + 0.05 },
        { scene: 'karaoke', t0: c.boo + 1.6, t1: c.duration + 1, f: FR('karaoke', 'thiago', 1.6, 540, 900), creep: 0.03 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[S.t1.at - 0.05, S.b1.end + 0.2], [S.t2.at - 0.05, S.j1.end + 0.4], [S.t3.at - 0.1, S.t5.end + 0.3], [S.t6.at - 0.05, S.x3.end + 0.3]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.22, stages: [[0, 1], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      for (const t0 of [c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.14 });
      sfx('sample', c.d10 + 0.2, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.1, len: 0.6, fadeOut: 0.4, gain: 0.12 });
      sfx('notif', c.d100 + 0.25, { gain: 0.25 });
      sfx('sample', c.boo + 0.3, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 2.2, fadeOut: 0.8, gain: 0.6 });
    },
    props({ sceneL, c, S, front }) {
      const img = (scene, svg, x, y, w, h) => { const n = el(sceneL[scene].front, 'img', '', '', { position: 'absolute', left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }); bitmap(svg, w, h, 0.8).then((u) => { n.src = u; }); return n; };
      img('car', carFrontSVG(), 0, 1270, 1440, 1100);
      img('moto', motoFrontSVG(), 300, 1500, 900, 700);
      img('table', weddingFrontSVG(), 0, 1560, 1440, 600);
      el(sceneL.bed.front, 'div', '', '', { position: 'absolute', left: '40px', top: '1500px', width: '1360px', height: '600px', borderRadius: '120px 120px 30px 30px', background: 'linear-gradient(180deg,#5C6BC0,#3F4A9A)', boxShadow: 'inset 0 22px 0 rgba(255,255,255,.18)' });
      const scr = el(sceneL.karaoke.world, 'div', '', karaokeScreen("I'll be watching<br>your window<br>every night…"), { position: 'absolute', left: '900px', top: '560px', width: '760px', height: '440px' });
      sceneL.karaoke.world.insertBefore(scr, sceneL.karaoke.world.children[1]);
      const notes = [0, 1, 2].map((i) => el(sceneL.car.front, 'div', '', '♪', { position: 'absolute', left: `${900 + i * 70}px`, top: '1330px', font: '700 110px/1 var(--display)', color: '#FFFDF7', WebkitTextStroke: '8px #14241C', paintOrder: 'stroke fill', opacity: '0' }));
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:22px;top:22px;right:22px;bottom:22px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="padding:30px 0 22px;text-align:center;font:700 38px/1 var(--ui);color:#fff;background:#8A55F0">♪ Forever Yours · tradução</div>
        <div style="padding:34px 36px 0;font:600 40px/1.35 var(--ui);color:#5B6B63">I'll follow you<br>wherever you go…</div>
        <div style="padding:10px 36px 0;font:700 44px/1.3 var(--ui);color:#14241C">vou te seguir<br>aonde você for…</div>
        <div style="margin:26px 36px 0;padding:18px 20px;border-radius:22px;background:#FFE07A;font:700 48px/1.25 var(--ui);color:#14241C">vou olhar sua janela<br>toda noite 👀</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '620px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      return (t, key) => {
        notes.forEach((n, i) => { const ph = (t * 0.8 + i * 0.33) % 1; css(n, { opacity: key === 'car' && t < c.d10 ? (0.95 * Math.sin(Math.PI * ph)).toFixed(3) : '0', transform: `translate(${(ph * 60).toFixed(1)}px, ${(-ph * 220).toFixed(1)}px) rotate(${i * 14 - 12}deg)` }); });
        const on = t >= c.d100 + 0.15 && t < S.t4.at - 0.15;
        if (on) { const k = Math.min(1.05, E.spring(clamp((t - c.d100 - 0.15) / 0.35))); fade(phone, Math.min(1, k * 3)); css(phone, { left: 540, top: 1500 - 640 * Math.min(1, k), transform: 'translate(-50%,-50%) scale(0.92)' }); } else fade(phone, 0);
        css(scr, { opacity: key === 'karaoke' ? '1' : '0' });
      };
    },
    hideCap: (t) => false,
    fast: (c, S) => [[c.boo, c.boo + 0.5]],
  });
}
