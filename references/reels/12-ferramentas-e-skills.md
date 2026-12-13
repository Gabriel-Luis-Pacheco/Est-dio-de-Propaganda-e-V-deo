# 12 — Ferramentas e skills por etapa

Catálogo do que já existe para agilizar e melhorar um Reel, separado por **o que está instalado agora**, **o que é referência** e **o que exige OK**. Nada aqui melhora sozinho a peça: cada item só ajuda se a etapa correspondente do [README](README.md) for seguida e medida ([09](09-medicao-e-aprendizado.md)).

## Regras de uso
1. **Gratuito e local**: usar sem pedir, registrar no `reel.json` ou na ficha o que foi usado.
2. **Pago, conta nova ou download**: pedir OK antes (regra de casa: nada pago sem autorização; ver [personagens e arte](../../conhecimento/06-personagens-e-arte.md)). Vale para gerador de vídeo, de imagem, de música e de voz.
3. **Publicar, agendar ou responder em nome do dono**: nunca. O dono posta ([08](08-legenda-e-postagem.md)).
4. **Vídeo de terceiros**: só análise e teardown ([03](03-copia-de-referencias.md)). Não reutilizar frames, áudio ou personagens.

## 1. Motores de render e composição

| Ferramenta | Estado agora | Acelera o quê | Custo / licença | Regra |
|---|---|---|---|---|
| **reelkit** (`conhecimento/reelkit/`) + `batatalk-launch-video/v8-publica/` | Instalado: Playwright, sharp, ffmpeg-static em `batatalk-launch-video/node_modules` | Render de Reels com o elenco canônico, legendas karaokê, motion blur, cache por hash | Código do projeto | Renderizar rascunho antes do final; ver [11](11-motores-de-producao.md) |
| **HyperFrames** 0.8.91 (+ skills `hyperframes-*` nesta sessão) | Instalado em `tools/toolchain/` (também existe em `batatalk-launch-video/`); skills disponíveis nesta sessão | Composição HTML determinística, captura de tela real, motion de UI | Apache-2.0 | Renderer oficial cai para 1 worker em máquina com pouca RAM ([11](11-motores-de-producao.md)) |
| **Remotion** 4.0.549 | **Instalado** em `tools/remotion/` (`npm install` feito; render do fixture OK). Guia: [tools/remotion/README.md](../../tools/remotion/README.md) | Variantes em escala (nome, cidade, idioma) por dados; tempo vindo do `reel.json` | Grátis até 3 pessoas; acima disso, plano pago (verificado 13/12/2026) | Publicar só após confirmar o número de pessoas |
| **GSAP** 3.15.1 | Instalado em `tools/toolchain/` | Timeline e coreografia de elementos | Licença liberada pela Webflow para uso comercial | Só coreografia; não é encoder |
| **Playwright** 1.63 | Instalado (`batatalk-launch-video`) | Captura de UI e render determinístico | Apache-2.0 | Captura é prova, não filme inteiro |
| **FFmpeg** 6.1.1 + **ffprobe** 4.0.2 | Copiados para `tools/toolchain/bin/` por `setup.py`, sem download; `check_tools.py` confere | Mux, normalização, QA (`reel-qa.py`) | LGPL/GPL conforme build | Sem `ffprobe` nesta máquina; `reel-qa` usa só `ffmpeg` |
| **Blender** | **Não instalado** | 3D hero justificado | GPL | Só com conceito que pede 3D |
| **Motion Canvas, Rive, Cavalry** | Não instalados | Explicador, personagem interativo, 2D procedural | Verificar termos | Só se a peça pedir |

## 2. Roteiro, copy e pesquisa (skills nesta sessão)

