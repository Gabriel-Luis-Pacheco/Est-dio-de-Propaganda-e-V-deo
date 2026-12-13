"""Verifica todas as ferramentas que a skill usa, num comando só.

Uso:  python tools/check_tools.py [--json]

Saída 0 = obrigatórias presentes. Opcionais ausentes só aparecem como aviso.
Não baixa nada e não instala nada: só procura e mede versão.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOOLCHAIN_BIN = HERE / "toolchain" / "bin"
REMOTION_DIR = HERE / "remotion"
HF_BIN = HERE / "toolchain" / "node_modules" / ".bin"
EDGE = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")


def run_version(cmd: list[str]) -> str | None:
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    except (OSError, subprocess.TimeoutExpired):
        return None
    text = (out.stdout or out.stderr or "").strip()
    return text.splitlines()[0] if text else None


def find_exe(env: str, local: Path | None, name: str) -> Path | None:
    v = os.environ.get(env)
    if v and Path(v).exists():
        return Path(v)
    if local and local.exists():
        return local
    found = shutil.which(name)
    return Path(found) if found else None


def check_all() -> list[dict]:
    rows: list[dict] = []

    def add(name: str, required: bool, ok: bool, detail: str) -> None:
        rows.append({"ferramenta": name, "obrigatoria": required, "ok": ok, "detalhe": detail})

    ff = find_exe("FFMPEG", TOOLCHAIN_BIN / "ffmpeg.exe", "ffmpeg")
    add("ffmpeg", True, ff is not None,
        (run_version([str(ff), "-version"]) or str(ff)) if ff else
        "falta: rode python tools/toolchain/setup.py")

    fp = find_exe("FFPROBE", TOOLCHAIN_BIN / "ffprobe.exe", "ffprobe")
    add("ffprobe", True, fp is not None,
        (run_version([str(fp), "-version"]) or str(fp)) if fp else
        "falta: rode python tools/toolchain/setup.py")

    node = shutil.which("node")
    add("node", True, node is not None, run_version(["node", "-v"]) or "falta")
    add("python", True, True, sys.version.split()[0])

    rem = REMOTION_DIR / "node_modules" / "remotion" / "package.json"
    add("remotion 4.0.549", False, rem.exists(),
        "ok: tools/remotion" if rem.exists() else "falta: cd tools/remotion && npm install")

    hf = HF_BIN / ("hyperframes.cmd" if os.name == "nt" else "hyperframes")
    add("hyperframes 0.8.91", False, hf.exists(),
        (run_version([str(hf), "--version"]) or "ok") if hf.exists() else
        "falta: cd tools/toolchain && npm install --ignore-scripts")

    gsap = HERE / "toolchain" / "node_modules" / "gsap" / "package.json"
    add("gsap 3.15.1", False, gsap.exists(),
        "ok" if gsap.exists() else "falta: cd tools/toolchain && npm install --ignore-scripts")

    add("Microsoft Edge (render Chromium sem download)", False, EDGE.exists(),
        str(EDGE) if EDGE.exists() else "não encontrado; o Remotion pediria download do Chrome")

    for mod in ("numpy",):
        try:
            __import__(mod)
            add(mod, False, True, "ok")
        except ImportError:
            add(mod, False, False, "falta: python -m pip install numpy")

    add("blender", False, shutil.which("blender") is not None,
        "não instalado (3D só com conceito que peça; ver guia 11)")
    return rows


def main(argv: list[str]) -> int:
    rows = check_all()
    if "--json" in argv:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    else:
        for r in rows:
            mark = "OK " if r["ok"] else ("FALTA" if r["obrigatoria"] else "opc. ")
            print(f"[{mark}] {r['ferramenta']}: {r['detalhe']}")
    missing_required = [r for r in rows if r["obrigatoria"] and not r["ok"]]
    return 1 if missing_required else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
