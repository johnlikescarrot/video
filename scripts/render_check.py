#!/usr/bin/env python3
"""Render the first N slides in check mode and report overflow."""
from __future__ import annotations

import sys
import traceback
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from build import load_content, render_all  # noqa: E402


def main() -> int:
    meta, sections, slides = load_content()
    slides = slides[:2]
    render_all(slides, strict=False, check_only=True)
    print(f"render check OK: {len(slides)} slides")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except SystemExit:
        raise
    except Exception:
        traceback.print_exc()
        raise
