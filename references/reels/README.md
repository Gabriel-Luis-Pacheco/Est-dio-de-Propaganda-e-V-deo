# Rota REELS — da ideia à legenda publicada

Escopo: Reels, TikToks, Shorts, esquetes, vídeo-recado, séries e a legenda que acompanha cada um. Objetivo: maximizar **retenção nos primeiros segundos, segundo gancho, loop e envio para outra pessoa**, sem simular dados e sem violar a marca.

Esta rota é a porta de entrada para conteúdo orgânico. Os gates G0–G6 de [release premium](../premium-release-protocol.md) continuam obrigatórios para lançamento e anúncio pago; não se aplicam a um Reel orgânico, que tem o gate próprio abaixo.

## Pipeline
O fluxo de 10 etapas está no [SKILL.md](../../SKILL.md). Guias desta pasta:

| Tema | Guias |
|---|---|
| Entender marca, público e momento | [01](01-marca-e-proposta.md), [14](14-psicologia-do-consumidor.md), [16](16-publico-dores-e-angulos.md), [17](17-funil-e-distribuicao.md) |
| Ideia e julgamento | [02](02-ideias-e-pontuacao.md), [03](03-copia-de-referencias.md), [21](21-avaliacao-de-qualidade.md) |
| Roteiro | [04](04-psicologia-humor.md), [05](05-gancho-segundo-gancho-loop.md), [06](06-roteiro-e-timing.md), [15](15-venda-e-copy.md) |
| Produção | [11](11-motores-de-producao.md), [07](07-animacao-sem-erros.md), [20](20-design-e-tipografia.md), [18](18-posts-carrosseis-stories.md), [22 carrosséis](22-carrosseis.md) |
| Carrossel (conhecimento completo) | [22](22-carrosseis.md), [skills externas](../../conhecimento/carrosseis/skills-externas-carrossel.md), [canon de design](../../conhecimento/carrosseis/design-canon-para-carrossel.md) |
| Publicação e aprendizado | [08](08-legenda-e-postagem.md), [09](09-medicao-e-aprendizado.md) |
| Limites | [13](13-anti-slop-e-originalidade.md), [19](19-marca-comparacao-e-lei.md) |
| Fontes e ferramentas | [10](10-fontes-2026-12-13.md), [12](12-ferramentas-e-skills.md) |

## Regras de pré-voo (não negociáveis)

1. **Quem manda pra quem, com que intenção?** Sem resposta concreta, não há roteiro.
2. **O quadro 0 vale como capa.** Rosto ou ação + voz ou frase escrita. Nada de logo, vinheta ou tela vazia.
3. **Entende sem som.** O gancho precisa funcionar em silêncio nos primeiros 2 s (texto ou ação).
4. **Uma etapa lógica por piada.** Se a piada exige três inferências, reescreva. Causa e consequência visíveis.
5. **Um formato por vídeo.** "E se…", "Nessa cidade…", "Tipos de brasileiro", vídeo-recado e esquete não se misturam.
6. **Sem claim não verificado.** Nada de preço, resultado, "fluente em X dias", depoimento ou feature não testada. Sem álcool. Ninguém é humilhado: o erro é de quem conta. Tato ajuda, nunca humilha.
7. **Personagens canônicos.** Tato e elenco são os do app, melhorados no lugar. Nada de redesenho.
8. **Legenda sem link.** Sem "baixe o app" e sem URL; topo de funil sem preço. O BataTalk aparece dentro da história; "link na bio" só como resposta a quem pergunta.
10. **18+ e verdade.** Nada para criança; nada de claim sem prova; concorrente só pelas regras do [19](19-marca-comparacao-e-lei.md). Voz de IA → rótulo de IA.
9. **O dono posta.** O agente não publica, não comenta, não impulsiona e não paga nada sem OK.

## Gate de saída do Reel

- `python scripts/reel-lint.py reel.json` (exemplo em `evals/reels/`) → **zero ERROR**. Cada WARN precisa de justificativa escrita no próprio beat sheet ou ser corrigido.
- `python scripts/reel-qa.py video.mp4 --beat-sheet reel.json` → sem falha objetiva (duração, formato, quadro preto, quadro congelado, loop, loudness). Requer FFmpeg. Ver [07](07-animacao-sem-erros.md).
- Contact sheet a 2 fps lido por inteiro; playback no celular com e sem som; checar 360 px e 390 px de largura.
- Leitor de primeira impressão que não viu o roteiro: diz em 2 s o que viu e por que mandaria para alguém. Se errar, o gancho falhou.
- Ficha de decisão preenchida: pontuação da ideia, hipótese testada, o que medir em 48 h.

