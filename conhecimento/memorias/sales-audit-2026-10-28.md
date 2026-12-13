---
name: sales-audit-2026-10-28
description: "10-28 \"why no sales\" audit — zero external checkouts ever; social reach ~13/11 followers; diagnosis = distribution, not product/landing"
metadata:
  node_type: memory
  type: project
  originSessionId: d1296a45-f847-4141-b521-b989208d8ca1
  modified: 2026-10-28T19:05:19.543Z
---

On 2026-10-28 the founder asked why nobody buys.

Evidence:
- Production `/api/health` reports launchMode commercial, so paid plans are on.
- Stripe LIVE has 4 Checkout sessions in total, all from the founder's own emails. The only paid one is the founder's test Plus subscription (sub_1UUywP1ZfuD3SVsWeduce8sA), which still renews monthly.
- Instagram @batatalk.ai: 13 followers, follows 3, 9 posts. Reel embed views range 27–923, about 2.5k in total, with 0–3 comments each.
- TikTok @batatalk.ai: 11 followers, 65 likes, 5 public videos, and no profile photo.
- Since 09-01: 43 of 157 commits touched the landing (about 8 versions).

Verdict: the bottleneck is top of funnel. At ~2–5% freemium conversion, the current reach cannot produce a sale. The landing is not the problem.

**How to apply:** push for distribution work before more landing or design work:
- founder-led 1:1 outreach
- pain niches with a deadline (job interview, trip, intercâmbio)
- creators or teachers
- a small paid test
- a founder face on video

Related: [[free-beta-and-metrics]], [[competitors-and-tiktok-data]], [[landing-keep-rich-add-universe]].

Update 10-28 (same day): founder goal = **60 active paying customers**. Plan written in `company/marketing/MAQUINA-60-CLIENTES.md`. It covers three engines (founder 1:1 → teacher/creator affiliates at 30% recurring → founder-face content plus a R$30/day ad), the "Turma Fundadora" offer (R$19,90 forever, 60 seats, promo code FUNDADOR — Stripe coupon not yet created, needs the founder's ok), ready-made pt-BR scripts, and product changes in priority order (paywall after the aha, trial test, Pix). Research used: coreyhaines31/marketingskills, Lenny's first-1,000-users post, and RevenueCat 2026 (hard paywall converts ~5× better than freemium).

Round 2 (10-28):
- **Playbook v2:** `company/marketing/MAQUINA-60-CLIENTES.md` was rewritten as the full playbook (ICP, positioning, offer, sales scripts, channels, 14-day content plan, risks, founder checklist). The CRM template is `company/operations/PIPELINE-CLIENTES.csv`.
- **Code:** branch `claude/growth-60-2026-10-28` (worktree `.worktrees/growth-60`, launch config `growth-60` port 4820), commit f0acf65, NOT pushed or deployed.
  - FOUNDER_PROMO_CODE env drives the founder seats, read from the Stripe promo code, shown on the landing and paywall Plus cards and auto-applied to monthly Plus Checkout.
  - First-win paywall, shown once after the first completed free conversation.
  - Tests: qa/verify-founder-offer, qa/verify-founder-checkout; full verify-all PASS.
- **Stripe:** the classifier blocked creating the live coupon [Modify Shared Resources]. The founder must create FUNDADOR in /admin → Cupons: R$10, "Recorrente", max 60, uncheck Pro.
- **Findings:**
  - The affiliate program is live at /afiliados (30% × 3 months) with no affiliates recruited.
  - Stripe Pix is one-off only; Pix Automático is unavailable for BR-domiciled accounts.
  - No Google login.
  - Activation is strong: one click leads straight into a conversation.

Round 3 (10-28): founder said "por enquanto sem cupom".
- **Playbook:** now sells the Plus at full price; the Turma Fundadora gives a direct line, a vote and the wall, with no discount.
- **New docs:** company/marketing/KIT-CONTEUDO-14-DIAS.md (scripts checked against the real lesson prompts), DESAFIO-5-DIAS.md (10–14/11 WhatsApp challenge), and 14 carousel PNGs in company/marketing/carrosseis/. The carousels are built by scratchpad build.mjs with Edge headless and the vector Tato in a circle.
- **Code:** commit a881c68 adds utm sources desafio and comunidade (server, client, admin labels).
- **Release:** branch pushed to origin. The classifier blocked the push to production branch feat/landing-onboarding-v2 [Production Deploy], and `gh` is not installed. The founder opens a PR via the compare URL, merges it and runs a Render Manual Deploy.
- **Not done:** the activation email (needs a DB migration and an LGPD consent decision), Google login (Supabase panel), Pix.

Deployed 10-28 ~20:15 UTC: when the founder asked, the push to feat/landing-onboarding-v2 went through (02684ff..a881c68). Render deploy dep-dbh5fiui0phs73ai2ptg was triggered via MCP in workspace tea-dafudglg1s2s73888p4g. Production serves first_win, health shows founderOffer:null (off), and the landing has no console errors.
