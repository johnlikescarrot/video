#!/usr/bin/env python3
"""Smoke-test headless Chromium rendering (no content needed)."""

from __future__ import annotations

from playwright.sync_api import sync_playwright


def main() -> int:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.set_content(
            "<!doctype html><html><body style='margin:0;background:#0b1220;color:#fff;"
            "font-family:sans-serif;font-size:80px;padding:120px'>Xin chào — tiếng Việt</body></html>"
        )
        page.wait_for_timeout(100)
        width = page.evaluate("document.body.scrollWidth")
        height = page.evaluate("document.body.scrollHeight")
        page.screenshot(path="/tmp/smoke-render.png")
        browser.close()
    print(f"Chromium render OK ({width}x{height})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
