// R2 · "E se você assistisse série sem legenda todo dia?" (Priscila e Nina). Regra: o "volta dez segundos"
// sai da TV e entra na vida, até a amiga precisar dele (callback invertido: "…Desde terça, né?").
import { reel, place, bitmap, el, css, fade, clamp, E } from './reelkit.js';
import { livingBackSVG, sofaFrontSVG, kitchenSVG } from './reels-scenes.js';
import { plain } from './reels-outfits.js';

const SEG = {
  n0: ['r2N', 0.18, 3.2, 'E se você assistisse série sem legenda todo dia?', 'nar'],
  s1: ['r2S1', 0.12, 1.8, "You can't just leave, Mark!", 'tv'],
  n1: ['r2N1', 0.1, 3.3, 'Pri… você tá nessa cena desde terça.', 'nina'],
  s2: ['r2S2', 0.25, 1.55, 'Watch me.', 'tv'],
  p1: ['r2P1', 0.55, 4.15, 'HAHAHA! …ah, entendi.', 'pri'],
  n2: ['r2N2', 0.1, 4.1, 'Aí ela falou pra ele que não ia, mas foi,|e chegando lá tava o ex dela com a—', 'nina'],
  p2: ['r2P2', 0.12, 1.28, 'Volta dez segundos.', 'pri'],
  n3: ['r2N3', 0.15, 2.18, 'Eu não sou série, porra.', 'nina'],
  n4: ['r2N4', 0.2, 2.58, 'Peraí… volta dez?', 'nina'],
  p3: ['r2P3', 0.08, 1.64, '…Desde terça, né?', 'pri'],
};

