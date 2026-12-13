// Z21 · "Dá pra concordar sem dizer 'Me too'?" — formato do ref (evebraga.english, 13 s), v2 depois da crítica do
// fundador ("ficou ruim"). O que o ref tem e a v1 não tinha: MÃOS de verdade (uma segura a folha, a outra vira cada
// aba com o dedo), letra À MÃO de caneta, a folha ENCHENDO o quadro, a aba dobrando para fora mostrando o verso, e
// o ritmo de quem está mostrando pra alguém (pausa curta, vira, próxima). Gancho escrito no topo do 1º quadro.
// Coisa do BataTalk: as frases são de Batata City (batata, café) e um Tato rabiscado no canto.
import { reel, el, css, clamp, lerp, E } from './reelkit.js';

const ROWS = [
  ['I like potatoes', 'So do I', '#2747A0'],
  ['I am tired', 'So am I', '#D0342C'],
  ['I went to the café', 'So did I', '#2747A0'],
  ['I have been there', 'So have I', '#D0342C'],
  ['I can swim', 'So can I', '#2747A0'],
  ['I will go', 'So will I', '#D0342C'],
  ['I would do it', 'So would I', '#2747A0'],
];
const FLIP = [0.75, 2.05, 3.25, 4.4, 5.5, 6.55, 7.6];
const DUR = 9.6;
const SX = 20, SY = 430, SW = 1040, RH = 150, TOP = 96; // folha em coordenadas de tela
const FLAP_W = 330;
const HAND = '#E9B58C', HAND_D = '#C98E66', SLEEVE = '#2E9E78';
const hand = () => `<svg width="380" height="620" viewBox="0 0 380 620"><path d="M150 360 L120 620 L330 620 L300 380Z" fill="${SLEEVE}"/><path d="M130 600 L330 600" stroke="#1E6B4F" stroke-width="16"/>
<path d="M110 250 C100 170 130 120 175 118 C190 70 230 70 240 110 L250 40 C254 8 296 8 298 44 L292 170 C320 150 350 170 340 205 C352 230 345 262 320 270 C330 310 300 380 240 390 L160 392 C120 380 115 320 110 250Z" fill="${HAND}"/>
<path d="M175 118 C170 160 178 200 190 215 M240 110 C236 150 240 190 250 210 M292 170 C290 200 296 222 306 236" stroke="${HAND_D}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
<ellipse cx="274" cy="30" rx="16" ry="11" fill="#F6D7C1" opacity=".9"/></svg>`;
const holdHand = () => `<svg width="420" height="520" viewBox="0 0 420 520"><path d="M60 300 L0 520 L230 520 L250 330Z" fill="${SLEEVE}"/>
<path d="M90 300 C60 220 90 150 150 140 C200 60 300 50 340 90 C380 120 370 170 330 180 C360 210 350 250 310 255 C320 290 290 320 250 320 L130 330 C110 325 98 315 90 300Z" fill="${HAND}"/>
<path d="M200 120 C230 150 260 170 300 175 M220 210 C250 225 280 235 310 250" stroke="${HAND_D}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
const tableSVG = () => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><radialGradient id="l" cx="45%" cy="40%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs><rect width="1080" height="1920" fill="#7A4A2A"/>
${Array.from({ length: 16 }, (_, i) => `<rect x="0" y="${i * 122}" width="1080" height="120" fill="${['#7E4D2C', '#744526', '#83532F', '#6F4224'][i % 4]}"/><path d="M0 ${i * 122 + 50} C260 ${i * 122 + 30} 640 ${i * 122 + 84} 1080 ${i * 122 + 46}" stroke="#5E361C" stroke-width="3" fill="none" opacity=".45"/><path d="M0 ${i * 122 + 92} C380 ${i * 122 + 104} 720 ${i * 122 + 70} 1080 ${i * 122 + 96}" stroke="#93613B" stroke-width="2" fill="none" opacity=".35"/>`).join('')}<rect width="1080" height="1920" fill="url(#l)"/></svg>`;
const PEN = "'Ink Free','Segoe Print','Comic Sans MS',cursive";

