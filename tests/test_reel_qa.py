"""Testes do QA objetivo de Reel (scripts/reel-qa.py).

Parte pura (parsers e avaliação) roda sem ffmpeg. A parte de integração gera
clipes sintéticos com ffmpeg e é pulada se o binário não existir. Para apontar
um binário: variável de ambiente FFMPEG=caminho\\ffmpeg.exe

Rodar: python tests/test_reel_qa.py
"""
from __future__ import annotations

import importlib.util
import json
import os
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GOOD = ROOT / "evals" / "reels" / "good-recado-grupo-familia.json"

_spec = importlib.util.spec_from_file_location("reel_qa", ROOT / "scripts" / "reel-qa.py")
qa = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(qa)


def good_sheet() -> dict:
    return json.loads(GOOD.read_text(encoding="utf-8"))


GOOD_PROBE = {"duration": 11.2, "width": 1080, "height": 1920, "fps": 30.0,
              "pix_fmt": "yuv420p", "has_video": True, "has_audio": True}
CLEAN_LOUD = {"integrated_lufs": -16.0, "true_peak_dbtp": -2.5}


def codes(findings: list[dict], severity: str | None = None) -> set[str]:
    return {f["code"] for f in findings if severity is None or f["severity"] == severity}


def ev(probe=None, loud=None, black=(), freeze=(), silence=(), cuts=(), seam=None, sheet=None):
    return qa.evaluate(
        dict(GOOD_PROBE, **(probe or {})),
        loud or CLEAN_LOUD,
        list(black), list(freeze), list(silence), list(cuts), seam,
        good_sheet() if sheet is None else sheet,
    )


class ParserTests(unittest.TestCase):
    PROBE_TXT = """Input #0, mov,mp4,m4a,3gp,3g2,mj2, from 'x.mp4':
  Duration: 00:00:11.20, start: 0.000000, bitrate: 2011 kb/s
  Stream #0:0[0x1](und): Video: h264 (High) (avc1 / 0x31637661), yuv420p(tv, bt709, progressive), 1080x1920 [SAR 1:1 DAR 9:16], 2000 kb/s, 30 fps, 30 tbr, 15360 tbn (default)
  Stream #0:1[0x2](und): Audio: aac (LC) (mp4a / 0x6134706D), 48000 Hz, stereo, fltp, 128 kb/s (default)
"""

    def test_probe(self) -> None:
        p = qa.parse_probe(self.PROBE_TXT)
        self.assertAlmostEqual(p["duration"], 11.2)
        self.assertEqual((p["width"], p["height"]), (1080, 1920))
        self.assertEqual(p["fps"], 30.0)
        self.assertEqual(p["pix_fmt"], "yuv420p")
        self.assertTrue(p["has_video"])
        self.assertTrue(p["has_audio"])

    def test_probe_without_audio(self) -> None:
        txt = self.PROBE_TXT.split("  Stream #0:1")[0]
        self.assertFalse(qa.parse_probe(txt)["has_audio"])

    def test_loudness_takes_summary_values(self) -> None:
        txt = """[Parsed_ebur128_0 @ x] t: 0.1 M: -30 S: -30 I: -40.0 LUFS LRA: 0.0 LU
Summary:
  Integrated loudness:
    I:         -16.3 LUFS
    Threshold: -26.3 LUFS
  True peak:
    Peak:       -1.7 dBFS
"""
        loud = qa.parse_loudness(txt)
        self.assertAlmostEqual(loud["integrated_lufs"], -16.3)
        self.assertAlmostEqual(loud["true_peak_dbtp"], -1.7)

    def test_black_pairs(self) -> None:
        txt = "[blackdetect @ x] black_start:0 black_end:0.5 black_duration:0.5\n[blackdetect @ x] black_start:3.1 black_end:3.4 black_duration:0.3"
        self.assertEqual(qa.parse_pairs(txt, "black_start", "black_end"), [(0.0, 0.5), (3.1, 3.4)])

    def test_scene_times(self) -> None:
        txt = "[Parsed_showinfo_1 @ x] n: 0 pts: 1 pts_time:1.5 fmt:yuv420p\n[Parsed_showinfo_1 @ x] n: 1 pts: 9 pts_time:4.25 fmt:yuv420p"
        self.assertEqual(qa.parse_scene_times(txt), [1.5, 4.25])

    def test_mean_abs_diff(self) -> None:
        self.assertEqual(qa.mean_abs_diff(b"\x00\x10", b"\x00\x10"), 0.0)
        self.assertAlmostEqual(qa.mean_abs_diff(b"\x00" * 4, b"\xff" * 4), 100.0)
        with self.assertRaises(ValueError):
            qa.mean_abs_diff(b"\x00", b"\x00\x00")

    def test_declared_cut_times_from_good_sheet(self) -> None:
        times = qa.declared_cut_times(good_sheet())
        for t in (0.0, 1.8, 3.6, 4.9, 7.2, 8.6, 10.0):
            self.assertTrue(any(abs(t - x) < 1e-6 for x in times), msg=f"faltou {t} em {times}")
        self.assertFalse(any(abs(5.9 - x) < 1e-6 for x in times), msg="sfx não é troca de plano")


