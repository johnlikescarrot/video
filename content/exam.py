"""Exam paper: "Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10 (2026–2027)".

Built strictly on the matrix/specification document shipped in the repo
(`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`):

  Đọc hiểu – thơ trữ tình hiện đại
    6 câu Nhận biết (0,5 điểm/câu = 3,0)
    3 câu Thông hiểu (0,5 + 0,5 + 1,0 = 2,0)
    1 câu Vận dụng (1,0)
  Viết – nghị luận thuyết phục từ bỏ một thói quen / quan niệm (4,0)

The document specifies the blueprint only; the poem, the questions and the
marking guidance below were written for this film, following that blueprint.
"""

TITLE = "ĐỀ KIỂM TRA CUỐI HỌC KÌ I"
SUBJECT = "MÔN NGỮ VĂN — LỚP 10"
YEAR = "Năm học 2026–2027"
DURATION = "Thời gian làm bài: 90 phút (Hình thức: Tự luận 100%)"

POEM = {
    "title": "MÙA XUÂN NHO NHỎ",
    "author": "Thanh Hải · 1980",
    "stanzas": [
        ["Mọc giữa dòng sông xanh",
         "Một bông hoa tím biếc",
         "Ơi con chim chiền chiện",
         "Hót chi mà vang trời",
         "Từng giọt long lanh rơi",
         "Tôi đưa tay tôi hứng"],
        ["Mùa xuân người cầm súng",
         "Lộc giắt đầy trên lưng",
         "Mùa xuân người ra đồng",
         "Lộc trải dài nương mạ",
         "Tất cả như hối hả",
         "Tất cả như xôn xao"],
        ["Đất nước bốn ngàn năm",
         "Vất vả và gian lao",
         "Đất nước như vì sao",
         "Cứ đi lên phía trước"],
        ["Ta làm con chim hót",
         "Ta làm một cành hoa",
         "Ta nhập vào hoà ca",
         "Một nốt trầm xao xuyến",
         "Một mùa xuân nho nhỏ",
         "Lặng lẽ dâng cho đời",
         "Dù là tuổi hai mươi",
         "Dù là khi tóc bạc"],
        ["Mùa xuân ta xin hát",
         "Câu Nam ai, Nam bình",
         "Nước non ngàn dặm mình",
         "Nước non ngàn dặm tình",
         "Nhịp phách tiền đất Huế"],
    ],
}

