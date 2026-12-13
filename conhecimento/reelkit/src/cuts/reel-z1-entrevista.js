// Z1 · "Tell me about yourself" — entrevista em inglês; o Marcos trava e fala de arroz; a recrutadora é de Osasco.
// Gancho 0–3 s: toque de chamada + close no Marcos suando + pergunta em inglês já no frame 0.
import { reel, place, bitmap, el, fade } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { officeSVG, deskFrontSVG, callSVG } from './reels-scenes.js';

const SEG = {
  h1: ['z1H1', null, null, 'So, Marcos. Tell me about yourself.', 'rh'],
  m1: ['z1M1', null, null, 'Mai neime is Marcos. Ai laike… rice.', 'marcos'],
  h2: ['z1H2', null, null, '…Rice?', 'rh'],
  m2: ['z1M2', null, null, 'Yes. Rice. Mutch rice. And bínz.', 'marcos'],
  h3: ['z1H3', null, null, 'Marcos, relaxa. Eu sou de Osasco.', 'rh'],
  m3: ['z1M3', null, null, 'Ah, graças a Deus!|Então… eu gosto de arroz mesmo.', 'marcos'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    office: { svg: () => officeSVG(), w: 1440, h: 2400, amb: 'room', chars: { marcos: place('marcos', 720, 1760, 2.7, D.malik) } },
    call: { svg: callSVG, w: 1440, h: 2400, amb: 'hush', chars: { rh: place('rh', 720, 1760, 3.3, D.nia) } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['h1', 'h2']),
    hi: { rh: '#FF9BD8', marcos: '#F8C637' },
    names: { rh: 'Recrutadora', marcos: 'Marcos' },
    punch: { m1: 'rice.', h2: '…Rice?', m2: 'bínz.', h3: 'Osasco.', m3: 'arroz mesmo.' },
    trans: { h1: 'Então, Marcos. Fale de você.', h2: '…Arroz?' }, transBig: true,
    title: 'Quando a vaga pede<br>"inglês fluente" 💀',
    question: 'Marca aquele amigo que<br>"tem inglês avançado" no currículo 👀',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('h1', 0.0, { gain: 1.05 }); put('m1', 0.12, { gain: 1.1 }); c.rice = S.m1.words[S.m1.words.length - 1]?.t ?? S.m1.end - 0.4;
      put('h2', 0.1, { gain: 1.05 }); put('m2', 0.08, { gain: 1.1 });
      c.drop = S.m2.end + 0.2; at(c.drop); put('h3', 0, { gain: 1.1 }); c.osasco = S.h3.words[S.h3.words.length - 1]?.t ?? S.h3.end - 0.5;
      put('m3', 0.1, { gain: 1.1 });
      c.cta = S.m3.end + 0.3; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, mv, lk, X, c, S }) {
      init('office.marcos', 'type', X.WORRY, [0.2, 0.1]);
      mv('office.marcos', 'sweat', 0, S.m2.end); mv('office.marcos', 'shake', 0, S.h1.end, { amp: 0.8, f: 9 });
      xk('office.marcos', S.m1.at - 0.05, 'speaking', 0.1); pk('office.marcos', S.m1.at, 'explain', 0.25);
      xk('office.marcos', c.rice - 0.05, X.SMUG, 0.1); pk('office.marcos', c.rice, 'thumb', 0.2);
      xk('office.marcos', S.h2.at, X.BLANK, 0.1); pk('office.marcos', S.m2.at, 'openWide', 0.25); xk('office.marcos', S.m2.at, 'excited', 0.1); mv('office.marcos', 'nod', S.m2.at, S.m2.end, { amp: 3, f: 3 });
      xk('office.marcos', c.osasco + 0.05, X.SHOCK, 0.06); pk('office.marcos', c.osasco, 'shrink', 0.15); mv('office.marcos', 'flinch', c.osasco, c.osasco + 0.5, { amp: 1.4 });
      xk('office.marcos', S.m3.at, X.BLISS, 0.15); pk('office.marcos', S.m3.at, 'pray', 0.25); mv('office.marcos', 'lean', S.m3.at, S.m3.end + 1.5, { rot: -5 });
      init('call.rh', 'hands', X.SWEET, [0, 0.1]);
      xk('call.rh', S.h1.at, 'speaking', 0.1); xk('call.rh', S.m1.end, X.BLANK, 0.15); xk('call.rh', S.m2.end - 0.4, X.DEADPAN, 0.2);
      pk('call.rh', S.h3.at, 'facepalm', 0.25); xk('call.rh', S.h3.at, X.TIRED, 0.15); pk('call.rh', S.m3.at, 'hands', 0.3);
    },
    shots({ c, S, FR }) {
      const M = (s, ey = 900) => FR('office', 'marcos', s, 540, ey), R = (s) => FR('call', 'rh', s, 540, 900);
      return [
        { scene: 'office', t0: 0, t1: S.m1.at - 0.05, f: M(2.1, 880), f2: M(2.35, 870), bump: 0.02, amp: 0.05 },
        { scene: 'office', t0: S.m1.at - 0.05, t1: S.h2.at - 0.05, f: M(1.7, 900), bump: c.rice, amp: 0.05 },
        { scene: 'call', t0: S.h2.at - 0.05, t1: S.m2.at - 0.05, f: R(2.1), bump: S.h2.at, amp: 0.04 },
        { scene: 'office', t0: S.m2.at - 0.05, t1: c.drop, f: M(1.8, 900), creep: 0.06 },
        { scene: 'call', t0: c.drop, t1: S.m3.at - 0.05, f: R(1.8), f2: R(2.05) },
        { scene: 'office', t0: S.m3.at - 0.05, t1: c.duration + 1, f: M(2.0, 880), shake: S.m3.at, bump: S.m3.at, amp: 0.05 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.h2.at - 0.05, S.h2.end + 0.1], [c.drop - 0.05, S.h3.end]], bpm: 108, gain: 0.2, stages: [[0, 3], [S.m2.at, 4], [c.cta, 6]] });
      sfx('ding', 0.0, { gain: 0.45 }); sfx('notif', 0.12, { gain: 0.3 });
      sfx('boing', c.rice + 0.1, { gain: 0.25 }); sfx('crickets', S.h2.end + 0.02, { gain: 0.3 });
      sfx('scratch', c.drop - 0.05, { gain: 0.3 }); sfx('impact', c.osasco + 0.05, { gain: 0.35 });
      sfx('sample', S.m3.end - 0.4, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.38 });
    },
    props({ sceneL, front, c }) {
      const desk = el(sceneL.office.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1390px', width: '1440px', height: '900px' });
      bitmap(deskFrontSVG(), 1440, 900, 0.8).then((u) => { desk.src = u; });
      const ui = el(front, 'div', '', `<div style="position:absolute;inset:40px;border-radius:44px;border:10px solid rgba(255,255,255,.85)"></div>
        <div style="position:absolute;left:80px;top:470px;padding:12px 26px;border-radius:20px;background:rgba(20,36,28,.78);color:#fff;font:700 40px/1 var(--ui)">🔴 Entrevista · Vaga Sênior</div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      fade(ui, 0);
      return (t, key) => { fade(ui, key === 'call' ? 1 : 0); };
    },
    hideCap: () => false,
  });
}
