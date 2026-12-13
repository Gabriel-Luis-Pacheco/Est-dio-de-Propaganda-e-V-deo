# 05 — Vozes e áudio

## Vozes brasileiras nativas (ElevenLabs, modelo eleven_v3)
| Apelido | Voz | ID | Usar para |
|---|---|---|---|
| brHomem | Gustavo Sancho | v3a2WxCpk7965Lwrexlc | pais, tios, homens adultos |
| brJovem | Lug | JbtmZKGqWs5YPYHzxSDV | Caio, narrador jovem |
| brMoca | Mariana | tZ2oxQJXfOrGrN7iKnta | Yasmin, narradora |
| brMoca2 | Emanuelly | qyjMqFFepSvDstfU5WYK | segunda moça |
| brMae | Carla | x8FWrDHAK5xiFTJLpnHq | mães |
| brVo | Edna | FrCDCQwye0euHmliGxP9 | avós |
| brTio | Sergio | RGbeQtiShYRDVCrd9b9w | **evitar para homens**: mede ~240–320 Hz, soa feminino |

- Falas em inglês de personagens gringos (Sora, Priya etc.): vozes do elenco com `lang: 'en'`; Priya é mulher → voz feminina.
- Como achar ID novo: a chave da API não tem `voices_read`; abrir voice-library?search=<nome> logado, tocar o preview e ler `/voices/<id>/` no src do áudio.

## Conferência de gênero/altura (obrigatória)
O fundador pegou vozes de gênero errado. Meça f0 por autocorrelação (o f0 do voices.json falha em gritos): homem ~100–180 Hz. Falas "gringo" de Sora/Jax também saem altas (~200–240).

## Gritos, risadas, efeitos
- Grito: take eleven_v3 com tags `[SCREAMING…]` + saturação/eco no ffmpeg. TTS calmo "gritando" soa robótico e foi rejeitado.
- Risada: gravações reais (Mixkit, licença livre) **só depois da punchline**. Risada sintética = rejeição imediata.
- SFX com função (pisão, flush, ronco, sino), não whoosh em toda transição. Rampas de 2 ms para evitar picos inter-amostra.

## Tratamento
- Narração: `atempo=1.12` (guardar `<id>-orig.wav`). Diálogo de esquete: `atempo 1.18`.
- Música sob a voz: ganho ~0,3; ambiência ~0,45; voz sempre ≥ 6–8 dB acima. Medir stems, não confiar na intenção.
- Master: −16 LUFS, −2 dBTP.
- Whisper erra tempos de palavras curtas em TTS hesitante: alinhar por sílabas dentro das janelas de energia.

## Custos e autorização
- ElevenLabs = plano Creator (121k créditos/mês, renova dia 1). Gasto sai dos créditos do plano, não de dinheiro extra — **reportar caracteres enviados** a cada rodada (ex.: 763 caracteres na reescrita de z19/z20; 2.633 na rodada anterior; ~3,7k para 61 falas em z1–z10).
- Qualquer outra voz/serviço pago: pedir OK antes.
- Política: "Vozes geradas por IA" quando pertinente; marcar conteúdo de IA no post.
- Honestidade: o agente **mede** o áudio (loudness, silêncio, pitch, transcrição), não ouve. Nunca dizer "aprovado por audição".

## Pipeline de voz (resumo)
1. Adicionar falas em `audio/eleven-lines.mjs` (id, voz, texto, lang).
2. `V8P_TTS_AUTORIZADO=1 OPENAI_API_KEY= node --env-file=../.env v8-publica/tools/voice-eleven.mjs <ids>` (cada take é transcrito; se o texto não bate, refaz uma vez).
3. Narração: renomear para `<id>-orig.wav` e aplicar atempo.
4. `node audio/analyze-voices.mjs` → `generated/voices.json`.
5. Nunca rodar comando de TTS logo depois de um patch na mesma chamada de shell (já apagou todas as takes uma vez). Use `ONLY=id1,id2`.
Código em `reelkit/tools/voice-eleven.mjs` e `reelkit/audio/eleven-lines.mjs`. A chave entra só por `--env-file`; nunca imprimir `.env`.
