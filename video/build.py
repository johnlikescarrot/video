# -*- coding: utf-8 -*-
"""build.py — parse content, synthesize narration, compute per-block timeline.

Usage:
  python3 video/build.py --seg 1            # TTS + timeline for segment 1
  python3 video/build.py --seg 1 --engine tone
  python3 video/build.py --estimate         # duration plan for ALL segments
Output (per seg): build/segN/audio/*.mp3(+.wav), build/segN/blocks.json,
build/segN/narration.wav (full track with inter-block pauses).
"""
import argparse
import json
import os
import struct
import subprocess
import sys
import wave

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content_parser import load_segments  # noqa: E402
import tts  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(ROOT, "build")

PAUSE_DEFAULT = {"cover": 1.9, "section": 1.6, "question": 2.4, "tip": 1.7,
                 "outro": 2.4, "checklist": 1.35, "quote": 1.5, "table": 1.3,
                 "steps": 1.25, "bullets": 1.15, "answer": 1.25}


def block_pause(b):
    if b.get("pause"):
        try:
            return float(b["pause"])
        except ValueError:
            pass
    return PAUSE_DEFAULT.get(b["type"], 1.1)


def write_silence(path, seconds, rate=44100):
    n = int(seconds * rate)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(b"\x00\x00" * n)


def build_segment(seg_no, engine="auto", only_blocks=None):
    segs = {no: (name, blocks) for no, name, blocks in load_segments()}
    name, blocks = segs[seg_no]
    seg_dir = os.path.join(BUILD, f"seg{seg_no}")
    audio_dir = os.path.join(seg_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)
    timeline = []
    t = 0.0
    engines_used = {}
    for b in blocks:
        if only_blocks is not None and b["idx"] not in only_blocks:
            continue
        text = b.get("say", "").strip() or "..."
        out = os.path.join(audio_dir, f"block_{b['idx']:03d}.mp3")
        wav_path = os.path.join(audio_dir, f"block_{b['idx']:03d}.wav")
        need_synth = not (os.path.exists(out) or os.path.exists(wav_path))
        if need_synth:
            target = wav_path if engine in ("tone", "espeak") else out
            eng, dur = tts.synthesize(text, target, engine=engine)
        else:
            path = out if os.path.exists(out) else wav_path
            eng, dur = "cache", tts.measure_seconds(path)
        engines_used[eng] = engines_used.get(eng, 0) + 1
        aud_path = out if os.path.exists(out) else wav_path
        pause = block_pause(b)
        entry = {
            "idx": b["idx"], "type": b["type"], "audio": os.path.relpath(aud_path, seg_dir),
            "audio_dur": round(dur, 3), "pause": pause,
            "dur": round(dur + pause, 3), "start": round(t, 3),
            "fields": {k: v for k, v in b.items()
                       if k in ("title", "subtitle", "label", "text", "author", "qid",
                                "bullets", "lines", "items", "steps", "rows")},
            "say": b.get("say", ""),
        }
        timeline.append(entry)
        t += dur + pause
    meta = {
        "seg": seg_no, "name": name, "total_dur": round(t, 3),
        "n_blocks": len(timeline), "engines": engines_used, "blocks": timeline,
    }
    with open(os.path.join(seg_dir, "blocks.json"), "w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=1)
    # narration track: normalize every block to uniform pcm wav, then concat
    import ffutil
    concat_list = os.path.join(seg_dir, "concat.txt")
    sil_i = 0
    norm_files = []
    with open(concat_list, "w", encoding="utf-8") as fh:
        for e in timeline:
            aud = os.path.join(seg_dir, e["audio"])
            norm = os.path.splitext(aud)[0] + ".norm.wav"
            subprocess.run([ffutil.ffmpeg_exe(), "-y", "-v", "error", "-i", aud,
                            "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", norm],
                           check=True)
            fh.write(f"file '{norm}'\n")
            norm_files.append(norm)
            if e["pause"] > 0.01:
                sil = os.path.join(seg_dir, f"sil_{sil_i:03d}.wav")
                write_silence(sil, e["pause"])
                fh.write(f"file '{sil}'\n")
                sil_i += 1
    narration = os.path.join(seg_dir, "narration.wav")
    subprocess.run([ffutil.ffmpeg_exe(), "-y", "-v", "error", "-f", "concat", "-safe", "0",
                    "-i", concat_list, "-ar", "44100", "-ac", "1",
                    "-c:a", "pcm_s16le", narration], check=True)
    # verify narration length matches the timeline (guard against dropped segments)
    ndur = tts.measure_seconds(narration)
    if abs(ndur - t) > 2.5:
        raise RuntimeError(f"narration.wav is {ndur:.2f}s but timeline expects {t:.2f}s "
                           f"— concat dropped audio; refusing to render")
    print(f"[build] seg{seg_no} '{name}': {len(timeline)} blocks, "
          f"{t/60:.1f} min, engines={engines_used}")
    return meta


def estimate_all():
    grand = 0.0
    for no, name, blocks in load_segments():
        t = sum(tts.estimate_seconds(b.get("say", "")) + block_pause(b) for b in blocks)
        words = sum(len(b.get("say", "").split()) for b in blocks)
        grand += t
        print(f"seg{no} {name}: {len(blocks)} blocks · {words} words · est {t/60:.1f} min")
    print(f"TOTAL estimated: {grand/60:.1f} min ({grand:.0f} s) — must exceed 90 min")
    return grand


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--seg", type=int)
    ap.add_argument("--engine", default="auto", choices=["auto", "edge", "espeak", "tone"])
    ap.add_argument("--estimate", action="store_true")
    ap.add_argument("--blocks", default=None, help="comma-separated block idx list")
    a = ap.parse_args()
    if a.estimate:
        total = estimate_all()
        sys.exit(0 if total > 5400 else 2)
    if a.seg is None:
        ap.error("--seg required unless --estimate")
    only = set(int(x) for x in a.blocks.split(",")) if a.blocks else None
    build_segment(a.seg, engine=a.engine, only_blocks=only)
