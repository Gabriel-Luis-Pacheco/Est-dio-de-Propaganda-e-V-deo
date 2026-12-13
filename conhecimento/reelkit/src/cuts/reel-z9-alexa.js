// Z9 · Mãe vs assistente em inglês: "TOCA ROBERTO CARLOS" → "best free kicks"; "LIGA A LUZ" → "didn't get that";
// "igual seu pai" → "Ordering forty rolls of toilet paper." → "…Isso ela entendeu."
import { reel, place, el, css, fade, clamp } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { livingBackSVG } from './reels-scenes.js';

const SEG = {
  v1: ['z9V1', null, null, 'ALEXA! TOCA ROBERTO CARLOS!', 'mae'],
  a1: ['z9A1', null, null, 'Playing: Roberto Carlos, best free kicks.', 'alexa'],
  v2: ['z9V2', null, null, 'A-LE-XA. LI-GA. A. LUZ.', 'mae'],
  a2: ['z9A2', null, null, "Sorry, I didn't get that.", 'alexa'],
  v3: ['z9V3', null, null, 'Igual seu pai. Nunca entende nada.', 'mae'],
  a3: ['z9A3', null, null, 'Okay! Ordering forty rolls of toilet paper.', 'alexa'],
  v4: ['z9V4', null, null, '…Isso ela entendeu.', 'mae'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = { sala: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'room', chars: { mae: place('mae', 560, 1760, 3.0, D.vera) } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['a1', 'a2', 'a3']),
    hi: { mae: '#FF9BD8', alexa: '#7FE3D5' },
    names: { mae: 'Mãe', alexa: 'Assistente' },
    punch: { v1: 'ROBERTO CARLOS!', a1: 'best free kicks.', v2: 'LUZ.', a2: "didn't get that.", a3: 'toilet paper.', v4: 'entendeu.' },
    trans: { a1: 'Tocando: Roberto Carlos, gols de falta ⚽', a2: 'Desculpe, não entendi.', a3: 'Ok! Pedindo 40 rolos de papel higiênico.' }, transBig: true,
    title: 'Minha mãe usando a Alexa<br>configurada em inglês 🔊',
    question: 'Marca alguém que tem uma<br>mãe exatamente assim 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('v1', 0.0, { at: 0.05, gain: 1.2 }); put('a1', 0.1, { gain: 1.0 }); c.goal = S.a1.end + 0.05;
      at(c.goal + 0.55); put('v2', 0, { gain: 1.15 }); put('a2', 0.1, { gain: 1.0 }); put('v3', 0.15, { gain: 1.05 });
      put('a3', 0.15, { gain: 1.0 }); put('v4', 0.2, { gain: 1.1 });
      c.cta = S.v4.end + 0.3; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('sala.mae', 'openWide', X.FURIOUS, [0.6, 0], 0.25);
      xk('sala.mae', 0.05, 'speaking', 0.06); mv('sala.mae', 'lean', 0.05, S.v1.end, { rot: 5 });
      xk('sala.mae', S.a1.at + 0.6, X.BLANK, 0.15); pk('sala.mae', S.a1.at + 0.5, 'hands', 0.3);
      xk('sala.mae', S.v2.at, X.FURIOUS, 0.1); pk('sala.mae', S.v2.at, 'point', 0.2); mv('sala.mae', 'nod', S.v2.at, S.v2.end, { amp: 4, f: 1.6 });
      xk('sala.mae', S.a2.end, X.TIRED, 0.15); pk('sala.mae', S.v3.at, 'facepalm', 0.25);
      xk('sala.mae', S.a3.at + 0.9, X.SHOCK, 0.08); pk('sala.mae', S.a3.at + 0.9, 'shrink', 0.15); mv('sala.mae', 'flinch', S.a3.at + 0.9, S.a3.at + 1.4, { amp: 1.4 });
      xk('sala.mae', S.v4.at, X.DEADPAN, 0.2); pk('sala.mae', S.v4.at, 'rest', 0.3); lk('sala.mae', S.v4.at, [0, 0]); tk('sala.mae', S.v4.at, 0, 0.3);
    },
    shots({ c, S, FR }) {
      const M = (s, ey = 900) => FR('sala', 'mae', s, 540, ey);
      const SP = { s: 1.5, cx: 1110, cy: 1530 };
      return [
        { scene: 'sala', t0: 0, t1: S.a1.at - 0.05, f: M(2.0, 880), bump: 0.03, amp: 0.06 },
        { scene: 'sala', t0: S.a1.at - 0.05, t1: c.goal + 0.55, f: SP, creep: 0.04 },
        { scene: 'sala', t0: c.goal + 0.55, t1: S.a2.at - 0.05, f: M(1.7), creep: 0.05 },
        { scene: 'sala', t0: S.a2.at - 0.05, t1: S.v3.at - 0.05, f: SP },
        { scene: 'sala', t0: S.v3.at - 0.05, t1: S.a3.at - 0.05, f: M(1.9) },
        { scene: 'sala', t0: S.a3.at - 0.05, t1: S.v4.at - 0.05, f: { s: 0.9, cx: 820, cy: 1300 }, creep: 0.04 },
        { scene: 'sala', t0: S.v4.at - 0.05, t1: c.duration + 1, f: M(2.4, 880), bump: S.v4.at, amp: 0.03 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.a1.at - 0.1, c.goal + 0.55], [S.a3.at - 0.1, S.v4.end]], bpm: 108, gain: 0.2, stages: [[0, 4], [c.cta, 6]] });
      sfx('impact', 0.0, { gain: 0.4 }); sfx('whoosh', 0.0, { gain: 0.25 }); sfx('ding', S.a1.at - 0.12, { gain: 0.35 }); sfx('ding', S.a2.at - 0.12, { gain: 0.3 }); sfx('ding', S.a3.at - 0.12, { gain: 0.3 });
      sfx('whistle', c.goal, { gain: 0.3 }); sfx('sample', c.goal + 0.1, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.2, len: 0.9, fadeOut: 0.4, gain: 0.35 });
      sfx('notif', S.a3.end - 0.2, { gain: 0.35 }); sfx('crickets', S.a3.end + 0.05, { gain: 0.25 });
      sfx('sample', S.v4.end, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.38 });
    },
    props({ sceneL, front, c, S }) {
      // caixinha inteligente na mesinha (no mundo da sala) + anel azul que acende quando ela fala
      const box = el(sceneL.sala.world, 'div', '', `<div style="position:absolute;left:-70px;top:0;width:340px;height:60px;border-radius:12px;background:#8A5A3B"></div>
        <div style="position:absolute;left:30px;top:-210px;width:140px;height:210px;border-radius:30px 30px 14px 14px;background:#2A2F3A"></div>
        <div class="ring" style="position:absolute;left:30px;top:-214px;width:140px;height:26px;border-radius:14px;background:#3FA9F5;box-shadow:0 0 40px #3FA9F5;opacity:.15"></div>`, { position: 'absolute', left: '1010px', top: '1580px', width: '200px', height: '60px' });
      const ring = box.querySelector('.ring');
      const order = el(front, 'div', '', '📦 Pedido confirmado<br><span style="font-size:40px">40× papel higiênico · chega amanhã</span>', { position: 'absolute', left: '540px', top: '620px', transform: 'translate(-50%,-50%)', padding: '26px 34px', borderRadius: '30px', background: '#FFFDF7', font: '700 52px/1.25 var(--ui)', color: '#14241C', textAlign: 'center', boxShadow: '0 10px 0 rgba(0,0,0,.15)', whiteSpace: 'nowrap' });
      fade(order, 0);
      return (t) => {
        const talk = ['a1', 'a2', 'a3'].some((k) => t >= S[k].at - 0.12 && t < S[k].end + 0.1);
        css(ring, { opacity: talk ? String(0.7 + 0.3 * Math.sin(t * 18)) : '0.15' });
        fade(order, t >= S.a3.end - 0.2 && t < S.v4.at - 0.05 ? 1 : 0);
      };
    },
    hideCap: () => false,
  });
}
