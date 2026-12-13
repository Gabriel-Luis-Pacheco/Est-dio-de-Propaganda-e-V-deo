// z18 · "E se você acordasse numa cidade onde ninguém fala português?" (universo do R6, Batata City).
// Loop: abre com o Caio acordando assustado ("…Oi?") e termina com ele, já fluente, acordando em PARIS com o
// rádio gritando "BONJOUR, Paris!" — mesmo enquadramento, então o "…Oi?" do começo responde ao francês do fim.
// Virada: no dia 60 ele dá a mesma informação que não entendeu no dia 1, para um brasileiro perdido ("…Oi?").
// Propaganda escondida: treino de madrugada com o Tato (exemplo animado). O BataTalk tem francês de verdade.
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { bedroomSVG } from './reels-scenes.js';
import { streetSVG } from './dias-scenes.js';
import { blanketSVG } from './predio-scene.js';
import { withPhone, plain } from './reels-outfits.js';
import { DESIGNS } from '/character-designs.js';

const A = '/batatalk-launch-video/v8-publica/assets-reels';
const SEG = {
  c1: ['z18C1', null, null, '…Oi?', 'caio'],
  d1: ['z18D1', null, null, 'GOOD MORNING, Batata City! Seven a.m., rise and shine!', 'radio'],
  c2: ['z18C2', null, null, 'Ah, não.', 'caio'],
  c3: ['z18C3', null, null, 'Moça, onde fica o metrô?', 'caio'],
  h1: ['z18H1', null, null, "Oh! Two blocks down, left at the bakery, you can't miss it!", 'helena'],
  c4: ['z18C4', null, null, '…Valeu.', 'caio'],
  t1: ['z18T1', null, null, 'Fala comigo: "Where is the subway?"', 'tato'],
  c5: ['z18C5', null, null, 'Where is the subway… desculpa.', 'caio'],
  t2: ['z18T2', null, null, 'Sem o "desculpa", Caio.', 'tato'],
  b1: ['z18B1', null, null, 'Moço, cadê o metrô?!', 'beto'],
  c6: ['z18C6', null, null, "Two blocks down, left at the bakery, you can't miss it!", 'caio'],
  b2: ['z18B2', null, null, '…Oi?', 'beto'],
  n1: ['z18N1', null, null, 'BONJOUR, Paris! Il est sept heures!', 'radio'],
};

