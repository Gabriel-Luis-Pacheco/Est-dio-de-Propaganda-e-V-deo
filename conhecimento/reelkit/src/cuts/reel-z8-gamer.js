// Z8 · Jogando online com gringos: "RÂSH B!" … a mãe grita "CAIO, VEM JANTAR!" e o time inteiro vira "VEM JANTAR!".
// Gancho 0–3 s: tiros + grito no headset em close.
import { reel, place, el, css, fade, clamp, E } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { bedroomSVG, kitchenSVG } from './reels-scenes.js';

const SEG = {
  c1: ['z8C1', null, null, 'GO GO GO! RÂSH B! RÂSH B!', 'caio'],
  j1: ['z8J1', null, null, 'Bro, cover me!', 'gringo'],
  c2: ['z8C2', null, null, 'Ai cóvar iú, bro!', 'caio'],
  v1: ['z8V1', null, null, 'CAIO! VEM JANTAR!', 'mae'],
  s1: ['z8S1', null, null, '…Vem jantar?', 'gringo2'],
  j2: ['z8J2', null, null, 'VEM JANTAR! VEM JANTAR!', 'gringo'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = {
    room: { svg: () => bedroomSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { caio: place('caio', 720, 1800, 2.8, D.cam) } },
    kitchen: { svg: kitchenSVG, w: 1440, h: 2400, amb: 'room', chars: { mae: place('mae', 720, 1760, 2.9, D.vera) } },
  };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set(['j1', 's1', 'j2']),
    hi: { caio: '#7FE3D5', gringo: '#F8C637', gringo2: '#D3B4FF', mae: '#FF9BD8' },
    names: { caio: 'Caio', gringo: 'Gringo', gringo2: 'Gringo 2', mae: 'Mãe' },
    punch: { c1: 'RÂSH B!', v1: 'VEM JANTAR!', s1: '…Vem jantar?', j2: 'VEM JANTAR!' },
    trans: { j1: 'Mano, me dá cobertura!' }, transBig: true,
    title: 'Jogando online com gringo<br>e a sua mãe chama 💀🎮',
    question: 'Marca o amigo que já passou<br>essa vergonha no jogo 🎮',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('c1', 0.0, { at: 0.08, gain: 1.15 }); c.gameEnd = 1.05; put('j1', 0.06, { gain: 1.0 }); put('c2', 0.04, { gain: 1.1 });
      c.mom = S.c2.end + 0.2; at(c.mom); put('v1', 0, { gain: 1.25 });
      c.freeze = S.v1.end + 0.05; at(c.freeze + 0.35); put('s1', 0, { gain: 1.0 }); put('j2', 0.12, { gain: 1.15 });
      c.cta = S.j2.end + 0.3; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('room.caio', 'clench', X.FURIOUS, [0, 0.2]);
      xk('room.caio', 0.08, 'speaking', 0.06); mv('room.caio', 'shake', 0.05, S.c1.end, { amp: 2, f: 6 });
      xk('room.caio', S.j1.end - 0.1, X.SMUG, 0.12); pk('room.caio', S.c2.at, 'thumb', 0.2);
      xk('room.caio', S.v1.at + 0.15, X.SHOCK, 0.06); pk('room.caio', S.v1.at + 0.15, 'shrink', 0.12); mv('room.caio', 'flinch', S.v1.at + 0.15, S.v1.at + 0.7, { amp: 1.8 });
      xk('room.caio', S.s1.at + 0.2, X.BLANK, 0.15); pk('room.caio', S.j2.at + 0.3, 'facepalm', 0.25); xk('room.caio', S.j2.at + 0.3, X.TIRED, 0.15);
      init('kitchen.mae', 'hands', X.FURIOUS, [0, 0.1]);
      pk('kitchen.mae', S.v1.at - 0.05, 'openWide', 0.12); mv('kitchen.mae', 'lean', S.v1.at, S.v1.end + 0.2, { rot: 6 });
    },
    shots({ c, S, FR }) {
      const C = (s, ey = 900) => FR('room', 'caio', s, 540, ey);
      return [
        { scene: 'room', t0: 0, t1: S.j1.at - 0.05, f: C(2.2, 880), shake: 1.05, bump: 1.05, amp: 0.06 },
        { scene: 'room', t0: S.j1.at - 0.05, t1: c.mom, f: C(1.6), creep: 0.04 },
        { scene: 'kitchen', t0: c.mom, t1: S.v1.end, f: FR('kitchen', 'mae', 1.9, 540, 900), bump: S.v1.at, amp: 0.07 },
        { scene: 'room', t0: S.v1.end, t1: S.j2.at - 0.05, f: C(2.4, 880), shake: S.v1.end },
        { scene: 'room', t0: S.j2.at - 0.05, t1: c.duration + 1, f: C(1.7), bump: S.j2.at, amp: 0.04 },
      ];
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[c.mom - 0.05, S.s1.end + 0.05]], bpm: 126, gain: 0.2, stages: [[0, 5], [S.j2.at, 5], [c.cta, 6]] });
      for (const t of [0.0, 0.14, 0.28, 0.9, 1.02, 1.8]) sfx('shot', t, { gain: 0.4 });
      sfx('shot', S.j1.at - 0.2, { gain: 0.3 }); sfx('shot', S.c2.end, { gain: 0.3 });
      sfx('scratch', S.v1.end, { gain: 0.3 }); sfx('crickets', S.v1.end + 0.05, { gain: 0.3 });
      sfx('sample', S.j2.at + 0.3, { file: 'audio/crowd-real/mixkit-424.wav', from: 0.55, len: 2.0, fadeOut: 0.7, gain: 0.35 });
    },
    props({ front, c, S }) {
      const feed = ['💀 xX_Hawk_Xx', '🎯 CAIO_BR', '💀 Ghost_TX'];
      const ui = el(front, 'div', '', `<div style="position:absolute;left:40px;top:470px;padding:18px 22px;border-radius:22px;background:rgba(10,14,24,.72);font:700 34px/1.5 var(--ui);color:#fff">
        <div style="color:#7FE3D5">🎙 voice · squad</div><div class="v1">🔊 Hawk (US)</div><div class="v2">🔊 Ghost (TX)</div><div style="color:#F8C637">🔊 CAIO_BR</div></div>
        <div class="kf" style="position:absolute;right:40px;top:470px;text-align:right;font:700 34px/1.5 var(--ui);color:#fff;padding:18px 22px;border-radius:22px;background:rgba(10,14,24,.72)">${feed.join('<br>')}</div>
        <div class="spam" style="position:absolute;left:40px;right:140px;top:660px;text-align:center;font:700 76px/1.3 var(--display);color:#F8C637;-webkit-text-stroke:9px #14241C;paint-order:stroke fill;opacity:0">💬 VEM JANTAR!! 🍝🍝</div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      // gancho 0–1 s: a tela do jogo em primeira pessoa (tiros sincronizados), depois corta pro Caio
      const shots0 = [0.0, 0.14, 0.28, 0.9];
      const game = el(front, 'div', '', `<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
          <rect width="1080" height="1920" fill="#2B2F3A"/><polygon points="0,0 1080,0 700,760 380,760" fill="#3E4656"/>
          <polygon points="0,1920 1080,1920 700,1160 380,1160" fill="#4A4032"/><polygon points="0,0 380,760 380,1160 0,1920" fill="#5B6476"/>
          <polygon points="1080,0 700,760 700,1160 1080,1920" fill="#525A6B"/><rect x="380" y="760" width="320" height="400" fill="#1C1F27"/>
          <rect x="455" y="820" width="170" height="110" rx="10" fill="#E8B23A"/><text x="540" y="902" text-anchor="middle" font-size="84" font-weight="800" fill="#1C1F27" font-family="sans-serif">B ➜</text>
          <polygon points="640,1920 1080,1500 1080,1920" fill="#20232B"/><rect x="760" y="1560" width="320" height="90" rx="14" transform="rotate(-38 760 1560)" fill="#15171D"/>
          <g stroke="#7CFF6B" stroke-width="8"><line x1="540" y1="900" x2="540" y2="930"/><line x1="540" y1="990" x2="540" y2="1020"/><line x1="480" y1="960" x2="510" y2="960"/><line x1="570" y1="960" x2="600" y2="960"/></g>
          <text x="980" y="1380" text-anchor="end" font-size="72" font-weight="800" fill="#FFFDF7" font-family="sans-serif">30 / 90</text>
          <text x="100" y="1380" font-size="60" font-weight="800" fill="#FF6A6A" font-family="sans-serif">♥ 37</text></svg>
        <div class="flash" style="position:absolute;left:760px;top:1300px;width:300px;height:300px;margin:-150px;border-radius:50%;background:radial-gradient(circle,#FFF6C8 0%,#FFB23A 35%,rgba(255,120,0,0) 70%);opacity:0"></div>
        <div class="hurt" style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 50%,rgba(0,0,0,0) 55%,rgba(200,20,20,.55) 100%);opacity:0"></div>`, { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px' });
      const flash = game.querySelector('.flash'), hurt = game.querySelector('.hurt');
      const spam = ui.querySelector('.spam');
      fade(ui, 0);
      return (t, key) => { const g = t < c.gameEnd; fade(game, g ? 1 : 0); if (g) { const d = Math.min(...shots0.map((x) => (t >= x ? t - x : 9))); css(flash, { opacity: d < 0.07 ? '1' : '0' }); css(hurt, { opacity: String(Math.max(0, 0.9 - t * 1.5)) }); css(game, { transform: `translate(${(d < 0.1 ? 10 * Math.sin(t * 90) : 0).toFixed(1)}px, ${(d < 0.1 ? 8 : 0)}px)` }); }
        fade(ui, key === 'room' && !g ? 1 : 0); css(spam, { opacity: t >= S.j2.at + 0.2 && t < c.cta ? '1' : '0' }); };
    },
    hideCap: () => false,
  });
}
