#!/usr/bin/env bash
# Renderiza e monta os Reels de 01/12/2026 em sequência (laço de 3 tentativas cada; lê o exit real).
# Uso (da pasta batatalk-launch-video): bash v8-publica/tools/render-reels.sh reuniao cantor serie mae avo cidade
export V8P_HASH_SCOPE=film V8P_HASH_IGNORE='numeros|/nm[A-Z0-9]|\.bak$|/generated/|analyze-voices|/takes/|/_slow/'
declare -A NAME=( [reuniao]=E_SE_REUNIAO_EM_INGLES [cantor]=E_SE_CANTASSE_EM_INGLES [serie]=E_SE_SERIE_SEM_LEGENDA [mae]=E_SE_AUDIO_PRA_MAE [avo]=E_SE_O_VO_APRENDESSE [cidade]=E_SE_CIDADE_SEM_PORTUGUES )
mkdir -p logs entrega/v8-publica/reels-2026-12-01-v2
for c in "$@"; do
  ok=0
  for i in 1 2 3; do
    node v8-publica/tools/render.mjs --cut "$c" --format 9x16 > "logs/render-$c.log" 2>&1; r=$?
    echo "exit $r" >> "logs/render-$c.log"; [ $r -eq 0 ] && ok=1 && break
  done
  if [ $ok -eq 1 ]; then
    node v8-publica/tools/build.mjs --cut "$c" --format 9x16 --fps 60 --out "entrega/v8-publica/reels-2026-12-01-v2/${NAME[$c]}_v2.mp4" > "logs/build-$c.log" 2>&1
    node v8-publica/tools/qc.mjs "entrega/v8-publica/reels-2026-12-01-v2/${NAME[$c]}_v2.mp4" 2>&1 | tail -3 | sed "s/^/[$c] /"
  else
    echo "[$c] RENDER FALHOU"; tail -5 "logs/render-$c.log"
  fi
done
