#!/usr/bin/env python3
"""Ranking de ideias antes de produzir (references/reels/02 e 21).

Recebe um `ideias.json` com várias ideias, aplica os gates fatais, usa a
MEDIANA das notas dos jurados (não a média, para uma nota inflada não salvar
ideia fraca) e aponta discordância. Não julga sozinho: organiza o julgamento.

Formato:
{"ideias": [{"titulo": "...", "lente": "identificacao", "emocao": "...",
  "send_target": "Manda pro ___ que ___", "fatal": {...6 chaves...},
  "jurados": [{"nome": "mae-de-30", "scores": {...10 critérios...}}]}]}

Uso: python scripts/idea-rank.py ideias.json [--json]
Saída 0 se há pelo menos uma ideia aprovada (≥ 70, sem fatal); 1 se nenhuma.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import statistics
import sys
from pathlib import Path

_HERE = Path(__file__).resolve().parent
_spec = importlib.util.spec_from_file_location("reel_lint", _HERE / "reel-lint.py")
reel_lint = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(reel_lint)

MIN_IDEAS, MIN_LENSES, APPROVE, DISAGREE = 8, 5, 70, 15


def judge_total(scores: dict) -> float:
    missing = [k for k in reel_lint.SCORE_MAX if k not in scores]
    if missing:
        raise ValueError("critérios sem nota: " + ", ".join(missing))
    for k, mx in reel_lint.SCORE_MAX.items():
        if not isinstance(scores[k], (int, float)) or not 0 <= scores[k] <= mx:
            raise ValueError(f"nota de {k} fora de 0–{mx}: {scores[k]!r}")
    return float(sum(scores[k] for k in reel_lint.SCORE_MAX))


def rank(data: dict) -> dict:
    ideas = data.get("ideias") or []
    if not isinstance(ideas, list) or not ideas:
        raise ValueError("'ideias' precisa ser uma lista não vazia")
    notes: list[str] = []
    if len(ideas) < MIN_IDEAS:
        notes.append(f"só {len(ideas)} ideias; gere pelo menos {MIN_IDEAS} antes de escolher")
    lenses = {str(i.get("lente", "")).lower() for i in ideas} - {""}
    if len(lenses) < MIN_LENSES:
        notes.append(f"só {len(lenses)} lentes; use pelo menos {MIN_LENSES} para não girar em torno da mesma ideia")

    rows = []
    for idea in ideas:
        title = idea.get("titulo", "sem título")
        fatal = idea.get("fatal") or {}
        falhas = [k for k in reel_lint.FATAL_KEYS if fatal.get(k) is not True]
        judges = idea.get("jurados") or []
        totals = [judge_total(j.get("scores") or {}) for j in judges]
        median = statistics.median(totals) if totals else 0.0
        spread = (max(totals) - min(totals)) if totals else 0.0
        flags = []
        if falhas:
            flags.append("fatal: " + ", ".join(falhas))
        if not idea.get("send_target"):
            flags.append("sem destinatário")
        if len(judges) < 3:
            flags.append(f"{len(judges)} jurado(s): autoavaliação não é júri")
        if spread > DISAGREE:
            flags.append(f"jurados discordam em {spread:.0f} pontos: reescreva o que divide")
        approved = not falhas and bool(idea.get("send_target")) and median >= APPROVE
        rows.append({"titulo": title, "mediana": median, "faixa": reel_lint.band(int(median)),
                     "aprovada": approved, "avisos": flags})
    rows.sort(key=lambda r: (r["aprovada"], r["mediana"]), reverse=True)
    return {"ranking": rows, "notas": notes}


def main(argv: list[str] | None = None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Ranking de ideias de Reel/post.")
    ap.add_argument("path")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args(argv)
    try:
        report = rank(json.loads(Path(args.path).read_text(encoding="utf-8")))
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"erro: {exc}", file=sys.stderr)
        return 2
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        for n, r in enumerate(report["ranking"], 1):
            mark = "APROVADA" if r["aprovada"] else "reprovada"
            print(f"{n:2}. {r['mediana']:5.1f} {r['faixa']:6} {mark:9} {r['titulo']}")
            for a in r["avisos"]:
                print(f"      - {a}")
        for note in report["notas"]:
            print(f"! {note}")
    return 0 if any(r["aprovada"] for r in report["ranking"]) else 1


if __name__ == "__main__":
    sys.exit(main())
