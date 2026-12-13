"""Testes do linter de posts (scripts/post-lint.py).

Rodar: python tests/test_post_lint.py
"""
from __future__ import annotations

import copy
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
_spec = importlib.util.spec_from_file_location("post_lint", ROOT / "scripts" / "post-lint.py")
post_lint = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(post_lint)

TEMPLATE = json.loads((ROOT / "templates" / "post.json").read_text(encoding="utf-8"))


def post() -> dict:
    return copy.deepcopy(TEMPLATE)


def codes(data: dict, severity: str | None = None) -> set[str]:
    return {f["code"] for f in post_lint.lint(data) if severity is None or f["severity"] == severity}


class TemplateTests(unittest.TestCase):
    def test_template_has_no_errors_or_warnings(self) -> None:
        problems = [f for f in post_lint.lint(post()) if f["severity"] in ("ERROR", "WARN")]
        self.assertEqual(problems, [])


class ReadabilityTests(unittest.TestCase):
    def test_contrast_formula(self) -> None:
        self.assertAlmostEqual(post_lint.contrast("#000000", "#FFFFFF"), 21.0, places=1)
        self.assertAlmostEqual(post_lint.contrast("#777777", "#777777"), 1.0, places=2)

    def test_low_contrast_is_error(self) -> None:
        d = post()
        d["slides"][0]["texts"][0]["color"] = "#F8C637"
        self.assertIn("E_CONTRASTE", codes(d, "ERROR"))

    def test_tiny_font_is_error(self) -> None:
        d = post()
        d["slides"][1]["texts"][1]["size_px"] = 24
        self.assertIn("E_FONTE_PEQUENA", codes(d, "ERROR"))

    def test_wall_of_text_is_error(self) -> None:
        d = post()
        d["slides"][1]["texts"][0]["text"] = " ".join(["palavra"] * 60)
        self.assertIn("E_SLIDE_PAREDE_DE_TEXTO", codes(d, "ERROR"))

    def test_long_cover_and_no_hierarchy_are_warnings(self) -> None:
        d = post()
        d["slides"][0]["texts"][0].update(text=" ".join(["uma"] * 13), size_px=48)
        self.assertTrue({"W_CAPA_LONGA", "W_CAPA_SEM_HIERARQUIA"} <= codes(d, "WARN"))

    def test_text_on_edge_is_warning(self) -> None:
        d = post()
        d["slides"][0]["texts"][0]["x"] = 10
        self.assertIn("W_MARGEM", codes(d, "WARN"))

    def test_missing_alt_text_is_warning(self) -> None:
        d = post()
        del d["alt_text"]
        self.assertIn("W_SEM_ALT_TEXT", codes(d, "WARN"))


class RuleTests(unittest.TestCase):
    def test_action_is_required(self) -> None:
        d = post()
        del d["acao"]
        self.assertIn("E_SEM_ACAO", codes(d, "ERROR"))

    def test_send_action_needs_send_line(self) -> None:
        d = post()
        d["acao"] = "enviar"
        d["captions"] = {"first_line": "Imigração"}
        self.assertIn("E_ENVIO_AUSENTE", codes(d, "ERROR"))

    def test_mom_post_promising_for_child_is_error(self) -> None:
        d = post()
        d["slides"][0]["texts"][0]["text"] = "Seu filho vai aprender inglês"
        self.assertIn("E_PUBLICO_MENOR", codes(d, "ERROR"))

    def test_competitor_needs_block(self) -> None:
        d = post()
        d["captions"]["first_line"] = "Sua ofensiva do Duolingo não pede café"
        self.assertIn("E_COMPARATIVO_SEM_PROVA", codes(d, "ERROR"))

    def test_realistic_ai_image_needs_label(self) -> None:
        d = post()
        d["meta"]["ai_image"] = True
        self.assertIn("E_ROTULO_IA_OBRIGATORIO", codes(d, "ERROR"))

    def test_too_many_hashtags_and_link(self) -> None:
        d = post()
        d["captions"]["hashtags"] = ["#a", "#b", "#c", "#d", "#e", "#f"]
        d["captions"]["body"] = "veja em www.batatalk.com.br"
        self.assertTrue({"E_HASHTAGS_EXCESSO", "E_LINK_NA_LEGENDA"} <= codes(d, "ERROR"))


if __name__ == "__main__":
    unittest.main()
