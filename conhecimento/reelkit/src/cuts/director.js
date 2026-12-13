// O diretor da V8 pública: um motor só para todos os cortes. Cada corte é uma
// especificação (SPECS) — que abertura usa, se abre o mundo, se volta ao nó, como
// termina — e todos compartilham a mesma cena do café, a mesma UI real, o mesmo Tato,
// as mesmas regras de tempo. Assim social, anúncios e landing não inventam outra verdade.
//
// Tempos: saem das vozes medidas (generated/voices.js) + pausas de direção.
// Composição: composition() por formato; o 9:16 respeita a zona segura de anúncios
// (x 120–960, y 270–1248 em 1080×1920).
import { E, clamp, lerp, inv, track, pulse, el, css, fade, camTrack, applyCamera, toScreen, Title, Subtitle, TatoActor, mapImage, AudioList, Stage, ribbon, ribbonSvg, pathFrom, tatoSpeech } from './kit.js';
import { bakeTato } from '../core/tato-motor.js';
import { residentMouth, envAt } from '../core/visemes.js';

export const LAYOUT = {
  '16x9': { vw: 1280, vh: 880, chrome: true, door: { vw: 390, vh: 640 }, map: 'wide' },
  '9x16': { vw: 390, vh: 693, chrome: false, door: { vw: 390, vh: 640 }, map: 'tall' },
};
export const SAFE = { '16x9': [60, 40, 1860, 1040], '9x16': [120, 270, 960, 1248] };

const BODY = { world: false, knot7: false, result: true, twoRungs: false, end: 'short', tatoLine: 'tatoCalma', titleUntilHook: true, H: 4.0 };
// gancho "meme" (faixa de texto + pensamento) do anúncio B, base das variantes do TikTok
const MEME_B = { ...BODY, intro: 'thought', thoughtLine: 'learnerThinkShort', kickerCase: 'sentence', hook: 'balcao', thinkAt: 0.1, cutGap: 0.15, startAtCut: true, uhGap: 0.2 };
export const SPECS = {
  // pullDelay: o close do gancho segura mais um instante — o título "Entendi. Só não saiu." é lido inteiro antes de a câmera abrir
  master: { intro: 'none', hook: 'entendi', world: true, knot7: true, result: true, twoRungs: false, end: 'master', tatoLine: 'tatoCalma', pullDelay: 0.45 },
  // social ≤ 18 s com as vozes reais: a câmera avança enquanto o Tato termina, a cortina entra na última palavra do Sora
  social: { intro: 'thought', thoughtLine: 'learnerThink', kickers: ['MEU INGLÊS NA CABEÇA', 'MEU INGLÊS NO BALCÃO'], hook: 'balcao', world: false, knot7: false, result: false, twoRungs: false, end: 'short', tatoLine: 'tatoTreino', thinkAt: 0.15, cutGap: 0.28, uhGap: 0.25, read: 1.1, brandHold: 0.8, pushAfterCalma: -0.3, endHold: 0.8, endMin: 3.3, afterGap: -0.2, ctaAt: 0.4 },
  adA: { ...BODY, intro: 'none', hook: 'entendi' },
  // B: a pergunta do Sora entra no próprio corte (o "Uh…" precisa terminar antes de H, onde entra o corpo comum)
  adB: { ...BODY, intro: 'thought', thoughtLine: 'learnerThinkShort', kickers: ['Na cabeça é uma coisa.', 'No balcão, é outra.'], kickerCase: 'sentence', hook: 'balcao', thinkAt: 0.1, cutGap: 0.15, startAtCut: true, uhGap: 0.2 },
  // C: o "Uh…" vem um pouco antes para "Travou? O Tato ajuda." ficar mais tempo na tela antes de H
  adC: { ...BODY, intro: 'none', hook: 'travou', uhGap: 0.2 },
  // TikTok (9:16): mais aberturas para testar. Só o gancho muda; de H em diante é o corpo do adA
  // (mesmo render, mesma trilha). Título no quadro 0 (titleAt < 0) quando ele prepara a cena.
  ttA2: { ...BODY, intro: 'none', hook: 'entendi', titleSize: 66, titleLines: ['Sabe a', 'resposta.', 'Mas trava.'] },
  ttA3: { ...BODY, intro: 'none', hook: 'entendi', titleSize: 66, titleLines: ['POV:', 'o barista', 'pergunta', 'em inglês'], titleAt: -0.9 },
  ttA4: { ...BODY, intro: 'none', hook: 'entendi', titleSize: 66, titleLines: ['Inglês', 'da escola', 'no balcão:'], titleAt: -0.9 },
  ttA5: { ...BODY, intro: 'none', hook: 'entendi', titleSize: 66, titleLines: ['Deu', 'branco', 'na hora H.'] },
  ttB2: { ...MEME_B, kickers: ['No chuveiro, fluente.', 'No balcão…'] },
  ttB3: { ...MEME_B, kickers: ['Eu ensaiando a frase:', 'Eu na hora:'] },
  ttB4: { ...MEME_B, kickers: ['Expectativa', 'Realidade'] },
  ttC2: { ...BODY, intro: 'none', hook: 'travou', uhGap: 0.2, travouHtml: 'Esqueceu a palavra?<br><span style="color:#F8D66E">O Tato sopra.</span>' },
  landing: { intro: 'landing', hook: 'none', world: false, knot7: false, result: true, twoRungs: true, end: 'landing', tatoLine: null, guideHint: true, read: 2.5, rung1Read: 2.3, resultHold: 3.4, mapBeat: 2.8, endHold: 2.8 },
};
// TikTok: o mesmo social, outra dupla de faixas
SPECS.ttS2 = { ...SPECS.social, kickers: ['O INGLÊS ENSAIADO', 'O INGLÊS QUE SAIU'] };

/** Cues do café: tudo relativo às falas, a partir de `start`. */
export function cafeCues(V, start = 0.08, opt = {}) {
  const d = (id) => V.lines[id].off - V.lines[id].on;
  const c = { soraAsk: start };
  c.soraAskEnd = c.soraAsk + d('soraAsk');
  c.uh = c.soraAskEnd + (opt.uhGap ?? 0.34);
  c.uhEnd = c.uh + d('learnerUh');
  c.title = opt.titleAt ?? c.uh + 0.12;
  c.notice = opt.notice ?? c.uhEnd + 0.12;
  c.pull = c.notice + 0.42 + (opt.pullDelay ?? 0);
  c.calma = c.notice + 0.5;
  c.calmaEnd = c.calma + (opt.tatoLine ? d(opt.tatoLine) : 1.2);
  c.brand = c.pull + 0.5;
  c.push = Math.max(c.calmaEnd + (opt.pushAfterCalma ?? 0.15), c.brand + (opt.brandHold ?? 1.45));
  c.tap = c.push + 0.6;
  c.rung = c.tap + 0.14;
  c.tap2 = opt.twoRungs ? c.rung + (opt.rung1Read ?? 1.9) : null;
  c.rung2 = opt.twoRungs ? c.tap2 + 0.14 : null;
  // a ajuda continua aberta até a fala ser aceita (c.said): o degrau fica legível bem além de `read`
  const readEnd = (c.rung2 ?? c.rung) + (opt.read ?? 2.0);
  c.ease4 = readEnd - 0.55;
  c.toGo = readEnd;
  c.toGoEnd = c.toGo + d('learnerToGo');
  c.send = c.toGoEnd + 0.22;
  c.said = c.send + 0.38;
  c.react = c.said + 0.26;
  c.reactEnd = c.react + d('soraReact');
  c.result = c.reactEnd + 0.2;
  return c;
}

