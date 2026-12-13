// z20 · "Nessa cidade, toda vez que alguém erra o inglês, toca um sino." Formato "Nessa cidade…" (narradora em 1ª pessoa
// diz a regra nos 2 primeiros segundos; corte a cada frase; legenda karaokê). Yasmin erra em todo lugar (café, reunião,
// encontro), vira recorde de 47 sinos, passa a errar "onde ninguém escuta" (app com uma batata, exemplo animado),
// e na reunião mais importante do ano: silêncio, nenhum sino → promovida. Fim: o sino toca de novo — era o Caio ("I am agree!") → volta ao começo.
import { reel, place, el, css, fade, clamp, E, bitmap } from './reelkit.js';
import { cafeSVG, cafeCounterSVG, CAFE } from './cafe-room.js';
import { toiletSVG } from './dias10-scenes.js';
import { streetSVG } from './dias-scenes.js';
import { bedroomSVG, officeSVG, deskFrontSVG, livingBackSVG, lunchFrontSVG } from './reels-scenes.js';
import { blanketSVG } from './predio-scene.js';
import { withPhone, plain } from './reels-outfits.js';

const A = '/batatalk-launch-video/v8-publica/assets-reels';
const SEG = {
  n1: ['z20N1', null, null, 'Nessa cidade, toda vez que alguém erra o inglês… toca um sino.', 'nar'],
  n2: ['z20N2', null, null, 'E a cidade inteira escuta.', 'nar'],
  n3: ['z20N3', null, null, 'Eu sou a Yasmin. E o meu sino não para.', 'nar'],
  n4: ['z20N4', null, null, 'No café, eu pedi:', 'nar'],
  y1: ['z20Y1', null, null, 'I want a coffee, por favor.', 'yasmin'],
  n5: ['z20N5', null, null, 'Na reunião, eu concordei com a chefe:', 'nar'],
  y2: ['z20Y2', null, null, 'I am agree!', 'yasmin'],
  n6: ['z20N6', null, null, 'No encontro, eu quis elogiar o Thiago:', 'nar'],
  y3: ['z20Y3', null, null, 'You are very… delicious.', 'yasmin'],
  n7: ['z20N7', null, null, 'Quarenta e sete sinos num dia só. Saí no jornal.', 'nar'],
  n8: ['z20N8', null, null, 'Os vizinhos usavam protetor de ouvido quando eu passava.', 'nar'],
  n9: ['z20N9b', null, null, 'Até que eu descobri uma brecha: o sino só toca se uma pessoa escutar.', 'nar'],
  n10: ['z20N10b', null, null, 'E batata não é pessoa. Então eu treinei num app… com uma batata.', 'nar'],
  y4: ['z20Y4', null, null, 'I am agree…', 'yasmin'],
  t1: ['z20T1', null, null, 'Quase! Sem o "am": I agree.', 'tato'],
  n11: ['z20N11', null, null, 'Errei cem vezes. Mil vezes. E nenhum sino.', 'nar'],
  n12: ['z20N12b', null, null, 'Até a reunião mais importante do ano.', 'nar'],
  p1: ['z20P1', null, null, 'So… do you agree with our plan?', 'priya'],
  y5: ['z20Y5', null, null, 'I agree. And I have one question.', 'yasmin'],
  n13: ['z20N13', null, null, 'Silêncio. Nenhum sino.', 'nar'],
  n14: ['z20N14b', null, null, 'Eu fui promovida.', 'nar'],
  n15: ['z20N15', null, null, 'No dia seguinte, o sino tocou de novo. Mas não era eu.', 'nar'],
  c1: ['z20C1', null, null, 'I am agree!', 'caio'],
};

