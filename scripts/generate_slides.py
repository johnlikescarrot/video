#!/usr/bin/env python3
"""
Generate 1920x1080 title/content slides for each script section using Pillow.

Each section gets:
  - A title slide (section heading, decorative)
  - Content slides that show the narration text wrapped, paginated so the
    on-screen text roughly matches the spoken content.

Slides are saved to output/slides/<stem>/ as PNGs.
"""
import os
import re
import textwrap

from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = os.path.join(os.path.dirname(__file__), "..", "content", "script")
SLIDES_DIR = os.path.join(os.path.dirname(__file__), "..", "output", "slides")

W, H = 1920, 1080

# Palette: deep indigo background, warm accent, clean white text.
BG = (18, 22, 48)
BG2 = (26, 32, 66)
ACCENT = (240, 180, 80)
TEXT = (245, 245, 250)
MUTED = (180, 185, 210)

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/TTF/DejaVuSans.ttf",
    "DejaVuSans.ttf",
]
FONT_BOLD_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
    "DejaVuSans-Bold.ttf",
]


def load_font(size, bold=False):
    candidates = FONT_BOLD_CANDIDATES if bold else FONT_CANDIDATES
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()


def clean_text(md: str) -> str:
    text = re.sub(r"^#+\s*", "", md, flags=re.MULTILINE)
    text = text.replace("**", "").replace("*", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def wrap_text(draw, text, font, max_width):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=font) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_background(draw):
    # Vertical gradient
    for y in range(H):
        t = y / H
        r = int(BG[0] + (BG2[0] - BG[0]) * t)
        g = int(BG[1] + (BG2[1] - BG[1]) * t)
        b = int(BG[2] + (BG2[2] - BG[2]) * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b))
    # Accent bar at top
    draw.rectangle([0, 0, W, 14], fill=ACCENT)
    # Footer line
    draw.rectangle([0, H - 60, W, H - 56], fill=ACCENT)


def make_title_slide(title, subtitle):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    draw_background(draw)
    title_font = load_font(72, bold=True)
    sub_font = load_font(38)
    # Center title
    lines = wrap_text(draw, title, title_font, W - 240)
    total_h = len(lines) * 92
    y = (H - total_h) // 2 - 30
    for line in lines:
        lw = draw.textlength(line, font=title_font)
        draw.text(((W - lw) / 2, y), line, font=title_font, fill=TEXT)
        y += 92
    if subtitle:
        sw = draw.textlength(subtitle, font=sub_font)
        draw.text(((W - sw) / 2, y + 10), subtitle, font=sub_font, fill=ACCENT)
    return img


def make_content_slide(lines, page, total_pages, footer):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    draw_background(draw)
    body_font = load_font(40)
    line_h = 62
    x, y = 120, 110
    max_w = W - 240
    for line in lines:
        draw.text((x, y), line, font=body_font, fill=TEXT)
        y += line_h
    # Footer: section + page number
    foot_font = load_font(28)
    draw.text((120, H - 110), footer, font=foot_font, fill=MUTED)
    pg = f"{page} / {total_pages}"
    pw = draw.textlength(pg, font=foot_font)
    draw.text((W - 120 - pw, H - 110), pg, font=foot_font, fill=MUTED)
    return img


def paginate(draw, text, font, max_width, max_lines):
    lines = wrap_text(draw, text, font, max_width)
    pages = []
    for i in range(0, len(lines), max_lines):
        pages.append(lines[i:i + max_lines])
    return pages


def section_title(stem: str) -> str:
    # Turn file stem into a readable title.
    name = re.sub(r"^\d+_?", "", stem)
    name = name.replace("-", " ").replace("_", " ").strip()
    return name.title() if name else stem


def list_sections():
    files = sorted(f for f in os.listdir(SCRIPT_DIR) if f.endswith(".md"))
    out = []
    for fname in files:
        path = os.path.join(SCRIPT_DIR, fname)
        with open(path, encoding="utf-8") as fh:
            raw = fh.read()
        out.append((os.path.splitext(fname)[0], clean_text(raw)))
    return out


def main():
    sections = list_sections()
    print(f"Generating slides for {len(sections)} sections")
    for stem, text in sections:
        out_dir = os.path.join(SLIDES_DIR, stem)
        os.makedirs(out_dir, exist_ok=True)
        title = section_title(stem)

        # Title slide
        title_img = make_title_slide(title, "Ngữ văn 10 — Ôn tập cuối học kì I")
        title_img.save(os.path.join(out_dir, "00_title.png"))

        # Content slides: paginate the narration text.
        probe = Image.new("RGB", (W, H), BG)
        pdraw = ImageDraw.Draw(probe)
        body_font = load_font(40)
        pages = paginate(pdraw, text, body_font, W - 240, max_lines=13)
        for idx, page_lines in enumerate(pages, start=1):
            img = make_content_slide(page_lines, idx, len(pages), title)
            img.save(os.path.join(out_dir, f"{idx:02d}_content.png"))
        print(f"[slides] {stem}: 1 title + {len(pages)} content slides")
    print("Slide generation complete.")


if __name__ == "__main__":
    main()
