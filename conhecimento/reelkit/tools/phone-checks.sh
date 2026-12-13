#!/usr/bin/env bash
# §10 do briefing sobre os MP4 9:16 ENTREGUES: zonas de interface das plataformas e leitura a
# 360/390 px nos momentos de texto decisivo de cada corte (tempos da linha do tempo final).
#   bash v8-publica/tools/phone-checks.sh   (a partir de batatalk-launch-video/)
set -u
E=entrega/v8-publica
S="node v8-publica/tools/safezone-check.mjs"
$S $E/V8_PUBLICA_SOCIAL_9x16.mp4  --t 1.0,4.0,5.6,7.2,9.3,10.6,12.6,15.5
$S $E/V8_PUBLICA_AD_A_9x16.mp4    --t 2.5,5.3,7.9,10.2,12.4,14.4,17.0
$S $E/V8_PUBLICA_AD_B_9x16.mp4    --t 0.0,1.0,2.5,3.6
$S $E/V8_PUBLICA_AD_C_9x16.mp4    --t 1.2,2.9,3.5
$S $E/V8_PUBLICA_MASTER_9x16.mp4  --t 2.5,4.5,6.6,9.0,11.4,13.2,15.6,18.5,23.5,28.5
$S $E/V8_PUBLICA_LANDING_9x16.mp4 --t 0.5,3.0,5.0,7.6,10.2,12.6,15.0,17.5,21.0,25.5
$S $E/V8_PUBLICA_BUMPER_9x16.mp4  --t 1.2,3.0,5.5
