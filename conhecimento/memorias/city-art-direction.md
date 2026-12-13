---
name: city-art-direction
description: "Founder's art direction for the 7 BataTalk city panoramas — human residents, Tato hidden in every city, one time-of-day per city"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 9fc9cec3-3ef2-47f3-ba15-1bccac34511f
  modified: 2026-09-15T14:13:37.585Z
---

City residents stay **human** (varied skin tones/hair). On 2026-09-14 I started turning them into "potato townsfolk" and the founder redirected: "não quero moradores batata, quero humanos mesmo".

Tato must appear in **every** city as an easter egg (`tatoCameo(id)` in world-cities.js): TaTotorial = outside his own house, waving (the only visible one); the others are small hidden cameos (Batata City rooftop, Fritópolis swim ring, Neon Purê cinema poster, airport control tower, Campus Valley balloon basket, Workshire window-washer gondola).

City screen layout (2026-09-15): the founder rejected title/selector in separate bars above/below the art ("a cidade ficou pequena e distante"). The city must fill the screen with a close camera (per-city `--city-zoom`, drag to pan both axes, first view frames every place), and the title + city selector float over it as small glass pills. Another tool (Codex) once rewrote this back to "controls in their own bands" mid-task; check file mtimes before assuming the layout is still floating.

Implemented 2026-09-22 (city-alive.css, "Câmera imersiva"): desktop map = full viewport height, art sized `width:max(100cqw,100cqh*20/11)` (keeps 20:11 so % pins stay glued), drag/scroll to pan; ≤1100px = title row, camera (`--city-cam-h`), dock, then a 2-line place list. `qa/verify-city-visuals.mjs` now encodes this contract. Every POI anchor (CITY_ANCHORS in city-experience.js) must sit on the building it names — check with `node qa/city-anchors.mjs <ids>` (draws pins + grid over the art). The landing rail uses JPEG postcards from `qa/render-city-cards.mjs`: re-run it after changing any city art.

**Why:** Tato is the brand's character; the cities are his world, but people there are people.
**How to apply:** when redesigning city art, never replace residents with potatoes; keep/relocate Tato cameos so each city still has exactly one, and don't let POI pins cover them. Each city has its own light: morning (TaTotorial, Batata City), summer afternoon (Fritópolis), night (Neon Purê), golden hour/sunset (Bata Airport, Workshire), afternoon (Campus Valley). Related: [[landing-scroll-perf-rules]], [[qa-harness-gotchas]].
