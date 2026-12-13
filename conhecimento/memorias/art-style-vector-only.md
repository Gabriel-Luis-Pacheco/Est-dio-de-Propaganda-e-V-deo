---
name: art-style-vector-only
description: Founder decision 2026-10-16 — one art style for the whole product (flat vector); the painted Café Central was removed from landing and app
metadata:
  node_type: memory
  type: feedback
  originSessionId: 41492046-ee6b-442c-a68c-7eb576f87e93
  modified: 2026-10-16T11:49:47.160Z
---

On 2026-10-16 the founder said: "ou vc usa uma arte para todos ou usa vetorial para todos, acho q vetorial é melhor, nem pq deixar essa diferença". The Café Central painting (`assets/interiors/cafe-central-v2.webp`) was the only raster place. It was replaced in the landing AND the app (onboarding and practice room) by vector layers generated in `qa/scene-art.mjs` (`assets/interiors/cafe-central-{back,front}.svg`, plus `checkin-*` and `cafe-central-facade.svg`). The vector layers keep the painting's geometry: 1536×1024, counter top at 71%, resident centred. That way `place-illustration.js` swaps the file without touching resident CSS.

**Why:** the Design OS V6.1 autopsy rejected the previous landing for mixing painted café, flat cast, cartoon map and gradient Tato. The app's canon is vector (24 rooms in world-scenes.js, 14 city panoramas, the rig). The founder prefers vector.

**How to apply:**
- Never reintroduce paintings, photos or AI raster scenes (including `assets/experience-next/world-atlas.png`) on brand surfaces. New places get vector art in the world-scenes palette.
- The Tato (`tatoFigure`) is the one deliberate exception with volume, because he is the guide. Residents stay flat ([[character-universe]], [[city-art-direction]]).
- Art SVGs have no `<text>` (as `<img>` they cannot load the page font). Readable signs go in HTML on top.
- Related: [[landing-aqui-voce-fala]].
