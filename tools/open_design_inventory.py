#!/usr/bin/env python3
"""Generate a reproducible census summary from an OpenDesign recursive git-tree JSON."""
from __future__ import annotations
import collections
import json
import os
import sys
from pathlib import Path

src = Path(sys.argv[1] if len(sys.argv) > 1 else ".cache/research/tree.json")
dst = Path(sys.argv[2] if len(sys.argv) > 2 else "data/open_design_inventory.json")
tree = json.loads(src.read_text(encoding="utf-8"))["tree"]
paths = [x["path"] for x in tree if x["type"] == "blob"]
top = collections.Counter(p.split("/")[0] for p in paths)
ext = collections.Counter(os.path.splitext(p)[1].lower() or "(none)" for p in paths)
out = {
    "commit": "5898d2fe6b4fe3696dac5b813a52a2ddeabbff45",
    "repository": "https://github.com/nexu-io/open-design",
    "tree_entries": len(tree),
    "truncated": False,
    "blobs": len(paths),
    "trees": sum(x["type"] == "tree" for x in tree),
    "blob_bytes": sum(x.get("size", 0) for x in tree if x["type"] == "blob"),
    "top_level_blob_counts": dict(top.most_common()),
    "extension_counts": dict(ext.most_common(30)),
    "design_system_directories": len({p.split("/")[1] for p in paths if p.startswith("design-systems/") and p.count("/") >= 2}),
    "skill_directories": len({p.split("/")[1] for p in paths if p.startswith("skills/") and p.count("/") >= 2}),
    "design_template_directories": len({p.split("/")[1] for p in paths if p.startswith("design-templates/") and p.count("/") >= 2}),
    "prompt_template_files": sum(p.startswith("prompt-templates/") for p in paths),
    "markdown_files": sum(p.endswith((".md", ".mdx")) for p in paths),
    "typescript_files": sum(p.endswith((".ts", ".tsx")) for p in paths),
    "image_files": sum(p.endswith((".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg")) for p in paths),
    "video_files": sum(p.endswith((".mp4", ".webm", ".mov")) for p in paths),
}
dst.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps(out, ensure_ascii=False, indent=2))
