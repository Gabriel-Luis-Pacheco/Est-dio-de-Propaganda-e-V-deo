# 04 — Ritmo, montagem e movimento

## Diagnóstico que o fundador deu ("muito travado, vozes lentas")
Medido: os quadros não estavam duplicados. O problema era editorial — 0,3–1,1 s de ar morto entre falas TTS, planos de 2–3 s travados num busto, abertura de 3 s numa pose estática. **Julgue ritmo por gaps medidos e duração de plano, não por stills.**

## Receita v2 (sem gastar voz nova)
- Vozes aceleradas com `atempo 1.18` (originais guardados em `_slow/`); narração "Nessa cidade" usa 1.12.
- Gaps > 0,15 s reduzidos à metade; holds ≥ 0,4 s também.
- Pulso de câmera + leve tilt a cada fala; gesto a cada ~3 palavras (sem tremedeira).
- **Jump-cut automático** no meio de planos > 1,9 s (zoom de corte).
- Abertura com corte seco, não push lento.
- Resultado: 33–37 s → 26–29 s.

## Regras de retenção (TikTok/Reels)
- Cold open com a punchline/beat mais engraçado.
- Estímulo novo a cada 2–4 s; nada de silêncio > 0,5 s; não cortar demais — reação precisa segurar.
- Loop: última fala prepara a primeira; último quadro = primeiro.
- Tag-a-friend + comentário fixado com opções concretas.
- Medir no app: retenção em 3 s, tempo médio, conclusão, rewatches. Baseline do manual `roteiro` (Dia 1): 35,8% de pulo; retenção 68% em 3 s / 52% em 5 s.

## Movimento de personagem (feedback "por que fica tremendo?")
- Corpo dirigido só pelo nível de voz **suavizado** (média ±0,2 s).
- Uma batida lenta de cabeça/mão só no início de frase.
- Câmera na mão: deriva ≤ 4 px, < 0,15 Hz.
- Energia vem de lip sync, cortes e zooms — não de micro-movimento por palavra.
- Mas: personagem precisa **agir com intenção** (andar até o outro, pisar no pé, reagir FURIOSO em close). Poses rígidas e bustos parados são rejeitados.

## Câmera e enquadramento
- Close para reação e piada física (ex.: pisão em close `f:{s:1.9}` com 💥).
- Personagem grande no quadro (referência Any Malu: close de selfie).
- Câmera nunca passa da borda do mundo do cenário (faixa preta); dê margem ao mundo.
- Payoff em plano aberto com o objeto destacado + reação em close.

## Texto na tela
- Título curto no topo, some antes da pergunta (a pergunta espera o fade do título).
- Legenda karaokê 2–3 palavras, palavra ativa colorida, terço inferior, dentro da zona segura (y≈1120 em 1920).
- Onomatopeia/explosão de texto quando a referência usa ("faz igual eles").
- Tradução PT como linha grande amarela quando a fala é em inglês (`transBig`).
- Nada cobre rosto, cabeçalho de UI ou marca.

## QA antes de entregar
- Folha de contato 2 fps do MP4 final + stills nos beats.
- `silencedetect`/scan de preto/congelado; h264/bt709/aac; loudness −16 LUFS / −2 dBTP.
- Checar: rosto coberto, legenda fora da zona segura, personagem cortado na borda, quadro preto/magenta, mão atravessando objeto, peça flutuando.
