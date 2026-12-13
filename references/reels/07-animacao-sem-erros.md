# 07 — Animação e áudio sem erros

Animação sem erro é a que não se percebe: o espectador vê a piada, não o desenho. Defeito é tudo que faz a pessoa notar o truque antes da piada. Há dois níveis: **bloqueador** (não publica) e **polimento** (corrige; se aceito, justifica por escrito).

Fonte dos defeitos listados: as entregas reais da conta em dezembro (PLAYBOOK §6) e as reprovações do fundador ([09-feedback](../../conhecimento/09-feedback-do-fundador.md)). Eles viram checagens.

## A. Bloqueadores (o vídeo não sai)

| # | Verificação | Como checar |
|---|---|---|
| A1 | Sem quadro preto ou magenta não intencional | `reel-qa.py` (blackdetect) + folha de contato |
| A2 | Sem quadro congelado sem função | `reel-qa.py` (freezedetect), exceto kind `reaction`/`hold` |
| A3 | Boca só abre com som; a boca fecha entre frases | Ler 3 pontos por beat de fala, com áudio |
| A4 | Rosto nunca coberto por texto, selo, legenda ou painel | Folha de contato + `safezone-check.mjs` |
| A5 | Personagem e objetos inteiros dentro do quadro durante toda a ação | Folha de contato; `punch-in` não pode cortar a cabeça |
| A6 | Sem pop: nada aparece ou some sem movimento ou corte declarado | Ler os quadros em torno de cada corte (±3 quadros) |
| A7 | Loop fechando: o último quadro é igual ao primeiro quando `method: match` | `reel-qa.py` (seam); diferença média acima do limite é bloqueio |
| A8 | Áudio sincronizado com o quadro no punchline (± 2 quadros, ≈ 66 ms a 30 fps) | Ouvir com o vídeo; ver o transiente da palavra |
| A9 | Sem estalo nem clique nas emendas de áudio e nos cortes | Ouvir com fone; a emenda do loop deve ser limpa |
| A10 | Loudness e pico no padrão da casa: −16 LUFS integrado, true peak ≤ −2 dBTP | `reel-qa.py` (ebur128); padrão de [conhecimento/04](../../conhecimento/04-ritmo-e-montagem.md) |
| A11 | Formato 1080×1920, 30 fps, yuv420p, áudio presente | `reel-qa.py` |

## B. Polimento (corrigir; aceitar só com justificativa)

- **Antecipação**: 2–4 quadros de preparação antes de um gesto grande. Gesto sem antecipação parece teleporte.
- **Overlap e follow-through**: cabelo, roupa e acessório continuam um pouco depois do corpo parar.
- **Peso**: sombra de contato embaixo dos pés e das mãos apoiadas; movimento desacelera no fim.
- **Piscada**: a cada 2–5 s, 3–5 quadros de olho fechado, em intervalo irregular (nunca no quadro 0 nem na emenda do loop).
- **Escala**: a cabeça de cada personagem tem a mesma altura entre cortes (±5%), salvo punch-in de intenção.
- **Mãos**: pose de gesto real, polegar visível, objeto preso ao rig (nunca solto no DOM, que descola).
- **Calma**: sem tremedeira por palavra. Movimento de corpo segue o nível da voz **suavizado** (média de ±0,2 s); batida lenta de cabeça só no início da frase ([conhecimento/04](../../conhecimento/04-ritmo-e-montagem.md)).
- **Enquadramento**: personagem grande no quadro (close de rosto ou plano médio). Plano aberto com o personagem a 15–20% do quadro foi rejeitado.
- **Cenário rico**: papel de parede com padrão, piso, janela com cortina, tapete. "Muito simples" foi reprovado.
- **Contraste de texto**: pelo menos 4,5:1 entre texto e fundo (referência WCAG AA para texto normal).
- **Legibilidade**: teste em 360 px e 390 px de largura (o que o celular mostra).

## B2. Princípios que separam profissional de amador

| Princípio | Na prática (30 fps) |
|---|---|
| Antecipação | 3–6 quadros na direção contrária antes do gesto grande |
| Squash e stretch | volume conservado; só em impacto e salto |
| Timing e espaçamento | nada linear; rápido no meio, lento nas pontas; movimentos grandes em 6–12 quadros |
| Follow-through e overlap | cabelo, orelha, objeto terminam 3–6 quadros depois do corpo |
| Arcos | mãos e cabeça em curva, não em reta |
| Staging | uma ação principal por vez; o resto quase parado |
| Ação secundária | respiração, piscada, objeto de fundo — sem competir |
| Exagero | a pose da reação vai 20–30% além do realista |
| Hold | segurar a pose que conta a piada; não "respirar" a tela inteira o tempo todo |
| Apelo | silhueta legível, assimetria (nunca os dois braços espelhados) |