export async function create(ctx) {
  const scenes = { mesa: { svg: tableSVG, w: 1080, h: 1920, amb: 'hush', blur: 0.6, chars: {} } };
  return reel(ctx, {
    scenes, seg: {}, tempo: 1, slam: false, hi: {}, names: {},
    title: 'Dá pra concordar sem<br>dizer "Me too"? 🤔', question: '', titleY: 230,
    timeline({ c }) { c.cta = 1e6; c.titleEnd = DUR + 1; return DUR; },
    stages: () => [],
    act() {},
    shots() { return [{ scene: 'mesa', t0: 0, t1: DUR + 1, f: { s: 1, cx: 540, cy: 960 }, noSplit: true }]; },
    audio({ A, sfx, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], bpm: 104, gain: 0.26, stages: [[0, 3], [FLIP[3], 4]] });
      FLIP.forEach((t) => { sfx('tap', t - 0.1, { gain: 0.35 }); sfx('paper', t, { gain: 1.0 }); });
    },
    props({ front }) {
      const rig = el(front, 'div', '', '', { position: 'absolute', left: '0px', top: '0px', width: '1080px', height: '1920px', transformOrigin: '50% 55%' });
      el(rig, 'div', '', '', { position: 'absolute', left: `${SX + 14}px`, top: `${SY + 22}px`, width: `${SW}px`, height: `${TOP + RH * 7 + 40}px`, background: 'rgba(20,10,4,.38)', filter: 'blur(14px)', borderRadius: '6px' });
      const sheet = el(rig, 'div', '', '', { position: 'absolute', left: `${SX}px`, top: `${SY}px`, width: `${SW}px`, height: `${TOP + RH * 7 + 40}px`, background: '#FFFEF8', borderRadius: '4px', perspective: '2200px',
        backgroundImage: `repeating-linear-gradient(180deg, transparent 0 ${RH - 3}px, #A9C8EA ${RH - 3}px ${RH}px)`, backgroundPosition: `0 ${TOP}px` });
      el(sheet, 'div', '', '', { position: 'absolute', left: '0', top: '0', width: `${SW}px`, height: `${TOP}px`, background: '#FFFEF8', borderBottom: '4px solid #E7A1A1' });
      el(sheet, 'div', '', '', { position: 'absolute', left: '70px', top: '0px', width: '4px', height: '100%', background: '#E7A1A1' });
      el(sheet, 'div', '', '<svg width="110" height="84" viewBox="0 0 96 74" fill="none" stroke="#2747A0" stroke-width="3.6" stroke-linecap="round"><path d="M14 40c-4-20 14-34 36-32s38 14 34 32-22 28-42 26S16 56 14 40z"/><circle cx="38" cy="34" r="3" fill="#2747A0"/><circle cx="58" cy="32" r="3" fill="#2747A0"/><path d="M40 46c6 6 14 6 20-1"/></svg>', { position: 'absolute', right: '30px', top: '4px', transform: 'rotate(8deg)' });
      el(sheet, 'div', '', 'agreeing 101', { position: 'absolute', left: '96px', top: '26px', font: `52px/1 ${PEN}`, color: '#555', transform: 'rotate(-1.5deg)' });
      const pen = (txt, col, st) => el(sheet, 'div', '', txt, { position: 'absolute', font: `62px/1 ${PEN}`, color: col, whiteSpace: 'nowrap', WebkitTextStroke: `1.6px ${col}`, ...st });
      const flaps = ROWS.map(([a, b, col], i) => {
        const y = TOP + i * RH + 34;
        pen(a, col, { left: '96px', top: `${y}px`, transform: `rotate(${(i % 3 - 1) * 0.6}deg)` });
        pen(b, col, { right: '46px', top: `${y}px`, transform: `rotate(${(i % 2 ? -1 : 1) * 0.8}deg)` });
        // aba: frente lilás e verso mais escuro, dobradiça na borda direita (dobra para fora da folha)
        const flap = el(sheet, 'div', '', '', { position: 'absolute', right: '-2px', top: `${TOP + i * RH + 6}px`, width: `${FLAP_W}px`, height: `${RH - 12}px`, transformOrigin: '100% 50%', transformStyle: 'preserve-3d' });
        el(flap, 'div', '', '', { position: 'absolute', inset: '0', background: 'linear-gradient(180deg,#D8D0FB,#C5BAF3)', borderRadius: '3px', backfaceVisibility: 'hidden', boxShadow: 'inset -6px 0 0 rgba(90,70,170,.18)' });
        el(flap, 'div', '', '', { position: 'absolute', inset: '0', background: 'linear-gradient(180deg,#B9ADEE,#A99BE6)', borderRadius: '3px', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' });
        const sh = el(sheet, 'div', '', '', { position: 'absolute', right: '0px', top: `${TOP + i * RH + 6}px`, width: `${FLAP_W}px`, height: `${RH - 12}px`, background: 'rgba(40,30,90,.22)', filter: 'blur(8px)', opacity: '0', transformOrigin: '100% 50%' });
        return { flap, sh };
      });
      const hold = el(rig, 'div', '', holdHand(), { position: 'absolute', left: '-150px', top: `${SY + TOP + RH * 7 - 40}px`, transform: 'rotate(-18deg)' });
      const fing = el(rig, 'div', '', hand(), { position: 'absolute', left: '0px', top: '0px', transformOrigin: '274px 30px' });
      // trajetória do dedo: chega na borda esquerda da aba, arrasta para a direita junto com a dobra, recua
      const flapX = SX + SW - FLAP_W + 30, rowY = (i) => SY + TOP + i * RH + RH / 2;
      const fingerAt = (t) => {
        const rest = [880, 1760];
        for (let i = 0; i < FLIP.length; i++) {
          const t0 = FLIP[i] - 0.42, t1 = FLIP[i], t2 = FLIP[i] + 0.3, t3 = FLIP[i] + 0.62;
          const from = i ? [SX + SW + 40, rowY(i - 1) + 40] : rest;
          if (t < t0 && i === 0) return { x: rest[0], y: rest[1], press: 0 };
          if (t >= t0 && t < t1) { const u = E.inOut((t - t0) / (t1 - t0)); return { x: lerp(from[0], flapX, u), y: lerp(from[1], rowY(i), u) - 30 * Math.sin(Math.PI * u), press: u > 0.8 ? (u - 0.8) * 5 : 0 }; }
          if (t >= t1 && t < t2) { const u = E.out((t - t1) / (t2 - t1)); return { x: lerp(flapX, SX + SW + 60, u), y: rowY(i) - 10 * u, press: 1 - u }; }
          if (t >= t2 && (i === FLIP.length - 1 || t < FLIP[i + 1] - 0.42)) { const u = E.out(clamp((t - t2) / (t3 - t2))); const end = i === FLIP.length - 1 ? [960, 1960] : [SX + SW + 40, rowY(i) + 40]; return { x: lerp(SX + SW + 60, end[0], u), y: lerp(rowY(i) - 10, end[1], u), press: 0 }; }
        }
        return { x: rest[0], y: rest[1], press: 0 };
      };
      return (t) => {
        // a folha balança de leve na mão, como quem mostra pra câmera
        css(rig, { transform: `translate(${(Math.sin(t * 1.1) * 5).toFixed(2)}px, ${(Math.sin(t * 0.8 + 1) * 6).toFixed(2)}px) rotate(${(-0.6 + Math.sin(t * 0.7) * 0.4).toFixed(3)}deg)` });
        flaps.forEach(({ flap, sh }, i) => {
          const k = E.inOut(clamp((t - FLIP[i]) / 0.34)), kb = E.inOut(clamp((t - (DUR - 0.35 + i * 0.02)) / 0.3));
          const kk = k * (1 - kb);
          css(flap, { transform: `rotateY(${(-178 * kk).toFixed(1)}deg)` });
          css(sh, { opacity: (Math.sin(Math.PI * kk) * 0.9).toFixed(3), transform: `scaleX(${(1 - kk).toFixed(3)})` });
        });
        const p = fingerAt(t);
        css(fing, { transform: `translate(${(p.x - 274).toFixed(1)}px, ${(p.y - 30).toFixed(1)}px) rotate(-16deg) scale(${(1 - 0.05 * p.press).toFixed(3)})` });
        css(hold, { transform: `rotate(${(-18 + Math.sin(t * 0.7) * 0.6).toFixed(2)}deg)` });
      };
    },
    hideCap: () => true,
  });
}
