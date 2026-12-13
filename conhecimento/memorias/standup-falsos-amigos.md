---
name: standup-falsos-amigos
description: "10-27/28 Jax stand-up Reel — v1 rejected (\"piadas péssimas, risada robotizada, pouco humano\"); v3 = PUSH door + \"pretend\" interview, gpt-audio-1.5 voice, real Mixkit laughs; spend ≈ US$0.34 (owner-authorized)"
metadata:
  node_type: memory
  type: project
  originSessionId: 1067be81-7440-469d-ad06-46ea68fdaa85
  modified: 2026-10-28T16:37:50.426Z
---

On 2026-10-27 the founder sent a picture of Jax and asked for a Reels stand-up about English/Portuguese look-alike words, with a Brazilian comedian.

**v1 (cut `standup`) was REJECTED on 10-28:** "piadas péssimas e sem sentido", "risadas fora de contexto", "pouco humano", "risada robotizada, vozes ruins". The causes:
- logic holes: the gringa spoke English and then Portuguese; the mistakes weren't Jax's;
- 3-step inference jokes;
- one TTS voice doing impressions;
- synthetic laughs.

The 41/44 rubric score did not catch any of this.

**v3 (cut `standup3`, `src/cuts/standup3.js`):** the founder approved the script in writing before production.
- Jokes: 7 years of English, then the PUSH door ("puxei com fé", a 6-year-old pushed it with one finger); "I pretend to work here" leads to "fui contratado… pra gerente"; the Tato pops up and "o danado fala inglês melhor que eu".
- Voice: `gpt-audio-1.5` (Chat Completions audio, voice cedar) reads one block per joke, clipped only at dead pauses (`tools/voice-audio.mjs`). Takes came back verbatim; ≈ US$0.12. The founder said "usa as melhores possíveis".
- Laughs: real Mixkit recordings in `audio/crowd-real/`, downloaded with permission, placed only after punchlines via `A.sfx('sample', …)` in score.mjs.

**Research basis:** Afonso Padilha's "Bilíngue não praticante" (2.1M views), Rafi Bastos clips and Greg Dean's method. Doc: `entrega/v8-publica/tiktok/PESQUISA-STANDUP-INGLES.md` §7. YouTube transcript trick: load the watch page, skip any ad, turn CC on, then re-fetch the timedtext URL that carries `pot=` from performance entries.

**Traps:**
- Saving a `.json` under `v8-publica/docs/` during a render aborts it, and `build.mjs` then silently packages the OLD render. Check the hash folder.
- `analyze-voices.mjs` has CRLF line endings, so use Edit rather than string-replace.

**Why:** the founder judges humor by human standards and rejects robotic audio.

**How to apply:** show the script for approval first. The error must be the teller's. Keep one logic step per joke, use real laughter only at punches, and generate the best-model voice as continuous blocks. Related: [[v8-publica-video]], [[tiktok-retention-playbook]].
