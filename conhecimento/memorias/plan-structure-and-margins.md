---
name: plan-structure-and-margins
description: "Plan redesign of 2026-09-25: free = 1st encounter of every city, capped Pro call allowance, fair-use caps sized so the ceiling still covers AI cost"
metadata:
  node_type: memory
  type: project
  originSessionId: 95e9211a-584b-4102-9805-4524e4f41b0e
  modified: 2026-10-16T09:19:18.621Z
---

On 2026-09-25 the founder asked for plans that are attractive, worth it and profitable. Prices did not change that day (R$ 29,90/239,90 Plus; R$ 49,90/399,90 Pro). The annual prices changed later; see the 2026-10-16 update below. What changed:
- Free: TaTotorial plus the 1st encounter (poi 0) of every city, still 1 guided conversation per day. `plan-access.js` exports `canVisitPlace` (practice gate) and `placeOpenForPlan` (the server uses it in `server/api.mjs`). `canVisitCity` now means "whole city open". The old whole-city lock panel (`.city-lock`) was removed.
- Pro: it promised "sem cota mensal", which attracted the heaviest users and lost money at the ceiling. It now has 1.200 falas/mês and Plus has 300 (`CALL_TURNS_PER_MONTH` in plans.js). Both use code `CALL_ALLOWANCE`.
- Fair use: 900 lesson turns per 30 days on paid plans (was 1.500). The margin math is in `server/quotas.mjs`. It uses an unmeasured estimate of ~US$0,003 per turn, and Stripe BR fees of 3,99% + R$0,39 + 0,7% Billing.
- Monthly is the default billing toggle. Terms and subscription legal version bumped to 2026-09-25 (`server/legal.mjs` + `auth-screen.js` + terms page).
- Landing tracks traffic source (`utm_source`/referrer → `landing_view_src_<canal>`), shown in admin as "De onde vieram".

**Why:** a free tier with only 3 places makes users repeat content before any habit forms. An uncapped tier invites adverse selection.
**How to apply:** when touching limits, keep the plans.js copy, quotas.mjs, the terms page and the landing FAQ in sync. Revisit with the real AI cost per paying user from the admin panel (`AI_PRICES_USD`) and the `plan_interest` votes. Related: [[free-beta-and-metrics]], [[onboarding-voice-and-lessons]], [[worktree-base-stale-master]].

Update 2026-10-16:
- Annual prices are R$ 287 (Plus) and R$ 479 (Pro), 20% off monthly. They changed in 400a9b5 (2026-10-01), which is on the codex/audit-remediation-2026-10-08 line, not on master. Monthly prices are unchanged.
- That commit forgot the Terms. On 2026-10-16 the Terms were synced, and the terms and subscription versions were bumped to `2026-10-16.1`. It was left uncommitted in worktree claude/eloquent-bhaskara-7c387b, then committed on codex/product-visual-journey as 17d2679 (2026-10-20) after a landing-vs-app claim audit; every other landing claim matched the code.
- A legal bump touches: `server/legal.mjs` (terms + subscription), `LEGAL_VERSIONS` in `auth-screen.js`, the header of `termos-de-uso.html`, and the pins in `qa/verify-legal-controls.mjs` and `qa/verify-billing-sync.mjs`.
- `verify-legal-controls` now fails if the Terms show a version or R$ amount that does not match `server/legal.mjs`/`plans.js`.
- Internal docs still cite 239,90/399,90: PRODUCTION_SETUP.md, ARCHITECTURE.md, MANUAL_ACTIONS.md, company/finance/EMAIL_CONTADOR.md.
