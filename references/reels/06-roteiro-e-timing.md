# 06 — Roteiro, timing e pacing

Ordem de trabalho: **ideia escolhida → piada por piada → beats com função → falas escritas para ouvido → timing → `reel-lint.py` → áudio gerado → medição do áudio → animatic → animação**. Nunca gaste voz ou animação antes de o beat sheet passar no lint sem ERROR.

## 1. Escrever piada por piada

1. **Uma frase de ideia.** "Caio é pedido para falar inglês na ceia, e a tia entrega ele." Se não cabe em uma frase, a ideia ainda não está pronta.
2. **Lista de beats com função**: gancho, escalada, segundo gancho, payoff, loop. Cada beat recebe um verbo (pedir, negar, revelar, pagar).
3. **Falas para ouvido.** Leia em voz alta, no ritmo que a voz vai usar. Uma ideia por linha. Português falado (contrações do dia a dia, "tá", "pra"). Inglês curto: 4 palavras ou menos por linha, com tradução na tela quando o espectador precisar dela.
4. **Checklist lógico** (de [conhecimento/03](../../conhecimento/03-roteiro-e-humor.md)), fala por fala:
   - Causa → consequência: cada ação tem motivo visível?
   - Continuidade: quem aprendeu não repete o erro no final.
   - Regra do mundo explicada antes de ser usada.
   - Personagens coerentes: quem é quem em cada cena.
   - Idioma coerente: quem fala inglês não passa ao português no meio.
   - Objetos e números batem ("eu pedi UM café" → o objeto é um café, não um "2").
   - Final fecha a ponta solta do gancho.
5. **Teste da leitura cega.** Dê o roteiro a alguém que não viu a ideia e peça: o que aconteceu, por que isso importa, o que a pessoa espera agora. Se a resposta não bater com a intenção, reescreva o beat que falhou.

## 2. Estrutura por duração

### Reel de 8–15 s (recado, piada única)
| Tempo | Beat | Função |
|---|---|---|
| 0–1,8 | Gancho | Rosto, voz e texto que dizem o assunto |
| 1,8–4,9 | Escalada | Pedido ou regra; dois estímulos |
| 4,9 | Segundo gancho | Entra um personagem novo ou uma reviravolta |
| 5,9–7,2 | Reação | Hold curto que deixa a piada ser lida |
| 7,2 | Payoff | A virada que a pessoa esperava |
| 10,0–end | Loop | Última linha prepara o primeiro quadro |

### Reel de 20–34 s (história, série "Nessa cidade…" ou "E se…")
| Tempo | Beat | Função |
|---|---|---|
| 0–2 | Gancho | Regra absurda ou hipótese, dita no quadro 0 |
| 2–6 | Setup | Quem é, onde está, a regra aplicada uma vez |
| 4–8 | Segundo gancho | Dado novo: personagem, reviravolta ou escala |
| 8–18 | Escalada (2 beats) | Mesma lógica subindo; estímulo novo a cada 3 s |
| 18–24 | Payoff | Virada principal; plano aberto com o objeto em destaque |
| 24–end | Reação e loop | Reação de close; última fala prepara o início |

Acima de 34 s, justifique por escrito: qual beat não poderia ser cortado sem perda de compreensão ou emoção.

## 2b. Arquiteturas prontas (escolher uma, não misturar)

| Arquitetura | Sequência | Bom para |
|---|---|---|
| Ensaio quebrado | decora → situação faz outra pergunta → branco → ajuda → usa torto e confiante | topo/meio |
| Regra da cidade | regra → 1ª vítima → 2ª maior → herói quase escapa → cai | série |
| Escada de dias ("E se…") | dia 1 → 10 → 100 → 1000, mesmo personagem | série |
| Recado | chama a pessoa → pede/avisa → consequência → assina | envio |
| Expectativa × realidade | na cabeça (fluente) → na vida (três palavras) | topo |
| Duelo de gerações | quem sabe pouco corrige quem sabe muito | comentário |

## 2c. Regras de piada (o que mais reprovou foi roteiro)
- A **palavra engraçada no fim** da frase; a reação vem depois dela, nunca antes.
- Regra de três: dois que criam padrão, o terceiro quebra.
- Não explicar a piada em nenhum lugar: nem fala, nem texto, nem legenda.
- Uma piada por vídeo curto; o resto é preparação dela.
- O personagem leva a sério o absurdo; quem ri é quem assiste.

## 3. Regras de timing (valores do lint)

Os valores são **hipóteses de partida**, não limites universais. Use para bloquear o óbvio. Ajuste pelo que o espectador sente ao assistir.

