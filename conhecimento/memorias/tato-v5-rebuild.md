---
name: tato-v5-rebuild
description: "2026-11-12 Tato rebuilt from zero (lying potato, pill eyes, acting body, Pumpy-style 3D turn) — uncommitted on main checkout; founder hates stock \"upright egg potato\""
metadata:
  node_type: memory
  type: project
  originSessionId: 1858160a-b1e0-45dd-88d2-3810cd7e724e
  modified: 2026-11-12T20:43:31.724Z
---

On 2026-11-12 the founder rejected every Tato ("feia, amadora") including my first v3/v4 patches ("silhueta péssima"). The approved process was: study real mascots frame by frame (Duolingo guide via web.archive.org design.duolingo.com/illustration/*, Rive Lily case, Pumpy's public character.js, Clawd), silhouette thumbnails first, independent critique by a subagent, then build.

Result v5 (uncommitted, main checkout): lying slightly-tilted potato; pill eyes ~22% body height; visible brows; same-color nub arms hidden until real gestures; no capsule highlight/random spots/floating emoji marks (only "…" for thinking); `squat` channel; yaw face turn clipped to body; eye shape morphs to ^^; human blink with doubles. Rasters/icons are generated from the rig by a script (scratchpad export5.mjs) — never draw a second Tato. Details + pending list in `.design/characters/07_TATO_REBUILD_PLAN.md`.

Cast v3 (same day): white pill eyes with big off-center pupil (founder vetoed solid black eyes on humans — "possuídos"; black pill eyes are Tato-only), per-character BUILD (legK/torsoW) in character-rig.js, Tato-like form shadow, no neck; character-motion blink/glance eased. LP v10 worktree has uncommitted preview copies of these files.

**Why:** two different Tatos (glossy rig + flat pear webp) and the stock-clipart formula were the root of "amateur".
**How to apply:** any new Tato placement uses tatoFigure/tatoGlyph/TATO_BODY; keep motion calm (qa/verify-tato-motion speed < 900px/s, see [[animation-calm-motion]]); cast redo must follow the same rules ([[character-universe]]). Prod LP lives in worktree lp-v10 ([[lp-v10-consciente-2026-11-11]]) and still has the old Tato.
