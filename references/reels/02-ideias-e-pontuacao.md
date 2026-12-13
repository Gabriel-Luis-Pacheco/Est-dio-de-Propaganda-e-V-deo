# 02 — Ideias: gerar, eliminar e pontuar

Uma ideia ruim com execução perfeita continua ruim. O trabalho desta etapa é descobrir isso antes de gastar voz, animação ou tempo de render.

## 1. Gerar 8 a 12 ideias por lentes (não por inspiração)

| Lente | Pergunta que a gera | Exemplo que já funcionou na conta |
|---|---|---|
| Identificação | Que conversa alguém teve esta semana que ninguém registrou? | "Minha mãe tentando falar nome de marca" |
| Regra absurda | Que regra estranha vale na cidade do Tato, e como ela se quebra? | "Nessa cidade, toda vez que alguém erra o inglês… toca um sino." |
| Hipótese | "E se você…" aconteceu todo dia, por 1000 dias? | "E se você falasse inglês todo dia?" (o melhor da conta) |
| Contraste de confiança | Quem sabe pouco se diz fluente? Quem sabe muito pede desculpa? | Brasileira fluente pedindo desculpa × gringo "fluente" com 3 palavras |
| Pedido de envio | Para qual pessoa específica esse vídeo é um recado? | Vídeo-recado "grupo da família", "amigo que prometeu" |
| Relógio | Que horário ou dia torna a situação absurda? | "Segunda-feira. 2h47 da manhã. Eu acordo às 6." |
| Objeto da vida real | Que placa, cardápio, legenda ou etiqueta o inglês estraga? | "Netiflix" e "Xêin" |
| Ritual | Qual evento social cria uma situação de inglês forçado? | Ceia de Natal; reunião de trabalho em call |

Para cada lente, escreva uma frase no formato da proposta de [01](01-marca-e-proposta.md). Depois **mate** as que caem em algum gate fatal (abaixo) antes de pontuar.

**Teste do remetente (obrigatório).** Escreva a frase que a pessoa digita antes de encaminhar: *"Manda pro ___ que ___."* Se a frase não fecha com um destinatário concreto, a ideia não tem envio. A conta mostra que o gargalo é o envio.

Além das lentes, atravesse os **públicos** ([16](16-publico-dores-e-angulos.md)) e os **gatilhos do calendário** ([14 §4](14-psicologia-do-consumidor.md)): lente × público × momento gera ideias que não se repetem. Pesquisar e copiar ideias: teardown em [03](03-copia-de-referencias.md) (mecanismo, nunca o texto, o desenho ou o áudio de outro).

Cada ideia escreve também `pain_or_desire` (a dor real) e `emotion` (uma).

## 2. Gates fatais (qualquer "não" reprova a ideia)

| Chave no `reel.json` | Pergunta | Reprovou na nossa história |
|---|---|---|
| `quem_manda_pra_quem` | Existe remetente e destinatário concretos? | Vídeos de aula e produto: ~0% de envio |
| `entende_sem_som` | O gancho se entende em silêncio nos 2 primeiros segundos? | Abertura só com logo ou vinheta |
| `uma_etapa_por_piada` | Cada piada tem causa visível e uma etapa lógica? | Croissant pago como dinheiro sem motivo (z19 v1); stand-up v1 com 3 inferências por piada |
| `formato_unico` | A ideia usa um só formato da [conhecimento/01](../../conhecimento/01-formatos.md)? | z17/z18: chips "DIA" dentro de "Nessa cidade" |
| `sem_pitch` | Não é aula, pitch, demo ou desconto com cara de anúncio? | Aula e desconto flopam |
| `seguro_para_marca` | Sem álcool, sem humilhação, sem estereótipo, sem claim não verificado? | Regra da casa: sem álcool; Tato nunca humilha |

## 3. Pontuação (100 pontos, para triagem)

