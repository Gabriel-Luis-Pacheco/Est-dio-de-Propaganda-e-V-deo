// Tempo do filme: tudo aqui é função pura de t (segundos). Nada lê relógio,
// nada guarda estado entre quadros. É o que deixa o render em pedaços, fora de
// ordem e retomável produzir sempre o mesmo quadro.

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const inv = (a, b, v) => (b === a ? (v >= b ? 1 : 0) : clamp((v - a) / (b - a)));
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const smoother = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };

// Curvas de aceleração (as mesmas famílias do CSS do produto: --e-out .2,.8,.2,1).
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t, dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    x = clamp(x);
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; }
    let lo = 0, hi = 1; if (Math.abs(sx(t) - x) > 1e-4) { t = x; for (let i = 0; i < 30; i++) { const v = sx(t); if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; } }
    return sy(t);
  };
}
export const E = {
  linear: (x) => clamp(x),
  out: bezier(0.2, 0.8, 0.2, 1),          // --e-out do produto
  in: bezier(0.4, 0, 1, 1),               // --e-in
  inOut: bezier(0.65, 0, 0.35, 1),
  spring: bezier(0.34, 1.56, 0.64, 1),    // --e-spring do produto
  soft: bezier(0.33, 0, 0.15, 1),
  camera: bezier(0.45, 0, 0.12, 1),       // arranque macio e chegada longa: câmera que "assenta"
  whip: bezier(0.7, 0, 0.2, 1),
  back: (x) => { x = clamp(x); const c = 1.70158, c3 = c + 1; return 1 + c3 * (x - 1) ** 3 + c * (x - 1) ** 2; },
};

/**
 * Trilha de keyframes: [[t, valor, curva?], …]. O valor pode ser número, array de
 * números ou objeto plano de números; a curva vale para o trecho QUE CHEGA naquele ponto.
 */
export function track(keys) {
  const k = keys.slice().sort((a, b) => a[0] - b[0]);
  const mix = (a, b, w) => {
    if (typeof a === 'number') return lerp(a, b, w);
    if (Array.isArray(a)) return a.map((v, i) => lerp(v, b[i], w));
    const o = {}; for (const key of Object.keys(a)) o[key] = typeof a[key] === 'number' ? lerp(a[key], b[key] ?? a[key], w) : (w < 0.5 ? a[key] : b[key]); return o;
  };
  return (t) => {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) {
      if (t < k[i][0]) { const [t0, v0] = k[i - 1], [t1, v1, ease] = k[i]; const e = typeof ease === 'function' ? ease : E[ease || 'inOut']; return mix(v0, v1, e((t - t0) / (t1 - t0))); }
    }
    return k[k.length - 1][1];
  };
}

/** Janela [a, b] com entrada e saída suaves (0→1→0). */
export const pulse = (t, a, b, fadeIn = 0.25, fadeOut = 0.25, ease = E.out) =>
  t < a || t > b ? 0 : Math.min(ease(inv(a, a + fadeIn, t)), 1 - E.in(inv(b - fadeOut, b, t)));

/** Gerador pseudoaleatório com semente (mulberry32): mesmo filme, mesmos "acasos". */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/**
 * Resposta ao degrau de uma mola amortecida (x'' = -k(x-alvo) - d x'), em forma
 * fechada. Somar degraus dá a mesma curva que o motor do produto produz quadro a
 * quadro — sem simular nada.
 */
export function springStep(t, k, d) {
  if (t <= 0) return 0;
  const w = Math.sqrt(k), z = d / (2 * w);
  if (z < 1) { const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t)); }
  if (z === 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const r1 = -w * (z - Math.sqrt(z * z - 1)), r2 = -w * (z + Math.sqrt(z * z - 1));
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

/** Valor de uma mola que recebe alvos em degraus: [[t, alvo], …] a partir de `start`. */
export function springTrack(targets, k, d, start = targets[0]?.[1] ?? 0) {
  const steps = []; let prev = start;
  for (const [t, v] of targets.slice().sort((a, b) => a[0] - b[0])) { steps.push([t, v - prev]); prev = v; }
  return (t) => steps.reduce((x, [t0, dv]) => x + dv * springStep(t - t0, k, d), start);
}

/**
 * Piscadas irregulares e deterministas (função pura da semente e da duração).
 * Intervalo 2–4,8 s, ~1 em 6 dupla; nunca antes de 0,6 s (quadro 0 é a capa)
 * nem nos últimos 0,35 s (emenda do loop).
 */
export const BLINK_LEN = 0.12;
export function blinkTimes(seed, duration) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const rand = rng(h);
  const out = [];
  const end = duration - 0.35 - BLINK_LEN;
  for (let t = 0.6 + rand() * 2.2; t <= end; t += 2 + rand() * 2.8) {
    out.push(t);
    if (rand() < 0.17 && t + 0.26 <= end) out.push(t + 0.26);
  }
  return out;
}
export const isBlinking = (times, t) => times.some((b) => t >= b && t < b + BLINK_LEN);
