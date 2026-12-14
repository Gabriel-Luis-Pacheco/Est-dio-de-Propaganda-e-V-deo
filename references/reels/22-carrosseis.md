# 22 — Carrosséis do BataTalk: estrutura, design, referências e checagem

Guia completo de carrossel. Complementa [18](18-posts-carrosseis-stories.md) (formato, regras-base e `post.json`) e [20](20-design-e-tipografia.md) (hierarquia e tipografia). Pesquisa de origem: [conhecimento/pesquisas/2026-12-14-carrosseis-escolas-idiomas.md](../../conhecimento/pesquisas/2026-12-14-carrosseis-escolas-idiomas.md).

## 1. Quando usar carrossel

- **Carrossel ganha salvamento.** Os dados de escolas e do TikTok PT-BR mostram salvos altos em listas, regras e referências. Os salvos são o sinal que o carrossel mais ganha.
- **Não use** para piada de uma linha (imagem única, [18 §3](18-posts-carrosseis-stories.md)), para história com tensão de vídeo (Reel) nem para argumento longo (thread).
- Um carrossel = **uma ideia**. Duas ideias = dois carrosséis.

## 2. Estrutura

**Capa (gancho + promessa) → slides do miolo (um passo por slide) → virada ou payoff → fechamento com CTA.**

- **Capa:** a promessa em até 10 palavras, manchete ≥ 72 px, rosto com expressão, legível em miniatura. Ela é a peça que decide se alguém desliza. Teste: a capa para o feed sozinha ainda para o dedo?
- **Miolo:** cada slide é uma ideia de manchete. Se precisa de parágrafo, são dois slides.
- **Contagem:** pela ideia, não por meta. Um carrossel de 6 com tudo útil vence um de 10 com enchimento. Nunca prometa um número na capa que você não entrega ("5 erros" = 5 erros).
- **Impulso de deslize:** progresso visual (1/6), uma pista que puxa o próximo slide, e uma continuidade (objeto que atravessa a borda).
- **Fechamento:** um CTA só. Padrão: "salva pra viagem" ou "manda pra quem tá indo pro exterior". Sem três pedidos.

