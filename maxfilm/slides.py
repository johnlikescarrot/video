from __future__ import annotations
import json
from pathlib import Path
from typing import Any
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
TOKENS_PATH = ROOT / "design-systems" / "ngu-van-10" / "design-tokens.json"
FONTS = ROOT / "assets" / "fonts"
WIDTH, HEIGHT = 1920, 1080


def hex_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i:i+2], 16) for i in (0, 2, 4))


def load_tokens() -> dict[str, tuple[int, int, int]]:
    raw = json.loads(TOKENS_PATH.read_text(encoding="utf-8"))["color"]
    return {k.replace("-", "_"): hex_rgb(v["$value"]) for k, v in raw.items()}


C = load_tokens()
INK, PAPER, SURFACE = C["fg"], C["bg"], C["surface"]
MUTED, BORDER, ACCENT = C["muted"], C["border"], C["accent"]
BOARD, BOARD_FG = C["board"], C["board_fg"]
HIGHLIGHT, SUCCESS, META = C["highlight"], C["success"], C["meta"]

FONT_FILES = {
    "regular": FONTS / "BeVietnamPro-Regular.ttf",
    "medium": FONTS / "BeVietnamPro-Medium.ttf",
    "semibold": FONTS / "BeVietnamPro-SemiBold.ttf",
    "bold": FONTS / "BeVietnamPro-Bold.ttf",
    "serif": FONTS / "Lora-Regular.ttf",
    "serif_bold": FONTS / "Lora-Bold.ttf",
}


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONT_FILES[name]
    if not path.exists():
        raise RuntimeError(f"Thiếu font {path}")
    return ImageFont.truetype(str(path), size)


def make_background() -> Image.Image:
    img = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
    layer = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    # 12-column editorial grid, barely visible.
    for x in range(96, WIDTH - 95, 144):
        d.line((x, 168, x, 962), fill=(*BORDER, 90), width=1)
    for y in (168, 962, 1004):
        d.line((96, y, WIDTH - 96, y), fill=(*BORDER, 130), width=1)
    # Oversized ghost word at 4% opacity.
    ghost = font("bold", 260)
    d.text((980, 350), "NGỮ VĂN", font=ghost, fill=(*ACCENT, 10))
    d.text((1110, 620), "10", font=ghost, fill=(*BOARD, 9))
    # One quiet accent rule and corner mark.
    d.rectangle((96, 0, 102, 12), fill=(*ACCENT, 255))
    d.rectangle((WIDTH - 108, HEIGHT - 12, WIDTH - 96, HEIGHT), fill=(*ACCENT, 255))
    return Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")


def draw_tracking(draw: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, fnt: ImageFont.FreeTypeFont, fill, spacing: int = 3) -> int:
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + spacing
    return int(x)


