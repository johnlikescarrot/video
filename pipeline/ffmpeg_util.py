import os
import shutil
import subprocess


def ffmpeg_bin():
    env = os.environ.get("FFMPEG_BIN")
    if env:
        return env
    for cand in ("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg"):
        if os.path.exists(cand):
            return cand
    which = shutil.which("ffmpeg")
    if which:
        return which
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        raise SystemExit("ffmpeg not found")


FFMPEG = None


def ff():
    global FFMPEG
    if FFMPEG is None:
        FFMPEG = ffmpeg_bin()
    return FFMPEG


def run(args, **kw):
    proc = subprocess.run([ff()] + args, capture_output=True, text=True, **kw)
    if proc.returncode != 0:
        raise RuntimeError("ffmpeg failed:\n" + proc.stderr[-3000:])
    return proc


def probe_duration(path):
    proc = subprocess.run(
        [ff(), "-hide_banner", "-i", path], capture_output=True, text=True)
    for line in proc.stderr.splitlines():
        if "Duration:" in line:
            hms = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = hms.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    return 0.0
