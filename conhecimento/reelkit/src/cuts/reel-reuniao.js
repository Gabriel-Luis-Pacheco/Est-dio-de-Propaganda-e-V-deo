// R3 · "E se você tivesse reunião em inglês todo dia?" (Marcos). Roteiro v2 em docs/reels-dez-roteiros-v2.md.
// Regra: o home office sabota o inglês dele, até ele usar a call para fugir da tia.
import { reel, place, bitmap, el, css, fade, clamp, inv, E, bell } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { officeSVG, deskFrontSVG, callSVG, livingBackSVG, lunchFrontSVG } from './reels-scenes.js';

const SEG = {
  n0: ['r3N', 0.18, 3.0, 'E se você tivesse reunião em inglês todo dia?', 'nar'],
  h1: ['r3H1', 0.15, 2.6, 'Marcos, option A or B?', 'helena'],
  m1: ['r3M1', 0.2, 1.4, 'Yes! Totally!', 'marcos'],
  h2: ['r3H2', 0.1, 0.72, '…Okay.', 'helena'],
  h3: ['r3H3', 0.1, 1.26, 'Any questions?', 'helena'],
  m2: ['r3M2', 0.16, 1.26, 'No, everything is cle—', 'marcos'],
  j1: ['r3J1', 0.15, 2.8, 'AMOR, ACABOU O PAPEL!', 'juliana'],
  m3: ['r3M3', 0.12, 5.02, 'So, as you can see, our numbers this quarter|look really strong, and I think the next step is—', 'marcos'],
  h4: ['r3H4', 0.18, 2.02, "Marcos… you're on mute.", 'helena'],
  m4: ['r3M4', 0.15, 0.98, '…Caralho.', 'marcos'],
  v1: ['r3V1', 0.2, 1.8, 'E os filhos, Marquinhos?', 'vera'],
  m5: ['r3M5', 0.22, 2.1, 'Tá… cortando… tia.', 'marcos'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    office: { svg: () => officeSVG(), w: 1440, h: 2400, amb: 'room', chars: {
      marcos: place('marcos', 720, 1760, 2.7, D.malik),
      juliana: place('juliana', 1290, 1760, 2.4, D.june),
    } },
    call: { svg: callSVG, w: 1440, h: 2400, amb: 'hush', chars: { helena: place('helena', 720, 1760, 3.3, D.evelyn) } },
    lunch: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'murmur', chars: {
      marcos: place('marcos', 470, 1760, 2.6, D.malik),
      vera: place('vera', 1010, 1760, 3.0, D.vera),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['h1', 'm1', 'h2', 'h3', 'm2', 'm3', 'h4']),
    hi: { nar: '#F8C637', helena: '#FF9BD8', marcos: '#F8C637', juliana: '#7FE3D5', vera: '#FF9BD8' },
    names: { nar: 'Narrador', helena: 'Helena', marcos: 'Marcos', juliana: 'Juliana', vera: 'Tia Vera' },
    punch: { h2: '…Okay.', j1: 'PAPEL!', h4: 'mute.', m4: '…Caralho.', m5: 'tia.' },
    trans: { h1: 'Marcos, opção A ou B?', m1: 'Sim! Totalmente!', h2: '…Tá.', h3: 'Alguma pergunta?', m2: 'Não, está tudo cla—', h4: 'Marcos… você tá no mudo.' },
    nocap: new Set(['m3']),
    title: 'E se você tivesse<br>reunião em inglês todo dia?',
    question: 'Quem já fingiu que<br>a internet caiu? 👀',
    poses: { thumbsUp: { armL: [10, 4, 'rest'], armR: [52, -160, 'fist'] }, present: { armL: [44, -40, 'open'], armR: [70, 60, 'open'] }, frozen: { armL: [30, -70, 'open'], armR: [44, -150, 'fist'] }, fork: { armL: [26, -70, 'fist'], armR: [30, -60, 'fist'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      // DIA 1: a pergunta de A ou B
      put('h1', 0.2, { gain: 1.0 }); put('m1', 0.2, { gain: 1.1 }); c.awk = S.m1.end + 0.1; put('h2', 0.9, { gain: 1.0 });
      // DIA 10: "Any questions?" e a casa invade
      c.d10 = S.h2.end + 0.35; at(c.d10 + 0.35); put('h3', 0, { gain: 1.0 }); put('m2', 0.25, { gain: 1.1 }); at(S.m2.end - 0.12); put('j1', 0, { gain: 1.35 }); c.freeze10 = S.j1.end + 0.05;
      // DIA 100: um minuto de inglês perfeito… no mudo
      c.d100 = c.freeze10 + 0.5; at(c.d100 + 0.35); put('m3', 0, { gain: 1.0 }); put('h4', 0.35, { gain: 1.0 }); put('m4', 0.45, { gain: 1.4 });
      // DIA 1000: o almoço de domingo
      c.d1000 = S.m4.end + 0.4; at(c.d1000 + 0.23); put('v1', 0, { gain: 1.1 }); c.freeze = S.v1.end + 0.25; put('m5', 0.6, { gain: 1.1 });
      c.cta = S.m5.end + 0.5;
      return c.cta + 2.0;
    },
    stages: (c) => [[0, 'DIA 1', 'no home office'], [c.d10, 'DIA 10', 'na call'], [c.d100, 'DIA 100', 'na apresentação'], [c.d1000, 'DIA 1000', 'no almoço de domingo']],
    act({ init, pk, xk, tk, lk, mv, X, c, S, W_ }) {
      // escritório
      init('office.marcos', 'type', X.WORRY, [0, 0.2]); mv('office.marcos', 'sweat', 0.2, 2.8);
      xk('office.marcos', S.m1.at - 0.1, 'excited', 0.1); pk('office.marcos', S.m1.at - 0.12, 'thumbsUp', 0.22); mv('office.marcos', 'hop', S.m1.at - 0.15, S.m1.at + 0.4, { h: 10 });
      xk('office.marcos', c.awk + 0.25, 'smallSmile', 0.2); xk('office.marcos', S.h2.at + 0.1, X.WORRY, 0.25); pk('office.marcos', S.h2.at, 'type', 0.3); mv('office.marcos', 'sweat', S.h2.at, S.h2.end + 1);
      xk('office.marcos', S.m2.at - 0.1, X.SMUG, 0.12); pk('office.marcos', S.m2.at - 0.1, 'explain', 0.25);
      xk('office.marcos', S.j1.at + 0.05, X.SHOCK, 0.06); pk('office.marcos', S.j1.at + 0.08, 'frozen', 0.2); mv('office.marcos', 'flinch', S.j1.at + 0.05, S.j1.at + 0.5, { amp: 1.4 }); lk('office.marcos', S.j1.at + 0.05, [0.8, 0]); tk('office.marcos', S.j1.at + 0.05, 0.45, 0.2);
      xk('office.marcos', S.m3.at - 0.1, 'proud', 0.15); pk('office.marcos', S.m3.at - 0.05, 'present', 0.3); tk('office.marcos', S.m3.at - 0.1, 0, 0.3); lk('office.marcos', S.m3.at - 0.1, [0, 0]);
      pk('office.marcos', W_('m3', 8) - 0.05, 'explain', 0.3); pk('office.marcos', W_('m3', 13) - 0.05, 'present', 0.3); mv('office.marcos', 'sway', S.m3.at, S.m3.end, { amp: 2.5, f: 0.9 });
      xk('office.marcos', S.h4.at + 0.35, X.SHOCK, 0.06); pk('office.marcos', S.h4.at + 0.4, 'type', 0.3);
      xk('office.marcos', S.m4.at - 0.1, X.DEADPAN, 0.2); lk('office.marcos', S.m4.at - 0.1, [0, 0.6]);
      init('office.juliana', 'explain', 'excited', [-0.8, 0]); mv('office.juliana', 'lean', S.j1.at, S.j1.end, { rot: -6 });
      // chamada
      init('call.helena', 'rest', X.SWEET, [0, 0]);
      xk('call.helena', S.h1.at - 0.05, 'speaking', 0.1); pk('call.helena', S.h1.at, 'explain', 0.3); pk('call.helena', S.h1.end + 0.1, 'rest', 0.3);
      xk('call.helena', S.m1.at + 0.3, X.BLANK, 0.15); xk('call.helena', S.h2.at - 0.05, X.DEADPAN, 0.2);
      xk('call.helena', S.h3.at - 0.05, X.SWEET, 0.15);
      xk('call.helena', S.j1.at + 0.4, X.SHOCK, 0.06); mv('call.helena', 'flinch', S.j1.at + 0.4, S.j1.at + 0.8, { amp: 1 });
      xk('call.helena', S.m3.at + 0.6, X.BLANK, 0.2); xk('call.helena', S.h4.at - 0.05, X.SWEET, 0.15); pk('call.helena', S.h4.at, 'pointMeek', 0.3);
      // almoço
      init('lunch.marcos', 'fork', 'smallSmile', [0.6, 0], 0.25); init('lunch.vera', 'explain', 'excited', [-0.7, 0], -0.25);
      xk('lunch.vera', S.v1.at - 0.05, 'speaking', 0.1); mv('lunch.vera', 'lean', S.v1.at, S.v1.end, { rot: -5 });
      xk('lunch.marcos', c.freeze, X.BLANK, 0.02); pk('lunch.marcos', c.freeze, 'fork', 0.0, 'inOut');
      xk('lunch.vera', S.m5.end + 0.1, X.DEADPAN, 0.25); pk('lunch.vera', S.m5.end + 0.1, 'rest', 0.3);
    },
    shots({ c, S, FR }) {
      const OF = (s, ey = 960) => FR('office', 'marcos', s, 540, ey), HC = (s) => FR('call', 'helena', s, 540, 860);
      return [
        { scene: 'office', t0: 0, t1: S.h1.at - 0.05, f: OF(1.1, 1000), f2: OF(1.3, 980) },
        { scene: 'call', t0: S.h1.at - 0.05, t1: S.m1.at - 0.1, f: HC(1.35), creep: 0.04 },
        { scene: 'office', t0: S.m1.at - 0.1, t1: c.awk + 0.15, f: OF(1.6), bump: S.m1.at, amp: 0.05 },
        { scene: 'call', t0: c.awk + 0.15, t1: c.d10, f: HC(1.5), f2: HC(1.75) },
        { scene: 'call', t0: c.d10, t1: S.m2.at - 0.1, f: HC(1.3), creep: 0.03 },
        { scene: 'office', t0: S.m2.at - 0.1, t1: S.j1.at + 0.05, f: OF(1.55), creep: 0.03 },
        { scene: 'office', t0: S.j1.at + 0.05, t1: S.j1.end - 0.4, f: { s: 0.95, cx: 900, cy: 1380 }, shake: S.j1.at + 0.1 },
        { scene: 'call', t0: S.j1.end - 0.4, t1: c.d100, f: HC(1.6), creep: 0.05 },
        { scene: 'office', t0: c.d100, t1: S.h4.at - 0.05, f: OF(1.3, 900), f2: OF(1.5, 880) },
        { scene: 'call', t0: S.h4.at - 0.05, t1: S.m4.at - 0.15, f: HC(1.5), creep: 0.04 },
        { scene: 'office', t0: S.m4.at - 0.15, t1: c.d1000, f: OF(1.9, 860), bump: S.m4.at, amp: 0.04 },
        { scene: 'lunch', t0: c.d1000, t1: S.v1.end + 0.1, f: { s: 1.0, cx: 740, cy: 1300 }, f2: { s: 1.12, cx: 860, cy: 1280 } },
        { scene: 'lunch', t0: S.v1.end + 0.1, t1: S.m5.end + 0.5, f: FR('lunch', 'marcos', 1.7, 540, 860), creep: 0.02 },
        { scene: 'lunch', t0: S.m5.end + 0.5, t1: c.duration + 1, f: { s: 1.0, cx: 740, cy: 1300 }, f2: { s: 1.06, cx: 740, cy: 1300 } },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[S.m1.end, S.h2.end + 0.2], [S.j1.at - 0.05, c.d100 - 0.2], [S.h4.at - 0.2, S.m4.end + 0.5], [c.freeze - 0.1, S.m5.end + 0.4]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.22, stages: [[0, 1], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      sfx('notif', S.h1.at - 0.25, { gain: 0.3 });
      for (const t0 of [c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.14 });
      sfx('crickets', c.awk + 0.05, { gain: 0.5 });
      sfx('buzz', c.freeze, { gain: 0.3 });
      sfx('sample', S.m5.end + 0.15, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 1.8, fadeOut: 0.7, gain: 0.45 });
    },
    props({ wEl, sceneL, c, S, front, sticker }) {
      // mesa com o notebook na frente do Marcos; mesa do almoço; moldura da chamada; ícone do mudo
      const desk = el(sceneL.office.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1390px', width: '1440px', height: '900px' });
      bitmap(deskFrontSVG(), 1440, 900, 0.8).then((u) => { desk.src = u; });
      const lunch = el(sceneL.lunch.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1450px', width: '1440px', height: '700px' });
      bitmap(lunchFrontSVG(), 1440, 700, 0.8).then((u) => { lunch.src = u; });
      const callUI = el(front, 'div', '', `<div style="position:absolute;inset:40px;border-radius:44px;border:10px solid rgba(255,255,255,.85);box-shadow:inset 0 0 0 4px rgba(0,0,0,.15)"></div>
        <div style="position:absolute;left:80px;bottom:330px;padding:12px 26px;border-radius:20px;background:rgba(20,36,28,.78);color:#fff;font:700 40px/1 var(--ui)">Helena · Head of Sales</div>
        <div style="position:absolute;right:80px;top:300px;width:230px;height:300px;border-radius:26px;background:#3A4256;border:6px solid #fff;overflow:hidden"><div style="position:absolute;left:0;right:0;bottom:0;height:70%;background:radial-gradient(circle at 50% 30%,#7B4A31 0 22%,transparent 23%),radial-gradient(ellipse at 50% 100%,#2A3E7A 0 45%,transparent 46%)"></div><div style="position:absolute;left:10px;bottom:10px;font:700 24px/1 var(--ui);color:#fff">Marcos</div></div>`, { position: 'absolute', inset: '0px' });
      fade(callUI, 0);
      const mute = el(front, 'div', '', '<div style="display:flex;align-items:center;gap:16px;padding:18px 30px;border-radius:999px;background:#E2503A;color:#fff;font:700 46px/1 var(--display);box-shadow:0 10px 26px rgba(0,0,0,.35)">🔇 mudo</div>', { position: 'absolute', left: '540px', top: '1400px', transform: 'translate(-50%,-50%)' });
      fade(mute, 0);
      const frozen = el(front, 'div', '', '<div style="padding:14px 28px;border-radius:18px;background:rgba(20,36,28,.85);color:#fff;font:700 38px/1 var(--ui)">⚠️ conexão instável</div>', { position: 'absolute', left: '540px', top: '560px', transform: 'translate(-50%,-50%)' });
      fade(frozen, 0);
      const like = el(sceneL.office.front, 'div', '', '👍', { position: 'absolute', left: '930px', top: '1060px', font: '700 170px/1 var(--display)', opacity: '0', transformOrigin: '50% 80%' });
      return (t, key) => {
        { const q = t - (S.m1.at - 0.05); css(like, { opacity: q >= 0 && q < 1.0 ? String(Math.min(1, (1 - q) * 3)) : '0', transform: `scale(${(0.4 + 0.6 * E.spring(clamp(q / 0.25))).toFixed(3)}) rotate(${(-10 + 20 * clamp(q / 0.3)).toFixed(1)}deg)` }); }
        fade(callUI, key === 'call' ? 1 : 0);
        const mOn = (key === 'office' || key === 'call') && t >= S.m3.at + 0.3 && t < S.m4.end + 0.4;
        fade(mute, mOn ? 0.55 + 0.45 * Math.abs(Math.sin(t * 5)) : 0);
        css(mute, { transform: `translate(-50%,-50%) scale(${(mOn ? 1 + 0.06 * Math.sin(t * 10) : 1).toFixed(3)})` });
        fade(frozen, key === 'lunch' && t >= c.freeze && t < S.m5.end + 0.6 ? 1 : 0);
      };
    },
    fast: (c, S) => [[S.j1.at, S.j1.at + 0.5], [S.m1.at - 0.15, S.m1.at + 0.4]],
  });
}