export async function create(ctx) {
  const caio = withPhone('cam');
  const scenes = {
    bed: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 520, 1590, 2.7, caio) } },
    street: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      caio: place('caio', 420, 1730, 3.0, caio),
      helena: place('helena', 960, 1730, 3.1, DESIGNS.evelyn, { vis: (t) => t < scenes._d60 }),
      beto: place('beto', 960, 1730, 3.1, plain('dante'), { vis: (t) => t >= scenes._d60 }),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['d1', 'h1', 'c6']),
    nocap: new Set(['t1', 't2']),
    hi: { caio: '#F8C637', radio: '#FF9BD8', helena: '#7FE3D5', tato: '#B8F27A', beto: '#FFB36B' },
    names: { caio: 'Caio', radio: 'Rádio', helena: 'Moça', tato: 'Tato', beto: 'Turista' },
    punch: { c1: '…Oi?', c2: 'não.', c4: '…Valeu.', b2: '…Oi?', n1: 'BONJOUR,' },
    trans: { d1: 'BOM DIA, Batata City! Sete da manhã, levanta!', h1: 'Ah! Duas quadras pra baixo, esquerda na padaria, não tem erro!', c6: 'Duas quadras pra baixo, esquerda na padaria, não tem erro!', n1: 'BOM DIA, Paris! São sete horas!' },
    title: 'E se você acordasse numa cidade<br>onde ninguém fala português?',
    question: '', titleY: 300,
    poses: { rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, hide: { armL: [10, 4, 'rest'], armR: [16, 40, 'rest', 'phone'] }, guide: { armL: [10, 4, 'rest'], armR: [80, -10, 'open'] } },
    timeline({ put, at, c, S }) {
      put('c1', 0, { at: 0.12, gain: 1.25 });
      put('d1', 0.08, { gain: 0.95, fx: 'phone' }); put('c2', 0.1, { gain: 1.1 }); c.titleEnd = S.c2.end + 0.05;
      c.dA = S.c2.end + 0.3; at(c.dA + 0.3); put('c3', 0, { gain: 1.0 }); put('h1', 0.1, { gain: 1.0 }); put('c4', 0.15, { gain: 1.15 });
      c.wrong = S.c4.end + 0.05; c.dB = c.wrong + 1.0; c.app = c.dB + 0.12; at(c.dB + 0.3);
      put('t1', 0, { gain: 1.0, fx: 'phone' }); put('c5', 0.15, { gain: 1.0 }); put('t2', 0.15, { gain: 1.05, fx: 'phone' });
      c.dC = S.t2.end + 0.35; scenes._d60 = c.dC; at(c.dC + 0.3); put('b1', 0, { gain: 1.05 }); put('c6', 0.1, { gain: 1.05 }); put('b2', 0.2, { gain: 1.25 });
      c.real = S.b2.end + 0.1; c.night = c.real + 0.9; at(c.night + 0.85); put('n1', 0, { gain: 1.1, fx: 'phone' });
      c.jolt = S.n1.at + 0.06; c.end = S.n1.end + 0.3; c.cta = S.n1.end - 0.15;
      return c.end;
    },
    stages: (c) => [[c.dA, 'DIA 1', 'procurando o metrô'], [c.dB, 'DIA 2', '2h da manhã'], [c.dC, 'DIA 60', 'mesma esquina'], [c.night, 'DIA 61', 'mudou de cidade']],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      // cama: começa e termina no mesmo susto (sentado, olho arregalado)
      const JOLT = { eyes: { open: 1.25, pupil: 0.42 }, brows: { y: -0.8, rot: 10 }, mouth: { t: 'open', open: 0.5, w: 0.8 } };
      init('bed.caio', 'rest', JOLT, [0, 0], 0);
      lk('bed.caio', S.d1.at + 0.1, [0.9, 0.4]); xk('bed.caio', S.d1.at + 0.6, X.BLANK, 0.15);
      xk('bed.caio', S.c2.at - 0.05, X.TIRED, 0.15); tk('bed.caio', S.c2.at, -0.2, 0.3); mv('bed.caio', 'sleep', S.c2.at + 0.2, c.dA);
      pk('bed.caio', c.dB, 'rec', 0.2); xk('bed.caio', c.dB, X.WORRY, 0.12); tk('bed.caio', c.dB, 0, 0.2); lk('bed.caio', c.dB, [0.5, -0.3]);
      xk('bed.caio', S.c5.end - 0.8, 'embarrassed', 0.12); xk('bed.caio', S.t2.at + 0.4, 'laugh', 0.15); mv('bed.caio', 'shake', S.t2.at + 0.4, S.t2.end + 0.2, { amp: 2, f: 7 });
      pk('bed.caio', c.night, 'rest', 0.25); xk('bed.caio', c.night, X.SMUG, 0.15); lk('bed.caio', c.night, [0, 0]);
      xk('bed.caio', c.night + 0.45, X.ASLEEP, 0.3); tk('bed.caio', c.night + 0.45, -0.2, 0.4); mv('bed.caio', 'sleep', c.night + 0.6, c.jolt);
      xk('bed.caio', c.jolt, JOLT, 0.05); tk('bed.caio', c.jolt, 0, 0.08); lk('bed.caio', c.jolt, [0, 0]); mv('bed.caio', 'hop', c.jolt, c.jolt + 0.35, { h: 40 });
      // rua, dia 1: ela explica rápido, ele finge que entendeu e vai pro lado errado
      init('street.caio', 'hide', X.SWEET, [0.7, 0], 0.3); init('street.helena', 'rest', X.SWEET, [-0.7, 0], -0.3);
      xk('street.helena', S.h1.at - 0.05, 'speaking', 0.1); pk('street.helena', S.h1.at + 0.2, 'point', 0.25); mv('street.helena', 'nod', S.h1.at, S.h1.end, { amp: 3, f: 3 });
      xk('street.caio', S.h1.at + 0.6, X.BLANK, 0.12); xk('street.caio', S.c4.at - 0.05, X.SMUG, 0.12);
      mv('street.caio', 'walk', c.wrong, c.dB, { x0: 0, x1: -700, dir: -1, f: 2.4 });
      xk('street.helena', c.wrong + 0.2, X.SHOCK, 0.1); pk('street.helena', c.wrong + 0.2, 'armsOut', 0.2);
      // rua, dia 60: ele vira a moça
      init('street.beto', 'rest', X.WORRY, [-0.7, 0], -0.3);
      xk('street.beto', S.b1.at - 0.05, 'speaking', 0.1); mv('street.beto', 'lean', S.b1.at, S.b1.end, { rot: -5 });
      mv('street.caio', 'walk', c.dC, c.dC + 0.5, { x0: 280, x1: 700, dir: 1, f: 2.4 }); xk('street.caio', c.dC, X.SWEET, 0.15); pk('street.caio', S.c6.at + 0.2, 'guide', 0.25); mv('street.caio', 'nod', S.c6.at, S.c6.end, { amp: 3, f: 3 });
      xk('street.beto', S.c6.at + 0.6, X.BLANK, 0.12);
      xk('street.caio', c.real, X.SHOCK, 0.08); pk('street.caio', c.real, 'rest', 0.2); xk('street.caio', c.real + 0.4, 'laugh', 0.15); mv('street.caio', 'shake', c.real + 0.4, c.night, { amp: 2, f: 7 });
    },
    shots({ c, S, FR }) {
      const B = FR('bed', 'caio', 1.55, 540, 1020);
      return [
        { scene: 'bed', t0: -0.01, t1: S.d1.at - 0.05, f: B },
        { scene: 'bed', t0: S.d1.at - 0.05, t1: c.dA, f: { s: 0.95, cx: 900, cy: 1300 }, bump: S.d1.at, amp: 0.04, creep: 0.03 },
        { scene: 'street', t0: c.dA, t1: S.c4.at - 0.05, f: { s: 1.0, cx: 720, cy: 1300 }, f2: { s: 1.08, cx: 700, cy: 1290 } },
        { scene: 'street', t0: S.c4.at - 0.05, t1: c.wrong, f: FR('street', 'caio', 1.6, 540, 900) },
        { scene: 'street', t0: c.wrong, t1: c.dB, f: { s: 0.95, cx: 640, cy: 1300 } },
        { scene: 'bed', t0: c.dB, t1: c.dC, f: FR('bed', 'caio', 1.25, 400, 1000), creep: 0.04 },
        { scene: 'street', t0: c.dC, t1: S.b2.at - 0.05, f: { s: 1.0, cx: 720, cy: 1300 }, f2: { s: 1.08, cx: 700, cy: 1290 } },
        { scene: 'street', t0: S.b2.at - 0.05, t1: c.real, f: FR('street', 'beto', 1.6, 540, 900), bump: S.b2.at, amp: 0.04 },
        { scene: 'street', t0: c.real, t1: c.night, f: FR('street', 'caio', 1.5, 540, 900) },
        { scene: 'bed', t0: c.night, t1: c.jolt, f: { s: 1.2, cx: 760, cy: 1200 }, f2: { s: 1.45, cx: 640, cy: 1150 } },
        { scene: 'bed', t0: c.jolt, t1: c.end + 1, f: B, bump: c.jolt, amp: 0.06 },
      ];
    },
    audio({ A: AL, sfx, c, S, duration }) {
      const DROPS = [[0, S.c1.end + 0.1], [S.c2.at - 0.05, S.c2.end + 0.2], [S.c4.at - 0.1, S.c4.end + 0.3], [S.b2.at - 0.1, S.b2.end + 0.4], [c.night, duration]];
      AL.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.2, stages: [[0, 1], [c.dB, 0], [c.dC, 3], [c.night, 0]] });
      sfx('jingle', S.d1.at - 0.25, { gain: 0.35 }); sfx('jingle', S.n1.at - 0.25, { gain: 0.35 });
      for (const t0 of [c.dA, c.dB, c.dC, c.night]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
      sfx('notif', c.app, { gain: 0.3 }); sfx('impact', c.jolt, { gain: 0.3 }); sfx('crickets', c.night + 0.1, { gain: 0.16 });
      sfx('boing', c.real, { gain: 0.22 });
    },
    props({ sceneL, front, c, S }) {
      const bl = el(sceneL.bed.front, 'div', '', blanketSVG(1180, 420, '#5C6BC0'), { position: 'absolute', left: '90px', top: '1300px' });
      // rádio-relógio na mesinha (pisca quando fala)
      const radio = el(sceneL.bed.front, 'div', '', `<div style="position:relative;width:250px;height:140px;border-radius:26px;background:#E7505A;box-shadow:0 10px 0 rgba(0,0,0,.25)"><div style="position:absolute;left:18px;top:24px;width:92px;height:92px;border-radius:50%;background:#2A2340;border:8px solid #FFFDF7"></div><div id="clk" style="position:absolute;right:16px;top:30px;width:112px;height:56px;border-radius:12px;background:#14241C;color:#7FE3D5;font:700 38px/56px var(--ui);text-align:center">7:00</div></div>`, { position: 'absolute', left: '1170px', top: '1290px', transformOrigin: '50% 100%' });
      // pela janela: a cidade da vez (Paris no fim)
      const eiffel = el(sceneL.bed.back ?? sceneL.bed.front, 'div', '', `<svg width="232" height="172" viewBox="0 0 380 480" preserveAspectRatio="xMidYMid slice"><rect width="380" height="480" fill="#F7B9A0"/><circle cx="290" cy="120" r="46" fill="#FFE27A"/><path d="M190 60 L205 160 L232 300 L280 470 H240 L190 360 L140 470 H100 L148 300 L175 160z M160 230 H220 M150 300 H230" stroke="#2A2340" stroke-width="10" fill="#2A2340" fill-opacity=".9"/><rect y="430" width="380" height="50" fill="#C9708A"/></svg>`, { position: 'absolute', left: '194px', top: '534px', width: '232px', height: '172px', overflow: 'hidden', opacity: '0' });
      const dark = el(sceneL.bed.front, 'div', '', '', { position: 'absolute', left: '0', top: '0', width: '1440px', height: '2400px', background: '#0B0A26', opacity: '0', zIndex: 5 });
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="display:flex;align-items:center;gap:14px;padding:26px 28px;background:#0F3B2E"><img src="${A}/icone-512.png" style="width:64px;height:64px;border-radius:16px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:40px" onerror="this.remove()"></div>
        <div style="margin:22px 26px 0;padding:14px 18px;border-radius:18px;background:#E7F1EC;font:700 34px/1.2 var(--ui);color:#2F7F78">🚇 Na rua · conversa por voz</div>
        <div style="display:flex;align-items:flex-start;gap:16px;margin:26px 26px 0"><img src="${A}/icone-512.png" style="width:120px;height:120px;border-radius:30px;flex:none"><div id="tb" style="padding:18px 22px;border-radius:24px;background:#FFF3C4;font:700 42px/1.2 var(--ui);color:#14241C"></div></div>
        <div id="mic" style="position:absolute;left:50%;bottom:120px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:#2F7F78;display:grid;place-items:center;font-size:66px">🎙️</div>
        <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 24px/1 var(--ui);color:#8A968F">exemplo animado</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '640px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      const tb = phone.querySelector('#tb'), mic = phone.querySelector('#mic');
      return (t, key) => {
        const talk = (t >= S.d1.at && t < S.d1.end) || (t >= S.n1.at && t < S.n1.end);
        css(radio, { transform: `scale(${(talk ? 1 + 0.05 * Math.abs(Math.sin(t * 22)) : 1).toFixed(3)}) rotate(${(talk ? Math.sin(t * 40) * 2 : 0).toFixed(1)}deg)` });
        css(eiffel, { opacity: t >= c.jolt - 0.1 ? '1' : '0' });
        css(dark, { opacity: (t >= c.night + 0.5 && t < S.n1.at ? 0.55 * clamp((t - c.night - 0.5) / 0.4) : 0).toFixed(3) });
        css(bl, { opacity: '1' });
        const on = t >= c.app && t < S.t2.end + 0.2;
        if (on) { const k = Math.min(1.05, E.spring(clamp((t - c.app) / 0.35))); fade(phone, Math.min(1, k * 3)); css(phone, { left: 790, top: 1560 - 760 * Math.min(1, k), transform: 'translate(-50%,-50%) scale(.78) rotate(4deg)' }); } else fade(phone, 0);
        tb.innerHTML = t >= S.t2.at ? 'Sem o "desculpa",<br>Caio. 😅' : 'Fala comigo:<br>"Where is the<br>subway?"';
        mic.style.transform = `scale(${(t >= S.c5.at && t < S.c5.end ? 1 + 0.08 * Math.sin(t * 18) : 1).toFixed(3)})`;
      };
    },
    hideCap: (t) => false,
  });
}
