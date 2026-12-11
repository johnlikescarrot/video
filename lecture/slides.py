"""Scene rendering: pick a layout from the scene content and draw one frame.

Every scene is rendered as a full 1920x1080 "plate"; motion (a slow,
sub-pixel push or a paper-page slide) and subtitles are added at encode
time so a scene of 20 minutes still only needs one image.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw

from . import theme as t
from .craft import (
    apply_grain,
    draw_paragraph,
    hairline,
    rounded_card,
    sans,
    serif,
    tracked_text,
    vignette,
    wrap,
)
from .parse_script import Scene
from .slidekit import (
    big_number,
    bullet_list,
    chrome,
    canvas,
    eyebrow_card,
    pill,
    quote_block,
    reader_card,
    stat,
    table,
    two_column_kpi,
)


def load_topic(path: str | Path = "content/topic.json") -> dict:
    return json.loads(Path(path).read_text(encoding="utf-8"))


# ----------------------------------------------------------------- scene kinds


def scene_kind(scene: Scene) -> str:
    n = scene.number
    if n == 1:
        return "cover"
    if n == 2:
        return "matrix"
    if n == 3:
        return "poem"
    if 4 <= n <= 13:
        return "question"
    if n == 14:
        return "recap"
    if n == 15:
        return "prompt"
    if n == 16:
        return "outline"
    if n == 17:
        return "essay"
    if n == 18:
        return "checklist"
    if n == 19:
        return "eval"
    if n == 21:
        return "foundations"
    if n == 22:
        return "countdown"
    if n == 23:
        return "recap_all"
    return "outro"


def question_of(topic: dict, scene: Scene) -> dict | None:
    n = scene.number - 3  # scene 4 -> question 1
    return next((q for q in topic["questions"] if q["id"] == n), None)


# ----------------------------------------------------------------- layouts


def _question_meta(topic, q):
    return f"Câu {q['id']:02d} / 11", f"{q['level']} · {q['points']:.1f} điểm".replace(".", ",")


def render_cover(im, d, scene, topic, page):
    d = ImageDraw.Draw(im)
    d.rectangle((t.MARGIN_X, 268, t.MARGIN_X + 8, 748), fill=t.ACCENT)
    x = t.MARGIN_X + 70
    tracked_text(d, (x, 120), "ÔN THI · CUỐI HỌC KÌ I · NGỮ VĂN 10", sans(23, "semi"),
                 t.ACCENT, tracking=2.2)
    d.text((x, 258), "Đề kiểm tra", font=sans(112, "black"), fill=t.TEXT)
    d.text((x, 360), "cuối học kỳ I", font=sans(112, "black"), fill=t.ACCENT)
    hairline(im, (x, 486, x + 640, 486), "#3A444C", width=2)
    d = ImageDraw.Draw(im)
    d.text((x, 512), "Ngữ văn 10 · Năm học 2026–2027", font=sans(44, "semi"), fill=t.TEXT)
    d.text((x, 574), "Ôn tập và giải đề theo ma trận, bản đặc tả của Sở GD&ĐT",
           font=sans(27), fill=t.TEXT_MUTED)
    y = 760
    hairline(im, (x, y, t.W - t.MARGIN_X, y), "#39434B", width=1)
    d = ImageDraw.Draw(im)
    facts = [("90", "phút làm bài"), ("11", "câu hỏi"), ("10", "điểm"), ("100%", "tự luận")]
    fx = x
    for i, (value, label) in enumerate(facts):
        d.text((fx, y + 36), value, font=sans(54, "black"), fill=t.ACCENT if i == 0 else t.TEXT)
        d.text((fx, y + 104), label.upper(), font=sans(19, "semi"), fill=t.TEXT_DIM)
        fx += 265
    d.text((x, t.H - 92), "Phần mở đầu — hướng dẫn sử dụng video", font=sans(21), fill=t.TEXT_DIM)
    return im


def render_matrix(im, d, scene, topic, page):
    chrome(im, d, kicker="Ma trận đề", section="01 / Cấu trúc", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 150), "Cấu trúc đề theo ma trận", font=sans(62, "black"), fill=t.TEXT)
    d.text((t.MARGIN_X, 230), "40% Biết · 30% Hiểu · 30% Vận dụng — chuẩn hóa theo bản đặc tả.",
           font=sans(30), fill=t.TEXT_MUTED)
    # left: matrix table
    box = (t.MARGIN_X, 330, 1120, 900)
    rounded_card(im, box, fill=t.INK_2, outline="#2B353D", radius=22)
    d = ImageDraw.Draw(im)
    headers = ["Phần", "Nội dung", "Điểm"]
    rows = [
        ["I", "Đọc hiểu thơ trữ tình hiện đại", "6,0"],
        ["", "  · Nhận biết: 6 câu", "3,0"],
        ["", "  · Thông hiểu: 3 câu", "2,0"],
        ["", "  · Vận dụng: 1 câu", "1,0"],
        ["II", "Viết: thuyết phục từ bỏ thói quen", "4,0"],
        ["", "Tổng", "10,0"],
    ]
    table(im, d, (box[0] + 30, box[1] + 30, box[2] - 30, box[3] - 30), headers, rows,
          col_widths=[110, 620, 150], size=27, row_h=66)
    # right: proportion bars
    rx = 1180
    d = ImageDraw.Draw(im)
    tracked_text(d, (rx, 330), "TỈ LỆ MỨC ĐỘ", sans(21, "semi"), t.ACCENT, tracking=1.8)
    bars = [("Nhận biết", 0.40, t.ACCENT), ("Thông hiểu", 0.30, "#9A8A5C"), ("Vận dụng", 0.30, "#6E7B83")]
    y = 386
    for label, ratio, color in bars:
        d.text((rx, y), label, font=sans(27, "semi"), fill=t.TEXT)
        d.text((t.W - t.MARGIN_X, y), f"{int(ratio * 100)}%", font=sans(27, "semi"), fill=t.TEXT, anchor="ra")
        d.rounded_rectangle((rx, y + 42, t.W - t.MARGIN_X, y + 56), radius=7, fill=t.INK_3)
        d.rounded_rectangle((rx, y + 42, rx + int((t.W - t.MARGIN_X - rx) * ratio), y + 56), radius=7, fill=color)
        y += 106
    y += 10
    hairline(im, (rx, y, t.W - t.MARGIN_X, y), "#39434B", width=1)
    d = ImageDraw.Draw(im)
    d.text((rx, y + 26), "Thời gian gợi ý", font=sans(24, "semi"), fill=t.TEXT_MUTED)
    for i, (mins, what) in enumerate([("10'", "Đọc ngữ liệu"), ("45'", "Đọc hiểu"), ("30'", "Viết bài"), ("5'", "Rà soát")]):
        yy = y + 74 + i * 60
        d.text((rx, yy), mins, font=sans(32, "black"), fill=t.ACCENT if i < 3 else t.TEAL)
        d.text((rx + 110, yy + 6), what, font=sans(26), fill=t.TEXT)
    return im


def render_poem(im, d, scene, topic, page):
    poem = topic["poem"]
    im.paste((244, 239, 226), (0, 0, t.W, t.H))
    d = ImageDraw.Draw(im)
    chrome(im, d, kicker="Ngữ liệu thơ", section="02 / Đọc hiểu", page=page, dark=False,
           accent=t.ACCENT_SOFT)
    d.text((t.MARGIN_X, 132), poem["title"], font=serif(84, "Bold"), fill=t.INK_TEXT)
    d.text((t.MARGIN_X, 240), f"Thể {poem['genre'].lower()} · 5 khổ · 10 dòng · ngữ liệu đọc hiểu",
           font=sans(26), fill=t.INK_MUTED)
    hairline(im, (t.MARGIN_X, 294, t.W - t.MARGIN_X, 294), "#C9BFA8", width=2)
    d = ImageDraw.Draw(im)
    col_x = [t.MARGIN_X, 1010]
    for i, stanza in enumerate(poem["stanzas"]):
        cx = col_x[i % 2]
        cy = 342 + (i // 2) * 190
        d.text((cx, cy), f"{i + 1:02d}", font=sans(19, "black"), fill=t.ACCENT_SOFT)
        for j, line in enumerate(stanza):
            d.text((cx + 54, cy + 2 + j * 54), line, font=serif(34, "Medium"), fill=t.INK_TEXT)
    d.text((t.MARGIN_X, 922), "Ngữ liệu thơ nguyên tác biên soạn cho đề luyện tập, bám thể loại thơ trữ tình hiện đại.",
           font=sans(21), fill=t.INK_MUTED)
    return im


def render_question(im, d, scene, topic, page):
    q = question_of(topic, scene)
    if q is None:
        return render_plain(im, d, scene, topic, page)
    if q["part"] == "Đọc hiểu":
        section = f"03 / Câu {q['id']:02d} · Đọc hiểu"
    else:
        section = "04 / Câu 11 · Viết"
    chrome(im, d, kicker=f"Câu {q['id']:02d} · {q['level']}", section=section, page=page)
    d = ImageDraw.Draw(im)
    # oversized question number, brass; one accent use
    d.text((t.MARGIN_X, 140), f"{q['id']:02d}", font=sans(190, "black"), fill=t.ACCENT)
    # meta chip
    x = t.MARGIN_X + 300
    y = 168
    pill(d, (x, y), q["level"], fill=t.ACCENT, fg=t.INK, size=24)
    pill(d, (x, y + 56), f"{q['points']:.1f} điểm".replace(".", ","), fill=t.INK_3, fg=t.TEXT, size=24)
    reader_card(im, d, (x, 300, t.W - t.MARGIN_X, 300 + 360), q["text"], kicker="Yêu cầu của đề",
                title=None)
    d = ImageDraw.Draw(im)
    # support strip: what a full-mark answer contains
    d.text((x, 712), "MỘT CÂU TRẢ LỜI ĐẦY ĐỦ GỒM", font=sans(21, "semi"), fill=t.TEXT_DIM)
    items = answer_shapes(q["id"])
    bx = x
    for i, item in enumerate(items):
        rounded_card(im, (bx, 760, bx + 440, 900), fill=t.INK_2, outline="#2C363E", radius=18)
        d = ImageDraw.Draw(im)
        d.text((bx + 26, 782), f"{i + 1:02d}", font=sans(30, "black"), fill=t.ACCENT)
        draw_paragraph(d, item, (bx + 26, 826), sans(23), t.TEXT, 388, leading=1.3, max_lines=2)
        bx += 466
    return im


def answer_shapes(qid: int) -> list[str]:
    shapes = {
        1: ["Gọi tên thể thơ", "Căn cứ: số chữ, vần", "Ví dụ minh họa"],
        2: ["Nhân vật trữ tình", "Đối tượng hướng tới", "Dẫn chứng trong bài"],
        3: ["Hai hình ảnh thiên nhiên", "Trích đúng nguyên văn", "Nêu điều gợi ra"],
        4: ["Từ ngữ / hình ảnh", "Vì sao trực tiếp", "Neo vào câu thơ"],
        5: ["Gọi tên biện pháp", "Dấu hiệu nhận biết", "Hiệu quả nghệ thuật"],
        6: ["Chọn một khổ thơ", "Chỉ ra cặp vần", "Nhận xét âm điệu"],
        7: ["Tác dụng với không gian", "Tác dụng với cảm xúc", "Lí lẽ + dẫn chứng"],
        8: ["Chi tiết bàn tay mẹ", "Chi tiết bậc thềm", "Khái quát tình cảm"],
        9: ["Cảm hứng chủ đạo", "Thông điệp", "≥ 2 dẫn chứng cụ thể"],
        10: ["Bài học cho bản thân", "Liên hệ trải nghiệm / thơ", "5–7 câu, chân thành"],
        11: ["Đúng vấn đề, mục đích", "Luận điểm + lí lẽ", "Bằng chứng gần gũi", "Giọng khích lệ"],
    }
    return shapes.get(qid, ["Xác định yêu cầu", "Triển khai ý", "Kiểm tra lại"])


def render_recap(im, d, scene, topic, page):
    chrome(im, d, kicker="Tổng kết đọc hiểu", section="03 / Điểm lại", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 148), "Mười câu, một hệ thống kĩ năng", font=sans(60, "black"), fill=t.TEXT)
    d.text((t.MARGIN_X, 228), "Nhận biết đi từ hình thức đến dẫn chứng; thông hiểu phân tích; vận dụng nối văn bản với đời sống.",
           font=sans(28), fill=t.TEXT_MUTED)
    groups = [
        ("NHẬN BIẾT · 3,0 ĐIỂM", t.ACCENT,
         ["Câu 1 — thể thơ", "Câu 2 — nhân vật trữ tình", "Câu 3 — hình ảnh thiên nhiên",
          "Câu 4 — biểu hiện trực tiếp", "Câu 5 — biện pháp tu từ", "Câu 6 — cách gieo vần"]),
        ("THÔNG HIỂU · 2,0 ĐIỂM", t.TEAL,
         ["Câu 7 — tác dụng nhân hóa", "Câu 8 — bàn tay mẹ, bậc thềm", "Câu 9 — cảm hứng và thông điệp"]),
        ("VẬN DỤNG · 1,0 ĐIỂM", "#B0A27A",
         ["Câu 10 — bài học và liên hệ"]),
    ]
    x = t.MARGIN_X
    widths = [640, 520, 380]
    for (label, color, items), w in zip(groups, widths):
        rounded_card(im, (x, 330, x + w - 30, 880), fill=t.INK_2, outline="#2B353D", radius=20)
        d = ImageDraw.Draw(im)
        tracked_text(d, (x + 34, 360), label, sans(21, "semi"), color, tracking=1.5)
        hairline(im, (x + 34, 402, x + w - 64, 402), "#39434B", width=1)
        d = ImageDraw.Draw(im)
        bullet_list(im, d, (x + 34, 432), items, width=w - 100, size=26, gap=22, accent=color)
        x += w
    return im


def render_prompt(im, d, scene, topic, page):
    chrome(im, d, kicker="Phần II · Viết", section="04 / Viết · 4,0 điểm", page=page, dark=False)
    im.paste((244, 239, 226), (0, 0, t.W, t.H))
    d = ImageDraw.Draw(im)
    chrome(im, d, kicker="Phần II · Viết", section="04 / Viết · 4,0 điểm", page=page,
           dark=False, accent=t.ACCENT_SOFT)
    d.text((t.MARGIN_X, 140), "Đề viết: thuyết phục từ bỏ trì hoãn", font=serif(72, "Bold"), fill=t.INK_TEXT)
    q = next(q for q in topic["questions"] if q["id"] == 11)
    rounded_card(im, (t.MARGIN_X, 268, t.W - t.MARGIN_X, 596), fill="#FBF7EC", outline="#DCD2B9", radius=20)
    d = ImageDraw.Draw(im)
    draw_paragraph(d, q["text"], (t.MARGIN_X + 46, 312), serif(40), t.INK_TEXT, t.W - 2 * t.MARGIN_X - 92,
                   leading=1.45)
    d.text((t.MARGIN_X + 46, 506), "Khoảng 500–600 chữ · tích hợp Biết, Hiểu, Vận dụng",
           font=sans(24, "semi"), fill=t.ACCENT_SOFT)
    # rubric grid
    d.text((t.MARGIN_X, 642), "THANG ĐIỂM GỢI Ý", font=sans(22, "semi"), fill=t.INK_MUTED)
    x, y = t.MARGIN_X, 686
    for i, row in enumerate(topic["rubric"]):
        rounded_card(im, (x, y, x + 520, y + 116), fill="#EFE7D4", radius=16)
        d = ImageDraw.Draw(im)
        d.text((x + 26, y + 20), row["label"], font=sans(27, "bold"), fill=t.INK_TEXT)
        d.text((x + 494, y + 16), row["points"], font=sans(30, "black"), fill=t.ACCENT_SOFT, anchor="ra")
        draw_paragraph(d, row["note"], (x + 26, y + 60), sans(21), t.INK_MUTED, 462, leading=1.25, max_lines=2)
        x += 556
        if i == 2:
            x, y = t.MARGIN_X, y + 138
    return im


def render_outline(im, d, scene, topic, page):
    chrome(im, d, kicker="Dàn ý", section="04 / Viết", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 148), "Ba phần, bốn luận điểm", font=sans(60, "black"), fill=t.TEXT)
    blocks = [
        ("MỞ BÀI", t.ACCENT, ["Dẫn vào vấn đề", "Nêu thói quen cần từ bỏ", "Nêu mục đích thuyết phục"]),
        ("THÂN BÀI", t.TEAL, ["Biểu hiện của trì hoãn", "Nguyên nhân — cảm thông", "Hệ quả với việc học", "Giải pháp khả thi"]),
        ("KẾT BÀI", "#B0A27A", ["Khẳng định lại", "Lời khích lệ chân thành", "Không nêu ý mới"]),
    ]
    x = t.MARGIN_X
    for title, color, items in blocks:
        w = 520 if title == "THÂN BÀI" else 470
        rounded_card(im, (x, 300, x + w - 28, 900), fill=t.INK_2, outline="#2B353D", radius=20)
        d = ImageDraw.Draw(im)
        tracked_text(d, (x + 34, 332), title, sans(24, "black"), color, tracking=1.8)
        hairline(im, (x + 34, 380, x + w - 62, 380), "#39434B", width=1)
        d = ImageDraw.Draw(im)
        bullet_list(im, d, (x + 34, 416), items, width=w - 96, size=27, gap=24, accent=color)
        x += w
    return im


ESSAY_PARAS = [
    {"label": "Mở bài",
     "text": "Có một câu nói mình rất thích: ngày mai là cái bẫy đẹp nhất mà chúng ta tự giăng cho mình. "
             "Mình đã từng nghe rất nhiều bạn nói để mai sẽ học, để tuần sau sẽ bắt đầu. Nhưng cái ngày mai ấy "
             "dường như không bao giờ đến. Hôm nay, mình muốn cùng bạn nói về thói quen trì hoãn việc học, "
             "và mình tin rằng chỉ cần một chút thay đổi, bạn sẽ thấy việc học nhẹ nhàng hơn rất nhiều."},
    {"label": "Biểu hiện — Nguyên nhân",
     "text": "Mình hiểu rằng trì hoãn không phải là lười biếng, mà thường là cách trốn tránh cảm giác khó chịu. "
             "Bạn mở sách ra, thấy những trang chữ dày đặc, thấy mệt, rồi tự nhủ để lát nữa. Lát nữa thành buổi tối, "
             "buổi tối thành nửa đêm, và bài tập vẫn còn đó. Đằng sau thói quen ấy thường là nỗi sợ: sợ mình không "
             "làm tốt, sợ đối diện phần kiến thức chưa hiểu, hoặc không biết bắt đầu từ đâu. Điện thoại và mạng xã hội "
             "càng làm cám dỗ ấy khó cưỡng hơn."},
    {"label": "Hệ quả",
     "text": "Cảm giác trì hoãn dễ chịu trong vài phút, nhưng cái giá rất đắt. Bài tập dồn sát hạn, bạn phải làm "
             "trong hoảng loạn, chất lượng giảm sút. Kiến thức hổng từ bài này sang bài khác. Điều đáng lo hơn là "
             "cảm giác thất vọng về bản thân — cảm giác mình không đủ kỉ luật để làm điều mình đã định. Cách chúng ta "
             "làm những việc nhỏ hôm nay định hình cách chúng ta làm những việc lớn ngày mai."},
    {"label": "Giải pháp",
     "text": "Mình không khuyên bạn thay đổi ngay lập tức, vì mình biết điều đó không dễ. Mình chỉ gợi ý vài việc nhỏ, "
             "bắt đầu từ hôm nay: chọn một bài tập nhỏ và làm trong mười lăm phút; để điện thoại xa tầm tay và hẹn giờ "
             "nghỉ sau mỗi ba mươi phút; chia sẻ mục tiêu với một người bạn để có người nhắc nhở; tự thưởng một điều "
             "nhỏ sau mỗi việc hoàn thành. Những việc này không lớn, nhưng chúng tạo ra thay đổi."},
    {"label": "Kết bài",
     "text": "Mình viết bài này không phải để dạy bạn, mà để cùng bạn nhìn thẳng vào một thói quen đang cản trở chúng ta. "
             "Tuổi mười lăm, mười sáu chỉ đến một lần, và mình tin mỗi người đều xứng đáng có một phiên bản tốt hơn của "
             "chính mình. Ngày mai, khi muốn trì hoãn, hãy nhớ chỉ cần năm phút bắt đầu, bạn đã thắng một trận nhỏ. "
             "Mình tin bạn làm được, và mình sẽ cùng bạn thử."},
]


def render_essay(im, d, scene, topic, page):
    chrome(im, d, kicker="Bài văn mẫu", section="04 / Viết", page=page, dark=False)
    im.paste((244, 239, 226), (0, 0, t.W, t.H))
    d = ImageDraw.Draw(im)
    chrome(im, d, kicker="Bài văn mẫu", section="04 / Viết", page=page, dark=False, accent=t.ACCENT_SOFT)
    d.text((t.MARGIN_X, 132), "Bài văn mẫu · khoảng 550 chữ", font=serif(64, "Bold"), fill=t.INK_TEXT)
    d.text((t.MARGIN_X, 214), "Giọng điệu của một người bạn, không phải một diễn giả.",
           font=sans(27), fill=t.INK_MUTED)
    # five stacked paragraph cards, two columns
    card_w = (t.W - 2 * t.MARGIN_X - 40) // 2
    for i, para in enumerate(ESSAY_PARAS):
        col, row = i % 2, i // 2
        x = t.MARGIN_X + col * (card_w + 40)
        y = 272 + row * 214
        h = 190 if i < 4 else 190
        rounded_card(im, (x, y, x + card_w, y + h), fill="#FBF7EC", outline="#DDD3BB", radius=14)
        d = ImageDraw.Draw(im)
        tracked_text(d, (x + 22, y + 14), para["label"].upper(), sans(18, "semi"), t.ACCENT_SOFT, tracking=1.2)
        draw_paragraph(d, para["text"], (x + 22, y + 44), sans(18.2), t.INK_TEXT, card_w - 44,
                       leading=1.28, max_lines=6)
    return im


def render_checklist(im, d, scene, topic, page):
    chrome(im, d, kicker="Sửa bài", section="04 / Viết", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 148), "Sáu lỗi thường gặp và cách sửa", font=sans(58, "black"), fill=t.TEXT)
    items = [
        ("Lạc đề", "Đối chiếu lại từng đoạn với yêu cầu; gạch chân từ khóa."),
        ("Luận điểm trùng", "Mỗi đoạn một khía cạnh; gộp đoạn lặp."),
        ("Dẫn chứng chung", "Một tình huống cụ thể, gần gũi, có phân tích."),
        ("Giọng áp đặt", "Thay bạn thật lười bằng mình hiểu vì sao bạn khó bắt đầu."),
        ("Lỗi diễn đạt", "Đọc thành tiếng, tách câu dài, soát chính tả."),
        ("Sai dung lượng", "Đếm đoạn, ước lượng chữ: 500–600 chữ."),
    ]
    x, y = t.MARGIN_X, 268
    for i, (title, fix) in enumerate(items):
        col = i % 2
        row = i // 2
        bx = x + col * 800
        by = y + row * 190
        rounded_card(im, (bx, by, bx + 770, by + 168), fill=t.INK_2, outline="#2B353D", radius=18)
        d = ImageDraw.Draw(im)
        d.text((bx + 26, by + 22), f"{i + 1:02d}", font=sans(30, "black"), fill=t.ACCENT)
        d.text((bx + 92, by + 26), title, font=sans(32, "bold"), fill=t.TEXT)
        draw_paragraph(d, fix, (bx + 92, by + 80), sans(24), t.TEXT_MUTED, 640, leading=1.3, max_lines=2)
    return im


def render_eval(im, d, scene, topic, page):
    chrome(im, d, kicker="Tự đánh giá", section="05 / Sau giờ làm", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 148), "Ba câu hỏi sau mỗi lần luyện", font=sans(58, "black"), fill=t.TEXT)
    qs = [
        ("01", "Đã đúng yêu cầu chưa?", "So từng câu trả lời với đề; kiểm tra số ý và dẫn chứng."),
        ("02", "Đã quản lí thời gian chưa?", "Xem lại thời gian mỗi phần; đặt mốc cụ thể."),
        ("03", "Cần cải thiện điều gì?", "Chọn một hai điểm yếu; luyện từng bước nhỏ."),
    ]
    for i, (num, title, body) in enumerate(qs):
        x = t.MARGIN_X + i * 574
        rounded_card(im, (x, 300, x + 542, 640), fill=t.INK_2, outline="#2B353D", radius=20)
        d = ImageDraw.Draw(im)
        d.text((x + 30, 326), num, font=sans(66, "black"), fill=t.ACCENT)
        draw_paragraph(d, title, (x + 30, 412), sans(32, "bold"), t.TEXT, 482, leading=1.25, max_lines=2)
        draw_paragraph(d, body, (x + 30, 520), sans(23), t.TEXT_MUTED, 482, leading=1.35, max_lines=3)
    # reflection band
    rounded_card(im, (t.MARGIN_X, 700, t.W - t.MARGIN_X, 880), fill=t.PAPER, radius=18)
    d = ImageDraw.Draw(im)
    tracked_text(d, (t.MARGIN_X + 32, 728), "GỢI Ý PHÂN BỔ ĐIỂM", sans(20, "semi"), t.ACCENT_SOFT, tracking=1.4)
    d.text((t.MARGIN_X + 32, 770),
           "Đọc hiểu 6,0 điểm: 3,0 nhận biết · 2,0 thông hiểu · 1,0 vận dụng. Viết 4,0 điểm tích hợp ba mức độ.",
           font=serif(30), fill=t.INK_TEXT)
    return im


def render_foundations(im, d, scene, topic, page):
    chrome(im, d, kicker="Ôn nhanh", section="06 / Kiến thức nền", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 142), "Ba nhóm kiến thức nền", font=sans(58, "black"), fill=t.TEXT)
    d.text((t.MARGIN_X, 220), "Hệ thống hóa trước khi vào phòng thi — đọc nhanh, nhớ lâu.",
           font=sans(27), fill=t.TEXT_MUTED)
    cols = [
        ("THỂ THƠ & HÌNH THỨC", t.ACCENT, [
            "Số chữ · số dòng", "Cách gieo vần", "Nhịp và phép đối",
            "Lục bát: 6/8, vần chân", "Đường luật: niêm luật", "Tự do: không khuôn"]),
        ("BIỆN PHÁP TU TỪ", t.TEAL, [
            "So sánh: như, tựa, là", "Nhân hóa: hành động người",
            "Ẩn dụ: tương đồng", "Hoán dụ: gần gũi",
            "Điệp ngữ · đảo ngữ", "Câu hỏi tu từ"]),
        ("NGHỊ LUẬN XÃ HỘI", "#B0A27A", [
            "Vấn đề rõ ràng", "Luận điểm mạch lạc", "Dẫn chứng cụ thể",
            "Giọng cảm thông", "Dàn ý 3 phần", "Quản lí thời gian"]),
    ]
    x = t.MARGIN_X
    for title, color, items in cols:
        rounded_card(im, (x, 290, x + 538, 850), fill=t.INK_2, outline="#2B353D", radius=20)
        d = ImageDraw.Draw(im)
        tracked_text(d, (x + 32, 318), title, sans(20, "semi"), color, tracking=1.4)
        hairline(im, (x + 32, 358, x + 506, 358), "#39434B", width=1)
        d = ImageDraw.Draw(im)
        for i, item in enumerate(items):
            d.text((x + 32, 384 + i * 68), f"{i + 1:02d}", font=sans(18, "black"), fill=color)
            d.text((x + 84, 380 + i * 68), item, font=sans(25), fill=t.TEXT)
        x += 566
    return im


def render_countdown(im, d, scene, topic, page):
    window = topic.get("writing_window", {"minutes": 40})
    minutes = int(window.get("minutes", 40))
    chrome(im, d, kicker="Tự viết bài", section="05 / Viết · luyện tập", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 138), "Bốn mươi phút tự viết", font=sans(58, "black"), fill=t.TEXT)
    d.text((t.MARGIN_X, 218), window.get("hint", ""), font=sans(26), fill=t.TEXT_MUTED,
           )
    # left: the prompt again, compact
    q = next(q for q in topic["questions"] if q["id"] == 11)
    rounded_card(im, (t.MARGIN_X, 300, 1110, 700), fill=t.PAPER, radius=20, shadow=True)
    d = ImageDraw.Draw(im)
    tracked_text(d, (t.MARGIN_X + 40, 326), "ĐỀ BÀI", sans(20, "semi"), t.ACCENT_SOFT, tracking=1.4)
    draw_paragraph(d, q["text"], (t.MARGIN_X + 40, 368), serif(32), t.INK_TEXT, 700, leading=1.45)
    d.text((t.MARGIN_X + 40, 620), "500–600 chữ · mở – thân – kết · giọng khích lệ",
           font=sans(22, "semi"), fill=t.INK_MUTED)
    # right: the countdown frame (numbers are drawn per second by FFmpeg)
    rounded_card(im, (1150, 300, t.W - t.MARGIN_X, 700), fill=t.INK_2, outline="#2C363E", radius=20)
    d = ImageDraw.Draw(im)
    tracked_text(d, (1182, 326), "ĐỒNG HỒ TỰ VIẾT", sans(20, "semi"), t.ACCENT, tracking=1.6)
    d.text((1210, 376), "Tự viết trước,", font=sans(42, "black"), fill=t.TEXT)
    d.text((1210, 426), "đối chiếu sau.", font=sans(42, "black"), fill=t.ACCENT)
    # the countdown itself is drawn per second at encode time (bottom of card)
    d.text((1182, 660), "Cảnh sau: bài mẫu để so sánh.", font=sans(21), fill=t.TEXT_MUTED)
    # checklist strip
    y = 760
    for i, item in enumerate(["5 phút: đọc đề + dàn ý", "30 phút: viết bài", "5 phút: rà soát lỗi"]):
        d.text((t.MARGIN_X + i * 590, y), f"{i + 1:02d}", font=sans(30, "black"), fill=t.ACCENT)
        d.text((t.MARGIN_X + i * 590 + 52, y + 6), item, font=sans(25), fill=t.TEXT)
    return im


def render_recap_all(im, d, scene, topic, page):
    chrome(im, d, kicker="Tổng kết toàn đề", section="06 / Nhìn lại", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 140), "Một đề, mười một câu, ba nguyên tắc", font=sans(56, "black"), fill=t.TEXT)
    rows = [
        ["Đọc hiểu", "Câu 1–6 · Nhận biết", "3,0"],
        ["Đọc hiểu", "Câu 7–9 · Thông hiểu", "2,0"],
        ["Đọc hiểu", "Câu 10 · Vận dụng", "1,0"],
        ["Viết", "Câu 11 · Nghị luận thuyết phục", "4,0"],
    ]
    table(im, d, (t.MARGIN_X, 232, 1130, 232 + 58 + 4 * 66), ["Phần", "Nội dung", "Điểm"],
          rows, col_widths=[190, 540, 120], size=25, row_h=66)
    d = ImageDraw.Draw(im)
    d.text((1210, 236), "BA NGUYÊN TẮC", font=sans(20, "semi"), fill=t.ACCENT)
    for i, item in enumerate(["Đọc kĩ đề trước khi viết",
                              "Mọi nhận định neo vào văn bản",
                              "Viết bằng sự chân thành"]):
        d.text((1210, 280 + i * 104), f"{i + 1:02d}", font=sans(26, "black"), fill=t.ACCENT)
        draw_paragraph(d, item, (1262, 278 + i * 104), sans(25), t.TEXT, 480, leading=1.3, max_lines=2)
    rounded_card(im, (t.MARGIN_X, 566, t.W - t.MARGIN_X, 840), fill=t.PAPER, radius=18)
    d = ImageDraw.Draw(im)
    tracked_text(d, (t.MARGIN_X + 34, 592), "GHI NHỚ", sans(19, "semi"), t.ACCENT_SOFT, tracking=1.4)
    draw_paragraph(
        d,
        "Kĩ năng ở lại với em lâu hơn bài giải. Đề có thể thay ngữ liệu, nhưng cách đọc đề, tìm dẫn chứng, "
        "triển khai luận điểm và giữ bình tĩnh dưới áp lực thời gian thì luôn dùng được.",
        (t.MARGIN_X + 34, 632), serif(31), t.INK_TEXT, t.W - 2 * t.MARGIN_X - 68, leading=1.4, max_lines=4,
    )
    return im


def render_outro(im, d, scene, topic, page):
    d = ImageDraw.Draw(im)
    d.rectangle((t.MARGIN_X, 300, t.MARGIN_X + 8, 560), fill=t.ACCENT)
    x = t.MARGIN_X + 62
    tracked_text(d, (x, 150), "LỜI NHẮN CUỐI", sans(23, "semi"), t.ACCENT, tracking=2.2)
    fnt = sans(78, "black")
    for i, line in enumerate(["Bình an không ở đâu xa,", "nó ở trong những điều nhỏ."]):
        d.text((x, 290 + i * 96), line, font=fnt, fill=t.TEXT if i == 0 else t.ACCENT)
    d.text((x, 504), "Chúc các em ôn tập hiệu quả và tự tin bước vào kì thi.", font=serif(36), fill=t.TEXT_MUTED)
    hairline(im, (x, 606, t.W - t.MARGIN_X, 606), "#39434B", width=1)
    d = ImageDraw.Draw(im)
    d.text((x, 634), "Ngữ văn 10 · Cuối học kì I · 2026–2027", font=sans(26, "semi"), fill=t.TEXT_DIM)
    return im


def render_plain(im, d, scene, topic, page):
    chrome(im, d, kicker=f"Phần {scene.number:02d}", section="Ôn tập", page=page)
    d = ImageDraw.Draw(im)
    d.text((t.MARGIN_X, 160), scene.title, font=sans(64, "black"), fill=t.TEXT)
    draw_paragraph(d, scene.narration[:600], (t.MARGIN_X, 280), sans(30), t.TEXT_MUTED, 1500, leading=1.5)
    return im


RENDERERS = {
    "cover": render_cover,
    "matrix": render_matrix,
    "poem": render_poem,
    "question": render_question,
    "recap": render_recap,
    "prompt": render_prompt,
    "outline": render_outline,
    "essay": render_essay,
    "checklist": render_checklist,
    "eval": render_eval,
    "foundations": render_foundations,
    "countdown": render_countdown,
    "recap_all": render_recap_all,
    "outro": render_outro,
}


def render_scene(scene: Scene, topic: dict, page: str) -> Image.Image:
    kind = scene_kind(scene)
    dark_kinds = {"cover", "matrix", "question", "recap", "outline", "checklist", "eval",
                  "foundations", "countdown", "recap_all", "outro"}
    bg = t.INK if kind in dark_kinds else t.PAPER
    im, d = canvas(bg)
    im = RENDERERS[kind](im, d, scene, topic, page)
    im = vignette(im, 26 if kind in dark_kinds else 14)
    im = apply_grain(im, 0.05)
    return im
