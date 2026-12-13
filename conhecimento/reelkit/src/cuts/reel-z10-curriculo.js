// Z10 · "Inglês fluente" no currículo: o sobrinho sopra as respostas escondido… até a reunião ficar séria.
import { reel, place, bitmap, el, fade } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { officeSVG, deskFrontSVG, callSVG } from './reels-scenes.js';

const SEG = {
  s1: ['z10S1', null, null, 'Hi Roberto! How was your weekend?', 'chefe'],
  c1: ['z10C1', null, null, 'Fala que foi bom…', 'sobrinho'],
  b1: ['z10B1', null, null, 'It uás gúdi.', 'roberto'],
  s2: ['z10S2', null, null, 'Great! So, on the Q3 forecast,|are we aligned on the deliverables?', 'chefe'],
  c2: ['z10C2', null, null, 'Tio… eu só sei o verbo to be!', 'sobrinho'],
  b2: ['z10B2', null, null, 'Ai… internét… béd… tchau!', 'roberto'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    office: { svg: () => officeSVG(), w: 1440, h: 2400, amb: 'room', chars: { roberto: place('roberto', 720, 1760, 2.7, D.gus) } },
    sob: { svg: () => officeSVG(), w: 1440, h: 2400, amb: 'hush', blur: 3, chars: { sobrinho: place('sobrinho', 720, 1760, 3.0, D.cam) } },
    call: { svg: callSVG, w: 1440, h: 2400, amb: 'hush', chars: { chefe: place('chefe', 720, 1760, 3.3, D.priya) } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['s1', 's2']),
    hi: { chefe: '#7FE3D5', sobrinho: '#D3B4FF', roberto: '#F8C637' },
    names: { chefe: 'Chefe', sobrinho: 'Sobrinho', roberto: 'Roberto' },
    punch: { c1: 'bom…', b1: 'gúdi.', s2: 'deliverables?', c2: 'verbo to be!', b2: 'tchau!' },
    trans: { s1: 'Oi Roberto! Como foi o fim de semana?', s2: 'Ótimo! E as entregas do trimestre, alinhadas?' }, transBig: true,
    title: 'Quando você colocou<br>"inglês fluente" no currículo 💼',
    question: 'Marca quem precisa de um<br>sobrinho embaixo da mesa 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('s1', 0.0, { at: 0.12, gain: 1.05 }); put('c1', 0.06, { gain: 1.0 }); put('b1', 0.05, { gain: 1.15 });
      put('s2', 0.15, { gain: 1.05 }); c.jargon = S.s2.words[6]?.t ?? S.s2.at + 2;
      put('c2', 0.1, { gain: 1.1 }); put('b2', 0.1, { gain: 1.15 });
      c.hang = S.b2.end - 0.15; c.cta = c.hang + 0.9; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, mv, lk, tk, X, c, S }) {
      init('office.roberto', 'type', X.WORRY, [0, 0.1]);
      mv('office.roberto', 'sweat', 0, c.duration);
      lk('office.roberto', S.c1.at, [0.5, 0.7]); tk('office.roberto', S.c1.at, 0.25, 0.2);
      lk('office.roberto', S.b1.at - 0.05, [0, 0.1]); tk('office.roberto', S.b1.at, 0, 0.2); xk('office.roberto', S.b1.at, X.SMUG, 0.1); pk('office.roberto', S.b1.at, 'thumb', 0.2);
      xk('office.roberto', c.jargon, X.SHOCK, 0.08); pk('office.roberto', c.jargon, 'shrink', 0.15); mv('office.roberto', 'shake', c.jargon, S.s2.end, { amp: 1.2, f: 8 });
      lk('office.roberto', S.c2.at, [0.5, 0.7]); xk('office.roberto', S.c2.end, X.BLANK, 0.1);
      pk('office.roberto', S.b2.at, 'explain', 0.2); xk('office.roberto', S.b2.at, 'speaking', 0.1); mv('office.roberto', 'shake', S.b2.at, S.b2.end, { amp: 2.4, f: 11 });
      pk('office.roberto', c.hang, 'cheer', 0.2); xk('office.roberto', c.hang, X.BLISS, 0.1);
      init('sob.sobrinho', 'hands', X.SMUG, [-0.3, -0.5], -0.2);
      xk('sob.sobrinho', S.c1.at, 'speaking', 0.08); pk('sob.sobrinho', S.c1.at, 'point', 0.2);
      xk('sob.sobrinho', S.c2.at, X.WORRY, 0.08); pk('sob.sobrinho', S.c2.at, 'pray', 0.2); mv('sob.sobrinho', 'shake', S.c2.at, S.c2.end, { amp: 1.4, f: 7 });
      init('call.chefe', 'hands', X.SWEET, [0, 0.1]);
      xk('call.chefe', S.s2.at, 'speaking', 0.1); pk('call.chefe', S.s2.at, 'explain', 0.25);
      xk('call.chefe', S.b2.at + 0.3, X.BLANK, 0.15);
    },
    shots({ c, S, FR }) {
      const R = (s, ey = 900) => FR('office', 'roberto', s, 540, ey), N = (s) => FR('sob', 'sobrinho', s, 540, 900), C = (s) => FR('call', 'chefe', s, 540, 900);
      return [
        { scene: 'call', t0: 0, t1: S.c1.at - 0.05, f: C(1.9), f2: C(2.1), bump: 0.03, amp: 0.05 },
        { scene: 'sob', t0: S.c1.at - 0.05, t1: S.b1.at - 0.03, f: N(2.4), bump: S.c1.at, amp: 0.04 },
        { scene: 'office', t0: S.b1.at - 0.03, t1: S.s2.at - 0.05, f: R(2.0, 880), bump: S.b1.at, amp: 0.05 },
        { scene: 'call', t0: S.s2.at - 0.05, t1: c.jargon - 0.05, f: C(1.8), creep: 0.05 },
        { scene: 'office', t0: c.jargon - 0.05, t1: S.c2.at - 0.05, f: R(2.5, 870), shake: c.jargon },
        { scene: 'sob', t0: S.c2.at - 0.05, t1: S.b2.at - 0.05, f: N(2.6), bump: S.c2.at, amp: 0.06 },
        { scene: 'office', t0: S.b2.at - 0.05, t1: c.hang, f: R(2.1, 880), shake: S.b2.at },
        { scene: 'office', t0: c.hang, t1: c.duration + 1, f: R(1.5, 920), bump: c.hang, amp: 0.05 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.jargon - 0.05, S.c2.end + 0.1]], bpm: 112, gain: 0.2, stages: [[0, 3], [S.b2.at, 5], [c.cta, 6]] });
      sfx('ding', 0.0, { gain: 0.45 }); sfx('notif', 0.1, { gain: 0.3 });
      sfx('boing', S.b1.end - 0.1, { gain: 0.25 }); sfx('impact', c.jargon, { gain: 0.35 });
      sfx('crickets', S.s2.end + 0.02, { gain: 0.25 });
      for (let i = 0; i < 5; i++) sfx('crackle', S.b2.at + i * 0.45, { gain: 0.25, len: 0.3 });
      sfx('doorshut', c.hang, { gain: 0.35 });
      sfx('sample', c.hang + 0.15, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.38 });
    },
    props({ sceneL, front, c, S }) {
      { const desk = el(sceneL.office.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1390px', width: '1440px', height: '900px' }); bitmap(deskFrontSVG(), 1440, 900, 0.8).then((u) => { desk.src = u; }); }
      const under = el(front, 'div', '', `<div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 60%,rgba(10,8,6,.1),rgba(10,8,6,.55))"></div>
          <div style="position:absolute;left:0;right:0;top:0;height:330px;background:linear-gradient(180deg,#2E2016,#5A3F2C)"></div>
          <div style="position:absolute;left:0;right:0;top:330px;height:34px;background:#21160F"></div>
          <div style="position:absolute;left:0;top:330px;width:80px;height:1590px;background:linear-gradient(90deg,#2E2016,#4A3424)"></div>
          <div style="position:absolute;right:0;top:330px;width:80px;height:1590px;background:linear-gradient(270deg,#2E2016,#4A3424)"></div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      const ui = el(front, 'div', '', `<div style="position:absolute;inset:40px;border-radius:44px;border:10px solid rgba(255,255,255,.85)"></div>
        <div style="position:absolute;left:80px;top:470px;padding:12px 26px;border-radius:20px;background:rgba(20,36,28,.78);color:#fff;font:700 40px/1 var(--ui)">🔴 Weekly sync · Global Team</div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      const hide = el(front, 'div', '', '🤫 embaixo da mesa', { position: 'absolute', left: '110px', top: '400px', padding: '12px 26px', borderRadius: '20px', background: 'rgba(20,36,28,.78)', color: '#fff', font: '700 40px/1 var(--ui)' });
      const end = el(front, 'div', '', '📵 Roberto saiu da reunião', { position: 'absolute', left: '540px', top: '700px', transform: 'translate(-50%,-50%)', padding: '22px 34px', borderRadius: '26px', background: '#FFFDF7', color: '#14241C', font: '700 50px/1 var(--ui)', whiteSpace: 'nowrap' });
      fade(ui, 0); fade(hide, 0); fade(under, 0); fade(end, 0);
      return (t, key) => { fade(ui, key === 'call' ? 1 : 0); fade(hide, key === 'sob' ? 1 : 0); fade(under, key === 'sob' ? 1 : 0); fade(end, t >= c.hang && t < c.cta ? 1 : 0); };
    },
    hideCap: () => false,
  });
}
