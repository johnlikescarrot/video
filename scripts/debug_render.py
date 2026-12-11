#!/usr/bin/env python3
"""Render one sample slide and print diagnostics."""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from layouts import render_slide  # noqa: E402


def main() -> int:
    data = json.loads(Path("content/99-sample.json").read_text(encoding="utf-8"))
    slide = data["sections"][0]["slides"][0]
    html = render_slide(slide, 1, 2, "Mẫu thử")
    print("html length", len(html))
    Path("build/debug.html").write_text(html, encoding="utf-8")
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        print("launching")
        browser = p.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        print("set content")
        page.set_content(html, wait_until="load")
        print("fonts")
        page.evaluate("async () => { if (document.fonts) { await document.fonts.ready; } }")
        print("metrics")
        print(page.evaluate("() => ({w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight})"))
        print("screenshot")
        page.screenshot(path="build/debug.png", clip={"x": 0, "y": 0, "width": 1920, "height": 1080})
        browser.close()
    print("OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
