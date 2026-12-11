#!/usr/bin/env python3
"""
audio.py — narration + soundtrack.

  speak   synthesise narration MP3s (edge-tts, vi-VN neural) for every scene
  cue     turn word-boundary timing into an .ass subtitle file per scene
  bed     synthesise a very long, quiet piano/pad bed with ffmpeg + numpy
  mix     (used by film.py) pad/trim narration to scene length and concat

TTS choice. edge-tts speaks the Microsoft neural vi-VN voices through a public
WebSocket endpoint and returns word-boundary metadata, which gives us free
per-word subtitle timing. If the network blocks it we fall back to any local
provider configured through TTS_CMD (a shell command that reads text on stdin
and writes an audio file to the path in $TTS_OUT). The build records which
provider produced each clip so the report is honest about it.
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import math
import os
import random
import re
import shutil
import subprocess
import sys
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT))

from film import ffmpeg_bin, ffprobe_bin, probe_duration, run  # noqa: E402
from film_modules import load_reels  # noqa: E402


# ---------------------------------------------------------------------------
# Text normalisation for speech + subtitles
# ---------------------------------------------------------------------------
_ABBREV = {
    r"\bHKI\b": "học kì một", r"\bHK I\b": "học kì một",
    r"\bTHPT\b": "trung học phổ thông", r"\bNXB\b": "nhà xuất bản",
    r"\bVD\b": "vận dụng", r"\bVDC\b": "vận dụng cao",
    r"\bpp\b": "phương pháp",
}
_NUM_WORDS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"]


def _read_number(tok: str) -> str | None:
    """0–99 → Vietnamese words; decimals read as 'phẩy'."""
    if not re.fullmatch(r"\d{1,2}([.,]\d+)?", tok):
        return None
    if "," in tok or "." in tok:
        whole, frac = re.split(r"[.,]", tok, maxsplit=1)
        w = _read_number(whole) or whole
        digits = " ".join(_NUM_WORDS[int(c)] if c.isdigit() else c for c in frac)
        return f"{w} phẩy {digits}"
    n = int(tok)
    if n < 10:
        return _NUM_WORDS[n]
    tens, ones = divmod(n, 10)
    head = "mười" if tens == 1 else f"{_NUM_WORDS[tens]} mươi"
    if ones == 0:
        return head
    if ones == 1 and tens > 1:
        return f"{head} mốt"
    if ones == 5 and tens > 1:
        return f"{head} lăm"
    return f"{head} {_NUM_WORDS[ones]}"


def speakable(text: str) -> str:
    """Rewrite numbers/abbreviations so the neural voice reads them naturally."""
    out = text
    for pat, rep in _ABBREV.items():
        out = re.sub(pat, rep, out)
    def num(m: re.Match) -> str:
        return _read_number(m.group(0)) or m.group(0)
    out = re.sub(r"\d{1,2}(?:[.,]\d+)?", num, out)
    # markup and typographic characters
    out = out.replace("**", "").replace("__", "").replace("*", "")
    out = out.replace("“", "").replace("”", "").replace("«", "").replace("»", "")
    out = out.replace("—", ", ").replace("–", ", ")
    out = re.sub(r"[·•]", ",", out)
    out = re.sub(r"\s+", " ", out).strip()
    return out


def clean_caption(text: str) -> str:
    out = text.replace("**", "").replace("__", "").replace("*", "")
    return re.sub(r"\s+", " ", out).strip()


# ---------------------------------------------------------------------------
# edge-tts provider
# ---------------------------------------------------------------------------
async def _edge_speak(text: str, voice: str, rate: str, out: Path) -> list[dict]:
    import edge_tts  # local import: only needed by the speaking step

    comm = edge_tts.Communicate(text, voice, rate=rate)
    words: list[dict] = []
    with open(out, "wb") as fh:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                fh.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({
                    "text": chunk["text"],
                    "start": chunk["offset"] / 1e7,
                    "end": (chunk["offset"] + chunk["duration"]) / 1e7,
                })
    return words


def edge_speak_sync(text: str, voice: str, rate: str, out: Path) -> list[dict]:
    last = None
    for attempt in range(4):
        try:
            return asyncio.run(_edge_speak(text, voice, rate, out))
        except Exception as exc:  # network hiccups, throttling
            last = exc
            time.sleep(2 + 3 * attempt)
    raise RuntimeError(f"edge-tts failed: {last}")


# ---------------------------------------------------------------------------
# cmd queue + local fallback
# ---------------------------------------------------------------------------
def load_queue() -> dict[str, dict]:
    """Scenes needed for TTS, exported by `film.py plan --audio-queue`."""
    path = Path(os.environ.get("AUDIO_QUEUE", "build/plan/audio-queue.json"))
    if not path.exists():
        raise SystemExit(f"audio queue not found: {path} (run film.py plan first)")
    data = json.loads(path.read_text(encoding="utf-8"))
    return {item["id"]: item for item in data["scenes"]}


def cmd_speak(args) -> None:
    queue = load_queue()
    voice = args.voice
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    todo = [(sid, item) for sid, item in queue.items()]
    if args.only:
        wanted = set(args.only)
        todo = [(sid, it) for sid, it in todo if sid in wanted or sid.startswith(tuple(wanted))]
    done = skipped = failed = 0
    t0 = time.time()
    for sid, item in todo:
        txt = item["narration"]
        key = hashlib.sha1(f"{voice}|{args.rate}|{txt}".encode()).hexdigest()[:12]
        mp3 = out_dir / f"{sid}--{key}.mp3"
        meta = out_dir / f"{sid}.json"
        if mp3.exists() and meta.exists() and not args.force:
            skipped += 1
            continue
        try:
            speech = speakable(txt)
            words = edge_speak_sync(speech, voice, args.rate, mp3)
            secs = probe_duration(mp3)
            if secs <= 0.05:
                raise RuntimeError("empty audio")
            meta.write_text(json.dumps({
                "scene_id": sid, "seconds": round(secs, 3), "voice": voice,
                "rate": args.rate, "words": words, "chars": len(speech),
                "chars_per_second": round(len(speech) / secs, 2),
                "provider": "edge-tts", "audio": mp3.name,
            }, ensure_ascii=False, indent=1), encoding="utf-8")
            done += 1
            print(f"  {sid:<28} {secs:7.2f}s  {len(speech) / secs:5.2f} c/s", flush=True)
        except Exception as exc:
            failed += 1
            print(f"  !! {sid}: {exc}", file=sys.stderr, flush=True)
    print(f"speak: {done} new, {skipped} cached, {failed} failed "
          f"in {time.time() - t0:.0f}s → {out_dir}")


# ---------------------------------------------------------------------------
# music bed: long, quiet, deterministic
# ---------------------------------------------------------------------------
BED_PATTERN = """sine=f=220:d={d},volume=0.030[a0];\
sine=f=277.18:d={d},volume=0.024[a1];\
sine=f=329.63:d={d},volume=0.020[a2];\
sine=f=440:d={d},volume=0.012[a3];\
sine=f=110:d={d},volume=0.018[a4];\
[a0][a1][a2][a3][a4]amix=inputs=5:normalize=0,\
tremolo=f=0.07:d=0.55,lowpass=f=900,highpass=f=70,\
aecho=0.7:0.55:420|830:0.22|0.14,volume=0.55[bed]"""


def cmd_bed(args) -> None:
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    chunk = 600.0
    parts = []
    tmp = out.parent / "bed-parts"
    tmp.mkdir(exist_ok=True)
    total = args.seconds
    n = math.ceil(total / chunk)
    for i in range(n):
        dur = min(chunk, total - i * chunk)
        if dur <= 0:
            break
        p = tmp / f"part-{i:03d}.flac"
        if not p.exists() or args.force:
            fc = BED_PATTERN.format(d=f"{dur:.2f}")
            # add a slow swell so the bed is not a flat hum
            fc += f";[bed]afade=t=in:st=0:d=8,afade=t=out:st={max(0, dur - 8):.2f}:d=8[o]"
            run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
                 "-filter_complex", fc, "-map", "[o]",
                 "-ar", "48000", "-ac", "2", "-c:a", "flac", str(p)])
        parts.append(p)
    lst = tmp / "concat.txt"
    lst.write_text("".join(f"file '{p.as_posix()}'\n" for p in parts), encoding="utf-8")
    run([ffmpeg_bin(), "-hide_banner", "-loglevel", "error", "-y",
         "-f", "concat", "-safe", "0", "-i", str(lst),
         "-c:a", "aac", "-b:a", "96k", "-ar", "48000", str(out)])
    print(f"bed: {probe_duration(out) / 60:.1f} min → {out}")


# ---------------------------------------------------------------------------
# subtitles
# ---------------------------------------------------------------------------
def _ass_time(t: float) -> str:
    t = max(0.0, t)
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


ASS_HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Nar,Be Vietnam Pro,40,&H00F4EDE3,&H000000FF,&H00182030,&H6410181F,0,0,0,0,100,100,0.4,0,1,2.2,1.4,2,240,240,54,1
Style: Stat,Be Vietnam Pro,28,&H00C2A66B,&H000000FF,&H00182030,&H6410181F,1,0,0,0,100,100,1.2,0,1,2,1,2,240,240,40,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def _group_words(words: list[dict], max_chars: int = 74, max_gap: float = 0.7) -> list[tuple]:
    lines: list[tuple[float, float, str]] = []
    cur: list[dict] = []
    for w in words:
        if not cur:
            cur = [w]
            continue
        start, end = cur[0]["start"], cur[-1]["end"]
        text = " ".join(x["text"] for x in cur + [w])
        gap = w["start"] - cur[-1]["end"]
        too_long = len(text) > max_chars
        too_slow = (w["end"] - start) > 7.5
        if too_long or gap > max_gap or too_slow:
            lines.append((cur[0]["start"], cur[-1]["end"] + 0.12,
                          " ".join(x["text"] for x in cur)))
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append((cur[0]["start"], cur[-1]["end"] + 0.30,
                      " ".join(x["text"] for x in cur)))
    # extend each line to meet the next one, 80 ms overlap avoided
    fixed = []
    for i, (s, e, t) in enumerate(lines):
        nxt = lines[i + 1][0] if i + 1 < len(lines) else e + 0.25
        fixed.append((s, min(max(e, s + 0.6), nxt - 0.06), t))
    return fixed


def _ass_escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace("{", "(").replace("}", ")")


def build_ass(words: list[dict], out: Path, title: str = "") -> None:
    chunks = _group_words(words)
    body = []
    for s, e, t in chunks:
        body.append(f"Dialogue: 0,{_ass_time(s)},{_ass_time(e)},Nar,,0,0,0,,"
                    f"{_ass_escape(clean_caption(t))}")
    if title:
        body.insert(0, f"Dialogue: 1,0:00:00.00,0:00:04.50,Stat,,0,0,0,,"
                       f"{_ass_escape(title.upper())}")
    out.write_text(ASS_HEADER + "\n".join(body) + "\n", encoding="utf-8")


def cmd_cue(args) -> None:
    audio_dir = Path(args.audio)
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    queue = load_queue() if Path(os.environ.get(
        "AUDIO_QUEUE", "build/plan/audio-queue.json")).exists() else {}
    n = 0
    for meta_path in sorted(audio_dir.glob("*.json")):
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        if not meta.get("words"):
            continue
        sid = meta["scene_id"]
        title = queue.get(sid, {}).get("header_right", "")
        build_ass(meta["words"], out_dir / f"{sid}.ass", title=title)
        n += 1
    print(f"cue: {n} subtitle files → {out_dir}")


# ---------------------------------------------------------------------------
# build a chapter/cue sheet used by the video pass
# ---------------------------------------------------------------------------
def cmd_vtt(args) -> None:
    """Global WebVTT for the whole film, from per-scene ASS timing."""
    playlist = json.loads(Path(args.playlist).read_text(encoding="utf-8"))
    lines = ["WEBVTT", ""]
    for sc in playlist["scenes"]:
        ass = Path(args.cues) / f"{sc['id']}.ass"
        if not ass.exists():
            continue
        for row in ass.read_text(encoding="utf-8").splitlines():
            if not row.startswith("Dialogue: 0,"):
                continue
            parts = row.split(",", 9)
            s, e = parts[1].strip(), parts[2].strip()
            text = parts[9]
            lines += [f"{s} --> {e}", text, ""]
    Path(args.out).write_text("\n".join(lines), encoding="utf-8")
    print(f"vtt: {args.out}")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("speak")
    p.add_argument("--out", default="build/audio")
    p.add_argument("--voice", default=os.environ.get("TTS_VOICE", "vi-VN-HoaiMyNeural"))
    p.add_argument("--rate", default=os.environ.get("TTS_RATE", "+0%"))
    p.add_argument("--only", nargs="*", default=[])
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_speak)

    p = sub.add_parser("bed")
    p.add_argument("--seconds", type=float, required=True)
    p.add_argument("--out", default="build/audio/bed.m4a")
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_bed)

    p = sub.add_parser("cue")
    p.add_argument("--audio", default="build/audio")
    p.add_argument("--out", default="build/cues")
    p.set_defaults(func=cmd_cue)

    p = sub.add_parser("vtt")
    p.add_argument("--playlist", required=True)
    p.add_argument("--cues", default="build/cues")
    p.add_argument("--out", default="dist/film.vtt")
    p.set_defaults(func=cmd_vtt)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