/** Enquadramentos e posições por formato (px de tela; câmera em px CSS do app). */
export function composition(format, R) {
  const v16 = format === '16x9';
  const dock = R.help.dock, npc = R.closed.npc, npcH = R.help.npc;
  // 9:16, close na ajuda: do alto da cabeça do Sora (o rosto inteiro, nunca cortado nos olhos)
  // até o pé do palco em y 1180, onde o rótulo "Exemplo animado" cabe dentro da zona segura
  const VH = LAYOUT['9x16'].vh;
  const fitV = (n) => { const top = n.y + n.h * 0.075 - 12, s = 1180 / (VH - top); return { cx: 195, cy: VH - 220 / s, s }; };
  return v16 ? {
    s1: { cx: 640, cy: 380, s: 1.5 },
    s2: { cx: 360, cy: 418, s: 1.0 },
    s3: { cx: dock.x + dock.w / 2, cy: dock.y + dock.h / 2 - 58, s: 2.25 },
    // resposta mais perto (rosto do Sora, nó e microfone); reação e conclusão com a tela inteira
    s4a: { cx: 690, cy: 560, s: 1.55 }, s4b: { cx: 640, cy: 418, s: 1.13 }, s4r: { cx: 640, cy: 418, s: 1.13 },
    win: { cx: 640, cy: 418, s: 1.13 },
    s7: { cx: 640, cy: 392, s: 1.5 }, s7b: { cx: 480, cy: 520, s: 2.05 },   // cx ≥ 1920/(2·s): nunca mostra fora do palco
    title: { x: 104, y: 352, size: 96, lines: ['Entendi.', 'Só não saiu.'] },
    brand: { x: 112, y: 366 }, brandScale: 1.18, category: { x: 116, y: 492, align: 'left', size: 56, html: 'Pratique inglês<br><em>falando.</em>' },
    sub: 960, sub7: 960, demo: { x: 34, y: 1016 },
    slogan: { x: 104, y: 84, align: 'left', size: 66, lines: ['Uma conversa', 'de cada vez.'] },
    knot: (help) => [R.closed.mic.cx + 186, (help ? R.help.dock.y : R.closed.dock.y) - 70],
    // a voz chega pela lateral do rosto, na altura da boca (mesma regra do 9:16)
    mouth: [npc.x + npc.w * 0.72, npc.y + npc.h * 0.25], uhDX: 34, uhDY: -50, uhSize: 24, ribbon: 11, knotR: 22, knotLen: 120, waveLen: 46,
    doors: { w: 520, h: 700, gap: 76, y: 150, label: 34, labelSize: 58 },
    knot7: [150, R.closed.dock.y - 6], tato7: { dx: 210, h: 360 },
    kicker: { x: 104, y: 120, size: 40 }, thought: { x: 1010, y: 560, size: 52, w: 740 }, intro: { x: 960, y: 80, size: 64 },
  } : {
    s1: { cx: 195, cy: 346.5, s: 2.77 },
    // formato social: faixa de texto no alto (fundo creme) e a cena como cartão logo abaixo;
    // o rosto do Sora fica livre e o pensamento entra abaixo dele, ainda na zona segura
    s1meme: { cx: 195, cy: 270, s: 2.0 },
    s2: { cx: 195, cy: 235, s: 2.0 },
    // um degrau (s3) e dois degraus (s3b: a ajuda cresce, o Sora sobe e a câmera abre junto)
    s3: fitV(npcH), s3b: fitV(R.help2.npc),
    s4a: { cx: 195, cy: 330, s: 2.4 }, s4b: { cx: 195, cy: 330, s: 2.4 }, s4r: { cx: 195, cy: 206, s: 2.25 },
    win: { cx: 195, cy: 300, s: 2.0 },
    s7: { cx: 195, cy: 346.5, s: 2.77 }, s7b: { cx: 171, cy: 393, s: 3.2 },
    title: { x: 120, y: 596, size: 76, lines: ['Entendi.', 'Só não', 'saiu.'] },
    brand: { x: 540, y: 282, center: true }, brandScale: 1.0, category: { x: 540, y: 386, align: 'center', size: 46, html: 'Pratique inglês <em>falando.</em>' },
    // a legenda do Tato fica um pouco à esquerda: no close o Tato está embaixo, à direita, e não é coberto
    sub: 1130, subX: 420, sub7: 330, demo: { x: 130, y: 1190 },
    // acima da etiqueta de Bata Airport e abaixo do cartão do café (que fica no alto, à direita)
    slogan: { x: 540, y: 760, align: 'center', size: 72, lines: ['Uma conversa', 'de cada vez.'] },
    knot: (help) => { const n = help ? npcH : npc; return [n.x + n.w * 0.97, n.y + n.h * 0.2]; },
    // a voz chega pela lateral do rosto, na altura da boca — o fio nunca atravessa a cara
    mouth: [npc.x + npc.w * 0.72, npc.y + npc.h * 0.25], uhDX: 18, uhDY: -34, uhSize: 16, ribbon: 6, knotR: 11, knotLen: 58, waveLen: 24,
    doors: { w: 390, h: 640, gap: 36, y: 420, label: 30, labelSize: 50 },
    knot7: [58, R.closed.dock.y - 4], tato7: { dx: 118, h: 360 },
    // ponto da parede do café à esquerda da cabeça do Sora (livre com a ajuda aberta ou fechada);
    // 178 e não 190: com o rótulo de 50 px, a landing (balão do Tato acima da ajuda dupla) encostava nele
    demoInside: [24, 178],
    kicker: { x: 540, y: 300, size: 52, center: true }, thought: { x: 540, y: 1062, size: 54, w: 720, center: true }, intro: { x: 540, y: 300, size: 64 },
  };
}

