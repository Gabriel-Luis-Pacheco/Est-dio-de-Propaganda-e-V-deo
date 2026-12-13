// R7 · "Fala um negocinho em inglês aí" (ceia de Natal, 09/12/2026). Recado feito para ENVIAR (playbook 07/12):
// rosto grande desde o quadro 0, frase no topo, sem selo de DIA, termina na piada. Tio Beto pede inglês na ceia,
// o Caio solta um inglês perfeito xingando o peru, o tio chora de orgulho… e a vó Helena entende tudo.
import { reel, place, el, css, fade, clamp, E, bitmap } from './reelkit.js';
import { plain } from './reels-outfits.js';

const open = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;
const LIGHTS = ['#FFD45E', '#FF6B6B', '#7FE3D5', '#B8F27A', '#FF9BD8'];

/** Sala de jantar à noite: parede quente, árvore de Natal com pisca-pisca, guirlanda na janela, varal de luz. */
function ceiaBackSVG() {
  const W = 1800, garland = Array.from({ length: 19 }, (_, i) => { const x = 60 + i * 95, y = 300 + 46 * Math.sin((i / 18) * Math.PI * 3) ** 2; return `<circle cx="${x}" cy="${y}" r="15" fill="${LIGHTS[i % 5]}"/><circle cx="${x}" cy="${y}" r="34" fill="${LIGHTS[i % 5]}" opacity=".22"/>`; }).join('');
  const wire = `<path d="M0 290 ${Array.from({ length: 37 }, (_, i) => { const x = i * 50, y = 290 + 46 * Math.sin((i / 36) * Math.PI * 3) ** 2; return `L${x} ${y}`; }).join(' ')}" stroke="#2B3A2E" stroke-width="5" fill="none"/>`;
  const tree = (x, y, s) => { let g = `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-20" width="52" height="90" fill="#7A4B2C"/>`;
    [[0, -760, 150], [0, -560, 230], [0, -330, 310]].forEach(([cx, cy, w]) => { g += `<path d="M${cx} ${cy - 220} L${cx + w} ${cy + 140} Q${cx} ${cy + 190} ${cx - w} ${cy + 140} Z" fill="#2F8F5B"/><path d="M${cx} ${cy - 220} L${cx - w} ${cy + 140} Q${cx - w * 0.4} ${cy + 175} ${cx - w * 0.1} ${cy + 182} Z" fill="#257A4C"/>`; });
    for (let i = 0; i < 22; i++) { const yy = -900 + i * 40, ww = 60 + i * 12, xx = ((i * 137) % (ww * 2)) - ww; g += `<circle cx="${xx}" cy="${yy}" r="13" fill="${LIGHTS[i % 5]}"/><circle cx="${xx}" cy="${yy}" r="30" fill="${LIGHTS[i % 5]}" opacity=".25"/>`; }
    g += `<path d="M0 -1040 l22 48 52 6 -38 36 10 52 -46 -26 -46 26 10 -52 -38 -36 52 -6z" fill="#FFD45E"/>`;
    g += `<rect x="-150" y="40" width="110" height="90" rx="8" fill="#E2503A"/><rect x="-102" y="40" width="14" height="90" fill="#FFD45E"/><rect x="40" y="60" width="130" height="70" rx="8" fill="#7FB8F2"/><rect x="96" y="60" width="14" height="70" fill="#FFFDF7"/></g>`; return g; };
  return `${open(W, 2400)}<rect width="${W}" height="2400" fill="#7A3B3B"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 96}" y="0" width="44" height="1760" fill="#6B3434" opacity=".55"/>`).join('')}
