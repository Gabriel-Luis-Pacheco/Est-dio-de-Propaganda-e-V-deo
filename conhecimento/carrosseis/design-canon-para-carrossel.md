# Canon de design para carrossel: o que vem do Design OS e como usar (2026-12-14)

Os 14 guias novos do Design OS (repositório Best Designer, canon de 2026-12-10) moram no skill `studio-grade-web-transformation`. Este arquivo diz o que cada um dá ao carrossel e onde ler. Não copia o texto: link para o original, para não divergir.

Caminhos abaixo são relativos a este arquivo: `../../../studio-grade-web-transformation/references/`.

**Ordem de leitura para carrossel (rápida):**
1. `design-knowledge-master-index.md`: mapa e roteiro por tarefa.
2. `ai-slop-evolution-watch.md`: filtro anti-slop, antes e depois do desenho.
3. `visual-design-composition-typography-color.md`: hierarquia, grade, tipografia, cor.
4. `brand-identity-and-art-direction-system.md`: identidade e direção de arte.
5. `learning-experience-and-game-ux.md`: se o carrossel ensina algo (quase sempre, no BataTalk).

## Guias e o que dão ao carrossel

| Guia | O que dá ao carrossel |
|---|---|
| [design-knowledge-master-index](../../../studio-grade-web-transformation/references/design-knowledge-master-index.md) | Roteiro por tarefa. Para carrossel de conteúdo: índice + anti-slop + visual + aprendizagem. |
| [design-laws-and-principles-atlas](../../../studio-grade-web-transformation/references/design-laws-and-principles-atlas.md) | Gestalt, Hick, Fitts, Miller, atenção e memória. Base para "um foco por slide" e "poucas opções". |
| [visual-design-composition-typography-color](../../../studio-grade-web-transformation/references/visual-design-composition-typography-color.md) | Composição, hierarquia, grade, espaçamento, tipografia, cor, imagem e ícone. Base do [20-design-e-tipografia](../../references/reels/20-design-e-tipografia.md). |
| [brand-identity-and-art-direction-system](../../../studio-grade-web-transformation/references/brand-identity-and-art-direction-system.md) | Posicionamento, plataforma de identidade, ativos distintivos, voz e direção de arte. Usar para checar se o carrossel parece BataTalk. |
| [interaction-ux-research-and-information-architecture](../../../studio-grade-web-transformation/references/interaction-ux-research-and-information-architecture.md) | Como a pessoa lê e navega. Útil para o slide 2 (é ali que a pessoa decide continuar). |
| [design-methodologies-and-operating-model](../../../studio-grade-web-transformation/references/design-methodologies-and-operating-model.md) | Processo: pesquisa, ideia, protótipo, teste. Para o fluxo de produção do carrossel. |
| [motion-animation-and-character-craft](../../../studio-grade-web-transformation/references/motion-animation-and-character-craft.md) | Motion e personagem. Para carrossel animado (não é o padrão) e para a expressão do elenco. |
| [conversion-copywriting-and-ethical-behavioral-design](../../../studio-grade-web-transformation/references/conversion-copywriting-and-ethical-behavioral-design.md) | Copy, CTA e ética de persuasão. Checar se o CTA do último slide é honesto e único. |
| [learning-experience-and-game-ux](../../../studio-grade-web-transformation/references/learning-experience-and-game-ux.md) | Aprendizagem: recuperação (pergunta antes da resposta), espaçamento, feedback imediato, redundância mínima. Principal para carrossel de idioma. |
| [design-systems-accessibility-performance-and-quality](../../../studio-grade-web-transformation/references/design-systems-accessibility-performance-and-quality.md) | Contraste, tamanho mínimo, texto alternativo, sistema de componentes. Checar antes de publicar. |
| [reference-and-asset-sourcing-atlas](../../../studio-grade-web-transformation/references/reference-and-asset-sourcing-atlas.md) | Onde achar referência, licença e proveniência de ativos. Ver a regra de não copiar. |
| [ai-design-quality-and-visual-evaluation](../../../studio-grade-web-transformation/references/ai-design-quality-and-visual-evaluation.md) | Avaliar visual sem confundir detector com juiz de gosto. Usar no teste de 5 segundos. |
| [ai-slop-evolution-watch](../../../studio-grade-web-transformation/references/ai-slop-evolution-watch.md) | Sinais de slop antigos e novos, com gravidade e anti-overcorreção. Usar antes e depois do desenho. |
| [complete-slop-catalog-routing](../../../studio-grade-web-transformation/references/complete-slop-catalog-routing.md) | Como consultar os 575 padrões em `vendor/slop-patterns/patterns.json`. Consultar por categoria, não carregar inteiro. |

## Dados de apoio (não ler inteiros)

- `../../../studio-grade-web-transformation/vendor/slop-patterns/patterns.json`: 575 padrões (290 visuais, 285 comportamentais), MIT. Consultar por categoria.
- `../../../studio-grade-web-transformation/vendor/slop-patterns/taxonomy.json`: categorias e IDs.
- `../../../studio-grade-web-transformation/vendor/anti-ai-slop-muris11/antislop.md`: lista P0–P6 complementar, MIT.

## Como aplicar no carrossel (passo a passo)

1. **Antes de desenhar:** `ai-slop-evolution-watch` + `learning-experience-and-game-ux` (se ensina) + `brand-identity-and-art-direction-system`.
2. **Estrutura:** escolha a estrutura em [22 §2](../../references/reels/22-carrosseis.md). Uma ideia, um foco por slide.
3. **Desenho:** `visual-design-composition-typography-color` para hierarquia; cor de destaque única; tipografia de duas famílias no máximo.
4. **Checar slop:** consultar `complete-slop-catalog-routing` pelas categorias de cor, tipografia, layout e cópia. Um sinal isolado não prova geração de IA; o que pesa é o conjunto sem motivo.
5. **Acessibilidade:** contraste 4,5:1, tamanho mínimo, texto alternativo no post.
6. **Teste de 5 segundos:** `ai-design-quality-and-visual-evaluation`. Se o slide não se entende em 5 segundos, refaça a hierarquia.

## O que não usar daqui

- Padrões de referência de concorrente copiados literalmente (texto, personagem, paleta). A regra do guia de reconstrução é transferir estrutura e hierarquia, não o visual.
- Ferramentas pagas e serviços externos citados nos guias. O BataTalk não contrata nada para desenhar.
