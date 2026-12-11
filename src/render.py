"""Render slides to 1920x1080 PNG images with headless Chromium."""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any, Mapping, Sequence

from layouts import render_slide

LOG = logging.getLogger("render")

VIEWPORT = {"width": 1920, "height": 1080}


def _metrics(page) -> dict[str, float]:
    return page.evaluate(
        """() => {
            const root = document.documentElement;
            const content = document.querySelector('.content');
            const rects = [];
            document.querySelectorAll('.content *').forEach((el) => {
                const r = el.getBoundingClientRect();
                if (r.bottom > 1080 || r.right > 1920) {
                    rects.push({tag: el.tagName, cls: el.className,
                                bottom: Math.round(r.bottom), right: Math.round(r.right)});
                }
            });
            return {
                scrollH: root.scrollHeight,
                scrollW: root.scrollWidth,
                contentClientH: content ? content.clientHeight : 0,
                contentScrollH: content ? content.scrollHeight : 0,
                contentClientW: content ? content.clientWidth : 0,
                contentScrollW: content ? content.scrollWidth : 0,
                overflowing: rects.slice(0, 8)
            };
        }"""
    )


def render_slides(
    slides: Sequence[Mapping[str, Any]],
    out_dir: Path,
    *,
    strict: bool = False,
    check_only: bool = False,
    log_every: int = 25,
) -> list[dict[str, Any]]:
    """Render every slide.  Returns a list of per-slide metric dictionaries."""
    out_dir.mkdir(parents=True, exist_ok=True)
    results: list[dict[str, Any]] = []
    from playwright.sync_api import sync_playwright

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            args=[
                "--no-sandbox",
                "--disable-dev-shm-usage",
                "--disable-gpu",
                "--force-color-profile=srgb",
                "--font-render-hinting=none",
            ]
        )
        page = browser.new_page(viewport=VIEWPORT, device_scale_factor=1)
        try:
            for index, slide in enumerate(slides, start=1):
                html = render_slide(slide, index, len(slides), str(slide.get("_section_label", "")))
                page.set_content(html, wait_until="load")
                page.evaluate("async () => { await document.fonts.ready; }")
                page.wait_for_timeout(70)
                metrics = _metrics(page)
                metrics["index"] = index
                metrics["id"] = slide.get("id", "")
                metrics["title"] = slide.get("title", "")
                results.append(metrics)
                overflow = (
                    metrics["contentScrollH"] > metrics["contentClientH"] + 2
                    or metrics["contentScrollW"] > metrics["contentClientW"] + 2
                )
                metrics["overflow"] = bool(overflow)
                if overflow and strict:
                    raise SystemExit(
                        f"Slide {index} ({slide.get('id')}) overflows: "
                        f"{metrics['contentScrollH']}>{metrics['contentClientH']} "
                        f"or {metrics['contentScrollW']}>{metrics['contentClientW']}"
                    )
                if not check_only:
                    path = out_dir / f"{index:03d}_{slide.get('id', 'slide')}.png"
                    page.screenshot(
                        path=str(path),
                        clip={"x": 0, "y": 0, "width": VIEWPORT["width"], "height": VIEWPORT["height"]},
                    )
                if index % log_every == 0 or index == len(slides):
                    LOG.info("Rendered %d/%d slides", index, len(slides))
        finally:
            browser.close()
    return results


def write_metrics(path: Path, results: Sequence[Mapping[str, Any]]) -> None:
    path.write_text(json.dumps(list(results), ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    print("Use build.py to render slides.")
