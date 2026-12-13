// Z15 · Minha mãe falando nome de marca: "Xêin" → "Úber" → "Netiflix" → "Então pede um Méqui." → "…Esse tá certo."
import { reel, place } from './reelkit.js';
import { DESIGNS } from '/character-designs.js';
import { livingBackSVG } from './reels-scenes.js';
import { pops } from './reels-pops.js';

const SEG = {
  v1: ['z15V1', null, null, 'Filha, pede aquela blusinha da Xêin.', 'mae'],
  n1: ['z15N1', null, null, 'É Shein, mãe.', 'filha'],
  v2: ['z15V2', null, null, 'Foi o que eu falei.|E chama um Úber.', 'mae'],
  n2: ['z15N2', null, null, 'Uber, mãe.', 'filha'],
  v3: ['z15V3', null, null, 'E de noite a gente vê Netiflix.', 'mae'],
  n3: ['z15N3', null, null, 'Mãe…', 'filha'],
  v4: ['z15V4', null, null, 'Ai, que chata.|Então pede um Méqui.', 'mae'],
  n4: ['z15N4', null, null, '…Esse tá certo.', 'filha'],
};

export async function create(ctx) {
  const D = DESIGNS;
  const scenes = { sala: { svg: () => livingBackSVG(false), w: 1440, h: 2400, amb: 'room', chars: {
    mae: place('mae', 500, 1780, 3.0, D.vera),
    filha: place('filha', 960, 1780, 3.0, D.nia),
  } } };
  return reel(ctx, {
    scenes, seg: SEG, tempo: 1,
    en: new Set([]),
    hi: { mae: '#FF9BD8', filha: '#7FE3D5' },
    names: { mae: 'Mãe', filha: 'Filha' },
    punch: { v1: 'Xêin.', n1: 'Shein,', v2: 'Úber.', n2: 'Uber,', v3: 'Netiflix.', v4: 'Méqui.', n4: 'certo.' },
    title: 'Minha mãe falando<br>nome de marca 🛍️',
    question: 'Marca alguém que<br>fala "Netiflix" 😂',
    capY: () => 1235, titleY: 290, questionY: 300,
    timeline({ put, at, c, S }) {
      put('v1', 0.0, { at: 0.05, gain: 1.1 }); put('n1', 0.12, { gain: 1.1 });
      put('v2', 0.12, { gain: 1.1 }); put('n2', 0.12, { gain: 1.1 }); put('v3', 0.12, { gain: 1.1 });
      put('n3', 0.15, { gain: 1.1 }); put('v4', 0.15, { gain: 1.15 }); put('n4', 0.35, { gain: 1.1 });
      c.cta = S.n4.end + 0.45; c.titleEnd = c.cta - 0.05;
      return c.cta + 1.6;
    },
    stages: () => [],
    act({ init, pk, xk, tk, lk, mv, X, c, S }) {
      init('sala.mae', 'explain', X.SWEET, [0.6, 0], 0.15);
      xk('sala.mae', S.v2.at - 0.05, X.DEADPAN, 0.1); pk('sala.mae', S.v2.at, 'hands', 0.2);
      xk('sala.mae', S.v3.at - 0.05, X.BLISS, 0.1); pk('sala.mae', S.v3.at, 'remote', 0.25);
      xk('sala.mae', S.v4.at - 0.05, X.FURIOUS, 0.08); pk('sala.mae', S.v4.at, 'facepalm', 0.15); xk('sala.mae', S.v4.at + 0.8, X.SMUG, 0.15); pk('sala.mae', S.v4.at + 0.8, 'point', 0.2);
      xk('sala.mae', S.n4.end, X.BLISS, 0.15); pk('sala.mae', S.n4.end, 'cheer', 0.25); mv('sala.mae', 'hop', S.n4.end, S.n4.end + 0.5, { h: 18 });
      init('sala.filha', 'hands', X.DEADPAN, [-0.6, 0], -0.15);
      xk('sala.filha', S.n1.at - 0.05, X.DEADPAN, 0.1); pk('sala.filha', S.n1.at, 'explain', 0.2);
      xk('sala.filha', S.n2.at - 0.05, X.TIRED, 0.1); pk('sala.filha', S.n2.at, 'hands', 0.2);
      xk('sala.filha', S.n3.at - 0.05, X.TIRED, 0.1); pk('sala.filha', S.n3.at, 'facepalm', 0.2);
      xk('sala.filha', S.n4.at - 0.1, X.SHOCK, 0.1); pk('sala.filha', S.n4.at, 'thumb', 0.25);
    },
    shots({ c, S, FR }) {
      const M = (s) => FR('sala', 'mae', s, 540, 900), F = (s) => FR('sala', 'filha', s, 540, 900);
      const seq = [['v1', M, 2.0], ['n1', F, 2.1], ['v2', M, 2.2], ['n2', F, 2.3], ['v3', M, 2.3], ['n3', F, 2.6], ['v4', M, 2.5], ['n4', F, 2.8]];
      const sh = seq.map(([k, f, s], i) => ({ scene: 'sala', t0: i === 0 ? 0 : S[k].at - 0.05, t1: i < seq.length - 1 ? S[seq[i + 1][0]].at - 0.05 : c.cta, f: f(s), bump: i === 0 ? 0.05 : S[k].at, amp: k === 'v4' || k === 'n4' ? 0.07 : 0.035 }));
      sh.push({ scene: 'sala', t0: c.cta, t1: c.duration + 1, f: { s: 0.95, cx: 730, cy: 1350 }, creep: 0.04 });
      return sh;
    },
    audio({ A, sfx, c, S, duration }) {
      A.cue('music', 0, { sections: [[0, 'dias'], [duration, 'out']], drops: [[S.n3.at - 0.1, S.n3.end + 0.1], [S.n4.at - 0.15, S.n4.end + 0.1]], bpm: 116, gain: 0.2, stages: [[0, 3], [S.v3.at, 4], [c.cta, 6]] });
      sfx('notif', 0.0, { gain: 0.3 });
      for (const k of ['n1', 'n2']) sfx('buzz', S[k].at, { gain: 0.25 });
      sfx('scratch', S.n3.at - 0.05, { gain: 0.3 }); sfx('result', S.n4.end - 0.1, { gain: 0.35 });
      sfx('sample', c.cta - 0.2, { file: 'audio/crowd-real/mixkit-460.wav', from: 0.3, len: 2.0, fadeOut: 0.8, gain: 0.36 });
    },
    props({ front, c, S }) {
      const tag = (txt, ok) => `<span style="display:inline-block;padding:14px 30px;border-radius:24px;background:${ok ? '#1E6B4F' : '#B8322E'};color:#fff;font:700 68px/1 var(--display)">${ok ? '✓' : '✗'} ${txt}</span>`;
      return pops(front, [
        { html: tag('Xêin', false), x: 540, y: 470, t0: S.v1.end - 0.4, t1: S.n1.end + 0.1, rot: -4 },
        { html: tag('Úber', false), x: 540, y: 470, t0: S.v2.end - 0.4, t1: S.n2.end + 0.1, rot: 3 },
        { html: tag('Netiflix', false), x: 540, y: 470, t0: S.v3.end - 0.5, t1: S.n3.end + 0.1, rot: -3 },
        { html: tag('Méqui', true), x: 540, y: 470, t0: S.n4.at, t1: c.cta, rot: 2, wob: 3 },
      ]);
    },
    hideCap: () => false,
  });
}
