#!/usr/bin/env python3
"""Regras de texto da marca, compartilhadas por reel-lint.py e post-lint.py.

Pega o que é objetivamente proibido (claim falso, público menor de idade,
comparação sem prova, depreciação de concorrente, link, álcool) e sinais de
texto genérico de IA. Não julga graça nem gosto. Biblioteca padrão apenas.

Verdade do produto em references/product.md. Regras legais em
references/reels/19-marca-comparacao-e-lei.md.
"""
from __future__ import annotations

import re

ERROR, WARN = "ERROR", "WARN"


def _re(pattern: str) -> re.Pattern[str]:
    return re.compile(pattern, re.I)


# O BataTalk exige 18+ (termos, 07/12/2026). Oferecer o produto para criança é
# falso e publicidade infantil. Falar COM a mãe sobre o inglês DELA é permitido.
CHILD_OFFER = _re(
    r"\b(para|pra|pras|pros) (as |os )?(crian[cç]as?|criançada|criancada|pequenos|adolescentes)\b"
    r"|\b(infantil|kids)\b"
    r"|\bensine (o |a )?(seu|sua) filh[oa]\b"
    r"|\b(seu|sua|o seu|a sua) filh[oa] (vai |pode |precisa |já pode |comece a )?(aprend\w+|pratic\w+|treinar|estudar)\b"
    r"|\bfilh[oa] (aprenda|aprender|fale|falar) (ingl[eê]s|um idioma)\b"
    r"|\b(aplicativo|app|curso|plano) (para|pra) (o |a )?(seu|sua) filh[oa]\b"
)

# Promessas que ninguém provou.
CLAIMS = [
    ("E_CLAIM_PRAZO", _re(r"\b(fluente|fluência|aprend\w+|fal[ea]r?) [^.!?]{0,30}\bem \d+ (dias?|semanas?|meses|mês)\b"),
     "promessa de prazo sem evidência"),
    ("E_CLAIM_FLUENCIA", _re(r"\b(fica|fique|ficar|vire|virar|seja) fluente\b|\bfluência garantida\b"),
     "promessa de fluência sem evidência"),
    ("E_CLAIM_NATIVO", _re(r"\bfal[ea]r? como (um )?nativo\b"), "'falar como nativo' não tem prova"),
    ("E_CLAIM_GARANTIA", _re(r"\b(resultado|viral|aprendizado) garantid[oa]\b|\bgarantimos que (você )?(vai|aprende)\b"),
     "garantia de resultado não existe"),
    ("E_CLAIM_SUPERLATIVO", _re(r"\bo melhor (app|aplicativo|curso|método|jeito de aprender)\b|\bn[uú]mero 1\b"),
     "superlativo sem pesquisa comparativa"),
    ("E_CLAIM_SOTAQUE", _re(r"\bnota (do|de|no) (seu )?sotaque\b|\bpron[uú]ncia perfeita\b"),
     "o produto não dá nota de sotaque nem promete pronúncia perfeita"),
]

# "Grátis" só é erro quando fala da oferta; a primeira lição não pede cadastro,
# mas não existe plano gratuito.
FREE_WORD = _re(r"\bgr[aá]tis\b|\bde gra[cç]a\b|\bgratuit[oa]s?\b|\bfree\b")
OFFER_WORD = _re(r"\b(batatalk|app|aplicativo|curso|plano|li[cç][aã]o|teste|baix\w+|assin\w+)\b")

COMPETITORS = _re(
    r"\b(duolingo|duo lingo|busuu|babbel|cambly|preply|praktika|elsa speak|open english|memrise|"
    r"wizard|cna|fisk|ccaa|yázigi|yazigi|cultura inglesa|rosetta stone|talkpal|app comigo|comigo\.ai)\b|\bcoruja (verde|do app)\b"
)
THIRD_PARTY_ASSET = _re(
    r"\b(logo|mascote|coruja|tela|ícone|icone|interface|trilha sonora|jingle) (do|da) "
    r"(duolingo|busuu|babbel|cambly|preply|praktika|open english|wizard|cna)\b|\bcoruja verde\b"
)
DENIGRATE = _re(
    r"\b(lixo|in[uú]til|n[aã]o serve|n[aã]o ensina|n[aã]o presta|engana[cç][aã]o|golpe|perda de tempo|"
    r"n[aã]o funciona|furada|porcaria|ruim|fraco|p[eé]ssimo)\b"
)

ALCOHOL = _re(r"\b(álcool|alcool|alcoólic\w*|cerveja\w*|vinho\w*|cacha[cç]a\w*|bêbad\w*|bebad\w*|pinga|whisky|vodka|tequila)\b")
LINK = _re(r"https?://|www\.|\.com\b|\bbaixe\b|\bbaixa o app\b|\bbaixar o app\b")
LINK_BIO = _re(r"link na bio")
RISK_WORD = _re(r"\bgarant(ido|ida|imos)\b|resultado certo|viral garantid\w*")

# Isca de engajamento: o Facebook rebaixa pedidos de voto, share, comentário
# ou marcação sem ação específica; Instagram não recomenda redes de comentário.
BAIT = _re(
    r"\b(comenta|comente) (sim|não|eu|aqui|qualquer coisa|quero)\b|\b(siga|segue) (pra|para) mais\b"
    r"|\bcurt[ea] se\b|\bmarca \d+ amig|\bmarque \d+ amig|\bcompartilh\w+ se (você )?concord|\bsalva esse post agora\b"
    r"|\bassista at[eé] o (fim|final)\b"
)