Níveis (amador → excepcional) em [21 §4](21-avaliacao-de-qualidade.md). Publicar só com "Correto" em tudo e "Profissional" em atuação e timing.

**Piscada:** intervalo irregular (≈ 2–5 s), 3–4 quadros, às vezes dupla; **nunca** no quadro 0 (é a capa) nem na emenda do loop. O reelkit (`core/time.js`, `blinkTimes`) já faz isso.

## C. Lip sync e voz

- Abertura da boca acompanha a energia da sílaba. Boca só com vogal em todo o beat parece bug.
- Consoantes bilabiais (m, p, b) fecham a boca; entre frases a boca volta a repouso.
- Trecho de fala com boca parada é bloqueador (A3).
- Cada personagem tem uma voz própria. Para voz gerada, medir gênero e altura antes do lip sync.
- Grito e risada são takes reais com tag de intensidade; TTS calmo não grita.

## D. Continuidade

- Mesmo objeto na mesma mão entre cortes; mesma cor de roupa no mesmo beat.
- Cenário: a câmera nunca passa da borda do mundo (faixa preta).
- Pequenas mudanças de visual só no código de design do personagem, com re-render; nunca editar a imagem final à mão.
- O Tato é o único com volume; os demais são vetor plano. Não misture estilos no mesmo quadro.

## E. QA objetivo: `scripts/reel-qa.py`

Roda sobre o MP4 e, opcionalmente, o beat sheet. Requer FFmpeg no PATH (ou variável `FFMPEG`); `tools/toolchain` tem um. NumPy é opcional (deixa rápido).

```powershell
python scripts/reel-qa.py caminho\video.mp4 --beat-sheet caminho\reel.json --out qa\reel-qa.json
```

O que verifica:
- Dimensões, fps, pixel format, presença de áudio e duração contra o beat sheet (tolerância de 0,1 s).
- Loudness integrado e true peak (ebur128).
- Quadros pretos (blackdetect) e congelados (freezedetect), comparados com os beats `reaction`/`hold`.
- Silêncio (silencedetect) fora de reação.
- Cortes por janela (`--cuts`), para comparar com os estímulos declarados e para teardown de referências.
- Seam do loop: diferença média entre o primeiro e o último quadro, em cinza, 240×426.
- **Pop e tremida**: quadro que salta e volta (A-B-A) em um único quadro (WARN) ou 3+ seguidos (ERROR: pisca-pisca, jitter, camada piscando).

Saída: JSON com `ERROR`/`WARN`/`INFO` e código de saída 1 se houver ERROR. O script não julga gosto nem substitui o olho: ele pega o que é objetivamente errado.

Ferramentas da base de código, já existentes em `conhecimento/reelkit/tools/`: `qc.mjs` (QC de MP4 com EBU R128 e SHA-256), `safezone-check.mjs` (sobreposição das zonas de interface do Instagram e do TikTok em 360 e 390 px), `black-scan.mjs`, `alpha-scan.mjs`, `contact-sheet.mjs` (folha de contato) e `stills.mjs`. Alguns têm caminhos antigos (`v8-publica/…`) nos cabeçalhos: confirme antes de rodar.

## F. Processo de QA (ordem obrigatória)

1. `reel-lint.py` sem ERROR.
2. Animatic com áudio guia: cartões no tempo final. Passe 1 do [06](06-roteiro-e-timing.md).
3. Render de teste em baixa resolução: `reel-qa.py` sem ERROR.
4. Folha de contato a 2 fps: ler todos os cortes e todos os punchlines (±3 quadros).
5. Reprodução no celular, com e sem som; 360 px e 390 px; `safezone-check.mjs` nos tempos de texto e rosto.
6. Leitor de primeira impressão (não viu o roteiro): o que entendeu em 2 s, e por que mandaria para alguém.
7. Render final e `reel-qa.py` no MP4 final, com o hash registrado.

## G. Limites honestos

- O agente **não ouve** o áudio. Quando não ouviu, escreva "medido, não ouvido", com as medições de loudness e de sincronia. A audição final é humana.
- O agente não mede retenção: o pico de quadros não diz se a piada funciona. Essa medição está em [09](09-medicao-e-aprendizado.md).
- Um script que passa não significa que o Reel é bom. Ele significa que não tem defeito objetivo.
