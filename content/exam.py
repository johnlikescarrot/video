"""The exam paper, verbatim, plus lesson metadata for the video.

Source of record: “MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx”
(matrix + specification, 90-minute 100% essay paper, 6.0 reading / 4.0 writing).
The question wording is reproduced exactly as published in the repo
(`content/de-thi.md`, PR #1). The reading text is Thanh Hải's
“Mùa xuân nho nhỏ” (1980) — six five-syllable stanzas.
"""
from __future__ import annotations

TITLE = "ĐỀ KIỂM TRA CUỐI HỌC KÌ I"
SUBJECT = "MÔN NGỮ VĂN — LỚP 10"
YEAR = "NĂM HỌC 2026–2027"
DURATION_NOTE = "Thời gian làm bài: 90 phút · Hình thức: Tự luận 100%"

POEM_TITLE = "MÙA XUÂN NHO NHỎ"
POEM_AUTHOR = "Thanh Hải"

STANZAS: list[list[str]] = [
    ["Mọc giữa dòng sông xanh",
     "Một bông hoa tím biếc",
     "Ơi con chim chiền chiện",
     "Hót chi mà vang trời",
     "Từng giọt long lanh rơi",
     "Tôi đưa tay tôi hứng."],
    ["Mùa xuân người cầm súng",
     "Lộc giắt đầy trên lưng",
     "Mùa xuân người ra đồng",
     "Lộc trải dài nương mạ",
     "Tất cả như hối hả",
     "Tất cả như xôn xao…"],
    ["Đất nước bốn ngàn năm",
     "Vất vả và gian lao",
     "Đất nước như vì sao",
     "Cứ đi lên phía trước."],
    ["Ta làm con chim hót",
     "Ta làm một cành hoa",
     "Ta nhập vào hòa ca",
     "Một nốt trầm xao xuyến."],
    ["Một mùa xuân nho nhỏ",
     "Lặng lẽ dâng cho đời",
     "Dù là tuổi hai mươi",
     "Dù là khi tóc bạc."],
    ["Mùa xuân ta xin hát",
     "Câu Nam ai, Nam bình",
     "Nước non ngàn dặm mình",
     "Nước non ngàn dặm tình",
     "Nhịp phách tiền đất Huế…"],
]

# ------------------------------------------------------------- questions ----
# Wording verbatim from content/de-thi.md (Phần I, Câu 1–10; Phần II, Câu 11).
QUESTIONS: list[dict] = [
    {"id": 1, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Xác định thể thơ và bố cục của bài thơ “Mùa xuân nho nhỏ”."},
    {"id": 2, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Chỉ ra từ ngữ, hình ảnh tiêu biểu trong bài thơ và nêu tác dụng của chúng."},
    {"id": 3, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Phân tích cách gieo vần và ngắt nhịp trong bài thơ."},
    {"id": 4, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Xác định nhân vật trữ tình (chủ thể trữ tình) và đối tượng trữ tình trong bài thơ."},
    {"id": 5, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Chỉ ra những biểu hiện trực tiếp của tình cảm, cảm xúc và giọng điệu của nhân vật trữ tình."},
    {"id": 6, "points": 0.5, "level": "Biết", "skill": "Đọc hiểu",
     "text": "Kể tên các biện pháp tu từ được sử dụng trong bài thơ và cho ví dụ minh họa."},
    {"id": 7, "points": 0.5, "level": "Hiểu", "skill": "Đọc hiểu",
     "text": "Phân tích giá trị thẩm mĩ và tác dụng biểu đạt của hình ảnh “mùa xuân nho nhỏ” trong bài thơ."},
    {"id": 8, "points": 0.5, "level": "Hiểu", "skill": "Đọc hiểu",
     "text": "Lí giải tình cảm, cảm xúc của nhân vật trữ tình thể hiện qua ngôn từ và hình ảnh thơ."},
    {"id": 9, "points": 1.0, "level": "Hiểu", "skill": "Đọc hiểu",
     "text": "Nêu cảm hứng chủ đạo, chủ đề, tư tưởng và thông điệp mà tác giả muốn gửi gắm qua bài thơ."},
    {"id": 10, "points": 1.0, "level": "Vận dụng", "skill": "Đọc hiểu",
     "text": "Rút ra bài học về cách nghĩ, cách ứng xử có ý nghĩa đối với bản thân từ nội dung bài thơ. "
             "Liên hệ, so sánh với một tác phẩm thơ đã học trong Bài 2: Vẻ đẹp của thơ ca."},
    {"id": 11, "points": 4.0, "level": "Tích hợp", "skill": "Viết",
     "text": "Viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm "
             "trong đời sống giới trẻ hiện nay (ví dụ: thói quen thức khuya chơi điện tử, quan niệm "
             "“học tủ”, thói quen sống ảo, quan niệm coi nhẹ việc đọc sách…)."},
]

WRITING_REQUIREMENTS = [
    "Xác định đúng vấn đề nghị luận, mục đích thuyết phục và đối tượng hướng tới.",
    "Đảm bảo cấu trúc 3 phần: Mở bài — Thân bài — Kết bài.",
    "Triển khai hệ thống luận điểm rõ ràng: biểu hiện; lí do cần từ bỏ; cách từ bỏ.",
    "Kết hợp lí lẽ sắc bén với bằng chứng thực tiễn gần gũi với đời sống tuổi trẻ.",
    "Giọng điệu thuyết phục phù hợp: cảm thông, tôn trọng, khích lệ; tránh hô hào, áp đặt.",
    "Vận dụng linh hoạt yếu tố biểu cảm, miêu tả, tự sự và biện pháp tu từ.",
]

MATRIX = [
    ("Đọc hiểu", "6 câu · 3,0 đ", "3 câu · 2,0 đ", "1 câu · 1,0 đ", "6,0 đ · 60%"),
    ("Viết", "1 câu · 1,0 đ", "1 câu · 1,0 đ", "1 câu · 2,0 đ", "4,0 đ · 40%"),
]


def level_of(qid: int) -> str:
    for q in QUESTIONS:
        if q["id"] == qid:
            return q["level"]
    return ""


LEVEL_BANDS = [
    ("BIẾT", "Nhận ra — gọi tên — chỉ ra", "6 câu · 3,0 điểm"),
    ("HIỂU", "Lí giải — phân tích — đánh giá", "3 câu · 2,0 điểm"),
    ("VẬN DỤNG", "Liên hệ — bày tỏ — kiến tạo", "1 câu · 1,0 điểm + bài Viết 4,0"),
]
