# 11 — Motores de produção: qual ferramenta faz o Reel

O motor não define qualidade. Qualquer motor passa pelo mesmo contrato: lint do `reel.json` (zero ERROR), QA do MP4 (`reel-qa.py`), contact sheet 2 fps e revisão de quem não fez o vídeo. Escolha o motor pelo formato, use um principal por peça e não instale tudo.

## Contrato de saída (qualquer motor)
- 1080×1920, 30 fps, yuv420p, áudio presente, duração dentro do beat sheet.
- Loudness −16 LUFS (±1), pico real ≤ −2 dBTP ([07](07-animacao-sem-erros.md)).
- Sem quadro preto, congelamento fora de reação, nem silêncio morto ([06](06-roteiro-e-timing.md)).
- Renderizar um rascunho curto antes do final e conferir o código de saída, não só o log.

## Motores no repositório e o que a evidência diz

| Motor | Onde está | Status real | Usar para |
|---|---|---|---|
| **reelkit** (HTML → Playwright/Edge → quadros → FFmpeg) | `conhecimento/reelkit/` | Motor que produziu os ~40 Reels do @batatalk (out–dez/2026). Não é pacote independente: `render.mjs`, `film.js` e o rig do elenco dependem do projeto `batatalk-launch-video/v8-publica`, que fica na pasta local `batatalk-launch-video/` (fora deste repositório de skill). | Recados e esquetes com o elenco canônico, legendas karaokê, loop de prédio. Ver [08 do conhecimento](../../conhecimento/08-pipeline-reelkit.md). |
| **HyperFrames** (composição HTML determinística) | Citado em `references/motion-stack.md`; skill instalada por plugin, não neste repo | Usado no lançamento de 2026-09-29. Nesta máquina (7,7 GB RAM) o renderer oficial caiu para 1 worker, sem motion blur; o projeto usou render próprio. | Motion de UI e tipografia cinética, captura de tela real. |
| **Remotion** 4.0.549 (React, frame a frame) | **Instalado** em `tools/remotion/`; render do fixture testado (1080×1920, 30 fps). Sem pacote oficial de skills no npm; decisão em [tools/remotion/README.md](../../tools/remotion/README.md#decisões). | Ver licença abaixo. Guia de uso: [tools/remotion/README.md](../../tools/remotion/README.md). | Variantes em escala (mesmo Reel com nome, cidade e idioma trocados), dados programáticos. |
| **Blender + bpy** | `motion-stack.md` | Documentado, não usado em Reel orgânico. | Só para 3D hero justificado por conceito. Um Reel de humor com personagem vetorial não precisa disso. |
| **Motion Canvas** | `motion-stack.md` | Documentado. | Explicador ou diagrama (ex.: "como funciona o FSRS"). |
| **Rive** | `motion-stack.md` | Documentado. | Personagem com estados interativos (app); para vídeo, exportar ou capturar de forma determinística. |
| **FFmpeg** | Em todo o pipeline | Infraestrutura. | Montagem, normalização, QA. **Não** motor criativo: zoompan e fade não substituem direção de animação ([motion-stack §5](../motion-stack.md)). |
| **CapCut / DaVinci** | `motion-stack.md` | Acabamento manual. | Edição de UGC e entrevista; não é fonte de verdade do Reel gerado. |

## Licença do Remotion (verificado em 13/12/2026)
Fonte: [página de preços](https://www.remotion.dev/docs/license/pricing) e [FAQ](https://www.remotion.dev/docs/license/faq). Resumo de uma busca, não contrato:
- **Grátis** para indivíduos e empresas com até **3 pessoas**, inclusive uso comercial.
- Acima disso: **Company License**. "Remotion for Creators" é US$25 por assento/mês. "Remotion for Automators" é US$0,01 por render com mínimo de US$100/mês. A licença Enterprise tem mínimo de US$500/mês.
- A licença diz que muda um pouco no Remotion 5.0.
- **Decisão:** o motor está instalado em `tools/remotion/` (instalar não é uso comercial). Antes de publicar qualquer render do Remotion, confirmar quantas pessoas há na empresa. Se passar de 3, o plano pago precisa de OK explícito do dono, conforme a regra de não gastar sem autorização.

## Evidência sobre Remotion e HyperFrames (13/12/2026)
- HyperFrames: HTML com GSAP, licença Apache 2.0, render em uma máquina segundo a própria documentação ([comparação do fabricante](https://hyperframes.heygen.com/guides/hyperframes-vs-remotion)).
- Remotion: forte em templates de dados e lotes; licença por pessoas ([comparação de concorrente](https://www.blotato.com/blog/remotion-vs-hyperframes)).
- **Nenhum benchmark de Reels** comparando os dois foi encontrado. Escolher pelo tipo de peça e testar, não pela comparação de vendor.

## Decisão por tipo de Reel

| Tipo | Motor principal | Complemento | Notas |
|---|---|---|---|
| Recado, humor com elenco canônico | reelkit | FFmpeg QA | Único motor com rig e voz do elenco validados. |
| Legenda karaokê / texto na tela | reelkit | safezone-check | Respeitar zonas de [06](06-roteiro-e-timing.md). |
| Série com muitas variantes (cidade, nome, idioma) | reelkit (um corte por variante) | Remotion se a licença couber | Variante só depois do original provar retenção. |
| Explicador de produto / tela do app | HyperFrames ou captura real + reelkit | Motion Canvas | Telas reais do produto, nunca mockup inventado. |
| Personagem com atuação fina | reelkit | Rive (se houver rig) | Não reimplementar personagem com slides. |
| 3D | Blender | FFmpeg | Só se o conceito pedir; não justificado para Reel orgânico. |
| UGC / entrevista | captura do dono | CapCut ou FFmpeg | Autorização de quem aparece. |

## Pré-voo antes de renderizar
1. RAM e disco livres: medir antes. Se houver menos de ~4 GB livres, renderizar em pedaços de 2–3 s e um navegador por vez.
2. Versão estável do motor e dependências; nenhuma instalação de software comercial sem autorização.
3. Fontes do filme não mudam durante o render (o reelkit aborta por hash). Em sessões paralelas, use o `V8P_HASH_IGNORE` descrito no [guia 08](../../conhecimento/08-pipeline-reelkit.md).
4. Render de rascunho, depois final. Conferir `exit 0` e o arquivo de saída, não a mensagem de sucesso.
5. Determinismo: pular de frame fora de ordem deve dar o mesmo quadro (`tools/verify-determinism.mjs`).
6. Rodar `reel-lint.py` no `reel.json` e `reel-qa.py` no MP4 antes do contact sheet.

## O que este guia não resolve
- Não há benchmark de motores. Nenhuma escolha aqui garante o Reel "mais viral": a evidência é de retenção e envio ([09](09-medicao-e-aprendizado.md)), não de tecnologia.
- O reelkit não roda sozinho a partir deste repositório. Para produzir de fato, é preciso o projeto `v8-publica` do site.
- Remotion e HyperFrames: a documentação consultada é oficial, mas a versão atual e o comportamento de render não foram testados aqui.
- Pacote de skills do Remotion: não há pacote oficial no npm; o único existente é de terceiro (0.1.0), não instalado. Decisão registrada.
