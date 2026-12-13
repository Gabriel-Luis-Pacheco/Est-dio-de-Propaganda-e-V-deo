# 05 — Gancho, segundo gancho e loop

Um Reel é decidido em três janelas. Cada uma tem uma tarefa diferente:

| Janela | Pergunta da pessoa | Tarefa do vídeo |
|---|---|---|
| 0–2 s | "Isso é pra mim?" | Gancho: valor visual, voz ou texto, assunto claro sem som |
| 3–8 s | "Ainda não entendi, vou ver" | Segundo gancho: reabrir a lacuna com informação nova |
| 8 s até o fim | "Vale a pena até o fim?" | Escalada, payoff e loop: a última imagem faz a pessoa rever ou mandar |

A evidência de que os 2–3 primeiros segundos pesam mais vem de fornecedores e de um dataset de Facebook Reels (Emplifi, março de 2026): fala nos três primeiros segundos aumentou a retenção em relação a clipes só com música (+11,7% aos 3 s e +24,7% aos 10 s, no dataset deles). Trate como direção, não como lei. [10](10-fontes-2026-12-13.md).

## 1. Gancho (0–2 s)

Checklist. Todos precisam ser "sim", ou o gancho é reescrito antes de gerar voz.

1. **Quadro 0 com valor**: rosto ou ação concreta, não logo, vinheta, tela preta ou cenário vazio.
2. **Voz ou texto no primeiro segundo**: a primeira fala ou o texto escrito diz o assunto. Texto com no máximo 8 palavras.
3. **Entende sem som**: com o áudio mudo, a ação ou o texto já dão o assunto.
4. **Uma emoção só**: riso, indignação, constrangimento ou curiosidade. Não duas.
5. **Movimento intencional em até 1 s**: corte, zoom, entrada de personagem. Um gesto dominante.
6. **Especificidade cedo**: o nome, número, horário ou lugar mais concreto nos primeiros 2 s. ("Segunda-feira. 2h47 da manhã.")
7. **Corte com a frase em aberto**: corte 0,2–0,3 s antes do fim natural da frase. A pessoa quer completar.
8. **Texto fora da zona de interface**: texto no topo abaixo de 14% da altura (≈ 270 px em 1920) e na base acima de 65% (≈ 1248 px) é arriscado; use a faixa central (ver [07](07-animacao-sem-erros.md)).

### Tipos de gancho (`hook.kind`)

| kind | Fórmula | Exemplo (fonte) | Use quando |
|---|---|---|---|
| `punchline` | A piada no quadro 0; a história paga de novo, maior, no fim | "Oi. Só passando pra avisar que já é dezembro." (roteiro Nina) | Até 15 s |
| `identificacao` | "Minha mãe tentando…" / "Quando…" | "Minha mãe tentando falar nome de marca." | Recado, esquete |
| `regra` | "Nessa cidade, toda vez que…" (1ª pessoa, regra dita no quadro 0) | "Nessa cidade, toda vez que alguém erra o inglês… toca um sino." | História de 20–34 s |
| `hipotese` | "E se você…" com escada de tempo | "E se você falasse inglês todo dia?" | Série |
| `contraste` | Confiança invertida | Quem sabe três palavras se diz fluente × quem fala bem pede desculpa | Esquete |
| `horario` | Situação + horário absurdo | "Segunda-feira. 2h47 da manhã. Eu acordo às 6." | Prédio, condomínio |
| `envio` | Fala dirigida a quem vai receber | "Oi. Só passando pra avisar…" | Vídeo-recado |
| `promise` | Promessa explícita do que vem | "Espera a batata 🥔." | Quando a virada é forte |

`pergunta` não é gancho: é final. "Em qual cidade você travaria?" funciona; "Qual cidade você trava?" foi reprovada por ser difícil de responder.

### Gancho duplo (manual de roteiro do fundador)
O título escrito não é a fala. O título tem no máximo duas linhas e deixa uma **ponta solta** que só fecha no payoff. Exemplo do manual: "O tio pediu inglês… / a vó entendeu TUDO 💀", fixado até a punchline.

### Fórmulas de gancho por dor (ponto de partida, reescrever com detalhe próprio)

| Família | Fórmula | Exemplo |
|---|---|---|
| Ensaio × realidade | "Ensaiei X. Perguntaram Y." | "Ensaiei 'a coffee, please'. Ele perguntou o tamanho." |
| Contagem | "[número] + hábito. 0 + resultado na vida." | "412 dias estudando. 0 frases no balcão." |
| Confissão | "Eu respondo 'yes' pra tudo." | "Aceitei um seguro que eu não entendi." |
| Voz de outro | Fala direta, sem introdução | "Can I see your passport?" e silêncio |
| Placar de vergonha | "Nível de inglês: ___" | "Nível: aponto no cardápio." |
| Família | "Meu filho/chefe/sogra…" | "Minha sogra mora em Boston. Eu só sorrio." |
| Regra do mundo | "Nessa cidade, quem…" | "Nessa cidade, quem fala 'yes' sem entender ganha o prato mais caro." |

