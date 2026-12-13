# 08 — Pipeline técnico (reelkit) e armadilhas

O código-fonte de referência está em `reelkit/`. Ele roda dentro do projeto `batatalk-launch-video/v8-publica` do repositório do site (depende do rig do elenco, de `film.js`, `render.mjs`, `score.mjs` e `build.mjs`). Aqui ele serve como **modelo e documentação**, não como pacote independente.

## Como um Reel é descrito (reelkit.js)
Cada Reel é um arquivo `src/cuts/reel-zNN-*.js` que exporta uma spec:
- `SEG`: falas em ordem (id da voz, gap). As chaves viram marcadores em `c` (`c[k] = S.at`).
- `timeline(S, W)`: calcula os tempos de eventos; `W(k, /regex/)` devolve o tempo de uma palavra da fala `k`. **Os tempos de palavra são calculados aqui e guardados em `c`** (ex.: `c.paguei = W('n4', /levei/)`). Dentro de `props`, `W` é outra coisa (criador de div de cena) — não misture.
- `shots`: planos com `f/f2` (enquadramento inicial/final), `noSplit`, `creep`, `bump/amp`, `shake`.
- Opções: `tempo: 1` (sem isso, `put()` divide os pontos da voz por 1,18 e corta o fim das falas), `karaoke: {max: 3}`, `capFont/capX/capY`, `title`, `question`, `titleEnd`, `c.cta`, `transBig`, `titleY/questionY`.
- Jump-cut automático (`midOf`) só acontece se o plano tem > 1,9 s, não tem `f2`, não tem `noSplit` e não começa em 0.
- A pergunta final espera o fade do título: `pin(ques, t, Math.max(c.cta, (c.titleEnd ?? 2.3) + 0.17), …)`.

## Render
```bash
export V8P_HASH_SCOPE=film OUT="entrega/v8-publica/<pasta>"
V8P_HASH_IGNORE='<todos os outros reel-z*.js separados por |>' bash v8-publica/tools/render-reels-z.sh zNN
```
Ordem quando voz/timeline mudam: `export-timeline` → `score` → `build`. `build.mjs` mistura `audio/out/<cut>/mix.wav`, que só `score.mjs --cut X` escreve — sem isso o MP4 sai com a mixagem velha (vozes dessincronizadas).

Stills e folhas:
```bash
node v8-publica/tools/stills.mjs --cut zNN --format 9x16 1.0 3.5 7.2 --out logs/dir
bash logs/sheet.sh logs/dir 4 folha.png
```

## Armadilhas que já custaram entregas
- **Hash de fontes:** editar qualquer fonte do filme durante um render aborta ("as fontes do filme mudaram"). Com sessões paralelas, use `V8P_HASH_IGNORE` (regex) listando os outros Reels, e `V8P_HASH_SCOPE=film`.
- **Render que "passa" com chunks velhos:** `render.mjs` pode morrer com EBUSY no Windows e o build ainda "suceder" com chunks antigos. Confira o código de saída e o log ("exit 0"), não o echo.
- **Colisão de nomes:** nunca nomeie um marcador da timeline igual a uma chave de SEG (bug c.d1 do z18).
- `mv walk`: offsets acumulam depois de t1. `tk` = virada de cabeça em −1..1, não graus.
- Antebraço com ângulo NEGATIVO cruza o corpo; positivo aponta para fora. Em vista q34, o braço do lado oposto ao olhar fica ATRÁS do corpo → prop na mão da frente.
- Dois personagens de braços cruzados lado a lado se atravessam.
- Duas instâncias do mesmo SVG inline com ids iguais → olhos brancos na segunda (uniquificar ids).
- Câmera clampada na borda do mundo: dê folga vertical ao cenário.
- Cantos transparentes viram preto no MP4 (iframe opaco sem GPU): `opacity: .999` no iframe e scan de alfa/preto antes de entregar.
- Arquivos com CRLF (`analyze-voices.mjs`, `render.js`): use edição exata, não string-replace ingênuo.
- Heredoc com aspas/CSS quebra no Bash: escreva arquivos com a ferramenta de escrita.
- `rm -f` em pastas de log pode ser bloqueado pela checagem de segurança: use pastas novas.
- Máquina com pouca RAM: renders em chunks de 2–3 s, um navegador; nunca matar processos do Codex.

## QC técnico (todo MP4)
- `preto [] congelado [] silêncio []` (holds intencionais anotados).
- h264 / bt709 / aac / loudness PASS.
- Folha 2 fps revisada visualmente. QC técnico ≠ aprovação artística.
