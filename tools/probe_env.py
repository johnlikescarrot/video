#!/usr/bin/env python3
"""Probe the GitHub Actions runner: TTS engines, ffmpeg, fonts, encode speed."""
from __future__ import annotations
import asyncio, json, os, shutil, subprocess, time, wave
from pathlib import Path

OUT = Path("ci/probe.json")
res: dict = {}


def sh(cmd, timeout=600):
    p = subprocess.run(cmd, shell=isinstance(cmd, str), capture_output=True, text=True, timeout=timeout)
    return p.returncode, p.stdout[-4000:], p.stderr[-4000:]


def duration(path: Path) -> float:
    rc, out, _ = sh(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                     "-of", "default=nw=1:nk=1", str(path)])
    try:
        return round(float(out.strip()), 2)
    except Exception:
        return -1


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    res["cpu"] = os.cpu_count()
    res["python"] = os.sys.version.split()[0]
    rc, out, _ = sh("ffmpeg -version | head -1")
    res["ffmpeg"] = out.strip()
    rc, out, _ = sh("fc-list :lang=vi | wc -l")
    res["vi_fonts"] = out.strip()
    rc, out, _ = sh("df -h / | tail -1")
    res["disk"] = out.strip()

    # --- edge-tts ---
    try:
        import edge_tts
        res["edge_tts_version"] = getattr(edge_tts, "__version__", "?")
        try:
            voices = asyncio.run(edge_tts.list_voices())
            res["vi_voices"] = [v["ShortName"] for v in voices if v["Locale"].startswith("vi-")]
        except Exception as e:
            res["vi_voices_error"] = f"{type(e).__name__}: {e}"
            res["vi_voices"] = []

        async def synth(text, voice, path, rate="-8%"):
            await edge_tts.Communicate(text, voice, rate=rate).save(str(path))

        sample = ("Xin chào các em học sinh lớp Mười. Hôm nay chúng ta cùng ôn tập "
                  "bài kiểm tra cuối học kì một môn Ngữ văn, năm học hai nghìn không trăm "
                  "hai mươi sáu, hai nghìn không trăm hai mươi bảy. Bài thơ Bậc thềm sau "
                  "mưa mở ra một không gian làng quê yên ả, nơi mẹ hong hương hoa và con "
                  "nghe tiếng chim khâu nắng vào cây trước nhà.")
        for voice in res["vi_voices"][:2]:
            p = Path(f"ci/probe-{voice}.mp3")
            try:
                t0 = time.time()
                asyncio.run(synth(sample, voice, p))
                res[f"edge_{voice}"] = {"ok": True, "secs_audio": duration(p),
                                        "bytes": p.stat().st_size, "render_s": round(time.time() - t0, 1)}
            except Exception as e:
                res[f"edge_{voice}"] = {"ok": False, "error": f"{type(e).__name__}: {e}"}
    except Exception as e:
        res["edge_tts"] = f"import failed: {type(e).__name__}: {e}"

    # --- gTTS fallback ---
    try:
        from gtts import gTTS
        p = Path("ci/probe-gtts.mp3")
        gTTS("Xin chào các em, đây là bài thử nghiệm giọng đọc tiếng Việt.", "vi").save(str(p))
        res["gtts"] = {"ok": True, "secs_audio": duration(p), "bytes": p.stat().st_size}
    except Exception as e:
        res["gtts"] = {"ok": False, "error": f"{type(e).__name__}: {e}"}

    # --- encode speed: 1080p still image, 6 fps, 20 s ---
    try:
        from PIL import Image, ImageDraw
        img = Image.new("RGB", (1920, 1080), (13, 25, 42))
        ImageDraw.Draw(img).text((100, 100), "ENCODE PROBE", fill=(255, 255, 255))
        img.save("ci/probe.png")
        t0 = time.time()
        rc, _, err = sh(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-loop", "1", "-framerate", "6",
                         "-i", "ci/probe.png", "-t", "20",
                         "-vf", "fps=6,drawbox=x=100:y=1000:w='1820*(t/20)':h=8:color=0xE2A85D:t=fill",
                         "-c:v", "libx264", "-preset", "veryfast", "-tune", "stillimage", "-crf", "23",
                         "-pix_fmt", "yuv420p", "ci/probe.mp4"])
        dt = time.time() - t0
        res["encode_1080p_6fps"] = {"rc": rc, "seconds_of_video": 20, "wall_s": round(dt, 2),
                                    "x_realtime": round(20 / dt, 2) if dt else None,
                                    "err": err[-500:] if rc else ""}
    except Exception as e:
        res["encode_1080p_6fps"] = {"error": f"{type(e).__name__}: {e}"}

    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(res, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(res, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
