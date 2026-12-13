// R4 · "E se você mandasse áudio em inglês pra sua mãe todo dia?" (Yasmin e a mãe, Vera). Mensageiro genérico
// (cores próprias, sem marca). Regra: a resposta da mãe escala (golpe → grupo da família → áudio de 4 min → louça).
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { bedroomSVG, kitchenSVG } from './reels-scenes.js';
import { withPhone } from './reels-outfits.js';

const SEG = {
  n0: ['r4N', 0.18, 3.7, 'E se você mandasse áudio em inglês pra sua mãe todo dia?', 'nar'],
  y1: ['r4Y1', 0.1, 2.1, 'Hi, mom! How was your day?', 'yasmin'],
  v0: ['r4V0f', 0.1, 2.9, 'Filha, então, hoje eu fui na feira, e a Cida falou que o filho dela tá namorando uma moça', 'mae'],
  v1: ['r4V1', 0.1, 5.65, 'Ai lóvi iú tú, mai dóter…|Yasmin, como desliga essa porra?', 'mae'],
  y2: ['r4Y2', 0.12, 4.05, "Mom, work is crazy but I'm doing great, okay? Love you!", 'yasmin'],
  v2: ['r4V2', 0.1, 3.42, '…Ai lóvi iú tú. Agora vem lavar essa louça.', 'mae'],
};

const bubble = (side, html, bg = side === 'r' ? '#D9F5E4' : '#FFFFFF') => `<div class="b" style="display:flex;justify-content:${side === 'r' ? 'flex-end' : 'flex-start'};margin:14px 18px 0;opacity:0;transform:translateY(20px)"><div style="max-width:86%;padding:16px 22px;border-radius:26px;background:${bg};font:700 40px/1.22 var(--ui);color:#14241C;box-shadow:0 3px 0 rgba(0,0,0,.08)">${html}</div></div>`;
const audio = (len, side = 'l') => bubble(side, `<div style="display:flex;align-items:center;gap:14px"><span style="font-size:40px">▶️</span><span style="display:inline-block;width:240px;height:10px;border-radius:5px;background:linear-gradient(90deg,#2F7F78 0 var(--p,0%),#C9D6D0 var(--p,0%) 100%)"></span><b>${len}</b></div>`);
const screen = (title, items) => `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#EFE7DA;overflow:hidden">
  <div style="padding:26px 30px 20px;background:#2F7F78;color:#fff;font:700 46px/1 var(--ui);display:flex;align-items:center;gap:16px"><span style="font-size:42px">‹</span>${title}</div>${items}</div>`;

