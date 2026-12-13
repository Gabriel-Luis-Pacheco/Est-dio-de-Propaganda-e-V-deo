---
name: cta-rules
description: "Founder wants max-CTR CTAs; 11-16 rules: first person, outcome verb, guarantee microcopy under paid buttons, official Google G button"
metadata:
  node_type: memory
  type: feedback
  originSessionId: b8f15b9b-a897-492a-ba17-99e1955e38a9
  modified: 2026-11-16T10:41:17.264Z
---

On 11-16 the founder asked to "study hard how to make the CTAs with the highest click-through rate" and to add the Google logo to the Google button. Shipped in c7cf5ef:
- **Header:** "Falar grátis".
- **Hero and free plan:** "Falar minha primeira frase".
- **Paid plans:** "Quero o Plus", "Quero o Pro", "Quero o Pacote Entrevista", with the line "7 dias de garantia · cancele quando quiser" under each paid button in the paywall.
- **SEO pages:** "Falar minha primeira frase grátis", next to "sem cadastro e sem cartão".
- **Google button:** the official 4-color G with "Continuar com o Google".

The research and the competitor table are in `company/marketing/CTAS-2026-11-16.md`.

**Why:** the founder believes the CTAs drive growth. Competitors use generic labels ("Comece agora", "Baixar o app"); ours names the outcome. The evidence behind the choices: first person gives +24–90% (a few tests), risk-reversal microcopy gives the biggest lifts, and one CTA per screen converts better.

**How to apply:** never use "Assinar", "Comprar", "Baixar" or "Saiba mais" as the main CTA. Keep the hero and the nav saying the same thing. Real traffic is only 10–20 visits/day, so don't A/B test; apply the evidence and compare 4 weeks before and after with `landing_cta` and `checkout_*`. Tests pin these strings: verify-seo checks "Falar minha primeira frase grátis", and verify-lp-v9 checks that the plans.js CTA text appears on the page.

Related: [[auditoria-competitiva-2026-11-15]], [[landing-benchmark-2026-11-06]].