export async function createFilm(ctx, spec) {
  const { format, W, H, world, overlay, voices: V } = ctx;
  const L = LAYOUT[format], v16 = format === '16x9';
  const A = new AudioList();
  const dur = (id) => (V.lines[id] ? V.lines[id].off - V.lines[id].on : 0);
  // ------------------------------------------------------------ tempos
  // abertura → café
  let start = 0.08, intro = {};
  if (spec.intro === 'thought') {
    const at = spec.thinkAt ?? 0.35;
    intro = { think: at, thinkEnd: at + dur(spec.thoughtLine) };
    intro.cut = intro.thinkEnd + (spec.cutGap ?? 0.35);
    start = intro.cut + (spec.startAtCut ? 0 : 0.12);
  } else if (spec.intro === 'landing') { intro = { card: 0.0, cardEnd: 2.2 }; start = 1.55; }
  const noticeAt = spec.H ? spec.H + 0.05 : undefined;
  const c = cafeCues(V, start, { twoRungs: spec.twoRungs, read: spec.read, tatoLine: spec.tatoLine, notice: noticeAt, brandHold: spec.brandHold ?? (spec.world ? 1.45 : 1.2), uhGap: spec.uhGap, rung1Read: spec.rung1Read, pullDelay: spec.pullDelay, pushAfterCalma: spec.pushAfterCalma, titleAt: spec.titleAt });
  Object.assign(c, intro);
  if (spec.hook === 'travou') c.travou = c.uhEnd + 0.1;
  if (spec.H) c.hookEnd = spec.H;
  if (spec.world) {
    c.world = c.result + 1.25; c.slogan = c.world + 0.75; c.door1 = c.world + 2.85;
    c.evelyn = c.door1 + 0.6; c.evelynEnd = c.evelyn + dur('evelynAsk');
    c.door2 = c.evelynEnd + 0.3; c.priya = c.door2 + 0.55; c.priyaEnd = c.priya + dur('priyaAsk');
  }
  let afterCafe = spec.result ? c.result + (spec.resultHold ?? (spec.world ? 1.25 : 1.1)) : c.reactEnd + (spec.afterGap ?? 0.5);
  if (spec.mapBeat) { c.map = afterCafe; afterCafe += spec.mapBeat; }
  if (spec.knot7) {
    c.s7 = (c.priyaEnd ?? afterCafe) + 0.45; c.knotSeen = c.s7 + 0.55;
    c.desenrolo = c.s7 + 1.0; c.desenroloEnd = c.desenrolo + dur('tatoDesenrolo'); c.untie = c.desenrolo + dur('tatoDesenrolo') * 0.5;
    c.end = c.desenroloEnd + 0.55;
  } else c.end = spec.world ? c.priyaEnd + 0.6 : afterCafe;
  c.sig = c.end + 0.35;
  // convite: o Tato fala logo depois da assinatura e o quadro segura o botão o bastante para ser lido
  c.cta = c.end + (spec.ctaAt ?? (spec.end === 'master' ? 0.85 : 0.6)); c.ctaEnd = c.cta + dur('tatoCTA');
  const hold = spec.endHold ?? (spec.end === 'master' ? 2.2 : spec.end === 'landing' ? 2.6 : 1.6);
  const duration = Math.max(c.ctaEnd + hold, c.end + (spec.endMin ?? (spec.end === 'master' ? 4.8 : 3.8)));
  c.duration = duration;
  const has = (k) => c[k] != null;
  // ------------------------------------------------------------ som
  const lines = [['soraAsk', c.soraAsk], ['learnerUh', c.uh], ['learnerToGo', c.toGo], ['soraReact', c.react], ['tatoCTA', c.cta]];
  if (spec.tatoLine) lines.push([spec.tatoLine, c.calma]);
  if (spec.intro === 'thought') lines.push([spec.thoughtLine, c.think]);
  if (spec.world) lines.push(['evelynAsk', c.evelyn], ['priyaAsk', c.priya]);
  if (spec.knot7) lines.push(['tatoDesenrolo', c.desenrolo]);
  for (const [id, at] of lines) A.voice(id, at, V, id.startsWith('learnerThink') ? { fx: 'inner' } : {});
  // landing: o café já soa sob o cartão de abertura (sem 1 s de silêncio depois do play)
  A.cue('ambience', spec.intro === 'thought' ? c.cut : 0, { until: spec.world ? c.world + 0.5 : c.end + 0.3, back: spec.knot7 ? c.s7 - 0.1 : null, backUntil: spec.knot7 ? c.end + 0.4 : null });
  A.sfx('knot', c.uh + 0.1); A.sfx('tap', c.tap); A.sfx('rung', c.rung); if (has('tap2')) { A.sfx('tap', c.tap2); A.sfx('rung', c.rung2); }
  A.sfx('tap', c.send); A.sfx('chip', c.said); if (spec.result) A.sfx('result', c.result + 0.05);
  A.sfx('untie', c.toGo + 0.05, { dur: c.toGoEnd - c.toGo });
  if (spec.intro === 'thought') { A.sfx('dream', c.think - 0.3); A.sfx('cut', c.cut); }
  if (spec.world) { A.sfx('motif', c.world + 0.05); A.sfx('door', c.door1 + 0.15); A.sfx('door', c.door2 + 0.15); }
  if (spec.knot7) { A.sfx('swoop', c.s7 - 0.12); A.sfx('untangle', c.untie - 0.25, { dur: 0.9 }); }
  A.sfx('motif-end', c.end + 0.3);
  const sections = [[0, 'silence']];
  if (spec.tatoLine || spec.intro === 'landing') sections.push([spec.tatoLine ? c.calma - 0.1 : c.soraAskEnd + 0.4, 'pad']);
  sections.push([c.tap - 0.2, 'space'], [c.toGo + 0.2, 'lift']);
  if (spec.world) sections.push([c.world, 'world'], [c.door1, 'doors']);
  if (spec.knot7) sections.push([c.s7, 'pizz']);
  sections.push([c.end, 'end'], [duration, 'out']);
  A.cue('music', 0, { sections });

  // ------------------------------------------------------------ cena
  const stage = new Stage(world, { ci: 1, pi: 0, turn: 3, vw: L.vw, vh: L.vh, chrome: L.chrome, cls: 'screen', radius: v16 ? 22 : 28 });
  const svgLayer = (parent = overlay) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', W); s.setAttribute('height', H); s.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none'; parent.append(s); return s; };
  const scrim = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: v16 ? 'linear-gradient(90deg, rgba(14,28,20,.62), rgba(14,28,20,.28) 34%, rgba(14,28,20,0) 52%)' : 'radial-gradient(ellipse 52% 26% at 22% 37%, rgba(14,28,20,.5), rgba(14,28,20,0) 100%)' });
  const dim = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'rgba(251,246,234,.0)' });
  const waveBack = svgLayer();
  const labels = spec.world ? [[4, 'Bata Airport'], [6, 'Workshire']].map(([i, name]) => ({ i, n: el(overlay, 'div', 'map-label', name) })) : [];
  const DOOR = v16 ? { w: 520, h: 700 } : { w: 390, h: 640 };
  const doors = spec.world ? [[4, 1, 1, 'Na viagem.'], [6, 0, 0, 'No trabalho.']].map(([ci, pi, turn, label], k) => {
    const n = el(overlay, 'div', 'door'); css(n, { width: DOOR.w, height: DOOR.h });
    const holder = el(n, 'div', 'layer', '', { transform: `scale(${DOOR.w / L.door.vw})`, width: `${L.door.vw}px`, height: `${L.door.vh}px` });
    // o arco da porta (border-radius 999/26 px na tela) também recorta o próprio iframe, na escala dele
    const ks = DOOR.w / L.door.vw;
    const st = new Stage(holder, { ci, pi, turn, vw: L.door.vw, vh: L.door.vh, cls: 'screen', clip: `inset(0 round 999px 999px ${(26 / ks).toFixed(1)}px ${(26 / ks).toFixed(1)}px)` });
    return { n, st, lab: el(overlay, 'div', 'door-label', label), k };
  }) : [];
  const tato7 = spec.knot7 ? new TatoActor(overlay, { id: 'knot' }) : null;
  const waveFront = svgLayer();
  const thought = spec.intro === 'thought' ? el(overlay, 'div', 'thought', '') : null;
  const kickers = (spec.kickers || []).map((k) => el(overlay, 'div', 'kicker', k));
  const introCard = spec.intro === 'landing' ? el(overlay, 'div', 'title dark', 'Veja como é uma conversa<br>no BataTalk') : null;
  const brandRow = el(overlay, 'div', 'brand', '<img src="/assets/icons/icon-512.png" alt=""><span>BataTalk</span>');
  const category = el(overlay, 'div', 'category', '');
  const demo = el(overlay, 'div', 'label-demo', 'Exemplo animado');
  // "Exemplo animado": no 16:9, canto fixo fora da janela. No 9:16 a janela ocupa a largura
  // toda, então o rótulo anda com ela — acima do canto de cima, abaixo do canto de baixo ou,
  // nos closes, sobre a parede do café — e só aparece dentro da zona segura. Cada âncora tem
  // suas janelas de tempo; a troca de lugar é um cruzamento, nunca um salto.
  const demoLabels = v16 ? [] : Object.entries({
    inside: [...(spec.intro === 'landing' ? [] : [[c.pull + 0.4, c.push + 0.6]]), [c.ease4 + 0.2, spec.result ? c.result + 0.1 : c.end + 0.5]],
    bottom: [[c.push + 0.3, c.ease4 + 0.6], ...(spec.hook === 'travou' ? [[c.travou, c.hookEnd]] : [])],
    top: [...(spec.intro === 'landing' ? [[0.2, c.push + 0.4]] : []), ...(spec.result ? [[c.result - 0.15, (c.world ?? c.end) + 0.5]] : [])],
    fixed: spec.world ? [[c.door1 + 0.2, c.priyaEnd + 0.3]] : [],
  }).filter(([, wins]) => wins.length).map(([kind, wins], i) => {
    const n = i ? el(overlay, 'div', 'label-demo', 'Exemplo animado') : demo;
    if (i) demo.after(n);
    return { kind, wins, n };
  });
  const travouN = spec.hook === 'travou' ? el(overlay, 'div', 'sub', spec.travouHtml || 'Travou? <span style="color:#F8D66E">O Tato ajuda.</span>') : null;
  // convite final
  const endBox = el(overlay, 'div', 'end');
  const endBg = el(endBox, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: 'var(--cream)' });
  const endWave = svgLayer(endBox);
  const tatoEnd = new TatoActor(endBox, { id: 'end' });
  const endBrand = el(endBox, 'div', 'brand', '<img src="/assets/icons/icon-512.png" alt=""><span>BataTalk</span>');
  const sigHtml = spec.end === 'landing' ? 'Pratique inglês<br><em>falando.</em>' : spec.end === 'short' ? 'Fale inglês.<br><em>O Tato tá do seu lado.</em>' : 'Fale inglês.<br><em>O Tato tá do seu lado.</em>';
  const endSig = el(endBox, 'div', 'end__sig', sigHtml);
  // Na landing o botão de verdade fica na página: o vídeo não desenha um botão falso.
  const endCta = spec.end === 'landing'
    ? el(endBox, 'div', 'end__fine', '<b style="font-size:1.25em">Comece grátis</b><br>1 conversa guiada por dia · sem cartão · no navegador')
    : el(endBox, 'div', 'end__cta', 'Começar grátis <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
  // vozes de TTS: a política de uso do provedor pede aviso claro de que a voz é gerada por IA
  const AI = V.set === 'final' ? '<br><span class="ai">Vozes geradas por IA</span>' : '';
  const endFine = el(endBox, 'div', 'end__fine', (spec.end === 'landing' ? '<b>batatalk.com.br</b>' : v16 ? 'Sem cartão · no navegador<br><b>batatalk.com.br</b>' : 'Sem cartão · no navegador · <b>batatalk.com.br</b>') + AI);
  // mapa (só onde a voz abre o mundo)
  let mapImg = null, ML = null, mw = null;
  if (spec.world) {
    const map = await mapImage(L.map, v16 ? 4096 : 1800);
    ML = map.layout; const BC = ML.at[1];
    const M = v16 ? L.vw / 150 : L.vw / 118, mapX = L.vw / 2 - BC[0] * M, mapY = L.vh / 2 - BC[1] * M;
    mw = (p) => [mapX + p[0] * M, mapY + p[1] * M];
    mapImg = map.img; mapImg.className = 'layer'; Object.assign(mapImg.style, { left: `${mapX}px`, top: `${mapY}px`, width: `${ML.w * M}px`, height: `${ML.h * M}px` });
    world.prepend(mapImg);
  }

  // continuidade da landing: o mapa do app e a contagem real do catálogo (mesma frase da landing)
  let beat = null;
  if (spec.mapBeat) {
    const m = await mapImage(L.map, v16 ? 2400 : 1400);
    const img = m.img; img.className = 'layer';
    const mw2 = v16 ? W : W, mh2 = v16 ? Math.round(W * m.layout.h / m.layout.w) : Math.round(W * m.layout.h / m.layout.w);
    Object.assign(img.style, { width: `${mw2}px`, height: `${mh2}px`, left: '0px', top: v16 ? `${(H - mh2) / 2}px` : '-60px' });
    const shade = el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: v16 ? 'linear-gradient(90deg, rgba(14,28,20,.55), rgba(14,28,20,0) 60%)' : 'linear-gradient(180deg, rgba(14,28,20,0) 30%, rgba(14,28,20,.6) 55%, rgba(14,28,20,0) 80%)' });
    const t1 = el(overlay, 'div', 'title', `${m.cities} cidades, ${m.places} lugares.`);
    const t2 = el(overlay, 'div', 'title', 'O primeiro de cada cidade é grátis.');
    overlay.insertBefore(img, shade); overlay.insertBefore(shade, t1);
    beat = { img, shade, t1, t2, counts: m };
  }
  // ------------------------------------------------------------ medidas reais da tela
  await stage.ready();
  await Promise.all(doors.map((d) => d.st.ready()));
  const R = {};
  for (const [key, st] of [['closed', { hintsShown: 0 }], ['help', { hintsShown: 1 }], ['help2', { hintsShown: 2 }]]) {
    stage.frame({ phase: 'listening', spoken: 'For here or to go?', guideSay: 'x', ...st });
    R[key] = { mic: stage.rect('.pv2-mic'), dock: stage.rect('.pv2-dock'), guide: stage.rect('.pv2-guide__tato'), npc: stage.rect('.pv2-stage [data-npc]'), caption: stage.rect('.pv2-caption') };
  }
  const C = composition(format, R);
  if (spec.titleLines) C.title.lines = spec.titleLines;
  if (spec.titleSize) C.title.size = spec.titleSize;
  // 9:16 com dois degraus: o mesmo close serve (o topo da ajuda dupla cai em y ≈ 270)
  if (spec.twoRungs && v16) { const d2 = R.help2.dock; C.s3 = { cx: d2.x + d2.w / 2, cy: d2.y + d2.h / 2 - 58, s: 2.1 }; }
  category.innerHTML = C.category.html; css(category, { fontSize: C.category.size });
  brandRow.style.transformOrigin = '0 50%';
  const title = new Title(overlay, '', { lines: C.title.lines, x: C.title.x, y: C.title.y, size: C.title.size, align: 'left' });
  overlay.insertBefore(title.n, brandRow);
  const sub = new Subtitle(overlay, { y: C.sub });
  const slogan = spec.world ? new Title(overlay, '', { lines: C.slogan.lines, x: C.slogan.x, y: C.slogan.y, align: C.slogan.align, size: C.slogan.size }) : null;
  if (slogan) overlay.insertBefore(slogan.n, brandRow);
  // sombra suave atrás da frase do mapa: o mapa é cheio de detalhes e a frase é branca
  const sloganShade = slogan ? el(overlay, 'div', 'layer', '', { width: `${W}px`, height: `${H}px`, background: v16 ? 'radial-gradient(ellipse 30% 26% at 17% 13%, rgba(14,28,20,.5), rgba(14,28,20,0) 100%)' : 'linear-gradient(180deg, rgba(14,28,20,0) 620px, rgba(14,28,20,.5) 835px, rgba(14,28,20,0) 1050px)' }) : null;
  if (sloganShade) overlay.insertBefore(sloganShade, slogan.n);
  overlay.append(endBox);

  // ------------------------------------------------------------ câmera
  const mapView = spec.world ? (() => {
    const pts = [mw(ML.at[1]), mw(ML.at[4]), mw(ML.at[6])], xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const pad = v16 ? 0.42 : 0.5, x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const w = (x1 - x0) * (1 + pad), h = (y1 - y0) * (1 + pad);
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 + (v16 ? 0 : (y1 - y0) * 0.04), s: Math.min(W / Math.max(w, 1), H / Math.max(h, 1)) };
  })() : null;
  const meme = spec.intro === 'thought' && C.s1meme;
  // anúncios: de H em diante a imagem é o corpo do adA (renderizado uma vez), então a
  // câmera do corpo é a MESMA função em A, B e C; cada gancho só decide como chega até ela
  const S1 = meme && !spec.H ? C.s1meme : C.s1;
  // landing: a câmera nunca fica parada — derivas lentas (≤ 2,5%) nas pausas de leitura, que não
  // atrapalham a leitura e não parecem vídeo travado (o QC acusava quadros congelados de até 3 s)
  const landing = spec.intro === 'landing', drift = (v, k) => ({ ...v, s: v.s * k });
  const startCam = landing ? drift(C.win, 0.975) : S1;
  const keys = [[0, startCam]];
  if (landing) keys.push([c.soraAskEnd + 0.4, C.win, 'soft'], [c.push, drift(C.win, 1.02), 'soft'], [c.push + 0.75, C.s3, 'camera']);
  // plano 1 respira (aproximação lenta) e o plano da marca deriva de leve: nada fica congelado
  // o recuo só começa no "pull" (até lá o close continua a aproximar devagar)
  else keys.push([c.notice + 0.15, { ...S1, s: S1.s * 1.045 }, 'soft'], [c.pull, { ...S1, s: S1.s * 1.06 }, 'soft'], [c.pull + 1.15, C.s2, 'camera'], [c.push, { ...C.s2, s: C.s2.s * 1.025 }, 'soft'], [c.push + 0.75, C.s3, 'camera']);
  // 9:16 com dois degraus: quando o segundo abre, o Sora sobe e a câmera abre junto (rosto inteiro)
  const s3end = has('rung2') && C.s3b ? C.s3b : C.s3;
  if (s3end !== C.s3) keys.push(landing ? [c.rung2, drift(C.s3, 1.015), 'soft'] : [c.rung2, C.s3], [c.rung2 + 0.5, C.s3b, 'camera']);
  keys.push([c.ease4, landing ? drift(s3end, 1.015) : s3end, 'soft'], [c.ease4 + 0.75, C.s4a, 'camera'], [c.said - 0.05, C.s4a], [c.react + 0.35, C.s4b, 'camera']);
  if (spec.result) keys.push(landing ? [c.result, drift(C.s4b, 1.015), 'soft'] : [c.result, C.s4b], [c.result + 0.5, C.s4r, 'camera']);
  if (landing && c.map != null) keys.push([c.map, drift(C.s4r, 1.02), 'soft']);
  if (spec.world) keys.push([c.world + 0.1, C.s4r], [c.world + 1.9, mapView, E.inOut], [(c.s7 ?? c.end) - 0.1, { ...mapView, s: mapView.s * 1.05 }]);
  if (spec.knot7) keys.push([c.s7 + 0.5, C.s7, E.whip], [c.knotSeen + 0.2, C.s7], [c.untie + 0.3, C.s7b, E.camera], [c.end + 0.6, { ...C.s7b, s: C.s7b.s * 1.03 }]);
  const bodyCam = camTrack(keys);
  let hookCam = null;
  // C: vai à ajuda e volta num chicote que pousa exatamente no quadro do corpo em H. Antes, aproxima
  // desde o 1º quadro enquanto o Sora pergunta (parado, o QC via 1,6 s congelados na abertura do anúncio)
  if (spec.H && spec.hook === 'travou') hookCam = camTrack([[0, C.s1], [c.uhEnd, { ...C.s1, s: C.s1.s * 1.05 }, E.out], [c.travou + 0.1, C.s3, 'camera'], [spec.H - 0.35, C.s3], [spec.H, bodyCam(spec.H), E.whip]]);
  // B: o formato "meme" (faixa de texto + cartão) até H; em H, corte seco para o close do corpo
  else if (spec.H && meme) hookCam = camTrack([[0, C.s1meme], [spec.H, { ...C.s1meme, s: C.s1meme.s * 1.04 }, 'soft']]);
  const cam = hookCam ? (t) => (t < spec.H ? hookCam(t) : bodyCam(t)) : bodyCam;

  // ------------------------------------------------------------ atuação
  const tl = spec.tatoLine;
  const guideMoods = [[0, 'listening', { gaze: -3, gazeY: 0, markAlpha: 0 }]];
  // (volta a ouvir cedo: as molas assentam antes de H, onde entra o corpo comum)
  if (spec.hook === 'travou') guideMoods.push([c.uhEnd, 'pointing', { arm: 6, left: 74, gaze: -4, gazeY: 3, lean: 5, markAlpha: 0 }], [c.hookEnd - 0.65, 'listening', { gaze: 0, markAlpha: 0 }]);
  guideMoods.push(
    [c.notice, 'curious', { markAlpha: 0, gaze: v16 ? -4 : 3, gazeY: v16 ? 2 : -4 }],
    [c.notice + 0.55, 'listening', { gaze: 0, gazeY: 0, wide: 0.35, brow: -4, markAlpha: 0 }],
  );
  if (tl) guideMoods.push([c.calma, 'speaking', { gaze: 0, gazeY: 0, markAlpha: 0 }], [c.calmaEnd + 0.1, 'listening', { gaze: -2, gazeY: 2, markAlpha: 0, wide: .3 }]);
  guideMoods.push(
    [c.tap - 0.55, 'pointing', { arm: 6, left: 74, gaze: -4, gazeY: 3, lean: 5, markAlpha: 0 }],
    [c.rung + 0.5, 'focused', { gaze: -3, gazeY: 3, markAlpha: 0 }],
    [c.toGo - 0.2, 'encouraging', { arm: 24, left: 18, gaze: -2, gazeY: -1, markAlpha: 0 }],
    [c.said, 'proud', { markAlpha: 0, spark: .3 }],
    [c.react + 0.6, 'listening', { gaze: -3, markAlpha: 0, wide: .45 }],
  );
  const guide = bakeTato({
    seed: 11, marks: false, moods: guideMoods,
    gestures: [[c.notice, 'notice'], ...(tl ? [[c.calma + dur(tl) * 0.6, 'nod']] : []), [c.said, 'satisfied']],
    blinks: [1.3, c.notice + 0.5, c.calmaEnd + 0.4, c.rung + 1.4, c.toGo + 1.6, c.reactEnd - 0.2],
    speech: tl ? [{ visemes: tatoSpeech(V.lines[tl], c.calma) }] : [],
  }, duration);
  const soraV = V.lines.soraAsk, soraR = V.lines.soraReact;
  const soraBlinks = [0.95, c.uh + 0.9, 5.1, 7.6, c.toGo - 0.5, c.reactEnd + 0.3, ...(spec.knot7 ? [c.s7 + 0.4, c.s7 + 2.6] : [])];
  const lookTato = v16 ? [-0.95, 0.55] : [-0.9, 0.7];
  const soraLooks = [[0, [0, 0]], [c.uh + 0.25, [0.15, 0.35]], [c.uhEnd + 0.4, [0, 0]], [c.rung + 0.3, [0.25, 0.55]], [c.rung + 1.4, [0, 0]], ...(spec.knot7 ? [[c.s7, lookTato], [c.untie + 0.5, [0.1, 0.1]]] : [])];
  const soraFrame = (t) => {
    const dream = spec.intro === 'thought' && t < c.cut;
    const pose = dream ? 'listen' : t < c.soraAskEnd + 0.15 && t >= c.soraAsk - 0.1 ? 'speak' : t < c.react - 0.15 ? (t > c.toGo - 0.2 ? 'listen' : 'wait') : t < c.reactEnd + 0.2 ? 'speak' : 'idle';
    const expr = dream ? (t > c.think + 0.5 ? 'laugh' : 'smallSmile') : t < c.soraAskEnd + 0.1 ? 'smallSmile' : t < c.said ? 'listening' : 'smallSmile';
    const e = { eyes: { look: soraLooks.reduce((a, l) => (l[0] <= t ? l[1] : a), [0, 0]) } };
    const mouth = dream ? null : residentMouth(soraV, c.soraAsk, t, 0.85) || residentMouth(soraR, c.react, t, 0.85);
    if (mouth) e.mouth = mouth;
    const nod = Math.sin(clamp(inv(c.toGoEnd - 0.35, c.toGoEnd + 0.35, t)) * Math.PI) * 5 + (spec.knot7 && t > c.s7 ? Math.sin(clamp(inv(c.untie + 0.4, c.untie + 1.1, t)) * Math.PI) * 4 : 0);
    const tilt = t > c.uh && t < c.toGo ? 4 * Math.sin(clamp(inv(c.uh, c.uh + 0.6, t)) * Math.PI / 2) : spec.knot7 && t > c.s7 ? -6 : 0;
    e.head = { nod, rot: tilt };
    // pergunta: a sobrancelha sobe na última palavra ("go?"), como quem espera resposta
    const lastQ = soraV.words.at(-1), qa = lastQ ? c.soraAsk + lastQ.t - soraV.on : 0;
    const raise = pulse(t, qa - 0.08, c.soraAskEnd + 0.5, 0.12, 0.35);
    if (raise > 0.01) e.brows = { y: 0.55 * raise };
    // reação de barista: no "Coming right up!" ele já se vira para preparar
    const turn = t > c.react + (c.reactEnd - c.react) * 0.45 && t < c.reactEnd + 0.7;
    const blink = soraBlinks.some((b) => t >= b && t < b + 0.13);
    const b = (Math.sin(t / 3.8 * Math.PI * 2) + 1) / 2;
    return { npc: { pose, expr, overlay: e, blink, view: turn ? 'q34' : 'front' }, npcBreath: `scale(${(1 + 0.006 * b).toFixed(4)}, ${(1 + 0.012 * b).toFixed(4)})` };
  };
  // Plano 7: o Tato segura o nozinho com as duas mãos, aperta os olhos (relojoeiro),
  // e na palavra "desenrolo" abre os braços — o fio estica reto entre as mãos.
  if (tato7) tato7.bake({
    seed: 5, marks: false,
    moods: [[0, 'idle'], [c.s7, 'listening', { markAlpha: 0, gaze: 0 }], [c.knotSeen, 'curious', { gaze: -4, gazeY: 4, markAlpha: 0 }],
      [c.desenrolo - 0.2, 'focused', { arm: -44, left: -50, squint: .42, wobble: .7, lean: 3, tilt: -5, gazeY: 3, brow: 1, browTilt: 5, markAlpha: 0 }],
      [c.untie, 'proud', { arm: 58, left: 56, wide: .5, squint: .32, spark: .35, markAlpha: 0, mouth: .7 }],
      [c.untie + 0.9, 'listening', { wide: .45, markAlpha: 0, gaze: 3 }], [c.end, 'idle']],
    gestures: [[c.knotSeen, 'notice'], [c.untie + 0.45, 'satisfied']],
    blinks: [c.s7 + 0.3, c.knotSeen + 0.8, c.untie + 1.0],
    speech: [{ visemes: tatoSpeech(V.lines.tatoDesenrolo, c.desenrolo) }],
  }, duration);
  tatoEnd.bake({
    seed: 3, marks: false,
    moods: [[0, 'idle'], [c.end + 0.2, 'greeting', { markAlpha: 0 }], [c.end + 1.0, 'speaking', { markAlpha: 0 }], [c.ctaEnd + 0.1, 'encouraging', { markAlpha: 0, arm: 40 }], [c.ctaEnd + 1.0, 'idle', { wide: .45 }]],
    gestures: [[c.end + 0.15, 'hop'], [c.ctaEnd + 0.3, 'wave']],
    blinks: [c.end + 1.6, c.ctaEnd + 1.5, c.ctaEnd + 3.6],
    speech: [{ visemes: tatoSpeech(V.lines.tatoCTA, c.cta) }],
  }, duration);

  // ------------------------------------------------------------ altura do dock
  // Abrir/fechar a ajuda muda --dock-h; aqui ela desliza (0,32 s) e tudo que mora na sala —
  // e o nó e a ponta da onda, que estão presos ao Sora ou ao dock — segue a mesma curva.
  const dockHs = [R.closed.dock.h, R.help.dock.h, R.help2.dock.h];
  const helpEvents = [...(spec.hook === 'travou' ? [[c.travou, 1], [c.hookEnd - 0.42, 0]] : []), [c.rung, 1], ...(has('rung2') ? [[c.rung2, 2]] : []), [c.said, 0]];
  const dockH = (t) => { let h = dockHs[0]; for (const [at, lv] of helpEvents) { if (t < at) break; h = lerp(h, dockHs[lv], E.inOut(inv(at, at + 0.32, t))); } return h; };
  const kDock = (t) => (dockH(t) - dockHs[0]) / (dockHs[1] - dockHs[0]);   // 0 fechada, 1 um degrau, ~1,8 dois

  // ------------------------------------------------------------ onda no palco do app
  const mic = R.closed.mic;
  const knotAt = (t) => { const k = kDock(t), a = C.knot(false), b = C.knot(true); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
  const mouthAt = (t) => [C.mouth[0], C.mouth[1] + (R.help.npc.y - R.closed.npc.y) * kDock(t)];
  function cafeWave(t) {
    if (t < c.uh - 0.05) return '';
    const [kx, ky] = knotAt(t);
    const m = mouthAt(t), up = v16 ? 1 : 0.55;
    const pts = [[mic.cx, mic.cy + 6], [mic.cx + (kx - mic.cx) * 0.3, mic.cy - 60 * up], [kx - 14 * up, ky + 42 * up], [kx, ky], [kx - 30 * up, ky - 70 * up], m];
    const path = pathFrom(pts, { samples: 220 });
    let knotS = 0; { let bd = 1e9; for (let s = 0; s < path.total; s += 2) { const p = path.at(s), dd = Math.hypot(p.x - kx, p.y - ky); if (dd < bd) { bd = dd; knotS = s; } } }
    const grow = E.out(inv(c.uh - 0.05, c.uh + 0.55, t));
    const reach = E.inOut(inv(c.toGo + 0.05, c.toGoEnd + 0.2, t));
    const head = lerp(0, knotS + C.knotLen * 0.55, grow) + Math.max(0, path.total - (knotS + C.knotLen * 0.55)) * reach;
    if (head < 2) return '';
    const W0 = V.lines.learnerToGo.words.map((w) => c.toGo + w.t - V.lines.learnerToGo.on);
    const untie = W0.length >= 3 ? track([[W0[0] - 0.05, 1], [W0[1], 0.62, 'out'], [W0[2], 0.28, 'out'], [c.toGoEnd + 0.1, 0, 'out']])(t) : 1 - reach;
    const formed = E.out(inv(c.uh, c.uh + 0.6, t)), loosen = 1 - 0.12 * E.out(inv(c.rung, c.rung + 0.8, t));
    const knotK = formed * loosen * (t < c.toGo - 0.05 ? 1 : untie);
    const speaking = t >= c.toGo - 0.1, voice = speaking ? V.lines.learnerToGo : V.lines.learnerUh, at = speaking ? c.toGo : c.uh;
    const amp = (s) => 2.2 * up + 15 * up * envAt(voice, t - (head - s) / 520 - at + voice.on);
    const pts2 = ribbon(path, { head, amp, wavelength: C.waveLen, phase: t * 9, step: v16 ? 6 : 3, knot: { s: knotS, len: C.knotLen, k: knotK, loops: 3, r: C.knotR, spin: t * 0.9 } });
    return ribbonSvg(pts2, C.ribbon, { glow: 0.45 });
  }

  // ------------------------------------------------------------ legendas
  const captions = [];
  if (spec.intro === 'thought') captions.push({ start: c.think, end: c.thinkEnd, who: 'Você (pensando)', text: V.lines[spec.thoughtLine].text, lang: 'en', inScene: true });
  captions.push(
    { start: c.soraAsk, end: c.soraAskEnd, who: 'Kenji', text: 'For here or to go?', lang: 'en', inScene: true },
    { start: c.uh, end: c.uhEnd, who: 'Você', text: 'Uh…', lang: 'pt', inScene: true },
  );
  if (tl) captions.push({ start: c.calma, end: c.calmaEnd, who: 'Tato', text: V.lines[tl].text, lang: 'pt' });
  captions.push(
    { start: c.toGo, end: c.toGoEnd, who: 'Você', text: 'To go, please.', lang: 'en', inScene: true },
    { start: c.react, end: c.reactEnd, who: 'Kenji', text: 'Perfect. Coming right up!', lang: 'en', inScene: true },
  );
  if (spec.world) captions.push({ start: c.evelyn, end: c.evelynEnd, who: 'Evelyn', text: 'How long will you be staying?', lang: 'en', inScene: true }, { start: c.priya, end: c.priyaEnd, who: 'Priya', text: 'Tell me a little about yourself.', lang: 'en', inScene: true });
  if (spec.knot7) captions.push({ start: c.desenrolo, end: c.desenroloEnd, who: 'Tato', text: 'Se enrolar, eu desenrolo.', lang: 'pt' });
  captions.push({ start: c.cta, end: c.ctaEnd, who: 'Tato', text: 'BataTalk. Comece grátis.', lang: 'pt', inScene: spec.end !== 'landing' });
  const subs = captions.filter((x) => !x.inScene);

  // ------------------------------------------------------------ um quadro
  const clock = (t) => `0:${String(Math.min(59, 5 + Math.floor(Math.max(0, t - start)))).padStart(2, '0')}`;
  // O palco do café num instante t: TUDO o que ele mostra sai daqui, sempre que ele está
  // visível — inclusive como cartão sobre o mapa (aí, congelado no último instante ao vivo).
  // Pular o palco "porque está pequeno" deixava nele o último quadro pintado, que dependia
  // da ordem dos seeks (tools/verify-determinism.mjs pegou isso).
  function cafeFrame(t) {
    const in7 = spec.knot7 && t > c.s7 - 0.25;
    const dream = spec.intro === 'thought' && t < c.cut;
    const reveal = in7 ? 0 : spec.intro === 'landing' ? 1 : spec.hook === 'travou' && t < c.hookEnd ? E.out(inv(c.uhEnd, c.uhEnd + 0.5, t)) * (1 - E.in(inv(c.hookEnd - 0.4, c.hookEnd - 0.05, t))) : E.out(inv(c.pull + 0.1, c.pull + 0.8, t));
    // a ajuda do gancho C fecha a tempo de o dock assentar antes de H (o corpo começa fechado)
    const travouHelp = spec.hook === 'travou' && t >= c.travou && t < c.hookEnd - 0.42 ? 1 : 0;
    const helpOpen = (t >= c.rung && t < c.said && !in7) ? (has('rung2') && t >= c.rung2 ? 2 : 1) : travouHelp;
    // como no app: a fala do aluno aparece ainda em "processing"; "speaking" só quando o Sora
    // responde, e fica assim até o resultado ou a cortina cobrirem a tela (voltar a "listening"
    // reabriria o dock e empurraria o balão do Tato um instante antes do corte)
    const phase = dream || in7 ? 'listening' : t < c.soraAsk - 0.05 ? 'listening' : t < c.soraAskEnd ? 'speaking' : t < c.send ? 'listening' : t < c.react - 0.02 ? 'processing' : 'speaking';
    const level = t >= c.toGo - 0.05 && t <= c.toGoEnd + 0.1 ? envAt(V.lines.learnerToGo, t - c.toGo + V.lines.learnerToGo.on) : t >= c.uh - 0.05 && t <= c.uhEnd + 0.1 ? envAt(V.lines.learnerUh, t - c.uh + V.lines.learnerUh.on) : 0;
    const tapK = (at) => (at != null && t >= at - 0.05 && t <= at + 0.45 ? inv(at - 0.05, at + 0.45, t) : 0);
    const guideHint = spec.guideHint && t >= c.uhEnd + 0.2 && t < c.said;
    {
      stage.frame({
        t, phase, turn: 3, beatsDone: t >= c.said ? 4 : 3, spoken: dream ? 'For here or to go?' : t < c.react ? 'For here or to go?' : 'Perfect. Coming right up!', clock: clock(t),
        captionPop: t >= c.react ? inv(c.react, c.react + 0.28, t) : 1,
        hintsShown: helpOpen, dockDelta: dockH(t) - dockHs[helpOpen], rungPop: helpOpen ? (() => { const s0 = travouHelp && t < c.hookEnd ? c.travou : helpOpen === 2 ? c.rung2 : c.rung; return inv(s0, s0 + 0.28, t); })() : null,
        voiceLevel: level, status: phase === 'listening' ? 'Fale em inglês, do seu jeito.' : '',
        said: t >= c.said && !in7 ? 'To go, please.' : '', saidPop: inv(c.said, c.said + 0.28, t),
        chip: t >= c.said && !in7 ? 'Entendido' : '', chipPop: inv(c.said + 0.06, c.said + 0.36, t),
        guideSay: t >= c.said && !in7 ? 'Boa! Kenji entendeu.' : guideHint ? 'Sua vez. Se travar, toque em “Preciso de ajuda”.' : '',
        guideBubble: (t >= c.said && !in7) || guideHint ? 1 : 0, guideBubblePop: guideHint && t < c.said ? inv(c.uhEnd + 0.2, c.uhEnd + 0.5, t) : null,
        // no sonho não há pergunta na tela: só o pensamento; a fala do Sora entra quando ele pergunta de verdade
        show: { top: reveal, dock: reveal, line: in7 ? 0 : spec.intro === 'thought' ? clamp(inv(c.soraAsk - 0.12, c.soraAsk + 0.1, t)) : 1, you: in7 ? 0 : 1, shade: in7 ? 0.45 : 1 },
        tato: guide.pose(t), ...soraFrame(t),
        wave: dream ? '' : t < c.result + 0.3 || (!spec.result && t < c.end) ? cafeWave(t) : '',
        uh: t >= c.uh && t < c.toGo ? { text: 'Uh…', x: knotAt(t)[0] + C.uhDX, y: knotAt(t)[1] + C.uhDY, o: pulse(t, c.uh + 0.15, c.toGo - 0.1, 0.25, 0.3), size: C.uhSize } : null,
        tap: tapK(c.tap) ? { sel: '.pv2-hint', k: tapK(c.tap) } : tapK(c.tap2) ? { sel: '.pv2-hint', k: tapK(c.tap2) } : tapK(c.send) ? { sel: '.pv2-mic', k: tapK(c.send) } : null,
        hintPress: Math.max(pulse(t, c.tap - 0.02, c.tap + 0.16, 0.06, 0.1), has('tap2') ? pulse(t, c.tap2 - 0.02, c.tap2 + 0.16, 0.06, 0.1) : 0), micPress: pulse(t, c.send - 0.02, c.send + 0.16, 0.06, 0.1),
        result: in7 || !spec.result ? 0 : E.inOut(inv(c.result, c.result + 0.35, t)), resultPop: inv(c.result + 0.05, c.result + 0.6, t),
      });
    }
  }

  function render(t) {
    const cm = cam(t);
    applyCamera(world, cm, W, H);
    const worldOn = spec.world && t >= c.world - 0.05 && t < (c.s7 ?? c.end) + 0.45;
    const in7 = spec.knot7 && t > c.s7 - 0.25;
    const inCafe = !spec.world || t < c.world + 1.8 || in7;
    const dream = spec.intro === 'thought' && t < c.cut;
    // ---------------- palco do café ----------------
    // No mundo, o café vira um cartão sobre Batata City e só sai quando as portas abrem.
    const cardOn = spec.world && !in7 && t < c.door1 + 0.4;
    if (inCafe || cardOn) cafeFrame(inCafe ? t : c.world + 1.79);
    fade(stage.box, in7 || !spec.world ? 1 : 1 - clamp(inv(c.door1 - 0.15, c.door1 + 0.35, t)));
    stage.box.style.filter = dream ? 'saturate(.55) brightness(1.06) contrast(.92)' : '';
    css(dim, { background: `rgba(251,246,234,${(dream ? 0.32 : 0).toFixed(2)})` });
    // ---------------- abertura: pensamento / landing ----------------
    if (thought) {
      // já inteiro no quadro 0: a capa do vídeo no feed é o primeiro quadro
      const k = pulse(t, Math.min(c.think - 0.15, -0.35), c.cut - 0.02, 0.35, 0.05);
      thought.innerHTML = V.lines[spec.thoughtLine].text.replace('! ', '!<br>');
      css(thought, C.thought.center ? { left: C.thought.x, top: C.thought.y + (1 - E.out(k)) * 30, transform: `translateX(-50%) scale(${(0.92 + 0.08 * E.spring(k)).toFixed(3)})`, width: C.thought.w, fontSize: C.thought.size, textAlign: 'center' } : { left: C.thought.x, top: C.thought.y + (1 - E.out(k)) * 30, width: C.thought.w, fontSize: C.thought.size, transform: `scale(${(0.92 + 0.08 * E.spring(k)).toFixed(3)})` });
      fade(thought, k);
      // as duas legendas do formato ocupam a MESMA faixa no alto (creme): o contraste é o corte
      kickers.forEach((n, i) => {
        // no anúncio a segunda frase sai no corte para o corpo (H); no social, depois do Tato notar
        const o = i === 0 ? pulse(t, -0.2, c.cut - 0.02, 0.2, 0.04) : spec.H ? pulse(t, c.cut, spec.H - 0.02, 0.04, 0.14) : pulse(t, c.cut, c.notice + 0.35, 0.04, 0.3);
        fade(n, o);
        const sentence = spec.kickerCase === 'sentence';
        css(n, { left: C.kicker.center ? C.kicker.x : C.kicker.x, top: C.kicker.y, transform: C.kicker.center ? 'translateX(-50%)' : 'none', fontSize: sentence ? C.kicker.size * 1.32 : C.kicker.size, letterSpacing: sentence ? '-.01em' : '.12em', textTransform: sentence ? 'none' : 'uppercase', fontFamily: sentence ? 'Fredoka' : '', fontWeight: sentence ? 600 : 700, whiteSpace: 'nowrap', color: 'var(--forest)', textShadow: 'none' });
      });
    }
    if (introCard) {
      // o texto sai antes do véu: nunca fica sobre o rosto do Sora. Inteiro no quadro 0: o
      // pôster da landing é este cartão, e o play continua dele sem salto
      const k = pulse(t, -0.45, c.cardEnd - 0.15, 0.45, 0.3);
      css(introCard, v16 ? { left: W / 2, top: 360 + (1 - E.out(k)) * 20, transform: 'translateX(-50%)', textAlign: 'center', fontSize: 78, whiteSpace: 'normal', width: 1400 } : { left: W / 2, top: 760 + (1 - E.out(k)) * 20, transform: 'translateX(-50%)', textAlign: 'center', fontSize: 74, whiteSpace: 'normal', width: 900 });
      fade(introCard, k);
      css(dim, { background: `rgba(251,246,234,${(0.86 * pulse(t, -0.1, c.cardEnd + 0.2, 0.01, 0.5)).toFixed(3)})` });
    }
    if (beat) {
      const k = pulse(t, c.map, c.end + 0.4, 0.5, 0.3);
      fade(beat.img, k); fade(beat.shade, k);
      // o mapa aproxima devagar enquanto as frases entram e são lidas (parado, o QC acusava 1,6 s congelados)
      css(beat.img, { transform: `scale(${(1 + 0.045 * clamp(inv(c.map, c.end + 0.4, t))).toFixed(5)})` });
      const k1 = E.out(inv(c.map + 0.35, c.map + 0.8, t)) * (1 - E.in(inv(c.end - 0.1, c.end + 0.3, t))), k2 = E.out(inv(c.map + 0.8, c.map + 1.25, t)) * (1 - E.in(inv(c.end - 0.1, c.end + 0.3, t)));
      css(beat.t1, v16 ? { left: 110, top: 400 + (1 - k1) * 24, fontSize: 84 } : { left: 540, top: 820 + (1 - k1) * 24, transform: 'translateX(-50%)', fontSize: 76, textAlign: 'center' });
      css(beat.t2, v16 ? { left: 110, top: 510 + (1 - k2) * 24, fontSize: 52 } : { left: 540, top: 930 + (1 - k2) * 24, transform: 'translateX(-50%)', fontSize: 46, textAlign: 'center' });
      fade(beat.t1, k1); fade(beat.t2, k2);
    }
    if (travouN) {
      const k = pulse(t, c.travou, c.hookEnd - 0.1, 0.25, 0.2);
      // 9:16: no alto da zona segura, entre o rosto do Sora e a cabeça do Tato (que aponta para a ajuda logo abaixo)
      fade(travouN, k); css(travouN, { top: v16 ? 120 : 270, fontSize: v16 ? 54 : 58, textAlign: 'center' });
    }
    // ---------------- marca ----------------
    const showBrand = spec.intro !== 'landing';
    // a marca sai antes de a janela subir no avanço para a ajuda (no 9:16 o topo da janela passa por ela)
    const brandK = showBrand ? pulse(t, c.brand, c.push + 0.1, 0.5, 0.24) : 0, catK = showBrand ? pulse(t, c.brand + 0.18, c.push + 0.1, 0.5, 0.24) : 0;
    const bs = C.brandScale;
    css(brandRow, C.brand.center ? { left: C.brand.x, top: C.brand.y + (1 - brandK) * 18, transform: `translateX(-50%) scale(${bs})`, transformOrigin: '50% 50%' } : { left: C.brand.x, top: C.brand.y + (1 - brandK) * 18, transform: `scale(${bs})` });
    css(category, { left: C.category.x, top: C.category.y + (1 - catK) * 22, textAlign: C.category.align, transform: C.category.align === 'center' ? 'translateX(-50%)' : 'none', whiteSpace: 'nowrap' });
    fade(brandRow, brandK); fade(category, catK);
    // ---------------- textos ----------------
    // 16:9: o título fica à esquerda, fora da janela que recua; 9:16: a janela recua por baixo dele, então ele sai antes
    const titleEnd = spec.H ? c.hookEnd - 0.08 : c.pull + (v16 ? 0.45 : 0.06);
    const showTitle = spec.hook === 'entendi';
    fade(scrim, showTitle ? pulse(t, c.title - 0.2, titleEnd + 0.05, 0.4, 0.35) * 0.95 : 0);
    if (showTitle) title.frame(t, c.title, titleEnd, { stagger: 0.09, rise: 30 }); else fade(title.n, 0);
    sub.y = in7 ? C.sub7 : C.sub;
    sub.x = in7 || C.subX == null ? null : C.subX;
    sub.frame(t, subs);
    // 9:16: a frase espera o cartão do café encolher para o alto do mapa (antes, ela cairia em cima dele)
    const sloganAt = c.slogan + (v16 ? 0 : 0.5);
    // a frase sai antes de a primeira porta abrir (no 9:16 a porta nasce no mesmo lugar)
    if (slogan) slogan.frame(t, sloganAt, c.door1 + 0.05, { stagger: 0.08 });
    if (sloganShade) fade(sloganShade, pulse(t, sloganAt - 0.1, c.door1 + 0.05, 0.45, 0.3) * 0.9);
    if (v16) {
      const demoOn = spec.intro === 'landing' ? pulse(t, 0.2, c.end - 0.05, 0.3, 0.2) : Math.max(pulse(t, c.pull + 0.4, (c.world ?? c.end) + 0.5, 0.4, 0.3), spec.world ? pulse(t, c.door1 + 0.2, c.priyaEnd + 0.3, 0.3, 0.3) : 0);
      fade(demo, demoOn * 0.95);
      css(demo, { left: C.demo.x, top: C.demo.y });
    } else {
      const [x0, y0] = toScreen(cm, 0, 0, W, H), y1 = toScreen(cm, 0, L.vh, W, H)[1];
      for (const d of demoLabels) {
        const [px, py] = d.kind === 'inside' ? toScreen(cm, C.demoInside[0], C.demoInside[1], W, H) : d.kind === 'fixed' ? [C.demo.x, C.demo.y] : [x0 + 12, d.kind === 'top' ? y0 - 60 : y1 + 10];
        const k = Math.max(...d.wins.map(([a, b]) => pulse(t, a, b, 0.25, 0.25)));
        // 50 px de altura: inteiro dentro da zona segura (topo 270, pé 1248); some ao sair dela
        fade(d.n, k * clamp(inv(246, 270, py)) * clamp(inv(1272, 1248, py + 50)) * 0.95);
        css(d.n, { left: Math.max(130, px), top: py });
      }
    }
    // ---------------- mapa e portas ----------------
    let back = '', front = '';
    if (spec.world) {
      // o mapa só aparece no fim do recuo (sem raster ampliado e borrado); sai no mergulho de volta ao café
      fade(mapImg, worldOn ? clamp(inv(c.world + 0.75, c.world + 1.35, t)) * (1 - clamp(inv((c.s7 ?? c.end) + 0.05, (c.s7 ?? c.end) + 0.38, t))) : 0);
      labels.forEach(({ i, n }, k) => { const [x, y] = toScreen(cm, ...mw(ML.at[i]), W, H); fade(n, pulse(t, c.slogan + 1.2 + k * 0.35, c.door1 + 0.15, 0.35, 0.3)); css(n, { left: x, top: y + (v16 ? 40 : 34), fontSize: v16 ? 30 : 34 }); });
      if (t >= c.world + 0.9 && t < (c.s7 ?? c.end) + 0.1) {
        // a onda sai pela borda do cartão do café, na direção da estrada, e segue a estrada real do mapa
        const route = [2, 3, 4, 5, 6].map((i) => mw(ML.at[i]));
        const ctr = [L.vw / 2, L.vh / 2], dir = [route[0][0] - ctr[0], route[0][1] - ctr[1]], dl = Math.hypot(...dir) || 1, u = [dir[0] / dl, dir[1] / dl];
        const k = Math.min(Math.abs((L.vw / 2) / (u[0] || 1e-6)), Math.abs((L.vh / 2) / (u[1] || 1e-6)));
        const edge = [ctr[0] + u[0] * k, ctr[1] + u[1] * k], out = [edge[0] + u[0] * 220, edge[1] + u[1] * 220];
        const ptsS = [edge, out, ...route].map((p) => toScreen(cm, p[0], p[1], W, H));
        const path = pathFrom(ptsS, { samples: 480 });
        const head = path.total * E.inOut(inv(c.world + 0.95, c.door2 + 0.3, t)), tail = path.total * 0.985 * E.inOut(inv(c.world + 2.0, (c.s7 ?? c.end) + 0.1, t));
        back = ribbonSvg(ribbon(path, { head, tail, amp: () => (v16 ? 6 : 5), wavelength: v16 ? 70 : 52, phase: t * 7 }), v16 ? 12 : 10, { glow: 0.6 });
      }
      const doorOut = 1 - clamp(inv((c.s7 ?? c.end) - 0.3, (c.s7 ?? c.end) + 0.1, t));
      doors.forEach((d, k) => {
        const open = inv(k ? c.door2 : c.door1, (k ? c.door2 : c.door1) + 0.5, t), o = E.spring(open) * doorOut;
        const total = C.doors.w * 2 + C.doors.gap, x = W / 2 - total / 2 + k * (C.doors.w + C.doors.gap), y = C.doors.y;
        css(d.n, { left: x, top: y + (1 - E.out(open)) * 60, transform: `scale(${(0.86 + 0.14 * E.spring(open)).toFixed(4)})`, transformOrigin: '50% 100%' });
        fade(d.n, o > 0.001 ? Math.min(1, o * 1.3) : 0);
        const [at, voice, line] = k === 0 ? [c.evelyn, V.lines.evelynAsk, 'How long will you be staying?'] : [c.priya, V.lines.priyaAsk, 'Tell me a little about yourself.'];
        const speaking = t >= at - 0.05 && t <= at + (voice.off - voice.on) + 0.1, mouth = residentMouth(voice, at, t, 0.8);
        if (o > 0.001) d.st.frame({ t, phase: speaking ? 'speaking' : 'listening', spoken: line, show: { top: 0, dock: 0, line: 1, you: 1, shade: 0.6 }, guideBubble: 0, guideSay: '', npc: { pose: speaking ? 'speak' : 'listen', expr: speaking ? 'smallSmile' : 'listening', overlay: mouth ? { mouth } : undefined }, tato: guide.pose(c.react + 0.7 + ((t * 0.5) % 2)) });
        fade(d.lab, o * pulse(t, (k ? c.door2 : c.door1) + 0.45, (c.s7 ?? c.end) - 0.1, 0.35, 0.2));
        css(d.lab, { left: x + C.doors.w / 2, top: y + C.doors.h + C.doors.label, fontSize: C.doors.labelSize });
        if (o > 0.05) {
          const enter = E.out(inv((k ? c.door2 : c.door1) + 0.25, (k ? c.door2 : c.door1) + 0.95, t));
          const p = pathFrom([[x + C.doors.w / 2, y + C.doors.h + 50], [x + C.doors.w / 2, y + C.doors.h - 20], [x + C.doors.w * 0.47, y + C.doors.h * 0.66]], { samples: 40 });
          front += ribbonSvg(ribbon(p, { head: p.total * enter, amp: () => 4, wavelength: 40, phase: t * 8 }), v16 ? 11 : 9, { opacity: doorOut });
        }
      });
    }
    // ---------------- 7. o nozinho ----------------
    if (tato7) {
      if (in7) {
        const [kx, ky] = toScreen(cm, C.knot7[0], C.knot7[1], W, H);
        const zoom = cm.s / C.s7.s, pos = { x: kx + C.tato7.dx * zoom, y: ky + 4 * zoom, h: C.tato7.h * zoom };
        tato7.frame(t, { ...pos, o: clamp(inv(c.s7 - 0.05, c.s7 + 0.3, t)) * (1 - clamp(inv(c.end + 0.05, c.end + 0.35, t))) });
        // o nó: no balcão → entre as duas mãos → esticado reto quando os braços abrem → corre para fora
        const hl = tato7.hand('left', pos), hr = tato7.hand('right', pos);
        const lift = E.inOut(inv(c.desenrolo - 0.15, c.desenrolo + 0.45, t));
        const mid = [(hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2];
        const nx = lerp(kx, mid[0], lift), ny = lerp(ky - 12 * zoom, mid[1] - 6 * zoom, lift);
        const pull = E.inOut(inv(c.untie - 0.1, c.untie + 0.4, t));
        const half = Math.max(Math.hypot(hr[0] - hl[0], hr[1] - hl[1]) / 2, 26 * zoom);
        const a = lift > 0.5 ? [lerp(nx - 30 * zoom, hl[0], pull), lerp(ny, hl[1], pull)] : [nx - 30 * zoom, ny];
        const b = lift > 0.5 ? [lerp(nx + 30 * zoom, hr[0], pull), lerp(ny, hr[1], pull)] : [nx + 30 * zoom, ny];
        const zip = E.in(inv(c.untie + 0.7, c.end + 0.15, t));
        const p = pathFrom([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4 * zoom], b], { samples: 60 });
        const shift = zip * W * 0.9;
        const pts = ribbon(p, { head: p.total, amp: () => pull * 3 * zoom, wavelength: 34 * zoom, phase: t * 10, knot: { s: p.total * 0.5, len: p.total * 0.9, k: 1 - pull, loops: 3, r: (v16 ? 15 : 14) * zoom, spin: t * 2.4 } }).map(([x, y]) => [x - shift, y - zip * 40]);
        front += ribbonSvg(pts, (v16 ? 8 : 8) * zoom, { opacity: clamp(inv(c.s7, c.s7 + 0.25, t)), glow: 0.5 });
        void half;
      } else fade(tato7.n, 0);
    }
    if (waveBack.dataset.d !== back) { waveBack.dataset.d = back; waveBack.innerHTML = back; }
    if (waveFront.dataset.d !== front) { waveFront.dataset.d = front; waveFront.innerHTML = front; }
    // ---------------- 8. convite ----------------
    const endK = clamp(inv(c.end - 0.05, c.end + 0.5, t));
    fade(endBox, endK > 0.001 ? 1 : 0);
    if (endK > 0.001) {
      // a cortina revela o convite inteiro (fundo, Tato e textos): nada aparece por cima do café antes dela
      css(endBox, { clipPath: `circle(${(E.inOut(endK) * Math.hypot(W, H) * 1.05).toFixed(1)}px at 0px ${(H * 0.62).toFixed(0)}px)` });
      const ip = (a) => E.out(inv(a, a + 0.5, t));
      if (v16) {
        tatoEnd.frame(t, { x: 520, y: 900, h: 620, o: ip(c.end + 0.05) });
        css(endBrand, { left: 900, top: 190 + (1 - ip(c.cta - 0.1)) * 20, transform: 'scale(1.1)', transformOrigin: '0 50%' }); css(endSig, { left: 900, top: 330 + (1 - ip(c.sig)) * 26, fontSize: 84 });
        css(endCta, { left: 900, top: 640 + (1 - ip(c.cta + 0.45)) * 24 }); css(endFine, { left: 906, top: spec.end === 'landing' ? 820 : 778 + (1 - ip(c.cta + 0.75)) * 16 });
      } else {
        tatoEnd.frame(t, { x: W / 2, y: 650, h: 360, o: ip(c.end + 0.05) });
        css(endBrand, { left: W / 2, top: 682 + (1 - ip(c.cta - 0.1)) * 20, transform: 'translateX(-50%) scale(.92)', transformOrigin: '50% 50%' });
        css(endSig, { left: W / 2, top: 796 + (1 - ip(c.sig)) * 26, transform: 'translateX(-50%)', fontSize: 64, whiteSpace: 'nowrap' });
        css(endCta, { left: W / 2, top: 978 + (1 - ip(c.cta + 0.45)) * 24, transform: 'translateX(-50%)', textAlign: 'center' });
        css(endFine, { left: W / 2, top: (spec.end === 'landing' ? 1150 : 1108) + (1 - ip(c.cta + 0.75)) * 16, transform: 'translateX(-50%)', fontSize: 32, textAlign: 'center' });
      }
      fade(endBrand, ip(c.cta - 0.1)); fade(endSig, ip(c.sig)); fade(endCta, ip(c.cta + 0.45)); fade(endFine, ip(c.cta + 0.75));
      // na landing não há botão desenhado: a onda termina antes de "Comece grátis", sem tocar nas letras
      const r = (spec.end === 'landing' ? endCta.querySelector('b') : endCta).getBoundingClientRect();
      // a onda chega ao botão pela esquerda, na altura dele, sem cruzar as letras miúdas de baixo
      const pts = v16 ? [[-40, 960], [380, 1000], [760, 930], [r.left - 14, r.top + r.height / 2]] : spec.end === 'landing' ? [[-40, 1012], [150, 1006], [r.left - 8, r.top + r.height / 2]] : [[-40, 1076], [150, 1052], [r.left - 6, r.top + r.height / 2]];
      const p = pathFrom(pts, { samples: 160 });
      const draw = E.inOut(inv(c.end - 0.05, c.cta + 0.6, t));
      const e = ribbonSvg(ribbon(p, { head: p.total * draw, amp: () => 6 * (1 - draw * 0.6), wavelength: 64, phase: t * 6 }), 13, { glow: 0.5 });
      if (endWave.dataset.d !== e) { endWave.dataset.d = e; endWave.innerHTML = e; }
    }
  }

  // Motion blur proporcional ao movimento real na tela. Mede quanto a imagem anda durante o
  // obturador (180° a 30 q/s = 1/60 s) — câmera e as coisas que andam sozinhas (cortina, dock,
  // nozinho, portas) — e põe uma amostra a cada ~5 px de rastro (máx. 32). Com 4–6 amostras
  // fixas, chicotes e recuos rápidos saíam como cópias em degrau no MP4.
  const SHUT = 1 / 60, PROBE = [[0, 0], [W, 0], [0, H], [W, H], [W / 2, H / 2], [W / 2, 0], [0, H / 2], [W, H / 2], [W / 2, H]];
  const endR = (tt) => E.inOut(clamp(inv(c.end - 0.05, c.end + 0.5, tt))) * Math.hypot(W, H) * 1.05;
  const zipX = (tt) => (spec.knot7 ? E.in(inv(c.untie + 0.7, c.end + 0.15, tt)) * W * 0.9 : 0);
  const doorY = (tt, at) => (0.86 + 0.14 * E.spring(inv(at, at + 0.5, tt))) * DOOR.h + (1 - E.out(inv(at, at + 0.5, tt))) * 60;
  function blurPx(t) {
    const t0 = t - SHUT / 2, t1 = t + SHUT / 2, a = cam(t0), b = cam(t1);
    let d = 0;
    for (const [x, y] of PROBE) { const [sx, sy] = toScreen(b, a.cx + (x - W / 2) / a.s, a.cy + (y - H / 2) / a.s, W, H); d = Math.max(d, Math.hypot(sx - x, sy - y)); }
    if (d > Math.max(W, H) * 0.6) return 0;   // corte seco (gancho B → corpo): corte não se borra
    d = Math.max(d, Math.abs(endR(t1) - endR(t0)), Math.abs(zipX(t1) - zipX(t0)), Math.abs(dockH(t1) - dockH(t0)) * cam(t).s);
    if (spec.world) for (const at of [c.door1, c.door2]) d = Math.max(d, Math.abs(doorY(t1, at) - doorY(t0, at)));
    return d;
  }
  const samples = (t) => { const d = blurPx(t); return d < 1.5 ? 1 : [Math.min(32, Math.max(2, Math.ceil(d / 5))), 0.5]; };
  window.__debug = { cam, R, C, mapView, blurPx };
  // o que está escrito no gancho (para legendas e transcrição: uma fonte só)
  const hookText = { title: spec.hook === 'entendi' ? C.title.lines.join(' ').replace(/\s+/g, ' ') : null, kickers: spec.kickers || null, travou: travouN ? travouN.innerHTML.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') : null };
  return { duration, cues: c, captions, audio: A.items, samples, render, hook: hookText, safe: SAFE[format], async ready() { return true; } };
}
