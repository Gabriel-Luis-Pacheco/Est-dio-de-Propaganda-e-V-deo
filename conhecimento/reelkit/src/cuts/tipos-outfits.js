// Roupas e objetos de "Tipos de brasileiro quando a gringa pede ajuda" (05/11).
// Helena (evelyn) de casaco e bolsa; Marcos (malik) com joinha; Guto (gus) de fone; Yasmin (mina) com o celular.
import { mergeDesign } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';
import { phoneProp, camSignature, betoStreet } from './dias-outfits.js';

const prop = (shapes, over = {}) => ({ upright: true, reach: 0.2, dx: 2, dy: -4, grip: 'rest', thumb: true, front: false, shapes, ...over });
const PHONE_COLORS = { phoneBody: '#1B1F2A', phoneGlow: '#7FE3D5', phoneRim: '#7FE3D5', phoneLens: '#3A4256', tear: '#8FD3F4' };

// bolsa pendurada na mão (alça + corpo + fecho)
const bag = prop([
  { t: 'stroke', pts: [[-10, -2], [-12, 10], [0, 16], [12, 10], [10, -2]], w: 3.2, fill: 'bagStrap' },
  { t: 'poly', pts: [[-20, 14, 6], [20, 14, 6], [24, 46, 8], [-24, 46, 8]], fill: 'bag' },
  { t: 'pill', a: [-22, 24], b: [22, 24], w: 3, fill: 'bag-' },
  { t: 'circle', x: 0, y: 26, r: 3.4, fill: 'bagClasp' },
], { grip: 'fist', front: true, thumb: false, reach: 0, dy: 0 });
export const helenaBag = mergeDesign(DESIGNS.evelyn, {
  colors: { bag: '#2F4C8C', bagStrap: '#26232B', bagClasp: '#F2B33D' },
  props: { bag },
});

// joinha: o dedão para cima saindo do punho
const thumb = prop([{ t: 'pill', a: [-2, -4], b: [-3, -21], w: 15, fill: 'skin' }, { t: 'pill', a: [-7, -17], b: [1, -17], w: 2.4, fill: 'skin-' }], { grip: 'fist', front: true, thumb: false, reach: 0, dy: -2 });
// v3: o tipo 1 é o Beto (revisão: os dois personagens negros não podem ser justo o "yes" e o "huh")
export const marcosThumb = mergeDesign(betoStreet, { props: { thumb } });

// fone grande: na cabeça (gutoOn) ou na mão, tirado (gutoOff)
const PH = { phones: '#E2503A', phonesIn: '#14241C' };
const band = [
  { t: 'stroke', pts: [[-50, -2], [-50, -36], [-30, -60], [0, -68], [30, -60], [50, -36], [50, -2]], w: 9, fill: 'phones' },
  { t: 'sq', x: -53, y: 4, rx: 12, ry: 19, n: 2.2, fill: 'phones' }, { t: 'sq', x: 53, y: 4, rx: 12, ry: 19, n: 2.2, fill: 'phones' },
  { t: 'sq', x: -46, y: 4, rx: 5, ry: 14, n: 2.2, fill: 'phonesIn' }, { t: 'sq', x: 46, y: 4, rx: 5, ry: 14, n: 2.2, fill: 'phonesIn' },
];
export const gutoOn = mergeDesign(DESIGNS.gus, { colors: PH, head: { over: band } });
const held = prop([
  { t: 'stroke', pts: [[-18, 6], [-20, -14], [0, -24], [20, -14], [18, 6]], w: 5, fill: 'phones' },
  { t: 'sq', x: -19, y: 8, rx: 7, ry: 10, n: 2.2, fill: 'phones' }, { t: 'sq', x: 19, y: 8, rx: 7, ry: 10, n: 2.2, fill: 'phones' },
], { grip: 'fist', front: true, thumb: false, reach: 0, dy: -4 });
export const gutoOff = mergeDesign(DESIGNS.gus, { colors: PH, props: { held } });

export const yasminPhone = mergeDesign(DESIGNS.mina, { colors: PHONE_COLORS, props: { phone: phoneProp } });
export const caioTipos = camSignature;
export const ninaTipos = DESIGNS.nia;

/** O ônibus de lado (passa sem parar). 980 × 560. */
export function busSVG() {
  const win = Array.from({ length: 6 }, (_, i) => `<rect x="${150 + i * 128}" y="90" width="104" height="150" rx="16" fill="#BFE3F4"/><rect x="${158 + i * 128}" y="98" width="30" height="134" rx="10" fill="#FFFFFF" opacity=".5"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="560" viewBox="0 0 980 560">
<ellipse cx="490" cy="540" rx="470" ry="22" fill="#000" opacity=".22"/>
<path d="M40 60 q0 -40 40 -40 h830 q50 0 56 50 l14 360 q0 40 -40 40 h-900 q-40 0 -40 -40z" fill="#F8C637"/>
<rect x="40" y="300" width="900" height="34" fill="#2F7F78"/>
<path d="M60 70 h70 v220 h-70z" fill="#BFE3F4"/>${win}
<rect x="880" y="90" width="56" height="200" rx="14" fill="#BFE3F4"/>
<rect x="300" y="350" width="170" height="54" rx="12" fill="#FFFDF7"/><text x="385" y="389" font-family="Arial" font-weight="700" font-size="34" text-anchor="middle" fill="#14241C">CENTRO</text>
<rect x="40" y="420" width="900" height="30" rx="10" fill="#E0A82C"/>
${[200, 770].map((x) => `<circle cx="${x}" cy="470" r="70" fill="#26262E"/><circle cx="${x}" cy="470" r="32" fill="#C9CED8"/><circle cx="${x}" cy="470" r="10" fill="#26262E"/>`).join('')}
<circle cx="52" cy="400" r="16" fill="#FFF3B0"/><rect x="926" y="380" width="22" height="34" rx="6" fill="#E2503A"/>
</svg>`;
}
