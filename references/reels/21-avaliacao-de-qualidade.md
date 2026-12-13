# 21 — Separar ruim, boa e ótima (ideia, roteiro, animação, post, legenda)

Quem cria superestima o que criou. A nota só vale com **âncoras** e **olhos que não sabem a intenção**.

## 1. Júri cego

Três jurados, cada um vendo **só o artefato** (roteiro, animatic ou MP4), nunca o briefing:

| Jurado | Perfil | Pergunta própria |
|---|---|---|
| Estranho no feed | Não segue, rolando no ônibus, sem som | Em 2 s, parou? Por quê? |
| Público-alvo | A persona da peça ([16](16-publico-dores-e-angulos.md)) | Isso é verdade na sua vida? Manda pra quem? |
| Editor carrasco | Já viu mil Reels | Onde você pulou? O que é genérico? O que cortaria? |

Cada um responde: **o que entendi · mandaria? pra quem, com que frase · segundo em que quis pular · 1 coisa a cortar · nota 0–10 em cada critério**.

- Com subagentes disponíveis **e autorizados pelo dono**: cada jurado é um agente separado, que recebe só o artefato. Marque `idea.judged_by: "blind"`.
- Sem isso: faça três passagens separadas, uma por vez, e marque autoavaliação. Não chame autoavaliação de júri.
- Ideias: `python scripts/idea-rank.py ideias.json` (mediana, fatais, discordância).
- **O fundador vence a rubrica.** Rejeitou algo com nota alta → a nota estava errada; registre em [conhecimento/09](../../conhecimento/09-feedback-do-fundador.md) e ajuste a âncora.

## 2. Ideia: âncoras

| | Ruim (≤3) | Boa (6–7) | Ótima (9–10) |
|---|---|---|---|
| Identificação | "Aprender inglês é importante" | "Travei falando inglês" | "Ensaiei 'table for two' 6 vezes e o garçom perguntou outra coisa" |
| Gancho | Logo, "Você sabia que…" | Pergunta clara | Ação + frase que já é a piada |
| Envio | "Compartilhe!" | "Manda pro amigo" | "Manda pro amigo que fala 'no, it's ok' pra tudo" |
| Surpresa | Previsível desde o 1º s | Uma virada | Virada que faz rever o começo |
| Série | Só funciona uma vez | Repetível | Cada episódio nasce do anterior ou do comentário |

## 3. Roteiro: 10 critérios (0–10 cada)

1. Primeira frase para o polegar sozinha.
2. Cada linha só existe se muda algo (corte-teste: tirou e nada mudou → sai).
3. Causa e consequência visíveis; regra explicada antes de usada.
4. Especificidade (nome, número, lugar, frase exata).
5. Escalada de verdade (o 2º beat é pior que o 1º).
6. Segundo gancho com informação nova.
7. Payoff na **última palavra** da frase; nada depois explicando.
8. Fala soa dita (leia em voz alta; contrações, sem palavra de relatório).
9. Só o BataTalk poderia contar assim.
10. Fim que devolve ao começo ou dispara o comentário.

**Faixas:** ≥85 ótimo · 70–84 bom (arrume os dois mais fracos) · <70 reescreva antes de gravar voz. Qualquer critério ≤3 = reescreve, não importa a média.

## 4. Animação: níveis

| Critério | Amador (refazer) | Correto (publicável) | Profissional (meta) | Excepcional |
|---|---|---|---|---|
| Atuação | Boneco parado com boca mexendo | Pose muda por fala | Pose-a-pose com intenção; olho antes da cabeça, cabeça antes do corpo | A reação conta a piada sem som |
| Timing | Tudo na mesma velocidade, linear | Easing | Antecipação, overshoot, hold na reação; contraste rápido/parado | Pausa cômica exata; o silêncio é a piada |
| Boca | Abre e fecha aleatória | Segue o volume | Visemas, fecha em M/P/B, descansa na pausa | Emoção na forma da boca |
| Olhos | Mortos ou piscando em relógio | Piscam | Olhar guia o espectador; piscada irregular | Microexpressão que antecipa a virada |
| Corpo | Flutua, sem peso | Sombra, apoio | Follow-through, deslocamento de peso, gesto termina | Gestos próprios de cada personagem |
| Câmera | Zoom sem motivo | Cortes legíveis | Plano muda quando a informação muda | Enquadramento faz parte da piada |
| Cenário | Fundo liso | Cenário do lugar | Camadas, detalhe que paga depois | Gag de fundo para quem revê |
| Continuidade | Objetos trocam, pop | Sem pop | Sem pop nem tremida (reel-qa limpo) | — |

**Meta mínima para publicar: "Correto" em tudo, "Profissional" em atuação e timing.** Um "Amador" em qualquer linha bloqueia.

## 5. Legenda e post

| | Ruim | Ótima |
|---|---|---|
| Primeira linha | Resume o vídeo | Acrescenta um motivo ou puxa a vida de quem lê |
| Pedido | "Curta e compartilhe" | Pessoa + situação |
| Comentário | "O que acharam?" | Escolha de um toque |
| Fixado | Agradecimento | Duas opções que dão discussão boa |
| Capa (post) | Parede de texto | 3–10 palavras + rosto |

## 6. Exemplo trabalhado (ruim → boa → ótima)

**Ruim:** "Quer aprender inglês? Conheça o BataTalk, o melhor app com IA! Baixe agora."
Falha: pitch, superlativo, "baixe", sem pessoa, sem cena, sem envio. ([evals/reels/bad-pitch-generico.json](../../evals/reels/bad-pitch-generico.json) reprova no lint.)

**Boa:** "Eu pedindo café em inglês" — Caio trava no balcão, o Tato ajuda, ele pede. Cena real, mas previsível e sem destinatário forte.

**Ótima:** Caio no balcão, ensaiando na cabeça "coffee, please" — quadro 0 com legenda "ENSAIEI 6 VEZES". Kenji: "For here or to go?" (segundo gancho: pergunta que ele não ensaiou). Caio: "…Yes." Kenji para. Fila olha. Tato, baixinho: "to go". Caio, confiante demais: "To go!" e senta na mesa do café. Loop: ele ensaiando de novo, outra frase. Legenda: "A segunda pergunta sempre ganha ☕ / Manda pro amigo que responde 'yes' pra tudo". ([evals/reels/great-segunda-pergunta.json](../../evals/reels/great-segunda-pergunta.json); ainda **não testado** no feed.)

O que mudou: de anúncio para situação; de "aprender" para um **momento**; virada dupla; envio com destinatário; produto presente sem pitch.

## 7. Matar rápido

Matar a ideia (não polir) quando: falha num gate fatal; o júri não sabe pra quem mandar; a piada precisa de explicação; 3 reescritas não passaram de 70; já existe vídeo nosso com a mesma virada.