# ---------------------------------------------------------------- questions
# level: NB (Nhận biết) · TH (Thông hiểu) · VD (Vận dụng)
QUESTIONS = [
    {
        "no": 1, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Xác định thể thơ và bố cục của bài thơ _Mùa xuân nho nhỏ_. "
                  "Nêu căn cứ để xác định thể thơ.",
        "note": "Trả lời hai ý: thể thơ (kèm căn cứ) và bố cục (các phần, giới hạn từng phần).",
        "focus": "Đếm số chữ mỗi dòng, xem cách gieo vần",
    },
    {
        "no": 2, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Xác định nhân vật trữ tình và đối tượng trữ tình trong bài thơ.",
        "note": "Phân biệt người đang bộc lộ cảm xúc (nhân vật trữ tình) với cái được hướng tới.",
        "focus": "Ai đang nói? Nói với ai, về điều gì?",
    },
    {
        "no": 3, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Chỉ ra ba hình ảnh thiên nhiên được tác giả sử dụng trong khổ thơ đầu "
                  "và cho biết chúng được cảm nhận bằng những giác quan nào.",
        "note": "Nêu đúng hình ảnh nguyên văn; ghi rõ thị giác, thính giác hay xúc giác.",
        "focus": "Đọc kĩ khổ thơ đầu, gạch chân danh từ chỉ sự vật",
    },
    {
        "no": 4, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Chỉ ra một biện pháp tu từ được sử dụng trong hai câu thơ "
                  "_“Ta làm con chim hót / Ta làm một cành hoa”_ và nêu dấu hiệu nhận biết.",
        "note": "Gọi tên biện pháp tu từ bằng thuật ngữ; chỉ ra từ ngữ làm dấu hiệu.",
        "focus": "Quan sát cấu trúc lặp lại của hai dòng thơ",
    },
    {
        "no": 5, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Chỉ ra những biểu hiện trực tiếp của tình cảm, cảm xúc và giọng điệu "
                  "của nhân vật trữ tình trong bài thơ.",
        "note": "Tìm từ ngữ chỉ cảm xúc, từ cảm thán, lời tự nhủ, lời nguyện; nhận xét giọng điệu.",
        "focus": "Chú ý các từ “Ơi”, “chi mà”, “xin”, “lặng lẽ”",
    },
    {
        "no": 6, "level": "NB", "points": 0.5, "minutes": 4,
        "prompt": "Chỉ ra phép đối và cách ngắt nhịp trong hai khổ thơ: "
                  "_“Mùa xuân người cầm súng… Tất cả như xôn xao”_ và "
                  "_“Dù là tuổi hai mươi / Dù là khi tóc bạc”._",
        "note": "Nêu cặp đối (sự vật – sự vật) và nhịp thơ (2/3 hay 3/2), kèm tác dụng ngắn.",
        "focus": "Đọc thành tiếng để nghe nhịp",
    },
    {
        "no": 7, "level": "TH", "points": 0.5, "minutes": 5,
        "prompt": "Phân tích tác dụng của hình ảnh _“Từng giọt long lanh rơi / "
                  "Tôi đưa tay tôi hứng”_ trong việc thể hiện cảm xúc của nhân vật trữ tình.",
        "note": "Chỉ ra biện pháp chuyển đổi cảm giác, rồi phân tích hiệu quả biểu đạt và thái độ của chủ thể.",
        "focus": "Một hình ảnh – hai câu thơ – ba tầng nghĩa",
    },
    {
        "no": 8, "level": "TH", "points": 0.5, "minutes": 5,
        "prompt": "Hình ảnh “lộc” và hai kiểu người _“người cầm súng”, “người ra đồng”_ "
                  "gợi cho em hiểu gì về mùa xuân của đất nước?",
        "note": "Lí giải ý nghĩa ẩn dụ của “lộc”, mối quan hệ giữa người bảo vệ và người xây dựng.",
        "focus": "Ẩn dụ “lộc” nối chiến đấu với lao động",
    },
    {
        "no": 9, "level": "TH", "points": 1.0, "minutes": 6,
        "prompt": "Nêu cảm hứng chủ đạo và thông điệp của bài thơ. "
                  "Lí giải bằng ít nhất hai chi tiết cụ thể trong văn bản.",
        "note": "Trả lời theo ba bước: gọi tên cảm hứng – phát biểu thông điệp – chứng minh bằng chi tiết.",
        "focus": "Cảm hứng gắn với mùa xuân và lẽ sống dâng hiến",
    },
    {
        "no": 10, "level": "VD", "points": 1.0, "minutes": 7,
        "prompt": "Từ lời nguyện _“Một mùa xuân nho nhỏ / Lặng lẽ dâng cho đời”_, "
                  "hãy rút ra một bài học có ý nghĩa với em và liên hệ với một tác phẩm thơ "
                  "đã học trong Bài 2 — Vẻ đẹp của thơ ca.",
        "note": "Trình bày 5–7 câu: bài học – lí giải – liên hệ tác phẩm – liên hệ bản thân.",
        "focus": "Bài học phải cụ thể, tránh hô hào chung chung",
    },
]

WRITING = {
    "no": 11, "level": "VD", "points": 4.0, "minutes": 35,
    "prompt": "Viết bài văn nghị luận (khoảng 500–600 chữ) thuyết phục một người bạn "
              "từ bỏ thói quen trì hoãn việc học.",
    "note": "Bài viết cần: nêu biểu hiện – phân tích nguyên nhân – chỉ ra hệ quả – "
            "đề xuất cách thay đổi; kết hợp lí lẽ và dẫn chứng; thể hiện sự cảm thông, tôn trọng.",
    "focus": "Thuyết phục bằng sự thấu hiểu, không áp đặt",
}

EXAM_MINUTES = 90
READING_MINUTES = 8  # first 8 minutes reserved for reading the poem

# Exam-sitting plan: (segment label, minutes, scene kind).
# The order follows the paper; the minutes are derived from each question so the
# film clock, the question metadata and the plan can never disagree:
#   8 min reading + 44 min of reading questions + 35 min writing + 3 min check = 90
SITTING_PLAN = [
    ("Đọc ngữ liệu", READING_MINUTES, "passage"),
    *[(f"Câu {q['no']}", q["minutes"], "question") for q in QUESTIONS],
    *[(f"Câu {WRITING['no']} — Viết", WRITING["minutes"], "question")],
]
# 8 (read) + 24 (Q1-6) + 16 (Q7-9) + 7 (Q10) + 35 (writing, incl. 5-min review) = 90
SITTING_MINUTES = sum(m for _, m, _ in SITTING_PLAN)
assert SITTING_MINUTES == EXAM_MINUTES, (
    f"sitting plan is {SITTING_MINUTES} minutes, must be {EXAM_MINUTES}")
CHECK_MINUTES = 5   # the self-review lives inside the writing block

MARKING = [
    {"band": "0 – 0,25", "desc": "Chưa nhận diện được thể thơ hoặc nêu sai căn cứ; bố cục chưa rõ.",
     "points": "0–0,25"},
    {"band": "0,25 – 0,5", "desc": "Đúng thể thơ, căn cứ hợp lí; bố cục có thể còn thiếu một phần.",
     "points": "0,25–0,5"},
]
