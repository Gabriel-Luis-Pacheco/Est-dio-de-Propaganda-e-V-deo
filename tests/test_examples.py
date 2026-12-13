"""A skill precisa reprovar a ideia ruim, aprovar os exemplos bons e ranquear.

Rodar: python tests/test_examples.py
"""
from __future__ import annotations

import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


reel_lint = load("reel_lint", "scripts/reel-lint.py")
idea_rank = load("idea_rank", "scripts/idea-rank.py")


def lint_file(name: str) -> list[dict]:
    return reel_lint.lint(json.loads((ROOT / "evals" / "reels" / name).read_text(encoding="utf-8")))


class ExampleTests(unittest.TestCase):
    def test_bad_pitch_is_rejected_for_the_right_reasons(self) -> None:
        codes = {f["code"] for f in lint_file("bad-pitch-generico.json") if f["severity"] == "ERROR"}
        expected = {"E_PUBLICO_MENOR", "E_CLAIM_PRAZO", "E_CLAIM_GRATIS", "E_DEPRECIA_CONCORRENTE",
                    "E_ATIVO_DE_TERCEIRO", "E_ENVIO_AUSENTE", "E_LINK_NA_LEGENDA",
                    "E_ROTULO_IA_OBRIGATORIO", "E_FATAL", "E_LOOP_AUSENTE", "E_SEGUNDO_GANCHO_AUSENTE"}
        self.assertEqual(expected - codes, set())

    def test_good_and_great_pass_clean(self) -> None:
        for name in ("good-recado-grupo-familia.json", "great-segunda-pergunta.json"):
            with self.subTest(name=name):
                problems = [f for f in lint_file(name) if f["severity"] in ("ERROR", "WARN")]
                self.assertEqual(problems, [])


class RankTests(unittest.TestCase):
    def idea(self, title: str, value: float, fatal_ok: bool = True, judges: int = 3) -> dict:
        scores = {k: round(mx * value, 1) for k, mx in reel_lint.SCORE_MAX.items()}
        return {"titulo": title, "lente": title, "send_target": "Manda pro amigo que X",
                "fatal": {k: fatal_ok for k in reel_lint.FATAL_KEYS},
                "jurados": [{"nome": f"j{i}", "scores": scores} for i in range(judges)]}

    def test_fatal_never_wins_even_with_high_score(self) -> None:
        report = idea_rank.rank({"ideias": [self.idea("fatal", 1.0, fatal_ok=False), self.idea("boa", 0.75)]})
        self.assertEqual(report["ranking"][0]["titulo"], "boa")
        self.assertFalse(report["ranking"][1]["aprovada"])

    def test_median_ignores_one_inflated_judge(self) -> None:
        idea = self.idea("x", 0.5)
        idea["jurados"][0] = {"nome": "fã", "scores": dict(reel_lint.SCORE_MAX)}
        row = idea_rank.rank({"ideias": [idea]})["ranking"][0]
        self.assertFalse(row["aprovada"])
        self.assertTrue(any("discordam" in a for a in row["avisos"]))

    def test_few_ideas_and_self_review_are_flagged(self) -> None:
        report = idea_rank.rank({"ideias": [self.idea("só", 0.9, judges=1)]})
        self.assertTrue(report["notas"])
        self.assertTrue(any("júri" in a for a in report["ranking"][0]["avisos"]))


if __name__ == "__main__":
    unittest.main()