## Schema do beat sheet (`reel.json`)

Fixture completo e válido (7 beats, passa no lint com zero ERROR e zero WARN): [evals/reels/good-recado-grupo-familia.json](../../evals/reels/good-recado-grupo-familia.json). Abaixo, trecho parcial com a mesma forma — não copie como se fosse completo.

```json
{
  "id": "recado-grupo-familia-v1",
  "format": "recado",
  "language": "pt-BR",
  "duration_s": 11.2,
  "fps": 30,
  "frame": {"w": 1080, "h": 1920},
  "idea": {
    "send_target": "Quem manda no grupo da família antes do Natal",
    "fatal": {
      "quem_manda_pra_quem": true,
      "entende_sem_som": true,
      "uma_etapa_por_piada": true,
      "formato_unico": true,
      "sem_pitch": true,
      "seguro_para_marca": true
    },
    "scores": {
      "identificacao": 14, "gancho_frame0": 13, "escalada_virada": 7,
      "violacao_benigna": 7, "segundo_gancho": 8, "loop": 7,
      "motivo_envio": 9, "produzivel": 4, "duracao": 5, "testavel": 9
    }
  },
  "hook": {"start": 0.0, "end": 1.8, "kind": "identificacao", "text": "Manda no grupo da família", "face_visible": true, "speech": true},
  "second_hook": {"at": 4.9, "kind": "reversal", "text": "…paga o peru."},
  "payoff": {"at": 7.2, "text": "Ouviu, tia Cida?"},
  "beats": [
    {"id": "b1", "start": 0.0, "end": 1.8, "kind": "hook", "vo": "Atenção, grupo da família.", "stimuli": ["cut-in", "titulo"], "on_screen": [{"text": "Manda no grupo da família", "y": 400}], "visual": "Caio em close, celular na mão, olha pra câmera"}
  ],
  "loop": {"method": "line", "first_frame": "Caio em close, sorriso de canto", "last_frame": "Caio em close, mesmo sorriso de canto"},
  "captions": {
    "first_line": "Quem não tem um tio assim no grupo? 👀",
    "send_line": "Manda pro grupo da sua família sem explicar nada",
    "tap_comment": "Comenta 🎄 se você já foi pego nessa na ceia",
    "hashtags": ["#batatalk", "#ingles", "#natal"],
    "pinned": "Qual pergunta é pior na ceia: 'quando casa?' ou 'e o inglês, como vai?' 😂",
    "body": ""
  },
  "meta": {"ai_label": true, "privacy": "todos", "post_window": "19:00-21:00"}
}
```

Campos:

- `idea` (recomendado): pontuação de [02](02-ideias-e-pontuacao.md). `fatal` falso = reprovada.
- `hook`: começa em 0; `end` até 2,0 s. `kind` ∈ punchline, promise, identificacao, regra, hipotese, contraste, horario, envio, pergunta.
- `second_hook`: obrigatório, entre 3,0 e 8,0 s. Reabre o loop aberto pelo gancho.
- `payoff`: a piada ou a virada principal. Vem depois do gancho e antes do fim.
- `beats`: contíguos, do 0 ao `duration_s`. Cada um tem `kind`, `vo` (fala, vazio se não houver), `stimuli` (lista de estímulos que acontecem no início do beat: `cut`, `cut-in`, `zoom-punch`, `sfx-*`, `titulo`, `sticker`, `caption-*`) e `on_screen` com `y` em pixels do quadro 1080×1920.
- `loop`: `method` ∈ match, line, question, callback. `first_frame` e `last_frame` descrevem o mesmo plano/expressão.
- `captions`: legenda da postagem. `send_line` obrigatória.
- `funil`: topo, meio ou fundo. `produto_aparece` quando o vídeo mostra o produto real.
- `idea.pain_or_desire`, `idea.emotion` (uma), `idea.judged_by: "blind"` quando houve júri cego.
- `meta`: `ai_voice`/`ai_label`, `origem`, privacidade "todos", janela de postagem.
- `comparativo`: obrigatório se citar concorrente ([19](19-marca-comparacao-e-lei.md)).

## Quando esta rota não se aplica

- Filme de lançamento, demo de produto, anúncio pago: use o protocolo premium do [SKILL.md](../../SKILL.md).
- Conteúdo educativo com função de aula: a skill diz que aula não viraliza; trate como pitch e não use esta rota para vender.
