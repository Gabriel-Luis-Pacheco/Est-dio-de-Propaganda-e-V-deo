#!/usr/bin/env python3
"""Lint de post estático, carrossel ou story (references/reels/18).

Verifica o que é objetivo num `post.json`: leitura no celular (palavras,
tamanho de fonte, contraste WCAG), margens, proporção, capa, legenda, claims,
público, concorrente e cara de texto de IA. Não julga graça nem beleza.

Uso:
  python scripts/post-lint.py post.json [--json] [--strict]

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
TYPES = {"carrossel", "imagem", "story"}
FUNNEL = {"topo", "meio", "fundo"}
ACTIONS = {"enviar", "salvar", "comentar", "clicar"}
SIZES = {"carrossel": [(1080, 1350), (1080, 1440)], "imagem": [(1080, 1350), (1080, 1440)], "story": [(1080, 1920)]}
# 1080 px de largura aparecem em ~390 px no celular: fonte × 0,36.
BODY_MIN_ERROR, BODY_MIN_WARN, COVER_HEADLINE_MIN = 32, 40, 72
MARGIN = 60
WORD_RE = re.compile(r"\w+(?:['’]\w+)*")
HEX_RE = re.compile(r"^#?([0-9a-fA-F]{6})$")
SEND_RE = re.compile(r"\b(manda|mande|marca|marque|envia|envie|encaminha|encaminhe)\b", re.I)
SAVE_RE = re.compile(r"\b(salva|salve|guarda|guarde)\b", re.I)


def words(text: str) -> int:
    return len(WORD_RE.findall(text or ""))


def luminance(color: str) -> float:
    m = HEX_RE.match((color or "").strip())
    if not m:
        raise ValueError(f"cor inválida: {color!r} (use #RRGGBB)")
    h = m.group(1)

    def lin(c: int) -> float:
        v = c / 255.0
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def contrast(a: str, b: str) -> float:
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def lint(data: dict) -> list[dict]:
    findings: list[dict] = []

    def add(sev: str, code: str, where: str, msg: str) -> None:
        findings.append({"severity": sev, "code": code, "where": where, "message": msg})

    kind = data.get("type")
    if kind not in TYPES:
        add(ERROR, "E_SCHEMA", "type", "type precisa ser carrossel, imagem ou story")
        return findings
    slides = data.get("slides")
    if not isinstance(slides, list) or not slides:
        add(ERROR, "E_SCHEMA", "slides", "slides precisa ser uma lista não vazia")
        return findings
    canvas = data.get("canvas") or {}
    w, h = int(canvas.get("w", 0) or 0), int(canvas.get("h", 0) or 0)
    if (w, h) not in SIZES[kind]:
        add(WARN, "W_PROPORCAO", "canvas",
            f"{w}x{h}; use " + " ou ".join(f"{a}x{b}" for a, b in SIZES[kind]))
    if data.get("funil") not in FUNNEL:
        add(WARN, "W_SEM_FUNIL", "funil", "declare funil: topo, meio ou fundo")
    if data.get("acao") not in ACTIONS:
        add(ERROR, "E_SEM_ACAO", "acao", "uma ação principal: enviar, salvar, comentar ou clicar")
    idea = data.get("idea") or {}
    if not idea.get("send_target"):
        add(WARN, "W_SEM_DESTINATARIO", "idea.send_target", "para quem a pessoa manda ou por que salva?")
    if not idea.get("pain_or_desire"):
        add(WARN, "W_SEM_DOR_OU_DESEJO", "idea.pain_or_desire", "dor ou desejo real que o post toca")

    if kind == "carrossel":
        if len(slides) < 3:
            add(WARN, "W_CARROSSEL_CURTO", "slides", "carrossel com menos de 3 telas: melhor uma imagem")
        if len(slides) > 10:
            add(WARN, "W_CARROSSEL_LONGO", "slides", f"{len(slides)} telas: cada uma precisa provar que merece existir")
    elif kind == "imagem" and len(slides) != 1:
        add(ERROR, "E_SCHEMA", "slides", "imagem tem exatamente 1 slide")

    texts: list[tuple[str, str]] = []
    for i, slide in enumerate(slides, 1):
        sid = f"s{i}"
        texts.append((f"{sid}.visual", str(slide.get("visual", "") or "")))
        total = 0
        for j, t in enumerate(slide.get("texts", []) or []):
            where = f"{sid}.t{j}"
            text = str(t.get("text", "") or "")
            texts.append((where, text))
            total += words(text)
            size = float(t.get("size_px", 0) or 0)
            if size < BODY_MIN_ERROR:
                add(ERROR, "E_FONTE_PEQUENA", where, f"{size:.0f} px vira {size * 0.36:.0f} px no celular: ilegível")
            elif size < BODY_MIN_WARN:
                add(WARN, "W_FONTE_PEQUENA", where, f"{size:.0f} px: no limite de leitura no celular")
            color, bg = t.get("color"), t.get("bg")
            if color and bg:
                try:
                    ratio = contrast(color, bg)
                except ValueError as exc:
                    add(ERROR, "E_COR", where, str(exc))
                else:
                    need = 3.0 if size >= 72 else 4.5
                    if ratio < need:
                        add(ERROR, "E_CONTRASTE", where, f"contraste {ratio:.1f}:1 (mínimo {need}:1)")
            else:
                add(WARN, "W_SEM_CORES", where, "informe color e bg para checar contraste")
            box = [t.get(k) for k in ("x", "y", "w", "h")]
            if w and h and all(v is not None for v in box):
                x, y, bw, bh = (float(v) for v in box)
                top, bottom = (0.14 * h, 0.80 * h) if kind == "story" else (MARGIN, h - MARGIN)
                if x < MARGIN or x + bw > w - MARGIN or y < top or y + bh > bottom:
                    add(WARN, "W_MARGEM", where, "texto na margem ou sob a interface (perfil, resposta, corte da grade)")
        if i == 1:
            if total == 0:
                add(ERROR, "E_CAPA_SEM_TEXTO", sid, "a capa precisa dizer o assunto em texto")
            elif total > 12:
                add(WARN, "W_CAPA_LONGA", sid, f"capa com {total} palavras (alvo ≤ 10)")
            sizes = [float(t.get("size_px", 0) or 0) for t in slide.get("texts", []) or []]
            if sizes and max(sizes) < COVER_HEADLINE_MIN:
                add(WARN, "W_CAPA_SEM_HIERARQUIA", sid, f"manchete da capa abaixo de {COVER_HEADLINE_MIN} px")
        if total > 50:
            add(ERROR, "E_SLIDE_PAREDE_DE_TEXTO", sid, f"{total} palavras numa tela: ninguém lê")
        elif total > 35:
            add(WARN, "W_SLIDE_DENSO", sid, f"{total} palavras numa tela (alvo ≤ 30)")
    sizes = sorted({float(t.get("size_px", 0) or 0) for s in slides for t in s.get("texts", []) or []})
    if len(sizes) > 4:
        add(WARN, "W_HIERARQUIA_CONFUSA", "slides", f"{len(sizes)} tamanhos de fonte; use 2 ou 3 níveis")

    cap = data.get("captions") or {}
    first_line = str(cap.get("first_line", "") or "")
    if not first_line:
        add(ERROR, "E_LEGENDA", "captions.first_line", "legenda sem primeira linha")
    elif len(first_line) > 125:
        add(WARN, "W_PRIMEIRA_LINHA_LONGA", "captions.first_line", "a primeira linha é cortada antes do 'mais'")
    body = " ".join(str(v) for v in cap.values() if isinstance(v, str))
    if data.get("acao") == "enviar" and not SEND_RE.search(body):
        add(ERROR, "E_ENVIO_AUSENTE", "captions", "ação 'enviar' sem pedido de envio para uma pessoa")
    if data.get("acao") == "salvar" and not SAVE_RE.search(body + " " + " ".join(t for _, t in texts)):
        add(WARN, "W_SEM_PEDIDO_DE_SALVAR", "captions", "diga por que vale salvar")
    tags = cap.get("hashtags", []) or []
    if len(tags) > 5:
        add(ERROR, "E_HASHTAGS_EXCESSO", "captions.hashtags", f"{len(tags)} hashtags (o Instagram aceita no máximo 5)")
    if brand_rules.LINK.search(body):
        add(ERROR, "E_LINK_NA_LEGENDA", "captions", "link, URL ou 'baixe' na legenda")
    for k, v in cap.items():
        if isinstance(v, str):
            texts.append((f"captions.{k}", v))

    meta = data.get("meta") or {}
    if meta.get("ai_image") is True and meta.get("ai_label") is not True:
        add(ERROR, "E_ROTULO_IA_OBRIGATORIO", "meta.ai_label", "imagem fotorrealista de IA sem rótulo")
    if meta.get("origem") == "repost":
        add(ERROR, "E_REPOST", "meta.origem", "repost não é recomendado pelo Instagram")
    elif meta.get("origem") not in ("original", "adaptacao_declarada"):
        add(WARN, "W_ORIGEM_AUSENTE", "meta.origem", "declare origem")
    if not str(data.get("alt_text", "") or "").strip():
        add(WARN, "W_SEM_ALT_TEXT", "alt_text", "escreva o texto alternativo (acessibilidade e busca)")

    for sev, code, where, msg in brand_rules.text_findings(texts, data):
        add(sev, code, where, msg)
    return findings


def summarize(findings: list[dict]) -> dict:
    return {
        "errors": sum(f["severity"] == ERROR for f in findings),
        "warnings": sum(f["severity"] == WARN for f in findings),
        "info": sum(f["severity"] == INFO for f in findings),
    }


def main(argv: list[str] | None = None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Lint de post, carrossel ou story.")
    ap.add_argument("path", help="arquivo post.json")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--strict", action="store_true", help="WARN também falha")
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
        print(f"post-lint: {args.path}")
        for f in findings:
            print(f"  [{f['severity']}] {f['code']} @ {f['where']}: {f['message']}")
        print(f"resumo: {summary['errors']} ERROR, {summary['warnings']} WARN, {summary['info']} INFO")
    return 1 if summary["errors"] or (args.strict and summary["warnings"]) else 0


if __name__ == "__main__":
    sys.exit(main())
