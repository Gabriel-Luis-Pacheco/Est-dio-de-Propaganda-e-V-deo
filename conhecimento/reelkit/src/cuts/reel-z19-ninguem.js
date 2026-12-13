// z19 · "Nessa cidade, ninguém fala português." Formato "Nessa cidade…" (referências 12/12: narrador em 1ª pessoa diz a
// regra da cidade nos 2 primeiros segundos e conta a própria história; corte a cada frase, legenda karaokê).
// Caio narra: pede um café e leva 40 croissants, o metrô, a comida de gato; de madrugada treina num app com uma batata
// (exemplo animado do BataTalk); chega um ônibus de brasileiros e ele vira o único bilíngue — tradutor, guia,
// celebridade — e termina aceitando pagamento em croissant (o vídeo emenda no café).
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { cafeSVG, cafeCounterSVG, CAFE } from './cafe-room.js';
import { toiletSVG } from './dias10-scenes.js';
import { streetSVG } from './dias-scenes.js';
import { bedroomSVG, kitchenSVG } from './reels-scenes.js';
import { busSVG } from './tipos-outfits.js';
import { blanketSVG } from './predio-scene.js';
import { withPhone, plain } from './reels-outfits.js';
import { DESIGNS } from '/character-designs.js';

const A = '/batatalk-launch-video/v8-publica/assets-reels';
const SEG = {
  n1: ['z19N1', null, null, 'Nessa cidade, ninguém fala português.', 'nar'],
  n2: ['z19N2', null, null, 'Todo mundo fala inglês. Menos eu.', 'nar'],
  n3: ['z19N3', null, null, 'No primeiro dia, eu fui pedir um café.', 'nar'],
  k1: ['z17K1', null, null, 'Forty croissants.', 'kenji'],
  c1: ['z19C1b', null, null, 'QUARENTA?! Eu pedi UM café!', 'caio'],
  n4: ['z19N4b', null, null, 'Eu não sabia explicar em inglês. Então eu levei os quarenta.', 'nar'],
  n5: ['z19N5', null, null, 'Aí eu perguntei pra uma moça onde ficava o metrô.', 'nar'],
  h1: ['z18H1', null, null, "Oh! Two blocks down, left at the bakery, you can't miss it!", 'helena'],
  c2: ['z19C2', null, null, '…Valeu.', 'caio'],
  n6: ['z19N6', null, null, 'Andei duas horas. Pro lado errado.', 'nar'],
  n7: ['z19N7b', null, null, 'No mercado, eu comprei comida de gato achando que era atum. E comi.', 'nar'],
  n8: ['z19N8', null, null, 'Até que, numa madrugada, eu baixei um app… com uma batata.', 'nar'],
  t1: ['z17T1', null, null, 'Fala comigo: "Can I get a coffee, please?"', 'tato'],
  c3: ['z19C3', null, null, 'can I get a coffee… please…', 'caio'],
  t2: ['z17T2', null, null, 'Sem cara de sequestro, Caio.', 'tato'],
  n9: ['z19N9', null, null, 'Treinei no banheiro. No ônibus. Na fila do pão.', 'nar'],
  n10: ['z19N10', null, null, 'Um mês depois, eu voltei no café.', 'nar'],
  c4: ['z19C4', null, null, 'Can I get a coffee, please?', 'caio'],
  k2: ['z19K3', null, null, 'Sure! One coffee.', 'kenji'],
  n11: ['z19N11b', null, null, 'Um café. Só um café. Eu quase chorei.', 'nar'],
  n12: ['z19N12', null, null, 'Aí chegou um ônibus. Lotado de brasileiro.', 'nar'],
  b1: ['z18B1', null, null, 'Moço, cadê o metrô?!', 'beto'],
  n13: ['z19N13', null, null, 'E eu era o único que falava as duas línguas.', 'nar'],
  n14: ['z19N14', null, null, 'Virei tradutor. Depois guia. Depois celebridade.', 'nar'],
  h2: ['r6H1', null, null, "What's your secret?", 'helena'],
  c6: ['z19C6', null, null, '…Talent.', 'caio'],
  t3: ['r6T3', null, null, 'Talento, é?', 'tato'],
  n15: ['z19N15b', null, null, 'Hoje eu cobro pela tradução. E aceito pagamento em croissant.', 'nar'],
};

