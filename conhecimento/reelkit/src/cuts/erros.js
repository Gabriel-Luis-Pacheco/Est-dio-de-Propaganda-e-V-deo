// ERROS 9:16 (TikTok/Reels, ~15 s): "Respondeu YES? Errou 😬" — erro comum → correção, em duas
// perguntas reais do app (café, aeroporto). Feito para salvar e comentar, não para jogar: tela
// cheia do app, legenda no estilo do feed, ❌ com buzina, ✅ com sino, troca de cena por "swipe".
// O primeiro social (identificação curta, ~15 s) foi o que mais rendeu no perfil; daí a duração.
import { E, clamp, lerp, inv, pulse, el, css, fade, camTrack, TatoActor, AudioList, Stage, tatoSpeech } from './kit.js';
import { residentMouth } from '../core/visemes.js';
import { bakeTato } from '../core/tato-motor.js';

export async function create(ctx) {
  const { W, H, overlay, voices: V } = ctx;
  const A = new AudioList();
  const d = (id) => V.lines[id].off - V.lines[id].on;

  // ------------------------------------------------------------ tempos
  const c = {};
  c.q1 = 0.45; c.q1End = c.q1 + d('soraAsk');
  c.uh = c.q1End + 0.25; c.uhEnd = c.uh + d('learnerUh');
  c.wrong1 = c.uhEnd + 0.02; c.right1 = c.wrong1 + 1.15;
  c.toGo = c.right1 + 0.05; c.toGoEnd = c.toGo + d('learnerToGo');
  c.sw2 = c.toGoEnd + 0.22;
  const SW = 0.4;
  c.q2 = c.sw2 + SW + 0.05; c.q2End = c.q2 + d('evelynAsk');
  c.wrong2 = c.q2End + 0.3; c.right2 = c.wrong2 + 1.35;
  c.endCard = c.right2 + 1.65;
  c.tato = c.endCard + 0.35; c.tatoEnd = c.tato + d('tatoDesenrolo');
  const duration = +(c.tatoEnd + 0.95).toFixed(3);
  c.duration = duration;

  // ------------------------------------------------------------ som
  A.voice('soraAsk', c.q1, V);
  A.voice('learnerUh', c.uh, V);
  A.voice('learnerToGo', c.toGo, V);
  A.voice('evelynAsk', c.q2, V);
  A.voice('tatoDesenrolo', c.tato, V);
  A.cue('ambience', 0, { until: c.sw2 + 0.2 });
  A.cue('music', 0, { sections: [[0, 'world'], [c.endCard, 'end'], [duration, 'out']] });
  A.sfx('buzz', c.wrong1, { gain: 0.5 }); A.sfx('buzz', c.wrong2, { gain: 0.5 });
  A.sfx('chip', c.right1, { gain: 0.6 }); A.sfx('chip', c.right2, { gain: 0.6 });
  A.sfx('swoop', c.sw2 - 0.08, { gain: 0.6 }); A.sfx('swoop', c.endCard - 0.1, { gain: 0.5 });
  A.sfx('pop', c.sw2 + SW, { gain: 0.4 });
  A.sfx('motif-end', c.endCard + 0.15);
  const captions = [
    { start: c.q1, end: c.q1End, who: 'Sora', text: V.lines.soraAsk.text, lang: 'en' },
    { start: c.uh, end: c.uhEnd, who: 'Você', text: V.lines.learnerUh.text, lang: 'pt' },
    { start: c.toGo, end: c.toGoEnd, who: 'Você', text: V.lines.learnerToGo.text, lang: 'en' },
    { start: c.q2, end: c.q2End, who: 'Evelyn', text: V.lines.evelynAsk.text, lang: 'en' },
    { start: c.tato, end: c.tatoEnd, who: 'Tato', text: V.lines.tatoDesenrolo.text, lang: 'pt', inScene: true },
  ];

  // ------------------------------------------------------------ palcos em tela cheia, empilhados (swipe vertical)
  const VW = 390, VH = 693, GAP = 30;
  const LV = [
    { ci: 1, pi: 0, turn: 3, q: 'soraAsk', at: c.q1, head: 'Se você responder<br><b>“YES”</b> aqui, errou 😬', wrong: 'Yes!', why: 'é pra escolher: aqui <b>ou</b> pra levar', right: 'To go, please.', tr: 'pra levar, por favor', wAt: c.wrong1, rAt: c.right1 },
    { ci: 4, pi: 1, turn: 1, q: 'evelynAsk', at: c.q2, head: 'E no <b>aeroporto</b>? ✈️', wrong: 'In a hotel.', why: 'ela perguntou <b>quanto tempo</b>, não onde', right: 'For two weeks.', tr: 'por duas semanas', wAt: c.wrong2, rAt: c.right2 },
  ];
  const sw = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, overflow: 'hidden' });
  const inner = el(sw, 'div', '', '', { position: 'absolute', left: '0px', top: '0px', transformOrigin: '0 0' });
  const stages = LV.map((L, i) => new Stage(inner, { ci: L.ci, pi: L.pi, turn: L.turn, vw: VW, vh: VH, x: 0, y: i * (VH + GAP), cls: 'screen', radius: 0 }));
  await Promise.all(stages.map((s) => s.ready()));
  // a tela inteira do app, de borda a borda (como uma gravação de tela)
  const S0 = W / VW;
  const frames = LV.map((_, i) => ({ cx: VW / 2, cy: i * (VH + GAP) + VH / 2, s: S0 }));
  const cam = camTrack([[0, frames[0]], [c.sw2, frames[0]], [c.sw2 + SW, frames[1], E.whip]]);
  // aproximação contínua no rosto (nada parado nos 2 primeiros segundos)
  const push = (t) => (t >= c.sw2 && t < c.sw2 + SW ? lerp(1.08, 1, E.whip(inv(c.sw2, c.sw2 + SW, t))) : 1 + 0.08 * clamp(t < c.sw2 ? inv(0, c.sw2, t) : inv(c.sw2 + SW, c.endCard, t)));
  const focusY = 300;   // ponto do mundo que fica parado no zoom: o rosto do morador

  // ------------------------------------------------------------ textos no estilo do feed
  const STROKE = '0 0 2px #14241c, 3px 3px 0 #14241c, -3px 3px 0 #14241c, 3px -3px 0 #14241c, -3px -3px 0 #14241c, 0 4px 0 #14241c, 0 -4px 0 #14241c, 4px 0 0 #14241c, -4px 0 0 #14241c, 0 10px 24px rgba(0,0,0,.35)';
  const shade = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'linear-gradient(180deg, rgba(14,28,20,.55) 0, rgba(14,28,20,.35) 640px, rgba(14,28,20,0) 820px)' });
  const heads = LV.map((L) => el(overlay, 'div', '', L.head, { position: 'absolute', left: '540px', top: '300px', transform: 'translateX(-50%)', font: '600 70px/1.06 var(--display)', color: '#FFFDF7', textAlign: 'center', whiteSpace: 'nowrap', letterSpacing: '-.01em', textShadow: STROKE }));
  for (const h of heads) for (const b of h.querySelectorAll('b')) Object.assign(b.style, { color: '#F8C637', fontWeight: '700' });
  const qs = LV.map((L) => el(overlay, 'div', '', V.lines[L.q].text.split(' ').map((w) => `<span class="kw" style="display:inline-block">${w}</span>`).join(' '), { position: 'absolute', left: '540px', top: '500px', transform: 'translateX(-50%)', font: '700 58px/1.1 var(--display)', color: '#FFFDF7', textAlign: 'center', width: 'max-content', maxWidth: '860px', textShadow: STROKE }));
  const demo = el(overlay, 'div', 'label-demo', 'Exemplo animado');
  // ❌ e ✅ (adesivos)
  const sticker = (ok, main, sub) => el(overlay, 'div', '', `<span style="display:grid;place-items:center;width:70px;height:70px;border-radius:50%;background:${ok ? '#2E8B57' : '#E5533D'};color:#fff;font:800 42px/1 var(--ui);flex:none">${ok ? '✓' : '✕'}</span><span style="display:grid;gap:8px;text-align:left"><b style="font:700 58px/1 var(--display);color:var(--forest)">${main}</b><small style="font:600 30px/1.15 var(--ui);color:#5B6A5D">${sub}</small></span>`, { position: 'absolute', left: '540px', display: 'flex', gap: '22px', alignItems: 'center', padding: '24px 40px 26px 26px', borderRadius: '30px', background: '#FFFDF7', boxShadow: `0 26px 46px -22px rgba(20,36,28,.7), 0 0 0 7px ${ok ? '#BFE3C9' : '#F6C2B9'}`, whiteSpace: 'nowrap', transformOrigin: '50% 50%' });
  const wrongs = LV.map((L) => sticker(false, L.wrong, L.why));
  const rights = LV.map((L) => sticker(true, L.right, `(${L.tr})`));
  for (const n of [...wrongs, ...rights]) for (const b of n.querySelectorAll('small b')) b.style.color = 'var(--forest)';

  // convite final: fundo verde (o oposto do creme do desafio), Tato grande, "salva"
  const endBox = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px` });
  el(endBox, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'radial-gradient(circle at 50% 50%, rgba(248,198,55,.22), rgba(248,198,55,0) 38%), #1C3A2B' });
  const endSave = el(endBox, 'div', '', 'Salva pra não<br>travar lá fora 🔖', { position: 'absolute', left: '540px', top: '320px', transform: 'translateX(-50%)', font: '600 86px/1.02 var(--display)', color: '#FFFDF7', textAlign: 'center', whiteSpace: 'nowrap', letterSpacing: '-.02em' });
  const tatoEnd = new TatoActor(endBox, { id: 'errosEnd' });
  const endSay = el(endBox, 'div', 'sub', 'Se enrolar, <span style="color:#F8D66E">eu desenrolo.</span>');
  const endAsk = el(endBox, 'div', '', 'Você responderia <b>“yes”</b>? 👇', { position: 'absolute', left: '540px', top: '1012px', transform: 'translateX(-50%)', padding: '20px 38px 22px', borderRadius: '999px', background: 'var(--butter)', boxShadow: '0 8px 0 var(--butter-deep)', font: '600 54px/1 var(--display)', color: 'var(--forest)', whiteSpace: 'nowrap' });
  const endFine = el(endBox, 'div', 'end__fine', 'Treine essas conversas <b style="color:#F8C637">grátis</b> · <b style="color:#F8C637">batatalk.com.br</b><br>sem cartão · no navegador<br><span class="ai">Vozes geradas por IA</span>', { left: '540px', top: '1118px', transform: 'translateX(-50%)', textAlign: 'center', fontSize: '32px', color: 'rgba(255,253,247,.82)' });

  // ------------------------------------------------------------ atuação
  const npcFrame = (L, t, i) => {
    const v = V.lines[L.q];
    const speaking = t >= L.at - 0.08 && t < L.at + d(L.q) + 0.12;
    const e = {};
    const mouth = residentMouth(v, L.at, t, 0.85); if (mouth) e.mouth = mouth;
    // no ❌ a sobrancelha sobe (estranhou); no ✅ sorri e acena com a cabeça
    const qa = L.at + v.words.at(-1).t - v.on;
    const raise = Math.max(pulse(t, qa - 0.08, L.at + d(L.q) + 0.5, 0.12, 0.3), pulse(t, L.wAt, L.rAt + 0.1, 0.1, 0.25));
    if (raise > 0.01) e.brows = { y: 0.6 * raise };
    e.head = { nod: Math.sin(clamp(inv(L.rAt + 0.2, L.rAt + 0.8, t)) * Math.PI) * 6, rot: 5 * pulse(t, L.wAt, L.rAt, 0.15, 0.2) };
    const blink = [L.at - 0.4, L.at + d(L.q) + 0.6, L.rAt + 0.9].some((b) => t >= b && t < b + 0.13);
    const b = (Math.sin(t / 3.6 * Math.PI * 2 + i) + 1) / 2;
    const pose = speaking ? 'speak' : t > L.rAt ? 'listen' : 'wait';
    const expr = speaking ? 'smallSmile' : t > L.rAt ? 'smallSmile' : 'listening';
    return { npc: { pose, expr, overlay: e, blink, view: 'front' }, npcBreath: `scale(${(1 + 0.006 * b).toFixed(4)}, ${(1 + 0.012 * b).toFixed(4)})` };
  };
  const guide = bakeTato({ seed: 31, marks: false, moods: [[0, 'listening', { gaze: -2, markAlpha: 0 }], [c.right1, 'proud', { markAlpha: 0, spark: .3 }], [c.right1 + 1, 'listening', { markAlpha: 0 }], [c.right2, 'proud', { markAlpha: 0, spark: .3 }]], gestures: [[c.right1, 'satisfied'], [c.right2, 'satisfied']], blinks: [1.3, 5.2, 9.1], speech: [] }, duration);
  tatoEnd.bake({
    seed: 4, marks: false,
    moods: [[0, 'idle'], [c.endCard + 0.05, 'greeting', { markAlpha: 0 }], [c.tato - 0.05, 'speaking', { markAlpha: 0 }], [c.tatoEnd + 0.05, 'encouraging', { markAlpha: 0, arm: 40 }]],
    gestures: [[c.endCard + 0.05, 'hop'], [c.tatoEnd, 'wave']],
    blinks: [c.endCard + 1.1, c.tatoEnd + 0.4],
    speech: [{ visemes: tatoSpeech(V.lines.tatoDesenrolo, c.tato) }],
  }, duration);

  // ------------------------------------------------------------ quadro
  const lvAt = (t) => (t < c.sw2 + SW * 0.5 ? 0 : 1);
  function render(t) {
    stages.forEach((st, i) => {
      const L = LV[i], speaking = t >= L.at - 0.05 && t < L.at + d(L.q);
      st.frame({ t, phase: speaking ? 'speaking' : 'listening', turn: L.turn, spoken: V.lines[L.q].text, show: { top: 1, line: 0, you: 0, dock: 1, shade: 1 }, guideBubble: 0, guideSay: '', status: 'Fale em inglês, do seu jeito.', voiceLevel: i === 0 && t >= c.uh && t < c.uhEnd ? 0.6 : i === 0 && t >= c.toGo && t < c.toGoEnd ? 0.7 : 0, tato: guide.pose(t), ...npcFrame(L, t, i) });
    });
    const cm = cam(t), k = push(t), s = cm.s * k;
    // zoom ancorado no rosto: o ponto (cx, focus) fica no mesmo lugar da tela
    const fy = cm.cy - VH / 2 + focusY, sy = H / 2 + (fy - cm.cy) * cm.s;
    const v = `translate(${(W / 2).toFixed(2)}px, ${sy.toFixed(2)}px) scale(${s.toFixed(5)}) translate(${(-cm.cx).toFixed(2)}px, ${(-fy).toFixed(2)}px)`;
    if (inner.style.transform !== v) inner.style.transform = v;
    const lv = lvAt(t);
    fade(shade, 1);
    heads.forEach((h, i) => {
      const a = i === 0 ? -1 : c.sw2 + SW * 0.6, b = i === 0 ? c.sw2 + SW * 0.4 : c.endCard;
      fade(h, pulse(t, a, b, i ? 0.2 : 0.01, 0.1));
      css(h, { transform: `translateX(-50%) scale(${(i ? 0.88 + 0.12 * E.spring(clamp(inv(a, a + 0.45, t))) : 1).toFixed(3)})` });
    });
    qs.forEach((n, i) => {
      const L = LV[i], a = i === 0 ? -1 : c.sw2 + SW * 0.6, b = i === 0 ? c.sw2 + SW * 0.4 : c.endCard;
      fade(n, pulse(t, a, b, i ? 0.2 : 0.01, 0.1));
      const v2 = V.lines[L.q];
      n.querySelectorAll('.kw').forEach((w, j) => {
        const at = L.at + (v2.words[j]?.t ?? 0) - v2.on - 0.04, on = clamp(inv(at, at + 0.1, t));
        const col = on > 0.5 ? '#F8C637' : '#FFFDF7';
        if (w.style.color !== col) w.style.color = col;
        const sc = `scale(${(1 + 0.1 * pulse(t, at, at + 0.3, 0.06, 0.2)).toFixed(3)})`; if (w.style.transform !== sc) w.style.transform = sc;
      });
    });
    css(demo, { left: 130, top: 1200 }); fade(demo, 0.95 * (t < c.endCard ? 1 : 0));
    // ❌ some quando o ✅ entra (o ✅ ocupa o lugar dele); ambos saem no swipe
    LV.forEach((L, i) => {
      const end = i === 0 ? c.sw2 : c.endCard;
      const wk = pulse(t, L.wAt, L.rAt, 0.05, 0.12), rk = pulse(t, L.rAt, end + 0.05, 0.05, 0.12);
      fade(wrongs[i], wk); fade(rights[i], rk);
      const shake = Math.sin((t - L.wAt) * 55) * 9 * Math.exp(-(t - L.wAt) * 6) * (t > L.wAt ? 1 : 0);
      css(wrongs[i], { top: 980, transform: `translateX(calc(-50% + ${shake.toFixed(1)}px)) scale(${(0.7 + 0.3 * E.spring(clamp(inv(L.wAt, L.wAt + 0.4, t)))).toFixed(3)}) rotate(-2deg)` });
      css(rights[i], { top: 980, transform: `translateX(-50%) scale(${(0.7 + 0.3 * E.spring(clamp(inv(L.rAt, L.rAt + 0.45, t)))).toFixed(3)}) rotate(1.5deg)` });
    });
    // convite: cortina verde que sobe
    const ek = E.inOut(clamp(inv(c.endCard - 0.05, c.endCard + 0.4, t)));
    fade(endBox, ek > 0 ? 1 : 0);
    css(endBox, { clipPath: `inset(${((1 - ek) * 100).toFixed(2)}% 0 0 0)` });
    const ip = (x) => E.out(inv(x, x + 0.45, t));
    css(endSave, { transform: `translateX(-50%) translateY(${((1 - ip(c.endCard + 0.15)) * 26).toFixed(1)}px)` }); fade(endSave, ip(c.endCard + 0.15));
    tatoEnd.frame(t, { x: 540, y: 905, h: 360, o: ek > 0.001 ? 1 : 0 });
    fade(endSay, pulse(t, c.tato - 0.05, duration + 1, 0.15, 0.1)); css(endSay, { top: 925, fontSize: '44px' });
    css(endAsk, { transform: `translateX(-50%) scale(${((0.8 + 0.2 * E.spring(clamp(inv(c.endCard + 0.6, c.endCard + 1.05, t)))) * (1 + 0.03 * Math.sin(Math.max(0, t - c.endCard - 1.2) * 2 * Math.PI * 1.2))).toFixed(4)})` }); fade(endAsk, ip(c.endCard + 0.6));
    fade(endFine, ip(c.endCard + 0.9));
    void lv;
  }

  const samples = (t) => ((t > c.sw2 - 0.02 && t < c.sw2 + SW + 0.02) || (t > c.endCard - 0.06 && t < c.endCard + 0.42) ? [12, 0.5] : 1);
  window.__debug = { c };
  return { duration, cues: c, captions, audio: A.items, samples, render, hook: { title: 'Se você responder “YES” aqui, errou' }, safe: [120, 270, 960, 1248], async ready() { return true; } };
}
