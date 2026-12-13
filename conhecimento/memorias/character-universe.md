---
name: character-universe
description: "Batata City human cast (12 residents + Tato coach): v2 'Batata Pop' SVG rig after founder rejected v1 as amateur; Duolingo-level construction rules; key decisions and gaps"
metadata:
  node_type: memory
  type: project
  originSessionId: a553703e-0673-4dac-943f-340aa8a66743
  modified: 2026-10-04T17:33:50.376Z
---

Built 2026-10-02/03 (uncommitted on feat/landing-onboarding-v2). Docs live in `.design/characters/` (README is the index). The lab is `character-lab.html`, rebuilt with `node qa/build-character-lab.mjs`. Code is at the repo root (`character-cast.js`, `character-designs.js`, `character-rig.js`, `character-motion.js`, `character-sheets.js`). Tests: `qa/verify-character-cast.mjs`, `qa/verify-character-rig.mjs`, `qa/verify-character-lab.mjs`.

**v1 was rejected.** The founder said "amador, cara de IA, simples" and asked for Duolingo-production quality. The comparison (06_DUOLINGO_VS_BATATALK.md) showed the failure was construction: small heads, dot eyes, thin capsule limbs with visible joints, thin brown outlines, muted colours, stiff poses. v2 rebuilt everything around these rules: head ≈1/3 of height, white sclera with a big pupil, two glints and a cutting lid, thick constant-width tube limbs, NO outline, saturated colour, a darker back limb, a contact shadow, IK legs, and per-person back views. It keeps Duolingo's craft without copying their characters (squircles, glints in the pupils, warm Batata palette). v1 renders are kept in `screenshots/characters-2026-10-02/v1/`.

Cast decisions that changed the brief: Sora is a Brazilian nikkei who never switches to Portuguese. Cam "needs a script for real life". Malik is the friendly sceptic. Gus is pear-shaped and hard of hearing. In v2, Mina's dress moved from moss to jade, and June became a charcoal shirt with a burnt-rose tee, to stop too many blues.

In-app (2026-10-03): `character-places.js` maps every place to a resident (TaTotorial stays Tato). `roomArt` draws the resident, and practice-v2 animates them (`syncResident`) and shows Tato as a coach bubble beside the learner (`guideMarkup`), so the reactions target `[data-v2-root]`. Speech sends `character`; the server uses `voiceFor`/`voiceInstructions` from tato-persona.mjs and also prewarms with `residentFor(session)`, so the keys must match. Recorded lines (Tato voice) are only a fallback. Watch out: `.pv2 .bt-room[data-illustrated] .bt-room__tato` out-specifies plain `.bt-room__npc` rules, so use `[data-resident]` selectors. The landing scenario test failing 7 checks predates this work.

Landing: the 2026-10-03 cast stage, peek crowds and burst hero (`landing-cast/hero/promises/peekers.js`) were removed on 2026-10-04. Landing V3 (same day) shows 3 residents at large scale, one per situation, with pose/expression per beat: Sora in the café (greet → listen → explain), Malik at Bagagem (armsCrossed → inspect → smallSmile), and Priya at the Workshire interview. The v2 Tato appears only when there is feedback. See [[landing-redesign-2026-10]]. Restart dev-server after editing the `siteStyles` list; file contents are re-read via a stat cache.

**Why:** the founder judges on first visual impression and rejects generic AI-looking art. The cast is meant to replace Tato as NPCs on the Practice V2 stage.
**How to apply:** change looks only in `character-designs.js` and re-render (`qa/render-characters.mjs`, `qa/render-key-art.mjs`), never by editing PNGs. Keep each signature colour and TTS voice unique. Known gaps: no true profile view, no foreshortening, only 6 parametric mouths. Related: [[practice-v2-direction]], [[encounter-contract]], [[city-art-direction]].

Encounters (2026-10-03): Café = Sora, Hotel = Cam. Authored lines in encounter-cafe.js/encounter-hotel.js carry their fingerprint (A2 clear, humor grows at B1); server `encounterCast()` in tato-persona.mjs makes the model's `reaction` the resident's and feedback the Tato coach's. Tests pin line regexes (e.g. /In English, please/, /English at the desk/). Another session was building landing-cast.js (landing "Moradores"); its CSS pushed verify-static-performance over the Brotli budget.

Tato roles in the app (2026-10-05): the city place list, the place dialog, the Today card and the old practice header (`?v2=0`) no longer say "Tato como X". They use `hostLabel(ci, pi, poi)` from `character-places.js`, which returns "Sora · barista" or "Priya · recrutadora" (feminine forms for she/her residents via a small map), and `practice-v2.js` `npcLabel` uses it too. The Tato in the place dialog and on the Today card no longer wears a costume; he is the coach beside you. The `role` field in `city-experience.js` still says "Tato como X" (data only; `roleOf` strips it). Optional next step: draw the resident instead of Tato in those two cards.
