#!/usr/bin/env python3
"""Compatibility entry point for the current long-form renderer.

The implementation lives in :mod:`scripts.build_video`; this historic command
is kept so existing links and local invocations continue to work.
"""
from __future__ import annotations

try:  # Support both package imports and `python scripts/render_exam.py`.
    from .build_video import main
except ImportError:
    from build_video import main


if __name__ == "__main__":
    raise SystemExit(main())
