// LANDING (16:9 e 9:16): "Veja como é uma conversa no BataTalk" → pergunta → microfone →
// os dois degraus reais da ajuda → resposta → reação → conclusão real → oferta, sem o
// espetáculo do mapa. O botão de verdade fica na página, não no vídeo.
import { createFilm, SPECS } from './director.js';
export const create = (ctx) => createFilm(ctx, SPECS.landing);