class EvaluateTests(unittest.TestCase):
    def test_clean_good_video_has_no_error_or_warning(self) -> None:
        findings = ev(cuts=[1.8, 3.6, 4.9, 7.2, 8.6, 10.0])
        self.assertEqual(codes(findings, "ERROR"), set())
        self.assertEqual(codes(findings, "WARN"), set())

    def test_wrong_aspect_is_error(self) -> None:
        self.assertIn("E_PROPORCAO", codes(ev(probe={"width": 1920, "height": 1080})))

    def test_wrong_resolution_is_warning(self) -> None:
        self.assertIn("W_RESOLUCAO", codes(ev(probe={"width": 720, "height": 1280}), "WARN"))

    def test_no_audio_is_error(self) -> None:
        self.assertIn("E_SEM_AUDIO", codes(ev(probe={"has_audio": False}), "ERROR"))

    def test_duration_mismatch_is_error(self) -> None:
        self.assertIn("E_DURACAO_DIFERENTE", codes(ev(probe={"duration": 12.0}), "ERROR"))

    def test_true_peak_clipping_is_error(self) -> None:
        self.assertIn("E_PICO_AUDIO", codes(ev(loud={"integrated_lufs": -16, "true_peak_dbtp": -0.4}), "ERROR"))

    def test_true_peak_above_house_limit_is_warning(self) -> None:
        self.assertIn("W_PICO_AUDIO", codes(ev(loud={"integrated_lufs": -16, "true_peak_dbtp": -1.5}), "WARN"))

    def test_loudness_out_of_range_is_warning(self) -> None:
        self.assertIn("W_LOUDNESS", codes(ev(loud={"integrated_lufs": -22, "true_peak_dbtp": -3}), "WARN"))

    def test_black_frame_is_error(self) -> None:
        self.assertIn("E_QUADRO_PRETO", codes(ev(black=[(3.0, 3.4)]), "ERROR"))

    def test_short_black_is_ignored(self) -> None:
        self.assertNotIn("E_QUADRO_PRETO", codes(ev(black=[(3.0, 3.1)])))

    def test_freeze_inside_reaction_is_allowed(self) -> None:
        self.assertEqual(codes(ev(freeze=[(6.0, 7.1)])), set())

    def test_freeze_outside_reaction_is_warning(self) -> None:
        self.assertIn("W_CONGELADO", codes(ev(freeze=[(1.0, 2.0)]), "WARN"))

    def test_long_freeze_outside_reaction_is_error(self) -> None:
        self.assertIn("E_CONGELADO", codes(ev(freeze=[(1.0, 3.5)]), "ERROR"))

    def test_silence_outside_reaction_is_error_when_long(self) -> None:
        self.assertIn("E_SILENCIO", codes(ev(silence=[(2.0, 4.0)]), "ERROR"))

    def test_short_silence_is_warning(self) -> None:
        self.assertIn("W_SILENCIO_AUDIO", codes(ev(silence=[(2.0, 2.8)]), "WARN"))

    def test_undeclared_cut_is_warning(self) -> None:
        self.assertIn("W_CORTE_NAO_DECLARADO", codes(ev(cuts=[2.6]), "WARN"))

    def test_cut_near_declared_stimulus_is_fine(self) -> None:
        self.assertNotIn("W_CORTE_NAO_DECLARADO", codes(ev(cuts=[4.95])))

    def test_loop_match_with_different_frames_is_error(self) -> None:
        sheet = good_sheet()
        sheet["loop"]["method"] = "match"
        self.assertIn("E_LOOP_EMENDA", codes(ev(seam=20.0, sheet=sheet), "ERROR"))

    def test_loop_line_does_not_check_frames(self) -> None:
        self.assertNotIn("E_LOOP_EMENDA", codes(ev(seam=20.0)))

    def test_no_beat_sheet_skips_sheet_checks(self) -> None:
        findings = qa.evaluate(dict(GOOD_PROBE), CLEAN_LOUD, [], [(1.0, 2.0)], [], [2.6], None, None)
        self.assertEqual(codes(findings, "ERROR"), set())
        self.assertNotIn("W_CORTE_NAO_DECLARADO", codes(findings))


