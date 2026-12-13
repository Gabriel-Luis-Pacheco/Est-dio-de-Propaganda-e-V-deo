"""Testes do linter de beat sheet (scripts/reel-lint.py).

Usa o exemplo bom de evals/reels e aplica mutações pontuais que devem disparar
um código específico. Não avalia graça nem gosto.

Rodar: python tests/test_reel_lint.py   (ou: python -m unittest discover -s tests -p 'test_reel_lint.py')
"""
from __future__ import annotations

import copy
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GOOD = ROOT / "evals" / "reels" / "good-recado-grupo-familia.json"

_spec = importlib.util.spec_from_file_location("reel_lint", ROOT / "scripts" / "reel-lint.py")
reel_lint = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(reel_lint)


def good() -> dict:
    return json.loads(GOOD.read_text(encoding="utf-8"))


def codes(data: dict, severity: str | None = None) -> set[str]:
    return {
        f["code"]
        for f in reel_lint.lint(data)
        if severity is None or f["severity"] == severity
    }


class GoodFixtureTests(unittest.TestCase):
    def test_good_fixture_has_no_errors_or_warnings(self) -> None:
        findings = reel_lint.lint(good())
        problems = [f for f in findings if f["severity"] in ("ERROR", "WARN")]
        self.assertEqual(problems, [], msg=f"o exemplo bom não deve gerar ERROR/WARN: {problems}")

    def test_good_fixture_scores_boa(self) -> None:
        info = [f for f in reel_lint.lint(good()) if f["code"] == "I_PONTUACAO"]
        self.assertEqual(len(info), 1)
        self.assertIn("83/100", info[0]["message"])
        self.assertIn("boa", info[0]["message"])

    def test_score_bands(self) -> None:
        self.assertEqual(reel_lint.band(100), "ótima")
        self.assertEqual(reel_lint.band(85), "ótima")
        self.assertEqual(reel_lint.band(84), "boa")
        self.assertEqual(reel_lint.band(70), "boa")
        self.assertEqual(reel_lint.band(69), "fraca")
        self.assertEqual(reel_lint.band(55), "fraca")
        self.assertEqual(reel_lint.band(54), "ruim")

    def test_score_max_sums_to_100(self) -> None:
        self.assertEqual(sum(reel_lint.SCORE_MAX.values()), 100)


class StructureTests(unittest.TestCase):
    def test_missing_loop_is_error(self) -> None:
        d = good()
        del d["loop"]
        self.assertIn("E_LOOP_AUSENTE", codes(d, "ERROR"))

    def test_invalid_loop_method_is_error(self) -> None:
        d = good()
        d["loop"]["method"] = "eterno"
        self.assertIn("E_LOOP_METODO", codes(d, "ERROR"))

    def test_loop_without_frames_is_error(self) -> None:
        d = good()
        d["loop"]["last_frame"] = ""
        self.assertIn("E_LOOP_FRAMES", codes(d, "ERROR"))

    def test_missing_second_hook_is_error(self) -> None:
        d = good()
        del d["second_hook"]
        self.assertIn("E_SEGUNDO_GANCHO_AUSENTE", codes(d, "ERROR"))

    def test_second_hook_too_early_is_error(self) -> None:
        d = good()
        d["second_hook"]["at"] = 2.0
        self.assertIn("E_SEGUNDO_GANCHO_TEMPO", codes(d, "ERROR"))

    def test_second_hook_too_late_is_error(self) -> None:
        d = good()
        d["second_hook"]["at"] = 9.0
        self.assertIn("E_SEGUNDO_GANCHO_TEMPO", codes(d, "ERROR"))

    def test_beat_gap_is_error(self) -> None:
        d = good()
        d["beats"][2]["start"] += 0.5
        self.assertIn("E_CONTIGUO", codes(d, "ERROR"))

    def test_beats_not_reaching_duration_is_error(self) -> None:
        d = good()
        d["duration_s"] = 12.0
        self.assertIn("E_FIM", codes(d, "ERROR"))

    def test_duration_over_60_is_error(self) -> None:
        d = good()
        d["duration_s"] = 70.0
        self.assertIn("E_DURACAO_MAX", codes(d, "ERROR"))

    def test_duration_below_11s_is_warning(self) -> None:
        d = good()
        d["duration_s"] = 9.0
        self.assertIn("W_DURACAO_FORA", codes(d, "WARN"))

    def test_duration_outside_band_is_warning(self) -> None:
        d = good()
        d["duration_s"] = 5.0
        self.assertIn("W_DURACAO_FORA", codes(d, "WARN"))

    def test_missing_required_key_is_error(self) -> None:
        d = good()
        del d["captions"]
        self.assertIn("E_SCHEMA", codes(d, "ERROR"))


