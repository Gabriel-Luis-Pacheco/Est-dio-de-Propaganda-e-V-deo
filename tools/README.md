# Ferramentas da skill (toolchain do Reel)

Tudo que a skill usa para produzir e checar Reels, dentro desta pasta. Nada aqui é baixado da internet sem pedido explícito; quando é instalado, a versão está fixada.

| Pasta / arquivo | O que é | Como preparar |
|---|---|---|
| `toolchain/setup.py` | Copia **ffmpeg 6.1.1** e **ffprobe 4.0.2** (binários já instalados em `batatalk-launch-video/`) para `toolchain/bin/` | `python tools/toolchain/setup.py` |
| `toolchain/` (`package.json`) | **HyperFrames 0.8.91** (composição HTML determinística) e **GSAP 3.15.1** | `cd tools/toolchain && npm install --ignore-scripts` |
| `remotion/` (`package.json`) | **Remotion 4.0.549** + React 18.3.1 (variantes programáticas do Reel) | `cd tools/remotion && npm install` |
| `remotion/finish.py` | Converte o render para yuv420p com faixa TV e faststart | `python finish.py entrada.mp4 saida.mp4` |
| `check_tools.py` | Confere tudo acima e mostra o que falta | `python tools/check_tools.py` |

## Ordem de uso
1. `python tools/check_tools.py` — veja o que falta.
2. Para os testes da skill que precisam de `ffmpeg`/`ffprobe` no PATH (release-gate, stage-gate, creative-audit):
   ```powershell
   $env:PATH = "C:\caminho\da\skill\tools\toolchain\bin;" + $env:PATH
   ```
3. Rodar os testes: `python tests/test_stage_gate.py`, `python tests/test_release_hardened.py`, `python tests/test_creative_audit.py`, `python tests/test_reel_lint.py`, `python tests/test_reel_qa.py`, `python tests/test_post_lint.py`, `python tests/test_examples.py`, `node --test tests/test_blink.mjs`.

## Limites
- **Licença do Remotion:** grátis até 3 pessoas; acima disso, plano pago. Confirmar antes de publicar render. Ver [guia 11](../references/reels/11-motores-de-producao.md).
- **Blender e Unreal:** não instalados; 3D só quando o conceito pedir ([guia 11](../references/reels/11-motores-de-producao.md)).
- **Skills de IA paga** (geradores de vídeo, voz e música): não instaladas; usam créditos e pedem OK ([guia 12](../references/reels/12-ferramentas-e-skills.md)).
- **Publicação:** nenhuma ferramenta aqui posta, agenda ou responde em nome do dono.

## Decisões registradas
- Blender, Unreal, geradores pagos e publicação ficam fora por decisão (ver seção Limites).
- Pacote de skills do Remotion: não instalado; não há pacote oficial no npm, e o existente é de terceiro e versão 0.1.0.

## Estado verificado (13/12/2026)
- `check_tools.py`: ffmpeg, ffprobe, node, python, Remotion, HyperFrames, GSAP, Edge e numpy presentes.
- Testes que dependem de `ffprobe` (stage-gate, release-hardened, creative-audit) passaram com o toolchain no PATH.
- O render do Remotion e o `reel-qa` foram testados antes, com o fixture.
