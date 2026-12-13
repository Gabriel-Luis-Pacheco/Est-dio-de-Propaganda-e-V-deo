// Adesivos que "pulam" na tela (emoji/texto) com mola, para os Reels z11–z15. Ficam na zona segura (y 380–1050).
import { el, css, clamp, E } from './reelkit.js';
export function pops(front, list) {
  const ns = list.map((p) => el(front, 'div', '', p.html, { position: 'absolute', left: `${p.x}px`, top: `${p.y}px`, transform: 'translate(-50%,-50%)', font: `700 ${p.size || 120}px/1 var(--display)`, color: p.color || '#FFFDF7', whiteSpace: 'nowrap', opacity: '0', textShadow: p.stroke ? '0 0 10px #14241C, 0 6px 0 #14241C' : 'none', ...(p.style || {}) }));
  return (t) => ns.forEach((n, i) => {
    const p = list[i], on = t >= p.t0 && t < p.t1, k = clamp((t - p.t0) / 0.2);
    const wob = p.wob ? Math.sin((t - p.t0) * 9) * p.wob : 0;
    css(n, { opacity: on ? '1' : '0', transform: `translate(-50%,-50%) scale(${(on ? 0.55 + 0.45 * E.spring(k) : 1).toFixed(3)}) rotate(${((p.rot || 0) + wob).toFixed(1)}deg)` });
  });
}
