# Status da skill de Reels — 13/12/2026

Estado real desta versão. "Verificado" quer dizer que rodei e vi o resultado nesta máquina; não quer dizer que a peça funciona no público.

## Feito e verificado
- **Testes:** 8 arquivos em `tests/` passam com `tools/toolchain/bin` no PATH (`test_creative_audit`, `test_pacing`, `test_reel_lint` com 53 casos, `test_reel_qa`, `test_release_gate`, `test_release_hardened`, `test_stage_gate`, `test_timeline`). `validate-timeline` passa.
- **Ferramentas:** `python tools/check_tools.py` sem obrigatórias faltando. ffmpeg 6.1.1, ffprobe 4.0.2, HyperFrames 0.8.91, GSAP 3.15.1, Remotion 4.0.549, Edge e numpy.
- **Motor Remotion:** render do fixture e de uma variante de trabalho (`tools/remotion/variants/`), 1080×1920, 30 fps, convertidos para yuv420p com `finish.py`. `reel-qa` sem erro de movimento; o único erro é `E_SEM_AUDIO`, esperado enquanto não há voz.
- **Lint do Reel:** 3 checagens novas (`E_REPOST`, `W_ORIGEM_AUSENTE`, `W_SLOP_CLICHE`). O fixture tem origem declarada e passa sem aviso.
- **Guias:** `references/reels/00` a `13`, com graus de evidência; dossiê `10-fontes` com as fontes de 13/12/2026.

## Decisões registradas (não são pendências)
- **Blender e Unreal:** fora. Só entram quando um conceito pedir 3D; download grande sem peça que justifique.
- **Geradores de vídeo, voz e música pagos:** fora sem OK por lote.
- **Publicação, agendamento e resposta em nome do dono:** fora. O dono posta.
- **Pacote de skills do Remotion:** não instalado. Não há pacote oficial no npm; o existente é de terceiro, versão 0.1.0.
- **Hooks, humor e slop:** a evidência revisada é fraca. Os guias marcam isso como lacuna, não como regra.

## Bloqueado por decisão ou ação sua
1. **Commit e push:** nada foi commitado. A branch no GitHub precisa do seu OK.
2. **Remotion comercial:** grátis só até 3 pessoas. Preciso do número de pessoas da empresa antes de publicar render.
3. **Voz (ElevenLabs):** paga por uso. Preciso de OK por lote.
4. **Livros e vídeos de criadores:** não consigo ler livros protegidos nem assistir vídeos com fidelidade aqui. Se você colar trechos ou transcrições, eu incorporo com grau de evidência.
5. **Medição real:** a skill só fica "a melhor" com postagens reais e as fichas de 48 h do guia 09. Isso depende de você postar.

## Limites conhecidos
- Nenhum motor, guia ou rubrica foi validado por resultado de público.
- O lint não mede graça; o QA não ouve áudio.
- O reelkit depende de `batatalk-launch-video/v8-publica`, que fica fora deste repositório.
- A memória do projeto menciona `lint-roteiro.mjs` e `placar.mjs`, que não existem neste repositório.

## Auditoria de números dos guias 01–09 (13/12/2026)
- **Rastreados até o repositório:** 98,7% de views de não seguidores; 8–40× menos envio; 0–0,18% de envio por view; 35,8% de pulo, 68% em 3 s e 52% em 5 s (manual de roteiro do Dia 1); 112 TikToks; 35,5 s do campeão; 2,1× de punch-in; y ≈ 1120 e 14%/65% de zona de interface; LUFS; `transBig`; 19h–21h e 18h (conflito registrado).
- **Convenções de casa, não medidas (marcadas no texto):** piso de 1,5 palavra/s; corte 0,2–0,3 s antes do fim da frase; silêncio de 0,4 s antes da virada; piscada a cada 2–5 s.
- **Estudos com detalhe de resumo, não de artigo aberto:** McGraw e Warren (2016 e 2015) — marcado no guia 04.
- **Corrigido:** duração mínima do lint estava em 8 s e o guia dizia 11 s; agora são 11 s. Teste novo, 54 testes passam.

## Ainda não auditado
- Repositório original: os 149 `.md` fora dos guias novos, incluindo gates G0–G6, `conhecimento/` (exceto os números citados acima) e `docs/`.
- Artigos completos citados em 10 e 13 (nenhum foi aberto; os graus de evidência dizem isso).
- Código do `reel-qa` e do `check_tools` além dos testes.
