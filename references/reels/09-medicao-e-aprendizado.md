# 09 — Medição, diagnóstico e aprendizado

Um Reel não ensina nada sem leitura. Esta etapa define o que medir, quando, o que decidir com cada número e como registrar. **Nunca invente métrica**: se o número não está visível, a ficha diz "não visível".

## 1. Métricas, em ordem de sinal

| # | Métrica | Por que importa | Onde ler | Peso no ranking (Mosseri, jan/2025) |
|---|---|---|---|---|
| 1 | Envios por alcance (compartilhamentos) | É o motor da nossa conta: 98,7% das views vêm de não seguidores | Insights (a web mostra compartilhamentos totais; a leitura por post fica no app) | Top 3, mais peso para não seguidores |
| 2 | Tempo médio assistido e conclusão | Mede se a história segura até o payoff | App (Insights do Reel); TikTok analytics | Top 3 (watch time) |
| 3 | Retenção em 3 s / taxa de pulo | Diagnostica o gancho | App do celular; TikTok analytics. Fornecedores falam em "skip rate" substituindo "view rate" | Não listada (diagnóstico) |
| 4 | Curtidas por alcance | Sinal para seguidores | Insights | Top 3 (mais peso em conteúdo conectado) |
| 5 | Salvamentos | Utilidade (o "número grande" teve 37 salvos) | Insights | Não listada pelo fundador do Instagram |
| 6 | Comentários | Conversa; alimenta o comentário fixado | Post | Não listados no resumo de Mosseri |
| 7 | Rewatches | Sinal de loop | TikTok analytics | Não confirmado |

Não existe, nos dados disponíveis, uma taxa de envio "padrão". Usamos os exemplos da conta e de contas parecidas como referência, com a ressalva de que as outras contas já têm público.

**Linha de base que temos**: do manual de roteiro do Dia 1 — 35,8% de pulo, 68% de retenção em 3 s e 52% em 5 s. Use como referência, não como meta universal.

## 2. Janela de leitura

- **48 h** após a publicação, nas mesmas condições (mesma janela 19h–21h, mesmo formato de post). Um dia de atraso muda o alcance.
- Prints do app do celular para retenção e tempo médio; a versão web não mostra esses dados.
- Registre 7 números: alcance, envios, compartilhamentos, salvamentos, comentários, tempo médio, conclusão. Mais 3 s de retenção, se houver.

## 3. Leitura mínima

- Alcance abaixo de **1.000**: a taxa de envio não é confiável. Ex.: 0,5% de 300 alcance é 1,5 envio. Registre como "sem leitura" e não tire conclusão.
- Alcance a partir de 1.000: calcule a taxa de envio e de salvamento. Compare com a faixa histórica da conta (0–0,18% de envio por view nos quatro Reels medidos em novembro e dezembro), não com a referência de outra conta.
- Um vídeo não prova nada. Três vídeos com o mesmo sentido, em dias diferentes, valem como sinal.

## 4. Decidir com o que foi medido

| Leitura | Diagnóstico | Ação (etapa da pipeline) |
|---|---|---|
| 3 s baixo (pulo alto) | Gancho não entendido sem som ou sem valor no quadro 0 | Reescrever o gancho ([05](05-gancho-segundo-gancho-loop.md)); manter o resto |
| 3 s bom, conclusão baixa | Meio cai: escalada fraca ou segundo gancho ausente | Revisar o beat de 4–10 s ([06](06-roteiro-e-timing.md)) |
| Conclusão boa, envio baixo | A história funciona, mas ninguém tem motivo para mandar | Reescrever o pedido de envio e a alavanca social ([04](04-psicologia-humor.md), [08](08-legenda-e-postagem.md)) |
| Envio bom, salvamento baixo | Pouca utilidade (normal para humor) | Não é problema. Só corrigir se for utilidade prometida |
| Rewatch alto, envio baixo | Loop funciona, mas não há destinatário | Trocar o destinatário na legenda |
| Tudo baixo, em 3 posts de ideias diferentes | A hipótese central está errada | Trocar "quem manda pra quem" antes de mexer no acabamento (regra da casa) |

Regra de casa: se nenhum post passar de **0,5%** de envio por alcance em três tentativas de ideias diferentes, troque o "quem manda pra quem", não o acabamento.

