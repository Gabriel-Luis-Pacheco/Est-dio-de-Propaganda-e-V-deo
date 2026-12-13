// z17 · "Nessa cidade, o preço depende do seu inglês." Mesmo universo do R6 (Batata City, ninguém fala português).
// Loop: abre no close do Kenji cobrando "Forty croissants." e termina com um turista brasileiro pedindo
// "Me vê um café aí!" e o Kenji virando pra câmera no MESMO enquadramento — o fim pede, o começo cobra.
// Propaganda escondida: o Caio treina de madrugada com o Tato no BataTalk (exemplo animado).
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { cafeSVG, cafeCounterSVG, CAFE } from './cafe-room.js';
import { bedroomSVG } from './reels-scenes.js';
import { blanketSVG } from './predio-scene.js';
import { withPhone, plain } from './reels-outfits.js';

const A = '/batatalk-launch-video/v8-publica/assets-reels';
const SEG = {
  k1: ['z17K1', null, null, 'Forty croissants.', 'kenji'],
  c1: ['z17C1', null, null, 'QUARENTA?! Por UM café?!', 'caio'],
  t1: ['z17T1', null, null, 'Fala comigo: "Can I get a coffee, please?"', 'tato'],
  c2: ['z17C2', null, null, 'can I get a coffee… please…', 'caio'],
  t2: ['z17T2', null, null, 'Sem cara de sequestro, Caio.', 'tato'],
  c3: ['z17C3', null, null, 'Can I get a coffee, please?', 'caio'],
  k2: ['z17K2', null, null, '…Two croissants.', 'kenji'],
  c4: ['z17C4', null, null, 'And one of those too? Thank you so much, you are the best!', 'caio'],
  k3: ['z17K3', null, null, '…On the house.', 'kenji'],
  b1: ['z17B1', null, null, 'Ô moço! Me vê um café aí!', 'beto'],
};