@unittest.skipUnless(os.environ.get("FFMPEG") or shutil.which("ffmpeg"), "ffmpeg indisponível")
class IntegrationTests(unittest.TestCase):
    """Gera clipes reais com ffmpeg. Usa 540x960 para ser rápido."""

    @classmethod
    def setUpClass(cls) -> None:
        cls.ff = qa.ffmpeg_bin()
        cls.tmp = tempfile.TemporaryDirectory()
        base = Path(cls.tmp.name)
        cls.plain = base / "plain.mp4"
        cls.with_black = base / "black.mp4"
        common = ["-hide_banner", "-loglevel", "error", "-y"]
        subprocess.run([cls.ff, *common, "-f", "lavfi", "-i", "testsrc2=size=540x960:rate=30",
                        "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000",
                        "-t", "3", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", str(cls.plain)],
                       check=True)
        subprocess.run([cls.ff, *common,
                        "-f", "lavfi", "-i", "color=c=black:s=540x960:r=30:d=0.5",
                        "-f", "lavfi", "-i", "testsrc2=size=540x960:rate=30",
                        "-f", "lavfi", "-i", "sine=frequency=440:sample_rate=48000",
                        "-filter_complex", "[0:v][1:v]concat=n=2:v=1:a=0[v];[2:a]atrim=0:3,asetpts=N/SR/TB[a]",
                        "-map", "[v]", "-map", "[a]", "-t", "3", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                        "-c:a", "aac", str(cls.with_black)], check=True)

    @classmethod
    def tearDownClass(cls) -> None:
        cls.tmp.cleanup()

    def test_measure_detects_black_frame(self) -> None:
        m = qa.measure(self.ff, self.with_black, None)
        self.assertTrue(any(e - s >= 0.2 for s, e in m["black"]), msg=f"black={m['black']}")
        findings = qa.evaluate(m["probe"], m["loudness"], m["black"], m["freeze"], m["silence"],
                               m["cuts"], m["seam"], None)
        self.assertIn("E_QUADRO_PRETO", codes(findings, "ERROR"))

    def test_measure_reads_probe_and_audio(self) -> None:
        m = qa.measure(self.ff, self.plain, None)
        self.assertEqual((m["probe"]["width"], m["probe"]["height"]), (540, 960))
        self.assertTrue(m["probe"]["has_audio"])
        self.assertIsNotNone(m["loudness"]["integrated_lufs"])

    def test_cli_returns_1_on_black_frame(self) -> None:
        import io
        import contextlib
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            code = qa.main([str(self.with_black)])
        self.assertEqual(code, 1)
        self.assertIn("E_QUADRO_PRETO", buf.getvalue())


class CliTests(unittest.TestCase):
    def test_missing_file_returns_2(self) -> None:
        import contextlib
        import io
        with contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(qa.main(["nao-existe.mp4"]), 2)


if __name__ == "__main__":
    unittest.main()
