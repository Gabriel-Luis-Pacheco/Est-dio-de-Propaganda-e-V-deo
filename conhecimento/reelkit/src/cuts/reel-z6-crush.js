// Z6 · Mensagem pro crush gringo com tradutor: "Você é um gato" → "You are a cat" → "…Meow?"
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { bedroomSVG } from './reels-scenes.js';
import { withPhone } from './reels-outfits.js';

const SEG = {
  y1: ['z6Y1', null, null, 'ELE ME RESPONDEU!', 'yasmin'],
  y2: ['z6Y2', null, null, 'Você… é… um gato.', 'yasmin'],
  s1: ['z6S1', null, null, '…Meow?', 'jake'],
  y3: ['z6Y3', null, null, 'Não! Tô morrendo de saudade!', 'yasmin'],
  s2: ['z6S2', null, null, "Wait, you're DYING?|Should I call 911?", 'jake'],
  y4: ['z6Y4', null, null, '…Vou casar com um brasileiro mesmo.', 'yasmin'],
};

const bub = (side, html, bg) => `<div class="b" style="display:flex;justify-content:${side === 'r' ? 'flex-end' : 'flex-start'};margin:16px 20px 0;opacity:0"><div style="max-width:84%;padding:18px 24px;border-radius:28px;background:${bg};font:700 50px/1.2 var(--ui);color:#14241C">${html}</div></div>`;

