# 06 — Personagens e arte

## Elenco (Batata City)
12 moradores humanos + **Tato** (batata coach, o único com volume/3D). Mascote do app nos vídeos: `assets/batatalk-mascot.png` (batata com bandeira dos EUA no fundo amarelo) — não a batatinha genérica.

Usados nos Reels: **Caio** (protagonista jovem, "precisa de roteiro pra vida real"), **Yasmin/Mina** (sketchbook azul nº07, lápis amarelo), **Thiago**, **Kenji**, **Sora** (nikkei brasileiro, ele/dele, nunca troca para o português), **Priya** (recrutadora, ela), **Vera** (vizinha da vassoura), **Nina**, **Marcos**, **Beto**, **Helena** (a gringa), **Jax** (stand-up), **Malik** (cético simpático), **Gus**.

## Regras de construção (nível Duolingo)
- Cabeça ≈ 1/3 da altura; esclera branca com pupila grande, dois brilhos e pálpebra que corta.
- Membros em tubo de largura constante, **sem contorno**, cor saturada, membro de trás mais escuro, sombra de contato.
- Cada personagem com cor-assinatura e voz únicas.
- Mudanças de visual só no código de design do personagem (`character-designs.js`) e re-render; nunca editar PNG.

## Yasmin canônica (lição cara)
O fundador rejeitou v4–v6 ("todos horríveis", "recupere a identidade da original"). A Yasmin oficial é a do app: chanel preto em sino com franja reta inclinada; olhos brancos com pupila escura; blusa creme com gola redonda branca; vestido-jardineira A jade; meia-calça ameixa; sapatos laranja; sketchbook azul nº07; lápis amarelo.
- **"PEGA A QUE JÁ TEMOS E MELHORA"**: nunca recriar, melhorar no lugar (sombra interna do cabelo, sombra da franja, blush redondo, dobras da saia, botões amarelos, sapato boneca, mãos com polegar, poses reais de gesto).
- Manter proporções infantis/jovens (cabeça grande, corpo curto em sino). Redesign "adulto, 4 cabeças" foi rejeitado.

## Estilo
- **Um estilo só: vetorial chapado.** Sem pintura, foto ou cena raster de IA em superfície de marca. Tato é a exceção com volume.
- Cenários ricos: padrões de papel de parede, piso, janelas com cortina, tapetes, cones de luz. "Design muito simples" = rejeitado.
- Objetos na mão e acessórios de cabeça presos ao rig (nunca DOM solto: descola).
- SVG como `<img>` não carrega fonte: texto legível vai por cima em HTML/canvas.

## Barra de qualidade
- Referências do fundador: **Any Malu** (6+ poses/s, close) e **Duolingo** (animado "em 1", ~24 imagens/s). "Nossos personagens são mais simples e feios", "animação porca" — o rig antigo em plano aberto não deve voltar.
- Rotas de melhoria em `pesquisas/ESTRATEGIA.md`. Orçamento de estúdio externo foi recusado ("você tem que chegar naquele nível por você mesmo").
- **Nada pago para design**: nada de gerador de imagem pago; explorar com SVG à mão, renders locais e estudo de frames de referência.
