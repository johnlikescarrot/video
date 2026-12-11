# -*- coding: utf-8 -*-
"""content_parser.py — parse video/content/*.txt block scripts.

Format (line based):
  === <type>            start a new block (cover|section|bullets|table|steps|
                        question|answer|quote|tip|checklist|outro)
  key: value            simple field (title, subtitle, label, text, author,
                        qid, pause, rate)
  bullet:/line:/item:/step:/row:  repeatable list fields
  say: |                narration; following indented lines belong to it
  # comment             ignored
"""
import os
import re
import unicodedata

LIST_KEYS = {"bullet": "bullets", "line": "lines", "item": "items",
             "step": "steps", "row": "rows"}
SIMPLE = {"title", "subtitle", "label", "text", "author", "qid", "pause", "rate"}


def _norm(s):
    return unicodedata.normalize("NFC", s.strip())


def parse_file(path):
    blocks = []
    cur = None
    say_mode = False
    say_buf = []
    with open(path, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.rstrip("\n")
            stripped = line.strip()
            if say_mode:
                if stripped == "" and not say_buf:
                    continue
                if line.startswith("  ") or stripped == "":
                    say_buf.append(stripped)
                    continue
                # say block ends
                cur["say"] = _norm(" ".join(x for x in say_buf if x))
                say_mode, say_buf = False, []
                # fall through to parse this line normally
            if stripped == "" or stripped.startswith("#"):
                continue
            if stripped.startswith("=== "):
                if cur:
                    blocks.append(cur)
                cur = {"type": stripped[4:].strip().lower(), "bullets": [], "lines": [],
                       "items": [], "steps": [], "rows": [], "say": ""}
                say_mode = False
                continue
            m = re.match(r"^([a-zA-Z]+):\s*(.*)$", stripped)
            if not m:
                continue
            key, val = m.group(1).lower(), m.group(2)
            if key == "say" and val.strip().startswith("|"):
                say_mode, say_buf = True, []
                continue
            if key == "say":
                cur["say"] = _norm(val)
                continue
            if key in LIST_KEYS:
                cur[LIST_KEYS[key]].append(_norm(val))
                continue
            if key in SIMPLE:
                cur[key] = _norm(val)
                continue
    if say_mode and cur is not None:
        cur["say"] = _norm(" ".join(x for x in say_buf if x))
    if cur:
        blocks.append(cur)
    return blocks


def content_dir():
    return os.path.join(os.path.dirname(os.path.abspath(__file__)), "content")


def load_segments():
    """Return ordered list of (seg_no, name, blocks)."""
    segs = []
    d = content_dir()
    for fn in sorted(os.listdir(d)):
        m = re.match(r"^seg(\d+)_(.+)\.txt$", fn)
        if not m:
            continue
        blocks = parse_file(os.path.join(d, fn))
        for i, b in enumerate(blocks):
            b["seg"] = int(m.group(1))
            b["idx"] = i
        segs.append((int(m.group(1)), m.group(2), blocks))
    segs.sort(key=lambda s: s[0])
    return segs


if __name__ == "__main__":
    for no, name, blocks in load_segments():
        words = sum(len(b["say"].split()) for b in blocks)
        chars = sum(len(b["say"]) for b in blocks)
        types = {}
        for b in blocks:
            types[b["type"]] = types.get(b["type"], 0) + 1
        print(f"seg{no} {name}: {len(blocks)} blocks, {words} words, {chars} chars {types}")
