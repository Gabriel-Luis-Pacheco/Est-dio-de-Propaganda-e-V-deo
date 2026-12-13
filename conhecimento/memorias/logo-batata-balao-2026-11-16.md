---
name: logo-batata-balao-2026-11-16
description: "11-16 new BataTalk logo drawn from scratch (\"batata-balão\": potato whose outline is a speech balloon, verde-mata + batata dourada, custom lowercase \"batatalk\"); not applied anywhere yet"
metadata:
  node_type: memory
  type: project
  originSessionId: eadef6b0-1913-4dcf-ad86-a127d0b04929
  modified: 2026-11-17T01:24:14.858Z
---

On 2026-11-16 the founder asked for a deep logo study (competitors, logo craft, psychology, sales/marketing) and then a logo **"totalmente do zero, sem usar algo da que já temos"** — my first attempt built on the Tato v5 body/Fredoka and was redirected mid-turn.

Result in `.design/brand/logo-2026-11-16/` (committed in d98bcd0): `01-ESTUDO.md` (sources), `02-BRIEFING.md`, `marca.mjs` (single source: symbol, wordmark, lockups, icons) + `build.mjs` → `final/` (SVG symbol/wordmark/lockups, app icons, favicon, maskable, Instagram 1080). Rounds in `rodada-*`; old Tato-based attempt kept in `rodada-0-tato/`. Presentation artifact: https://claude.ai/artifact/Svbt8hMuJ5Re8KcGqwppdo

Mark: lying knobby potato (#EDB45A, shade #C98A35, 3 skin marks) with speech-balloon tail lower-left, pill eyes + open talking mouth, tilted −7°, on verde-mata #0E3B2C; light version on creme #FFF3DC. Wordmark: stroke-built lowercase "batatalk" (stroke 30, x-height 100), hand-kerned.

Found: 4 different marks live (logo PNG, Tato favicon, OG Tato with flag, AI-3D potato on blue on Instagram @batatalk.ai); category is blue/purple + bubbles/waveforms.

**Why:** fusion mark = descriptive (Luffarelli 2019) + distinctive (Romaniuk) + character; consistency across touchpoints (Sharp).
**Applied 11-16** on branch claude/logo-2026-11-16 (worktree .worktrees/logo), pushed to master as d98bcd0, Render deploy dep-dbtql495efls73cop1ag: favicon/ico, icons (?v=20261116), OG x3 (new ?v), headers/footers via brand-mark.js brandLockup(h, ratio) (wordmark inline currentColor; nav uses 28/0.6 and SEO 30/0.6 so width ≈ old text, else nav links wrap at 1024 px). Regenerate: run .design/brand/logo-2026-11-16/aplicar-no-site.mjs with the site root, then node scripts/gen-brand-mark.mjs. Instagram photo: founder swaps manually (final/perfil-instagram-1080.png). Logged-in app sidebar not visually checked. LIVE after 3 deploys: d98bcd0, 06c2d2e, eb986ef (dep-dbtqotifngtc739upe3g).
DEPLOY TRAPS learned: (1) a NEW asset path requested during Render rollout can hit the old instance → Cloudflare caches the 404 for 4 h (max-age=14400) → always reference new assets with ?v= and don't curl them before rollout ends; (2) browsers keep unversioned ES modules (landing-v9.js) 4 h, so a markup change in landing-v9.js needs the versioned import in app.js (`./landing-v9.js?v=…`, only importer) plus the app.js ?v bump in index.html; verify-lp-v9 accepts the versioned import.
**How to apply:** It conflicts with the Tato canon ([[tato-v5-rebuild]]: "never draw a second Tato"): the logo potato is a separate brand mark; ask the founder whether the app mascot should follow it. Not user-tested yet (suggested 3-second test with 8–10 people).