export async function create(ctx) {
  const caio = withPhone('cam');
  const vis = (a, b) => (t) => t >= scenes['_' + a] && (b == null || t < scenes['_' + b]);
  const scenes = {
    rua: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      nia: place('nia', 200, 1690, 2.5, plain('nia')), jax: place('jax', 420, 1700, 2.6, plain('jax')),
      gus: place('gus', 1030, 1700, 2.6, plain('gus')), mina: place('mina', 1250, 1690, 2.5, plain('mina')),
      caio: place('caio', 720, 1760, 3.0, caio),
    } },
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      vera: place('vera', 560, 1660, 3.1, plain('vera'), { vis: vis('fila', 'volta') }),
      caio: place('caio', 330, 1650, 3.3, caio),
      kenji: place('kenji', 830, 1631, 3.4, plain('sora')),
    } },
    metro: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      caio: place('caio', 420, 1730, 3.0, caio), helena: place('helena', 960, 1730, 3.1, plain('june')),
    } },
    cozinha: { svg: kitchenSVG, w: 1440, h: 2400, amb: 'room', chars: { caio: place('caio', 640, 1760, 2.9, caio) } },
    cama: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 520, 1590, 2.7, caio) } },
    banho: { svg: toiletSVG, w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 760, 1660, 3.0, caio) } },
    praca: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      vera: place('vera', 1010, 1720, 2.8, plain('vera'), { vis: vis('onibus', 'tv') }), nina: place('nina', 1250, 1710, 2.7, plain('nia'), { vis: vis('onibus', 'tv') }),
      beto: place('beto', 820, 1740, 3.0, plain('dante'), { vis: (t) => t >= scenes._onibus && (t < scenes._tv || t >= scenes._hoje) }),
      helena: place('helena', 1050, 1730, 3.1, plain('june'), { vis: vis('tv', 'hoje') }),
      caio: place('caio', 420, 1740, 3.0, caio),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1, slam: false,
    karaoke: { max: 3 }, capFont: '800 84px/1.1 var(--display)', capX: 540, capW: 940, capY: () => 1330,
    en: new Set(['k1', 'h1', 'c3', 'c4', 'k2', 'h2', 'c6']),
    nocap: new Set(['t1', 't2']),
    hi: { nar: '#F8C637', caio: '#F8C637', kenji: '#7FE3D5', helena: '#FF9BD8', tato: '#B8F27A', beto: '#FFB36B' },
    names: { nar: 'Caio', caio: 'Caio', kenji: 'Kenji', helena: 'Moça', tato: 'Tato', beto: 'Turista' },
    trans: { k1: 'Quarenta croissants.', h1: 'Duas quadras, esquerda na padaria!', c4: 'Me vê um café, por favor?', k2: 'Claro! Um café.', h2: 'Qual é o seu segredo?', c6: '…Talento.' },
    title: '', question: '',
    poses: {
      rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, hide: { armL: [10, 4, 'rest'], armR: [16, 40, 'rest', 'phone'] },
      eat: { armL: [24, -40, 'rest'], armR: [34, -150, 'fist'] }, pay: { armL: [40, 70, 'open'], armR: [46, 80, 'open'] },
      guide: { armL: [10, 4, 'rest'], armR: [150, 175, 'open'] }, cry: { armL: [10, 4, 'rest'], armR: [44, -172, 'open'] },
    },
    timeline({ put, at, c, S }) {
      const W = (k, re) => (S[k].words.find((w) => re.test(w.w)) || S[k].words[0]).t;
      put('n1', 0, { at: 0.05, gain: 1.1 }); c.titleEnd = 0.01;
      put('n2', 0.1); c.menos = W('n2', /Menos/);
      c.cafe = S.n2.end + 0.12; at(c.cafe); put('n3', 0); put('k1', 0.12, { gain: 1.1 }); put('c1', 0.05, { gain: 1.25 }); c.pile = S.c1.at + 0.1;
      put('n4', 0.08); c.paguei = W('n4', /levei/);
      c.metro = S.n4.end + 0.12; at(c.metro); put('n5', 0); put('h1', 0.08); put('c2', 0.1, { gain: 1.15 });
      put('n6', 0.12); c.errado = W('n6', /Pro/);
      c.coz = S.n6.end + 0.12; at(c.coz); put('n7', 0); c.comi = W('n7', /comi\./);
      c.noite = S.n7.end + 0.15; at(c.noite); put('n8', 0); c.app = W('n8', /batata/) - 0.1;
      put('t1', 0.1, { fx: 'phone' }); put('c3', 0.1); put('t2', 0.1, { fx: 'phone', gain: 1.05 }); c.ri = S.t2.at + 0.5;
      c.treino = S.t2.end + 0.12; at(c.treino); put('n9', 0); c.onibusT = W('n9', /ônibus/) - 0.05; c.filaT = W('n9', /fila/) - 0.05; scenes._fila = c.filaT;
      c.volta = S.n9.end + 0.12; scenes._volta = c.volta; at(c.volta); put('n10', 0); put('c4', 0.1); put('k2', 0.15, { gain: 1.1 }); put('n11', 0.12);
      c.bus = S.n11.end + 0.15; scenes._onibus = c.bus + 0.9; at(c.bus); put('n12', 0); c.desce = scenes._onibus;
      put('b1', 0.08, { gain: 1.1 }); put('n13', 0.1);
      c.carreira = S.n13.end + 0.1; at(c.carreira); put('n14', 0); c.guia = W('n14', /guia/) - 0.05; c.celeb = W('n14', /celebridade/) - 0.05; scenes._tv = c.celeb;
      put('h2', 0.15); put('c6', 0.1, { gain: 1.15 }); put('t3', 0.1, { fx: 'phone', gain: 1.1 }); c.buzz = S.t3.at - 0.12;
      c.hoje = S.t3.end + 0.12; scenes._hoje = c.hoje; at(c.hoje); put('n15', 0); c.quarenta = W('n15', /croissant/);
      c.cta = 1e6; c.end = S.n15.end + 0.45;
      return c.end;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      // rua: todo mundo falando inglês, ele no meio suando
      for (const [id, look] of [['nia', 0.6], ['jax', 0.5], ['gus', -0.5], ['mina', -0.6]]) { init(`rua.${id}`, 'explain', 'speaking', [look, 0], look * 0.4); mv(`rua.${id}`, 'nod', 0, 1e6, { amp: 3, f: 2.6 + look }); }
      pk('rua.jax', S.n1.at + 0.6, 'wave', 0.3); pk('rua.mina', S.n2.at, 'point', 0.3);
      init('rua.caio', 'shrink', X.WORRY, [0, 0], 0); mv('rua.caio', 'sweat', 0, 1e6); lk('rua.caio', S.n1.at + 0.5, [-0.7, 0]); lk('rua.caio', S.n1.at + 1.3, [0.7, 0]); lk('rua.caio', c.menos, [0, 0]); xk('rua.caio', c.menos, X.SHOCK, 0.08);
      // café
      init('cafe.caio', 'rest', X.SWEET, [0.6, 0], 0.3); mv('cafe.caio', 'walk', c.cafe, c.cafe + 1.1, { x0: -380, x1: 0, dir: 1, f: 2.3, lean: 3 });
      init('cafe.kenji', 'explain', X.SWEET, [-0.6, 0], -0.3); xk('cafe.kenji', S.k1.at - 0.05, X.DEADPAN, 0.1);
      xk('cafe.caio', S.c1.at - 0.05, X.SHOCK, 0.06); pk('cafe.caio', S.c1.at, 'armsOut', 0.2); mv('cafe.caio', 'hop', S.c1.at, S.c1.at + 0.3, { h: 26 });
      xk('cafe.caio', S.n4.at, X.TIRED, 0.2); pk('cafe.caio', S.n4.at, 'shrink', 0.3); pk('cafe.caio', c.paguei, 'pay', 0.3); xk('cafe.kenji', c.paguei + 0.2, X.SMUG, 0.15);
      // café, um mês depois: fila do pão (ele atrás da Vera, treinando no celular), depois fluente
      pk('cafe.caio', c.filaT, 'rec', 0.15); xk('cafe.caio', c.filaT, 'speaking', 0.1); init('cafe.vera', 'rest', X.DEADPAN, [0.6, 0], 0.2);
      pk('cafe.caio', c.volta, 'rest', 0.2); xk('cafe.caio', c.volta, X.SMUG, 0.15); mv('cafe.caio', 'walk', c.volta, c.volta + 0.9, { x0: -380, x1: 0, dir: 1, f: 2.3, lean: 3 });
      xk('cafe.caio', S.c4.at - 0.05, 'proud', 0.1); pk('cafe.caio', S.c4.at, 'explain', 0.3); xk('cafe.kenji', S.c4.at + 0.6, X.SHOCK, 0.1);
      xk('cafe.kenji', S.k2.at - 0.05, X.SWEET, 0.15); pk('cafe.kenji', S.k2.at - 0.05, 'thumb', 0.25);
      xk('cafe.caio', S.n11.at, X.BLISS, 0.2); pk('cafe.caio', S.n11.at, 'chest', 0.3); mv('cafe.caio', 'shake', S.n11.at + 1.2, S.n11.end, { amp: 2, f: 6 });
      // metrô: ela explica rápido, ele finge que entendeu e vai pro lado errado
      init('metro.caio', 'rest', X.SWEET, [0.7, 0], 0.3); init('metro.helena', 'rest', X.SWEET, [-0.7, 0], -0.3);
      xk('metro.caio', S.n5.at + 0.3, 'speaking', 0.1); pk('metro.caio', S.n5.at + 0.3, 'explain', 0.3);
      xk('metro.helena', S.h1.at - 0.05, 'speaking', 0.1); pk('metro.helena', S.h1.at + 0.2, 'point', 0.25); mv('metro.helena', 'nod', S.h1.at, S.h1.end, { amp: 3, f: 3.5 }); pk('metro.caio', S.h1.at, 'rest', 0.3);
      xk('metro.caio', S.h1.at + 0.7, X.BLANK, 0.12); xk('metro.caio', S.c2.at - 0.05, X.SMUG, 0.12); mv('metro.caio', 'nod', S.c2.at, S.c2.end + 0.2, { amp: 4, f: 3 });
      mv('metro.caio', 'walk', S.n6.at, c.coz, { x0: 0, x1: -330, dir: -1, f: 2.4 }); xk('metro.helena', S.n6.at + 0.3, X.SHOCK, 0.1); pk('metro.helena', S.n6.at + 0.3, 'armsOut', 0.2);
      // cozinha: comida de gato
      init('cozinha.caio', 'eat', X.BLISS, [0.4, 0.3], 0.2); mv('cozinha.caio', 'nod', c.coz, c.comi, { amp: 3, f: 4 });
      xk('cozinha.caio', c.comi + 0.05, X.BLANK, 0.1); lk('cozinha.caio', c.comi + 0.05, [0.9, 0.5]);
      // cama: o app de madrugada
      init('cama.caio', 'hide', X.TIRED, [0.4, 0.3], 0.1); pk('cama.caio', c.app, 'rec', 0.25); xk('cama.caio', c.app, X.WORRY, 0.12); lk('cama.caio', c.app, [0.5, -0.3]);
      xk('cama.caio', S.c3.at - 0.05, 'embarrassed', 0.12); xk('cama.caio', c.ri, 'laugh', 0.15); mv('cama.caio', 'shake', c.ri, S.t2.end + 0.1, { amp: 2, f: 7 });
      // treino
      init('banho.caio', 'rec', 'speaking', [0, 0.2], 0); mv('banho.caio', 'nod', c.treino, c.onibusT, { amp: 4, f: 3.4 });
      // praça: o ônibus de brasileiros, a carreira, a entrevista e a barraquinha
      init('praca.caio', 'rec', 'speaking', [0.4, 0.2], 0.2); mv('praca.caio', 'nod', c.onibusT, c.filaT, { amp: 4, f: 3.4 });
      pk('praca.caio', c.bus, 'rest', 0.2); xk('praca.caio', c.bus, X.SWEET, 0.15); lk('praca.caio', c.bus, [0.8, 0]);
      for (const id of ['beto', 'vera', 'nina']) { init(`praca.${id}`, 'rest', X.WORRY, [-0.6, 0], -0.3); mv(`praca.${id}`, 'walk', c.desce, c.desce + 0.7, { x0: 260, x1: 0, dir: -1, f: 2.5 }); }
      xk('praca.beto', S.b1.at - 0.05, 'speaking', 0.1); pk('praca.beto', S.b1.at, 'armsOut', 0.2); mv('praca.beto', 'lean', S.b1.at, S.b1.end, { rot: -5 });
      xk('praca.caio', S.n13.at, X.SMUG, 0.15); pk('praca.caio', S.n13.at + 0.2, 'chest', 0.3); xk('praca.beto', S.n13.at + 0.3, 'excited', 0.15); xk('praca.vera', S.n13.at + 0.3, 'excited', 0.15); xk('praca.nina', S.n13.at + 0.3, 'excited', 0.15);
      pk('praca.caio', c.guia, 'guide', 0.2); xk('praca.caio', c.guia, 'proud', 0.12);
      init('praca.helena', 'mic', 'speaking', [-0.6, 0], -0.3); pk('praca.caio', c.celeb, 'hide', 0.2); xk('praca.caio', c.celeb, X.SMUG, 0.12);
      xk('praca.caio', S.c6.at - 0.05, X.SMUG, 0.12); xk('praca.caio', c.buzz, X.SHOCK, 0.06); mv('praca.caio', 'flinch', c.buzz, c.buzz + 0.4, { amp: 1.2 }); xk('praca.caio', S.t3.end - 0.1, 'embarrassed', 0.15);
      pk('praca.caio', c.hoje, 'explain', 0.25); xk('praca.caio', c.hoje, X.SMUG, 0.15); xk('praca.beto', c.quarenta, X.SHOCK, 0.06); mv('praca.beto', 'hop', c.quarenta, c.quarenta + 0.3, { h: 22 });
    },
    shots({ c, S, FR }) {
      const WIDE = { s: 0.86, cx: 720, cy: 1320 };
      return [
        { scene: 'rua', t0: -0.01, t1: S.n2.at, f: WIDE, f2: { s: 0.98, cx: 720, cy: 1300 }, lin: true, noSplit: true },
        { scene: 'rua', t0: S.n2.at, t1: c.menos - 0.05, f: { s: 1.25, cx: 420, cy: 1240 }, f2: { s: 1.25, cx: 1030, cy: 1240 }, noSplit: true },
        { scene: 'rua', t0: c.menos - 0.05, t1: c.cafe, f: FR('rua', 'caio', 1.7, 540, 900), bump: c.menos, amp: 0.05 },
        { scene: 'cafe', t0: c.cafe, t1: S.k1.at - 0.05, f: { s: 0.95, cx: 640, cy: 1260 }, f2: { s: 1.05, cx: 600, cy: 1250 }, noSplit: true },
        { scene: 'cafe', t0: S.k1.at - 0.05, t1: S.c1.at - 0.04, f: FR('cafe', 'kenji', 1.75, 540, 880), creep: 0.05 },
        { scene: 'cafe', t0: S.c1.at - 0.04, t1: S.n4.at, f: FR('cafe', 'caio', 1.8, 540, 880), shake: S.c1.at + 0.05 },
        { scene: 'cafe', t0: S.n4.at, t1: c.metro, f: { s: 1.2, cx: 600, cy: 1220 }, creep: 0.05, noSplit: true },
        { scene: 'metro', t0: c.metro, t1: S.h1.at - 0.05, f: { s: 1.0, cx: 700, cy: 1300 }, f2: { s: 1.08, cx: 690, cy: 1290 }, noSplit: true },
        { scene: 'metro', t0: S.h1.at - 0.05, t1: S.c2.at - 0.05, f: FR('metro', 'helena', 1.6, 540, 900), creep: 0.06, noSplit: true },
        { scene: 'metro', t0: S.c2.at - 0.05, t1: S.n6.at, f: FR('metro', 'caio', 1.75, 540, 900) },
        { scene: 'metro', t0: S.n6.at, t1: c.coz, f: { s: 0.82, cx: 700, cy: 1320 }, noSplit: true },
        { scene: 'cozinha', t0: c.coz, t1: c.comi - 0.05, f: { s: 1.15, cx: 700, cy: 1300 }, creep: 0.06, noSplit: true },
        { scene: 'cozinha', t0: c.comi - 0.05, t1: c.noite, f: FR('cozinha', 'caio', 1.85, 540, 900), bump: c.comi, amp: 0.05 },
        { scene: 'cama', t0: c.noite, t1: S.t1.at, f: { s: 1.1, cx: 640, cy: 1260 } },
        { scene: 'cama', t0: S.t1.at, t1: c.treino, f: FR('cama', 'caio', 1.3, 400, 1000), creep: 0.05 },
        { scene: 'banho', t0: c.treino, t1: c.onibusT, f: FR('banho', 'caio', 1.45, 540, 980), creep: 0.06 },
        { scene: 'praca', t0: c.onibusT, t1: c.filaT, f: FR('praca', 'caio', 1.45, 540, 980), creep: 0.06, noSplit: true },
        { scene: 'cafe', t0: c.filaT, t1: c.volta, f: { s: 1.25, cx: 480, cy: 1220 }, creep: 0.06, noSplit: true },
        { scene: 'cafe', t0: c.volta, t1: S.c4.at - 0.05, f: { s: 0.95, cx: 640, cy: 1260 }, f2: { s: 1.05, cx: 600, cy: 1250 }, noSplit: true },
        { scene: 'cafe', t0: S.c4.at - 0.05, t1: S.k2.at - 0.05, f: FR('cafe', 'caio', 1.7, 540, 880), creep: 0.05 },
        { scene: 'cafe', t0: S.k2.at - 0.05, t1: S.n11.at - 0.05, f: FR('cafe', 'kenji', 1.8, 540, 880), creep: 0.06 },
        { scene: 'cafe', t0: S.n11.at - 0.05, t1: c.bus, f: FR('cafe', 'caio', 2.1, 540, 900), creep: 0.07, bump: S.n11.at, amp: 0.03 },
        { scene: 'praca', t0: c.bus, t1: S.b1.at - 0.05, f: { s: 0.88, cx: 800, cy: 1320 }, f2: { s: 0.98, cx: 820, cy: 1300 }, noSplit: true },
        { scene: 'praca', t0: S.b1.at - 0.05, t1: S.n13.at, f: FR('praca', 'beto', 1.7, 540, 900), creep: 0.05 },
        { scene: 'praca', t0: S.n13.at, t1: c.carreira, f: { s: 1.05, cx: 660, cy: 1290 }, f2: { s: 1.3, cx: 470, cy: 1240 }, noSplit: true },
        { scene: 'praca', t0: c.carreira, t1: c.guia, f: { s: 1.0, cx: 560, cy: 1290 }, bump: c.carreira, amp: 0.05, noSplit: true },
        { scene: 'praca', t0: c.guia, t1: c.celeb, f: { s: 1.2, cx: 560, cy: 1240 }, bump: c.guia, amp: 0.05, noSplit: true },
        { scene: 'praca', t0: c.celeb, t1: S.h2.at + 0.1, f: { s: 1.0, cx: 760, cy: 1300 }, bump: c.celeb, amp: 0.06, noSplit: true },
        { scene: 'praca', t0: S.h2.at + 0.1, t1: S.c6.at - 0.05, f: FR('praca', 'helena', 1.6, 540, 900), noSplit: true },
        { scene: 'praca', t0: S.c6.at - 0.05, t1: c.hoje, f: FR('praca', 'caio', 1.75, 540, 900), bump: c.buzz, amp: 0.05 },
        { scene: 'praca', t0: c.hoje, t1: c.quarenta - 0.05, f: { s: 1.05, cx: 640, cy: 1290 }, creep: 0.05, noSplit: true },
        { scene: 'praca', t0: c.quarenta - 0.05, t1: c.end + 1, f: FR('praca', 'beto', 1.6, 540, 900), bump: c.quarenta, amp: 0.06 },
      ];
    },
    audio({ A: AL, sfx, c, S, duration }) {
      const DROPS = [[S.c1.at - 0.05, S.c1.end + 0.2], [S.c2.at - 0.05, S.c2.end + 0.2], [c.comi - 0.05, c.comi + 0.6], [S.k2.at - 0.05, S.k2.end + 0.3], [c.buzz - 0.05, S.t3.end + 0.2]];
      AL.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 104, gain: 0.17, stages: [[0, 3], [c.cafe, 1], [c.noite, 0], [c.treino, 2], [c.bus, 3], [c.carreira, 4]] });
      for (const t0 of [c.cafe, c.metro, c.coz, c.noite, c.treino, c.onibusT, c.filaT, c.volta, c.bus, c.guia, c.celeb, c.hoje]) sfx('whoosh', t0 - 0.08, { gain: 0.1 });
      sfx('impact', S.c1.at + 0.02, { gain: 0.3 }); sfx('stamp', c.paguei + 0.05, { gain: 0.3 }); sfx('boing', c.comi + 0.02, { gain: 0.2 });
      sfx('notif', c.app, { gain: 0.3 }); sfx('buzz', c.buzz, { gain: 0.32 }); sfx('bus', c.bus + 0.1, { gain: 0.3 });
      sfx('sample', c.desce + 0.2, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.6, len: 1.2, fadeOut: 0.5, gain: 0.22 });
      for (const k of [0, 0.12, 0.3]) sfx('shot', c.celeb + k, { gain: 0.12 });
      sfx('impact', c.quarenta, { gain: 0.28 }); sfx('chip', c.menos, { gain: 0.2 });
    },
    props({ sceneL, front, c, S }) {
      const W = (s, html, st) => el(sceneL[s].front, 'div', '', html, { position: 'absolute', ...st });
      const bub = (s, x, y, txt, col = '#FFFDF7') => W(s, txt, { left: `${x}px`, top: `${y}px`, transform: 'translate(-50%,-50%)', padding: '14px 26px', borderRadius: '30px', background: col, color: '#14241C', font: '800 46px/1 var(--display)', boxShadow: '0 8px 0 rgba(0,0,0,.18)', whiteSpace: 'nowrap', opacity: '0' });
      // rua: balões em inglês por cima de todo mundo; o dele, "???"
      const B1 = [bub('rua', 200, 1080, 'Hello!'), bub('rua', 430, 980, "What's up?"), bub('rua', 1030, 980, 'Good morning!'), bub('rua', 1240, 1080, 'Hi!'), bub('rua', 720, 900, '???', '#F8C637')];
      const sign = (s, x, y, txt, bg = '#2F4C8C') => W(s, txt, { left: `${x}px`, top: `${y}px`, padding: '10px 22px', borderRadius: '12px', background: bg, color: '#FFFDF7', font: '800 40px/1 var(--display)', boxShadow: '0 6px 0 rgba(0,0,0,.2)' });
      sign('rua', 90, 560, 'OPEN'); sign('rua', 1120, 520, 'SALE 50%', '#E7505A'); sign('metro', 1080, 620, 'SUBWAY →', '#2F7F78'); sign('praca', 1120, 520, 'GIFT SHOP', '#8A55F0');
      // café: a pilha de croissants que ele paga
      el(sceneL.cafe.front, 'div', '', cafeCounterSVG(), { position: 'absolute', left: '560px', top: `${1290 - 330}px`, width: '700px', height: '1000px' });
      const pile = W('cafe', '🥐🥐🥐🥐<br>🥐🥐🥐🥐🥐<br>🥐🥐🥐🥐🥐🥐', { left: '640px', top: '980px', font: '700 70px/0.9 var(--display)', textAlign: 'center', transformOrigin: '50% 100%', opacity: '0' });
      const two = W('cafe', '☕', { left: '700px', top: '1090px', font: '700 80px/0.9 var(--display)', opacity: '0' });
      // cozinha: lata de comida de gato na mão e o gato encarando
      const can = W('cozinha', `<div style="width:120px;height:140px;border-radius:14px;background:#F8C637;border:6px solid #14241C;display:grid;place-items:center;font-size:64px">🐱</div>`, { left: '700px', top: '1170px' });
      W('cozinha', '<div style="font-size:150px">🐈</div>', { left: '1010px', top: '1560px' });
      const q = W('cozinha', '?', { left: '1080px', top: '1460px', ...{ font: '900 110px/1 var(--display)', color: '#F8C637', WebkitTextStroke: '10px #14241C', paintOrder: 'stroke' }, opacity: '0' });
      // cama: cobertor + escuro; banheiro e "ônibus": o celular na mão
      el(sceneL.cama.front, 'div', '', blanketSVG(1180, 420, '#5C6BC0'), { position: 'absolute', left: '90px', top: '1300px' });
      const busI = el(sceneL.praca.world, 'div', '', '', { position: 'absolute',  left: '760px', top: '1060px', width: '1180px', height: '674px', opacity: '0', transformOrigin: '50% 100%' });
      sceneL.praca.world.insertBefore(busI, sceneL.praca.world.children[1]); busI.innerHTML = busSVG().replace('<svg', '<svg width="1180" height="674"');
      // praça: barraquinha de tradução, câmeras, placa de preço
      const booth = W('praca', `<div style="width:520px;padding:16px 0;border-radius:20px;background:#FFFDF7;border:8px solid #14241C;text-align:center;font:900 56px/1.05 var(--display);color:#14241C">TRADUÇÃO<div id="pr" style="font-size:46px;color:#E7505A">PT ⇄ EN</div></div>`, { left: '40px', top: '600px', opacity: '0' });
      const pr = booth.querySelector('#pr');
      const flag = W('praca', '<div style="font-size:120px">🚩</div>', { left: '560px', top: '820px', opacity: '0' });
      const flash = el(front, 'div', '', '', { position: 'absolute', inset: '0', background: '#FFFFFF', opacity: '0' });
      const pay = W('praca', '🥐🥐🥐🥐🥐<br>🥐🥐🥐🥐🥐🥐', { left: '640px', top: '1260px', font: '700 60px/0.9 var(--display)', textAlign: 'center', opacity: '0' });
      // celular com o Tato (exemplo animado)
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="display:flex;align-items:center;gap:14px;padding:26px 28px;background:#0F3B2E"><img src="${A}/icone-512.png" style="width:64px;height:64px;border-radius:16px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:40px" onerror="this.remove()"></div>
        <div style="margin:22px 26px 0;padding:14px 18px;border-radius:18px;background:#E7F1EC;font:700 34px/1.2 var(--ui);color:#2F7F78">☕ Café · conversa por voz</div>
        <div style="display:flex;align-items:flex-start;gap:16px;margin:26px 26px 0"><img src="${A}/icone-512.png" style="width:120px;height:120px;border-radius:30px;flex:none"><div id="tb" style="padding:18px 22px;border-radius:24px;background:#FFF3C4;font:700 42px/1.2 var(--ui);color:#14241C"></div></div>
        <div id="mic" style="position:absolute;left:50%;bottom:120px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:#2F7F78;display:grid;place-items:center;font-size:66px">🎙️</div>
        <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 24px/1 var(--ui);color:#8A968F">exemplo animado</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '640px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      const tb = phone.querySelector('#tb'), mic = phone.querySelector('#mic');
      const pop = (n, t0, t1, t) => { const on = t >= t0 && t < t1, k = E.spring(clamp((t - t0) / 0.25)); css(n, { opacity: on ? '1' : '0', transform: `translate(-50%,-50%) scale(${(0.4 + 0.6 * k).toFixed(3)})` }); };
      return (t, key) => {
        const ws = [...S.n1.words, ...S.n2.words];
        B1.slice(0, 4).forEach((n, i) => pop(n, (ws[i + 1] || ws[0]).t, c.menos - 0.05, t)); pop(B1[4], c.menos, c.cafe, t);
        const pk = E.spring(clamp((t - c.paguei) / 0.3));
        css(pile, { opacity: t >= c.paguei && t < c.metro ? '1' : '0', transform: `scale(${(0.4 + 0.6 * pk).toFixed(3)})` });
        css(two, { opacity: t >= S.k2.at + 0.4 && t < c.bus ? '1' : '0' });
        css(can, { transform: `translateY(${(Math.sin(t * 25) * 3).toFixed(1)}px)` });
        css(q, { opacity: t >= c.comi ? '1' : '0' });
        const bk = E.out(clamp((t - c.bus) / 0.9));
        css(busI, { opacity: (t >= c.bus && t < S.n13.at) || (t >= c.onibusT && t < c.filaT) ? '1' : '0', transform: `translate(-50%,-100%) translateX(${t < c.filaT ? 0 : (1 - bk) * 1200}px)` });
        css(booth, { opacity: t >= c.carreira && t < c.guia || t >= c.hoje ? '1' : '0' });
        pr.innerHTML = t >= c.quarenta ? 'aceito 🥐' : 'PT ⇄ EN';
        css(flag, { opacity: t >= c.guia && t < c.celeb ? '1' : '0', transform: `rotate(${(Math.sin(t * 6) * 8).toFixed(1)}deg)` });
        css(flash, { opacity: [0, 0.12, 0.3].reduce((m, k) => Math.max(m, t >= c.celeb + k ? 0.7 * Math.exp(-(t - c.celeb - k) * 18) : 0), 0).toFixed(3) });
        css(pay, { opacity: t >= c.quarenta ? '1' : '0' });
        const on = t >= c.app && t < S.t2.end + 0.1;
        if (on) { const k = Math.min(1.05, E.spring(clamp((t - c.app) / 0.35))); fade(phone, Math.min(1, k * 3)); css(phone, { left: 790, top: 1560 - 760 * Math.min(1, k), transform: 'translate(-50%,-50%) scale(.78) rotate(4deg)' }); } else fade(phone, 0);
        tb.innerHTML = t >= S.t2.at ? 'Sem cara de<br>sequestro, Caio. 😅' : 'Fala comigo:<br>"Can I get a<br>coffee, please?"';
        mic.style.transform = `scale(${(t >= S.c3.at && t < S.c3.end ? 1 + 0.08 * Math.sin(t * 18) : 1).toFixed(3)})`;
      };
    },
    hideCap: () => false,
  });
}