Teste do polegar: leia só o gancho. Sem curiosidade sobre o **próximo segundo**, troque.

### Medir o gancho
O painel mostra a **taxa de pulo** (quem sai nos 3 primeiros segundos) [M citando a Meta]. Compare só com os nossos vídeos do mesmo formato; não há benchmark oficial.

### Re-ganchos em vídeos longos
Acima de 20 s, além do segundo gancho: uma **mudança de estado** a cada 6–8 s (novo personagem, nova regra, consequência, virada de plano). Cada um responde uma pergunta e abre outra. [X hipótese]

## 2. Segundo gancho (3–8 s) — obrigatório

Sem segundo gancho, a pessoa que passou da primeira frase já decidiu. O segundo gancho reabre a lacuna com informação nova, e não repete a piada do gancho.

| Tipo | Como funciona | Exemplo |
|---|---|---|
| Reviravolta | Uma informação nova contradiz a expectativa | "Mas o chefe não sabia de nada." |
| Entrada de personagem | Alguém que importa entra no quadro | Corte para a tia Cida ("Ouviu, tia Cida?") |
| Pergunta com resposta adiada | A pergunta fica no ar e a resposta vem no payoff | "E aí, quem paga o peru?" |
| Mudança de escala | Um zoom-out revela a armadilha | O prédio inteiro ouvindo a aula da janela |
| Mudança sonora | Música entra ou cai | Silêncio de 0,4 s antes da virada (convenção de montagem; não medida) |
| Callback | O gancho volta com leitura nova | "Ele jurou que pensava em inglês." → o teste |

Regra: `second_hook.at` entre 3,0 e 8,0 s. Em um Reel de 11 s, ele cai por volta de 4–5 s. O segundo gancho não pode ser uma repetição de estímulo: precisa de conteúdo novo.

## 3. Escalada, payoff e corte

- Escalada: dois ou três beats que sobem a mesma lógica (regra de três). Cada um tem um estímulo novo.
- Payoff: a piada principal ou a virada. Pode estar no gancho (`punchline`) e voltar maior no fim, ou ser o resultado de uma promessa (`promise`). Nunca o payoff depois de uma reação de mais de 1,5 s.
- Corte logo depois do payoff: até 4 s de cauda, com loop. Cartela parada no fim não tem função.

## 4. Loop (final)

O último quadro e a última fala preparam o primeiro. A regra da casa é "último quadro = primeiro". Quatro métodos:

| `loop.method` | Como | Cuidado |
|---|---|---|
| `match` | Último quadro = primeiro: mesmo plano, mesma pose, mesma expressão | A transição de volta precisa ser suave; sem pop |
| `line` | A última fala prepara a primeira: "Então fala alguma coisa aí." → "Oi." | Linha final curta; a primeira fala não pode começar com explicação |
| `question` | O final é uma pergunta que a primeira fala responde | Pergunta fácil de responder |
| `callback` | O final aplica ou quebra a regra do início | Só se a regra foi explicada antes (regra precisa de coerência) |

**Evidência:** não há estudo revisado sobre loop em Reels. Há consenso de praticantes e algumas afirmações de fornecedores (um criador citado por fornecedor relatou que o "viewing percentage" chegou a quase 200% com loop; relato único). A plataforma do YouTube conta replays em Shorts, segundo um resumo de fornecedor. O risco é real: quem percebe o loop pode se sentir enganado. Por isso o loop precisa ser uma continuação, não um truque.

**Checagem técnica:** o primeiro e o último quadro são comparados em `reel-qa.py` (seam). A trilha ou o ambiente também precisa fechar sem clique no ponto de emenda.

## 5. Anti-padrões (reprovação imediata)

- Vinheta, logo ou tela preta no quadro 0.
- Abertura lenta com cursor, zoom sem revelação ou push de câmera sem informação.
- Gancho que pede para esperar ("espera o final") sem uma promessa real.
- Texto na tela que repete o que o áudio já disse.
- Reação de mais de 1,5 s sem função antes do payoff.
- Cartela parada de mais de 2 s no fim.
- Pergunta final difícil de responder.
- Personagem que envelhece em escada de dias ("E se…" não envelhece: o personagem é o mesmo).
- Dois gatilhos de formato no mesmo vídeo (ex.: chips "DIA" dentro de "Nessa cidade").
