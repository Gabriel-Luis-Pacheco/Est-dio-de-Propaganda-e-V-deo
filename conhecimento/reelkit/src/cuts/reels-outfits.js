// Objetos de mão do elenco nos Reels de 01/12/2026 (celular e microfone), sobre os desenhos canônicos.
import { mergeDesign } from '/character-rig.js';
import { DESIGNS } from '/character-designs.js';
import { phoneProp } from './dias-outfits.js';

const PHONE = { phoneBody: '#1B1F2A', phoneGlow: '#7FE3D5', phoneRim: '#7FE3D5', phoneLens: '#3A4256', tear: '#8FD3F4' };
const MIC = DESIGNS.evelyn.props.mic;
export const withPhone = (id) => mergeDesign(DESIGNS[id], { colors: { ...PHONE }, props: { phone: phoneProp } });
export const withMic = (id) => mergeDesign(DESIGNS[id], { colors: { ...PHONE, mic: '#3A3A42' }, props: { mic: MIC, phone: phoneProp } });
export const plain = (id) => mergeDesign(DESIGNS[id], { colors: { ...PHONE } });

// 09/12 · uniforme de agente (alfândega/imigração) sobre o Kenji: sem avental de padaria, camisa azul-clara e colete marinho.
export const officer = (id = 'sora') => mergeDesign(DESIGNS[id], { colors: { ...PHONE, bandana: '#1F2E4A', white: '#CFE3F5', apron: '#CFE3F5', pants: '#22345A', clogs: '#14181F', tray: 'none', bread: 'none' } });
