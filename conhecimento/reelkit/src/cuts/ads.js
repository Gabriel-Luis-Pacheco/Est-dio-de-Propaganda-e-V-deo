// ANÚNCIOS A/B/C 9:16: três aberturas de 4 s com o MESMO corpo (renderizado uma vez
// só e concatenado em tools/build-ads.mjs) — o teste compara ganchos completos.
import { createFilm, SPECS } from './director.js';
export const create = (ctx) => createFilm(ctx, SPECS[ctx.cut] || SPECS.adA);
