---
name: tiktok-retention-playbook
description: Founder asked 10-27 for research-backed TikTok pacing; rules applied to the bar skit v2 and the research doc location
metadata:
  node_type: memory
  type: feedback
  originSessionId: ad6edd39-8ccb-4fa4-907f-35231b1f7cf0
  modified: 2026-10-27T14:37:50.322Z
---

On 10-27 the founder asked to "rever e melhorar totalmente" the bar skit for pace, hook, retention and engagement, grounded in deep research covering creators, similar creators and competitors (especially Duolingo). Rules adopted, with evidence in `batatalk-launch-video/entrega/v8-publica/tiktok/PESQUISA-RETENCAO-TIKTOK.md`:
- **Cold open:** the funniest beat comes first; face and voice from frame 0; text hook at frame 0 (it is also the cover).
- **Length:** 21–34 s target. Cut every line that only carries the story.
- **Pacing:** a new stimulus every 2–4 s (cut, zoom bump, glitch, sticker, music drop). No dead air over 0.5 s. Do not over-cut; let reactions hold.
- **Loop ending:** the last line sets up the first. Tag-a-friend CTA plus a pinned comment with concrete options.
- **Duolingo lesson:** entertainment first, the mascot (Tato) as a recurring cheeky character, the product as proof rather than pitch.

**Why:** the v1 bar skit put its punchline at 13 s and ran 44 s with no loop. The founder wants retention and engagement above all.

**Skill:** everything is now consolidated in the skill `propaganda-batatalk`. It lives in the repo github.com/Gabriel-Luis-Pacheco/skill-propaganda-batatalk and is installed as a git clone at `.claude/skills/propaganda-batatalk`, so run `git pull` there after pushing. Since commit f6877b8 (10-27) the skill has 19 guides in workflow order (01 truth … 19 history). A router in SKILL.md says what to read per request. It ships `scripts/lint-roteiro.mjs`, where ERROR means a legal or truth risk and WARNING means an AI tic. It also ships `scripts/placar.mjs`, which needs at least 33/44 with no ★ item at 0. There are templates for the beat sheet and the caption txt. The trends guide (05) is dated, so re-research before use. The founder keeps asking for more research and proactivity.

**How to apply:** start every new short-video script from these rules. Measure in TikTok analytics (3-s retention, average watch time, completion, rewatches) rather than trusting vendor numbers. Related: [[animation-calm-motion]], [[v8-publica-video]].