class TimingTests(unittest.TestCase):
    def test_stimulus_gap_over_4s_is_error(self) -> None:
        d = good()
        d["beats"][1]["stimuli"] = []  # remove zoom-punch e corte-mesa
        self.assertIn("E_ESTIMULO_GAP", codes(d, "ERROR"))

    def test_stimulus_gap_over_3s_is_warning(self) -> None:
        d = good()
        d["beats"][1]["stimuli"] = ["zoom-punch"]  # sem o corte de 3,6 s: 1,8 → 4,9 = 3,1 s
        found = codes(d)
        self.assertIn("W_ESTIMULO_GAP", found)
        self.assertNotIn("E_ESTIMULO_GAP", found)

    def test_dead_air_over_1_5s_is_error(self) -> None:
        d = good()
        d["beats"][1]["vo"] = ""
        d["beats"][1]["kind"] = "escalada"
        self.assertIn("E_SILENCIO_MORTO", codes(d, "ERROR"))

    def test_dead_air_0_5_to_1_5s_is_warning(self) -> None:
        d = good()
        d["beats"][2]["vo"] = ""  # b3 passa a ter 1,0 s sem fala e sem reação declarada
        self.assertIn("W_SILENCIO", codes(d, "WARN"))
        self.assertNotIn("E_SILENCIO_MORTO", codes(d, "ERROR"))

    def test_reaction_over_1_5s_is_warning(self) -> None:
        d = good()
        d["beats"][3]["end"] = 7.5  # b4 reaction de 1,6 s
        d["beats"][4]["start"] = 7.5
        d["beats"][4]["end"] = 8.9
        d["beats"][5]["start"] = 8.9
        d["beats"][5]["end"] = 10.3
        d["beats"][6]["start"] = 10.3
        d["beats"][6]["end"] = 11.5
        d["duration_s"] = 11.5
        self.assertIn("W_REACAO_LONGA", codes(d, "WARN"))

    def test_hook_over_3s_is_error(self) -> None:
        d = good()
        d["hook"]["end"] = 3.5
        self.assertIn("E_GANCHO_LONGO", codes(d, "ERROR"))

    def test_hook_must_start_at_zero(self) -> None:
        d = good()
        d["hook"]["start"] = 0.5
        self.assertIn("E_GANCHO_INICIO", codes(d, "ERROR"))

    def test_fast_speech_is_warning(self) -> None:
        d = good()
        d["beats"][1]["vo"] = "Quem me pedir pra falar um negocinho em inglês na ceia com a família toda sentada na mesa agora"
        self.assertIn("W_FALA_RAPIDA", codes(d, "WARN"))

    def test_cauda_longa_after_payoff_is_warning(self) -> None:
        d = good()
        d["payoff"]["at"] = 6.0
        self.assertIn("W_CAUDA_LONGA", codes(d, "WARN"))

    def test_payoff_missing_is_error(self) -> None:
        d = good()
        del d["payoff"]
        self.assertIn("E_PAYOFF_AUSENTE", codes(d, "ERROR"))


