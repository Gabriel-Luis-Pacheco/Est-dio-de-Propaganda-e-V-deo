// R6 · "E se você morasse numa cidade onde ninguém fala português?" (Caio em Batata City). Propaganda escondida:
// ele treina escondido no BataTalk (exemplo animado: conversa por voz com personagens, o Tato ajudando em português)
// e vira o único bilíngue da cidade. Sem preço, sem promessa de fluência ou prazo; ícone e assinatura atuais (11/16).
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { cafeSVG, cafeCounterSVG, CAFE } from './cafe-room.js';
import { toiletSVG } from './dias10-scenes.js';
import { streetSVG } from './dias-scenes.js';
import { withPhone, plain } from './reels-outfits.js';
import { DESIGNS } from '/character-designs.js';

const A = '/batatalk-launch-video/v8-publica/assets-reels';
const SEG = {
  n0: ['r6N', 0.18, 3.4, 'E se você morasse numa cidade onde ninguém fala português?', 'nar'],
  k0: ['r6K0', 0.2, 1.85, 'Hi! What can I get you?', 'kenji'],
  c1: ['r6C1', 0.12, 0.65, '…Oi?', 'caio'],
  c2: ['r6C2', 0.15, 1.1, 'Caralho.', 'caio'],
  t1: ['r6T1', 0.15, 2.65, 'Fala comigo: "Can I get a coffee?"', 'tato'],
  c3: ['r6C3', 0.12, 1.9, 'can I get a coffee…', 'caio'],
  t2: ['r6T2', 0.06, 1.9, 'Mais alto, que o Kenji é surdo.', 'tato'],
  c4: ['r6C4', 0.28, 1.78, 'Can I get a coffee, please?', 'caio'],
  k2: ['r6K2', 0.12, 1.02, '…Finally.', 'kenji'],
  b1: ['r6B1', 0.08, 1.88, 'Moço, cadê o banheiro?', 'beto'],
  c5: ['r6C5', 0.1, 1.72, 'Deixa comigo.', 'caio'],
  h1: ['r6H1', 0.2, 1.72, "What's your secret?", 'helena'],
  c6: ['r6C6', 0.14, 0.8, '…Talent.', 'caio'],
  t3: ['r6T3', 0.15, 1.0, 'Talento, é?', 'tato'],
};

