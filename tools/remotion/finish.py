"""Pós-render: converte para yuv420p com faixa TV (o Remotion entrega yuvj420p)
e grava moov no início (faststart). Uso:
    python finish.py out/reel.mp4 out/reel-final.mp4
Usa FFMPEG (variável de ambiente) ou o ffmpeg do PATH."""
import os
import shutil
import subprocess
import sys


def ffmpeg_bin() -> str:
    env = os.environ.get("FFMPEG")
    if env and os.path.exists(env):
        return env
    found = shutil.which("ffmpeg")
    if not found:
        sys.exit("ffmpeg não encontrado: defina FFMPEG ou coloque no PATH")
    return found


def main(argv: list[str]) -> int:
    if len(argv) != 3:
        print(__doc__)
        return 2
    src, dst = argv[1], argv[2]
    cmd = [ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y", "-i", src,
           "-c:v", "libx264", "-preset", "slow", "-crf", "16",
           "-pix_fmt", "yuv420p", "-color_range", "tv",
           "-movflags", "+faststart", "-c:a", "copy", dst]
    return subprocess.run(cmd).returncode


if __name__ == "__main__":
    sys.exit(main(sys.argv))
