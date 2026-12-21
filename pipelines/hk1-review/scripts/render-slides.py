#!/usr/bin/env python3
"""Render slide PNG 1920x1080 bằng Pillow — gradient, chữ tiếng Việt, bullet, progress."""
import argparse
import json
import os
import textwrap

from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080

# Màu giống open-design: tím-xanh đậm
BG_TOP = (15, 12, 41)
BG_BOTTOM = (48, 43, 99)
ACCENT = (0, 212, 255)
ACCENT2 = (255, 107, 157)
GOLD = (255, 217, 61)
WHITE = (255, 255, 255)
MUTED = (184, 198, 219)

FONT_PATHS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
]
BOLD_PATHS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
]


def pick(paths):
    for p in paths:
        if os.path.exists(p):
            return p
    return None


def font(size, bold=False):
    p = pick(BOLD_PATHS if bold else FONT_PATHS)
    if p:
        return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient_bg():
    img = Image.new("RGB", (W, H))
    draw = ImageDraw.Draw(img)
    for y in range(H):
        draw.line([(0, y), (W, y)], fill=lerp(BG_TOP, BG_BOTTOM, y / H))
    return img


def wrap(text, fnt, max_w, draw):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_slide(spec, out_path):
    img = gradient_bg()
    draw = ImageDraw.Draw(img, "RGBA")

    seg = spec["segment"]
    idx = spec["index"]
    total = spec["total"]

    # Viền highlight
    draw.rounded_rectangle([16, 16, W - 16, H - 16], radius=28, outline=ACCENT, width=4)

    # Header: môn + số đoạn
    f_header = font(30, bold=True)
    f_title = font(52, bold=True)
    f_body = font(34)
    f_small = font(26)
    f_bullet = font(32)

    draw.text((64, 48), f"{seg['subject']}  •  Đoạn {idx+1}/{total}", font=f_header, fill=ACCENT)

    # Tiêu đề (wrap 2 dòng)
    title = seg["title"]
    y = 110
    for line in wrap(title, f_title, W - 128, draw)[:2]:
        draw.text((64, y), line, font=f_title, fill=WHITE)
        y += 62

    # Đường accent
    draw.rounded_rectangle([64, y + 8, 64 + 220, y + 16], radius=4, fill=ACCENT2)

    # Câu hỏi (khung)
    y += 48
    qbox_h = 180
    draw.rounded_rectangle([64, y, W - 64, y + qbox_h], radius=18, fill=(255, 255, 255, 28), outline=(255, 255, 255, 90), width=2)
    draw.text((88, y + 14), "CÂU HỎI", font=font(24, bold=True), fill=GOLD)
    qy = y + 52
    for line in wrap(seg["question"], f_body, W - 200, draw)[:3]:
        draw.text((88, qy), line, font=f_body, fill=WHITE)
        qy += 40

    # Bullets
    y = y + qbox_h + 36
    draw.text((64, y), "GHI NHỚ", font=font(24, bold=True), fill=ACCENT)
    y += 44
    for b in seg["bullets"][:4]:
        draw.ellipse([70, y + 12, 84, y + 26], fill=ACCENT)
        by = y
        for line in wrap(b, f_bullet, W - 220, draw)[:2]:
            draw.text((100, by), line, font=f_bullet, fill=WHITE)
            by += 40
        y = by + 10

    # Footer: điểm + mức độ + animation cue
    footer = f"{seg.get('points','')}  •  {seg.get('level','')}  •  {seg.get('animationCue','')}"
    draw.text((64, H - 110), footer, font=f_small, fill=MUTED)

    # Progress bar (tĩnh, ffmpeg sẽ thêm bar động mỗi giây)
    prog = (idx + 1) / total
    draw.rounded_rectangle([64, H - 70, W - 64, H - 52], radius=9, fill=(255, 255, 255, 40))
    draw.rounded_rectangle([64, H - 70, 64 + int((W - 128) * prog), H - 52], radius=9, fill=ACCENT)

    img.save(out_path, "PNG")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--specs", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    with open(args.specs, encoding="utf-8") as f:
        specs = json.load(f)
    os.makedirs(args.out, exist_ok=True)
    for spec in specs:
        out = os.path.join(args.out, f"slide-{spec['index']:03d}.png")
        draw_slide(spec, out)
        print(f"[slide] {out}")
    print(f"Xong {len(specs)} slides")


if __name__ == "__main__":
    main()
