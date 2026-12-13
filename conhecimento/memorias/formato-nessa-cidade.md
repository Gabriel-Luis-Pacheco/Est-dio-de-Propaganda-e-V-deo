---
name: formato-nessa-cidade
description: "Founder 12-11: \"Nessa cidade…\" Reels = first-person narrator states the city rule in the first 2 s + story; NOT the \"tantos dias / E se\" format"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 184380e8-2b99-46a4-a57f-4a4cc749f4e0
  modified: 2026-12-11T14:37:24.493Z
---

The "Nessa cidade…" format is different from "E se você… dia 1/10/100" (do not mix them). References (founder 12-11): IG DgpX2RAhjOj (prédio de 100 andares), IG DggYHZNCSk2 (volta como animal), TikTok souoclaudio_ 7714103398823365894. All 80–125 s long. A narrator **in the first person** says the rule out loud from frame 0 ("Nessa cidade, …"), then tells their own story, with a cut on every sentence (1–2 s), karaoke captions (2–3 words, active word coloured) in the lower third, escalation, a twist, and an ending that loops.

**Why:** z17/z18 were rejected as "péssimos": no narrator saying the title, day chips taken from the other format, not dynamic or funny.

**How to apply:** reelkit `karaoke: {max:3}` + `capFont/capX/capY`, `title:''`, `stages: () => []`, `tempo: 1`. Narrator = native BR voice (brJovem for Caio, brMoca for Yasmin), atempo 1.12 on the narration (keep the -orig). Delivered as z19 (reel-z19-ninguem.js) and z20 (reel-z20-sino.js). Trap: reels without `tempo: 1` cut the ends of the lines (put divides by 1.18). Related: [[reels-loop-predio-cidade-2026-12-11]].