class CaptionTests(unittest.TestCase):
    def test_missing_send_line_is_error(self) -> None:
        d = good()
        d["captions"]["send_line"] = "Curtiu? Obrigado pela atenção."
        self.assertIn("E_ENVIO_AUSENTE", codes(d, "ERROR"))

    def test_link_in_caption_is_error(self) -> None:
        d = good()
        d["captions"]["body"] = "Baixe o app em https://batatalk.com.br"
        self.assertIn("E_LINK_NA_LEGENDA", codes(d, "ERROR"))

    def test_link_na_bio_in_caption_is_warning(self) -> None:
        d = good()
        d["captions"]["body"] = "Link na bio para testar."
        self.assertIn("W_LINK_NA_BIO", codes(d, "WARN"))
        self.assertNotIn("E_LINK_NA_LEGENDA", codes(d, "ERROR"))

    def test_too_many_hashtags_is_error(self) -> None:
        d = good()
        d["captions"]["hashtags"] = ["#batatalk", "#a", "#b", "#c", "#d", "#e"]
        self.assertIn("E_HASHTAGS_EXCESSO", codes(d, "ERROR"))

    def test_four_hashtags_is_warning(self) -> None:
        d = good()
        d["captions"]["hashtags"] = ["#batatalk", "#a", "#b", "#c"]
        self.assertIn("W_HASHTAGS", codes(d, "WARN"))

    def test_missing_brand_hashtag_is_warning(self) -> None:
        d = good()
        d["captions"]["hashtags"] = ["#ingles", "#natal"]
        self.assertIn("W_SEM_HASHTAG_MARCA", codes(d, "WARN"))

    def test_pinned_without_two_options_is_warning(self) -> None:
        d = good()
        d["captions"]["pinned"] = "Qual foi a pior pergunta da ceia?"
        self.assertIn("W_FIXADO_SEM_DUAS_OPCOES", codes(d, "WARN"))

    def test_caption_telling_the_joke_is_warning(self) -> None:
        d = good()
        d["captions"]["first_line"] = "Ouviu, tia Cida? Ela ouviu tudo"
        self.assertIn("W_LEGENDA_CONTA_PIADA", codes(d, "WARN"))

    def test_risky_promise_is_warning(self) -> None:
        d = good()
        d["captions"]["body"] = "Inglês garantido em 30 dias."
        self.assertIn("W_PALAVRA_DE_RISCO", codes(d, "WARN"))

    def test_alcohol_is_error(self) -> None:
        d = good()
        d["beats"][1]["vo"] = "Quem me pedir pra beber uma cerveja no inglês"
        self.assertIn("E_ALCOOL", codes(d, "ERROR"))

    def test_non_alcoholic_mention_is_allowed(self) -> None:
        d = good()
        d["captions"]["body"] = "Bebida não alcoólica, de propósito."
        self.assertNotIn("E_ALCOOL", codes(d, "ERROR"))


class SafeZoneAndMetaTests(unittest.TestCase):
    def test_text_in_top_zone_is_warning(self) -> None:
        d = good()
        d["beats"][0]["on_screen"][0]["y"] = 100
        self.assertIn("W_TEXTO_ZONA_TOPO", codes(d, "WARN"))

    def test_text_in_bottom_zone_is_warning(self) -> None:
        d = good()
        d["beats"][0]["on_screen"][0]["y"] = 1700
        self.assertIn("W_TEXTO_ZONA_BASE", codes(d, "WARN"))

    def test_karaoke_at_1120_is_allowed(self) -> None:
        d = good()
        d["beats"][0]["on_screen"][0]["y"] = 1120
        self.assertNotIn("W_TEXTO_ZONA_BASE", codes(d, "WARN"))
        self.assertNotIn("W_TEXTO_ZONA_TOPO", codes(d, "WARN"))

    def test_ai_voice_without_label_is_error(self) -> None:
        d = good()
        d["meta"]["ai_label"] = False
        self.assertIn("E_ROTULO_IA_OBRIGATORIO", codes(d, "ERROR"))

    def test_missing_ai_label_is_warning(self) -> None:
        d = good()
        d["meta"]["ai_voice"] = False
        d["meta"]["ai_label"] = False
        self.assertIn("W_ROTULO_IA", codes(d, "WARN"))

    def test_privacy_not_everyone_is_warning(self) -> None:
        d = good()
        d["meta"]["privacy"] = "somente eu"
        self.assertIn("W_PRIVACIDADE", codes(d, "WARN"))