export async function create(ctx) {
  const scenes = { room: { svg: () => bedroomSVG(true), w: 1440, h: 2400, amb: 'room', chars: { yasmin: place('yasmin', 720, 1760, 2.8, withPhone('mina')) } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['s1', 's2']),
    hi: { yasmin: '#FF9BD8', jake: '#7FE3D5' },
    names: { yasmin: 'Yasmin', jake: 'Jake' },
    punch: { y1: 'RESPONDEU!', y2: 'gato.', s1: '…Meow?', y3: 'saudade!', s2: 'DYING?', y4: 'brasileiro mesmo.' },
    trans: { s1: '…Miau?', s2: 'Peraí, você tá MORRENDO? Chamo o SAMU?' }, transBig: true,
    title: 'Mandei mensagem pro crush<br>gringo com tradutor 💀',
    question: 'Marca a amiga que ia fazer<br>exatamente isso 😭',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('y1', 0.0, { at: 0.12, gain: 1.15 }); put('y2', 0.1, { gain: 1.1 }); c.sent1 = S.y2.end + 0.05;
      at(c.sent1 + 0.6); c.in1 = c.sent1 + 0.5; put('s1', 0, { gain: 1.05 });
      put('y3', 0.12, { gain: 1.15 }); c.sent2 = S.y3.end + 0.05;
      at(c.sent2 + 0.6); c.in2 = c.sent2 + 0.5; put('s2', 0, { gain: 1.05 });
      put('y4', 0.12, { gain: 1.05 });
      c.cta = S.y4.end + 0.3; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    poses: { look: { armL: [26, -120, 'rest'], armR: [30, -132, 'rest', 'phone'] }, jump: { armL: [148, 168, 'fist'], armR: [140, 160, 'rest', 'phone'] } },
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('room.yasmin', 'jump', X.BLISS, [0, 0.1]);
      mv('room.yasmin', 'hop', 0.05, 0.5, { h: 40 }); mv('room.yasmin', 'hop', 0.55, 1.0, { h: 30 });
      pk('room.yasmin', S.y2.at - 0.1, 'look', 0.25); xk('room.yasmin', S.y2.at, X.SMUG, 0.15);
      xk('room.yasmin', c.in1 + 0.1, X.BLANK, 0.12); xk('room.yasmin', S.y3.at, X.WORRY, 0.1); mv('room.yasmin', 'shake', S.y3.at, S.y3.end, { amp: 1.5, f: 7 });
      xk('room.yasmin', c.in2 + 0.1, X.SHOCK, 0.06); mv('room.yasmin', 'flinch', c.in2 + 0.1, c.in2 + 0.6, { amp: 1.4 });
      pk('room.yasmin', S.y4.at - 0.1, 'rest', 0.3); xk('room.yasmin', S.y4.at, X.DEADPAN, 0.2); lk('room.yasmin', S.y4.at, [0, 0]); tk('room.yasmin', S.y4.at, 0, 0.3);
    },
    shots({ c, S, FR }) {
      const Y = (s, ey = 900) => FR('room', 'yasmin', s, 540, ey);
      return [
        { scene: 'room', t0: 0, t1: S.y2.at - 0.05, f: Y(1.4, 960), bump: 0.03, amp: 0.07 },
        { scene: 'room', t0: S.y2.at - 0.05, t1: c.sent1, f: Y(1.8), creep: 0.04 },
        { scene: 'room', t0: c.sent1, t1: S.y3.at - 0.05, f: Y(1.6) },
        { scene: 'room', t0: S.y3.at - 0.05, t1: c.sent2, f: Y(2.0), bump: S.y3.at, amp: 0.05 },
        { scene: 'room', t0: c.sent2, t1: S.y4.at - 0.05, f: Y(1.6) },
        { scene: 'room', t0: S.y4.at - 0.05, t1: c.duration + 1, f: Y(2.3, 880), bump: S.y4.at, amp: 0.03 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.in1 - 0.05, S.s1.end + 0.1], [c.in2 - 0.05, S.s2.end]], bpm: 112, gain: 0.2, stages: [[0, 4], [S.y4.at, 3], [c.cta, 6]] });
      sfx('notif', 0.0, { gain: 0.5 });
      sfx('whoosh', c.sent1, { gain: 0.2 }); sfx('notif', c.in1, { gain: 0.35 });
      sfx('whoosh', c.sent2, { gain: 0.2 }); sfx('notif', c.in2, { gain: 0.35 }); sfx('impact', c.in2 + 0.1, { gain: 0.25 });
      sfx('sample', S.y4.end - 0.1, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 1.8, fadeOut: 0.7, gain: 0.4 });
    },
    props({ front, c, S }) {
      const msgs = [
        ['l', 'hey 👋 nice pic!', '#FFFFFF', 0],
        ['r', '<div style="font-size:30px;color:#2F7F78">🌐 Traduzido de: Você é um gato</div>You are a cat 🐈', '#D9F5E4', c.sent1],
        ['l', '…meow? 🐱', '#FFFFFF', c.in1],
        ['r', '<div style="font-size:30px;color:#2F7F78">🌐 Traduzido de: Tô morrendo de saudade</div>I am dying. Saudade.', '#D9F5E4', c.sent2],
        ['l', 'WAIT ARE YOU OK?? 🚑🚑', '#FFFFFF', c.in2],
      ];
      const ph = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#EFE7DA;overflow:hidden">
        <div style="padding:26px 30px 20px;background:#2F7F78;color:#fff;font:700 46px/1 var(--ui)">‹ Jake 🇺🇸 <span style="font-size:30px;opacity:.8">online</span></div>${msgs.map((m) => bub(m[0], m[1], m[2])).join('')}</div>`,
      { position: 'absolute', left: '500px', top: '715px', width: '700px', height: '760px', transform: 'translate(-50%,-50%)' });
      const bs = [...ph.querySelectorAll('.b')];
      fade(ph, 0);
      return (t) => {
        const on = (t >= c.sent1 - 0.1 && t < S.y3.at - 0.05) || (t >= c.sent2 - 0.1 && t < S.y4.at - 0.05);
        fade(ph, on ? 1 : 0);
        bs.forEach((b, i) => { const k = clamp((t - msgs[i][3]) / 0.2); css(b, { opacity: k.toFixed(2), transform: `translateY(${((1 - E.spring(k)) * 24).toFixed(1)}px)` }); });
      };
    },
    hideCap: () => false,
  });
}
