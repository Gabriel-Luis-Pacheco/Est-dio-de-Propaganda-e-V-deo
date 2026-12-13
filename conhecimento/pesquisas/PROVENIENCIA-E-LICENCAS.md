# V8 pública: procedência e licenças da mídia

Este arquivo cobre tudo o que aparece ou soa nos arquivos de `entrega/v8-publica/`. Produto de referência: commit `46c2882` (branch `codex/product-visual-journey`), sem alterações locais nos arquivos de produto usados. Nenhuma imagem, música, efeito ou voz de terceiros foi baixada nesta produção.

## Imagem

| Elemento | Origem | Arquivo(s) | Licença / titularidade |
|---|---|---|---|
| Tela da prática (cabeçalho, fala do morador, dock, ajuda em degraus, retorno do Tato, conclusão) | Componentes reais do app, renderizados no viewport do produto | `practice-v2.js`, `practice-v2.css`, `product-experience.js`, `lesson-context.js`, estilos de `siteStyles` | Código do BataTalk (repositório do projeto) |
| Sora (barista), Evelyn (imigração), Priya (entrevista) | Rig vetorial do produto | `character-rig.js`, `character-designs.js`, `character-cast.js` | Arte própria do BataTalk |
| Tato (coach e convite) | Figura canônica do produto e motor de movimento portado | `tato-guide.js` (`tatoFigure`), `tato-motion.js` → `v8-publica/src/core/tato-motor.js` | Arte própria do BataTalk |
| Interior do Café Central, sala da imigração e escritório | Arte vetorial do produto (`qa/scene-art.mjs`) e salas de `world-scenes.js` | `assets/interiors/cafe-central-back.svg`, `cafe-central-front.svg`, `checkin-*.svg` e salas vetoriais | Arte própria do BataTalk. A pintura antiga `cafe-central-v2.webp` **não** é usada |
| Mapa aéreo (14 cidades, 58 lugares) | Mapa do app, rasterizado uma vez por render | `world-map.js`, `city-experience.js` (`CITY_DATA`) | Arte e dados próprios do BataTalk |
| Ícone da marca | Ícone do app | `assets/icons/icon-512.png` | Marca BataTalk |
| Onda/nó amarelo, cortina, faixa do mapa, rótulos | Desenho procedural do filme (função do tempo) | `v8-publica/src/core/wave.js`, `src/cuts/*.js`, `src/film.css` | Criado nesta produção, titularidade do projeto |
| Grão de filme | Textura determinística gerada por código do projeto | `batatalk-launch-video/src/assets/grain.png` ← `tools/export-brand-assets.mjs` | Criado pelo projeto |
| Fontes | Fredoka e DM Sans, arquivos locais | `assets/fonts/*.ttf` | SIL Open Font License 1.1 (`Fredoka-OFL.txt`, `DM-Sans-OFL.txt`) |

## Som

| Elemento | Origem | Arquivo(s) | Licença / titularidade |
|---|---|---|---|
| Música (Ré maior, 96 BPM; motivo Ré–Fá♯–Lá nas três palavras de "To go, please.") | Síntese própria, sem samples | `v8-publica/audio/score.mjs` | Criada nesta produção |
| Ambiência do café e efeitos (toque, degrau, chip, nó, cortina, portas) | Síntese própria, sem samples | `v8-publica/audio/score.mjs` | Criados nesta produção |
| **Vozes** (todas as falas, exceto o “Uh…”) | TTS da OpenAI, modelo `gpt-4o-mini-tts-2025-12-15`, gerado em 21/10/2026 com autorização do dono do projeto (teto de US$ 0,10). Elenco: aluno `marin`, Sora `ash`, Evelyn `sage`, Priya `coral`, Tato `cedar` (pt-BR). 3 takes por fala; nas falas decisivas do Tato, três interpretações (acolhedor e contido · seco e divertido · ritmo alternativo) | `v8-publica/tools/voice-final.mjs` → `audio/voices/final/` (takes em `takes/`, escolhas em `picks.json` e `final.json`) | Saídas de TTS geradas pelo projeto. Custo estimado: 42 takes, 125,9 s de áudio, ~US$ 0,055 (TTS + transcrição + texto, pelos preços públicos; a fatura real fica na conta OpenAI) |
| Tempos de palavra das vozes | Transcrição `whisper-1` (OpenAI) de cada take, com início da 1ª palavra preso ao início real da voz | `audio/voices/final/<fala>.words.json` | Gerados pelo projeto |
| "Uh…" do aluno | Take da V7 gerado antes por TTS da OpenAI (voz `marin`, a mesma do aluno), já pago e usado na V7 | `audio/voice7/learnerUh.wav` → `audio/voices/final/learnerUh.wav` | Saída de TTS da OpenAI gerada pelo projeto |
| Vozes de ensaio (substituídas) | Vozes locais do Windows (Zira; Daniel OneCore), só para acertar ritmo antes da autorização | `audio/voices/rehearsal*/` | Não entram em nenhum arquivo entregue |

As falas e os textos de tela foram escritos nesta produção ou vêm de strings reais do app (ver `v8-publica/VERDADE-DO-PRODUTO.md`). Nenhum depoimento, métrica ou comentário de usuário aparece nos vídeos.

## Aviso de voz sintética

A política de uso do TTS da OpenAI pede aviso claro de que a voz é gerada por IA. O aviso está:

- **no próprio vídeo**, no convite final de todos os cortes: “Vozes geradas por IA” (no bumper, “Voz gerada por IA”);
- nas legendas (`NOTE` de cada `.vtt`);
- nas transcrições.

Ao publicar, repita o aviso na legenda da postagem quando a plataforma permitir.

## O que ainda falta antes de veicular

1. **Escuta humana** de cada corte: voz, mixagem, música e sincronia labial. Os takes foram escolhidos por critérios objetivos (transcrição, altura da voz, duração natural), não por ouvido. Para trocar um take, edite `audio/voices/final/picks.json` e siga os passos de `RELATORIO-QA.md` §8.
2. Conferir na conta OpenAI o custo real cobrado.
