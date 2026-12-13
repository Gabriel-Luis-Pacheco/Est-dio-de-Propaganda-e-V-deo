"""Prepara o ffmpeg/ffprobe local da skill SEM baixar nada da internet.

Copia os binários já instalados em batatalk-launch-video/node_modules
(ffmpeg-static 5.3.0 e ffprobe-static 3.1.0) para tools/toolchain/bin/.
Origem alternativa: variável FFTOOLS_SOURCE_DIR apontando para uma pasta
com ffmpeg.exe e ffprobe.exe.

Uso:  python setup.py
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BIN = HERE / "bin"
SITE = HERE.parents[4]  # tools/toolchain -> tools -> skill -> skills -> .claude -> site
LAUNCH = SITE / "batatalk-launch-video" / "node_modules"
CANDIDATES = {
    "ffmpeg.exe": [LAUNCH / "ffmpeg-static" / "ffmpeg.exe"],
    "ffprobe.exe": [LAUNCH / "ffprobe-static" / "bin" / "win32" / "x64" / "ffprobe.exe"],
}


def find(name: str) -> Path | None:
    src = os.environ.get("FFTOOLS_SOURCE_DIR")
    if src and (Path(src) / name).exists():
        return Path(src) / name
    for c in CANDIDATES[name]:
        if c.exists():
            return c
    return None


def version(exe: Path) -> str:
    out = subprocess.run([str(exe), "-version"], capture_output=True, text=True).stdout
    return out.splitlines()[0] if out else "?"


def main() -> int:
    BIN.mkdir(parents=True, exist_ok=True)
    ok = True
    for name in CANDIDATES:
        src = find(name)
        if src is None:
            print(f"[falta] {name}: não encontrado. Defina FFTOOLS_SOURCE_DIR.")
            ok = False
            continue
        dst = BIN / name
        if not dst.exists() or dst.stat().st_size != src.stat().st_size:
            shutil.copy2(src, dst)
        print(f"[ok] {name} <- {src}")
        print("     " + version(dst))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
