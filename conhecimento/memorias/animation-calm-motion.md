---
name: animation-calm-motion
description: Founder feedback 10-26 — animated characters must not jitter; no per-word/per-syllable body motion
metadata:
  node_type: memory
  type: feedback
  originSessionId: ad6edd39-8ccb-4fa4-907f-35231b1f7cf0
  modified: 2026-10-27T00:24:14.938Z
---

On the Mina creator video (10-26) the user asked "pq a personagem fica tremendo tanto até onde não é necessário?". The jitter came from stacked micro-motions: body bounce driven by the raw 100 Hz voice envelope, a head nod on every word, forearms flipping sign per word, and fast handheld-camera components.

**Why:** the user perceives the stacked per-word motion as nervous shaking, not liveliness.

**How to apply:** in film cuts, drive body motion only from a smoothed voice level (±0.2 s average). Mark only phrase starts with one slow head or hand beat. Keep handheld drift slow (≤4 px, <0.15 Hz). Let lip-sync, cuts and zooms carry the energy. `creator.js` already has the calm version in source, but the delivered MP4 still has the old motion. Related: [[v8-publica-video]].