export async function create(ctx) {
  const scenes = {
    room: { svg: () => bedroomSVG(true), w: 1440, h: 2400, amb: 'room', chars: { yasmin: place('yasmin', 720, 1760, 2.8, withPhone('mina')) } },
    kitchen: { svg: kitchenSVG, w: 1440, h: 2400, amb: 'room', chars: { mae: place('mae', 760, 1760, 2.9, withPhone('vera')) } },
  };
  const UI = {};
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['y1', 'y2']),
    hi: { nar: '#F8C637', yasmin: '#7FE3D5', mae: '#FF9BD8' },
    names: { nar: 'Narrador', yasmin: 'Yasmin', mae: 'Mãe' },
    punch: { v1: 'porra?', v2: 'louça.' },
    trans: { y1: 'Oi, mãe! Como foi seu dia?', y2: 'Mãe, o trabalho tá uma loucura, mas tô ótima, tá? Te amo!' },
    nocap: new Set(['v0']),
    title: 'E se você mandasse áudio<br>em inglês pra sua mãe todo dia?',
    question: 'Quem tem mãe que acha<br>que tudo é golpe? 👀',
    capY: (t) => (UI.up && UI.up(t) ? 1290 : 1120),
    poses: { rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, look: { armL: [26, -120, 'rest'], armR: [30, -132, 'rest', 'phone'] }, fumble: { armL: [40, -140, 'open'], armR: [30, -132, 'rest', 'phone'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      put('y1', 0.15, { gain: 1.0 }); c.ui1 = S.y1.end + 0.1; c.reply1 = c.ui1 + 0.49; c.mom1 = c.reply1 + 0.88;
      c.d10 = c.mom1 + 0.63; c.g1 = c.d10 + 0.35; c.g2 = c.g1 + 0.63; c.amens = [c.g2 + 0.98, c.g2 + 1.19, c.g2 + 1.4]; c.face10 = c.amens[2] + 0.42;
      c.d100 = c.face10 + 0.56; c.a100 = c.d100 + 0.32; c.x2 = c.a100 + 0.32; at(c.x2 + 0.2); put('v0', 0, { gain: 0.9 }); put('v1', 0.2, { gain: 1.1 }); c.fumble = S.v1.words[5]?.t ?? (S.v1.at + 2.2);
      c.d1000 = S.v1.end + 0.56; at(c.d1000 + 0.35); put('y2', 0, { gain: 1.0 }); c.a1000 = S.y2.end + 0.2; c.drag = c.a1000 + 0.42; at(c.drag + 0.39); put('v2', 0, { gain: 1.1 }); c.leave = S.v2.end + 0.3;
      c.cta = S.v2.end + 0.63;
      return c.cta + 1.68;
    },
    stages: (c) => [[0, 'DIA 1', 'primeiro áudio'], [c.d10, 'DIA 10', 'no grupo da família'], [c.d100, 'DIA 100', 'a mãe responde'], [c.d1000, 'DIA 1000', 'o áudio de 6 minutos']],
    hideChip: (t) => false,
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('room.yasmin', 'rec', X.SWEET, [0, 0.2]);
      xk('room.yasmin', S.y1.at - 0.1, 'speaking', 0.1); pk('room.yasmin', S.y1.end + 0.1, 'look', 0.3); xk('room.yasmin', c.reply1 + 0.1, X.WORRY, 0.2);
      xk('room.yasmin', c.face10 - 0.1, X.DEADPAN, 0.2); pk('room.yasmin', c.face10 - 0.1, 'facepalm', 0.3);
      pk('room.yasmin', c.d100, 'look', 0.3); xk('room.yasmin', c.d100, X.WORRY, 0.2); xk('room.yasmin', S.v0.at + 0.4, X.BLANK, 0.2);
      pk('room.yasmin', c.d1000, 'rec', 0.3); xk('room.yasmin', S.y2.at - 0.1, X.SMUG, 0.12); mv('room.yasmin', 'sway', S.y2.at, S.y2.end, { amp: 2, f: 1.2 });
      pk('room.yasmin', c.a1000, 'look', 0.3); xk('room.yasmin', S.v2.at + 1.0, X.DEADPAN, 0.3); pk('room.yasmin', c.leave, 'rest', 0.3); mv('room.yasmin', 'walk', c.leave + 0.1, c.leave + 1.3, { x0: 0, x1: -900, dir: -1, f: 2.2, lean: 3 });
      init('kitchen.mae', 'look', X.WORRY, [0, 0.6]);
      xk('kitchen.mae', c.mom1 + 0.1, X.SHOCK, 0.1); mv('kitchen.mae', 'flinch', c.mom1 + 0.1, c.mom1 + 0.5, { amp: 1 });
      pk('kitchen.mae', c.fumble - 0.2, 'fumble', 0.25); xk('kitchen.mae', c.fumble - 0.2, X.FURIOUS, 0.15); mv('kitchen.mae', 'shake', c.fumble, S.v1.end, { amp: 1.5, f: 5 });
    },
    shots({ c, S, FR }) {
      const Y = (s, ey = 880) => FR('room', 'yasmin', s, 540, ey);
      return [
        { scene: 'room', t0: 0, t1: c.mom1, f: Y(1.3, 940), f2: Y(1.6, 900) },
        { scene: 'kitchen', t0: c.mom1, t1: c.d10, f: FR('kitchen', 'mae', 1.6, 540, 880), bump: c.mom1 + 0.1, amp: 0.05 },
        { scene: 'room', t0: c.d10, t1: c.d100, f: Y(1.4, 920), creep: 0.04 },
        { scene: 'room', t0: c.d100, t1: c.x2 + 0.9, f: Y(1.4, 920), creep: 0.04 },
        { scene: 'kitchen', t0: c.x2 + 0.9, t1: c.d1000, f: FR('kitchen', 'mae', 1.5, 540, 880), creep: 0.04 },
        { scene: 'room', t0: c.d1000, t1: c.duration + 1, f: Y(1.3, 940), f2: Y(1.45, 920) },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[c.reply1 - 0.1, c.d10], [c.amens[0] - 0.1, c.face10 + 0.6], [S.v1.at - 0.1, S.v1.end + 0.4], [S.v2.at - 0.1, S.v2.end + 0.5]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.2, stages: [[0, 1], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      sfx('pop', c.ui1 + 0.1, { gain: 0.3 }); sfx('notif', c.reply1, { gain: 0.35 });
      sfx('notif', c.g1, { gain: 0.3 }); sfx('notif', c.g2, { gain: 0.3 }); for (const a of c.amens) sfx('notif', a, { gain: 0.26 });
      sfx('notif', c.a100, { gain: 0.3 }); sfx('tap', c.x2, { gain: 0.5 }); sfx('notif', c.a1000, { gain: 0.3 }); sfx('scratch', c.drag, { gain: 0.25 });
      for (const t0 of [c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
    },
    props({ front, c, S }) {
      const mk = (html) => { const n = el(front, 'div', '', html, { position: 'absolute', left: '0px', top: '0px', width: '700px', height: '860px', transformOrigin: '50% 50%' }); fade(n, 0); return n; };
      const p1 = mk(screen('Mãe ❤️', bubble('r', '🎤 0:02 · <i>Hi, mom! How was your day?</i>') + bubble('l', 'Filha, foi hackeada?? 😨<br>Liga pra mim AGORA')));
      const p2 = mk(screen('Família 🙏❤️', bubble('l', '<b style="color:#2F7F78">Mãe</b><br>🎤 0:02 <i>(encaminhada)</i>') + bubble('l', '<b style="color:#2F7F78">Mãe</b><br>Minha filha tá falando estrangeiro. Orem por ela 🙏') + bubble('l', '<b style="color:#C0392B">Tia Cida</b> Amém 🙏') + bubble('l', '<b style="color:#8A55F0">Tia Lu</b> Amém 🙏🙏') + bubble('l', '<b style="color:#E67E22">Vó</b> AMÉM')));
      const p3 = mk(screen('Mãe ❤️', audio('4:12') + `<div class="b" style="margin:24px auto 0;width:150px;padding:14px 0;border-radius:999px;background:#14241C;color:#F8C637;text-align:center;font:700 44px/1 var(--display);opacity:0">2×</div>`));
      const p4 = mk(screen('Mãe ❤️', bubble('r', "🎤 0:04 · <i>Mom, work is crazy…</i>") + audio('6:47')));
      const panels = [[p1, c.ui1, c.mom1, [c.ui1 + 0.05, c.reply1]], [p2, c.d10 + 0.25, c.face10, [c.g1, c.g2, ...c.amens]], [p3, c.d100 + 0.2, c.x2 + 0.9, [c.a100, c.x2]], [p4, c.a1000 - 0.15, S.v2.end + 0.1, [c.a1000 - 0.1, c.a1000]]];
      UI.up = (t) => panels.some(([, a, b]) => t >= a && t < b);
      return (t) => {
        for (const [p, a, b, times] of panels) {
          if (t < a - 0.01 || t > b + 0.25) { fade(p, 0); continue; }
          const k = Math.min(1.05, E.spring(clamp((t - a) / 0.35))), ko = E.in(clamp((t - b) / 0.22));
          fade(p, Math.min(1, k * 3) * (1 - ko));
          css(p, { left: 540, top: 1500 - 790 * Math.min(1, k) + 600 * ko, transform: 'translate(-50%,-50%) scale(1.08)' });
          [...p.querySelectorAll('.b')].forEach((b, i) => { const at = times[i] ?? times[times.length - 1]; const q = clamp((t - at) / 0.25); b.style.opacity = String(q); b.style.transform = `translateY(${((1 - E.out(q)) * 20).toFixed(1)}px)`; });
          if (p === p4) { const bar = p.querySelectorAll('.b')[1]; const prog = clamp((t - c.drag) / 0.45); if (bar) bar.style.setProperty('--p', `${(prog * 100).toFixed(0)}%`); }
          if (p === p3) { const bar = p.querySelectorAll('.b')[0]; const prog = clamp((t - c.x2) / 4.5); if (bar) bar.style.setProperty('--p', `${(prog * 60).toFixed(0)}%`); }
        }
      };
    },
  });
}