## 5. Teste

- **Uma variável por par de posts.** Mesma ideia, dois ganchos (texto ou primeiro quadro) é um teste limpo. Duas ideias diferentes não são comparáveis.
- **Três posts por hipótese** antes de concluir. Com alcance pequeno, a direção se repete ou não.
- **Não compare dias diferentes com horários diferentes** (fora da janela 19h–21h).
- **Escreva a hipótese antes de publicar**: "se o gancho tiver texto X no quadro 0, a retenção em 3 s sobe em relação ao post Y."

## 6. Diagnóstico de post que não funcionou

Antes de mexer, classifique o motivo. Cada causa tem uma etapa de conserto.

| Causa | Sinal | Volte para |
|---|---|---|
| Ideia | Pontuação < 70 ou gate fatal que passou | [02](02-ideias-e-pontuacao.md) |
| Quadro 0 | Pulo alto nos primeiros 3 s | [05](05-gancho-segundo-gancho-loop.md) |
| Meio | Queda entre 5 e 15 s | [06](06-roteiro-e-timing.md) |
| Payoff | Conclusão baixa mesmo com bom 3 s | [06](06-roteiro-e-timing.md) |
| Loop | Rewatch baixo | [05](05-gancho-segundo-gancho-loop.md), seam em [07](07-animacao-sem-erros.md) |
| Legenda | Envio/comentário baixo com conclusão boa | [08](08-legenda-e-postagem.md) |
| Acabamento | Defeito objetivo (preto, boca, corte) | [07](07-animacao-sem-erros.md) |

## 7. Registro (ficha de 48 h)

Salve em `conhecimento/memorias/` um arquivo por lote, no padrão `reels-<tema>-<AAAA-MM-DD>.md`.

```markdown
# Lote <tema> — <data de publicação>
- Hipótese (escrita antes de postar): 
- Ideia (pontuação e faixa): 
- Post: <id>, <hora>, <formato>, <duração>
- Alcance / envios / compartilhamentos / salvamentos / comentários:
- Tempo médio / conclusão / retenção 3 s / rewatch (ou "não visível"):
- Leitura: (sem leitura | direção X | hipótese confirmada | hipótese refutada)
- Diagnóstico (causa da tabela da seção 6):
- Decisão e próxima variável testada:
- O que o dono decidiu (se houve decisão de publicar, mudar ou parar):
```

## 8. Calibrar a pontuação com o tempo

Depois de **dez** posts com ficha completa, compare a pontuação de cada ideia com o resultado de envio e retenção. Se o critério `motivo_envio` não se correlaciona com envio, ou `gancho_frame0` com o pulo, ajuste o peso no [02](02-ideias-e-pontuacao.md) e registre a mudança com a data. Antes de dez posts, não ajuste nada: é ruído.

## 9. Ética da medição

- Não compre seguidores, envios ou visualizações. Não use grupos de troca de envio. Não peça para terceiros "enviarem" o vídeo.
- Não ofereça prêmio ou desconto por envio. O envio tem que ser real.
- Não apague post ruim para melhorar a média. A ficha fica com o post, inclusive o ruim.

## Sinais novos do painel (13/12/2026)
- **Taxa de pulo** (saiu nos 3 primeiros segundos): mede o gancho. Aparece desde 08/2025 [M]. Sem benchmark oficial; compare entre os nossos.
- **Gráfico de retenção** segundo a segundo: a queda mostra o beat fraco. Anote o beat, não só o vídeo.
- **Envios por alcance** e **salvamentos**: métrica principal de topo e de meio.
- **Trial reels**: dois ganchos, mesmo corpo, mesma janela; decidir em 72 h.

## Diagnóstico rápido
| Sintoma | Causa provável | Ação |
|---|---|---|
| Pulo alto | quadro 0 fraco, gancho genérico | reescrever gancho, mesma história |
| Queda entre 3 e 8 s | sem segundo gancho | inserir informação nova |
| Retenção boa, envio zero | graça sem destinatário | recado/identificação específica |
| Curte e não comenta | nada a decidir | pergunta de duas opções |
| Alcance só de seguidor | legenda/áudio sem rótulo, repost, isca | checar Status da conta e [13](13-anti-slop-e-originalidade.md) |