# Frases que soam texto de IA ou anúncio genérico em português.
SLOP = [
    "você não vai acreditar", "isso muda tudo", "o segredo", "desvende", "descubra como", "descubra o",
    "transforme sua", "transforme a sua", "eleve seu", "eleve o seu", "destrave seu", "destrave o seu",
    "potencial", "mergulhe", "sua jornada", "nessa jornada", "no mundo de hoje", "no mundo atual",
    "nos dias de hoje", "game changer", "revolucion", "incrível", "prepare-se", "imagine só",
    "já parou pra pensar", "a verdade que ninguém", "ninguém te contou", "chegou a hora",
    "sem mais delongas", "experiência única", "de forma simples e rápida", "o futuro do aprendizado",
    "siga para mais", "marque alguém que", "desbloqueie", "potencialize", "alavanque", "em um só lugar",
]
NOT_ONLY = _re(r"\bn[aã]o é (só|apenas) [^.!?]{2,40}[,.;] é\b|\bmais do que [^.!?]{2,40}[,.;] é\b")
EMOJI = re.compile("[\U0001F300-\U0001FAFF\U00002600-\U000027BF]")


def text_findings(texts: list[tuple[str, str]], data: dict) -> list[tuple[str, str, str, str]]:
    """Recebe [(onde, texto)] e o documento; devolve [(sev, code, onde, msg)]."""
    out: list[tuple[str, str, str, str]] = []
    seen: set[tuple[str, str]] = set()

    def add(sev: str, code: str, where: str, msg: str) -> None:
        if (code, where) not in seen:
            seen.add((code, where))
            out.append((sev, code, where, msg))

    competitors: set[str] = set()
    for where, text in texts:
        if not text:
            continue
        low = text.lower()
        if CHILD_OFFER.search(text):
            add(ERROR, "E_PUBLICO_MENOR", where,
                "oferece o produto a criança ou adolescente; o BataTalk é 18+ (falar do inglês do adulto é permitido)")
        for code, rx, msg in CLAIMS:
            if rx.search(text):
                add(ERROR, code, where, msg)
        if FREE_WORD.search(text):
            sev = ERROR if OFFER_WORD.search(text) else WARN
            add(sev, "E_CLAIM_GRATIS" if sev == ERROR else "W_GRATIS", where,
                "não existe plano grátis; diga 'a primeira lição não pede cadastro' se for o caso")
        hit = COMPETITORS.search(text)
        if hit:
            competitors.add(hit.group(0).lower())
            if DENIGRATE.search(text):
                add(ERROR, "E_DEPRECIA_CONCORRENTE", where,
                    f"texto deprecia concorrente ({hit.group(0)}); CONAR e CDC vedam")
        if THIRD_PARTY_ASSET.search(text):
            add(ERROR, "E_ATIVO_DE_TERCEIRO", where, "usa marca, mascote ou tela de outra empresa")
        if ALCOHOL.search(re.sub(r"não\s+alcoólic\w*", "", text, flags=re.I)):
            add(ERROR, "E_ALCOOL", where, "menção a álcool (proibido na marca)")
        hits = sorted({c for c in SLOP if c in low})
        if NOT_ONLY.search(text):
            hits.append("não é só X, é Y")
        if hits:
            add(WARN, "W_SLOP_CLICHE", where, f"cara de texto genérico: {', '.join(hits)}; troque por fala específica")
        if "—" in text:
            add(WARN, "W_TRAVESSAO", where, "travessão longo é marca comum de texto de IA; use ponto ou vírgula")
        if len(EMOJI.findall(text)) > 3:
            add(WARN, "W_EMOJI_EXCESSO", where, "mais de 3 emojis no mesmo texto")
        if BAIT.search(text):
            add(WARN, "W_ISCA_ENGAJAMENTO", where, "pedido genérico de interação é tratado como isca")

    visual_mentions = [w for w, t in texts if w.endswith("visual") and COMPETITORS.search(t or "")]
    if competitors:
        comp = data.get("comparativo") or {}
        kind = comp.get("tipo")
        if kind == "situacao":
            if comp.get("afirma_sobre_concorrente") is not False:
                add(ERROR, "E_COMPARATIVO_SEM_PROVA", "comparativo",
                    "tipo 'situacao' exige afirma_sobre_concorrente: false (a piada é sobre o hábito de quem assiste)")
        elif kind == "recurso":
            missing = [k for k in ("claim", "prova_url", "verificado_em") if not comp.get(k)]
            if missing:
                add(ERROR, "E_COMPARATIVO_SEM_PROVA", "comparativo",
                    "comparação de recurso sem " + ", ".join(missing))
        else:
            add(ERROR, "E_COMPARATIVO_SEM_PROVA", "comparativo",
                f"cita {', '.join(sorted(competitors))} sem o bloco 'comparativo' (ver references/reels/19)")
        if visual_mentions:
            add(WARN, "W_CONCORRENTE_NA_TELA", visual_mentions[0],
                "concorrente descrito na imagem: não desenhe logo, mascote nem tela alheia")
    return out
