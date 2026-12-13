# 20 — Design para vídeo e post

O celular mostra 1080 px em ~390 px: **tudo aparece a ~36% do tamanho**. Projete olhando pequeno.

## 1. Hierarquia: uma coisa de cada vez
1. **Um foco por quadro** (rosto OU frase OU objeto). O olho lê: rosto → olhar do rosto → texto grande → resto.
2. O personagem **olha** para o que importa: o olhar guia.
3. No máximo **3 níveis** de texto (manchete, fala/legenda, detalhe).
4. Espaço vazio é composição, não sobra; texto encostado em borda é erro.

## 2. Zonas (1080×1920)

| Zona | Valor | Fonte |
|---|---|---|
| Topo livre | 0–270 px (14%) | guia de anúncios Meta (via terceiros) |
| Base livre | 1248–1920 px (35%) | idem; a casa usa a mesma |
| Laterais | 6% (≈65 px) | idem |
| Trilho de botões | x ≥ 960, y 760–1640 | medição da casa (safezone-check) |
| Legenda karaokê | y ≈ 1120 | motor reelkit |

Cheque com `conhecimento/reelkit/tools/safezone-check.mjs` e, em post, `post-lint.py`.

## 3. Tipografia (em px de um canvas de 1080)

| Uso | Tamanho | No celular |
|---|---|---|
| Manchete/gancho | 88–128 | 32–46 |
| Fala/legenda karaokê | 58–72 | 21–26 |
| Apoio | 48+ | 17+ |
| Mínimo absoluto | 40 | 14 |

- Frases curtas, quebra por sentido (nunca artigo sozinho no fim da linha).
- Contorno/sombra quando o fundo é variado.
- Uma família para título, uma para texto. Sem misturar 4 pesos.
- **Contraste**: 4,5:1 (3:1 para texto grande ≥72 px em negrito) — WCAG AA.

## 4. Cor
- Paleta da marca: verde escuro (#14241C e verde-mata), amarelo batata (#F8C637), creme (#FFFDF7). Confirmar tokens atuais no site antes de peça nova.
- 1 cor de destaque por quadro (a palavra que é a piada).
- Cenário com textura e cor própria, **menos contrastado** que o personagem.

## 5. Composição de cena
- Personagem com 40–70% da altura do quadro em plano médio; close para reação. Plano aberto com personagem minúsculo foi reprovado.
- Profundidade: frente (balcão, objeto), meio (personagem), fundo (parede, janela).
- Linha de ação clara na pose; silhueta legível pintando tudo de preto (se a pose some na silhueta, refaça).

## 6. Capa
Quadro 0 = capa. Ver a miniatura em 25% e na grade 3:4: rosto + 3–6 palavras legíveis; nada importante nas bordas.

## 7. UX da peça
Quem assiste é usuário: sem som, com o dedo pronto, distraído.
- Entende em 2 s sem som?
- Sabe o que fazer no fim (mandar, salvar, comentar) sem pensar?
- Texto aparece **antes** de ser preciso e fica tempo de ler (≤ 20 caracteres/s).

## 8. Sinais de design de IA ou amador (refazer)
Gradiente roxo/azul sem motivo; vidro fosco em tudo; emoji no lugar de ícone; bolhas 3D soltas; 3 cards iguais centralizados; texto pequeno cinza; sombra diferente em cada elemento; personagem flutuando sem sombra de contato; fonte "da moda" sem relação com a marca; dashboard falso.

## 9. Revisão (5 segundos)
Mostre o quadro por 5 s a alguém: o que era? quem falou? o que devo fazer? Se errar um, refaça a hierarquia antes do acabamento.