| Regra | Valor de partida | Lint |
|---|---|---|
| Estímulo (corte, zoom, texto, SFX) | A cada ≤ 3 s; nunca mais de 4 s sem estímulo | WARN > 3 s; ERROR > 4 s |
| Silêncio morto (sem fala, sem estímulo) | ≤ 0,5 s | WARN > 0,5 s; ERROR > 1,5 s |
| Reação sem fala | 0,6–1,5 s, só depois que a piada foi lida | WARN > 1,5 s (kind `reaction`) |
| Fala | 1,5–3,8 palavras por segundo em cada beat | WARN fora da faixa. Teto 3,8 vem do repositório ([conhecimento/01](../../conhecimento/01-formatos.md)); piso 1,5 é escolha de casa, não medida |
| Gancho | Até 2,0 s, até 8 palavras no texto | WARN > 2 s; ERROR > 3 s |
| Segundo gancho | Entre 3,0 e 8,0 s | ERROR fora |
| Cauda após o payoff | Até 4,0 s | WARN > 4 s |
| Duração | 11–34 s por padrão | WARN fora; ERROR > 60 s |

Por que essas faixas: na amostra de 112 TikToks medidos em 27/10 (dados de terceiros, não da nossa conta), a melhor mediana ficou em 11–15 s; análises de fornecedores apontam maior conclusão em 21–34 s; o campeão da nossa conta no Instagram tinha 35,5 s. Os dados são fracos e conflitantes, por isso a duração segue a história, e o lint apenas cobra a justificativa.

## 4. Corte e ritmo

- **Corte na ação ou 0,2–0,3 s antes do fim da frase.** Quem assiste completa a frase mentalmente. (Convenção de montagem; não medida.)
- **Não corte no batimento da música por padrão.** Cortar sempre no beat deixa o vídeo mecânico. Use o batimento só quando a música manda a cena.
- **Plano parado por mais de 2 s precisa de um estímulo**: zoom de corte (punch-in de 2,1–2,6×), troca de ângulo, texto, SFX.
- **Reação de close segura a piada.** Não corte a reação antes de a piada ser lida (mínimo 0,6 s).
- **Movimento de câmera tem função.** Pulso leve a cada fala e tilt leve são aceitáveis; tremedeira por palavra não.
- **Acelerar voz é ferramenta, não solução.** Nosso histórico usou `atempo` de 1,12–1,18 para tirar ar morto. Acima disso a fala perde clareza e o pitch muda. Sempre medir a voz final ([07](07-animacao-sem-erros.md)).

### Timing cômico e de atuação (30 fps)
- Antes da palavra-chave: micro-pausa de 4–8 quadros (130–270 ms).
- Reação: o personagem **demora** 6–12 quadros para entender, depois reage forte e **segura** (hold ≥ 15 quadros).
- Gesto: antecipação 3–6 quadros, ação 4–8, assentamento com overshoot 6–10.
- Olhar muda 2–4 quadros antes de a cabeça; cabeça antes do corpo.
- Corte na reação quando a informação nova é a cara de alguém.
(Convenções de ofício; ajustar no olho.)

## 5. Legenda na tela

- **Karaokê**: 2–3 palavras por vez, palavra ativa com cor de destaque, faixa inferior dentro da zona segura (y ≈ 1120 em 1920 px).
- **Tradução em inglês**: linha grande, amarela, quando a fala é em inglês e a piada depende do significado (`transBig` na base de código). Aparece 0,5–1 s depois da fala para não competir com o rosto.
- **Título curto no topo**, abaixo de 14% da altura. Some antes da pergunta final para não competir com ela.
- **Nada cobre o rosto**, o cabeçalho da interface nem a marca.
- Texto na tela é para quem assiste sem som, não para repetir o áudio. Em vídeo com fala forte, texto demais distrai do rosto.

## 6. Ritmo de fala e áudio do personagem

- Cada personagem tem uma voz própria e uma cor própria; não use uma voz para vários papéis.
- Grito é take real com tag de intensidade, não TTS calmo acelerado. Risada é gravação real, depois da piada.
- Voz gerada: meça o pitch (gênero e altura conferidos por medição, ver [conhecimento/05](../../conhecimento/05-vozes-e-audio.md)) antes de montar o beat.
- Não sobreponha duas falas por padrão. Sobreposição só como recurso intencional (briga, confusão, grupo falando junto), e declarada no beat.

## 7. Revisão adversarial antes da animação

1. **Passe 1, sem roteiro**: assista o animatic (áudio guia e cartões; ainda sem arte final). Diga em voz alta o que entendeu.
2. **Passe 2, comparação**: compare o gancho com três Reels profissionais de mesmo formato. O gancho é a parte que mais diferencia.
3. **Passe 3, subtração**: remova mentalmente cada beat. Se a compreensão e a emoção continuam, o beat sai ou se funde.
4. **Passe 4, lint e leitura**: `scripts/reel-lint.py` sem ERROR; cada WARN com justificativa.

O erro mais comum na conta foi de **roteiro, não de acabamento** (ver [09-feedback-do-fundador](../../conhecimento/09-feedback-do-fundador.md)): o croissant como dinheiro, o final invisível e o narrador curto. Revisar roteiro antes de animar economiza render.

## 8. Exemplo completo

[evals/reels/good-recado-grupo-familia.json](../../evals/reels/good-recado-grupo-familia.json) é o beat sheet de um recado de 11,2 s, com timings que passam no lint. A estrutura é um teste, não uma promessa de performance: a ideia ainda não foi publicada nem medida.