Cinco estruturas que funcionam, com nomes de [carousel-frameworks](https://github.com/coreyhaines31/marketingskills) (vendor estudado):

| Estrutura | Quando | Cada slide |
|---|---|---|
| **A. Value-Stack** (lista de N) | lista de frases, regras, conectores | um item; contagem exata na capa |
| **B. Problem-Proof** (fiz X, aqui está o sistema) | resultado real com método | problema → mecanismo → detalhe → prova |
| **C. Hack List** (técnicas nomeadas) | várias técnicas de um tema | uma técnica nomeada por slide |
| **D. Rant Callout** (opinião com ressalva justa) | opinião forte sobre um hábito | escalada + virada justa ("eu uso, meu problema é...") |
| **E. Demo Walkthrough** | mostrar um passo a passo do app | visão geral primeiro, depois um passo por slide |

Estruturas do repositório, já em uso: pergunta × resposta, sobrevivência em 5 falas, teste A/B com gabarito, expectativa × realidade e manual do legendado ([18 §2](18-posts-carrosseis-stories.md)).

**Padrões para o BataTalk, a partir das referências (§5):**
- **Lista bilíngue em coluna** (PT e EN em cartões): o campeão de utilidade. Versão com os moradores, uma frase por cartão.
- **Série "Regra N" com bandeiras** (cognatos, terminações -tion/-ção, -able/-ável): série numerada, o público completa a regra nos comentários.
- **Erro × correção** (make/do, "passei do limite"): mapeia o "erro → reação" do repositório.
- **Falsos cognatos** ("actual" ≠ "atual"): ideal para capa com provocação.
- **Quiz de vocabulário** com 4 alternativas e pedido de comentário: responder é fácil e visível.
- **Mapa de palavras de uma raiz** ("port": transport, export, import, portable, report).
- **Dupla de personagens**: um morador protagoniza e o Tato fecha com a frase para praticar. Segue o modelo da Wizard, sem copiar a marca.

## 3. Texto no slide

- **Uma manchete por slide**, em frases curtas, quebra por sentido (nunca um artigo sozinho no fim da linha).
- **Até 3 níveis de texto:** manchete, apoio, detalhe. Nunca parede.
- **Redundância:** não repita no slide a frase que a legenda diz, a menos que a repetição ajude a memorizar. O mesmo vale para a voz de um personagem sobre o texto escrito.
- **Prática de recuperação:** em carrossel de idioma, a pergunta fica num slide e a resposta no seguinte. Dá a chance de o leitor tentar antes.
- **Exemplo em inglês**: se o slide mostra a frase em inglês, a tradução vai em cor de destaque, em outro cartão ou logo abaixo. Não em uma linha só.
- **Legibilidade:** manchete 88–128 px no canvas de 1080; apoio ≥ 48 px; mínimo absoluto 40 px ([20 §3](20-design-e-tipografia.md)). Contraste 4,5:1.

## 4. Design

**Tamanho:** 1080×1350 (4:5). Todas as telas no mesmo tamanho. Margem de 60 px porque o perfil recorta em 3:4 ([18 §2](18-posts-carrosseis-stories.md)).

**Sistema, não peça solta.** Um template com as mesmas regras em todas as telas (mesmo tipo, mesma posição de manchete, mesma cor de destaque). Variação entre telas parece bagunça.

**Paleta e marca (da marca, não de concorrente):**
- Verde-escuro #14241C e verde-mata; amarelo batata #F8C637; creme #FFFDF7.
- **Uma cor de destaque por tela**: a palavra que é a piada ou a resposta.
- Confirmar tokens atuais no site antes de peça nova ([20 §4](20-design-e-tipografia.md)).

**Personagens:** elenco e Tato canônicos, do app. **Ilustração vetorial**, sem pintura, sem foto de banco, sem mockup inventado. Tato é a única figura volumétrica ([memória de estilo](../../conhecimento/memorias/art-style-vector-only.md)). Cada personagem é reconhecível sem legenda.

**Gerador de imagem:** não usar serviço pago (regra do fundador). Se precisar de imagem, o caminho é desenho local em HTML/SVG. O `carousel-writer` externo sugere Nano Banana e Ideogram: **não seguir essa parte**.

**Anti-slop (checar antes de entregar, [13](13-anti-slop-e-originalidade.md)):** cards iguais centralizados, gradiente sem motivo, emoji como ícone, vidro fosco, texto pequeno cinza, sombra diferente em cada elemento, personagem flutuando sem sombra. Se o carrossel parece template de IA, refaça a hierarquia antes do acabamento.

**Teste de 5 segundos:** mostre a capa e o slide 2 por 5 segundos. Quem viu consegue dizer o que era, quem falou e o que fazer no fim? Se errar uma, refaça.

## 5. Referências (de onde vem cada padrão)

Detalhes e links em [pesquisa 2026-12-14](../../conhecimento/pesquisas/2026-12-14-carrosseis-escolas-idiomas.md).

- **Fluency Academy**: escola brasileira, 400 mil alunos declarados, 8 idiomas. Redesenho tipográfico de 2021. Não achei carrosséis dela; o perfil @fluencytvingles não foi aberto. ⚠ Reclamações no Reclame Aqui sobre propaganda enganosa e comentários apagados: não repetir esse padrão.
- **Franquias (mLabs, 2025):** Wizard, CNA, Fisk, CCAA e KNN postam em média quase um post por dia útil. Carrossel é 28% do mix e tem média de curtidas maior que a imagem estática. Os melhores posts são Reels.
- **Wizard:** carrossel "Colecionáveis" com personagem como protagonista (modelo de personagem).
- **Maxolot:** cinco ideias de carrossel para escolas (erros comuns, how-to, quiz, falsos cognatos, raiz de palavras).
- **TikTok PT-BR (repositório, 28/10/2026):** lista bilíngue (301K curtidas, 69K salvos), regra com bandeiras (211K, 86K salvos), lista de apps (158K, 73K salvos).
- **Learning UX (aprendizagem):** recuperação, espaçamento, feedback imediato e redundância mínima. Vem do guia de design [learning-experience-and-game-ux](../../../studio-grade-web-transformation/references/learning-experience-and-game-ux.md).

**O que não copiar:** texto, personagem, paleta ou tipografia de escola concorrente. Estrutura e hierarquia sim.

## 6. Produção e checagem

1. **Brief:** ideia, salvo ou envio, público (quem manda pra quem), uma emoção.
2. **Capa e ordem** no papel, com o spine: promessa → slides → payoff → CTA. Se não cabe numa frase, não está pronto.
3. **Post JSON:** [templates/post.json](../../templates/post.json). Telas em `slides`, legenda em `captions`, texto alternativo em `alt_text`, `meta.ai_image` marcado se houver imagem gerada.
4. **Lint:** `python scripts/post-lint.py post.json` → zero ERROR. Cada WARN precisa de justificativa escrita.
5. **Teste de 5 segundos** e capa em 25% do tamanho.
6. **Legenda:** primeira linha que puxa para o slide 1, sem contar a piada; link só se perguntado ([08](08-legenda-e-postagem.md)).
7. **Regras do repositório:** sem claim não verificado, sem "grátis" ou "o melhor" sem prova, sem álcool, 18+, concorrente só pelas regras de [19](19-marca-comparacao-e-lei.md). Voz ou imagem de IA leva rótulo.
8. **Medir:** salvos, envios e alcance por carrossel, comparados com os Reels ([09](09-medicao-e-aprendizado.md)). Salvos e envios são as métricas principais, não curtidas.
