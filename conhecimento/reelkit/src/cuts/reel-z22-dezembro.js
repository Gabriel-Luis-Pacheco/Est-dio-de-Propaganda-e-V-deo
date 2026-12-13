// Z22 · "Como tá seu dezembro? Eu:" — cópia fiel do formato do ref (relatablebun, 8 s): um quadro só, fundo verde
// de Natal com pisca-pisca, a personagem segurando o celular na maquininha, o valor da maquininha subindo a cada
// "plim" de pagamento por aproximação, presentes se empilhando, notinha crescendo e a cara cada vez mais triste.
// Sem fala, sem pergunta no fim, loop seco. Coisa do BataTalk: a Yasmin e o mundo de Batata City.
import { reel, place, el, css, clamp, E } from './reelkit.js';
import { withPhone } from './reels-outfits.js';

const TAPS = [0.45, 1.25, 1.95, 2.55, 3.05, 3.5, 3.9, 4.25, 4.55, 4.85, 5.12, 5.38, 5.62, 5.86, 6.08, 6.3, 6.52, 6.74, 6.95, 7.16, 7.37, 7.58, 7.79];
const STEP = [25, 18, 49, 32, 89, 120, 64, 210, 150, 75, 320, 199, 260, 410, 180, 530, 350, 640, 480, 720, 890, 1150, 1300];
const TOTAL = STEP.reduce((a, s, i) => (a.push((a[i - 1] ?? 37) + s), a), []);
const DUR = 8.4;
const bgSVG = () => {
  const bulbs = Array.from({ length: 16 }, (_, i) => { const x = 40 + i * 92, y = 210 + Math.sin(i * 0.9) * 26 + (i % 2) * 18; return `<line x1="${x}" y1="${y - 30}" x2="${x}" y2="${y - 6}" stroke="#1B3A2B" stroke-width="5"/><ellipse cx="${x}" cy="${y + 14}" rx="17" ry="24" fill="${['#F8C637', '#E2503A', '#7FD3F7', '#9BE27A', '#FF9BD8'][i % 5]}"/>`; }).join('');
  const wire = `<path d="M0 180 ${Array.from({ length: 17 }, (_, i) => `Q ${i * 92 - 46} ${235} ${i * 92} ${180 + Math.sin(i * 0.9) * 26 + (i % 2) * 18}`).join(' ')}" stroke="#1B3A2B" stroke-width="6" fill="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="2400" viewBox="0 0 1440 2400"><rect width="1440" height="2400" fill="#2F6B4F"/>
<g opacity=".18" fill="#1E4D37">${Array.from({ length: 12 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<path d="M${c * 190 + (r % 2) * 95} ${r * 210 + 300} l22 40 l-44 0z"/>`).join('')).join('')}</g>
${wire}${bulbs}<rect y="1760" width="1440" height="640" fill="#24563F"/></svg>`;
};

export async function create(ctx) {
  const yas = withPhone('mina');
  const scenes = { sala: { svg: bgSVG, w: 1440, h: 2400, amb: 'hush', blur: 0.6, chars: { yasmin: place('yasmin', 720, 1900, 3.4, yas) } } };
  return reel(ctx, {
    scenes, seg: {}, tempo: 1, slam: false, hi: {}, names: {},
    title: 'Como tá seu<br>dezembro?', question: '',
    titleY: 300,
    timeline({ c }) { c.cta = 1e6; c.titleEnd = DUR + 1; return DUR; },
    stages: () => [],
    act({ init, pk, xk, mv, lk, X }) {
      const Y = 'sala.yasmin';
      init(Y, 'phone', X.DEADPAN, [0.2, 0.3], 0);
      TAPS.forEach((t, i) => { if (i < 8) { lk(Y, t, [0.1, 0.8]); lk(Y, t + 0.35, [0.2, 0.3]); } });
      xk(Y, 1.9, X.WORRY, 0.25);
      xk(Y, 3.6, { eyes: { open: 1.0, look: [0, 0.3] }, brows: { y: 0.85, rot: -18 }, mouth: { curve: -0.7, w: 0.6, t: 'wobble' } }, 0.3);
      mv(Y, 'sweat', 3.6, DUR + 1);
      xk(Y, 5.6, { eyes: { open: 0.9, look: [0, -0.2] }, brows: { y: 1.0, rot: -22 }, mouth: { curve: -1, w: 0.75, t: 'wobble' } }, 0.25);
      mv(Y, 'shake', 5.6, DUR + 1, { amp: 1.5, f: 7 });
    },
    shots({ FR }) {
      const F = FR('sala', 'yasmin', 1.55, 540, 960);
      // câmera aperta conforme a conta sobe; tremida nas últimas passadas (o desespero)
      return [{ scene: 'sala', t0: 0, t1: DUR + 1, f: F, f2: FR('sala', 'yasmin', 1.95, 540, 1010), shakes: TAPS.slice(-5), noSplit: true }];
    },
    audio({ sfx }) {
      TAPS.forEach((t) => sfx('pay', t, { gain: 0.55 }));
    },
    props({ front }) {
      el(front, 'div', '', 'Eu:', { position: 'absolute', left: '70px', top: '620px', font: '800 92px/1 var(--display)', color: '#FFFDF7', WebkitTextStroke: '13px #14241C', paintOrder: 'stroke fill' });
      // presentes empilhando dos dois lados
      const GIFT = ['#E2503A', '#F8C637', '#7FD3F7', '#FF9BD8', '#9BE27A', '#8A55F0'];
      const gift = (i) => { const c = GIFT[i % 6], r = GIFT[(i + 2) % 6], w = 150 + (i % 3) * 30, h = 120 + (i % 2) * 40; return `<svg width="${w}" height="${h + 40}" viewBox="0 0 ${w} ${h + 40}"><rect y="40" width="${w}" height="${h}" rx="10" fill="${c}"/><rect x="${w / 2 - 14}" y="40" width="28" height="${h}" fill="${r}"/><rect y="${40 + h / 2 - 12}" width="${w}" height="24" fill="${r}" opacity=".9"/><path d="M${w / 2} 42 c-40 -40 -70 -10 -30 0 M${w / 2} 42 c40 -40 70 -10 30 0" stroke="${r}" stroke-width="14" fill="none" stroke-linecap="round"/></svg>`; };
      const SLOTS = [];
      for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1, col = Math.floor(i / 2) % 2, row = Math.floor(i / 4); SLOTS.push([540 + side * (330 + col * 150) - 80, 1700 - row * 150 - (i % 3) * 10, (i % 5 - 2) * 4]); }
      const gifts = SLOTS.map(([x, y, rot], i) => el(front, 'div', '', gift(i), { position: 'absolute', left: `${x}px`, top: `${y}px`, transformOrigin: '50% 100%', transform: `rotate(${rot}deg) scale(0)` }));
      // maquininha
      const term = el(front, 'div', '', '', { position: 'absolute', left: '330px', top: '1420px', width: '420px', height: '560px', borderRadius: '50px', background: 'linear-gradient(180deg,#5A6068,#3A3F46)', boxShadow: '0 -6px 0 #6E757E inset, 0 20px 40px rgba(0,0,0,.35)' });
      const scr = el(term, 'div', '', '', { position: 'absolute', left: '34px', top: '34px', width: '352px', height: '300px', borderRadius: '28px', background: '#1E8FE0', color: '#fff', textAlign: 'center' });
      el(scr, 'div', '', '<svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M8.5 7.5a6 6 0 0 1 0 9M12 5a10 10 0 0 1 0 14M5 10a2.5 2.5 0 0 1 0 4"/></svg>', { marginTop: '40px' });
      const val = el(scr, 'div', '', 'R$ 37', { font: '800 84px/1 var(--display)', marginTop: '18px' });
      // notinha saindo da maquininha
      const receipt = el(front, 'div', '', '', { position: 'absolute', left: '700px', top: '1500px', width: '120px', height: '0px', background: 'repeating-linear-gradient(180deg,#FFFDF7 0 30px,#E8E2D6 30px 34px)', borderRadius: '10px 10px 0 0', transformOrigin: '50% 100%', boxShadow: '0 6px 14px rgba(0,0,0,.2)' });
      const minus = el(front, 'div', '', '', { position: 'absolute', left: '640px', top: '980px', font: '800 76px/1 var(--display)', color: '#FF4D4D', WebkitTextStroke: '10px #FFFDF7', paintOrder: 'stroke fill', opacity: '0', whiteSpace: 'nowrap' });
      const fmt = (n) => n.toLocaleString('pt-BR');
      return (t) => {
        let n = -1; for (let i = 0; i < TAPS.length; i++) if (t >= TAPS[i]) n = i;
        val.textContent = `R$ ${fmt(n < 0 ? 37 : TOTAL[n])}`;
        const u = n < 0 ? 9 : t - TAPS[n];
        css(scr, { background: u < 0.35 ? '#2BB673' : '#1E8FE0' });
        css(val, { transform: `scale(${(1 + 0.16 * Math.max(0, 1 - u / 0.2)).toFixed(3)})` });
        css(term, { transform: `translateY(${(-10 * Math.max(0, 1 - u / 0.15)).toFixed(1)}px)` });
        css(minus, { opacity: n >= 0 && u < 0.5 ? (1 - clamp((u - 0.3) / 0.2)).toFixed(2) : '0', transform: `translateY(${(-60 * clamp(u / 0.5)).toFixed(1)}px)` });
        if (n >= 0) minus.textContent = `-R$ ${fmt(STEP[n])}`;
        const g = Math.round((n + 1) * gifts.length / TAPS.length);
        gifts.forEach((gn, i) => { const born = i < g ? TAPS[Math.min(TAPS.length - 1, Math.floor(i * TAPS.length / gifts.length))] : 99, k = clamp((t - born) / 0.2); css(gn, { transform: `rotate(${SLOTS[i][2]}deg) scale(${(i < g ? E.spring(k) : 0).toFixed(3)})` }); });
        const rh = Math.min(820, 26 * (n + 1));
        css(receipt, { height: `${rh}px`, top: `${1500 - rh}px`, transform: `rotate(${(4 + rh * 0.012).toFixed(1)}deg)` });
      };
    },
    hideCap: () => true,
  });
}