export async function create(ctx) {
  const yas = withPhone('mina');
  const scenes = {
    rua: { svg: streetSVG, w: 1440, h: 2400, amb: 'city', chars: {
      nia: place('nia', 190, 1690, 2.5, plain('nia')), jax: place('jax', 1240, 1690, 2.5, plain('gus')),
      vera: place('vera', 410, 1700, 2.6, plain('vera')), malik: place('malik', 1030, 1700, 2.6, plain('malik')),
      yasmin: place('yasmin', 720, 1760, 3.2, yas),
    } },
    cafe: { svg: cafeSVG, texts: CAFE.texts, w: 1800, h: 2600, amb: 'murmur', blur: 2.0, chars: {
      yasmin: place('yasmin', 360, 1650, 3.6, yas), caio: place('caio', 360, 1650, 3.3, plain('cam'), { vis: (t) => t >= scenes._caio }),
      kenji: place('kenji', 830, 1631, 3.4, plain('sora')),
    } },
    office: { svg: () => officeSVG(), w: 1440, h: 2400, amb: 'room', chars: {
      yasmin: place('yasmin', 430, 1760, 2.9, yas), priya: place('priya', 1010, 1760, 2.7, plain('priya')),
    } },
    date: { svg: () => livingBackSVG(true), w: 1440, h: 2400, amb: 'murmur', chars: {
      yasmin: place('yasmin', 470, 1760, 2.9, yas), thiago: place('thiago', 1000, 1760, 2.5, plain('jax')),
    } },
    cama: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { yasmin: place('yasmin', 520, 1590, 3.0, yas) } },
    banho: { svg: toiletSVG, w: 1440, h: 2400, amb: 'hush', chars: { yasmin: place('yasmin', 760, 1660, 3.3, yas) } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1, slam: false,
    karaoke: { max: 3 }, capFont: '800 84px/1.1 var(--display)', capX: 540, capW: 940, capY: () => 1330,
    en: new Set(['y1', 'y2', 'y3', 'y4', 'p1', 'y5', 'c1']),
    nocap: new Set(['t1']),
    hi: { nar: '#FF9BD8', yasmin: '#FF9BD8', tato: '#B8F27A', priya: '#7FE3D5', caio: '#F8C637' },
    names: { nar: 'Yasmin', yasmin: 'Yasmin', tato: 'Tato', priya: 'Priscila', caio: 'Caio' },
    trans: { y2: '(o certo: "I agree")', y3: 'Você é muito… gostoso.', p1: 'Então… você concorda com o nosso plano?', y5: 'Concordo. E tenho uma pergunta.', c1: '(o certo: "I agree")' },
    title: '', question: '',
    poses: {
      rec: { armL: [16, -10, 'rest'], armR: [26, -160, 'rest', 'phone'] }, hide: { armL: [10, 4, 'rest'], armR: [16, 40, 'rest', 'phone'] },
      ears: { armL: [150, -170, 'open'], armR: [150, -170, 'open'] }, think: { armL: [10, 4, 'rest'], armR: [40, -160, 'point'] },
    },
    timeline({ put, at, c, S }) {
      const W = (k, re) => (S[k].words.find((w) => re.test(w.w)) || S[k].words.at(-1)).t;
      const D = (c.dings = []);
      put('n1', 0, { at: 0.05, gain: 1.1 }); c.titleEnd = 0.01; D.push(S.n1.end + 0.02);
      put('n2', 0.35); c.vira = S.n2.at;
      put('n3', 0.1); c.eu = S.n3.at; c.para = W('n3', /para/); D.push(c.para + 0.25, c.para + 0.55);
      c.cafe = S.n3.end + 0.6; at(c.cafe); put('n4', 0); put('y1', 0.08, { gain: 1.1 }); D.push(S.y1.end + 0.02);
      c.office = S.y1.end + 0.6; at(c.office); put('n5', 0); put('y2', 0.08, { gain: 1.15 }); D.push(S.y2.end + 0.02);
      c.date = S.y2.end + 0.6; at(c.date); put('n6', 0); put('y3', 0.08, { gain: 1.1 }); D.push(S.y3.end + 0.02, S.y3.end + 0.3, S.y3.end + 0.58);
      c.jornal = S.y3.end + 1.05; at(c.jornal); put('n7', 0); for (let i = 0; i < 8; i++) D.push(S.n7.at + 0.1 + i * 0.16);
      c.viz = S.n7.end + 0.12; at(c.viz); put('n8', 0);
      c.ideia = S.n8.end + 0.15; at(c.ideia); put('n9', 0); c.brecha = W('n9', /brecha/);
      c.noite = S.n9.end + 0.12; at(c.noite); put('n10', 0); c.app = W('n10', /app/) - 0.1;
      put('y4', 0.1, { gain: 1.0 }); put('t1', 0.1, { fx: 'phone', gain: 1.05 });
      c.treino = S.t1.end + 0.12; at(c.treino); put('n11', 0); c.mil = W('n11', /Mil/) - 0.05; c.nenhum = W('n11', /nenhum/) - 0.05;
      c.entrev = S.n11.end + 0.15; at(c.entrev); put('n12', 0); put('p1', 0.15, { gain: 1.05 }); put('y5', 0.15, { gain: 1.05 });
      c.silencio = S.y5.end + 0.25; at(c.silencio); put('n13', 0);
      c.passei = S.n13.end + 0.35; at(c.passei); put('n14', 0);
      c.seguinte = S.n14.end + 0.5; at(c.seguinte); put('n15', 0); c.tocou = W('n15', /tocou/); D.push(c.tocou + 0.2); c.mas = W('n15', /Mas/) - 0.05;
      put('c1', 0.1, { gain: 1.2 }); scenes._caio = c.mas; D.push(S.c1.end + 0.02); c.lastDing = S.c1.end + 0.02;
      c.cta = 1e6; c.end = c.lastDing + 0.75;
      return c.end;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      const dingHit = (id, t, h = 18) => { xk(id, t, X.SHOCK, 0.05); mv(id, 'hop', t, t + 0.3, { h }); };
      // rua
      for (const [id, look] of [['nia', 0.5], ['vera', 0.5], ['malik', -0.5], ['jax', -0.5]]) { init(`rua.${id}`, 'rest', X.SWEET, [0, 0.6], 0); lk(`rua.${id}`, c.dings[0] + 0.05, [0, -0.9]); xk(`rua.${id}`, c.dings[0] + 0.05, X.SHOCK, 0.1); lk(`rua.${id}`, c.vira + 0.2, [look * 1.4, 0]); tk(`rua.${id}`, c.vira + 0.2, look * 0.5, 0.25); xk(`rua.${id}`, c.vira + 0.2, X.DEADPAN, 0.15); }
      init('rua.yasmin', 'rest', X.SWEET, [0, 0], 0); xk('rua.yasmin', c.dings[0] + 0.05, 'embarrassed', 0.1); pk('rua.yasmin', c.eu, 'wave', 0.25); xk('rua.yasmin', c.eu, X.SWEET, 0.15);
      for (const d of c.dings.slice(1, 3)) dingHit('rua.yasmin', d);
      // jornal + vizinhos de protetor de ouvido
      for (const id of ['nia', 'vera', 'malik', 'jax']) { pk(`rua.${id}`, c.viz, 'ears', 0.2); xk(`rua.${id}`, c.viz, X.TIRED, 0.15); lk(`rua.${id}`, c.viz, [0, 0]); tk(`rua.${id}`, c.viz, 0, 0.2); }
      xk('rua.yasmin', c.viz, 'sad', 0.15); pk('rua.yasmin', c.viz, 'rest', 0.2); mv('rua.yasmin', 'walk', c.viz, c.ideia, { x0: 0, x1: -260, dir: -1, f: 2 });
      // silêncio: a cidade toda esperando o sino
      for (const id of ['nia', 'vera', 'malik', 'jax']) { pk(`rua.${id}`, c.silencio, 'rest', 0.2); lk(`rua.${id}`, c.silencio, [0, -0.9]); xk(`rua.${id}`, c.silencio, X.WORRY, 0.15); }
      // café
      init('cafe.yasmin', 'rest', X.SWEET, [0.6, 0], 0.3); init('cafe.kenji', 'explain', X.SWEET, [-0.6, 0], -0.3);
      xk('cafe.yasmin', S.y1.at - 0.05, 'proud', 0.1); pk('cafe.yasmin', S.y1.at, 'explain', 0.3); dingHit('cafe.yasmin', c.dings[3]); xk('cafe.kenji', c.dings[3] + 0.1, X.DEADPAN, 0.12);
      // café no dia seguinte: ela sentada tranquila, e é o Caio no balcão
      init('cafe.caio', 'explain', X.SMUG, [0.6, 0], 0.3); xk('cafe.yasmin', c.seguinte, X.SMUG, 0.1);
      xk('cafe.caio', S.c1.at - 0.05, 'proud', 0.1); pk('cafe.caio', S.c1.at, 'cheer', 0.2); dingHit('cafe.caio', c.lastDing, 26);
      // reunião
      init('office.yasmin', 'rest', X.SWEET, [0.7, 0], 0.3); init('office.priya', 'explain', X.DEADPAN, [-0.7, 0], -0.3);
      xk('office.yasmin', S.y2.at - 0.05, 'excited', 0.1); pk('office.yasmin', S.y2.at, 'cheer', 0.2); dingHit('office.yasmin', c.dings[4]); pk('office.yasmin', c.dings[4] + 0.1, 'shrink', 0.25);
      xk('office.priya', c.dings[4] + 0.15, X.SMUG, 0.15);
      // reunião decisiva: tensão, depois "I agree." e nenhum sino
      pk('office.yasmin', c.entrev, 'rest', 0.2); xk('office.yasmin', c.entrev, X.WORRY, 0.15); mv('office.yasmin', 'sweat', c.entrev, S.y5.at);
      xk('office.priya', S.p1.at - 0.05, 'speaking', 0.1); pk('office.priya', S.p1.at, 'explain', 0.3);
      xk('office.yasmin', S.y5.at - 0.05, X.SWEET, 0.12); pk('office.yasmin', S.y5.at + 0.3, 'explain', 0.3);
      xk('office.yasmin', c.silencio + 0.5, X.WORRY, 0.15); lk('office.yasmin', c.silencio + 0.5, [0, -0.9]);
      xk('office.priya', c.passei - 0.1, X.SWEET, 0.12); pk('office.priya', c.passei, 'wave', 0.25);
      xk('office.yasmin', c.passei, X.BLISS, 0.1); pk('office.yasmin', c.passei, 'cheer', 0.2); mv('office.yasmin', 'hop', c.passei, c.passei + 0.4, { h: 40 }); lk('office.yasmin', c.passei, [0, 0]);
      // encontro
      init('date.yasmin', 'rest', X.SWEET, [0.7, 0], 0.3); init('date.thiago', 'rest', X.BLISS, [-0.7, 0], -0.3);
      xk('date.yasmin', S.y3.at - 0.05, X.BLISS, 0.12); pk('date.yasmin', S.y3.at + 0.4, 'explain', 0.3);
      xk('date.thiago', S.y3.end - 0.3, X.SHOCK, 0.08); mv('date.thiago', 'shake', S.y3.end - 0.2, c.jornal, { amp: 3, f: 9 }); pk('date.thiago', S.y3.end, 'facepalm', 0.25);
      for (const d of c.dings.slice(5, 8)) dingHit('date.yasmin', d, 12);
      // cama: a ideia, o app
      init('cama.yasmin', 'think', X.TIRED, [0.5, -0.4], 0.1); xk('cama.yasmin', S.n9.at + 1.2, X.SMUG, 0.15);
      pk('cama.yasmin', c.app, 'rec', 0.25); xk('cama.yasmin', c.app, X.SWEET, 0.12); lk('cama.yasmin', c.app, [0.5, -0.3]);
      xk('cama.yasmin', S.y4.at - 0.05, 'embarrassed', 0.12); xk('cama.yasmin', S.t1.at + 0.4, 'laugh', 0.15);
      pk('cama.yasmin', c.nenhum, 'rec', 0.1); xk('cama.yasmin', c.nenhum, X.BLISS, 0.12);
      init('banho.yasmin', 'rec', 'speaking', [0, 0.2], 0); mv('banho.yasmin', 'nod', c.treino, c.mil, { amp: 4, f: 3.4 });
    },
    shots({ c, S, FR }) {
      const WIDE = { s: 0.86, cx: 720, cy: 1320 };
      return [
        { scene: 'rua', t0: -0.01, t1: c.vira, f: WIDE, f2: { s: 1.02, cx: 720, cy: 1260 }, lin: true, noSplit: true, shake: c.dings[0] },
        { scene: 'rua', t0: c.vira, t1: c.eu, f: { s: 1.3, cx: 400, cy: 1220 }, f2: { s: 1.3, cx: 1040, cy: 1220 }, noSplit: true },
        { scene: 'rua', t0: c.eu, t1: c.cafe, f: FR('rua', 'yasmin', 1.7, 540, 900), shakes: c.dings.slice(1, 3) },
        { scene: 'cafe', t0: c.cafe, t1: S.y1.at - 0.05, f: { s: 0.95, cx: 640, cy: 1260 }, f2: { s: 1.05, cx: 600, cy: 1250 }, noSplit: true },
        { scene: 'cafe', t0: S.y1.at - 0.05, t1: c.dings[3] + 0.05, f: FR('cafe', 'yasmin', 1.6, 540, 880), creep: 0.05 },
        { scene: 'cafe', t0: c.dings[3] + 0.05, t1: c.office, f: FR('cafe', 'kenji', 1.75, 540, 880), noSplit: true },
        { scene: 'office', t0: c.office, t1: S.y2.at - 0.05, f: { s: 0.95, cx: 720, cy: 1300 }, f2: { s: 1.05, cx: 720, cy: 1290 }, noSplit: true },
        { scene: 'office', t0: S.y2.at - 0.05, t1: c.dings[4] + 0.2, f: FR('office', 'yasmin', 1.7, 540, 900), shake: c.dings[4] },
        { scene: 'office', t0: c.dings[4] + 0.2, t1: c.date, f: FR('office', 'priya', 1.75, 540, 900), noSplit: true },
        { scene: 'date', t0: c.date, t1: S.y3.at - 0.05, f: { s: 0.95, cx: 720, cy: 1300 }, f2: { s: 1.05, cx: 720, cy: 1290 }, noSplit: true },
        { scene: 'date', t0: S.y3.at - 0.05, t1: S.y3.end - 0.35, f: FR('date', 'yasmin', 1.7, 540, 900), creep: 0.06, noSplit: true },
        { scene: 'date', t0: S.y3.end - 0.35, t1: c.jornal, f: FR('date', 'thiago', 1.6, 540, 900), shakes: c.dings.slice(5, 8) },
        { scene: 'rua', t0: c.jornal, t1: c.viz, f: { s: 1.05, cx: 720, cy: 1280 }, noSplit: true },
        { scene: 'rua', t0: c.viz, t1: c.ideia, f: WIDE, f2: { s: 1.0, cx: 620, cy: 1290 }, noSplit: true },
        { scene: 'cama', t0: c.ideia, t1: S.y4.at, f: { s: 1.1, cx: 640, cy: 1260 } },
        { scene: 'cama', t0: S.y4.at, t1: c.treino, f: FR('cama', 'yasmin', 1.3, 400, 1000), creep: 0.05 },
        { scene: 'banho', t0: c.treino, t1: c.mil, f: FR('banho', 'yasmin', 1.45, 540, 980), creep: 0.06 },
        { scene: 'cafe', t0: c.mil, t1: c.nenhum, f: { s: 1.2, cx: 560, cy: 1220 }, creep: 0.06, noSplit: true },
        { scene: 'cama', t0: c.nenhum, t1: c.entrev, f: FR('cama', 'yasmin', 1.5, 540, 1000), creep: 0.05 },
        { scene: 'office', t0: c.entrev, t1: S.p1.at - 0.05, f: { s: 0.95, cx: 720, cy: 1300 }, f2: { s: 1.2, cx: 720, cy: 1260 }, lin: true, noSplit: true },
        { scene: 'office', t0: S.p1.at - 0.05, t1: S.y5.at - 0.05, f: FR('office', 'priya', 1.75, 540, 900), creep: 0.06, noSplit: true },
        { scene: 'office', t0: S.y5.at - 0.05, t1: c.silencio, f: FR('office', 'yasmin', 1.75, 540, 900), creep: 0.05, noSplit: true },
        { scene: 'rua', t0: c.silencio, t1: c.silencio + (c.passei - c.silencio) * 0.55, f: { s: 0.9, cx: 720, cy: 1100 }, f2: { s: 1.0, cx: 720, cy: 900 }, lin: true, noSplit: true },
        { scene: 'office', t0: c.silencio + (c.passei - c.silencio) * 0.55, t1: c.passei, f: FR('office', 'yasmin', 1.75, 540, 900), noSplit: true },
        { scene: 'office', t0: c.passei, t1: c.seguinte, f: { s: 1.0, cx: 720, cy: 1290 }, bump: c.passei, amp: 0.06, noSplit: true },
        { scene: 'cafe', t0: c.seguinte, t1: S.c1.at - 0.05, f: { s: 0.95, cx: 640, cy: 1260 }, f2: { s: 1.1, cx: 560, cy: 1240 }, noSplit: true, shake: c.dings.at(-2) },
        { scene: 'cafe', t0: S.c1.at - 0.05, t1: c.end + 1, f: FR('cafe', 'caio', 1.7, 540, 880), shake: c.lastDing, noSplit: true },
      ];
    },
    audio({ A: AL, sfx, c, S, duration }) {
      const DROPS = [[c.dings[0] - 0.05, c.dings[0] + 0.5], [S.y3.end - 0.1, c.jornal], [c.silencio - 0.1, c.passei], [S.c1.at - 0.05, duration]];
      AL.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 104, gain: 0.16, stages: [[0, 3], [c.cafe, 2], [c.noite, 0], [c.treino, 2], [c.entrev, 0], [c.passei, 4], [c.seguinte, 3]] });
      for (const d of c.dings) sfx('sino', d, { gain: d === c.lastDing || d === c.dings[0] ? 0.55 : 0.4 });
      for (const t0 of [c.cafe, c.office, c.date, c.jornal, c.viz, c.ideia, c.treino, c.mil, c.nenhum, c.entrev, c.passei, c.seguinte]) sfx('whoosh', t0 - 0.08, { gain: 0.1 });
      sfx('notif', c.app, { gain: 0.3 }); sfx('crickets', c.silencio + 0.1, { gain: 0.2 }); sfx('result', c.passei + 0.05, { gain: 0.35 });
      sfx('sample', c.passei + 0.1, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.6, len: 1.2, fadeOut: 0.5, gain: 0.18 });
    },
    props({ sceneL, front, c, S }) {
      const W = (s, html, st) => el(sceneL[s].front, 'div', '', html, { position: 'absolute', ...st });
      // escritório: a mesa na frente; encontro: a mesa do jantar
      const desk = el(sceneL.office.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1390px', width: '1440px', height: '900px' });
      bitmap(deskFrontSVG(), 1440, 900, 0.8).then((u) => { desk.src = u; });
      const lunch = el(sceneL.date.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1620px', width: '1440px', height: '700px' });
      bitmap(lunchFrontSVG(), 1440, 700, 0.8).then((u) => { lunch.src = u; });
      W('date', '<div style="font-size:90px">🕯️</div>', { left: '690px', top: '1530px' });
      el(sceneL.cafe.front, 'div', '', cafeCounterSVG(), { position: 'absolute', left: '560px', top: `${1290 - 330}px`, width: '700px', height: '1000px' });
      el(sceneL.cama.front, 'div', '', blanketSVG(1180, 420, '#E77B9F'), { position: 'absolute', left: '90px', top: '1300px' });
      // protetores de ouvido dos vizinhos
      const muffs = [[190, 1690, 2.5, 284], [410, 1700, 2.6, 262], [1030, 1700, 2.6, 292], [1240, 1690, 2.5, 330]].map(([x, f, k, h]) => W('rua', '<div style="font-size:120px">🎧</div>', { left: `${x - 68}px`, top: `${f - (h + 24) * k + 10}px`, opacity: '0' }));
      // o SINO da cidade: no alto, balança e grita DING a cada erro
      const bell = el(front, 'div', '', `<svg width="300" height="300" viewBox="0 0 100 100"><rect x="46" y="2" width="8" height="12" rx="3" fill="#7A5A2A"/><path d="M50 10 C28 10 24 34 22 56 C20 70 12 74 10 80 H90 C88 74 80 70 78 56 C76 34 72 10 50 10Z" fill="#F8C637" stroke="#14241C" stroke-width="4"/><path d="M30 34 C32 24 38 18 46 16" stroke="#FFF3C4" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="86" r="9" fill="#E0A21F" stroke="#14241C" stroke-width="4"/></svg>`, { position: 'absolute', left: '880px', top: '110px', transformOrigin: '50% 5%' });
      const ding = el(front, 'div', '', 'DING!', { position: 'absolute', left: '800px', top: '400px', font: '900 130px/1 var(--display)', color: '#F8C637', WebkitTextStroke: '16px #14241C', paintOrder: 'stroke', opacity: '0' });
      const cross = el(front, 'div', '', '', { position: 'absolute', left: '772px', top: '110px', width: '216px', height: '216px', opacity: '0', background: 'linear-gradient(45deg, transparent 45%, #E7505A 45%, #E7505A 55%, transparent 55%)' });
      // jornal
      const news = el(front, 'div', '', `<div style="width:820px;padding:36px 40px;background:#F4EEDF;border:6px solid #14241C;border-radius:10px;box-shadow:0 30px 60px -20px rgba(0,0,0,.6);font-family:var(--display);color:#14241C">
        <div style="font:900 64px/1 var(--display);border-bottom:6px solid #14241C;padding-bottom:12px;text-align:center">BATATA CITY TIMES</div>
        <div style="font:900 96px/1 var(--display);margin-top:24px;text-align:center">RECORDE!</div>
        <div style="font:800 54px/1.1 var(--display);margin-top:16px;text-align:center">Moradora erra o inglês <span id="nn" style="color:#E7505A">47</span> vezes num dia 🔔</div></div>`, { position: 'absolute', left: '540px', top: '760px', opacity: '0' });
      const nn = news.querySelector('#nn');
      const phone = el(front, 'div', '', `<div style="position:absolute;inset:0;border-radius:70px;background:#1B1F2A"></div><div style="position:absolute;left:20px;top:20px;right:20px;bottom:20px;border-radius:52px;background:#FFFDF7;overflow:hidden">
        <div style="display:flex;align-items:center;gap:14px;padding:26px 28px;background:#0F3B2E"><img src="${A}/icone-512.png" style="width:64px;height:64px;border-radius:16px"><img src="${A}/assinatura-horizontal-negativa.svg" style="height:40px" onerror="this.remove()"></div>
        <div style="margin:22px 26px 0;padding:14px 18px;border-radius:18px;background:#E7F1EC;font:700 34px/1.2 var(--ui);color:#2F7F78">💼 Reunião · conversa por voz</div>
        <div style="display:flex;align-items:flex-start;gap:16px;margin:26px 26px 0"><img src="${A}/icone-512.png" style="width:120px;height:120px;border-radius:30px;flex:none"><div id="tb" style="padding:18px 22px;border-radius:24px;background:#FFF3C4;font:700 42px/1.2 var(--ui);color:#14241C"></div></div>
        <div id="mic" style="position:absolute;left:50%;bottom:120px;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:#2F7F78;display:grid;place-items:center;font-size:66px">🎙️</div>
        <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;font:600 24px/1 var(--ui);color:#8A968F">exemplo animado</div></div>`, { position: 'absolute', left: '0px', top: '0px', width: '640px', height: '900px', transformOrigin: '50% 50%' });
      fade(phone, 0);
      // a brecha: regra escrita na tela
      const rule = el(front, 'div', '', '', { position: 'absolute', left: '540px', top: '520px', padding: '26px 38px', borderRadius: '28px', background: '#F4EEDF', border: '6px solid #14241C', font: '900 64px/1.15 var(--display)', color: '#14241C', textAlign: 'center', whiteSpace: 'nowrap', opacity: '0' });
      const tb = phone.querySelector('#tb'), mic = phone.querySelector('#mic');
      return (t, key) => {
        let last = -9; for (const d of c.dings) if (t >= d) last = d;
        const k = t - last, swing = k < 1.4 ? Math.sin(k * 16) * 22 * Math.exp(-k * 3.2) : 0;
        const showBell = t < c.vira || k < 0.6 || (t >= c.ideia && t < c.noite) || (t >= c.silencio && t < c.passei) || (t >= c.nenhum && t < c.entrev);
        fade(bell, showBell ? 1 : 0); css(bell, { transform: `translate(-50%,0) scale(.72) rotate(${swing.toFixed(2)}deg) scale(${(1 + 0.12 * Math.exp(-k * 10) * (k < 1 ? 1 : 0)).toFixed(3)})` });
        const dk = k < 0.5 ? E.spring(clamp(k / 0.18)) : 0;
        fade(ding, k < 0.5 && t < c.jornal + 3 || (t >= c.seguinte && k < 0.5) ? Math.min(1, 1 - (k - 0.35) / 0.15) : 0);
        css(ding, { transform: `translate(-50%,-50%) rotate(-6deg) scale(${(0.5 + 0.6 * dk).toFixed(3)})` });
        fade(cross, t >= c.nenhum && t < c.entrev ? 1 : 0);
        const ruleOn = t >= c.brecha && t < c.app - 0.05; fade(rule, ruleOn ? 1 : 0);
        rule.innerHTML = t >= c.noite ? '🥔 ≠ 🧍' : '🔔 só toca se<br>alguém 👂 ouvir';
        if (ruleOn) { const rk = E.spring(clamp((t - (t >= c.noite ? c.noite : c.brecha)) / 0.3)); css(rule, { transform: `translate(-50%,-50%) rotate(-3deg) scale(${(0.4 + 0.6 * rk).toFixed(3)})`, font: t >= c.noite ? '900 150px/1 var(--display)' : '900 64px/1.15 var(--display)' }); }
        muffs.forEach((m) => css(m, { opacity: t >= c.viz && t < c.ideia ? '1' : '0' }));
        const nk = E.spring(clamp((t - c.jornal) / 0.35));
        fade(news, t >= c.jornal && t < c.viz ? 1 : 0); css(news, { transform: `translate(-50%,-50%) rotate(${(-4 + 360 * (1 - nk)).toFixed(1)}deg) scale(${(0.2 + 0.8 * nk).toFixed(3)})` });
        nn.textContent = String(Math.min(47, Math.max(1, Math.round(47 * clamp((t - c.jornal) / 1.3)))));
        const on = t >= c.app && t < S.t1.end + 0.1;
        if (on) { const kk = Math.min(1.05, E.spring(clamp((t - c.app) / 0.35))); fade(phone, Math.min(1, kk * 3)); css(phone, { left: 790, top: 1560 - 760 * Math.min(1, kk), transform: 'translate(-50%,-50%) scale(.78) rotate(4deg)' }); } else fade(phone, 0);
        tb.innerHTML = t >= S.t1.at ? 'Quase! 😄<br>Sem o "am":<br><b>I agree.</b>' : 'Concorde com<br>a sua chefe 👇';
        mic.style.transform = `scale(${(t >= S.y4.at && t < S.y4.end ? 1 + 0.08 * Math.sin(t * 18) : 1).toFixed(3)})`;
      };
    },
    hideCap: () => false,
  });
}