<radialGradient id="glow" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#FFC977" stop-opacity=".55"/><stop offset="1" stop-color="#FFC977" stop-opacity="0"/></radialGradient><rect width="${W}" height="2400" fill="url(#glow)"/>
<rect x="640" y="520" width="520" height="640" rx="14" fill="#FFF3DF"/><rect x="664" y="544" width="472" height="592" fill="#1E2A4F"/><circle cx="1010" cy="660" r="44" fill="#FFF3C4"/>
${Array.from({ length: 5 }, (_, i) => `<rect x="${664 + i * 95}" y="${930 + (i % 2) * 60}" width="88" height="300" fill="#2E3B66"/>`).join('')}<rect x="893" y="544" width="14" height="592" fill="#FFF3DF"/><rect x="664" y="833" width="472" height="14" fill="#FFF3DF"/>
<circle cx="900" cy="520" r="96" fill="none" stroke="#2F8F5B" stroke-width="40"/><path d="M870 600 l30 22 30 -22 -8 44 -22 -10 -22 10z" fill="#E2503A"/>
${tree(1540, 1700, 1.05)}${wire}${garland}
<rect x="120" y="620" width="230" height="300" rx="8" fill="#5A3A26"/><rect x="138" y="638" width="194" height="264" fill="#F4D8A8"/><circle cx="235" cy="740" r="52" fill="#E8A87C"/><rect x="170" y="800" width="130" height="102" rx="30" fill="#2F8F5B"/>
<rect y="1760" width="${W}" height="640" fill="#5A3326"/>${close}`;
}
const close = '</svg>';
/** A mesa da ceia (peça da frente, cobre as pernas): toalha vermelha, peru, farofa, rabanada, panetone, guaraná. */
function ceiaFrontSVG() {
  const W = 1800;
  return `${open(W, 1700)}<rect x="0" y="90" width="${W}" height="1610" fill="#C8352E"/>${Array.from({ length: 36 }, (_, i) => `<rect x="${i * 52}" y="90" width="18" height="1610" fill="#A82A25" opacity=".5"/>`).join('')}
