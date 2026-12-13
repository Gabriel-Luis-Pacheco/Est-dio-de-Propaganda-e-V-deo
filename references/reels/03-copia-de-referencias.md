# 03 — Copiar referências sem copiar o conteúdo

**Regra do fundador (LICOES.md):** quando ele pede para copiar uma referência, **não reinvente**. Copie o formato exato (enquadramento, ritmo, mecânica, tipo de som) e troque só o conteúdo por coisas do BataTalk. Antes de copiar, compare com o original e copie também o que nós não temos (mãos reais, objeto físico, jump cut, zoom no rosto, som real).

Esta etapa é a diferença entre "um Reel parecido" e "um Reel que funciona porque segue uma mecânica que já funcionou". Não substitui a ideia; pode ser o primeiro passo dela.

## 1. Escolher a referência

- Prefira referências com **mecânica identificável** (um gancho, uma escalada, um loop) a referências só bonitas.
- Olhe a conta inteira, não um vídeo: um campeão isolado pode ser sorte.
- Anote o alcance e a taxa de envio quando estiver disponível (ex.: `@zezeu_animatics`, 1,4–3,0% de envios por view, contra 0–0,18% da nossa conta). Sem número, a referência vale só pela mecânica.
- Referências de terceiros: estude, não republique. Não suba o vídeo original, não use a trilha, não copie personagem, slogan ou frame.

## 2. Fazer o teardown (template: [templates/reel-teardown.md](../../templates/reel-teardown.md))

Medir no arquivo, não de memória:

1. Duração total e número de cortes (com `scripts/reel-qa.py --cuts`, quando tiver o MP4).
2. Timecodes de: gancho (0–2 s), primeiro corte, segundo gancho, payoff, loop/final.
3. Estímulos por janela de 5 s: corte, zoom, texto, SFX, troca de personagem, música.
4. Fala: quantas palavras, quando começa, se há narrador contínuo ou fala em blocos.
5. Texto na tela: quando aparece, tamanho, cor, posição, quantas palavras por vez.
6. Legenda e CTA: primeira linha, pedido de envio, pergunta fixada.
7. Final: loop por imagem, por fala ou por pergunta.

## 3. Comparar com o nosso rascunho

Monte duas colunas (referência × BataTalk) e marque cada linha: **igual**, **diferente, mas equivalente** ou **falta**. Só as linhas "falta" entram no roteiro. O exemplo real da conta: nosso campeão copiou o "E se", mas não a narração contínua nem a montagem de abertura das melhores cenas nos primeiros 4 s. Esse foi o "falta" que faltou.

## 4. Transplantar

- Mantenha **os mesmos tempos** (±0,3 s) nos beats-chave: gancho, segundo gancho, payoff e final. A mecânica está no tempo.
- Troque só o conteúdo: personagens, cenário, piada e fala.
- Escreva o `reel.json` com a referência ao lado e rode `scripts/reel-lint.py`.
- Registre no teardown o que foi copiado e o que foi trocado. Isso vira o histórico do formato.

## 5. Limites

- Não copie áudio, frames, personagens, marca ou texto de terceiros.
- Não use referência cujo direito não podemos confirmar. Vídeo com marca d'água de outra plataforma perde alcance (2026).
- Não tire conclusão de uma referência com um único vídeo. O sinal é a conta, não o vídeo.
- Conteúdo com IA realista precisa de rótulo e não pode imitar pessoa real sem consentimento.
- Se a referência usa uma técnica que exige um equipamento que não temos (câmera de celular real, cenário físico), a alternativa é o equivalente vetorial documentado no teardown. Não finja que é a mesma coisa.

## 6. Aprender sem copiar

Quando não há referência, o aprendizado ainda vale: o teardown de **nossos** vídeos (com `reel-qa.py --cuts` e a ficha de [09](09-medicao-e-aprendizado.md)) mostra quais beats seguraram a audiência. Esse é o acervo que a skill deve crescer.
