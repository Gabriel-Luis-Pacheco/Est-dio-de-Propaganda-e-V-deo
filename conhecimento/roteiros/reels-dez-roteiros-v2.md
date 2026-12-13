# Seis Reels, 01/12/2026: roteiros v2 (o que foi produzido)

O v1 (`reels-dez-roteiros-v1.md`) foi revisado por 5 agentes:
- leigos (Haiku): 55 anos de Recife, 19 anos de SP, 34 anos em home office;
- especialistas (Sonnet): roteirista de comédia e editor de retenção.

## O que vários viram (decisões)

| Problema | Quantos | Decisão |
|---|---|---|
| R6 vira anúncio de 10 a 17 s; "DIA 30" soa como promessa de prazo; cartão final parado | 4 | Virou "E se você morasse numa cidade onde ninguém fala português?". O app entra numa piada, sem "DIA 30", e a assinatura fica 1 s por cima da cena |
| Mãe e avó fluentes do nada (R4) | 4 | A mãe continua com o inglês dela ("…Ai lóvi iú tú. Agora vem lavar essa louça.") |
| R1: embromation não tem como ser "sobre divórcio" | 2 | Música fictícia ♪ Forever Yours: "essa música é de stalker", e o callback é "STALKER!" no karaokê |
| R2: o sonho com legenda é inventado | 4 | "Volta dez segundos" na fofoca e o callback invertido "…Desde terça, né?" |
| R5: o papagaio que responde é objeto mágico | 3 | O vô contra a assistente de voz ("Nem ela fala inglês.") |
| R3: "yes or no" não fecha; a mãe no mudo não faz sentido | 2 | "Option A or B?" → "Yes! Totally!"; no almoço, "Tá… cortando… tia." |
| "Darling" é tique de IA | 1 | Removido |

O que foi descartado:
- **Trocar "CAGUEI" por "a pizza chegou".** Virou "AMOR, ACABOU O PAPEL!", porque é adulto e a criança não existe no rig.
- **Spotify Wrapped e Duolingo.** Marcas de terceiros.

## Produção

**Motor e cenas:**
- `src/cuts/reelkit.js`: motor comum (atuação do campeão, câmera, legenda com tradução, chip do dia, título e pergunta que se ajustam à largura).
- Os seis cortes: `reel-reuniao`, `reel-cantor`, `reel-serie`, `reel-mae`, `reel-avo`, `reel-cidade`.
- Cenários: `reels-scenes.js` (carro conversível, moto, casamento, quarto, home office, chamada de vídeo, almoço, sala com sofá, cozinha), mais o café, o bar e a rua já existentes.

**Vozes:** ElevenLabs `eleven_v3`, vozes padrão do app por personagem, com tags de emoção.
- 60 falas, ≈ 4.800 caracteres, todas conferidas pela transcrição do Whisper.
- Armadilha: com `language_code: 'pt'`, o v3 TRADUZ falas em inglês ("Yes! Totally!" virou "Sim, totalmente"). Fala em inglês vai com `'en'`.

**R6:**
- Ícone e assinatura atuais (`assets-reels/`, tirados do master de 11/16).
- A tela do app tem "exemplo animado". Sem preço e sem prazo.
