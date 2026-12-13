# Motor Remotion do Reel (BataTalk)

Motor programático de Reels: tempo, texto e legenda vêm do `reel.json` (o mesmo que `scripts/reel-lint.py` valida). Personagens, rig e voz do elenco continuam no **reelkit** (`conhecimento/reelkit/`); aqui fica a camada de tempo e de variantes.

## Licença (verificar antes de uso comercial)
Remotion é grátis para empresas com até **3 pessoas**. Acima disso, é preciso Company License. Números e preços em [references/reels/11-motores-de-producao.md](../../references/reels/11-motores-de-producao.md). **Confirmar o número de pessoas antes de publicar qualquer render.**

## Instalação (já feita)
```powershell
cd tools/remotion
npm install
```
Versões fixadas em `package.json`: `remotion` e `@remotion/cli` 4.0.549, React 18.3.1.

## Render do fixture
Usa o Edge já instalado (evita baixar o Chrome Headless Shell do Remotion):
```powershell
npx remotion render src/index.ts Reel out/reel.mp4 --props=../../evals/reels/good-recado-grupo-familia.json --browser-executable="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --pixel-format=yuv420p
```
Depois, converter para yuv420p com faixa TV (o Remotion entrega yuvj420p):
```powershell
$env:FFMPEG = "<caminho do ffmpeg>"
python finish.py out/reel.mp4 out/reel-final.mp4
```
Depois, o QA objetivo:
```powershell
python ../../scripts/reel-qa.py out/reel-final.mp4 --beat-sheet ../../evals/reels/good-recado-grupo-familia.json
```

## Áudio
Sem `audio` nas props, o vídeo sai mudo e o `reel-qa` acusa `E_SEM_AUDIO`. Para incluir voz ou música: colocar o arquivo em `public/` e passar `"audio": "nome.wav"` nas props. Testado com um tom de 440 Hz gerado localmente: o áudio entra e o QA mede −21,8 LUFS (acusa `W_LOUDNESS`, como deve). Voz real do elenco: via reelkit ou TTS, que exige OK do dono por ser pago.

## Estado verificado (13/12/2026)
- `tsc --noEmit`: sem erros.
- Render do fixture de 11,2 s, 1080×1920, 30 fps: concluído.
- `reel-qa` sobre o render final sem áudio: 0 WARN de movimento; só `E_SEM_AUDIO`, esperado enquanto não há voz.
- O placeholder de cena é só tempo e texto: não representa o elenco nem a arte final.

## Variantes
- `variants/recado-grupo-trabalho.json`: mesma estrutura do fixture, com texto de ambiente de trabalho. Lint: 0 ERROR, 0 WARN. Render: OK. `reel-qa`: só `E_SEM_AUDIO`.
- Para criar outra variante: copiar um JSON, trocar texto e rodar `reel-lint.py` antes do render. A pontuação de ideia não é recalculada pelo motor; uma variante nova precisa de nova ficha em [02](../../references/reels/02-ideias-e-pontuacao.md).

## Decisões
- **Pacote de skills do Remotion:** não há pacote oficial no npm (`@remotion/skills` e nomes próximos dão 404). Existe `@remotion-skill-pack/core` 0.1.0 (MIT, publicado em 11/06/2026, de autor individual). **Não instalado**: versão 0.1.0 de terceiro, sem revisão, em um repositório que roda código de render. A documentação oficial do Remotion é a referência.
- **Voz:** não gerada. Voz paga exige OK do dono para cada lote (ver [05 do conhecimento](../../conhecimento/05-vozes-e-audio.md)).
- **Personagem e cena final:** ficam no reelkit; este motor é o placeholder de tempo e texto.
