#!/usr/bin/env python3
"""Emit SRT subtitles and a chapter file from the built timeline.

Subtitles are derived from the same narration text the audio was rendered
from, split into caption-sized lines and timed against the real audio
durations recorded during the build. That keeps the caption on screen for as
long as the line is actually being read, instead of on a fixed guess.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from videogen.content import load_acts  # noqa: E402

OUT = ROOT / "output"
CAPTION_MAX = 78  # characters per caption line (two lines of ~39 reads well)
WORDS_PER_SECOND = 3.4  # offline prosody renderer rate, matches build_narration

BREAK_RE = re.compile(r"(?<=[.!?;:])\s+")


def split_captions(text: str) -> list[str]:
    """Split narration into caption-sized chunks at sentence boundaries."""
    sentences = [s.strip() for s in BREAK_RE.split(text) if s.strip()]
    caps: list[str] = []
    for sentence in sentences:
        if len(sentence) <= CAPTION_MAX:
            caps.append(sentence)
            continue
        # long sentence: break at commas, then at words if still too long
        parts = [p.strip() for p in re.split(r"(?<=,)\s+", sentence) if p.strip()]
        buf = ""
        for part in parts:
            if not buf:
                buf = part
            elif len(buf) + 1 + len(part) <= CAPTION_MAX:
                buf += " " + part
            else:
                caps.append(buf)
                buf = part
        if buf:
            if len(buf) <= CAPTION_MAX:
                caps.append(buf)
            else:
                words, line = buf.split(), ""
                for w in words:
                    if not line:
                        line = w
                    elif len(line) + 1 + len(w) <= CAPTION_MAX:
                        line += " " + w
                    else:
                        caps.append(line)
                        line = w
                if line:
                    caps.append(line)
    return caps


def fmt_time(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", default=str(OUT / "build_report.json"))
    ap.add_argument("--audio-manifest", default=str(OUT / "audio" / "manifest.json"))
    args = ap.parse_args()

    report = json.loads(Path(args.report).read_text(encoding="utf-8"))
    manifest = json.loads(Path(args.audio_manifest).read_text(encoding="utf-8"))
    audio_seconds = {c["key"]: c["seconds"] for c in manifest["chunks"]}

    acts = load_acts()
    pages = [(act, act_title, i + 1, page) for act, act_title, ps in acts
             for i, page in enumerate(ps)]

    detail = report["pages_detail"]
    if len(detail) != len(pages):
        print(f"[srt] warning: report has {len(detail)} pages, narration has {len(pages)}",
              file=sys.stderr)

    srt: list[str] = []
    idx = 0
    t = 0.0
    chapters: list[str] = []
    chapter_seen: set[str] = set()

    for meta, (act, act_title, act_index, page) in zip(detail, pages):
        dur = float(meta["seconds"])
        spoken = page.spoken
        key = f"{act}_{act_index:02d}"
        speak_dur = audio_seconds.get(key, dur * 0.8)

        if act not in chapter_seen:
            chapter_seen.add(act)
            chapters.append(f"{fmt_time(t).replace(',', '.')} {act_title}")

        caps = split_captions(spoken) if spoken else []
        if caps:
            total_chars = sum(len(c) for c in caps)
            # Distribute the *speech* duration across captions by length, and
            # hold the last caption through the silent reading hold.
            cursor = t
            for ci, cap in enumerate(caps):
                share = speak_dur * (len(cap) / max(1, total_chars))
                start = cursor
                end = cursor + share
                if ci == len(caps) - 1:
                    end = t + dur - 0.4  # keep the caption up through the hold
                idx += 1
                srt.append(f"{idx}\n{fmt_time(start)} --> {fmt_time(max(end, start + 0.4))}\n{cap}\n")
                cursor += share
        t += dur

    (OUT / "subtitles.srt").write_text("\n".join(srt), encoding="utf-8")
    (OUT / "chapters.txt").write_text("\n".join(chapters) + "\n", encoding="utf-8")

    # YouTube-style chapter text (needs the first chapter at 00:00)
    (OUT / "chapters-youtube.txt").write_text("\n".join(chapters) + "\n", encoding="utf-8")

    print(f"[srt] {idx} cues · {t / 60:.1f} min · {len(chapters)} chapters")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