| Critério (chave) | Máx. | O que é 10/10 |
|---|---|---|
| `identificacao` | 15 | A pessoa diz "isso é a minha família" em 2 s |
| `gancho_frame0` | 15 | Rosto/ação + voz ou texto no quadro 0; valor visual imediato |
| `escalada_virada` | 10 | Três beats que sobem; uma virada com função |
| `violacao_benigna` | 10 | Algo errado (erro de inglês, regra absurda) que é seguro e suave ao mesmo tempo |
| `segundo_gancho` | 10 | Entre 3 s e 8 s, um novo dado, personagem ou pergunta reabre o loop |
| `loop` | 10 | O último quadro/fala prepara o primeiro, sem repetição visível |
| `motivo_envio` | 10 | Pelo menos 2 alavancas de [04](04-psicologia-humor.md) (moeda social, gatilho, emoção, utilidade, história) |
| `produzivel` | 5 | Cabe no motor atual, sem personagem novo nem gasto fora do plano |
| `duracao` | 5 | Duração decorre da história e cai em 11–34 s (ou está justificada) |
| `testavel` | 10 | Uma hipótese escrita: "se X, então envio/retenção em 3 s sobe" |

**Faixas:**

| Total | Faixa | O que fazer |
|---|---|---|
| 85–100 | Ótima | Produzir. Ainda testar a hipótese. |
| 70–84 | Boa | Reescrever o critério mais fraco antes de gerar voz. |
| 55–69 | Fraca | Reconceber a ideia; não é ajuste de acabamento. |
| < 55 | Ruim | Descartar. Registrar o motivo em [conhecimento/09](../../conhecimento/09-feedback-do-fundador.md). |

Pontuação é **triagem**, não previsão. Os números são estimativas de quem pontua; a validação é o resultado em 48 h ([09](09-medicao-e-aprendizado.md)).

### Como se distingue ruim, boa e ótima

- **Ruim**: sem remetente, sem gancho sem som, ou piada que só funciona com explicação. Exemplo: stand-up v1 ("piadas péssimas, risada robotizada") tinha um placar alto na rubrica e foi rejeitado pelo fundador. **Placar não substitui gosto**; se o fundador rejeita um vídeo com nota boa, a nota é que está errada.
- **Fraca**: identificação real, mas o gancho depende de texto explicativo ou a história não tem virada.
- **Boa**: piada clara, identificação e envio, mas falta segundo gancho ou loop. Exemplo: "E se você falasse inglês todo dia?" (5.681 views, 4 envios, 14 salvos): forte em hipótese e escalada, fraco em loop e envio. Estimativa de pontuação: ~73, boa.
- **Ótima**: tudo acima e repetível como série, com a hipótese de envio explícita. Exemplo: recado "grupo da família" (estrutura em [evals/reels](../../evals/reels/good-recado-grupo-familia.json)): 83 na estimativa, mas ainda não testado. Ótima só depois de a escalada ganhar um terceiro beat.

## 3b. Júri e ranking

Coloque as ideias em `ideias.json` ([templates/ideias.json](../../templates/ideias.json)) e rode `python scripts/idea-rank.py ideias.json`: aplica gates fatais, usa a **mediana** dos jurados e avisa quando há menos de 8 ideias, menos de 5 lentes ou discordância. Procedimento do júri cego e âncoras de ruim/boa/ótima em [21](21-avaliacao-de-qualidade.md).

## 4. Decisão

1. Gerar 8–12 ideias pelas lentes.
2. Matar as que falham em gate fatal.
3. Pontuar as restantes. Manter as três melhores.
4. Escolher **uma** por critério em ordem: maior `motivo_envio`, depois `gancho_frame0`, depois `testavel`.
5. Registrar a escolha e o motivo em uma linha. O fundador pediu para decidir e registrar, não perguntar, exceto para gasto ou algo irreversível ([feedback-decide-dont-ask](../../conhecimento/memorias/feedback-decide-dont-ask.md)).
6. Só passa para roteiro quem está em **70 ou mais** e sem fatal.
