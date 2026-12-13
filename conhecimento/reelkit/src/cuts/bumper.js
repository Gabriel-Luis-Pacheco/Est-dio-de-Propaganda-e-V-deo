// BUMPER 9:16 (~6 s): o Tato já em quadro, a onda que enrosca e se desfaz em sublinhado,
// categoria legível, nome e oferta. Não tenta resumir a aula.
import { E, clamp, inv, pulse, el, css, fade, TatoActor, AudioList, ribbon, ribbonSvg, pathFrom, tatoSpeech } from './kit.js';

export async function create(ctx) {
  const { W, H, overlay, voices: V, format } = ctx;
  const v16 = format === '16x9';
  const A = new AudioList();
  const line = V.lines.tatoPratique;
  const c = { vo: 0.55 };
  c.voEnd = c.vo + (line.off - line.on);
  c.cat = 0.75; c.brand = 1.5; c.cta = Math.max(2.4, c.voEnd - 0.4);
  const duration = Math.max(6.0, c.voEnd + 1.6);
  c.duration = duration;
  A.voice('tatoPratique', c.vo, V);
  A.sfx('motif', 0.12); A.sfx('motif-end', c.cta + 0.1);
  A.cue('music', 0, { sections: [[0, 'end'], [duration, 'out']] });
  const bg = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'var(--cream)' });
  const halo = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: `radial-gradient(circle at 50% ${v16 ? 33 : 31}%, rgba(248,198,55,.28), rgba(248,198,55,0) 34%)` });
  const wave = (() => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.style.cssText = 'position:absolute;left:0;top:0;overflow:visible'; overlay.append(s); return s; })();
  const tato = new TatoActor(overlay, { id: 'bumper' });
  const cat = el(overlay, 'div', 'end__sig', 'Pratique inglês<br><em>falando.</em>');
  const brand = el(overlay, 'div', 'brand', '<img src="/assets/icons/icon-512.png" alt=""><span>BataTalk</span>');
  const cta = el(overlay, 'div', 'end__cta', 'Começar grátis <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
  // voz de TTS: aviso claro de que é gerada por IA (política de uso do provedor)
  const fine = el(overlay, 'div', 'end__fine', `Sem cartão · no navegador${V.set === 'final' ? '<br><span class="ai">Voz gerada por IA</span>' : ''}`);
  tato.bake({
    seed: 9, marks: false,
    moods: [[0, 'idle', { wide: .4 }], [0.35, 'greeting', { markAlpha: 0 }], [c.vo, 'speaking', { markAlpha: 0 }], [c.voEnd + 0.1, 'encouraging', { markAlpha: 0, arm: 40 }], [c.voEnd + 0.9, 'idle', { wide: .45 }]],
    gestures: [[0.1, 'hop'], [c.voEnd + 0.2, 'wave']],
    blinks: [1.9, c.voEnd + 1.1],
    speech: [{ visemes: tatoSpeech(line, c.vo) }],
  }, duration);
  const captions = [{ start: c.vo, end: c.voEnd, who: 'Tato', text: line.text, lang: 'pt', inScene: true }];
  function render(t) {
    const ip = (a) => E.out(inv(a, a + 0.5, t));
    const cx = W / 2;
    // 9:16, de cima para baixo dentro da zona segura (270–1248): marca, Tato (o broto não
    // encosta na marca), a onda como chão logo abaixo dos pés, categoria, botão, letras miúdas
    tato.frame(t, v16 ? { x: 560, y: 860, h: 600 } : { x: cx, y: 760, h: 360 });
    css(cat, v16 ? { left: 960, top: 300 + (1 - ip(c.cat)) * 24, fontSize: 96 } : { left: cx, top: 830 + (1 - ip(c.cat)) * 24, transform: 'translateX(-50%)', fontSize: 84, textAlign: 'center', whiteSpace: 'nowrap' });
    css(brand, v16 ? { left: 964, top: 200 + (1 - ip(c.brand)) * 18 } : { left: cx, top: 300 + (1 - ip(c.brand)) * 18, transform: 'translateX(-50%) scale(1.05)' });
    css(cta, v16 ? { left: 964, top: 600 + (1 - ip(c.cta)) * 20 } : { left: cx, top: 1040 + (1 - ip(c.cta)) * 20, transform: 'translateX(-50%)' });
    css(fine, v16 ? { left: 970, top: 730 } : { left: cx, top: 1162, transform: 'translateX(-50%)', fontSize: 32 });
    fade(cat, ip(c.cat)); fade(brand, ip(c.brand)); fade(cta, ip(c.cta)); fade(fine, ip(c.cta + 0.3));
    // a onda: entra pela esquerda, dá uma laçada ao lado do Tato e assenta como o chão dele, sobre a categoria
    const pts = v16 ? [[-60, 760], [300, 820], [560, 900], [820, 840], [960, 700], [1500, 690]] : [[-60, 808], [240, 796], [540, 788], [840, 796], [1140, 808]];
    const p = pathFrom(pts, { samples: 200 });
    const head = p.total * E.inOut(inv(0.0, 1.1, t));
    const loop = 1 - E.inOut(inv(0.7, 1.6, t));
    const d = ribbonSvg(ribbon(p, { head, amp: () => 5, wavelength: 60, phase: t * 7, knot: { s: p.total * 0.42, len: p.total * 0.2, k: loop, loops: 2, r: 26, spin: t * 2 } }), 14, { glow: 0.55 });
    if (wave.dataset.d !== d) { wave.dataset.d = d; wave.innerHTML = d; }
    fade(halo, 0.6 + 0.4 * ip(0.2));
  }
  return { duration, cues: c, captions, audio: A.items, samples: () => 2, render, safe: [120, 270, 960, 1248], async ready() { return true; } };
}
