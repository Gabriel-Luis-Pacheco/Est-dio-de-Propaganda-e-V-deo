# Conhecimento acumulado — propaganda BataTalk

Tudo que aprendemos fazendo Reels/TikToks/filmes do BataTalk (out–dez 2026). Comece pelas 15 regras abaixo e pelos guias 01–09; `LICOES.md` é o resumo curto.


## As 15 regras que mais pesam
1. **O gargalo é ENVIO, não curtida nem duração.** Nossa taxa de curtida ≈ a de animatics virais; a de envio é 8–40× menor. Todo vídeo começa respondendo: *quem manda pra quem, com que intenção?* Sem resposta, não produz.
2. **Duração não é o problema no Instagram.** Campeão nosso: 35 s. Há virais de 11 s e de 86 s. No TikTok, 11–15 s tem a melhor mediana; acima de 25 s tudo cai.
3. **Piada mais forte primeiro.** Rosto + voz + frase escrita no quadro 0 (o quadro 0 é a capa). Nada de vinheta.
4. **Um estímulo novo a cada 2–4 s** (corte, zoom, sticker, SFX), zero silêncio morto > 0,5 s — mas deixe a reação respirar.
5. **Final em loop**: a última imagem/fala prepara a primeira. Último quadro = primeiro (mesmo plano, mesma expressão).
6. **Roteiro com lógica de uma etapa por piada.** O erro é de quem conta. Cada fala precisa fazer sentido sozinha (ver [09-feedback-do-fundador](09-feedback-do-fundador.md): croissant como dinheiro foi rejeitado).
| [10-sessao-2026-12-entrega-5-reels.md](10-sessao-2026-12-entrega-5-reels.md) | Sessão 10–13/12: copiar formatos de referência, som real de aprovação, 12 vídeos entregues, legendas, QC e pendências |
7. **Aula não viraliza.** Comédia de identificação e curiosidade viralizam. Produto aparece como prova dentro da história, nunca como pitch.
8. **Formatos não se misturam**: "E se você… dia 1/10/100/1000" ≠ "Nessa cidade…" ≠ "Tipos de brasileiro" ≠ vídeo-recado. Ver [01-formatos](01-formatos.md).
9. **Vozes nativas BR realistas** (ElevenLabs eleven_v3) e **gênero/altura conferidos por medição** (homem ~100–180 Hz). Grito = take com tag [SCREAMING] + saturação, nunca TTS calmo. Risada = gravação real só depois da punchline.
10. **Movimento calmo**: nada de corpo tremendo por palavra; energia vem de corte, zoom e lip sync.
11. **Personagem canônico do app, melhorado — nunca reinventado.** Nível de referência: Duolingo + Any Malu.
12. **Legenda de post**: gancho que não conta a piada + pedido de envio pra uma pessoa específica + comentário de 1 toque + ≤3 hashtags + comentário fixado com pergunta de 2 lados.
13. **1 post por dia, 19h–21h.** Quatro no mesmo dia mataram o último.
14. **Conferir o MP4 final quadro a quadro** (folhas 2 fps): nada cobre rosto, legenda dentro da zona segura, sem personagem cortado, sem quadro preto/magenta.
15. **Nada pago sem OK** (exceto créditos do plano ElevenLabs já autorizado para Reels — sempre reportar caracteres gastos). Não inventar métrica. O dono posta; o agente nunca publica.

## Guias destilados (comece aqui)
| Arquivo | Conteúdo |
|---|---|
| [01-formatos.md](01-formatos.md) | Formatos testados, receita de cada um, o que ganhou e o que foi rejeitado |
| [02-dados-e-algoritmo.md](02-dados-e-algoritmo.md) | Números reais do @batatalk.ai, 112 TikToks medidos, concorrentes, nicho de inglês |
| [03-roteiro-e-humor.md](03-roteiro-e-humor.md) | Como escrever piada que o fundador aprova; checklist de lógica |
| [04-ritmo-e-montagem.md](04-ritmo-e-montagem.md) | Receita de pacing v2, retenção, câmera, loop |
| [05-vozes-e-audio.md](05-vozes-e-audio.md) | Vozes BR (IDs), pitch check, atempo, gritos, risadas, custos |
| [06-personagens-e-arte.md](06-personagens-e-arte.md) | Elenco, Yasmin canônica, regras de construção, estilo vetorial |
| [07-legendas-e-postagem.md](07-legendas-e-postagem.md) | Fórmula de legenda, guia de postagem, CTAs |
| [08-pipeline-reelkit.md](08-pipeline-reelkit.md) | Como produzir com o reelkit, comandos e armadilhas técnicas |
| [09-feedback-do-fundador.md](09-feedback-do-fundador.md) | Log de rejeições e o porquê — o gosto do dono |

## Material bruto

| Pasta | O que tem |
|---|---|
| `LICOES.md` | Regras destiladas: o que funcionou, o que o fundador rejeitou e por quê |
| `memorias/` | Notas de cada projeto (formatos, vozes ElevenLabs, armadilhas de render, dados do Instagram) |
| `pesquisas/` | Pesquisas de retenção TikTok, nicho inglês, stand-up, concorrentes, playbook viral, estratégia de criadores, política de claims |
| `legendas/` | Todas as legendas/hashtags de post já escritas (a mais recente e melhor: `reels-revisados-2026-12-11_LEGENDAS-POST.txt`) |
| `roteiros/` | Transcrições dos vídeos entregues + roteiros-fonte (E se…, z1–z10, Tipos de brasileiro, stand-up v3) |
| `reelkit/` | Código do motor de Reels (HTML→MP4): `src/core`, cortes `src/cuts/reel-z*.js`, ferramentas de render/QC, `audio/score.mjs` |

Vídeos MP4 e assets de áudio de terceiros não estão aqui (peso e licença); ficam em `batatalk-launch-video/entrega/` no repo do site.

## Limites honestos
- Dados de concorrentes vêm de páginas públicas (embed mostra 30–80% do número real) — use para comparar, não como verdade absoluta.
- Amostras pequenas; correlação, não causa. Nenhum vídeo é garantia de viral.
- O áudio dos nossos Reels foi **medido**, não ouvido pelo agente; a audição final é humana.