| Skill | Etapa | Como ajuda | Cuidado |
|---|---|---|---|
| `social-media-skills:short-form-video-script` | 3 | Roteiro para retenção: watch-through, ganchos, ritmo, final | Substitui o rigor de [06](06-roteiro-e-timing.md)? Não; complementa |
| `social-media-skills:hook-writer` | 3 | Abertura que é verdadeira para o conteúdo | Gancho não pode prometer o que o vídeo não entrega ([05](05-gancho-segundo-gancho-loop.md)) |
| `social-media-skills:reels-script` / `tiktok-script` | 3 | Formato por plataforma | Usar só o formato que a peça escolheu ([02](02-ideias-e-pontuacao.md)) |
| `social-media-skills:viral-reverse-engineering` | 2 | Teardown de referência por estrutura | Análise, não cópia ([03](03-copia-de-referencias.md)) |
| `reverse-any-video` / `style-sampling` | 2 | Teardown por frames e amostragem | Análise de vídeo de terceiros |
| `social-media-skills:captions-and-clipping` | 4–5 | Legendas e cortes de vídeo longo | Revisar a legenda gerada à mão |
| `social-media-skills:caption-writer` | 5 | Legenda por plataforma | Regras de [08](08-legenda-e-postagem.md) prevalecem |
| `social-media-skills:analytics-and-reporting`, `experimentation-and-ab-testing` | 6 | Ficha de 48 h e teste de uma variável | Não inventar métricas ([09](09-medicao-e-aprendizado.md)) |
| `ab-testing` | 6 | Tamanho de amostra e desenho | Mesmo cuidado |
| `dataviz` | 6 | Gráfico de métrica da conta | Dados reais apenas |
| `copywriting`, `copy-editing`, `humanizer:humanizer`, `unslop:unslop` | 3, 5 | Revisão de texto em pt-BR | Não trocar o tom do personagem |
| `social-media-skills:meme-and-culture`, `trend-jacking` | 1 | Checar se o formato é seguro para a marca | Sem tragédia, política ou álcool; ver [01](01-marca-e-proposta.md) |
| `social-media-skills:platform-specs-and-validation` | 4 | Checar specs por plataforma | Conferir na fonte da plataforma |

## 3. Áudio, voz e música

| Ferramenta | Uso | Custo | Regra |
|---|---|---|---|
| `hyperframes-audio` | Trilha e sincronia em composição HTML | Local | Usar |
| `social-media-skills:ai-music-and-sound` | Escolher fonte de música licenciada | Varia | Nunca trend sem licença |
| `social-media-skills:ai-voiceover` | Locução | **Pago por uso** (ElevenLabs) | Pedir OK por lote; a autorização de 21/10 era para a V8, não vale para outros lotes ([voz](../../conhecimento/05-vozes-e-audio.md)) |
| ElevenLabs via `reelkit/tools/voice-*.mjs` | Vozes BR com IDs | **Pago** | Chave só em `--env-file`; nunca imprimir `.env` |

## 4. Vídeo gerado por IA (geradores)
`social-media-skills:veo-3`, `kling`, `runway`, `heygen`, `synthesia`, `luma`, `ai-video`, e `ai-video-director` para direção: **todos pagos ou com créditos**. Não usar para UI, números, copy ou prova de produto ([motion-stack §3](../motion-stack.md)). Só com OK por peça, e nunca como substituto do elenco canônico.

## 5. Design de apoio

| Ferramenta | Uso | Regra |
|---|---|---|
| `figma` (skills `figma-*`), `canva` | Thumbnail, telas, styleframes | Conta e plano: pedir OK antes de criar conta ou usar plano pago |
| `design:accessibility-review` | Contraste e legibilidade de legenda | Usar em todo texto na tela |
| `webapp-testing` | Teste de página de preview do reelkit | Usar quando o reelkit exibir página |

## 6. Publicação e agendamento
`social-media-skills:instagram-reels-publishing`, `tiktok-video-publishing`, `scheduling-and-queue`, e qualquer integração do tipo WoopSocial: **não usar**. Publicar é ação em nome do dono e irreversível. Entregar arquivo e checklist; o dono posta.

## 7. O que ainda falta (lacunas reais)
- Remotion: motor instalado, mas sem cena de personagem, voz nem teste de variantes. Uso comercial depende do número de pessoas da empresa.
- Blender e Unreal: nenhum fluxo testado; manter fora até haver peça que peça 3D.
- Teste de contraste automático para legenda: não há ferramenta local; usar `design:accessibility-review` e conferir a legenda no contact sheet.
- Medição de retenção: depende de dados reais de post; nenhuma ferramenta substitui as 48 h de [09](09-medicao-e-aprendizado.md).
