---
name: reels-seis-2026-12-01
description: 6 Reels "E se você…?" (reelkit) 12-01 — v1 rejected as slow/stiff; v2 pacing recipe (voice atempo 1.18, gap halving, auto jump cuts, per-line camera pulse)
metadata:
  type: project
---

6 Reels (reuniao, cantor, serie, mae, avo, cidade) in `batatalk-launch-video/v8-publica/src/cuts/reel-*.js` on the shared engine `reelkit.js`; ElevenLabs eleven_v3 voices (authorized, ~4.8k chars, `audio/eleven-lines.mjs`, `tools/voice-eleven.mjs`). v1 in `entrega/v8-publica/reels-2026-12-01/` (+ copy in Downloads `00_REELS-2026-12-01`).

**Why v2:** founder 12-01: "pacing, dinâmica, fluidez e vozes muito travado, vozes meio lentas, melhorar tudo". Measured: frames were NOT duplicated; the problem was editorial (0.3–1.1 s dead air between TTS lines, 2–3 s locked shots on one bust, 3 s opening on a static pose).

**v2 recipe (no new TTS spend):** `tools/speed-reel-voices.mjs` atempo 1.18 (originals in `audio/voices/final/_slow/`, then re-run `audio/analyze-voices.mjs`); `put()` divides clip a/b by TEMPO (skips ids ending `f`) and halves gaps >0.15; timeline holds ≥0.4 halved; engine adds per-line camera pulse + tilt, gesture every 3rd word, automatic mid-shot jump-cut zoom (shots >1.9 s), hard cut instead of slow push on opening. Durations 33–37 s → 26–29 s. Renders via `tools/render-reels-v2.sh` to `entrega/v8-publica/reels-2026-12-01-v2/`.

**How to apply:** Founder wants fast; judge pacing by measured gaps + shot lengths, not stills. Add `/_slow/` to V8P_HASH_IGNORE. Audio still unheard by me → say "não aprovado". See [[tipos-brasileiro-reel-2026-11-06]], [[e-se-cam-reel-2026-11-04-v11]].

**Trap (12-01, cost a wrong delivery):** `build.mjs` muxes `audio/out/<cut>/mix.wav`, which ONLY `audio/score.mjs --cut X` writes. After changing voices/timeline run `export-timeline` → `score` → `build`, or the MP4 gets the stale old mix (voices desynced, old gaps). Check by comparing `silencedetect` gaps in the MP4 with `generated/timeline-<cut>.json` voice on/off. Add `/audio/out/` to V8P_HASH_IGNORE. v2 final in `entrega/v8-publica/reels-2026-12-01-v2/` (+ Downloads `00_REELS-2026-12-01-v2`).