def wrap_lines(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    lines: list[str] = []
    for para in text.split("\n"):
        if not para.strip():
            lines.append("")
            continue
        line = ""
        for word in para.split():
            candidate = word if not line else f"{line} {word}"
            if line and draw.textlength(candidate, font=fnt) > max_width:
                lines.append(line)
                line = word
            else:
                line = candidate
        if line:
            lines.append(line)
    return lines


def draw_wrapped(draw: ImageDraw.ImageDraw, text: str, xy: tuple[int, int], fnt: ImageFont.FreeTypeFont, fill, max_width: int, line_gap: int = 12, max_y: int | None = None) -> int:
    x, y = xy
    lines = wrap_lines(draw, text, fnt, max_width)
    bbox = draw.textbbox((0, 0), "Ăg", font=fnt)
    line_h = bbox[3] - bbox[1]
    for line in lines:
        if max_y is not None and y + line_h > max_y:
            break
        if line:
            draw.text((x, y), line, font=fnt, fill=fill)
        y += line_h + line_gap
    return y


def fit_font(draw: ImageDraw.ImageDraw, text: str, max_width: int, max_height: int, name: str, start: int, minimum: int = 24) -> ImageFont.FreeTypeFont:
    size = start
    while size > minimum:
        fnt = font(name, size)
        lines = wrap_lines(draw, text, fnt, max_width)
        bbox = draw.textbbox((0, 0), "Ăg", font=fnt)
        h = len(lines) * (bbox[3] - bbox[1] + 12)
        if h <= max_height:
            return fnt
        size -= 2
    return font(name, minimum)


def draw_header(draw: ImageDraw.ImageDraw, slide: dict[str, Any]) -> None:
    draw_tracking(draw, (96, 54), "NGỮ VĂN  /  LỚP 10", font("bold", 22), INK, 2)
    draw_tracking(draw, (96, 94), "HỌC KÌ I · NĂM HỌC 2026–2027", font("regular", 17), MUTED, 1)
    draw.line((96, 150, WIDTH - 96, 150), fill=BORDER, width=2)
    label = f"LƯỢT {slide['part']}/6 · {slide['pass_name'].upper()}"
    fnt = font("bold", 18)
    w = draw.textlength(label, font=fnt) + 38
    draw.rounded_rectangle((96, 176, 96 + w, 220), radius=22, fill=SURFACE, outline=BORDER, width=1)
    draw_tracking(draw, (115, 187), label, fnt, ACCENT, 1)
    # Timer board; FFmpeg drawtext updates the clock each second.
    draw.rounded_rectangle((1480, 42, 1824, 140), radius=16, fill=BOARD)
    draw_tracking(draw, (1510, 58), "THỜI GIAN CẢNH", font("bold", 15), BOARD_FG, 1)


def draw_footer(draw: ImageDraw.ImageDraw, slide: dict[str, Any]) -> None:
    draw.rounded_rectangle((96, 1000, WIDTH - 96, 1008), radius=4, fill=BORDER)
    chapter_progress = slide["chapter"] / 11
    draw.rounded_rectangle((96, 1000, 96 + int((WIDTH - 192) * chapter_progress), 1008), radius=4, fill=ACCENT)
    draw_tracking(draw, (96, 1024), "ĐỀ MÔ PHỎNG THEO MA TRẬN · KHÔNG PHẢI ĐỀ CHÍNH THỨC", font("regular", 15), MUTED, 1)
    folio = f"CHƯƠNG {slide['chapter']:02d}/11 · PHẦN {slide['part']}/6"
    fnt = font("medium", 16)
    draw.text((WIDTH - 96 - draw.textlength(folio, font=fnt), 1024), folio, font=fnt, fill=MUTED)


def draw_metadata(draw: ImageDraw.ImageDraw, slide: dict[str, Any], x: int, y: int) -> None:
    draw.rounded_rectangle((x, y, x + 420, y + 430), radius=18, fill=SURFACE, outline=BORDER, width=2)
    draw_tracking(draw, (x + 30, y + 28), "THÔNG TIN CÂU HỎI", font("bold", 16), MUTED, 1)
    draw.text((x + 28, y + 78), f"{slide['question_id']:02d}", font=font("serif_bold", 118), fill=ACCENT)
    draw_tracking(draw, (x + 32, y + 220), f"CÂU {slide['question_id']:02d}", font("bold", 24), INK, 1)
    draw.text((x + 30, y + 272), f"{slide['section']}", font=font("medium", 23), fill=INK)
    draw.text((x + 30, y + 312), f"Mức: {slide['level']}", font=font("regular", 21), fill=MUTED)
    draw.text((x + 30, y + 348), f"Trọng số: {slide['points']:g} / 10 điểm", font=font("regular", 21), fill=MUTED)
    draw.line((x + 30, y + 388, x + 390, y + 388), fill=BORDER, width=1)
    draw.text((x + 30, y + 398), f"Lượt {slide['part']}: {slide['pass_name']}", font=font("regular", 17), fill=SUCCESS)


def draw_intro(draw: ImageDraw.ImageDraw, slide: dict[str, Any]) -> None:
    draw_tracking(draw, (120, 246), "ĐỌC CHẬM · GẠCH TỪ KHÓA", font("bold", 20), ACCENT, 2)
    draw.text((116, 292), slide["title"], font=font("semibold", 62), fill=INK)
    prompt_fnt = fit_font(draw, slide["question_prompt"], 1120, 360, "serif", 38, 26)
    draw_wrapped(draw, slide["question_prompt"], (124, 410), prompt_fnt, INK, 1120, line_gap=16, max_y=790)
    draw.line((124, 820, 1240, 820), fill=BORDER, width=2)
    draw_wrapped(draw, slide["focus"], (124, 846), font("regular", 24), MUTED, 1100, line_gap=8, max_y=950)
    draw_metadata(draw, slide, 1370, 250)


def draw_core(draw: ImageDraw.ImageDraw, slide: dict[str, Any]) -> None:
    draw_tracking(draw, (120, 238), slide["pass_name"].upper(), font("bold", 19), ACCENT, 2)
    draw.text((116, 282), slide["title"], font=font("semibold", 48), fill=INK)
    body_fnt = fit_font(draw, slide["body"], 1130, 500, "regular", 30, 22)
    draw_wrapped(draw, slide["body"], (124, 382), body_fnt, INK, 1130, line_gap=14, max_y=910)
    draw.rounded_rectangle((124, 920, 900, 964), radius=8, fill=HIGHLIGHT)
    draw.text((144, 930), "Ghi nhớ: mỗi lí lẽ cần một dẫn chứng trong văn bản.", font=font("medium", 20), fill=INK)
    draw_metadata(draw, slide, 1370, 250)


def draw_practice(draw: ImageDraw.ImageDraw, slide: dict[str, Any]) -> None:
    draw_tracking(draw, (120, 248), "KHÔNG MỞ ĐÁP ÁN · TỰ VIẾT NHÁP", font("bold", 20), ACCENT, 2)
    draw.text((116, 300), slide["title"], font=font("semibold", 70), fill=INK)
    draw.text((124, 410), f"CÂU {slide['question_id']:02d}", font=font("serif_bold", 118), fill=BOARD)
    draw_wrapped(draw, slide["practice"], (124, 580), font("regular", 32), INK, 1050, line_gap=14, max_y=820)
    draw.line((124, 850, 1240, 850), fill=BORDER, width=2)
    draw.text((124, 876), "Giọng nói dừng lại ở đây. Đồng hồ và nền âm sẽ giữ nhịp.", font=font("regular", 24), fill=MUTED)
    draw_metadata(draw, slide, 1370, 250)


def render_slide(slide: dict[str, Any], out_path: Path, background: Image.Image | None = None) -> None:
    bg = background or make_background()
    img = bg.copy()
    draw = ImageDraw.Draw(img)
    draw_header(draw, slide)
    draw_footer(draw, slide)
    if slide["kind"] == "intro":
        draw_intro(draw, slide)
    elif slide["kind"] == "core":
        draw_core(draw, slide)
    elif slide["kind"] == "practice":
        draw_practice(draw, slide)
    else:
        raise ValueError(f"Loại slide không hợp lệ: {slide['kind']}")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "PNG", compress_level=3)
