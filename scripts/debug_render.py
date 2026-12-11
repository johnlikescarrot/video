#!/usr/bin/env python3
"""Render one sample slide and print diagnostics."""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from layouts import render_slide  # noqa: E402
from playwright.sync_api import sync_playwright


def main() -> int:
    from build import load_content
    meta, sections, slides = load_content()
    data = {"slides": slides}
    slides = data["sections"][0]["slides"]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        for i, slide in enumerate(slides, start=1):
            print("slide", i, slide["id"])
            html = render_slide(slide, i, len(slides), "Mẫu thử")
            print("  html length", len(html))
            page.set_content(html, wait_until="load")
            page.evaluate("async () => { if (document.fonts) { await document.fonts.ready; } }")
            m = page.evaluate("""() => {
                const c = document.querySelector('.content');
                const bad = [];
                document.querySelectorAll('.content *').forEach(el => {
                    const r = el.getBoundingClientRect();
                    if (r.bottom > 1080 || r.right > 1920) bad.push([el.tagName, el.className, Math.round(r.bottom), Math.round(r.right)]);
                });
                return {h: c ? c.scrollHeight : -1, ch: c ? c.clientHeight : -1,
                        w: c ? c.scrollWidth : -1, cw: c ? c.clientWidth : -1, bad: bad.slice(0,5)};
            }""")
            print("  metrics", m)
            page.screenshot(path=f"build/debug-{i}.png", clip={"x": 0, "y": 0, "width": 1920, "height": 1080})
        browser.close()
    print("OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