<rect x="0" y="70" width="${W}" height="44" rx="14" fill="#FFFDF7"/><path d="M0 114 ${Array.from({ length: 37 }, (_, i) => `Q${i * 50 + 25} 150 ${(i + 1) * 50} 114`).join(' ')}" fill="#FFFDF7"/>
<ellipse cx="900" cy="70" rx="250" ry="62" fill="#EDE6DA"/><ellipse cx="900" cy="58" rx="200" ry="46" fill="#D9CFBF"/>
<path d="M740 60 Q760 -90 900 -100 Q1040 -90 1060 60 Z" fill="#C9772E"/><path d="M780 40 Q800 -60 900 -70 Q960 -66 990 -30" stroke="#E7A14E" stroke-width="22" fill="none" stroke-linecap="round"/>
<path d="M1050 10 q60 -40 90 -10 q20 26 -10 40" stroke="#C9772E" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="1138" cy="36" r="20" fill="#FFFDF7"/>
<path d="M752 10 q-60 -40 -90 -10 q-20 26 10 40" stroke="#C9772E" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="664" cy="36" r="20" fill="#FFFDF7"/>
<ellipse cx="440" cy="76" rx="150" ry="44" fill="#EDE6DA"/><ellipse cx="440" cy="62" rx="114" ry="32" fill="#E8B96A"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${360 + (i * 47) % 160}" cy="${50 + (i * 13) % 26}" r="6" fill="#B9853D"/>`).join('')}
<ellipse cx="1360" cy="76" rx="150" ry="44" fill="#EDE6DA"/>${[0, 1, 2, 3].map((i) => `<rect x="${1270 + i * 46}" y="${26 + (i % 2) * 8}" width="60" height="36" rx="12" fill="#E8A65A" transform="rotate(${-10 + i * 7} ${1300 + i * 46} 44)"/>`).join('')}
<path d="M1580 70 Q1580 -60 1640 -70 Q1700 -60 1700 70 Z" fill="#E6B45A"/><path d="M1580 -10 H1700" stroke="#7A3B2C" stroke-width="10"/><rect x="1586" y="30" width="108" height="40" fill="#2F8F5B"/>
<rect x="160" y="-130" width="64" height="200" rx="22" fill="#2F8F5B"/><rect x="176" y="-170" width="32" height="50" rx="8" fill="#2F8F5B"/><rect x="160" y="-40" width="64" height="56" fill="#E2503A"/>
${close}`;
}

const SEG = {
  t1: ['r7T1', 0.24, 3.55, 'Ô Caio!|Fala um negocinho em inglês aí pra família!', 'beto'],
  c1: ['r7C1', 0.18, 1.62, '…Merry Christmas?', 'caio'],
  t2: ['r7T2', 0.1, 2.75, 'Ah, isso até eu sei!|Fala difícil!', 'beto'],
  c2a: ['r7C2', 0.13, 1.68, 'Uncle, I love you.', 'caio'],
  c2b: ['r7C2', 2.06, 4.16, 'But this turkey is dry as hell,', 'caio'],
  c2c: ['r7C2', 4.46, 6.12, 'and you still owe me fifty bucks.', 'caio'],
  t3: ['r7T3', 0.1, 2.1, 'Que lindo…|traduz aí!', 'beto'],
  c3: ['r7C3', 0.1, 1.18, 'Feliz Natal, tio.', 'caio'],
  t4: ['r7T4', 0.72, 2.4, 'Eu te amo, moleque!', 'beto'],
  h1: ['r7H1', 0.14, 2.62, 'He said your turkey is dry, Roberto.', 'helena'],
};

export async function create(ctx) {
  const scenes = {
    ceia: { svg: ceiaBackSVG, w: 1800, h: 2400, amb: 'murmur', chars: {
      beto: place('beto', 380, 1760, 2.55, plain('dante')),
      vera: place('vera', 1180, 1760, 2.5, plain('vera')),
      caio: place('caio', 820, 1760, 2.55, plain('cam')),
      helena: place('helena', 1470, 1760, 2.7, plain('evelyn')),
    } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['c1', 'c2a', 'c2b', 'c2c', 'h1']),
    hi: { beto: '#F8C637', caio: '#7FE3D5', helena: '#FF9BD8' },
    names: { beto: 'Tio Beto', caio: 'Caio', helena: 'Vó Helena' },
    punch: { t2: 'difícil!', c2b: 'dry as hell,', c2c: 'fifty bucks.', h1: 'dry, Roberto.' },
    trans: { c1: '(Feliz Natal?)', c2a: 'Tio, eu te amo.', c2b: 'Mas esse peru tá seco pra caralho,', c2c: 'e você ainda me deve cinquenta conto.', h1: 'Ele disse que o seu peru tá seco, Roberto.' },
    title: 'O tio pediu inglês…<br>a vó entendeu TUDO 💀',
    transBig: true,
    question: 'Marca o primo que vai ser<br>o "fala inglês aí" do Natal 🎄',
    capY: () => 1235, titleY: 290, questionY: 300,
    poses: {
      pointCaio: { armL: [10, 4, 'rest'], armR: [80, 100, 'point'] },
      toast: { armL: [10, 4, 'rest'], armR: [60, -150, 'open'] },
      hugAir: { armL: [70, 40, 'open'], armR: [70, 40, 'open'] },
      sip: { armL: [10, 4, 'rest'], armR: [30, -150, 'fist'] },
    },
    timeline({ put, at, c, S }) {
      put('t1', 0.05, { gain: 1.15 }); 
      c.dread = (S.t1.words[6]?.t ?? S.t1.at + 1.8) - 0.08; c.freeze = S.t1.end + 0.05; at(c.freeze + 0.5); put('c1', 0, { gain: 1.0 });
      put('t2', 0.18, { gain: 1.15 });
      c.smirk = S.t2.end + 0.08; at(c.smirk + 0.42); put('c2a', 0, { gain: 1.05 }); put('c2b', 0.22, { gain: 1.05 }); put('c2c', 0.2, { gain: 1.05 });
      c.silence = S.c2c.end + 0.05; at(c.silence + 0.75); put('t3', 0, { gain: 1.15 });
      put('c3', 0.2, { gain: 1.0 }); put('t4', 0.12, { gain: 1.2 }); c.cheer = S.t4.at + 0.1;
      c.turn = S.t4.end + 0.15; at(c.turn + 0.3); put('h1', 0, { gain: 1.1 });
      c.shock = S.h1.end + 0.08;
      c.cta = c.shock + 0.55; c.titleEnd = c.cta - 0.05;
      return c.cta + 2.1;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      // Tio Beto: festa → aponta → ri → emociona → chora → descobre
      init('ceia.beto', 'toast', 'excited', [0.6, 0], 0.3);
      xk('ceia.beto', S.t1.at, 'speaking', 0.1); pk('ceia.beto', S.t1.words[2]?.t ?? S.t1.at + 0.9, 'pointCaio', 0.25); mv('ceia.beto', 'lean', S.t1.at, S.t1.end, { rot: 5 });
      xk('ceia.beto', c.freeze, X.SMUG, 0.15);
      pk('ceia.beto', S.t2.at, 'laughBelly', 0.25); xk('ceia.beto', S.t2.at, 'laugh', 0.1); mv('ceia.beto', 'shake', S.t2.at, S.t2.at + 1.2, { amp: 2, f: 6 }); pk('ceia.beto', S.t2.words[5]?.t ?? S.t2.at + 1.5, 'pointCaio', 0.2); xk('ceia.beto', S.t2.words[5]?.t ?? S.t2.at + 1.5, 'speaking', 0.1);
      xk('ceia.beto', S.c2a.at + 0.3, X.SWEET, 0.2); pk('ceia.beto', S.c2a.at + 0.3, 'rest', 0.3);
      xk('ceia.beto', c.silence + 0.1, X.BLANK, 0.2);
      pk('ceia.beto', S.t3.at - 0.1, 'pray', 0.3); xk('ceia.beto', S.t3.at, X.WORRY, 0.2); mv('ceia.beto', 'shake', S.t3.at, S.t3.end, { amp: 1, f: 9 });
      xk('ceia.beto', S.c3.end, X.BLISS, 0.15); pk('ceia.beto', S.t4.at, 'hugAir', 0.25); mv('ceia.beto', 'shake', S.t4.at, S.t4.end + 0.6, { amp: 2.4, f: 8 });
      xk('ceia.beto', c.shock, X.SHOCK, 0.06); pk('ceia.beto', c.shock, 'shrink', 0.15); mv('ceia.beto', 'flinch', c.shock, c.shock + 0.45, { amp: 1.6 }); lk('ceia.beto', c.shock, [0.9, 0]); tk('ceia.beto', c.shock, 0.45, 0.15);
      // Caio: travado → "Merry Christmas?" → sorriso cínico olhando pra câmera → santinho
      init('ceia.caio', 'rest', X.SWEET, [-0.5, 0], -0.15);
      xk('ceia.caio', S.t1.words[0]?.t ?? 0.3, X.BLANK, 0.15); xk('ceia.caio', c.freeze, X.SHOCK, 0.1); pk('ceia.caio', c.freeze, 'shrink', 0.2); mv('ceia.caio', 'flinch', c.freeze, c.freeze + 0.4, { amp: 1 });
      xk('ceia.caio', S.c1.at - 0.05, 'embarrassed', 0.15); pk('ceia.caio', S.c1.at, 'scratch', 0.3);
      xk('ceia.caio', S.t2.at + 0.4, X.DEADPAN, 0.2); pk('ceia.caio', S.t2.at + 0.4, 'rest', 0.3);
      xk('ceia.caio', c.smirk, X.SMUG, 0.12); tk('ceia.caio', c.smirk, 0, 0.3); lk('ceia.caio', c.smirk, [0, 0]); mv('ceia.caio', 'lean', c.smirk, S.c2c.end, { rot: -4 });
      pk('ceia.caio', S.c2a.at, 'chest', 0.3); xk('ceia.caio', S.c2a.at, X.SWEET, 0.1);
      pk('ceia.caio', S.c2b.at, 'explain', 0.25); xk('ceia.caio', S.c2b.at, X.SMUG, 0.1);
      pk('ceia.caio', S.c2c.at, 'point', 0.25); lk('ceia.caio', S.c2c.at, [-0.7, 0]); tk('ceia.caio', S.c2c.at, -0.3, 0.25);
      pk('ceia.caio', c.silence, 'rest', 0.3); xk('ceia.caio', c.silence, X.SWEET, 0.2);
      xk('ceia.caio', S.c3.at - 0.05, X.SWEET, 0.1); pk('ceia.caio', S.c3.at, 'pray', 0.3);
      xk('ceia.caio', c.turn + 0.2, X.BLANK, 0.15); lk('ceia.caio', c.turn + 0.2, [0.8, 0]); tk('ceia.caio', c.turn + 0.2, 0.35, 0.2);
      xk('ceia.caio', c.shock, X.WORRY, 0.1); pk('ceia.caio', c.shock + 0.1, 'facepalm', 0.25);
      // tia Vera e vó Helena reagem
      init('ceia.vera', 'hands', X.SWEET, [-0.6, 0], -0.25);
      xk('ceia.vera', c.freeze, X.BLANK, 0.15); xk('ceia.vera', c.smirk + 0.3, X.SWEET, 0.2); xk('ceia.vera', c.silence + 0.1, X.BLANK, 0.2);
      pk('ceia.vera', c.cheer, 'cheer', 0.25); xk('ceia.vera', c.cheer, X.BLISS, 0.15); mv('ceia.vera', 'hop', c.cheer + 0.1, c.cheer + 0.6, { h: 18 });
      pk('ceia.vera', c.turn, 'hands', 0.3); xk('ceia.vera', c.shock, X.SHOCK, 0.08);
      init('ceia.helena', 'hands', X.SWEET, [-0.7, 0], -0.3);
      xk('ceia.helena', c.freeze, X.BLANK, 0.15);
      xk('ceia.helena', S.c2b.at + 0.4, X.DEADPAN, 0.25); mv('ceia.helena', 'lean', S.c2b.at + 0.4, S.c2c.end, { rot: -3 });
      xk('ceia.helena', c.cheer, X.DEADPAN, 0.1);
      xk('ceia.helena', S.h1.at - 0.1, 'speaking', 0.1); pk('ceia.helena', S.h1.at, 'sip', 0.3); lk('ceia.helena', S.h1.at, [-0.9, 0]); tk('ceia.helena', S.h1.at, -0.35, 0.2);
      xk('ceia.helena', S.h1.end + 0.05, X.DEADPAN, 0.12);
    },
    shots({ c, S, FR }) {
      const B = (s, cx = 540, ey = 900) => FR('ceia', 'beto', s, cx, ey), C = (s, cx = 540, ey = 900) => FR('ceia', 'caio', s, cx, ey), H = (s) => FR('ceia', 'helena', s, 540, 900);
      return [
        { scene: 'ceia', t0: 0, t1: c.dread, f: B(1.55, 560, 960), f2: B(1.7, 560, 940) },
        { scene: 'ceia', t0: c.dread, t1: c.freeze, f: C(1.75, 540, 910), f2: C(1.9, 540, 900) },
        { scene: 'ceia', t0: c.freeze, t1: S.t2.at - 0.05, f: C(1.9, 540, 900), bump: c.freeze, amp: 0.06 },
        { scene: 'ceia', t0: S.t2.at - 0.05, t1: c.smirk, f: B(1.6, 560, 940), creep: 0.04 },
        { scene: 'ceia', t0: c.smirk, t1: S.c2b.at - 0.05, f: C(1.7, 540, 920), f2: C(1.85, 540, 900) },
        { scene: 'ceia', t0: S.c2b.at - 0.05, t1: S.c2c.at - 0.05, f: C(2.05, 540, 880), bump: S.c2b.at, amp: 0.04 },
        { scene: 'ceia', t0: S.c2c.at - 0.05, t1: c.silence, f: C(1.75, 560, 900), creep: 0.03 },
        { scene: 'ceia', t0: c.silence, t1: S.t3.at - 0.05, f: { s: 0.9, cx: 880, cy: 1260 } },
        { scene: 'ceia', t0: S.t3.at - 0.05, t1: S.c3.at - 0.05, f: B(1.85, 540, 900), creep: 0.05 },
        { scene: 'ceia', t0: S.c3.at - 0.05, t1: S.t4.at - 0.05, f: C(1.9, 540, 900) },
        { scene: 'ceia', t0: S.t4.at - 0.05, t1: c.turn, f: { s: 0.7, cx: 880, cy: 1180 }, creep: 0.05, bump: S.t4.at, amp: 0.04 },
        { scene: 'ceia', t0: c.turn, t1: c.shock, f: H(2.0), f2: H(2.15) },
        { scene: 'ceia', t0: c.shock, t1: c.duration + 1, f: B(2.0, 540, 900), shake: c.shock },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[c.freeze, S.c1.end + 0.2], [c.silence, S.t3.at + 0.3], [c.turn, duration + 1]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 104, gain: 0.18, stages: [[0, 2], [c.smirk, 3], [c.cheer, 4], [c.cta, 6]] });
      sfx('scratch', c.freeze, { gain: 0.3 }); sfx('tick', c.freeze + 0.2, { gain: 0.3 });
      sfx('whoosh', c.smirk + 0.05, { gain: 0.14 });
      sfx('crickets', c.silence + 0.05, { gain: 0.35 });
      sfx('sample', c.cheer, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 1.6, fadeOut: 0.6, gain: 0.45 });
      sfx('impact', c.shock, { gain: 0.4 }); sfx('sample', c.shock + 0.25, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.2, fadeOut: 0.8, gain: 0.4 }); sfx('scratch', c.shock + 0.02, { gain: 0.25 });
    },
    props({ sceneL, c, S }) {
      const tbl = el(sceneL.ceia.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1430px', width: '1800px', height: '1700px' });
      bitmap(ceiaFrontSVG(), 1800, 1700, 0.8).then((u) => { tbl.src = u; });
      const tear = (x, y) => el(sceneL.ceia.front, 'div', '', '', { position: 'absolute', left: `${x}px`, top: `${y}px`, width: '22px', height: '34px', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: '#8FD8FF', opacity: '0' });
      const tears = [tear(318, 1290), tear(420, 1290)];
      return (t) => {
        const on = t >= S.t3.at && t < c.shock;
        tears.forEach((d, i) => { const k = ((t - S.t3.at) * 1.6 + i * 0.5) % 1; css(d, { opacity: on ? String(1 - k) : '0', transform: `translateY(${(k * 90).toFixed(1)}px)` }); });
      };
    },
  });
}