class BrandRuleTests(unittest.TestCase):
    def test_everyday_word_comigo_is_not_a_competitor(self) -> None:
        d = good()
        d["captions"]["first_line"] = "Isso é comigo todo dia"
        self.assertNotIn("E_COMPARATIVO_SEM_PROVA", codes(d, "ERROR"))

    """Regras de texto de scripts/brand_rules.py."""

    def with_vo(self, text: str) -> dict:
        d = good()
        d["beats"][0]["vo"] = text
        return d

    def test_offer_to_children_is_error(self) -> None:
        for text in ("Seu filho vai aprender inglês brincando.", "O app de inglês para crianças.",
                     "Ensine seu filho a falar inglês."):
            with self.subTest(text=text):
                self.assertIn("E_PUBLICO_MENOR", codes(self.with_vo(text), "ERROR"))

    def test_talking_to_the_mom_about_her_own_english_is_allowed(self) -> None:
        d = self.with_vo("Seu filho já fala mais inglês que você.")
        self.assertNotIn("E_PUBLICO_MENOR", codes(d))

    def test_unproven_claims_are_errors(self) -> None:
        cases = {
            "Fique fluente com a gente.": "E_CLAIM_FLUENCIA",
            "Fale inglês em 30 dias.": "E_CLAIM_PRAZO",
            "Fale como um nativo.": "E_CLAIM_NATIVO",
            "O melhor app de inglês.": "E_CLAIM_SUPERLATIVO",
            "Teste o app grátis.": "E_CLAIM_GRATIS",
        }
        for text, code in cases.items():
            with self.subTest(text=text):
                self.assertIn(code, codes(self.with_vo(text), "ERROR"))

    def test_competitor_without_block_is_error(self) -> None:
        d = self.with_vo("Trezentos dias de Duolingo e travei no check-in.")
        self.assertIn("E_COMPARATIVO_SEM_PROVA", codes(d, "ERROR"))

    def test_competitor_situation_block_is_accepted(self) -> None:
        d = self.with_vo("Trezentos dias de Duolingo e travei no check-in.")
        d["comparativo"] = {"alvo": "Duolingo", "tipo": "situacao", "afirma_sobre_concorrente": False}
        self.assertNotIn("E_COMPARATIVO_SEM_PROVA", codes(d))

    def test_competitor_feature_claim_needs_proof(self) -> None:
        d = self.with_vo("O Duolingo não tem cena de aeroporto.")
        d["comparativo"] = {"alvo": "Duolingo", "tipo": "recurso", "claim": "sem cena de aeroporto"}
        self.assertIn("E_COMPARATIVO_SEM_PROVA", codes(d, "ERROR"))

    def test_disparaging_competitor_is_error(self) -> None:
        d = self.with_vo("Duolingo não ensina nada, é perda de tempo.")
        self.assertIn("E_DEPRECIA_CONCORRENTE", codes(d, "ERROR"))

    def test_competitor_mascot_on_screen_is_error(self) -> None:
        d = good()
        d["beats"][0]["visual"] = "Caio ao lado da coruja verde"
        self.assertIn("E_ATIVO_DE_TERCEIRO", codes(d, "ERROR"))

    def test_engagement_bait_is_warning(self) -> None:
        d = good()
        d["captions"]["tap_comment"] = "Comenta sim se você concorda"
        self.assertIn("W_ISCA_ENGAJAMENTO", codes(d, "WARN"))

    def test_em_dash_in_caption_is_warning(self) -> None:
        d = good()
        d["captions"]["first_line"] = "Natal — a pior prova oral 👀"
        self.assertIn("W_TRAVESSAO", codes(d, "WARN"))

    def test_unreadable_on_screen_text_is_warning(self) -> None:
        d = good()
        d["beats"][0]["on_screen"][0]["text"] = "Quando a família inteira decide testar o seu inglês na ceia de Natal deste ano"
        self.assertIn("W_TEXTO_CORRIDO", codes(d, "WARN"))

    def test_funnel_and_emotion_are_requested(self) -> None:
        d = good()
        del d["funil"], d["idea"]["emotion"], d["idea"]["pain_or_desire"]
        found = codes(d, "WARN")
        self.assertTrue({"W_SEM_FUNIL", "W_SEM_EMOCAO", "W_SEM_DOR_OU_DESEJO"} <= found, found)

    def test_top_of_funnel_cannot_sell(self) -> None:
        d = good()
        d["captions"]["body"] = "Assine o plano hoje"
        self.assertIn("W_TOPO_VENDENDO", codes(d, "WARN"))


