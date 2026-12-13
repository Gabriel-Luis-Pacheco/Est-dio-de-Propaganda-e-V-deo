#!/usr/bin/env python3
"""Lint de beat sheet para Reels (rota REELS, references/reels/).

Verifica estrutura, timing, texto, legenda, rótulo, claims, público, funil,
emoção e pontuação de ideia de um `reel.json` (regras de texto em brand_rules.py). Não julga graça nem gosto: pega o que é objetivamente fora dos
padrões documentados em references/reels/. Biblioteca padrão apenas.

Uso:
  python scripts/reel-lint.py reel.json            # texto legível
  python scripts/reel-lint.py reel.json --json     # saída JSON
  python scripts/reel-lint.py reel.json --strict   # WARN também falha

Códigos de saída: 0 sem ERROR; 1 com ERROR (ou WARN com --strict); 2 arquivo inválido.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import brand_rules  # noqa: E402

ERROR, WARN, INFO = "ERROR", "WARN", "INFO"
TOL = 0.05  # segundos de tolerância em comparações de tempo

LOOP_METHODS = {"match", "line", "question", "callback"}
REQUIRED_KEYS = ["id", "duration_s", "beats", "hook", "second_hook", "payoff", "loop", "captions"]
FATAL_KEYS = [
    "quem_manda_pra_quem",
    "entende_sem_som",
    "uma_etapa_por_piada",
    "formato_unico",
    "sem_pitch",
    "seguro_para_marca",
]
SCORE_MAX = {
    "identificacao": 15,
    "gancho_frame0": 15,
    "escalada_virada": 10,
    "violacao_benigna": 10,
    "segundo_gancho": 10,
    "loop": 10,
    "motivo_envio": 10,
    "produzivel": 5,
    "duracao": 5,
    "testavel": 10,
}
STOP = {
    "a", "o", "as", "os", "um", "uma", "de", "da", "do", "das", "dos", "e", "em", "no",
    "na", "nos", "nas", "que", "pra", "para", "por", "com", "se", "eu", "tu", "me", "te",
    "seu", "sua", "é", "ou", "ao", "já", "mais", "não", "sim", "quem", "isso", "esse",
    "essa", "ele", "ela", "voce", "você", "tem", "ter", "foi", "ser",
}

SEND_RE = re.compile(r"\b(manda|mande|mandar|marca|marque|envia|envie|encaminha|encaminhe)\b", re.I)
TAP_RE = re.compile(r"\bcomenta\b|\bcomente\b|\bcomentar\b", re.I)
SELL_RE = re.compile(r"\b(assine|assinar|plano|pre[cç]o|compre|promo[cç][aã]o|desconto|teste o app|experimente o)\b|R\$", re.I)
WORD_RE = re.compile(r"\w+(?:['’]\w+)*")

FUNNEL = {"topo", "meio", "fundo"}
EMOTIONS = {
    "riso", "identificacao", "constrangimento", "ansiedade_comica", "surpresa", "orgulho",
    "indignacao_leve", "ternura", "curiosidade", "nostalgia", "alivio", "admiracao",
}
READ_CPS_MAX = 20.0  # caracteres por segundo de texto na tela


def words(text: str) -> int:
    return len(WORD_RE.findall(text or ""))


def content_tokens(text: str) -> set[str]:
    return {t.lower() for t in WORD_RE.findall(text or "") if len(t) > 2 and t.lower() not in STOP}


def band(total: int) -> str:
    if total >= 85:
        return "ótima"
    if total >= 70:
        return "boa"
    if total >= 55:
        return "fraca"
    return "ruim"


def all_texts(data: dict) -> list[tuple[str, str]]:
    """Todo texto que o público vê ou ouve, mais a descrição visual."""
    parts: list[tuple[str, str]] = [("hook.text", str((data.get("hook") or {}).get("text", "") or ""))]
    for i, b in enumerate(data.get("beats", []) or []):
        bid = b.get("id", f"b{i + 1}")
        parts.append((f"{bid}.vo", str(b.get("vo", "") or "")))
        parts.append((f"{bid}.visual", str(b.get("visual", "") or "")))
        for j, t in enumerate(b.get("on_screen", []) or []):
            parts.append((f"{bid}.on_screen{j}", str(t.get("text", "") or "")))
    cap = data.get("captions", {}) or {}
    parts.extend((f"captions.{k}", v) for k, v in cap.items() if isinstance(v, str))
    parts.append(("captions.hashtags", " ".join(str(h) for h in cap.get("hashtags", []) or [])))
    return parts


def stimulus_time(item: str, beat_start: float) -> float:
    """Estímulo "nome@12.3" acontece em 12.3 s; sem "@", no início do beat."""
    if "@" in item:
        try:
            return float(item.split("@", 1)[1])
        except ValueError:
            return beat_start
    return beat_start


def lint(data: dict) -> list[dict]:
    findings: list[dict] = []

    def add(sev: str, code: str, where: str, msg: str) -> None:
        findings.append({"severity": sev, "code": code, "where": where, "message": msg})

    # 1. Estrutura obrigatória
    for key in REQUIRED_KEYS:
        if key not in data:
            add(ERROR, "E_SCHEMA", key, f"campo obrigatório ausente: {key}")
    if any(f["code"] == "E_SCHEMA" and f["where"] in ("duration_s", "beats") for f in findings):
        return findings

    try:
        dur = float(data["duration_s"])
    except (TypeError, ValueError):
        add(ERROR, "E_SCHEMA", "duration_s", "duration_s precisa ser número")
        return findings
    if dur <= 0:
        add(ERROR, "E_SCHEMA", "duration_s", "duration_s precisa ser maior que zero")
        return findings

    if not data.get("format"):
        add(WARN, "W_FORMATO", "format", "informe o formato (e-se, nessa-cidade, tipos, recado, esquete, loop-predio, stand-up)")

    # 2. Duração
    if dur > 60:
        add(ERROR, "E_DURACAO_MAX", "duration_s", f"{dur:.1f} s passa de 60 s para Reel orgânico")
    elif dur > 34 + TOL or dur < 11 - TOL:  # faixa do guia 06: 11–34 s
        add(WARN, "W_DURACAO_FORA", "duration_s",
            f"{dur:.1f} s fora da faixa-padrão de 11–34 s: justifique por escrito no beat sheet")

    # 3. Beats: contíguos, sem silêncio morto, falas com ritmo plausível
    beats = data["beats"]
    if not isinstance(beats, list) or not beats:
        add(ERROR, "E_BEATS_VAZIO", "beats", "beats precisa ser uma lista não vazia")
        return findings
    prev_end = 0.0
    for i, b in enumerate(beats):
        bid = b.get("id", f"b{i + 1}")
        try:
            s, e = float(b["start"]), float(b["end"])
        except (KeyError, TypeError, ValueError):
            add(ERROR, "E_SCHEMA", bid, "beat sem start/end numéricos")
            return findings
        if abs(s - prev_end) > TOL:
            add(ERROR, "E_CONTIGUO", bid,
                f"beat começa em {s:.2f} s, mas o anterior termina em {prev_end:.2f} s (buraco ou sobreposição)")
        if e <= s:
            add(ERROR, "E_BEAT_VAZIO", bid, "beat com fim menor ou igual ao início")
        prev_end = e
        span = e - s
        kind = str(b.get("kind", ""))
        vo = str(b.get("vo", "") or "").strip()
        if not vo and kind not in ("reaction", "hold"):
            if span > 1.5 + TOL:
                add(ERROR, "E_SILENCIO_MORTO", bid,
                    f"{span:.2f} s sem fala e sem reação declarada (limite 1,5 s; ideal ≤ 0,5 s)")
            elif span > 0.5 + TOL:
                add(WARN, "W_SILENCIO", bid,
                    f"{span:.2f} s sem fala: declare kind 'reaction' ou 'hold' se for intencional")
        if kind in ("reaction", "hold") and span > 1.5 + TOL:
            add(WARN, "W_REACAO_LONGA", bid, f"reação de {span:.2f} s (acima de 1,5 s)")
        if vo and span >= 0.8:
            rate = words(vo) / span
            if rate > 3.8:
                add(WARN, "W_FALA_RAPIDA", bid, f"{rate:.1f} palavras/s (acima de 3,8): calibrar a voz ou cortar")
            if rate < 1.5 and span >= 2.5:
                add(WARN, "W_FALA_LENTA", bid, f"{rate:.1f} palavras/s em {span:.1f} s (abaixo de 1,5)")
        for j, t in enumerate(b.get("on_screen", []) or []):
            y = t.get("y")
            if y is None:
                add(WARN, "W_TEXTO_SEM_Y", bid, f"texto na tela sem posição y: '{t.get('text', '')}'")
            shown = max(float(t.get("until", e)) - s, 0.1)
            cps = len(str(t.get("text", ""))) / shown
            if cps > READ_CPS_MAX:
                add(WARN, "W_TEXTO_CORRIDO", bid,
                    f"{cps:.0f} caracteres/s: não dá para ler ('{t.get('text', '')}' em {shown:.1f} s)")
    if abs(prev_end - dur) > TOL:
        add(ERROR, "E_FIM", "beats", f"beats terminam em {prev_end:.2f} s, mas duration_s é {dur:.2f} s")

    # 4. Estímulos: nenhum intervalo sem novidade acima de 4 s
    frame = data.get("frame", {}) or {}
    height = float(frame.get("h", 1920) or 1920)
    times = {0.0}
    for b in beats:
        s = float(b.get("start", 0.0))
        for item in b.get("stimuli", []) or []:
            times.add(round(min(stimulus_time(str(item), s), dur), 3))
    points = sorted(times) + [round(dur, 3)]
    for a, c in zip(points, points[1:]):
        gap = c - a
        if gap > 4.0 + TOL:
            add(ERROR, "E_ESTIMULO_GAP", f"{a:.2f}-{c:.2f}s",
                f"{gap:.2f} s sem estímulo novo (limite 4 s; alvo ≤ 3 s)")
        elif gap > 3.0 + TOL:
            add(WARN, "W_ESTIMULO_GAP", f"{a:.2f}-{c:.2f}s", f"{gap:.2f} s sem estímulo novo (alvo ≤ 3 s)")

    # 5. Gancho (0–2 s)
    hook = data.get("hook") or {}
    try:
        hs, he = float(hook.get("start", 0)), float(hook["end"])
    except (KeyError, TypeError, ValueError):
        add(ERROR, "E_SCHEMA", "hook", "hook precisa de end numérico")
        hs, he = 0.0, 0.0
    if hs > TOL:
        add(ERROR, "E_GANCHO_INICIO", "hook", "o gancho precisa começar em 0 s")
    dh = he - hs
    if dh > 3.0 + TOL:
        add(ERROR, "E_GANCHO_LONGO", "hook", f"gancho de {dh:.2f} s (limite 3 s; alvo ≤ 2 s)")
    elif dh > 2.0 + TOL:
        add(WARN, "W_GANCHO_LONGO", "hook", f"gancho de {dh:.2f} s (alvo ≤ 2 s)")
    if words(str(hook.get("text", ""))) > 8:
        add(WARN, "W_GANCHO_TEXTO", "hook", "texto do gancho com mais de 8 palavras")
    if not (hook.get("face_visible") or hook.get("speech")):
        add(WARN, "W_GANCHO_SEM_ROSTO_OU_FALA", "hook", "gancho sem rosto visível nem fala: confirme que se entende sem som")

    # 6. Segundo gancho (3–8 s)
    sh = data.get("second_hook")
    if not sh:
        add(ERROR, "E_SEGUNDO_GANCHO_AUSENTE", "second_hook", "segundo gancho obrigatório")
    else:
        try:
            at = float(sh["at"])
        except (KeyError, TypeError, ValueError):
            add(ERROR, "E_SCHEMA", "second_hook", "second_hook.at numérico obrigatório")
            at = -1.0
        if not (3.0 - TOL <= at <= 8.0 + TOL):
            add(ERROR, "E_SEGUNDO_GANCHO_TEMPO", "second_hook",
                f"segundo gancho em {at:.2f} s (deve estar entre 3 e 8 s)")
        if not sh.get("text"):
            add(WARN, "W_SEGUNDO_GANCHO_SEM_TEXTO", "second_hook", "segundo gancho sem texto descrevendo a reviravolta")

    # 7. Payoff e cauda
    pay = data.get("payoff")
    if not pay:
        add(ERROR, "E_PAYOFF_AUSENTE", "payoff", "payoff (virada ou piada principal) obrigatório")
    else:
        try:
            pa = float(pay["at"])
        except (KeyError, TypeError, ValueError):
            add(ERROR, "E_SCHEMA", "payoff", "payoff.at numérico obrigatório")
            pa = -1.0
        if pa > dur + TOL or pa < 0:
            add(ERROR, "E_PAYOFF_TEMPO", "payoff", f"payoff em {pa:.2f} s fora do vídeo")
        elif round(dur - pa, 3) > 4.0 + TOL:
            add(WARN, "W_CAUDA_LONGA", "payoff",
                f"{dur - pa:.2f} s depois do payoff: corte logo depois da piada (alvo ≤ 4 s)")

    # 8. Loop
    loop = data.get("loop")
    if not loop:
        add(ERROR, "E_LOOP_AUSENTE", "loop", "loop obrigatório (match, line, question ou callback)")
    else:
        method = loop.get("method")
        if method not in LOOP_METHODS:
            add(ERROR, "E_LOOP_METODO", "loop", f"loop.method inválido: {method!r}")
        first, last = str(loop.get("first_frame", "") or "").strip(), str(loop.get("last_frame", "") or "").strip()
        if not first or not last:
            add(ERROR, "E_LOOP_FRAMES", "loop", "informe first_frame e last_frame (o mesmo plano/expressão)")
        elif method == "match" and first.lower() != last.lower():
            add(WARN, "W_LOOP_MATCH", "loop", "método 'match' pede o mesmo plano: first_frame e last_frame diferem")

    # 9. Captions
    cap = data.get("captions") or {}
    send = str(cap.get("send_line", "") or "")
    if not SEND_RE.search(send):
        add(ERROR, "E_ENVIO_AUSENTE", "captions.send_line",
            "legenda sem pedido de envio para uma pessoa específica (é o gargalo da conta)")
    first_line = str(cap.get("first_line", "") or "")
    if not first_line:
        add(WARN, "W_LEGENDA_SEM_GANCHO", "captions.first_line", "primeira linha da legenda vazia")
    elif len(first_line) > 80:
        add(WARN, "W_PRIMEIRA_LINHA_LONGA", "captions.first_line",
            f"primeira linha com {len(first_line)} caracteres (aparece antes do 'mais' em ~80)")
    tags = [str(t) for t in cap.get("hashtags", []) or []]
    if any(not t.startswith("#") for t in tags):
        add(WARN, "W_HASHTAG_FORMATO", "captions.hashtags", "hashtags devem começar com #")
    if len(tags) > 5:
        add(ERROR, "E_HASHTAGS_EXCESSO", "captions.hashtags", f"{len(tags)} hashtags (o Instagram aceita no máximo 5; casa usa 3)")
    elif len(tags) > 3:
        add(WARN, "W_HASHTAGS", "captions.hashtags", f"{len(tags)} hashtags (casa: no máximo 3)")
    if "#batatalk" not in {t.lower() for t in tags}:
        add(WARN, "W_SEM_HASHTAG_MARCA", "captions.hashtags", "falta #batatalk (hashtag da marca)")
    tap = str(cap.get("tap_comment", "") or "")
    if not TAP_RE.search(tap):
        add(WARN, "W_SEM_COMENTARIO_UM_TOQUE", "captions.tap_comment", "sem comentário de um toque")
    pinned = str(cap.get("pinned", "") or "")
    if not pinned:
        add(WARN, "W_SEM_FIXADO", "captions.pinned", "sem comentário fixado")
    elif not ("?" in pinned and re.search(r"\bou\b", pinned, re.I)):
        add(WARN, "W_FIXADO_SEM_DUAS_OPCOES", "captions.pinned", "comentário fixado precisa de pergunta com duas opções ('X ou Y?')")
    body = " ".join([first_line, send, tap, pinned, str(cap.get("body", "") or "")])
    if brand_rules.LINK.search(body):
        add(ERROR, "E_LINK_NA_LEGENDA", "captions", "link, URL ou 'baixe o app' na legenda (proibido)")
    if brand_rules.LINK_BIO.search(body):
        add(WARN, "W_LINK_NA_BIO", "captions", "'link na bio' só como resposta a comentário, não na legenda")
    if brand_rules.RISK_WORD.search(body):
        add(WARN, "W_PALAVRA_DE_RISCO", "captions", "palavra de promessa ('garantido'): remova ou comprove")
    hook_text = content_tokens(str((data.get("hook") or {}).get("text", "") or ""))
    first_tokens = content_tokens(first_line)
    if len(hook_text) >= 2 and first_tokens and len(hook_text & first_tokens) / len(hook_text) >= 0.75:
        add(WARN, "W_LEGENDA_REPETE_GANCHO", "captions.first_line", "a primeira linha repete o gancho; dê outro motivo")
    if first_line and pay:
        ft = content_tokens(first_line)
        pt = content_tokens(str(pay.get("text", "") or ""))
        if len(ft) >= 2 and pt:
            ratio = len(ft & pt) / len(ft)
            if ratio >= 0.6:
                add(WARN, "W_LEGENDA_CONTA_PIADA", "captions.first_line",
                    f"{ratio:.0%} das palavras da primeira linha estão no payoff: a legenda pode estar contando a piada")

    # 10. Zona segura (topo ~14%, base ~35% em 1920 px)
    top_limit, bottom_limit = 0.14 * height, 0.65 * height
    for b in beats:
        for t in b.get("on_screen", []) or []:
            y = t.get("y")
            if y is None:
                continue
            bid = b.get("id", "?")
            if float(y) < top_limit:
                add(WARN, "W_TEXTO_ZONA_TOPO", bid,
                    f"texto em y={float(y):.0f} px entra na faixa de perfil/progresso (topo < {top_limit:.0f} px)")
            elif float(y) > bottom_limit:
                add(WARN, "W_TEXTO_ZONA_BASE", bid,
                    f"texto em y={float(y):.0f} px entra na faixa de legenda/CTA (base > {bottom_limit:.0f} px)")

    # 11. Metadados de publicação
    meta = data.get("meta", {}) or {}
    if meta.get("ai_voice") is True and meta.get("ai_label") is not True:
        add(ERROR, "E_ROTULO_IA_OBRIGATORIO", "meta.ai_label",
            "voz sintética realista sem rótulo de IA não é recomendada pelo Instagram")
    elif meta.get("ai_label") is not True:
        add(WARN, "W_ROTULO_IA", "meta.ai_label", "marque ai_label true se houver voz ou cena gerada por IA")
    if meta.get("privacy") != "todos":
        add(WARN, "W_PRIVACIDADE", "meta.privacy", "confirme privacidade 'todos' antes de publicar (TikTok)")

    # 11b. Originalidade (ver guia 13)
    origem = meta.get("origem")
    if origem == "repost":
        add(ERROR, "E_REPOST", "meta.origem", "repost de terceiros não é recomendado pelo Instagram (aviso de 30/04/2026); refazer com contexto próprio ou descartar")
    elif origem not in ("original", "adaptacao_declarada"):
        add(WARN, "W_ORIGEM_AUSENTE", "meta.origem", "declare origem: 'original' ou 'adaptacao_declarada' (com crédito e edição própria)")

    # 11c. Claims, público, concorrente e cara de texto de IA
    for sev, code, where, msg in brand_rules.text_findings(all_texts(data), data):
        add(sev, code, where, msg)

    # 11d. Funil
    funil = data.get("funil")
    if funil not in FUNNEL:
        add(WARN, "W_SEM_FUNIL", "funil", "declare funil: 'topo', 'meio' ou 'fundo' (ver references/reels/17)")
    elif funil == "topo" and SELL_RE.search(" ".join(t for w, t in all_texts(data) if not w.endswith("visual"))):
        add(WARN, "W_TOPO_VENDENDO", "funil", "vídeo de topo com preço, plano ou pedido de compra")
    elif funil == "fundo" and not data.get("produto_aparece"):
        add(WARN, "W_FUNDO_SEM_PRODUTO", "funil", "vídeo de fundo precisa mostrar o produto real (produto_aparece)")

    # 12. Pontuação da ideia
    idea = data.get("idea")
    if not idea:
        add(WARN, "W_SEM_PONTUACAO_IDEIA", "idea", "sem pontuação da ideia (ver references/reels/02)")
    else:
        if not idea.get("send_target"):
            add(WARN, "W_SEM_DESTINATARIO", "idea.send_target", "descreva 'Manda pro ___ que ___'")
        if not idea.get("pain_or_desire"):
            add(WARN, "W_SEM_DOR_OU_DESEJO", "idea.pain_or_desire",
                "escreva a dor ou o desejo real que o vídeo toca (ver references/reels/16)")
        if idea.get("emotion") not in EMOTIONS:
            add(WARN, "W_SEM_EMOCAO", "idea.emotion",
                "escolha uma emoção dominante: " + ", ".join(sorted(EMOTIONS)))
        if idea.get("judged_by") != "blind":
            add(INFO, "I_AUTOAVALIACAO", "idea.judged_by",
                "nota dada por quem criou; use o júri cego de references/reels/21")
        fatal = idea.get("fatal", {}) or {}
        falhas = [k for k in FATAL_KEYS if fatal.get(k) is not True]
        if falhas:
            add(ERROR, "E_FATAL", "idea.fatal",
                "ideia reprovada por gate fatal: " + ", ".join(falhas))
        scores = idea.get("scores", {}) or {}
        ausentes = [k for k in SCORE_MAX if k not in scores]
        if ausentes:
            add(ERROR, "E_PONTUACAO_INCOMPLETA", "idea.scores", "critérios sem nota: " + ", ".join(ausentes))
        else:
            total = 0
            valid = True
            for k, mx in SCORE_MAX.items():
                v = scores[k]
                if not isinstance(v, (int, float)) or v < 0 or v > mx:
                    add(ERROR, "E_PONTUACAO_RANGE", f"idea.scores.{k}", f"nota {v!r} fora de 0–{mx}")
                    valid = False
                else:
                    total += v
            if valid:
                faixa = band(int(total))
                add(INFO, "I_PONTUACAO", "idea.scores", f"pontuação {total}/100 — {faixa}")
                if total < 70 and not falhas:
                    add(WARN, "W_IDEIA_ABAIXO_DE_70", "idea.scores",
                        f"pontuação {total} ({faixa}): reescreva o critério mais fraco antes de gerar voz")

    return findings


def summarize(findings: list[dict]) -> dict:
    counts = {ERROR: 0, WARN: 0, INFO: 0}
    for f in findings:
        counts[f["severity"]] += 1
    return {"errors": counts[ERROR], "warnings": counts[WARN], "info": counts[INFO]}


def main(argv: list[str] | None = None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Lint de beat sheet para Reels (rota REELS).")
    ap.add_argument("path", help="arquivo reel.json")
    ap.add_argument("--json", action="store_true", help="saída em JSON")
    ap.add_argument("--strict", action="store_true", help="WARN também faz sair com código 1")
    args = ap.parse_args(argv)
    try:
        data = json.loads(Path(args.path).read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"erro ao ler {args.path}: {exc}", file=sys.stderr)
        return 2
    if not isinstance(data, dict):
        print("o JSON precisa ser um objeto", file=sys.stderr)
        return 2

    findings = lint(data)
    summary = summarize(findings)
    if args.json:
        print(json.dumps({"summary": summary, "findings": findings}, ensure_ascii=False, indent=2))
    else:
        print(f"reel-lint: {args.path}")
        for f in findings:
            print(f"  [{f['severity']}] {f['code']} @ {f['where']}: {f['message']}")
        print(f"resumo: {summary['errors']} ERROR, {summary['warnings']} WARN, {summary['info']} INFO")
    failed = summary["errors"] > 0 or (args.strict and summary["warnings"] > 0)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
