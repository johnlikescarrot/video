"""Object-style exam corpus kept for `scripts/render_video.py` and its tests.

`content/exam.py` holds the canonical, verbatim 11-question paper used by the
main lesson film. The sibling renderer on `main` expects a different shape
(`QUESTIONS[i]["no"] / ["prompt"] / ["minutes"]`, a `POEM` dict, a `WRITING`
dict and `MARKING` bands), so that shape is preserved here rather than
duplicated inside the canonical module.
"""
from __future__ import annotations

from content.exam import STANZAS

TITLE = "ĐỀ KIỂM TRA CUỐI HỌC KÌ I"
SUBJECT = "MÔN NGỮ VĂN — LỚP 10"
YEAR = "Năm học 2026–2027"
DURATION = "Thời gian làm bài: 90 phút (Hình thức: Tự luận 100%)"

POEM = {
    "title": "MÙA XUÂN NHO NHỎ",
    "author": "Thanh Hải · 1980",
    "stanzas": STANZAS,
}

QUESTIONS = [
    {"no": 1, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Xác định thể thơ và bố cục của bài thơ _Mùa xuân nho nhỏ_. "
               "Nêu căn cứ để xác định thể thơ.",
     "note": "Trả lời hai ý: thể thơ (kèm căn cứ) và bố cục (các phần, giới hạn từng phần).",
     "focus": "Đếm số chữ mỗi dòng, xem cách gieo vần"},
    {"no": 2, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Xác định nhân vật trữ tình và đối tượng trữ tình trong bài thơ.",
     "note": "Phân biệt người đang bộc lộ cảm xúc với cái được hướng tới.",
     "focus": "Ai đang nói? Nói với ai, về điều gì?"},
    {"no": 3, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Chỉ ra ba hình ảnh thiên nhiên được tác giả sử dụng trong khổ thơ đầu "
               "và cho biết chúng được cảm nhận bằng những giác quan nào.",
     "note": "Nêu đúng hình ảnh nguyên văn; ghi rõ thị giác, thính giác hay xúc giác.",
     "focus": "Đọc kĩ khổ thơ đầu, gạch chân danh từ chỉ sự vật"},
    {"no": 4, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Chỉ ra một biện pháp tu từ trong hai câu thơ "
               "“Ta làm con chim hót / Ta làm một cành hoa” và nêu dấu hiệu nhận biết.",
     "note": "Gọi tên biện pháp tu từ bằng thuật ngữ; chỉ ra từ ngữ làm dấu hiệu.",
     "focus": "Quan sát cấu trúc lặp lại của hai dòng thơ"},
    {"no": 5, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Chỉ ra những biểu hiện trực tiếp của tình cảm, cảm xúc và giọng điệu "
               "của nhân vật trữ tình trong bài thơ.",
     "note": "Tìm từ ngữ chỉ cảm xúc, từ cảm thán, lời tự nhủ, lời nguyện; nhận xét giọng điệu.",
     "focus": "Chú ý các từ “Ơi”, “chi mà”, “xin”, “lặng lẽ”"},
    {"no": 6, "level": "NB", "points": 0.5, "minutes": 4,
     "prompt": "Chỉ ra phép đối và cách ngắt nhịp trong hai khổ thơ: "
               "“Mùa xuân người cầm súng… Tất cả như xôn xao” và "
               "“Dù là tuổi hai mươi / Dù là khi tóc bạc”.",
     "note": "Nêu cặp đối và nhịp 2/3 hoặc 3/2; giải thích hiệu quả.",
     "focus": "So sánh hai vế của mỗi cặp câu"},
    {"no": 7, "level": "TH", "points": 0.5, "minutes": 5,
     "prompt": "Phân tích giá trị thẩm mĩ và tác dụng biểu đạt của hình ảnh "
               "“mùa xuân nho nhỏ” trong bài thơ.",
     "note": "Tách hai tầng: vẻ đẹp của hình ảnh và điều hình ảnh biểu đạt.",
     "focus": "Đặt hình ảnh cạnh mùa xuân lớn của đất nước"},
    {"no": 8, "level": "TH", "points": 0.5, "minutes": 5,
     "prompt": "Lí giải tình cảm, cảm xúc của nhân vật trữ tình thể hiện qua ngôn từ "
               "và hình ảnh thơ.",
     "note": "Mỗi dẫn chứng phải kèm một câu trả lời cho câu hỏi “vì sao”.",
     "focus": "Ba trạng thái: say mê — tự hào — khát vọng"},
    {"no": 9, "level": "TH", "points": 1.0, "minutes": 6,
     "prompt": "Nêu cảm hứng chủ đạo, chủ đề, tư tưởng và thông điệp của bài thơ.",
     "note": "Bốn khái niệm, bốn câu, không gộp.",
     "focus": "Cảm hứng là vì sao viết; thông điệp là muốn người đọc làm gì"},
    {"no": 10, "level": "VD", "points": 1.0, "minutes": 7,
     "prompt": "Rút ra bài học về cách nghĩ, cách ứng xử có ý nghĩa với bản thân; "
               "liên hệ, so sánh với một tác phẩm thơ đã học trong Bài 2.",
     "note": "Bài học — trải nghiệm — liên hệ; phần liên hệ chiếm ít nhất nửa điểm.",
     "focus": "Chỉ ra điểm gần gũi, đừng kể lại tác phẩm"},
]

WRITING = {
    "no": 11, "points": 4.0, "minutes": 35,
    "level": "TH",
    "prompt": "Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay "
              "một quan niệm trong đời sống giới trẻ hiện nay.",
    "note": "Ba chặng: biểu hiện — lí do cần từ bỏ — cách từ bỏ; giọng điệu thấu hiểu.",
    "focus": "Mở bài bằng sự thừa nhận, kết bài bằng một đề nghị cụ thể",
}

EXAM_MINUTES = 90
READING_MINUTES = 8
SITTING_PLAN = (
    [("Đọc ngữ liệu", READING_MINUTES, "passage")]
    + [(f"Câu {q['no']}", q["minutes"], "question") for q in QUESTIONS]
    + [(f"Câu {WRITING['no']} — Viết", WRITING["minutes"], "question")]
)
SITTING_MINUTES = sum(m for _, m, _ in SITTING_PLAN)
CHECK_MINUTES = 5
assert SITTING_MINUTES == EXAM_MINUTES, SITTING_MINUTES

MARKING = [
    {"band": "0 – 0,25", "points": "0–0,25",
     "desc": "Chưa nhận diện được thể thơ hoặc nêu sai căn cứ; bố cục chưa rõ."},
    {"band": "0,25 – 0,5", "points": "0,25–0,5",
     "desc": "Đúng thể thơ, căn cứ hợp lí; bố cục có thể còn thiếu một phần."},
]
