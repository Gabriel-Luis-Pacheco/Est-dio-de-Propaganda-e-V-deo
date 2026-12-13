#!/usr/bin/env python3
"""QA objetivo de um MP4 de Reel (references/reels/07-animacao-sem-erros.md).

Mede o que é objetivamente errado: formato, duração contra o beat sheet, áudio
sem sinal ou clipando, loudness fora do padrão da casa, quadros pretos,
quadros congelados e silêncio sem função, cortes sem estímulo declarado, quadros
que saltam e voltam (pop e tremida) e a emenda do loop. Não julga piada, timing de graça nem gosto.

Requer ffmpeg (no PATH, ou variável FFMPEG apontando para o binário). Não usa
ffprobe: as informações de stream vêm da saída do próprio ffmpeg.

Uso:
  python scripts/reel-qa.py video.mp4 [--beat-sheet reel.json] [--out qa.json] [--json]

Códigos de saída: 0 sem ERROR; 1 com ERROR; 2 ffmpeg ausente ou arquivo inválido.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ERROR, WARN, INFO = "ERROR", "WARN", "INFO"

# Padrões da casa (hipóteses de partida, calibrar com os primeiros Reels medidos)
TARGET_W, TARGET_H, TARGET_FPS = 1080, 1920, 30.0
LUFS_TARGET, LUFS_TOL = -16.0, 1.0
TP_ERROR, TP_WARN = -1.0, -2.0
BLACK_MIN_S = 0.2
FREEZE_WARN_S, FREEZE_ERROR_S = 0.8, 2.0
SILENCE_WARN_S, SILENCE_ERROR_S = 0.5, 1.5
CUT_MATCH_TOL_S = 0.25
SEAM_WARN, SEAM_ERROR = 4.0, 12.0  # diferença média 0–100 entre primeiro e último quadro (loop "match")
SEAM_SIZE = (240, 426)
DURATION_TOL_S = 0.1
FLASH_SIZE = (90, 160)
FLASH_DIFF = 6.0        # diferença mínima (0–100) para um quadro "saltar"
FLASH_RETURN = 0.35     # voltou ao anterior se d(i-1,i+1) < 35% do salto
TREMOR_RUN = 3          # saltos seguidos que viram tremida
CUT_STIMULUS_PREFIXES = ("cut", "zoom", "punch", "corte")  # estímulos visuais de troca de plano


# ---------- parsers puros (testáveis sem ffmpeg) ----------

def parse_probe(stderr: str) -> dict:
    info = {"duration": None, "width": None, "height": None, "fps": None,
            "pix_fmt": None, "has_video": False, "has_audio": False}
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", stderr)
    if m:
        info["duration"] = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    vid = re.search(r"Stream #\d+:\d+[^\n]*Video:([^\n]*)", stderr)
    if vid:
        line = vid.group(1)
        info["has_video"] = True
        size = re.search(r"(\d{2,5})x(\d{2,5})", line)
        if size:
            info["width"], info["height"] = int(size.group(1)), int(size.group(2))
        fps = re.search(r"(\d+(?:\.\d+)?)\s*fps", line)
        if fps:
            info["fps"] = float(fps.group(1))
        pix = re.search(r"\b(yuv\w+|rgb\w+|gray\w*|nv12)\b", line)
        if pix:
            info["pix_fmt"] = pix.group(1)
    info["has_audio"] = re.search(r"Stream #\d+:\d+[^\n]*Audio:", stderr) is not None
    return info


def parse_loudness(stderr: str) -> dict:
    """Último valor de I (LUFS) e de Peak (dBFS) do resumo do ebur128."""
    integrated = [float(x) for x in re.findall(r"\bI:\s+(-?\d+(?:\.\d+)?)\s+LUFS", stderr)]
    peaks = [float(x) for x in re.findall(r"Peak:\s+(-?\d+(?:\.\d+)?)\s+dBFS", stderr)]
    return {
        "integrated_lufs": integrated[-1] if integrated else None,
        "true_peak_dbtp": peaks[-1] if peaks else None,
    }


def parse_pairs(stderr: str, start_key: str, end_key: str) -> list[tuple[float, float]]:
    starts = [float(x) for x in re.findall(rf"{start_key}:\s*(\d+(?:\.\d+)?)", stderr)]
    ends = [float(x) for x in re.findall(rf"{end_key}:\s*(\d+(?:\.\d+)?)", stderr)]
    return list(zip(starts, ends))


def parse_scene_times(stderr: str) -> list[float]:
    return [float(x) for x in re.findall(r"pts_time:(\d+(?:\.\d+)?)", stderr)]


try:
    import numpy as _np
except ImportError:  # numpy é opcional; sem ele o cálculo só fica mais lento
    _np = None


def mean_abs_diff(a: bytes, b: bytes) -> float:
    """Diferença média entre dois quadros em escala de cinza, de 0 (iguais) a 100."""
    if len(a) != len(b) or not a:
        raise ValueError("quadros com tamanhos diferentes")
    if _np is not None:
        x = _np.frombuffer(a, dtype=_np.uint8).astype(_np.int16)
        y = _np.frombuffer(b, dtype=_np.uint8).astype(_np.int16)
        return float(_np.abs(x - y).mean()) / 255.0 * 100.0
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a) / 255.0 * 100.0


def find_flashes(frames: list[bytes], fps: float) -> list[tuple[float, int]]:
    """Quadros que saltam e voltam (A-B-A): pop, sumiço ou tremida de 1 quadro.

    Devolve [(tempo_do_primeiro, quantidade_seguida)]. Corte normal não conta,
    porque o quadro seguinte não volta ao anterior.
    """
    if len(frames) < 3 or not fps:
        return []
    bad: list[int] = []
    for i in range(1, len(frames) - 1):
        before = mean_abs_diff(frames[i - 1], frames[i])
        after = mean_abs_diff(frames[i], frames[i + 1])
        if before < FLASH_DIFF or after < FLASH_DIFF:
            continue
        if mean_abs_diff(frames[i - 1], frames[i + 1]) < FLASH_RETURN * min(before, after):
            bad.append(i)
    runs: list[tuple[float, int]] = []
    start = prev = None
    for i in bad:
        if prev is not None and i - prev <= 2:
            prev = i
            runs[-1] = (runs[-1][0], runs[-1][1] + 1)
            continue
        start, prev = i, i
        runs.append((start / fps, 1))
    return runs


def declared_windows(beat_sheet: dict | None, kinds: tuple[str, ...]) -> list[tuple[float, float]]:
    if not beat_sheet:
        return []
    return [(float(b["start"]), float(b["end"])) for b in beat_sheet.get("beats", [])
            if b.get("kind") in kinds]


def declared_cut_times(beat_sheet: dict | None) -> list[float]:
    if not beat_sheet:
        return []
    times: list[float] = []
    for b in beat_sheet.get("beats", []):
        start = float(b.get("start", 0.0))
        for item in b.get("stimuli", []) or []:
            name = str(item).split("@", 1)[0].lower()
            if not name.startswith(CUT_STIMULUS_PREFIXES):
                continue
            t = float(item.split("@", 1)[1]) if "@" in str(item) else start
            times.append(t)
    return times


def inside(t0: float, t1: float, windows: list[tuple[float, float]], pad: float = 0.1) -> bool:
    return any(s - pad <= t0 and t1 <= e + pad for s, e in windows)


# ---------- avaliação (puro: recebe medições, devolve achados) ----------

def evaluate(probe: dict, loud: dict, black: list, freeze: list, silence: list,
             cuts: list[float], seam: float | None, beat_sheet: dict | None,
             duration_hint: float | None = None,
             flashes: list[tuple[float, int]] | None = None) -> list[dict]:
    findings: list[dict] = []

    def add(sev: str, code: str, where: str, msg: str) -> None:
        findings.append({"severity": sev, "code": code, "where": where, "message": msg})

    if not probe.get("has_video"):
        add(ERROR, "E_SEM_VIDEO", "video", "arquivo sem stream de vídeo")
        return findings
    w, h = probe.get("width"), probe.get("height")
    if w and h:
        if abs((w / h) - (TARGET_W / TARGET_H)) > 0.01:
            add(ERROR, "E_PROPORCAO", "video", f"{w}x{h} não é 9:16 (Reel vertical)")
        elif (w, h) != (TARGET_W, TARGET_H):
            add(WARN, "W_RESOLUCAO", "video", f"{w}x{h}; o padrão é {TARGET_W}x{TARGET_H}")
    fps = probe.get("fps")
    if fps and min(abs(fps - TARGET_FPS), abs(fps - 2 * TARGET_FPS)) > 0.05:
        add(WARN, "W_FPS", "video", f"{fps:.2f} fps; use 30 (ou 60)")
    if probe.get("pix_fmt") and probe["pix_fmt"] != "yuv420p":
        add(WARN, "W_PIX_FMT", "video", f"pixel format {probe['pix_fmt']}; o padrão de compatibilidade é yuv420p")
    if not probe.get("has_audio"):
        add(ERROR, "E_SEM_AUDIO", "audio", "Reel sem trilha de áudio")

    dur = probe.get("duration")
    expected = (beat_sheet or {}).get("duration_s", duration_hint)
    if dur is not None and expected is not None and abs(dur - float(expected)) > DURATION_TOL_S:
        add(ERROR, "E_DURACAO_DIFERENTE", "video",
            f"duração do arquivo {dur:.2f} s ≠ beat sheet {float(expected):.2f} s")

    # loudness e pico
    lufs, tp = loud.get("integrated_lufs"), loud.get("true_peak_dbtp")
    if lufs is not None and abs(lufs - LUFS_TARGET) > LUFS_TOL:
        add(WARN, "W_LOUDNESS", "audio", f"{lufs:.1f} LUFS integrado; padrão da casa −16 ±1")
    if tp is not None:
        if tp > TP_ERROR:
            add(ERROR, "E_PICO_AUDIO", "audio", f"true peak {tp:.1f} dBTP: risco de clipagem (limite −1)")
        elif tp > TP_WARN:
            add(WARN, "W_PICO_AUDIO", "audio", f"true peak {tp:.1f} dBTP; padrão da casa ≤ −2")

    # quadros pretos
    for s, e in black:
        if e - s >= BLACK_MIN_S:
            add(ERROR, "E_QUADRO_PRETO", f"{s:.2f}-{e:.2f}s",
                f"quadro preto por {e - s:.2f} s (sem intenção declarada)")

    # congelado: aceitável só dentro de reação/hold declarado
    holds = declared_windows(beat_sheet, ("reaction", "hold"))
    for s, e in freeze:
        span = e - s
        if span < FREEZE_WARN_S or inside(s, e, holds):
            continue
        sev = ERROR if span >= FREEZE_ERROR_S else WARN
        add(sev, "E_CONGELADO" if sev == ERROR else "W_CONGELADO", f"{s:.2f}-{e:.2f}s",
            f"quadro congelado por {span:.2f} s fora de reação/hold declarado")

    # silêncio sem função
    for s, e in silence:
        span = e - s
        if span < SILENCE_WARN_S or inside(s, e, holds):
            continue
        sev = ERROR if span > SILENCE_ERROR_S else WARN
        add(sev, "E_SILENCIO" if sev == ERROR else "W_SILENCIO_AUDIO", f"{s:.2f}-{e:.2f}s",
            f"{span:.2f} s de silêncio fora de reação declarada")

    # cortes sem estímulo declarado (pop, corte não planejado)
    if beat_sheet:
        declared = declared_cut_times(beat_sheet)
        for t in cuts:
            if t <= 0.05:
                continue
            if not any(abs(t - d) <= CUT_MATCH_TOL_S for d in declared):
                add(WARN, "W_CORTE_NAO_DECLARADO", f"{t:.2f}s",
                    "troca de plano não declarada no beat sheet (pop, corte acidental ou estímulo faltando)")

    # quadro que salta e volta
    for t, n in flashes or []:
        if n >= TREMOR_RUN:
            add(ERROR, "E_TREMIDA", f"{t:.2f}s", f"{n} saltos seguidos: tremida ou pisca-pisca na animação")
        else:
            add(WARN, "W_FLASH_1_QUADRO", f"{t:.2f}s",
                "um quadro aparece diferente e some (pop); confira quadro a quadro")

    # emenda do loop
    if seam is not None and beat_sheet:
        method = (beat_sheet.get("loop") or {}).get("method")
        if method == "match":
            if seam > SEAM_ERROR:
                add(ERROR, "E_LOOP_EMENDA", "loop", f"primeiro e último quadro diferem ({seam:.1f}/100); método 'match' pede o mesmo quadro")
            elif seam > SEAM_WARN:
                add(WARN, "W_LOOP_EMENDA", "loop", f"primeiro e último quadro diferem um pouco ({seam:.1f}/100)")
    return findings


# ---------- execução do ffmpeg ----------

def ffmpeg_bin() -> str | None:
    env = os.environ.get("FFMPEG")
    if env and Path(env).exists():
        return env
    return shutil.which("ffmpeg")


def run(ffmpeg: str, args: list[str], binary: bool = False):
    proc = subprocess.run([ffmpeg, "-hide_banner", "-nostdin", *args],
                          capture_output=True)
    if binary:
        return proc.returncode, proc.stdout, proc.stderr.decode("utf-8", "replace")
    return proc.returncode, proc.stdout.decode("utf-8", "replace"), proc.stderr.decode("utf-8", "replace")


def measure(ffmpeg: str, path: Path, beat_sheet: dict | None) -> dict:
    _, _, probe_txt = run(ffmpeg, ["-i", str(path)])
    probe = parse_probe(probe_txt)
    _, _, loud_txt = run(ffmpeg, ["-nostats", "-i", str(path), "-map", "0:a:0?", "-af", "ebur128=peak=true", "-f", "null", "-"])
    loud = parse_loudness(loud_txt)
    _, _, det = run(ffmpeg, ["-nostats", "-i", str(path), "-an",
                             "-vf", f"blackdetect=d={BLACK_MIN_S}:pix_th=0.10,freezedetect=n=0.003:d={FREEZE_WARN_S}",
                             "-f", "null", "-"])
    black = parse_pairs(det, "black_start", "black_end")
    freeze = parse_pairs(det, "freeze_start", "freeze_end")
    _, _, sil_txt = run(ffmpeg, ["-nostats", "-i", str(path), "-vn", "-af", f"silencedetect=n=-50dB:d={SILENCE_WARN_S}", "-f", "null", "-"])
    silence = parse_pairs(sil_txt, "silence_start", "silence_end")
    _, _, scene_txt = run(ffmpeg, ["-nostats", "-i", str(path), "-an", "-vf", "select='gt(scene,0.3)',showinfo", "-f", "null", "-"])
    cuts = parse_scene_times(scene_txt)

    seam = None
    if probe.get("duration") and probe.get("has_video"):
        w, h = SEAM_SIZE
        scale = f"scale={w}:{h},format=gray"
        rc1, first, _ = run(ffmpeg, ["-i", str(path), "-frames:v", "1", "-vf", scale, "-f", "rawvideo", "-"], binary=True)
        rc2, last, _ = run(ffmpeg, ["-sseof", "-0.1", "-i", str(path), "-frames:v", "1", "-vf", scale, "-f", "rawvideo", "-"], binary=True)
        if rc1 == 0 and rc2 == 0 and len(first) == len(last) == w * h:
            seam = mean_abs_diff(first, last)
    flashes: list[tuple[float, int]] = []
    if probe.get("has_video"):
        w, h = FLASH_SIZE
        rc, raw, _ = run(ffmpeg, ["-nostats", "-i", str(path), "-an", "-vf", f"scale={w}:{h},format=gray",
                                  "-f", "rawvideo", "-"], binary=True)
        if rc == 0 and len(raw) >= 3 * w * h:
            frames = [raw[i:i + w * h] for i in range(0, len(raw) - w * h + 1, w * h)]
            flashes = find_flashes(frames, probe.get("fps") or TARGET_FPS)
    return {"probe": probe, "loudness": loud, "black": black, "freeze": freeze,
            "silence": silence, "cuts": cuts, "seam": seam, "flashes": flashes}


def main(argv: list[str] | None = None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="QA objetivo de MP4 de Reel (rota REELS).")
    ap.add_argument("video", help="arquivo MP4")
    ap.add_argument("--beat-sheet", help="reel.json usado para checar duração, reações e estímulos")
    ap.add_argument("--out", help="grava o relatório JSON neste caminho")
    ap.add_argument("--json", action="store_true", help="imprime o relatório JSON")
    args = ap.parse_args(argv)

    ffmpeg = ffmpeg_bin()
    if not ffmpeg:
        print("ffmpeg não encontrado no PATH (ou defina FFMPEG). Instale FFmpeg para rodar o QA.", file=sys.stderr)
        return 2
    video = Path(args.video)
    if not video.is_file():
        print(f"arquivo não encontrado: {video}", file=sys.stderr)
        return 2
    beat_sheet = None
    if args.beat_sheet:
        try:
            beat_sheet = json.loads(Path(args.beat_sheet).read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            print(f"erro ao ler beat sheet: {exc}", file=sys.stderr)
            return 2

    m = measure(ffmpeg, video, beat_sheet)
    findings = evaluate(m["probe"], m["loudness"], m["black"], m["freeze"], m["silence"],
                        m["cuts"], m["seam"], beat_sheet, flashes=m["flashes"])
    cut_rate = len(m["cuts"]) / max(m["probe"].get("duration") or 1.0, 1.0) * 5.0
    findings.append({"severity": INFO, "code": "I_CORTES", "where": "video",
                     "message": f"{len(m['cuts'])} trocas de plano detectadas (≈ {cut_rate:.1f} por 5 s)"})
    counts = {s: sum(1 for f in findings if f["severity"] == s) for s in (ERROR, WARN, INFO)}
    report = {"file": str(video), "measures": m, "findings": findings,
              "summary": {"errors": counts[ERROR], "warnings": counts[WARN], "info": counts[INFO]}}
    if args.out:
        Path(args.out).parent.mkdir(parents=True, exist_ok=True)
        Path(args.out).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        print(f"reel-qa: {video}")
        for f in findings:
            print(f"  [{f['severity']}] {f['code']} @ {f['where']}: {f['message']}")
        print(f"resumo: {counts[ERROR]} ERROR, {counts[WARN]} WARN, {counts[INFO]} INFO")
    return 1 if counts[ERROR] else 0


if __name__ == "__main__":
    sys.exit(main())