class OriginalityAndSlopTests(unittest.TestCase):
    def test_repost_is_error(self) -> None:
        d = good()
        d["meta"]["origem"] = "repost"
        self.assertIn("E_REPOST", codes(d, "ERROR"))

    def test_missing_origin_is_warning(self) -> None:
        d = good()
        del d["meta"]["origem"]
        self.assertIn("W_ORIGEM_AUSENTE", codes(d, "WARN"))

    def test_declared_adaptation_is_accepted(self) -> None:
        d = good()
        d["meta"]["origem"] = "adaptacao_declarada"
        self.assertNotIn("W_ORIGEM_AUSENTE", codes(d))
        self.assertNotIn("E_REPOST", codes(d))

    def test_slop_cliche_in_vo_is_warning(self) -> None:
        d = good()
        d["beats"][0]["vo"] = "Você não vai acreditar no grupo da família."
        self.assertIn("W_SLOP_CLICHE", codes(d, "WARN"))

    def test_slop_cliche_in_caption_is_warning(self) -> None:
        d = good()
        d["captions"]["first_line"] = "Isso muda tudo no Natal 🎄"
        self.assertIn("W_SLOP_CLICHE", codes(d, "WARN"))


class IdeaScoreTests(unittest.TestCase):
    def test_fatal_gate_is_error(self) -> None:
        d = good()
        d["idea"]["fatal"]["quem_manda_pra_quem"] = False
        self.assertIn("E_FATAL", codes(d, "ERROR"))

    def test_missing_fatal_key_counts_as_fatal(self) -> None:
        d = good()
        del d["idea"]["fatal"]["sem_pitch"]
        self.assertIn("E_FATAL", codes(d, "ERROR"))

    def test_incomplete_scores_is_error(self) -> None:
        d = good()
        del d["idea"]["scores"]["loop"]
        self.assertIn("E_PONTUACAO_INCOMPLETA", codes(d, "ERROR"))

    def test_score_above_max_is_error(self) -> None:
        d = good()
        d["idea"]["scores"]["produzivel"] = 9
        self.assertIn("E_PONTUACAO_RANGE", codes(d, "ERROR"))

    def test_low_score_is_warning_not_error(self) -> None:
        d = good()
        for k in d["idea"]["scores"]:
            d["idea"]["scores"][k] = 4
        found = reel_lint.lint(d)
        self.assertIn("W_IDEIA_ABAIXO_DE_70", {f["code"] for f in found if f["severity"] == "WARN"})
        self.assertFalse([f for f in found if f["severity"] == "ERROR"])

    def test_no_idea_is_warning(self) -> None:
        d = good()
        del d["idea"]
        self.assertIn("W_SEM_PONTUACAO_IDEIA", codes(d, "WARN"))


class CliTests(unittest.TestCase):
    def test_cli_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            ok = Path(tmp) / "ok.json"
            ok.write_text(GOOD.read_text(encoding="utf-8"), encoding="utf-8")
            bad = Path(tmp) / "bad.json"
            broken = copy.deepcopy(good())
            del broken["loop"]
            bad.write_text(json.dumps(broken, ensure_ascii=False), encoding="utf-8")
            self.assertEqual(reel_lint.main([str(ok)]), 0)
            self.assertEqual(reel_lint.main([str(bad)]), 1)
            self.assertEqual(reel_lint.main([str(Path(tmp) / "nao-existe.json")]), 2)


if __name__ == "__main__":
    unittest.main()
