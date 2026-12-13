// Objetos de mão do Reel do prédio (z16), desenhados no rig: ficam presos na mão e giram com o antebraço.
// Referencial da mão: origem no pulso, +y = direção do antebraço (para fora da mão).
import { mergeDesign } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';

const C = { chin: '#2F78C4', chinS: '#F8C637', drillY: '#F8C637', drillD: '#2D3238', bit: '#B9C0C6', pand: '#C98B5E', pandS: '#FFF3D6', jing: '#D8DCE0', stick: '#B98A4A', brist: '#E7505A', jar: '#BFE3F4', jarL: '#7FE3D5', phoneBody: '#1B1F2A', phoneGlow: '#7FE3D5', phoneRim: '#7FE3D5', phoneLens: '#3A4256' };
const prop = (shapes, over = {}) => ({ upright: false, reach: 0.9, grip: 'fist', thumb: false, front: false, shapes, ...over });
const poly = (pts, fill) => ({ t: 'poly', pts, fill });

export const PROPS = {
  // chinelo azul de tira amarela, saindo da mão na direção do antebraço
  chin: prop([{ t: 'ellipse', x: 0, y: 34, rx: 15, ry: 32, fill: 'chin' }, { t: 'ellipse', x: 0, y: 34, rx: 11, ry: 27, fill: 'chin-' }, { t: 'pill', a: [-9, 26], b: [0, 14], w: 5, fill: 'chinS' }, { t: 'pill', a: [9, 26], b: [0, 14], w: 5, fill: 'chinS' }], { reach: 0.5 }),
  // furadeira: cabo na mão, corpo e broca para o lado do polegar
  drill: prop([poly([[-15, -8, 6], [15, -8, 6], [15, 52, 6], [-15, 52, 6]], 'drillY'), poly([[-15, 8, 2], [15, 8, 2], [15, 18, 2], [-15, 18, 2]], 'drillD'), poly([[-10, 52, 2], [10, 52, 2], [10, 68, 2], [-10, 68, 2]], 'drillD'), { t: 'pill', a: [0, 68], b: [0, 104], w: 7, fill: 'bit' }, poly([[12, 20, 5], [40, 26, 5], [40, 44, 5], [12, 40, 5]], 'drillD')], { reach: 0.2, front: true }),
  // pandeiro
  pand: prop([{ t: 'circle', x: 0, y: 30, r: 30, fill: 'pand' }, { t: 'circle', x: 0, y: 30, r: 23, fill: 'pandS' }, ...[0, 72, 144, 216, 288].map((a) => ({ t: 'circle', x: Math.cos((a * Math.PI) / 180) * 27, y: 30 + Math.sin((a * Math.PI) / 180) * 27, r: 5, fill: 'jing' }))], { reach: 0.6, front: true }),
  // vassoura: cabo comprido para além da mão, cerdas na ponta (a mão segura no meio do cabo)
  broom: prop([{ t: 'pill', a: [0, -70], b: [0, 150], w: 7, fill: 'stick' }, poly([[-26, 150, 6], [26, 150, 6], [34, 200, 4], [-34, 200, 4]], 'brist'), poly([[-24, 150, 4], [24, 150, 4], [24, 160, 4], [-24, 160, 4]], 'brist-')], { reach: 0.3, front: true }),
  // celular (Thiago filmando)
  phone: prop([poly([[-14, -24, 4], [14, -24, 4], [14, 24, 4], [-14, 24, 4]], 'phoneBody'), { t: 'circle', x: -5, y: -14, r: 4, fill: 'phoneLens' }], { upright: true, reach: 0.3, front: true, dy: -6 }),
};

export const withProps = (id) => mergeDesign(DESIGNS[id], { colors: { ...C }, props: { ...(DESIGNS[id].props || {}), ...PROPS } });
