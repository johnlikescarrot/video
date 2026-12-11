#!/usr/bin/env python3
"""Embed a small JSON fact file into a Markdown document as a fallback channel.

GitHub Actions artifacts can be slow to fetch from some networks; a workflow
can instead write its facts into docs/ci/*.md (plain repo content) and the
facts survive as ordinary git history.
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

START = "<!-- facts:start -->"
END = "<!-- facts:end -->"


def embed(md_path: Path, facts: dict, title: str) -> str:
    body = md_path.read_text(encoding="utf-8") if md_path.exists() else f"# {title}\n"
    if START in body:
        body = body.split(START)[0].rstrip() + "\n"
    blob = "\n".join("    " + line for line in
                     json.dumps(facts, ensure_ascii=False, indent=1).splitlines())
    out = f"{body}\n\n{START}\n\n```json\n{blob}\n```\n\n{END}\n"
    md_path.parent.mkdir(parents=True, exist_ok=True)
    md_path.write_text(out, encoding="utf-8")
    return out


def extract(md_path: Path) -> dict | None:
    if not md_path.exists():
        return None
    body = md_path.read_text(encoding="utf-8")
    m = re.search(re.escape(START) + r".*?```json\n(.*?)\n```.*?" + re.escape(END),
                  body, re.S)
    if not m:
        return None
    return json.loads("\n".join(line.strip() for line in m.group(1).splitlines()))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--embed", help="JSON file to embed")
    ap.add_argument("--out", required=True)
    ap.add_argument("--title", default="CI facts")
    ap.add_argument("--extract", action="store_true")
    args = ap.parse_args()
    if args.extract:
        facts = extract(Path(args.out))
        print(json.dumps(facts, ensure_ascii=False, indent=1) if facts else "null")
        return
    facts = json.loads(Path(args.embed).read_text(encoding="utf-8"))
    embed(Path(args.out), facts, args.title)


if __name__ == "__main__":
    main()