export async function create(ctx) {
  const caio = withPhone('cam');
  const scenes = {
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      caio: place('caio', 330, 1650, 3.3, caio),
      kenji: place('kenji', 830, 1631, 3.4, plain('sora')),
      beto: place('beto', 1330, 1660, 3.0, plain('dante'), { vis: (t) => t >= scenes._d100 }),
      vera: place('vera', 1560, 1660, 3.0, plain('vera'), { vis: (t) => t >= scenes._d100 }),
    } },
    bath: { svg: toiletSVG, w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 760, 1660, 3.0, caio) } },
    street: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      queue1: place('q1', 1180, 1580, 2.0, plain('nia')), queue2: place('q2', 1330, 1560, 1.9, plain('jax')),
      caio: place('caio', 420, 1730, 3.0, caio), helena: place('helena', 960, 1730, 3.2, DESIGNS.evelyn),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['k0', 'c3', 'c4', 'k2', 'h1', 'c6']),
    hi: { nar: '#F8C637', kenji: '#7FE3D5', caio: '#F8C637', tato: '#B8F27A', beto: '#FFB36B', helena: '#FF9BD8' },
    names: { nar: 'Narrador', kenji: 'Kenji', caio: 'Caio', tato: 'Tato', beto: 'Turista', helena: 'Repórter' },
    punch: { c1: '…Oi?', c2: 'Caralho.', t2: 'surdo.', k2: '…Finally.', c5: 'comigo.', t3: 'é?' },
    trans: { k0: 'Oi! O que vai querer?', c4: 'Me vê um café, por favor?', k2: '…Finalmente.', h1: 'Qual é o seu segredo?', c6: '…Talento.' },
    title: 'E se você morasse numa cidade<br>onde ninguém fala português?',
    question: 'Qual cidade você trava? ✈️',
    poses: { hide: { armL: [10, 4, 'rest'], armR: [16, 40, 'rest', 'phone'] }, rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, serve: { armL: [30, -60, 'open'], armR: [30, -60, 'open'] }, cry: { armL: [10, 4, 'rest'], armR: [44, -172, 'open'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      put('k0', 0.15, { gain: 1.0 }); put('c1', 0.35, { gain: 1.3 }); c.point = S.c1.end + 0.25; c.pile = c.point + 0.28; at(c.pile + 0.25); put('c2', 0, { gain: 1.2 });
      c.d2 = S.c2.end + 0.38; c.app = c.d2 + 0.25; at(c.app + 0.2); put('t1', 0, { gain: 1.0, fx: 'phone' }); put('c3', 0.25, { gain: 1.0 }); put('t2', 0.3, { gain: 1.0, fx: 'phone' });
      c.d10 = S.t2.end + 0.4; at(c.d10 + 0.35); put('c4', 0, { gain: 1.0 }); put('k2', 0.5, { gain: 1.1 });
      c.d100 = S.k2.end + 0.4; scenes._d100 = c.d100; at(c.d100 + 0.23); put('b1', 0, { gain: 1.0 }); c.blank = S.b1.end + 0.05; put('c5', 0.65, { gain: 1.1 });
      c.d1000 = S.c5.end + 0.4; at(c.d1000 + 0.2); put('h1', 0, { gain: 1.0 }); put('c6', 0.3, { gain: 1.1 }); c.buzz = S.c6.end + 0.15; at(c.buzz + 0.2); put('t3', 0, { gain: 1.1, fx: 'phone' });
      c.logo = S.t3.end + 0.2; c.cta = c.logo;
      return c.cta + 2.2;
    },
    stages: (c) => [[0, 'DIA 1', 'no Café Central'], [c.d2, 'DIA 2', '2h da manhã'], [c.d10, 'DIA 10', 'de volta ao café'], [c.d100, 'DIA 100', 'chegam os brasileiros'], [c.d1000, 'DIA 1000', 'o único bilíngue']],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('cafe.caio', 'rest', X.WORRY, [0.6, 0], 0.3); mv('cafe.caio', 'walk', 0.3, 1.6, { x0: -420, x1: 0, dir: 1, f: 2.2, lean: 3 });
      init('cafe.kenji', 'serve', X.SWEET, [-0.6, 0], -0.3);
      xk('cafe.kenji', S.k0.at - 0.05, 'excited', 0.1);
      xk('cafe.caio', S.c1.at - 0.1, X.BLANK, 0.1); pk('cafe.caio', c.point, 'point', 0.3); xk('cafe.caio', c.point, X.WORRY, 0.15);
      xk('cafe.caio', c.pile + 0.1, X.SHOCK, 0.08); pk('cafe.caio', c.pile + 0.15, 'rest', 0.25); mv('cafe.caio', 'flinch', c.pile + 0.1, c.pile + 0.5, { amp: 1.2 }); xk('cafe.caio', S.c2.at - 0.1, X.DEADPAN, 0.2);
      xk('cafe.kenji', c.pile, X.SMUG, 0.2); pk('cafe.kenji', c.pile - 0.1, 'explain', 0.25);
      init('bath.caio', 'rec', X.WORRY, [0, 0.2]); xk('bath.caio', S.c3.at - 0.1, 'embarrassed', 0.12); xk('bath.caio', S.t2.at + 0.6, 'laugh', 0.15); mv('bath.caio', 'shake', S.t2.at + 0.6, S.t2.end + 0.5, { amp: 2, f: 7 });
      xk('cafe.caio', c.d10, X.SMUG, 0.2); pk('cafe.caio', c.d10, 'rest', 0.2); xk('cafe.caio', S.c4.at - 0.1, 'proud', 0.12); pk('cafe.caio', S.c4.at, 'explain', 0.3);
      xk('cafe.kenji', S.c4.at + 0.8, X.SHOCK, 0.12); xk('cafe.kenji', S.k2.at - 0.1, 'sad', 0.2); pk('cafe.kenji', S.k2.at - 0.1, 'cry', 0.3); mv('cafe.kenji', 'sweat', S.k2.at, S.k2.end + 0.8);
      init('cafe.beto', 'rest', X.WORRY, [-0.7, 0], -0.3); init('cafe.vera', 'rest', X.WORRY, [-0.7, 0], -0.3);
      mv('cafe.beto', 'walk', c.d100, c.d100 + 0.5, { x0: 500, x1: 0, dir: -1, f: 2.4 }); mv('cafe.vera', 'walk', c.d100, c.d100 + 0.6, { x0: 500, x1: 0, dir: -1, f: 2.4 });
      xk('cafe.beto', S.b1.at - 0.05, 'speaking', 0.1); mv('cafe.beto', 'lean', S.b1.at, S.b1.end, { rot: -5 });
      xk('cafe.kenji', c.blank, X.BLANK, 0.1); lk('cafe.kenji', c.blank, [0.8, 0]);
      xk('cafe.caio', S.c5.at - 0.1, X.SMUG, 0.12); pk('cafe.caio', S.c5.at, 'chest', 0.3); lk('cafe.caio', S.c5.at, [0.8, 0]);
      init('street.caio', 'hide', X.SMUG, [0.6, 0], 0.3); init('street.helena', 'mic', X.SWEET, [-0.6, 0], -0.3);
      init('street.queue1', 'rest', X.SWEET, [-0.7, 0], -0.3); init('street.queue2', 'rest', X.SWEET, [-0.7, 0], -0.3);
      xk('street.helena', S.h1.at - 0.05, 'speaking', 0.1);
      xk('street.caio', S.c6.at - 0.1, X.SMUG, 0.15); xk('street.caio', c.buzz, X.SHOCK, 0.06); mv('street.caio', 'flinch', c.buzz, c.buzz + 0.4, { amp: 1.2 }); xk('street.caio', S.t3.end + 0.05, 'embarrassed', 0.2);
    },
    shots({ c, S, FR }) {
      const CW = { s: 0.92, cx: 820, cy: 1260 };
      return [
        { scene: 'cafe', t0: 0, t1: S.k0.at - 0.05, f: CW, f2: { s: 1.0, cx: 640, cy: 1250 } },
        { scene: 'cafe', t0: S.k0.at - 0.05, t1: S.c1.at - 0.05, f: FR('cafe', 'kenji', 1.5, 540, 900), creep: 0.03 },
        { scene: 'cafe', t0: S.c1.at - 0.05, t1: c.pile, f: FR('cafe', 'caio', 1.6, 540, 900), bump: S.c1.at, amp: 0.04 },
        { scene: 'cafe', t0: c.pile, t1: c.d2, f: { s: 1.15, cx: 600, cy: 1200 }, creep: 0.04 },
        { scene: 'bath', t0: c.d2, t1: c.d10, f: FR('bath', 'caio', 1.35, 540, 960), creep: 0.04 },
        { scene: 'cafe', t0: c.d10, t1: S.k2.at - 0.1, f: { s: 1.15, cx: 600, cy: 1200 }, creep: 0.03 },
        { scene: 'cafe', t0: S.k2.at - 0.1, t1: c.d100, f: FR('cafe', 'kenji', 1.7, 540, 880), creep: 0.04 },
        { scene: 'cafe', t0: c.d100, t1: S.c5.at - 0.1, f: { s: 0.82, cx: 960, cy: 1300 }, creep: 0.03 },
        { scene: 'cafe', t0: S.c5.at - 0.1, t1: c.d1000, f: FR('cafe', 'caio', 1.6, 540, 900), creep: 0.04 },
        { scene: 'street', t0: c.d1000, t1: c.buzz, f: { s: 1.0, cx: 760, cy: 1300 }, f2: { s: 1.1, cx: 700, cy: 1280 } },
        { scene: 'street', t0: c.buzz, t1: c.duration + 1, f: FR('street', 'caio', 1.6, 540, 900), creep: 0.03 },
      ];
    },
    audio({ A: AL, sfx, c, S, duration }) {
      const DROPS = [[S.c1.at - 0.1, S.c1.end + 0.3], [S.c2.at - 0.1, S.c2.end + 0.3], [S.t2.at - 0.1, S.t2.end + 0.4], [S.k2.at - 0.1, S.k2.end + 0.4], [c.buzz - 0.1, S.t3.end + 0.3]];
      AL.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.22, stages: [[0, 1], [c.d2, 0], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      for (const t0 of [c.d2, c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
      sfx('impact', c.pile, { gain: 0.35 }); sfx('notif', c.app, { gain: 0.3 }); sfx('buzz', c.buzz, { gain: 0.35 }); sfx('chip', c.logo + 0.05, { gain: 0.3 });
      sfx('sample', S.c5.end + 0.1, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.6, len: 0.9, fadeOut: 0.5, gain: 0.25 });
    },
    props({ sceneL, front, c, S }) {
      el(sceneL.cafe.front, 'div', '', cafeCounterSVG(), { position: 'absolute', left: '560px', top: `${1290 - 330}px`, width: '700px', height: '1000px' });
      const pile = el(sceneL.cafe.front, 'div', '', '🥐🥐🥐<br>🥐🥐🥐', { position: 'absolute', left: '620px', top: '1010px', font: '700 86px/0.9 var(--display)', textAlign: 'center', opacity: '0', transformOrigin: '50% 100%' });
      const money = el(sceneL.street.front, 'div', '', '🥐🥐🥐🥐<br>🥐🥐🥐🥐🥐<br>🥐🥐🥐🥐🥐🥐', { position: 'absolute', left: '150px', top: '1450px', font: '700 64px/0.9 var(--display)', textAlign: 'center' });
      el(sceneL.street.front, 'div', '', 'TRADUÇÃO · 1 🥐', { position: 'absolute', left: '170px', top: '1350px', padding: '10px 22px', borderRadius: '14px', background: '#FFFDF7', color: '#14241C', font: '700 40px/1 var(--display)', boxShadow: '0 6px 0 rgba(0,0,0,.15)' });
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="display:flex;align-items:center;gap:14px;padding:26px 28px;background:#0F3B2E"><img src="${A}/icone-512.png" style="width:64px;height:64px;border-radius:16px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:40px" onerror="this.remove()"></div>
        <div style="margin:22px 26px 0;padding:14px 18px;border-radius:18px;background:#E7F1EC;font:700 34px/1.2 var(--ui);color:#2F7F78">☕ Café Central · conversa por voz</div>
        <div style="display:flex;align-items:flex-start;gap:16px;margin:26px 26px 0"><img src="${A}/icone-512.png" style="width:120px;height:120px;border-radius:30px;flex:none"><div id="tb" style="padding:18px 22px;border-radius:24px;background:#FFF3C4;font:700 44px/1.2 var(--ui);color:#14241C">Fala comigo:<br>"Can I get a coffee?"</div></div>
        <div id="mic" style="position:absolute;left:50%;bottom:120px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:#2F7F78;display:grid;place-items:center;font-size:66px">🎙️</div>
        <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 24px/1 var(--ui);color:#8A968F">exemplo animado</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '640px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      const tb = phone.querySelector('#tb'), mic = phone.querySelector('#mic');
      const sign = el(front, 'div', '', `<div style="display:flex;align-items:center;gap:20px;padding:16px 30px;border-radius:26px;background:rgba(15,59,46,.92)"><img src="${A}/icone-512.png" style="width:90px;height:90px;border-radius:22px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:58px"></div>`, { position: 'absolute', left: '540px', top: '1180px', transform: 'translate(-50%,-50%)' });
      fade(sign, 0);
      return (t, key) => {
        const pk = clamp((t - c.pile) / 0.3);
        css(pile, { opacity: t >= c.pile && t < c.d2 ? '1' : '0', transform: `scale(${(0.5 + 0.5 * E.spring(pk)).toFixed(3)})` });
        css(money, { opacity: key === 'street' ? '1' : '0' });
        const on = t >= c.app && t < S.t2.end + 0.2;
        if (on) { const k = Math.min(1.05, E.spring(clamp((t - c.app) / 0.35))); fade(phone, Math.min(1, k * 3)); css(phone, { left: 540, top: 1500 - 780 * Math.min(1, k), transform: 'translate(-50%,-50%) scale(1.05)' }); } else fade(phone, 0);
        if (t >= S.t2.at) tb.innerHTML = 'Mais alto, que o<br>Kenji é surdo. 😅'; else tb.innerHTML = 'Fala comigo:<br>"Can I get a coffee?"';
        mic.style.transform = `scale(${(t >= S.c3.at && t < S.c3.end ? 1 + 0.08 * Math.sin(t * 18) : 1).toFixed(3)})`;
        const sk = clamp((t - c.logo) / 0.3);
        fade(sign, t >= c.logo ? sk : 0); css(sign, { transform: `translate(-50%,-50%) scale(${(0.8 + 0.2 * E.spring(sk)).toFixed(3)})` });
      };
    },
    hideCap: (t) => false,
    fast: (c) => [[0.3, 1.6], [c.pile, c.pile + 0.4]],
  });
}
