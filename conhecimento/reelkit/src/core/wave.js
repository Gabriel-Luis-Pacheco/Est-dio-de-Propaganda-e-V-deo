// A onda amarela da voz (metáfora editorial do filme, não recurso do app).
// Uma fita que nasce no microfone, carrega a voz como ondulação ao longo do
// caminho, enrosca num nó quando a fala trava e se desenrosca quando ela volta.
// Tudo é geometria pura: dado o caminho-base, o tempo e o estado, sai um `d`.

/** Caminho-base: lista de pontos de controle → curva amostrada com comprimento de arco. */
export function pathFrom(points, { samples = 360, closed = false } = {}) {
  // Catmull-Rom centrípeta simplificada (passa pelos pontos)
  const P = points;
  const seg = (p0, p1, p2, p3, u) => {
    const u2 = u * u, u3 = u2 * u;
    return [0, 1].map((i) => 0.5 * ((2 * p1[i]) + (-p0[i] + p2[i]) * u + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * u2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * u3));
  };
  const pts = [];
  const n = P.length - 1, per = Math.max(4, Math.ceil(samples / Math.max(1, n)));
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < per; k++) pts.push(seg(p0, p1, p2, p3, k / per));
  }
  pts.push(P[P.length - 1]);
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = len[len.length - 1];
  const at = (s) => {
    s = Math.max(0, Math.min(total, s));
    let lo = 0, hi = len.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (len[mid] < s) lo = mid; else hi = mid; }
    const k = (s - len[lo]) / Math.max(1e-6, len[hi] - len[lo]);
    const a = pts[lo], b = pts[hi];
    const tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1;
    return { x: a[0] + tx * k, y: a[1] + ty * k, tx: tx / tl, ty: ty / tl };
  };
  return { total, at, points: P };
}

/**
 * Linha central da fita entre `tail` e `head` (comprimentos de arco).
 *  amp(s)  → amplitude da ondulação no ponto s (px do mundo)
 *  wavelength, phase → a ondulação "anda" com o tempo
 *  knot: { s, len, k (0 solto … 1 enroscado), loops, r } → laçadas (trocoide prolata)
 */
export function ribbon(path, { head = path.total, tail = 0, amp = () => 0, wavelength = 120, phase = 0, knot = null, step = 6 } = {}) {
  const out = [];
  const a = Math.max(0, tail), b = Math.min(path.total, head);
  if (b - a < 1) return out;
  const n = Math.max(2, Math.ceil((b - a) / step));
  for (let i = 0; i <= n; i++) {
    const s = a + (b - a) * (i / n);
    const p = path.at(s), nx = -p.ty, ny = p.tx;
    // amortece a ondulação nas pontas (nasce fina, chega fina)
    const edge = Math.min(1, (s - a) / 60, (b - s) / 60);
    const w = amp(s) * Math.max(0, edge) * Math.sin((s / wavelength) * Math.PI * 2 - phase);
    let x = p.x + nx * w, y = p.y + ny * w;
    if (knot && knot.k > 0.001) {
      const u = (s - (knot.s - knot.len / 2)) / knot.len;
      if (u > 0 && u < 1) {
        // envelope suave: as laçadas crescem do meio e somem nas bordas do nó
        const env = Math.sin(Math.PI * u) ** 1.2 * knot.k;
        const loops = knot.loops ?? 3, R = (knot.r ?? 26) * env;
        const th = Math.PI * 2 * loops * u + (knot.spin ?? 0);
        // trocoide: recua ao longo da tangente e sobe na normal → laçadas de verdade
        const wob = 1 + 0.22 * Math.sin(th * 0.5 + 1.3);   // laçadas desiguais: nó, não mola
        x += (-Math.sin(th) * R * 1.35 * wob) * p.tx + ((1 - Math.cos(th)) * R * wob - R * 0.6 * env) * nx;
        y += (-Math.sin(th) * R * 1.35 * wob) * p.ty + ((1 - Math.cos(th)) * R * wob - R * 0.6 * env) * ny;
      }
    }
    out.push([x, y]);
  }
  return out;
}

export const toD = (pts) => pts.length ? 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') : '';

/** SVG da fita (quatro traços: brilho, borda, cor, reflexo), largura em px do mundo. */
export function ribbonSvg(pts, width = 14, { glow = 0.35, opacity = 1 } = {}) {
  const d = toD(pts); if (!d) return '';
  const w = width;
  return `<g opacity="${opacity}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="#F8C637" stroke-width="${(w * 3.2).toFixed(2)}" opacity="${(0.16 * glow / 0.35).toFixed(3)}"/>
    <path d="${d}" stroke="#C98A12" stroke-width="${(w * 1.18).toFixed(2)}"/>
    <path d="${d}" stroke="#F8C637" stroke-width="${w.toFixed(2)}"/>
    <path d="${d}" stroke="#FFF1B8" stroke-width="${(w * 0.28).toFixed(2)}" opacity=".85" transform="translate(${(-w * 0.12).toFixed(2)} ${(-w * 0.16).toFixed(2)})"/>
  </g>`;
}
