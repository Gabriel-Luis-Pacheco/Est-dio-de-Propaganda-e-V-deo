#!/usr/bin/env bash
# Fila completa da V8 pública: renders (retomáveis, um navegador por vez) → montagem → QC.
# Rode a partir de batatalk-launch-video/. Antes: linhas do tempo e trilhas prontas
#   node v8-publica/tools/export-timeline.mjs --cut master,social,adA,adB,adC,landing,bumper
#   node v8-publica/audio/score.mjs --cut <corte>   (adB/adC com --gain-from adA)
# Não edite fontes do filme enquanto isto roda: render.mjs para se o hash mudar.
#   bash v8-publica/tools/render-all.sh [fps]   (padrão 30)
set -u
FPS="${1:-30}"
OUT=entrega/v8-publica
R="node v8-publica/tools/render.mjs --fps $FPS"
B="node v8-publica/tools/build.mjs --fps $FPS"
step() { echo; echo "=== $(date +%H:%M:%S) $*"; "$@" || echo "!!! falhou: $*"; }

step $R --cut master  --format 16x9
step $R --cut master  --format 9x16
step $R --cut landing --format 16x9
step $R --cut landing --format 9x16
step $R --cut social  --format 9x16
step $R --cut adA --format 9x16 --to 4
step $R --cut adB --format 9x16 --to 4
step $R --cut adC --format 9x16 --to 4
step $R --cut adA --format 9x16 --from 4
step $R --cut bumper  --format 9x16

step $B --cut master  --format 16x9 --out $OUT/V8_PUBLICA_MASTER_16x9.mp4
step $B --cut master  --format 9x16 --out $OUT/V8_PUBLICA_MASTER_9x16.mp4
step $B --cut landing --format 16x9 --out $OUT/V8_PUBLICA_LANDING_16x9.mp4
step $B --cut landing --format 9x16 --out $OUT/V8_PUBLICA_LANDING_9x16.mp4
step $B --cut landing --format 16x9 --web --out $OUT/V8_PUBLICA_LANDING_WEB_16x9.mp4
step $B --cut landing --format 9x16 --web --out $OUT/V8_PUBLICA_LANDING_WEB_9x16.mp4
step $B --cut social  --format 9x16 --out $OUT/V8_PUBLICA_SOCIAL_9x16.mp4
step $B --cut bumper  --format 9x16 --out $OUT/V8_PUBLICA_BUMPER_9x16.mp4
step node v8-publica/tools/build-ads.mjs --fps $FPS

step node v8-publica/tools/qc.mjs $OUT/V8_PUBLICA_MASTER_16x9.mp4 $OUT/V8_PUBLICA_MASTER_9x16.mp4 $OUT/V8_PUBLICA_SOCIAL_9x16.mp4 $OUT/V8_PUBLICA_AD_A_9x16.mp4 $OUT/V8_PUBLICA_AD_B_9x16.mp4 $OUT/V8_PUBLICA_AD_C_9x16.mp4 $OUT/V8_PUBLICA_LANDING_16x9.mp4 $OUT/V8_PUBLICA_LANDING_9x16.mp4 $OUT/V8_PUBLICA_LANDING_WEB_16x9.mp4 $OUT/V8_PUBLICA_LANDING_WEB_9x16.mp4 $OUT/V8_PUBLICA_BUMPER_9x16.mp4
echo; echo "=== $(date +%H:%M:%S) fim da fila"