export async function create(ctx) {
  const caio = withPhone('cam');
  const scenes = {
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      caio: place('caio', 330, 1650, 3.3, caio, { vis: (t) => t < scenes._d31 }),
      kenji: place('kenji', 830, 1631, 3.4, plain('sora')),
      beto: place('beto', 330, 1660, 3.2, plain('dante'), { vis: (t) => t >= scenes._d31 }),
    } },
    bed: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 470, 1500, 2.7, caio) } },
  };
  const KC = { s: 1.75 };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['k1', 'c2', 'c3', 'k2', 'c4', 'k3']),
    hi: { kenji: '#7FE3D5', caio: '#F8C637', tato: '#B8F27A', beto: '#FFB36B' },
    names: { kenji: 'Kenji', caio: 'Caio', tato: 'Tato', beto: 'Turista' },
    punch: { k1: 'Forty', c1: 'QUARENTA?!', t2: 'sequestro,', k2: 'Two', k3: 'house.' },
    trans: { k1: 'Quarenta croissants.', c2: 'me vê um café… por favor…', c3: 'Me vê um café, por favor?', k2: '…Dois croissants.', c4: 'E um desses também? Muito obrigado, você é demais!', k3: '…Por conta da casa.' },
    nocap: new Set(['t1', 't2']),
    title: 'Nessa cidade, o preço<br>depende do seu inglês.',
    question: '', titleY: 300,
    poses: { serve: { armL: [30, -60, 'open'], armR: [30, -60, 'open'] }, cry: { armL: [10, 4, 'rest'], armR: [44, -172, 'open'] }, rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, give: { armL: [60, -20, 'open'], armR: [60, -20, 'open'] } },
    timeline({ put, at, c, S }) {
      put('k1', 0, { at: 0.05, gain: 1.15 });
      put('c1', 0.12, { gain: 1.15 }); c.board = S.c1.end + 0.05; c.titleEnd = c.board;
      c.d2 = c.board + 1.75; at(c.d2 + 0.35); c.app = c.d2 + 0.15;
      put('t1', 0, { gain: 1.0, fx: 'phone' }); put('c2', 0.15, { gain: 1.0 }); put('t2', 0.15, { gain: 1.05, fx: 'phone' });
      c.d10 = S.t2.end + 0.35; at(c.d10 + 0.2); put('c3', 0, { gain: 1.05 }); put('k2', 0.25, { gain: 1.1 }); c.pay = S.k2.end + 0.05;
      c.d30 = c.pay + 0.75; at(c.d30 + 0.15); put('c4', 0, { gain: 1.05 }); put('k3', 0.3, { gain: 1.15 }); c.gift = S.k3.at;
      c.d31 = S.k3.end + 0.55; scenes._d31 = c.d31; at(c.d31 + 0.35); put('b1', 0, { gain: 1.1 });
      c.turn = S.b1.end + 0.05; c.end = c.turn + 0.75; c.cta = c.turn;
      return c.end;
    },
    stages: (c) => [[c.board, 'DIA 1', 'Café Central'], [c.d2, 'DIA 2', '2h da manhã'], [c.d10, 'DIA 10', 'de volta ao café'], [c.d30, 'DIA 30', ''], [c.d31, 'DIA 31', 'chega um brasileiro']],
    act({ init, pk, xk, lk, mv, X, c, S }) {
      // Kenji: começa e termina idêntico (close, cara de pôquer, olhando pra câmera)
      init('cafe.kenji', 'rest', X.DEADPAN, [0, 0], 0);
      pk('cafe.kenji', S.c1.at + 0.3, 'point', 0.25); lk('cafe.kenji', S.c1.at + 0.3, [0.9, -0.6]);
      pk('cafe.kenji', c.d10, 'serve', 0.2); xk('cafe.kenji', c.d10, X.SWEET, 0.15); lk('cafe.kenji', c.d10, [-0.7, 0]);
      xk('cafe.kenji', S.k2.at - 0.1, 'sad', 0.2); pk('cafe.kenji', S.k2.at, 'rest', 0.3);
      xk('cafe.kenji', S.c4.at + 1.0, X.SHOCK, 0.12); xk('cafe.kenji', S.k3.at - 0.1, 'sad', 0.2); pk('cafe.kenji', S.k3.at, 'give', 0.3); mv('cafe.kenji', 'sweat', S.k3.at, S.k3.end + 0.5);
      xk('cafe.kenji', c.d31, X.SWEET, 0.2); pk('cafe.kenji', c.d31, 'serve', 0.2); lk('cafe.kenji', c.d31, [-0.7, 0]);
      xk('cafe.kenji', S.b1.at + 0.7, X.BLANK, 0.08); pk('cafe.kenji', c.turn - 0.2, 'rest', 0.3);
      xk('cafe.kenji', c.turn, X.DEADPAN, 0.25); lk('cafe.kenji', c.turn, [0, 0]);
      // Caio
      init('cafe.caio', 'rest', X.SHOCK, [0.6, 0], 0.3);
      xk('cafe.caio', S.c1.at - 0.05, { eyes: { open: 1.2, pupil: 0.45 }, brows: { y: -0.7, rot: 18 }, mouth: { t: 'open', open: 1, w: 1.15 } }, 0.06); mv('cafe.caio', 'hop', S.c1.at, S.c1.at + 0.35, { h: 30 }); pk('cafe.caio', S.c1.at, 'armsOut', 0.12);
      xk('cafe.caio', c.board + 0.3, X.BLANK, 0.1); pk('cafe.caio', c.board + 0.2, 'rest', 0.3); lk('cafe.caio', c.board, [0.8, -0.7]);
      xk('cafe.caio', c.d10, X.SMUG, 0.2); lk('cafe.caio', c.d10, [0.6, 0]); pk('cafe.caio', S.c3.at, 'explain', 0.3); xk('cafe.caio', S.k2.end, 'proud', 0.15);
      xk('cafe.caio', c.d30, X.SMUG, 0.15); pk('cafe.caio', S.c4.at, 'chest', 0.3); mv('cafe.caio', 'bounce', S.c4.at, S.c4.end, { amp: 5, f: 2 });
      xk('cafe.caio', S.k3.at + 0.2, 'laugh', 0.15);
      xk('cafe.caio', S.b1.at + 0.4, X.SMUG, 0.15); lk('cafe.caio', S.b1.at + 0.4, [0.8, 0]);
      init('bed.caio', 'rec', X.WORRY, [0.3, 0.4]); xk('bed.caio', S.c2.at - 0.1, 'embarrassed', 0.12); xk('bed.caio', S.t2.at + 0.5, 'laugh', 0.15); mv('bed.caio', 'shake', S.t2.at + 0.5, S.t2.end + 0.3, { amp: 2, f: 7 });
      // Beto, o próximo brasileiro
      init('cafe.beto', 'rest', X.SWEET, [0.7, 0], 0.3); mv('cafe.beto', 'walk', c.d31, c.d31 + 0.6, { x0: -520, x1: 0, dir: 1, f: 2.4 });
      xk('cafe.beto', S.b1.at - 0.05, 'excited', 0.1); pk('cafe.beto', S.b1.at, 'cheer', 0.2); pk('cafe.beto', S.b1.end - 0.4, 'rest', 0.3);
    },
    shots({ c, S, FR }) {
      const K = FR('cafe', 'kenji', 1.75, 540, 1040), C = FR('cafe', 'caio', 1.25, 540, 900), W2 = { s: 1.12, cx: 600, cy: 1210 };
      return [
        { scene: 'cafe', t0: -0.01, t1: S.c1.at - 0.08, f: K },
        { scene: 'cafe', t0: S.c1.at - 0.08, t1: c.board, f: C, bump: S.c1.at, amp: 0.06 },
        { scene: 'cafe', t0: c.board, t1: c.d2, f: { s: 1.45, cx: 1320, cy: 860 }, bump: c.board, amp: 0.05, creep: 0.03 },
        { scene: 'bed', t0: c.d2, t1: c.d10, f: FR('bed', 'caio', 1.25, 330, 1000), creep: 0.04 },
        { scene: 'cafe', t0: c.d10, t1: S.k2.at - 0.08, f: W2, creep: 0.03 },
        { scene: 'cafe', t0: S.k2.at - 0.08, t1: c.d30, f: FR('cafe', 'kenji', 1.7, 540, 980), creep: 0.04 },
        { scene: 'cafe', t0: c.d30, t1: S.k3.at - 0.08, f: C, creep: 0.04 },
        { scene: 'cafe', t0: S.k3.at - 0.08, t1: c.d31, f: FR('cafe', 'kenji', 1.6, 540, 980), bump: S.k3.at, amp: 0.04 },
        { scene: 'cafe', t0: c.d31, t1: c.turn, f: { s: 1.05, cx: 600, cy: 1230 }, creep: 0.03 },
        { scene: 'cafe', t0: c.turn, t1: c.end + 1, f: K, bump: c.turn, amp: 0.05 },
      ];
    },
    audio({ A: AL, sfx, c, S, duration }) {
      const DROPS = [[S.k1.at - 0.05, S.k1.end + 0.1], [c.board - 0.05, c.board + 0.6], [S.t2.at - 0.1, S.t2.end + 0.3], [S.k2.at - 0.1, S.k2.end + 0.3], [S.k3.at - 0.1, S.k3.end + 0.3], [c.turn - 0.1, duration]];
      AL.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 100, gain: 0.2, stages: [[0, 1], [c.d2, 0], [c.d10, 2], [c.d30, 3], [c.d31, 4]] });
      for (const t0 of [c.d2, c.d10, c.d30, c.d31]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
      sfx('impact', c.board, { gain: 0.35 }); sfx('notif', c.app, { gain: 0.3 }); sfx('chip', c.pay, { gain: 0.3 }); sfx('pop', c.gift + 0.3, { gain: 0.3 });
      sfx('tap', S.b1.at + 0.15, { gain: 0.5 }); sfx('whoosh', c.turn - 0.05, { gain: 0.15 });
      sfx('sample', S.k3.end + 0.05, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.6, len: 0.8, fadeOut: 0.5, gain: 0.18 });
    },
    props({ sceneL, front, c, S }) {
      el(sceneL.cafe.front, 'div', '', cafeCounterSVG(), { position: 'absolute', left: '560px', top: `${1290 - 330}px`, width: '700px', height: '1000px' });
      // a lousa do cardápio (a piada inteira em 2 linhas)
      const row = (a, b, hl) => `<div class="r" style="display:flex;justify-content:space-between;gap:24px;padding:16px 22px;border-radius:14px;${hl}"><span>${a}</span><span style="white-space:nowrap">${b}</span></div>`;
      const board = el(sceneL.cafe.back ?? sceneL.cafe.front, 'div', '', `<div style="position:absolute;inset:0;border-radius:26px;background:#1F3A30;border:18px solid #8A5A3C;box-shadow:0 14px 0 rgba(0,0,0,.2)"></div>
        <div style="position:absolute;left:40px;right:40px;top:34px;text-align:center;font:700 54px/1 var(--display);color:#F8C637">CAFÉ ☕</div>
        <div id="rows" style="position:absolute;left:34px;right:34px;top:116px;font:700 40px/1.15 var(--ui);color:#FFFDF7">
        ${row('"Can I get a coffee, please?"', '2 🥐', '')}${row('"Me vê um café"', '40 🥐', '')}${row('Inglês de gente fina', 'grátis', '')}</div>`, { position: 'absolute', left: '1000px', top: '560px', width: '700px', height: '420px' });
      const rows = board.querySelectorAll('.r');
      const cup = el(sceneL.cafe.front, 'div', '', '☕🥐', { position: 'absolute', left: '700px', top: '1130px', font: '700 110px/1 var(--display)', opacity: '0', transformOrigin: '50% 100%' });
      const coin = el(sceneL.cafe.front, 'div', '', '🥐🥐', { position: 'absolute', left: '610px', top: '1140px', font: '700 80px/1 var(--display)', opacity: '0' });
      
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="display:flex;align-items:center;gap:14px;padding:26px 28px;background:#0F3B2E"><img src="${A}/icone-512.png" style="width:64px;height:64px;border-radius:16px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:40px" onerror="this.remove()"></div>
        <div style="margin:22px 26px 0;padding:14px 18px;border-radius:18px;background:#E7F1EC;font:700 34px/1.2 var(--ui);color:#2F7F78">☕ Café Central · conversa por voz</div>
        <div style="display:flex;align-items:flex-start;gap:16px;margin:26px 26px 0"><img src="${A}/icone-512.png" style="width:120px;height:120px;border-radius:30px;flex:none"><div id="tb" style="padding:18px 22px;border-radius:24px;background:#FFF3C4;font:700 42px/1.2 var(--ui);color:#14241C"></div></div>
        <div id="mic" style="position:absolute;left:50%;bottom:120px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:#2F7F78;display:grid;place-items:center;font-size:66px">🎙️</div>
        <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 24px/1 var(--ui);color:#8A968F">exemplo animado</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '640px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      const tb = phone.querySelector('#tb'), mic = phone.querySelector('#mic');
      return (t, key) => {
        // lousa: as linhas acendem na hora da piada e a do preço do Caio pisca no dia certo
        const hl = (i, on) => css(rows[i], { background: on ? 'rgba(248,198,55,.28)' : 'transparent', transform: on ? 'scale(1.04)' : 'scale(1)' });
        hl(0, t >= c.pay - 0.1 && t < c.d30); hl(1, t >= c.board && t < c.d2); hl(2, t >= c.gift && t < c.d31);
        css(coin, { opacity: t >= c.pay && t < c.d30 ? '1' : '0' });
        const gk = clamp((t - c.gift - 0.2) / 0.3);
        css(cup, { opacity: t >= c.gift + 0.2 && t < c.d31 ? '1' : '0', transform: `scale(${(0.5 + 0.5 * E.spring(gk)).toFixed(3)})` });
        const on = t >= c.app && t < S.t2.end + 0.2;
        if (on) { const k = Math.min(1.05, E.spring(clamp((t - c.app) / 0.35))); fade(phone, Math.min(1, k * 3)); css(phone, { left: 790, top: 1560 - 760 * Math.min(1, k), transform: 'translate(-50%,-50%) scale(.78) rotate(4deg)' }); } else fade(phone, 0);
        tb.innerHTML = t >= S.t2.at ? 'Sem cara de<br>sequestro, Caio. 😅' : 'Fala comigo:<br>"Can I get a<br>coffee, please?"';
        mic.style.transform = `scale(${(t >= S.c2.at && t < S.c2.end ? 1 + 0.08 * Math.sin(t * 18) : 1).toFixed(3)})`;
      };
    },
    hideCap: (t) => false,
  });
}
