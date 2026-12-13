---
name: e-se-cam-reel-2026-11-03
description: "Reel \"E se o Cam treinasse inglês todo dia?\" (formato E se…? / dia 1-10-100-1000-10.000): regras do dono, arquivos, vozes, armadilhas"
metadata:
  node_type: memory
  type: project
  originSessionId: 6b43c13e-7973-429a-ae88-01d5167b7a5d
  modified: 2026-11-03T20:33:02.027Z
---

Pedido do dono (03/11): um Reel viral/engraçado para engajar o PERFIL (não divulgar o BataTalk: sem URL, preço, "comece grátis"), no formato dos vídeos "E se…?" (@rmhkaiser telecinese 82 s 2D chapado; @esev0ce treino dia 1/30/90/180/360 47 s; @lunarcheeseee 3D POV com contador). Personagem baixa um app de inglês e vê os impactos em dias 1, 10, 100, 1000 (+10.000).

**Regras do dono**: estilo Gumball (o Cam, 26 anos, NÃO envelhece; mesmo corpo/casa em todos os dias); animação própria mais fluida que as poses do app (mola, antecipação, passos, pulo com squash); cenários, roupas e tudo "bem feito"; ZERO erros (mão atravessando objeto, peça flutuando); vozes "as melhores" (gpt-audio-1.5, sem teto fixo); NÃO usar meu ícone de batatinha: usar `assets/batatalk-mascot.png` (batata com bandeira dos EUA no fundo amarelo, é o ícone do app); evitar "For here or to go" (roteiro do café foi descartado); roteiro aprovado só depois de revisão piada por piada.

**Arquivos** (batatalk-launch-video/v8-publica): `src/cuts/dias.js` (atuação, câmera, montagem; registrado em film.js como `dias`), `dias-scenes.js` (cenários), `dias-outfits.js` (figurinos: moletom com batatinha, banho, pijama, turista florido, robe da vizinha), roteiros em `docs/roteiro-dias-v3…v5.md`, pesquisa em `docs/pesquisa-e-se-reels.md`, legenda em `docs/legenda-dias.txt`. Vozes `cam*` em `audio/voices/final` (picks.json), geradas por `tools/voice-audio.mjs` (CAMLINES); gasto ≈ US$ 0,09–0,17 + ≈ 0,04–0,09 do café descartado.

**Armadilhas aprendidas**: acessórios de cabeça (touca, chapéu, bobes, lágrimas, suor) têm que ser `head.over`/`pose.headOver` do rig, nunca DOM solto (descolam); objeto na mão = prop do rig com `front:true`; câmera nunca pode passar da borda do mundo do cenário (faixa preta); personagens vizinhos com pose de braços cruzados se atravessam; `write` falha se o arquivo mudou no disco (Read antes); heredoc com aspas quebra no bash (usar Write + node).
Veja [[landing-aqui-voce-fala]] só como contraste: este vídeo é de perfil, não de venda.

**v2 (11-04):** E_SE_O_CAM_TREINASSE_INGLES_v2.mp4 (55.5 s) delivered; fix22–25 in scratchpad (pin() text, overlay cards, banner, 'dias' music section, diasAmbience, new SFX). Self-audit open issues: music from Dia 10 on only ~4 dB under voice (stem −21 vs voice −26 pre-duck; duck floor −7 dB), hook music almost silent, water ambience ≈ voice level; motion-blur double image on the hop ~12.9 s; "!" behind DIA chip 36.5 s; Copa walk not shown; Nia looks worried at the laugh; still 55 s (research says 21–34). render.mjs can die with EBUSY on a .part.mkv — rerun resumes cached chunks; check log for "exit 0" not the echo.

**v10 (11-04):** new cut `dias10` (src/cuts/dias10.js + dias10-scenes.js toilet/floors cross-section; veraPJ/betoStreet in dias-outfits) after 4 critique rounds (Haiku ×17, Sonnet ×14; docs/roteiro-dias-v6.md, v9.md). No narrator; axis "quem escuta"; app names Caio/Vera/Nina/Marcos/Beto with app TTS voices (ballad/coral/nova/onyx/ash; app = alloy). 12 dz* lines generated (≈US$0.03–0.06). score.mjs: 'dias' music accepts q.stages + q.gain; diasAmbience a.gain; new SFX flush. Rig arms: NEGATIVE forearm angle crosses the body, positive points outward. Camera clamp at world edges blocks framing near the top/bottom — give the world headroom (floors world is 2700 tall) or shrink the character. Post text in docs/legenda-dias10.txt.