export async function create(ctx) {
  const pri = plain('priya'), nina = plain('nia');
  const scenes = {
    sofa: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'room', chars: {
      pri: place('pri', 520, 1840, 2.5, pri),
      nina: place('nina', 1000, 1840, 2.5, nina, { vis: (t) => t >= scenes._d10 }),
      ninaWalk: place('nina', 1000, 1760, 2.6, nina, { vis: (t) => t < scenes._d10 }),
    } },
    kitchen: { svg: kitchenSVG, w: 1440, h: 2400, amb: 'room', chars: { pri: place('pri', 470, 1760, 2.6, pri), nina: place('nina', 960, 1760, 2.6, nina) } },
  };
  return reel(ctx, {
    scenes, seg: SEG,
    en: new Set(['s1', 's2']),
    hi: { nar: '#F8C637', tv: '#B8F27A', nina: '#D3B4FF', pri: '#7FE3D5' },
    names: { nar: 'Narrador', tv: 'Série', nina: 'Nina', pri: 'Priscila' },
    punch: { n1: 'terça.', p1: 'entendi.', p2: 'segundos.', n3: 'porra.', p3: 'né?' },
    trans: { s1: 'Você não pode simplesmente ir embora, Mark!', s2: 'Me assiste.' },
    title: 'E se você assistisse série<br>sem legenda todo dia?',
    question: 'Quem aí volta a mesma<br>cena 10 vezes? 👀',
    poses: { remote: { armL: [10, 4, 'rest'], armR: [44, -96, 'fist'] }, remoteUp: { armL: [10, 4, 'rest'], armR: [70, -120, 'point'] }, popcorn: { armL: [30, -110, 'open'], armR: [40, -100, 'open'] }, gossip: { armL: [40, -40, 'open'], armR: [60, -20, 'open'] } },
    timeline({ put, at, c, S }) {
      put('n0', 0, { gain: 1.0 }); c.titleEnd = S.n0.end + 0.1;
      put('s1', 0.15, { gain: 0.8, fx: 'phone' }); c.rw = [S.s1.end + 0.05, S.s1.end + 0.35, S.s1.end + 0.33]; c.walk = S.s1.end + 0.3;
      at(S.s1.end + 0.38); put('n1', 0, { gain: 1.0 });
      c.d10 = S.n1.end + 0.38; scenes._d10 = c.d10; at(c.d10 + 0.35); put('s2', 0, { gain: 0.8, fx: 'phone' }); c.lt = S.s2.end + 0.05; c.silence = c.lt + 0.4; at(c.silence + 0.5); put('p1', 0, { gain: 1.1 });
      c.d100 = S.p1.end + 0.38; at(c.d100 + 0.35); put('n2', 0, { gain: 1.0 }); put('p2', 0.1, { gain: 1.2 }); put('n3', 0.35, { gain: 1.2 });
      c.d1000 = S.n3.end + 0.4; at(c.d1000 + 0.2); put('n4', 0, { gain: 1.1 }); c.look = S.n4.end + 0.1; put('p3', 0.7, { gain: 1.2 });
      c.cta = S.p3.end + 0.5;
      return c.cta + 2.0;
    },
    stages: (c) => [[0, 'DIA 1', 'no sofá'], [c.d10, 'DIA 10', 'na comédia'], [c.d100, 'DIA 100', 'na fofoca'], [c.d1000, 'DIA 1000', 'no sofá de novo']],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('sofa.pri', 'remote', X.WORRY, [-0.6, -0.3], -0.35);
      for (const r of c.rw) { pk('sofa.pri', r - 0.05, 'remoteUp', 0.12); pk('sofa.pri', r + 0.15, 'remote', 0.12); }
      init('sofa.ninaWalk', 'popcorn', X.DEADPAN, [-0.7, 0], -0.3); mv('sofa.ninaWalk', 'walk', c.walk, c.walk + 0.6, { x0: 500, x1: 0, dir: -1, f: 2.4, lean: 3 });
      xk('sofa.pri', S.n1.end - 0.4, X.DEADPAN, 0.25); lk('sofa.pri', S.n1.at + 0.3, [0.7, 0]); tk('sofa.pri', S.n1.at + 0.3, 0.3, 0.3);
      init('sofa.nina', 'rest', X.SWEET, [-0.6, -0.3], -0.3);
      xk('sofa.pri', c.d10 + 0.1, X.WORRY, 0.2); lk('sofa.pri', c.d10 + 0.1, [-0.6, -0.3]); tk('sofa.pri', c.d10 + 0.1, -0.35, 0.3);
      xk('sofa.nina', c.lt, 'laugh', 0.1); mv('sofa.nina', 'shake', c.lt, c.silence + 0.1, { amp: 2, f: 7 }); xk('sofa.nina', c.silence + 0.15, X.SWEET, 0.2);
      xk('sofa.pri', S.p1.at - 0.05, 'laugh', 0.08); pk('sofa.pri', S.p1.at - 0.05, 'laughBelly', 0.2); mv('sofa.pri', 'shake', S.p1.at, S.p1.at + 1.8, { amp: 3, f: 7 }); xk('sofa.pri', S.p1.at + 1.9, 'smallSmile', 0.2); pk('sofa.pri', S.p1.at + 1.9, 'remote', 0.3);
      lk('sofa.nina', S.p1.at + 0.6, [0.7, 0]); tk('sofa.nina', S.p1.at + 0.6, 0.3, 0.9); xk('sofa.nina', S.p1.at + 0.8, X.DEADPAN, 0.4);
      init('kitchen.nina', 'gossip', 'excited', [-0.7, 0], -0.3); init('kitchen.pri', 'rest', X.WORRY, [0.7, 0], 0.3);
      mv('kitchen.nina', 'lean', S.n2.at, S.n2.end, { rot: -4 });
      pk('kitchen.pri', S.p2.at - 0.1, 'remoteUp', 0.2); xk('kitchen.pri', S.p2.at - 0.1, X.DEADPAN, 0.15);
      xk('kitchen.nina', S.p2.end + 0.05, X.FURIOUS, 0.12); pk('kitchen.nina', S.n3.at - 0.05, 'explain', 0.2);
      xk('sofa.pri', c.d1000, 'laugh', 0.1); pk('sofa.pri', c.d1000, 'laughBelly', 0.2); mv('sofa.pri', 'shake', c.d1000, c.d1000 + 0.9, { amp: 2.4, f: 7 }); xk('sofa.pri', c.d1000 + 1.0, 'smallSmile', 0.2); pk('sofa.pri', c.d1000 + 1.0, 'rest', 0.3);
      xk('sofa.nina', S.n4.at - 0.05, X.WORRY, 0.12); pk('sofa.nina', S.n4.at - 0.1, 'remote', 0.2); lk('sofa.nina', S.n4.at, [-0.6, -0.3]); tk('sofa.nina', S.n4.at, -0.3, 0.3);
      lk('sofa.pri', c.look, [0.7, 0]); tk('sofa.pri', c.look, 0.35, 1.2); xk('sofa.pri', c.look + 0.2, X.SMUG, 0.5);
    },
    shots({ c, S, FR }) {
      const W = { s: 0.95, cx: 760, cy: 1340 }, TV = { s: 1.5, cx: 410, cy: 900 };
      return [
        { scene: 'sofa', t0: 0, t1: S.s1.at - 0.05, f: W, f2: { s: 1.1, cx: 700, cy: 1320 } },
        { scene: 'sofa', t0: S.s1.at - 0.05, t1: c.walk, f: TV, creep: 0.03 },
        { scene: 'sofa', t0: c.walk, t1: S.n1.end - 0.6, f: { s: 1.0, cx: 760, cy: 1320 }, creep: 0.02 },
        { scene: 'sofa', t0: S.n1.end - 0.6, t1: c.d10, f: FR('sofa', 'pri', 1.7, 540, 900), bump: S.n1.end - 0.5, amp: 0.04 },
        { scene: 'sofa', t0: c.d10, t1: c.lt + 0.2, f: TV, creep: 0.03 },
        { scene: 'sofa', t0: c.lt + 0.2, t1: S.p1.at + 1.9, f: { s: 1.05, cx: 760, cy: 1330 }, creep: 0.03, bump: S.p1.at, amp: 0.04 },
        { scene: 'sofa', t0: S.p1.at + 1.9, t1: c.d100, f: FR('sofa', 'nina', 1.7, 540, 900), creep: 0.03 },
        { scene: 'kitchen', t0: c.d100, t1: S.p2.at - 0.1, f: { s: 1.05, cx: 720, cy: 1320 }, f2: { s: 1.15, cx: 760, cy: 1300 } },
        { scene: 'kitchen', t0: S.p2.at - 0.1, t1: S.n3.at - 0.05, f: FR('kitchen', 'pri', 1.7, 540, 880), creep: 0.03 },
        { scene: 'kitchen', t0: S.n3.at - 0.05, t1: c.d1000, f: FR('kitchen', 'nina', 1.7, 540, 880), bump: S.n3.at + 0.9, amp: 0.05 },
        { scene: 'sofa', t0: c.d1000, t1: c.look, f: { s: 1.05, cx: 760, cy: 1330 }, creep: 0.03 },
        { scene: 'sofa', t0: c.look, t1: c.duration + 1, f: FR('sofa', 'pri', 1.6, 540, 900), f2: FR('sofa', 'pri', 1.9, 540, 880), win: [c.look, S.p3.end] },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      const DROPS = [[S.n1.at, S.n1.end + 0.4], [c.lt, S.p1.end + 0.2], [S.p2.at - 0.1, S.n3.end + 0.4], [c.look - 0.1, S.p3.end + 0.4]];
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: DROPS, bpm: 96, gain: 0.2, stages: [[0, 1], [c.d10, 2], [c.d100, 3], [c.d1000, 4], [c.cta, 6]] });
      for (const r of c.rw) sfx('scratch', r, { gain: 0.22 });
      for (const t0 of [c.d10, c.d100, c.d1000]) sfx('whoosh', t0 - 0.1, { gain: 0.12 });
      sfx('sample', c.lt, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 0.85, fadeOut: 0.3, gain: 0.3 });
      sfx('crickets', c.silence, { gain: 0.35 });
    },
    props({ sceneL, c, S }) {
      const sofa = el(sceneL.sofa.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1420px', width: '1440px', height: '700px' });
      bitmap(sofaFrontSVG(false), 1440, 700, 0.8).then((u) => { sofa.src = u; });
      const tv = el(sceneL.sofa.world, 'div', '', `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2B2F52,#4A3A6E);overflow:hidden">
        <div style="position:absolute;left:120px;bottom:0;width:130px;height:230px;border-radius:65px 65px 0 0;background:#14182E"></div><div style="position:absolute;left:150px;bottom:205px;width:72px;height:72px;border-radius:50%;background:#14182E"></div>
        <div style="position:absolute;right:130px;bottom:0;width:140px;height:250px;border-radius:70px 70px 0 0;background:#14182E"></div><div style="position:absolute;right:164px;bottom:226px;width:74px;height:74px;border-radius:50%;background:#14182E"></div>
        <div id="rw" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 30px;border-radius:20px;background:rgba(255,255,255,.92);font:700 64px/1 var(--display);color:#14241C;opacity:0">⏪ 10</div>
        <div id="lt" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font:700 40px/1 var(--ui);color:#FFFDF7;opacity:0">[risadas]</div></div>`, { position: 'absolute', left: '100px', top: '580px', width: '620px', height: '360px' });
      sceneL.sofa.world.insertBefore(tv, sceneL.sofa.world.children[1]);
      const rw = tv.querySelector('#rw'), lt = tv.querySelector('#lt');
      const pop = el(sceneL.sofa.front, 'div', '', '🍿', { position: 'absolute', left: '1450px', top: '1130px', font: '700 120px/1 var(--display)', opacity: '0' });
      return (t, key) => {
        const r = c.rw.some((x) => t >= x && t < x + 0.25);
        rw.style.opacity = r ? '1' : '0';
        lt.style.opacity = t >= c.lt && t < c.silence ? '1' : '0';
        const wk = t >= c.walk - 0.1 && t < c.d10;
        css(pop, { opacity: wk ? '1' : '0', transform: `translateX(${(wk ? -500 * E.inOut(clamp((t - c.walk) / 0.6)) : 0).toFixed(1)}px)` });
      };
    },
    fast: (c) => [[c.walk, c.walk + 0.6]],
  });
}
