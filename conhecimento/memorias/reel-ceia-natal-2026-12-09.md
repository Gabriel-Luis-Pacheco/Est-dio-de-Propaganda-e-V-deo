---
name: reel-ceia-natal-2026-12-09
description: "Reel \"Fala um negocinho em inglês aí\" (ceia de Natal) delivered 12-09 as v2; viral edits from the founder's roteiro manual; reelkit titleY/questionY/transBig options"
metadata:
  node_type: memory
  type: project
  originSessionId: 184380e8-2b99-46a4-a57f-4a4cc749f4e0
  modified: 2026-12-10T00:11:35.979Z
---

Reel ceia (cut `ceia`, v8-publica/src/cuts/reel-ceia.js) delivered 2026-12-09 as entrega/v8-publica/reel-ceia-2026-12-09/FALA_UM_NEGOCINHO_EM_INGLES_v2.mp4 (25.6 s, QC pass). v1 in same folder is superseded (built from a half-failed render).

Founder's reference repos (github Gabriel-Luis-Pacheco): `roteiro` = content manual V2 (double hook: written title ≠ speech, ≤2 lines, loose end; baseline Dia 1: 35.8% skip, retention 68% at 3 s / 52% at 5 s); `Est-dio-de-Propaganda-e-V-deo` = identical to the local propaganda-batatalk skill; `O-melhor-designer` = web design skill; `best-skill-for-tokens` = cost skill.

v2 viral edits: title "O tio pediu inglês… / a vó entendeu TUDO 💀" (loose end pinned until payoff), Caio dread cut on the word "inglês" (~2 s), `transBig` makes PT translation the big yellow line, crowd laugh after the vó punchline.

**Why:** founder demanded "foco máximo em viralizar"; sends are the bottleneck ([[reels-playbook-envios-2026-12-07]]).
**How to apply:** render.mjs can die with EBUSY on Windows mid-run while build still "succeeds" on stale chunks — check the render exit code before trusting the MP4. Audio was never heard by me; founder posts.
