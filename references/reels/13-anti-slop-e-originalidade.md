# 13 — Anti-slop, originalidade e rótulo de IA

Slop é conteúdo genérico feito em volume. O Merriam-Webster escolheu "slop" como palavra de 2025 e define como conteúdo digital de baixa qualidade, geralmente produzido em massa com IA ([notícia da NBC sobre a escolha](https://www.nbcnews.com/news/amp/rcna247864)). Nosso risco não é a ferramenta usada. É o Reel parecer genérico, sem personagem, sem lugar e sem motivo para ser enviado.

## 1. O que a evidência diz (grau entre colchetes)

| Achado | Grau | Fonte | Limite |
|---|---|---|---|
| Kapwing (9/06/2026): 59% dos 500 primeiros TikToks de uma conta nova eram slop; 57,4% dos 2.000 vídeos da categoria Kids | [M] | [relatório Kapwing](https://www.kapwing.com/resources/the-tiktok-ai-slop-report/) | Uma conta, uma execução; amostra de tags, não aleatória; classificação manual sem checagem de concordância; a Kapwing vende edição de vídeo |
| Mesmo relatório: 21% dos primeiros YouTube Shorts eram "AI brainrot" (relatório anterior da Kapwing) | [M] | idem | Dados de outra data |
| Central de Ajuda do Instagram, Recomendações (lida em 13/12/2026): não recomenda conteúdo não original pouco editado, legendas longas sem relação, redes de comentário e IA fotorrealista/áudio realista sem rótulo | [O] | [Central de Ajuda](https://help.instagram.com/313829416281232) | Vale para recomendações, não remove o post |
| Instagram (30/04/2026): as proteções de originalidade dos Reels, de 2024, passam a valer para fotos e carrosséis; contas que reenviam trabalho alheio deixam de ser recomendadas; marca d'água, corte pequeno e repost básico dificilmente contam como original; edição material com contexto ou ponto de vista próprio pode contar | [O] | [Creators blog do Instagram](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram), via [PetaPixel](https://petapixel.com/2026-04-30/new-instagram-policies-target-reposted-content/) | A afirmação de "75% das recomendações nos EUA vêm de posts originais" é do próprio Instagram, sem dado público; o efeito de alcance é relato de terceiros |
| Rótulo de IA no anúncio: exibir rótulo não reduziu desempenho em estudo da MediaScience com Ehrenberg-Bass (900 respondentes) | [M] | [TV Technology](https://www.tvtechnology.com/insights/analysis/study-ai-labeling-does-not-hurt-video-ad-performance) | Financiado pelo setor; um autor vende plataforma de vídeo IA |
| Rótulo de autoria de IA não mudou persuasão de argumentos de política (1.500 americanos, Gallegos et al., arXiv 2504.09865) | [P] | [Stanford HAI](https://hai.stanford.edu/policy/labeling-ai-generated-content-may-not-change-its-persuasiveness) | Preprint; o rótulo mudou a percepção do autor, sem efeito significativo em precisão percebida nem em compartilhamento; texto, não vídeo |
| Revisão de rótulos de IA em vídeo curto: efeito depende da credibilidade do rótulo e do letramento em IA do espectador | [P] | [The Decision Lab](https://thedecisionlab.com/the-science/this-video-was-made-by-ai) (resumo de estudos recentes) | Não consegui abrir os artigos completos |
| Merriam-Webster: slop = conteúdo de baixa qualidade, em massa, com IA | [O] | [Merriam-Webster](https://www.merriam-webster.com/words-of-the-year/see-all) | Definição de dicionário, não métrica |

**Conclusão honesta:** não há estudo revisado que meça quanto o "slop" reduz retenção ou envio em Reels. O que existe é (a) prevalência alta em uma amostra fraca, (b) mudança de regra do Instagram sobre originalidade, e (c) rótulo de IA que não prejudica desempenho nos estudos disponíveis. A decisão de qualidade continua sendo a do guia [02](02-ideias-e-pontuacao.md), com teste em [09](09-medicao-e-aprendizado.md).

## 2. Sinais de slop (checar antes de renderizar)

Cada item abaixo é um critério de revisão. Os que o `reel-lint.py` mede estão marcados com **(lint)**.

1. **Voz sem personagem:** narração genérica, sem persona nem história. Checar se a fala só poderia estar em qualquer Reel.
2. **Frase de caixa de texto:** "você não vai acreditar", "isso muda tudo", "o segredo" (**lint: W_SLOP_CLICHE**). Trocar por frase de uma pessoa específica.
3. **Visual sem lugar:** cenário que não diz nada sobre a cidade, o grupo, o costume. Stock ou render sem ideia.
4. **Ritmo sem decisão:** uma cena repetida, corte aleatório, efeito de transição igual em todo beat ([06](06-roteiro-e-timing.md)).
5. **Gancho vazio:** promessa que o vídeo não cumpre ([05](05-gancho-segundo-gancho-loop.md)).
6. **Artefato de geração:** mãos, rostos e textos com defeito. Não publicar; regenerar ou cortar.
7. **Origem não declarada:** trecho reaproveitado sem crédito ou marca d'água de outro app (**lint: W_ORIGEM_AUSENTE, E_REPOST**). Repost não é recomendado.
8. **Hashtag em massa:** mais de 3 ([08](08-legenda-e-postagem.md)) (**lint: E_HASHTAGS_EXCESSO**).
9. **Legenda que repete o gancho:** contar a piada de novo ([08](08-legenda-e-postagem.md)) (**lint: W_LEGENDA_CONTA_PIADA**).

## 2b. Slop de texto em português (lint: W_SLOP_CLICHE, W_TRAVESSAO, W_EMOJI_EXCESSO)
Vem em parte do guia "Signs of AI writing" da Wikipédia (sinal fraco isolado; o conjunto denuncia):
- abertura de anúncio: "Descubra", "Desvende", "Você já parou pra pensar", "No mundo de hoje", "Imagine só";
- "não é só X, é Y" / "mais do que X, é Y";
- palavra de folheto: "jornada", "potencial", "transforme", "eleve", "destrave", "mergulhe", "experiência única", "revolucionário", "incrível";
- trios automáticos ("rápido, fácil e divertido");
- frase final que resume o que já foi dito;
- travessão longo em legenda, emoji em toda linha, tudo em negrito.
Correção: diga o fato específico, como uma pessoa falaria.

## 2c. Slop de vídeo e design (revisão humana)
Mão ou dente deformado; texto ilegível dentro da imagem; fundo que muda entre cortes; luz de plástico; movimento liso demais sem peso; boca fora do som; narração que descreve o que se vê; transição igual em todo corte; personagem "quase" o nosso; gradiente/glow/3D sem função ([20 §8](20-design-e-tipografia.md)); história que serve para qualquer marca.

Atenção ao falso positivo: há relato (08/2026) de vídeo animado à mão classificado como slop pelo YouTube. Traço próprio, erro humano intencional, cenário específico e voz com personalidade protegem.

## 3. Como ficar fora do slop (o que a marca tem de sobra)

- **Personagem persistente:** o elenco canônico ([01](01-marca-e-proposta.md)) com voz própria. Não trocar de persona entre Reels.
- **Especificidade local:** Natal na casa da tia, o grupo da família, a cidade do personagem. Detalhe de vida real vence adjetivo.
- **Produto real:** tela real do app, não mockup inventado ([11](11-motores-de-producao.md)).
- **Origem declarada:** `meta.origem` como `original` ou `adaptacao_declarada`, com a edição própria descrita.
- **Rótulo de IA honesto:** `meta.ai_label` true quando houver voz sintética ou cena gerada. Não é truque de alcance: a evidência disponível diz só que o rótulo não derruba desempenho.
- **Edição com intenção:** cada corte tem função (reação, virada, payoff). Corte sem função é o primeiro sinal de slop.

## 4. Teste de 10 segundos (revisor)

Antes do render final, quem não escreveu o roteiro assiste ao rascunho e responde:
1. Quem está falando, e por que ele?
2. Em que lugar isso acontece?
3. Por que eu mandaria para alguém?

Se a resposta for "qualquer pessoa", "em qualquer lugar" ou "não sei", o Reel é slop para este público. Voltar ao [02](02-ideias-e-pontuacao.md).

## 5. Rótulo de IA e comunicação com o público

- Rotular quando houver IA na imagem ou na voz. Não tentar esconder: a evidência de desempenho é neutra, e a confiança depende de honestidade.
- Não escrever legenda que finja ser filmagem real quando não for.
- Não usar rótulo como isca. O rótulo é fato, não gancho.

## 6. O que este guia não resolve

- Não há medição de quanto o slop derruba retenção nesta conta.
- O lint só pega clichês de uma lista curta. Não mede graça, originalidade de ideia nem qualidade de voz.
- Os números de Kapwing e de Instagram vêm de fonte de parte interessada ou de resumo. Não usar como meta.
- A decisão final de "isso é slop?" é de uma pessoa, com o teste da seção 4.
