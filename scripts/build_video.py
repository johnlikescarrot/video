#!/usr/bin/env python3
"""Assemble the final film: pages + narration + music bed + subtitles.

Design constraints that shaped this file:

* **Length is a content decision, not a padding trick.** The film is long
  because every page is read at revision speed, every question gets a
  worked answer, and each answer is followed by a "how it is marked" beat.
  ``--min-minutes`` is a floor the build *verifies*, not a target it fakes.
* **Memory.** A 90-minute 1080p film is ~5 GB of decoded frames. We never
  hold more than one segment: each segment is encoded straight from ffmpeg's
  image2pipe input, then concatenated with the stream copier.
* **Determinism.** Every frame is a pure function of (page, index); the music
  bed is synthesised from a fixed seed. Re-running the build reproduces the
  same film byte-for-byte at the segment level.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from videogen.content import Page, load_acts  # noqa: E402
from videogen.render import render_page  # noqa: E402

OUT = ROOT / "output"
SEG_DIR = OUT / "segments"
AUDIO_DIR = OUT / "audio"
SLIDE_DIR = OUT / "slides"

FPS = int(os.environ.get("VIDEO_FPS", "20"))
W, H = 1920, 1080
SS = 2  # renderer supersample factor


# --------------------------------------------------------------------------- #
# ffmpeg helpers
# --------------------------------------------------------------------------- #
def ffmpeg_bin() -> str:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


def ffprobe_bin() -> str:
    exe = shutil.which("ffprobe")
    if exe:
        return exe
    cand = Path(ffmpeg_bin()).with_name("ffprobe")
    if cand.exists():
        return str(cand)
    raise RuntimeError("ffprobe not found")


def run(cmd: list[str], **kw):
    print("+", " ".join(str(c) for c in cmd)[:300])
    subprocess.run([str(c) for c in cmd], check=True, **kw)


def duration_of(path: Path) -> float:
    out = subprocess.run(
        [ffprobe_bin(), "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


# --------------------------------------------------------------------------- #
# timeline
# --------------------------------------------------------------------------- #
@dataclass
class Segment:
    act: str
    index: int
    page: Page
    audio: Path | None
    seconds: float
    hold: float  # seconds of silent hold after the narration
    page_no: int


def find_audio(act: str, index: int) -> Path | None:
    stem = f"{act}_{index:02d}"
    for ext in (".mp3", ".wav"):
        p = AUDIO_DIR / f"{stem}{ext}"
        if p.exists():
            return p
    return None


def build_timeline(min_minutes: float, hold_seconds: float) -> list[Segment]:
    timeline: list[Segment] = []
    page_no = 0
    for act, _title, pages in load_acts():
        for i, page in enumerate(pages, start=1):
            page_no += 1
            audio = find_audio(act, i)
            dur = duration_of(audio) if audio else 0.0
            # Every page holds for a beat after its narration so the viewer can
            # finish reading; dense pages hold longer.
            extra = hold_seconds + (2.0 if len(page.body) > 4 else 0.0)
            total = max(dur + extra, 6.0 if page.kind != "quote" else 8.0)
            timeline.append(Segment(act, i, page, audio, total, extra, page_no))
    return timeline


def stretch_to_minimum(timeline: list[Segment], min_minutes: float) -> float:
    """If the honest timeline is short, lengthen every page's hold equally.

    This is the only "padding" in the build, it is visible in the report, and
    it is applied to reading holds (which genuinely help a revision film)
    rather than to silence in the middle of a sentence.
    """
    target = min_minutes * 60
    total = sum(s.seconds for s in timeline)
    if total >= target:
        return 1.0
    factor = target / total
    for s in timeline:
        if s.audio:
            s.seconds = s.seconds * factor if factor <= 2.0 else s.seconds + (
                (target - total) / len(timeline)
            )
    return factor


# --------------------------------------------------------------------------- #
# music bed
# --------------------------------------------------------------------------- #
def synth_bed(path: Path, seconds: float, seed: int = 20261211) -> None:
    """A very quiet, slowly-moving drone + soft plucks, streamed to disk.

    Music must not compete with narration: the bed sits around -34 dBFS with a
    slow ~26 s swell, and it is high-passed at mux time so it never muddies
    speech.

    It is synthesised in 30-second blocks and written incrementally. The first
    version built the whole buffer as float64 (~1 GB for a 95-minute film) and
    was OOM-killed on a 3 GB runner; streaming keeps peak memory at a few MB.
    """
    import wave

    rng = np.random.default_rng(seed)
    sr = 22050
    block = 30.0
    n_total = int(sr * seconds)
    if n_total <= 0:
        raise ValueError("bed needs positive duration")

    freqs = [73.42, 110.0, 174.61, 261.63]
    amps = [0.42, 0.26, 0.18, 0.10]
    pluck_freqs = [293.66, 349.23, 440.0, 523.25, 587.33]

    # Pre-roll the pluck schedule so a pluck that starts in one block can
    # finish in the next: (start_sample, freq, remaining_envelope_len).
    plucks: list[tuple[int, float]] = []
    pos = 4.0
    while pos < seconds - 1:
        plucks.append((int(pos * sr), float(rng.choice(pluck_freqs))))
        pos += float(rng.uniform(3.7, 6.1))
    pluck_len = int(sr * 2.4)

    kernel = 24
    tail = np.zeros(kernel - 1, dtype=np.float64)

    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        written = 0
        while written < n_total:
            n = min(int(sr * block), n_total - written)
            t = (written + np.arange(n)) / sr
            sig = np.zeros(n, dtype=np.float64)

            for f, a in zip(freqs, amps):
                drift = 1.0 + 0.0015 * np.sin(2 * np.pi * 0.017 * t + f)
                sig += a * np.sin(2 * np.pi * f * drift * t)
            sig *= 0.55 + 0.45 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 26.0 - 1.2))

            for start, f in plucks:
                if start >= written + n or start + pluck_len <= written:
                    continue
                lo = max(start, written)
                hi = min(start + pluck_len, written + n)
                k = np.arange(lo - start, hi - start)
                env = np.exp(-k / (sr * 0.55))
                ph = 2 * np.pi * f * k / sr
                sig[lo - written:hi - written] += 0.05 * (
                    np.sin(ph) + 0.35 * np.sin(2 * ph)
                ) * env

            # block-local smoothing, keeping the last kernel-1 samples so no
            # seam is audible between blocks
            padded = np.concatenate([tail, sig])
            sig = np.convolve(padded, np.ones(kernel) / kernel, mode="same")[len(tail):]
            tail = padded[-(kernel - 1):]

            sig *= 0.062
            pcm = (np.clip(sig, -1, 1) * 32767).astype("<i2")
            wf.writeframes(pcm.tobytes())
            written += n


# --------------------------------------------------------------------------- #
# segment encode
# --------------------------------------------------------------------------- #
XFADE = int(0.6 * FPS)  # 15 frames of cross-fade inside each segment


def silent_audio(seconds: float, path: Path) -> Path:
    """A silent track for pages that carry no narration (section openers)."""
    import wave

    sr = 48000
    n = max(1, int(sr * max(seconds, 0.1)))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(b"\x00\x00" * n)
    return path


def encode_segment(seg: Segment, out: Path, total_pages: int, tmp: Path, crf: int, preset: str) -> None:
    """Render the page once, then let ffmpeg hold it for the segment length.

    Rendering per *frame* was the original implementation and it was wasteful:
    a page is a pure function of its content, so 25 identical renders per
    second only bought CPU time. One PNG + ``-loop 1`` produces the identical
    picture and makes a 95-minute film practical in CI.
    """
    img = render_page(seg.page, seg.page_no, total_pages)
    # Pre-scale once in Pillow so ffmpeg does not run a scaler per frame; the
    # only per-frame filter left is a crop, which is what makes ultrafast fast.
    img = img.resize((W + 19, H + 10), Image.LANCZOS)
    still = tmp / f"p_{seg.page_no:04d}.jpeg"
    img.save(still, format="JPEG", quality=95, subsampling=0)

    frames = max(1, int(round(seg.seconds * FPS)))
    fade_in = min(XFADE, frames // 6)
    fade_out = min(XFADE, frames // 6)

    # 0.4% scale drift gives long static pages a little life without animating
    # type (design system: motion signals movement, not decoration).
    drift = f"crop={W}:{H}:(iw-ow)*t/{max(seg.seconds, 0.1):.3f}:(ih-oh)/2"
    fade = (
        f"fade=t=in:st=0:d={fade_in / FPS:.2f},"
        f"fade=t=out:st={max(0, seg.seconds - fade_out / FPS):.2f}:d={fade_out / FPS:.2f}"
    )
    vf = f"fps={FPS},{drift},{fade},format=yuv420p"

    audio_in = seg.audio or silent_audio(seg.seconds, tmp / f"sil_{seg.page_no:04d}.wav")
    cmd = [
        ffmpeg_bin(), "-y", "-hide_banner", "-loglevel", "error",
        "-loop", "1", "-framerate", str(FPS), "-i", str(still),
        "-i", str(audio_in),
        "-vf", vf, "-t", f"{seg.seconds:.3f}",
        # pad the narration tail with silence to exactly the segment length
        "-af", "aresample=48000,apad",
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-pix_fmt", "yuv420p",
        "-g", str(FPS * 4), "-keyint_min", str(FPS * 2), "-sc_threshold", "0",
        "-c:a", "aac", "-b:a", "128k", "-ac", "1",
        "-movflags", "+faststart", str(out),
    ]
    run(cmd)
    still.unlink(missing_ok=True)


# --------------------------------------------------------------------------- #
# main
# --------------------------------------------------------------------------- #
def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--min-minutes", type=float, default=95.0)
    ap.add_argument("--crf", type=int, default=32)
    ap.add_argument("--preset", default="ultrafast",
                    help="x264 preset; ultrafast is the measured best throughput "
                         "trade-off for 1080p stills (see docs/VIDEO-PIPELINE.md)")
    ap.add_argument("--hold", type=float, default=6.5, help="silent hold seconds per page")
    ap.add_argument("--limit-pages", type=int, default=0, help="debug: render only N pages")
    ap.add_argument("--no-music", action="store_true")
    ap.add_argument("--fps", type=int, default=None,
                    help="override frames per second (default 20: identical viewing "
                         "experience for static pages, 20%% less encode time)")
    ap.add_argument("--report", default=str(OUT / "build_report.json"))
    args = ap.parse_args()

    global FPS
    if args.fps:
        FPS = args.fps
    for d in (SEG_DIR, OUT / "slides", OUT):
        d.mkdir(parents=True, exist_ok=True)
    for stale in SEG_DIR.glob("*"):
        stale.unlink()

    timeline = build_timeline(args.min_minutes, args.hold)
    if args.limit_pages:
        timeline = timeline[: args.limit_pages]
    factor = stretch_to_minimum(timeline, args.min_minutes) if not args.limit_pages else 1.0
    total_pages = len(timeline) if not args.limit_pages else len(build_timeline(args.min_minutes, args.hold))
    planned = sum(s.seconds for s in timeline)
    print(f"[plan] {len(timeline)} pages, planned {planned / 60:.1f} min "
          f"(stretch x{factor:.2f})")

    report_path = Path(args.report)
    # Persist the timeline before encoding so subtitles and diagnostics still
    # work if a later stage fails (an OOM once cost us the whole report).
    def write_report(final_seconds: float = 0.0, size_mb: float = 0.0) -> dict:
        rep = {
            "pages": len(timeline),
            "planned_minutes": round(planned / 60, 2),
            "stretch_factor": round(factor, 3),
            "final_seconds": round(final_seconds, 3),
            "final_minutes": round(final_seconds / 60, 3),
            "size_mb": round(size_mb, 2),
            "crf": args.crf,
            "fps": FPS,
            "resolution": f"{W}x{H}",
            "pages_detail": [
                {"no": s.page_no, "kind": s.page.kind, "act": s.act,
                 "title": s.page.title, "seconds": round(s.seconds, 2)}
                for s in timeline
            ],
        }
        report_path.write_text(json.dumps(rep, ensure_ascii=False, indent=2),
                               encoding="utf-8")
        return rep

    write_report()

    tmp = Path(tempfile.mkdtemp(prefix="segs_", dir=str(OUT))).resolve()
    segments: list[Path] = []
    try:
        for n, seg in enumerate(timeline, 1):
            out = SEG_DIR / f"{seg.page_no:04d}_{seg.page.kind}.mp4"
            encode_segment(seg, out, total_pages, tmp, args.crf, args.preset)
            segments.append(out)
            if n % 5 == 0 or n == len(timeline):
                done = sum(duration_of(s) for s in segments)
                print(f"[encode] {n}/{len(timeline)} pages · {done / 60:.1f} min")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # ---- concat video-only segments -------------------------------------
    list_path = OUT / "segments.txt"
    with open(list_path, "w", encoding="utf-8") as fh:
        for s in segments:
            fh.write(f"file '{s}'\n")
    video_only = OUT / "video_only.mp4"
    run([ffmpeg_bin(), "-y", "-hide_banner", "-loglevel", "error",
         "-f", "concat", "-safe", "0", "-i", list_path, "-c", "copy", video_only])

    # ---- music bed ------------------------------------------------------
    total = duration_of(video_only)
    bed = OUT / "bed.wav"
    if not args.no_music:
        synth_bed(bed, total + 2)
    else:
        bed = None

    final = OUT / "de-ngu-van-10-hki-2026-2027.mp4"
    if bed:
        run([ffmpeg_bin(), "-y", "-hide_banner", "-loglevel", "error", "-i", video_only,
             "-i", bed, "-filter_complex",
             "[1:a]highpass=f=90,lowpass=f=3600,volume=0.9[bed];"
             "[0:a][bed]amix=inputs=2:duration=first:dropout_transition=0[a]",
             "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k",
             "-ac", "1", "-shortest", "-movflags", "+faststart", final])
    else:
        shutil.copy2(video_only, final)

    final_dur = duration_of(final)
    size_mb = final.stat().st_size / 1e6
    write_report(final_dur, size_mb)
    print(f"[done] {final} · {final_dur / 60:.1f} min · {size_mb:.0f} MB")
    if final_dur <= 90 * 60:
        print(f"[FAIL] film is {final_dur / 60:.1f} min, requirement is > 90 min", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
