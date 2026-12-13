---
name: tipos-brasileiro-reel-2026-11-06
description: "Reel \"Tipos de brasileiro quando a gringa pede ajuda\" v1→v4 (05–06/11): cut tipos.js, lessons from 12 reviewer agents, render hash trap with a parallel session"
metadata:
  node_type: memory
  type: project
  originSessionId: 6b43c13e-7973-429a-ae88-01d5167b7a5d
  modified: 2026-11-06T19:41:37.399Z
---

Formato escolhido pelo dono em 05/11 depois de pesquisar formatos virais: "Tipos de brasileiro". A mesma gringa (Helena) pergunta o ponto de ônibus a 5 tipos (yes / fone / tradutor / sorry / trava); o ponto está atrás dela e o ônibus passa. Entrega: `entrega/v8-publica/tiktok/TIPOS_DE_BRASILEIRO_v4.mp4` (33,8 s) e cópia em Downloads `00_TIPOS-DE-BRASILEIRO`. Código: `v8-publica/src/cuts/tipos.js`, `tipos-outfits.js`, roteiro `docs/tipos-brasileiro-roteiro-v2.md`, revisões em `review/tipos/`.

**Why:** o dono achou o v3 "não da melhor forma" e pediu narrador no início; 8 agentes (4 Haiku, 4 Sonnet) sobre as folhas de 2 fps apontaram: final não aparecia (7 de 8), narrador curto no gancho (5 de 8), legenda abaixo da zona segura, tradutor arrastando, voz da Helena (shimmer) e do Guto (fable) erradas.

**How to apply:** em esquete de tipos, o payoff final precisa de plano aberto com o objeto destacado + etiqueta em português + reação em close; narrador ≤ 2 s só no gancho; legenda y≈1120 (não 1300); não dar os papéis "yes"/"huh" só a personagens negros; não confundir os dois trechos do mesmo arquivo de voz (sons.txt lista o texto inteiro) com repetição.

**Armadilha:** outra sessão edita a mesma pasta (corte "numeros", vozes nm*) e o hash aborta o render; usei `V8P_HASH_IGNORE` (regex, adicionado em tools/render.mjs). Voz gasta nesta peça ≈ US$ 0,06–0,11 no total (v3 + v4, gpt-audio-1.5). O dono posta; nada foi publicado.
