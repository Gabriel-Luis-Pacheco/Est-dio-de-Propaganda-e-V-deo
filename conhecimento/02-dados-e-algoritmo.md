# 02 — Dados reais e algoritmo

## @batatalk.ai (Insights lidos em 07/12/2026)
- 30 dias: 7.994 views, **98,7% de não seguidores**, 59 visitas ao perfil, 6 cliques no link.
- Campeão "E se você falasse inglês" (04/11): 5.681 views / 3.638 contas, 154 curtidas, 14 salvos, 4 envios, **35,5 s**.
- Lote de 6 (v2, ~29 s): mãe 1.827 (51 curtidas, 5 follows), cantor 1.689 (62, 4 follows), avô 1.641 (26, 0 salvos/envios), reunião 220 (0 curtidas).
- 03/12 teve 4 posts (08:00, 09:07, 09:10, 12:16): o último morreu → **1 post por dia**.
- Lista utilitária "número GRANDE": 37 salvos (outros 0–14) → **utilidade gera salvamento**.
- Envios 0–5 por vídeo; posts de dezembro com 0 comentários.
- A web não mostra tempo médio, taxa de pulo nem retenção: peça prints do app do celular.

## Comparação de envios (o diagnóstico central)
| Reel | views | duração | curtidas/views | envios/views |
|---|---|---|---|---|
| Nosso campeão | 5.681 | 35 s | 2,7% | 0,07% |
| Nosso Cantor | 1.689 | 29 s | 3,7% | 0,18% |
| @zezeu_animatics "empresta duzentão" | 6,4 mi | 11 s | 3,2% | 3,0% |
| @zezeu_animatics "grupo da família" | 10,6 mi | 17 s | 1,7% | 1,4% |
| @rmhkaiser "gravidade" | 945 mil | 86 s | 8,1% | 0,36% |

Meta de teste: sair de 0,1–0,3% de envios para 1%. Se nenhum passar de 0,5%, trocar o "quem manda pra quem", não o acabamento.

## O que o Instagram diz que pesa
Tempo assistido, curtidas por alcance e **envios por alcance** (envio pesa mais para não seguidores). Conteúdo de IA realista sem aviso é punido (dez/2026) → marcar "conteúdo gerado por IA". Reposts com marca d'água de outra plataforma perdem alcance. Fontes no fim de `pesquisas/PLAYBOOK-VIRAL-2026-12-07.md`.

## TikTok — 112 vídeos medidos (27/10)
- **11–15 s** = melhor mediana (~353 mil views, 1,02% de envios). Acima de 25 s, todas as taxas caem.
- **Animação**: 2× salvamentos e ~3× curtidas vs. não animado.
- Aulas, descontos e demos de produto: ~0% de envios.
- 4 dos nossos 8 TikToks estavam como "Somente eu" → **conferir privacidade = Todos antes de postar**.

## Instagram — 224 posts de 31 contas (embed público)
- Duração quase não separa desempenho (Socialinsider: pico 45–60 s).
- Vence: envio por DM, gancho que funciona sem som em 2 s, formato série/história, collabs.
- Contas de marca que ensinam ou vendem flopam.

## Concorrentes
- **Praktika:** cresceu no BR com professores-criadores falando com o avatar de IA errando de propósito ("erro → reação"). ~890–2.100 anúncios Meta, todos com pessoas reais. Ninguém usa elenco animado → **espaço livre para nós**.
- **Comigo:** app iOS com capivara "Capy"; fundadora fez 2,5 mi em 12 s com piadas de pronúncia.
- **Duolingo BR:** hits orgânicos são trend/meme de 5–15 s com 2–15% de envios; os longos milionários são pagos (0,01% envios). Lição: entretenimento primeiro, mascote atrevido recorrente, produto como prova.

## Nicho "aprender inglês" no Reels (28/10)
- Aula: 2,6–9 mil views mesmo em contas grandes.
- Contraste de confiança (@papateachme): 2,3 mi / 14 s. Curiosidade de cultura pop (@carinafragozo): 2 mi / 118 s. Paródia de personagem BR (Duolingo × criador) multiplica.
- Curto quando é uma piada só; longo só quando é história.

## Criadores animados (09/12)
- Any Malu: 6+ poses/s, 17–22 desenhos/s, close de selfie. Nós: 2 poses, personagem em 15–20% do quadro.
- Duolingo anima "em 1" (~24 imagens novas/s).
- Detalhes: `pesquisas/ESTRATEGIA.md`.

## Método de coleta (reutilizável, sem login)
- IG: página pública do perfil (12 posts) + `/p/<código>/embed/captioned/` (views, duração, curtidas, legenda). Número público = 30–80% do painel.
- TikTok: JSON de reidratação da página + VTT de legenda automática. Retorna 403 depois de ~30 páginas rápidas → espaçar leituras.
- YouTube (transcrição): abrir watch page, pular anúncio, ligar CC, refazer a URL timedtext com `pot=` das performance entries.
