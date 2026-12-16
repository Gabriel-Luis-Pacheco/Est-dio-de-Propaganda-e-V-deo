# 10 — Sessão 10–13/12/2026: copiar formatos de referência e entregar 12 vídeos

Registro do que foi decidido, feito e aprendido nesta sessão. Complementa 01–09 (que já trazem as regras gerais).

## Pedido do fundador (em ordem)
1. "NÃO REINVENTA, FAZ DO JEITO QUE ELES FIZERAM, SÓ QUE COM AS COISAS DO BATATALK." Copiar o formato de 5 links de Instagram de referência, trocando só o conteúdo.
2. Os vídeos ficaram ruins. Pediu melhora completa: hook, pacing, dinâmica, fluidez, animações, design, som, movimentos. Antes de mexer, comparar com o original e copiar o que eles têm e nós não.
3. Para o cartão (vídeo 23): "USA O BARULHO DO APROVADO DO APPLE!" Depois: "PESQUISA NA WEB O .MP3 DO SOM E COLOCA AÍ. É SIMPLES!" Resultado: mp3 real de MyInstants, ver abaixo.
4. "JUNTA TODOS VIDEOS FEITOS E REENVIA. JA COM TODAS MELHORES LEGENDAS PRONTAS. MELHORES MESMO, FOCO EM ENGAJAR E DIVULGAR." Resultado: 12 MP4 + `reels-5-novos-2026-12-10/LEGENDAS-FINAIS.txt`.

## O que foi entregue
- Vídeos 12–17 e 20–25 (formatos de referência copiados). Vídeos 18 e 19 ficaram de fora por rejeição do fundador. O vídeo 24 (z23) não foi alterado nesta rodada.
- **z21 "So do I" (vídeo 22):** 9,6 s. Mão segura uma folha; dedo vira 7 abas lilás com verso e sombra, em `FLIP=[0.75,2.05,3.25,4.4,5.5,6.55,7.6]`. Fonte manuscrita (`'Ink Free','Segoe Print'`, 62 px), FLAP_W=330. Título "Dá pra concordar sem dizer 'Me too'? 🤔" em titleY 230. Som: música `dias` a 0,26 + toque e papel por virada. Problema corrigido: texto sobrepunha as abas → fonte e largura reduzidas.
- **z22 cartão (vídeo 23):** plano com `f2: FR('sala','yasmin',1.95,540,1010)` e `shakes: TAPS.slice(-5)`. Som de aprovação: mp3 real (`apple-pay-original.mp3`, 28 KB, 1,75 s), cortado para `apple-pay.wav` (48 kHz mono, 0,08–1,05 s, com fade). Ligado em `audio/score.mjs` como `pay`.
- **z24 mesa (vídeo 25):** cena única de mesa (`officeSVG` + `deskFrontSVG`) com jump cuts: W→C1 em `S.y1.at+1.6` (zoom 2,15→2,3), volta a W com shake em `S.y2.at-0.05`, depois C2 (zoom 2,6) com shake em `S.y3.at+2.85`. Título fixo em titleY 1220.

## Legendas (LEGENDAS-FINAIS)
Cada legenda tem: linha de situação, "manda para uma pessoa", comentário de um toque, plug leve do BataTalk, 4 hashtags incluindo **#batatalk** (corrige o erro #batatatalk), e pergunta fixada com duas opções.
Guia de postagem: 1 por dia, 18–21 h, rótulo de IA ligado. O dono posta.

## Técnica de render e QC (valores usados)
- Stills: `export V8P_HASH_SCOPE=film && node v8-publica/tools/stills.mjs --cut zNN --format 9x16 <tempos> --out logs/<dir>`, depois `bash logs/sheet.sh`.
- Render: `export V8P_HASH_SCOPE=film OUT="entrega/v8-publica/reels-5-novos-2026-12-10"; bash v8-publica/tools/render-reels-z.sh zNN` (em segundo plano). Linhas de QC: "PASS…" ou "preto/congelado/silêncio".
- Loudness: z21 reprovou (baixo). Normalizado com `ffmpeg -c:v copy -af loudnorm=I=-16:TP=-2.5:LRA=11`; final −16,9 LUFS, −1,7 dBTP.
- SFX com WAV real em `score.mjs`: `readWav(require_(path.join(root,…)))`, root = v8-publica, SR = 48000, `resample` disponível.
- Opções de plano no reelkit: `f`, `f2`, `lin`, `shake`, `shakes`, `bump`, `amp`, `noSplit`; `FR(scene, key, s, ex, ey)` para enquadramento.
- Confirmação feita: a folha de 2 fps do z21 ficou correta. **O áudio não foi ouvido**; foi medido (loudness, pico, silêncio). Dizer isso sempre.

## Erros desta sessão e correções
- `Write` recusado ("modified since read"): ler o arquivo antes de editar.
- Texto sobre as abas (z21): fonte e largura menores.
- Loudness baixo (z21): normalizar com ffmpeg.
- Chime sintetizado rejeitado: trocado por som real.

## Sons de terceiros: decisão
`apple-pay-original.mp3` e `apple-pay.wav` são de MyInstants, sem licença clara. **Não estão no repositório.** Se for usar em publicação, confirmar direitos ou trocar por som licenciado (ver `PROVENIENCIA-E-LICENCAS.md`).

## Pendências declaradas
- Vídeo 12 (z11): correção do pisão não foi re-renderizada.
- Vídeos 18 e 19: fora por rejeição.
- Vídeo 24 (z23): não melhorado nesta rodada.
- Nada foi publicado. O dono posta.

## Regras reforçadas nesta sessão
- Nada pago (ElevenLabs: créditos do plano são aceitos; reportar caracteres gastos).
- Nunca imprimir `.env`; chaves só via `node --env-file=../.env`.
- Nunca publicar, impulsionar nem comentar; Instagram e TikTok são somente leitura. Nunca digitar senha.
- Não inventar métricas. Não sobrescrever entregas antigas.
- Decidir em vez de perguntar; só gasto e ação irreversível pedem OK.
