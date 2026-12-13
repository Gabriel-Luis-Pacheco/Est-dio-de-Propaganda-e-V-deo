---
name: film-deu-branco-2026-11-17
description: "LP film \"Deu branco\" (11-17) replaces \"O Nó\": own HTML film driving the app's real rigs on a virtual clock; folder batatalk-launch-video/film-deu-branco; founder demands cinematic, not slides"
metadata:
  node_type: memory
  type: project
  originSessionId: e31f3fed-048c-48a2-9611-42600a71d3e8
  modified: 2026-11-17T10:31:14.100Z
---

On 2026-11-16/17 the founder called the LP film "O Nó" outdated and amateur and asked for the best possible motion, "totalmente do zero", cinematic ("não passamento de slides"), using the three skill repos (Best-Designer-in-the-World.-, skill-propaganda-batatalk, skill-ceo), OpenAI voices (authorized), then replace on the LP and deploy to prod.

**Concept:** "Deu branco" taken literally — the café bleaches to paper white when you freeze (Vertigo dolly zoom, tape-stop, heartbeat), each rung of Tato's real help ladder returns a ring of colour and an instrument, "please" snaps the world back (V→I), then an endless zoom café → shop window → Batata City → map of 14 cities with a light running the trail → green end card with the batata-balão logo drawn stroke by stroke. SPEC.md has the study table and timeline.

**Pipeline (batatalk-launch-video/film-deu-branco/):** index.html + film.js (one page, `window.__film.seek(t)`), cues.js shared by picture and sound, serve.mjs maps /site and /assets to `.worktrees/logo` (the site), voices.mjs (gpt-audio-1.5: Kenji=echo, Tato=cedar, aluna=marin; ≈US$0.03–0.06), prep-voices.mjs → voices.json (words + mouth envelope), score.mjs (own synthesis, DSP copied from audio/synth8.js), render.mjs (3 subframes/frame → tmix motion blur), package.mjs (loudnorm −16 LUFS, LP encodes < 2.5 MB, posters), frames.mjs/zoom.mjs/sheet.sh for review.

**How to apply / traps:**
- Virtual clock in index.html head: fake rAF queue + performance.now + seeded Math.random + fake IntersectionObserver; simTo() steps 1/240 s and flushes rAF, so cast-live.js and tato-motion.js run unmodified and deterministic. Pre-roll from −0.6 s or the rig isn't drawn on frame 0.
- Playwright `waitForFunction` polls with rAF by default → hangs with the fake rAF; use `polling: 250`.
- Git Bash rewrites "/path" args → `MSYS_NO_PATHCONV=1`. Use `channel: 'msedge'` (playwright's bundled chrome missing). ffmpeg on Windows has no `-pattern_type glob` → concat list.
- Bubble tail `::after` must be `z-index:-1` with `isolation:isolate` or it covers letters.
- App CSS animations (city-alive.css) are driven deterministically by pausing `document.getAnimations()` and setting currentTime per frame.
- Founder rejects slide-like UI popping; wants camera language (dolly zoom, rack focus, bokeh, roll, motion blur) and every element embedded in the world.

Related: [[lp-v10-consciente-2026-11-11]], [[v8-publica-video]], [[animation-calm-motion]], [[lp-live-cast-2026-11-16]], [[logo-batata-balao-2026-11-16]].
