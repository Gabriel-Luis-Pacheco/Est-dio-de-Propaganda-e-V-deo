---
name: v8-publica-video
description: "V8 pública (user's V8, 2026-10-20/21) — v8-publica/ director + real-UI stage renderer, 11 MP4s, final TTS voices (authorized 10-21), render/determinism/audio traps"
metadata:
  node_type: memory
  type: project
  originSessionId: ad6edd39-8ccb-4fa4-907f-35231b1f7cf0
  modified: 2026-10-27T00:54:13.817Z
---

Built 2026-10-20/21 from `batatalk-launch-video/PROMPT-CLAUDE-CODE-V8.md`. In the user's numbering this is the **V8 pública** (separate from code-name v8 = user's V7, see [[launch-video-pipeline]]).

**Where things are:**
- Code: `batatalk-launch-video/v8-publica/`.
- Deliverables: `entrega/v8-publica/` (family page `index.html`, MANIFEST.json, posters/, contato/, stems/).
- Landing demo: `v8-publica/preview.html`.

**How it works:** one director (`src/cuts/director.js`, a SPECS entry per cut) drives the REAL practice UI (`stage.html` iframe, practice-v2 at 1280×880 / 390×693), the canonical Tato motor and the Sora/Evelyn/Priya rig. Full queue: `bash v8-publica/tools/render-all.sh 30`, about 50 s per 2-s chunk, ~1 h 15 for the family.

**Status:** the user authorized paid TTS on 10-21 ("autorizo TTS", cap US$ 0,10).
- `tools/voice-final.mjs` uses gpt-4o-mini-tts with cast marin/ash/sage/coral/cedar, 3 takes per line, Whisper per take; it cost about US$ 0.055.
- Picks are in `audio/voices/final/picks.json`.
- "Vozes geradas por IA" appears on every end card (OpenAI policy).
- Nobody has listened yet; human listening is the last gate.
- **Delivered 10-21 ~19:30:** 11 MP4s, QC PASS, black-scan 0, determinism PASS on the final sources, player test PASS, MANIFEST 11/11.
- Only the end-card holds still trip the freeze detector, and they are intentional.
- Late fixes were T12 (transparent corners), honesty labels sized for phones, landing drift plus map zoom, and an ad C push from frame 0.

Traps:
- **`render.mjs` hash scope:** it hashes every .js/.mjs/.css/.html/.json/.wav under v8-publica except tools/, review/ and audio/out. Export timelines BEFORE rendering, and never edit sources or `preview.html` mid-queue (the render aborts on purpose).
- **Stale stage content:** anything visible but not repainted each frame keeps stale content in chunked renders. Check with `tools/verify-determinism.mjs`, which saves a crop of the divergence, and `tools/diff-history.mjs --pre`.
- **Intermittent black corners / unclipped iframes** after big scale jumps (headless, --disable-gpu). The fix combines:
  - `clip-path` on the iframe itself;
  - transparent clip containers;
  - a WARMUP capture (8×8, discarded) before every real capture (`tools/chrome.mjs`).

  Do NOT use `--run-all-compositor-stages-before-draw`: it makes the iframe lag one frame.
- **Transparent corners (T12, 10-21):** with no GPU, Chromium treats an opaque stage iframe as covering its whole rect. It culls the background behind it, so rounded corners come out transparent, which turns black in the MP4 after `removeAlpha`. This hit every 9:16, including the full-bleed opening.
  - Fix: `opacity: .999` on `.window iframe, .screen iframe`.
  - **Determinism PASS cannot see this**, because the defect repeats identically. Run `tools/alpha-scan.mjs --all` before rendering and `tools/black-scan.mjs` on the MP4s (the palette has no pure black).
- **Motion blur:** fixed 4–6 samples looked stepped on whips. `blurPx` gives samples proportional to the on-screen trail (~5 px each, max 32).
- **Help open/close:** the app sets `--dock-h` on every sync, so the film must too, plus a 0.32 s slide (`dockDelta`).
- **Audio:** synthetic sfx with step onsets give +3 dB inter-sample peaks, so use 2 ms ramps and a true-peak loop with the WAV target at −2.0 dBTP.
- **Ads A/B/C:** the body is adA's render. Hooks must land on `bodyCam(H)` and finish the "Uh…" before H (`tools/ad-seam.mjs`).
- **Real voices are longer than rehearsal ones:** tighten pauses and holds, never stretch the voices (briefing §9).
- **Product finding (not changed):** on ≤720 px the help button shows only "?" while the guide says "toque em 'Preciso de ajuda'".

**TikTok follow-ups (10-26):** quiz (`quiz.js`), quiz rápido (`quiz2.js`) and the **Mina creator vlog** (`creator.js` + `room.js`, ~45 s, Mina's voice = nova at 1.1× via `tools/voice-fast.mjs`, cut on breaths with `AudioList.clip`). Downloads folder `BataTalk-TikTok-21-videos/00_*` holds mp4 + `legenda-e-hashtags.txt` per video. TTS spend so far ≈ US$ 0.082 of the 0.10 cap. Creator-cut traps:
- `tatoFigure()` is HTML (bare `data-tato-rig` attributes): add `=""` before using it inside an SVG-as-image, or decode fails with EncodingError.
- SVG as `<img>` can't load web fonts: draw text on the canvas after rasterizing.
- Whisper word times are wrong on these takes (short words get zero length): align words by syllables inside the energy spans.
- The app's question line sits at the top of the stage (y 74–162 in 390×693); crop the card from there, not from the NPC.
- Use `V8P_HASH_SCOPE=film` while another session edits the app root.
- **Bar skit (10-26, `bar.js` + `bar-room.js`):** Priya + June (cast) in a bar, Gen Z humor ("the book is on the table" + 6º ano flashback). The user raised the TTS cap to US$ 0.20 total; spend ≈ US$ 0.11. Rig trap: in 'q34'/'q34r' view the arm on the side opposite the gaze is drawn BEHIND the body, so props go in the front hand. Non-alcoholic drinks on purpose.

**Why:** re-renders, take swaps and edits will hit these again. **How to apply:** read `v8-publica/PROGRESSO.md` and `RELATORIO-QA.md` §8 (take-swap steps) before touching the film.
