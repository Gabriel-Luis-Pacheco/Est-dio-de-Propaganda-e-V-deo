#!/usr/bin/env bash
# Reels z1–z10 de 09/12/2026: timeline → trilha → render (3 tentativas, lê exit) → build → QC.
export V8P_HASH_SCOPE=film V8P_HASH_IGNORE='numeros|/nm[A-Z0-9]|\.bak$|/generated/|analyze-voices|/takes/|/_slow/|/audio/out/'
declare -A NAME=( [z1]=01_ENTREVISTA_INGLES_FLUENTE [z2]=02_VO_NA_IMIGRACAO [z3]=03_PRIMO_DO_INTERCAMBIO [z4]=04_PAI_E_O_GPS [z5]=05_ATENDENTE_SO_YES [z6]=06_CRUSH_COM_TRADUTOR [z7]=07_TIO_DO_APP [z8]=08_GAMER_E_A_MAE [z9]=09_MAE_VS_ALEXA [z10]=10_SOBRINHO_EMBAIXO_DA_MESA [ceia]=11_FALA_UM_NEGOCINHO_EM_INGLES [z11]=12_JA_PENSO_EM_INGLES [z12]=13_GRINGO_FALOU_OBRIGADO [z13]=14_SOU_DO_BRASIL [z14]=15_EMBROMATION_NO_CARRO [z15]=16_MAE_E_AS_MARCAS [z16]=17_PREDIO_AS_2H47 [z17]=18_PRECO_DEPENDE_DO_INGLES [z18]=19_ACORDEI_EM_OUTRA_CIDADE [z19]=20_NESSA_CIDADE_NINGUEM_FALA_PORTUGUES [z20]=21_NESSA_CIDADE_ERROU_TOCA_SINO [z21]=22_SO_DO_I_SEM_ME_TOO [z22]=23_COMO_TA_SEU_DEZEMBRO [z23]=24_EXPRESSOES_BRASILEIRAS_FAVORITAS [z24]=25_PORTUGUES_QUESTIONAVEL )
OUT=${OUT:-entrega/v8-publica/reels-10-2026-12-09}
mkdir -p logs "$OUT"
for c in "$@"; do
  node v8-publica/tools/export-timeline.mjs --cut "$c" --format 9x16 > "logs/tl-$c.log" 2>&1
  node v8-publica/audio/score.mjs --cut "$c" > "logs/score-$c.log" 2>&1 || { echo "[$c] SCORE FALHOU"; tail -5 "logs/score-$c.log"; continue; }
  ok=0
  for i in 1 2 3; do
    node v8-publica/tools/render.mjs --cut "$c" --format 9x16 > "logs/render-$c.log" 2>&1; r=$?
    echo "exit $r" >> "logs/render-$c.log"; [ $r -eq 0 ] && ok=1 && break
  done
  if [ $ok -eq 1 ]; then
    node v8-publica/tools/build.mjs --cut "$c" --format 9x16 --fps 60 --out "$OUT/${NAME[$c]}.mp4" > "logs/build-$c.log" 2>&1
    node v8-publica/tools/qc.mjs "$OUT/${NAME[$c]}.mp4" 2>&1 | tail -2 | sed "s/^/[$c] /"
  else
    echo "[$c] RENDER FALHOU"; tail -5 "logs/render-$c.log"
  fi
done
echo FIM
