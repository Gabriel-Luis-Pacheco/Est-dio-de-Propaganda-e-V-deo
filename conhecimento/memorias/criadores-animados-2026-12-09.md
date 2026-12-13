---
name: criadores-animados-2026-12-09
description: "12-09 strategy — characters become creator-TikTokers (Any Malu format), animation must reach Any Malu + Duolingo; founder calls our characters \"simples e feios\", animation \"porca\""
metadata:
  node_type: memory
  type: project
  originSessionId: 6b43c13e-7973-429a-ae88-01d5167b7a5d
  modified: 2026-12-09T16:28:56.266Z
---

On 2026-12-09 the founder asked that every video be one or more cast members filming like real TikTokers, inspired by Any Malu, with Any Malu + Duolingo animation quality "ou melhor". He said our characters are "mt mais simples e feios" and the animation "muitooo porcas".

Strategy doc: `batatalk-launch-video/entrega/v8-publica/estrategia-criadores-2026-12-09/ESTRATEGIA.md`, with comparison images 01–05.

Measured facts:
- Any Malu makes 6+ poses per second at 17–22 drawings/s, in a selfie close-up. Ours makes 2 poses, and the character fills 15–20% of the frame.
- Duolingo BR's organic hits are 5–15 s trend/meme videos with 2–15% shares. The multi-million long videos are paid (0.01% shares).
- Praktika has about 2,100 active ads in Brazil, all with real people. No competitor uses an animated cast.

Plan:
1. Redesign 5 creators first (Yasmin, Tato, Nina, Kenji, Vera).
2. Test three animation routes: A, I rebuild our rig; B, Rive animator; C, a 2D studio such as Combo Estúdio.
3. Pick the winner with a blind side-by-side.
Update, same day: the founder rejected studio quotes ("vc tem que chegar naquele nivel por voce mesmo"). Route A is now in progress, built from scratch with the old character-rig.js discarded. It lives in `batatalk-launch-video/criadores-v3/`:
- `PLANO.md` is the plan.
- `rig3.js` is the new rig:
  - spherical-warp 2.5D head;
  - hair in layers (shell, window mask, bangs, braids, extras);
  - silhouette-mask light and rim;
  - parametric expressions;
  - 5-finger hands with arms;
  - optional eye `liner`.
- Characters so far: `yasmin.js` and `nina.js`.
- Scenes: `cena-quarto-yasmin.js` and `cena-cafe-respawn.js`.
- `lab.html` with `shot.mjs` renders the turn, expr, hero and hands views.
- `anim.html` (Yasmin) and `anim-nina.html` drive `render-anim.mjs`, which outputs a 24 fps MP4. Characters are drawn on 2s, the camera moves on 1s, and the hair is a spring.

Still open: Tato, Kenji and Vera; a bigger library of hand poses; mouths for lip sync; and the founder's own eye check.

Update, still 12-09, after "ainda tá péssimo, foca só na Yasmin":
- Feedback on the v4 rich anime look: "detalhado demais, feio, estranho".
- Current Yasmin is `criadores-v3/y4/yasmin5.js`, viewed in `lab5.html` and shot with `LAB=y4/lab5.html node shot4.mjs`.
- v5 is Duolingo-flat: no outline, no gradient, one shadow tone, big oval eyes with a flat skin lid (her calm "quiet attention").
- Shapes: bar brows, bean nose, simple mouths, block bob with a 1-notch fringe.
- Signature details: pencil behind the ear, gold hoop.
- Technique: the head turn interpolates shapes keyed front ↔ 3/4.
- Founder references: Any Malu + 4 Duolingo videos. Duolingo measured on 1s (~24 new images/s), so animate on ones, not 2s. Notes are in `y4/REFERENCIAS-DUOLINGO.md`.
- Founder wants a BIG version (videos/tabs) first and a SMALL version (app/site) later.
- v6 (`y4/yasmin6.js`, `lab6.html`; v5 kept untouched) came out of a critique against Any Malu + Lily: "no design idea".
- v6 changes:
  - heavy lid touching the iris, drooping toward the outer corner;
  - crooked, stepped self-cut fringe;
  - near-black hair with a blue window rim;
  - olive skin and a one-curve nose; no default blush; half-smile skew;
  - body ×0.86, thin neck; horizontal pencil.
- Arm/sleeve joints are still weak in v6.
- Voices for the acting test are already generated in `y4/audio` (g1/y1/y2/y3, ElevenLabs, 235 chars).

**Why:** the founder judges quality by eye against Any Malu/Duolingo; tweaks to the old rig won't satisfy him.
**How to apply:**
- Never ship the old full-body wide-shot puppet look again.
- Gate every pilot on the acceptance list in section 5.1 of the doc.
- TikTok returns 403 after about 30 fast page fetches; pace reads.

See [[reels-playbook-envios-2026-12-07]] and [[character-universe]].

Update 12-09 (late), after the founder pasted a full art-direction brief:
- He rejected v5, v6 and the explora thumbnails ("todos horríveis"). Key lesson: "recupere a identidade da original".
- The canonical Yasmin is the APP one (`character-designs.js` `mina`):
  - bell black bob, straight slanted fringe;
  - white eyes with a dark pupil;
  - cream blouse with a white round collar, jade A-line dungaree DRESS, plum tights, orange shoes;
  - blue sketchbook nº07, yellow pencil.
- v4–v6 had invented a striped tee, a hoop, a pencil behind the ear and green eyes. All of that is wrong.
- v7 (`y7/yasmin7.js`, `y7/folha.html`, spec in `y7/YASMIN_REFERENCIA.md`, PNG `out/y7/YASMIN_REFERENCIA_OFICIAL_v7.png`):
  - big version derived from the app Yasmin;
  - hand-authored views front, 3/4, side and back;
  - 12 expressions, 8 poses, and an app-scale test.
- Render the original with `node qa/render-characters.mjs master|turnaround|avatars mina <out>`.

Update 12-09, later still: v8 (`y8/yasmin8.js` + `y8/folha.html`, `out/y8/YASMIN_REFERENCIA_OFICIAL_v8.png`).
- The founder corrected the brief: KEEP the original character, meaning proportions (big head, short bell body, young, childlike), personality and outfit. Only improve the design craft. My grown-up "young adult, 4 heads" redesign was rejected mid-way ("não é isso").
- v8 = the app proportions plus:
  - bell bob whose ends curl inward and frame the face as an oval;
  - an app-style arc highlight;
  - white eye with a dark iris and a thin lash;
  - built nose and mouth;
  - fingered hands and an IK arm (elbow low by default, 'out' for raised arms);
  - hip/shoulder posing.
- BataMotion (github Gabriel-Luis-Pacheco/BataMotion) is the runtime for rig, IK and visemes. Its Yasmin rig is the old app art.

**v9 (12-09, after "PEGA A Q JA TEMOS E MELHORA"):** never recreate — improve the app art in place. Lab y9/: yasmin9.mjs = mergeDesign over DESIGNS.mina (hair inner shade, fringe shadow, round blush, skirt hem folds, yellow strap buttons, Mary Jane strap, handK 1.2, real gesture poses in `base`), rig9.js = copy of character-rig.js (mitten hands with thumb, softer arm shadow, torso details slide on 3/4). render2.mjs renders original vs v9 side by side. App files untouched until founder OK.
