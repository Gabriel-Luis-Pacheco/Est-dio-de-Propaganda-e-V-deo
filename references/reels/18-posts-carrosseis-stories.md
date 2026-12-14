# 18 — Posts, carrosséis e stories

> Para carrossel completo (estruturas A–E, design, referências de escolas de idiomas e checagem), ver [22-carrosseis](22-carrosseis.md).

Mesma regra dos Reels: **uma ideia, um público, uma emoção, uma ação** (`enviar`, `salvar`, `comentar` ou `clicar`).

## 1. Qual formato

| Formato | Quando | Ação |
|---|---|---|
| Carrossel | História em passos, lista útil, teste, comparação de situações | salvar, enviar |
| Imagem única | Uma piada visual que se lê em 2 s, meme próprio | enviar |
| Story | Enquete, quiz, bastidor, repost do Reel do dia | comentar, clicar |

Reels ganham em alcance; carrosséis costumam ganhar em engajamento por pessoa alcançada (estudos de fornecedores, métricas diferentes entre si) [M]. Use os dois.

## 2. Carrossel

- 1080×1350 (4:5) ou 1080×1440 (3:4). A grade do perfil recorta em 3:4: mantenha margem de 60 px ou mais.
- 4 a 8 telas. Cada tela precisa de um motivo para existir.
- **Capa**: a promessa ou a piada em ≤ 10 palavras, manchete ≥ 72 px, um personagem com expressão, sem parede de texto.
- **Tela 2**: já paga parte da promessa (não uma introdução).
- **Virada** perto do fim.
- **Última**: resposta/fechamento + a ação ("salva pra imigração", "manda pro da viagem").
- Uma dica de continuidade (objeto que atravessa a borda) ajuda a deslizar.

Estruturas que funcionam como carrossel:
1. **O que ele perguntou × o que eu respondi** (quadrinhos; erro → versão natural).
2. **Sobrevivência em 5 falas**: imigração, café, entrevista (salvar).
3. **Teste**: "Qual você diria?" A/B por tela, gabarito no fim (comentar).
4. **Expectativa × realidade** em cenas de Batata City.
5. **Manual do legendado**: situações que só quem entende e não fala vive (enviar).
6. **Comparação de situações** (nunca de marca sem o [19](19-marca-comparacao-e-lei.md)): "Estudar a frase × ensaiar a frase".

## 3. Imagem única
Um personagem grande, uma fala em balão, um texto. Se precisar ler duas vezes, é carrossel ou não é post.

## 4. Stories
- Enquete de duas opções ligada ao Reel do dia.
- Quiz de 1 pergunta com resposta certa e explicação de uma linha.
- Caixa de pergunta "qual situação te trava?" → vira roteiro.
- Área segura: ~14% no topo e ~20% embaixo livres de texto.

## 5. Legibilidade e marca
Ver [20](20-design-e-tipografia.md). Elenco e Tato canônicos, vetor chapado, cenário rico, mesmas cores. Nada de foto de banco, mockup inventado, gradiente genérico, emoji como ícone.

## 6. `post.json` e verificação

```json
{
  "type": "carrossel",
  "funil": "meio",
  "acao": "salvar",
  "canvas": {"w": 1080, "h": 1350},
  "idea": {"send_target": "pra quem tá indo viajar", "pain_or_desire": "branco na imigração"},
  "slides": [
    {"visual": "Priscila no balcão, sobrancelha levantada",
     "texts": [{"text": "O agente fez a 2ª pergunta", "size_px": 96, "color": "#14241C", "bg": "#FFFDF7", "x": 80, "y": 120, "w": 920, "h": 260}]}
  ],
  "captions": {"first_line": "A primeira pergunta você decorou. E a segunda?", "body": "Salva antes da viagem."},
  "alt_text": "Carrossel com perguntas de imigração em inglês e como responder",
  "meta": {"ai_image": false, "origem": "original"}
}
```

Modelo completo em [templates/post.json](../../templates/post.json). Rode:

```bash
python scripts/post-lint.py post.json
```

O lint checa leitura no celular, contraste, margens, capa, legenda, claims, público e concorrente. Depois: ver a capa em 25% do tamanho e passar pelo júri do [21](21-avaliacao-de-qualidade.md).
