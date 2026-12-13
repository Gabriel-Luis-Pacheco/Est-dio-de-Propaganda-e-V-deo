// Z24 · "Quando você estuda inglês todo dia e o português começa a ficar questionável" — cópia fiel do formato do
// ref (lili_amorim, 14 s): um plano fixo só, ela no notebook, legenda fixa no meio da tela o vídeo inteiro, e a
// atuação de quem não acha a palavra em português. Sem corte, sem legenda de fala, sem CTA. Coisa do BataTalk: a
// Yasmin de Batata City, no quarto, falando com a mãe.
import { reel, place, el, bitmap } from './reelkit.js';
import { officeSVG, deskFrontSVG } from './reels-scenes.js';
import { withPhone } from './reels-outfits.js';

const SEG = {
  y1: ['z24Y1', null, null, 'Mãe, hoje o dia foi muito… como é que fala… busy.', 'yasmin'],
  y2: ['z24Y2', null, null, 'Não! Ocupado. Ocupado.', 'yasmin'],
  y3: ['z24Y3', null, null, 'Aí eu tive que… deal with… lidar com uns… issues.', 'yasmin'],
};

export async function create(ctx) {
  const yas = withPhone('mina');
  const scenes = { quarto: { svg: () => officeSVG(false), w: 1440, h: 2400, amb: 'hush', chars: { yasmin: place('yasmin', 720, 1760, 3.0, yas) } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1, slam: false,
    en: new Set([]), hi: { yasmin: '#FF9BD8' }, names: { yasmin: 'Yasmin' },
    title: 'Quando você estuda inglês<br>todo dia e o seu português<br>começa a ficar questionável 😭', question: '',
    titleY: 1220,
    timeline({ put, at, c, S }) {
      at(0.4); put('y1', 0, { gain: 1.1 }); put('y2', 0.45, { gain: 1.15 }); put('y3', 0.4, { gain: 1.1 });
      c.cta = 1e6; c.titleEnd = 99;
      return S.y3.end + 0.8;
    },
    stages: () => [],
    act({ init, pk, xk, mv, lk, X, S }) {
      const Y = 'quarto.yasmin';
      init(Y, 'type', X.DEADPAN, [0, -0.4], 0);
      xk(Y, S.y1.at, 'speaking', 0.1); pk(Y, S.y1.at + 0.1, 'type', 0.25);
      xk(Y, S.y1.at + 1.6, X.WORRY, 0.2); pk(Y, S.y1.at + 1.7, 'think', 0.3); lk(Y, S.y1.at + 1.7, [0.5, -0.8]);
      xk(Y, S.y1.end - 0.5, X.DEADPAN, 0.15); lk(Y, S.y1.end - 0.5, [0, -0.3]); pk(Y, S.y1.end - 0.5, 'type', 0.25);
      xk(Y, S.y2.at - 0.05, X.SHOCK, 0.08); pk(Y, S.y2.at, 'facepalm', 0.2);
      xk(Y, S.y2.at + 1.0, X.TIRED, 0.2); pk(Y, S.y2.at + 1.2, 'type', 0.3);
      xk(Y, S.y3.at, X.WORRY, 0.15); pk(Y, S.y3.at + 0.4, 'think', 0.3); lk(Y, S.y3.at + 0.6, [0.6, -0.7]);
      xk(Y, S.y3.at + 2.9, X.FURIOUS, 0.15); lk(Y, S.y3.at + 2.9, [0, 0]); pk(Y, S.y3.at + 3.0, 'hands', 0.25);
      mv(Y, 'sweat', S.y3.at + 3.0, 99);
      xk(Y, S.y3.end - 0.5, X.TIRED, 0.2); pk(Y, S.y3.end - 0.4, 'facepalm', 0.3);
    },
    shots({ c, S, FR }) {
      // jump cuts de vlog: aperta no "como é que fala", volta no "Ocupado", aperta de novo no "issues" e fecha bem perto
      const W = FR('quarto', 'yasmin', 1.55, 540, 700), C1 = FR('quarto', 'yasmin', 2.15, 540, 820), C2 = FR('quarto', 'yasmin', 2.6, 540, 900);
      const k1 = S.y1.at + 1.6, k2 = S.y2.at - 0.05, k3 = S.y3.at + 2.85;
      return [
        { scene: 'quarto', t0: 0, t1: k1, f: W },
        { scene: 'quarto', t0: k1, t1: k2, f: C1, f2: FR('quarto', 'yasmin', 2.3, 540, 820), lin: true },
        { scene: 'quarto', t0: k2, t1: k3, f: W, shake: k2 },
        { scene: 'quarto', t0: k3, t1: c.duration + 1, f: C2, shake: k3 },
      ];
    },
    audio() {},
    props({ sceneL }) {
      const desk = el(sceneL.quarto.front, 'img', '', '', { position: 'absolute', left: '0px', top: '1390px', width: '1440px', height: '900px' });
      bitmap(deskFrontSVG(), 1440, 900, 0.8).then((u) => { desk.src = u; });
      return () => {};
    },
    hideCap: () => true,
  });
}
