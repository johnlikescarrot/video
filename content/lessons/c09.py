"""Chapter 09 — Phòng thi: the 90-minute timed sitting + closing.

The final chapter turns the film into a real exam: the poem and all eleven
questions are shown with a live clock, each block timed to the plan in
`exam.SITTING_PLAN`, and the film ends with the marking scheme, a closing
letter, and the credits.
"""
from video_engine.core import Scene

CHAPTER = "09"
TITLE = "Phòng thi"


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="09-chapter", kind="chapter", chapter=CHAPTER, section="PHÒNG THI",
        params={
            "no": "09", "kicker": "CHƯƠNG CHÍN", "chapter_title": TITLE,
            "title": "Phòng thi: 90 phút của em",
            "subtitle": "Không có lời giải trong chín mươi phút tới. Chỉ có em, tờ đề, và đồng hồ.",
            "items": ["Chuẩn bị giấy bút trước khi bắt đầu",
                      "Đọc ngữ liệu 8 phút, làm bài 90 phút",
                      "Dừng video nếu em cần nhiều thời gian hơn"],
        },
        narration=(
            "Chúng ta đã đi qua tám chặng. Bây giờ là chặng cuối cùng, và nó khác tất cả những chặng trước. "
            "Trong chín mươi phút tới, sẽ không có lời giải, không có giảng giải, không có nhận xét. Chỉ có "
            "em, tờ đề, và một đồng hồ đếm ngược ở góc phải màn hình. Đây là lúc em kiểm tra xem mình đã học "
            "được gì. Trước khi bắt đầu, hãy chuẩn bị giấy bút, đồng hồ riêng nếu có, và một khoảng không yên "
            "tĩnh. Nếu em cần nhiều thời gian hơn cho một câu, hãy dừng video, làm xong, rồi mới quay lại. "
            "Đây là bài luyện của em, không phải bài giảng của cô."
        ),
    ))

    S.append(Scene(
        id="09-exam-cover", kind="statement", chapter=CHAPTER, section="PHÒNG THI",
        params={
            "kicker": "ĐỀ CHÍNH THỨC", "size": 76,
            "text": "ĐỀ KIỂM TRA CUỐI HỌC KÌ I — MÔN NGỮ VĂN — LỚP 10 — NĂM HỌC 2026–2027",
            "sub": "Thời gian làm bài: 90 phút · Hình thức: Tự luận 100% · Đọc hiểu 6,0 điểm · Viết 4,0 điểm",
            "right": "BẮT ĐẦU",
        },
        narration=(
            "Đề kiểm tra cuối học kì một, môn Ngữ văn, lớp mười, năm học hai nghìn không trăm hai mươi sáu "
            "đến hai nghìn không trăm hai mươi bảy. Chín mươi phút. Tự luận một trăm phần trăm. Đọc hiểu "
            "sáu điểm. Viết bốn điểm. Tay em đã cầm bút chưa? Chúng ta bắt đầu."
        ),
        hold=12,
    ))

    # the sitting: poem first, then every question with its own clock
    S.append(Scene(
        id="09-poem", kind="passage", chapter=CHAPTER, section="PHÒNG THI · ĐỌC NGỮ LIỆU",
        params={
            "kicker": "PHẦN I · ĐỌC HIỂU", "right": "8 PHÚT ĐỌC",
            "title": exam.POEM["title"], "author": exam.POEM["author"],
            "stanzas": exam.POEM["stanzas"], "start_num": 1,
            "side_title": "CÂU HỎI CẦN NHỚ",
            "side_items": [
                "Câu 1–6 (0,5 điểm/câu): thể thơ, nhân vật, hình ảnh, tu từ, giọng điệu, đối – nhịp.",
                "Câu 7–9 (0,5 + 0,5 + 1,0): phân tích, lí giải, cảm hứng.",
                "Câu 10 (1,0): bài học và liên hệ.",
                "Câu 11 (4,0): bài nghị luận thuyết phục, 500–600 chữ.",
            ],
            "footnote": "Đọc trọn hai lượt trong 8 phút. Ghi chú bằng bút chì ở lề. Khi đồng hồ báo hết 8 phút, "
                        "bắt đầu làm bài.",
        },
        narration="",
        hold=8 * 60,
        min_duration=8 * 60,
    ))

    S.append(Scene(
        id="09-clock", kind="countdown", chapter=CHAPTER, section="PHÒNG THI",
        params={"title": "BẮT ĐẦU LÀM BÀI", "kicker": "90 PHÚT"},
        narration=(
            "Tám phút đọc đã hết. Bây giờ là chín mươi phút làm bài. Đồng hồ ở góc phải màn hình sẽ chạy "
            "ngược từ chín mươi phút. Các em hãy chia giấy thành hai phần: phần đọc hiểu và phần viết. "
            "Bắt đầu với câu một. Chúc các em làm bài tốt."
        ),
        hold=20,
    ))

    # per-question timed blocks
    reading_qs = {q["no"]: q for q in exam.QUESTIONS}
    # timing comes from the sitting plan in content/exam.py so the film clock and
    # the paper can never disagree
    minutes_plan = {n: m for (_, m, kind), n in zip(
        [p for p in exam.SITTING_PLAN if p[2] == "question"], range(1, 11))}
    for no in range(1, 11):
        q = reading_qs[no]
        mins = minutes_plan[no]
        S.append(Scene(
            id=f"09-q{no}", kind="question", chapter=CHAPTER, section="PHÒNG THI · LÀM BÀI",
            params={
                "no": no, "total": "10", "level": q["level"],
                "points_label": f"{str(q['points']).replace('.', ',')} ĐIỂM",
                "prompt": q["prompt"],
                "timer": f"Thời gian dành cho câu này: {mins} phút · "
                         f"{'Nhận biết' if q['level'] == 'NB' else ('Thông hiểu' if q['level'] == 'TH' else 'Vận dụng')}",
                "focus": "Đồng hồ đang chạy — hãy viết ngay vào giấy",
                "note": q["note"],
                "size": 44,
            },
            narration="",
            hold=mins * 60,
            min_duration=mins * 60,
        ))

    S.append(Scene(
        id="09-writing", kind="question", chapter=CHAPTER, section="PHÒNG THI · LÀM BÀI",
        params={
            "no": 11, "total": "11", "level": "VD", "points_label": "4,0 ĐIỂM",
            "prompt": exam.WRITING["prompt"],
            "timer": "Thời gian dành cho bài viết: 35 phút · 5 phút dàn ý · 25 phút viết · 5 phút soát",
            "focus": "Không được bỏ trống câu này",
            "note": exam.WRITING["note"],
            "size": 44,
        },
        narration="",
        hold=35 * 60,
        min_duration=35 * 60,
    ))

    S.append(Scene(
        id="09-handin", kind="statement", chapter=CHAPTER, section="PHÒNG THI",
        params={
            "kicker": "HẾT GIỜ LÀM BÀI", "size": 84,
            "text": "Nộp bài. Và bây giờ, hãy cùng nhìn lại xem một bài đạt điểm cao trông như thế nào.",
            "sub": "Phần còn lại của chương này là hướng dẫn chấm, đáp án gợi ý và lời nhắn cuối buổi. "
                   "Em có thể dừng video để tự chấm bài của mình trước.",
            "right": "HẾT 90 PHÚT",
        },
        narration=(
            "Hết giờ. Các em hãy đặt bút xuống. Dù bài viết đã xong hay chưa, hãy dành một phút để thở. Sau "
            "đó, chúng ta sẽ cùng nhìn lại: một bài đạt điểm cao trông như thế nào, và bài của em đang ở đâu. "
            "Nếu em muốn tự chấm trước, hãy dừng video ở đây và đọc lại bài mình một lượt."
        ),
        hold=16,
    ))

    # ------------------------------------------------------------- marking
    S.append(Scene(
        id="09-reading-key", kind="rubric", chapter=CHAPTER, section="SAU GIỜ LÀM BÀI",
        params={
            "kicker": "ĐÁP ÁN GỢI Ý · ĐỌC HIỂU", "right": "6,0 ĐIỂM",
            "title": "Những ý cần có trong mười câu đọc hiểu",
            "heads": ["Câu", "Ý cần đạt", "Điểm"],
            "rows": [
                {"band": "Câu 1", "desc": "Thể thơ năm chữ + căn cứ; bố cục ba phần gắn với mạch cảm xúc.", "points": "0,5"},
                {"band": "Câu 2", "desc": "Cái tôi → cái ta; đối tượng là mùa xuân và đời sống.", "points": "0,5"},
                {"band": "Câu 3", "desc": "Sông xanh, hoa tím biếc (thị giác); tiếng chim (thính giác).", "points": "0,5"},
                {"band": "Câu 4", "desc": "Điệp cấu trúc “Ta làm”; ẩn dụ chim, hoa; nêu dấu hiệu.", "points": "0,5"},
                {"band": "Câu 5", "desc": "Từ cảm thán, từ chỉ trạng thái, lời nguyện; giọng trong sáng, tha thiết.", "points": "0,5"},
                {"band": "Câu 6", "desc": "Đối súng – đồng, hối hả – xôn xao, trẻ – già; nhịp 2/3.", "points": "0,5"},
                {"band": "Câu 7", "desc": "Chuyển đổi cảm giác; cụ thể hoá vẻ đẹp; thái độ nâng niu.", "points": "0,5"},
                {"band": "Câu 8", "desc": "“Lộc” nhiều tầng nghĩa; hai tư thế chiến đấu – lao động.", "points": "0,5"},
                {"band": "Câu 9", "desc": "Cảm hứng + thông điệp; ít nhất hai chi tiết nguyên văn.", "points": "1,0"},
                {"band": "Câu 10", "desc": "Bài học cụ thể; lí giải; liên hệ tác phẩm Bài 2.", "points": "1,0"},
            ],
            "note": "Đây là đáp án gợi ý, không phải khuôn cứng. Điểm được cho theo mức độ đáp ứng yêu cầu, "
                    "không theo việc viết giống đáp án.",
        },
        narration=(
            "Đây là đáp án gợi ý cho mười câu đọc hiểu. Cô không đọc hết từng dòng, vì các em đã nghe ở "
            "những chặng trước. Chỉ cần chú ý ba điểm. Một: đáp án là gợi ý, không phải khuôn cứng; điểm "
            "được cho theo mức độ đáp ứng yêu cầu, không theo việc viết giống đáp án. Hai: câu chín và câu "
            "mười chiếm hai trong sáu điểm, nên nếu em thấy mình yếu, hãy đầu tư vào hai câu này. Ba: mỗi câu "
            "nửa điểm, nếu câu nào em bỏ trống, hãy quay lại làm, vì nửa điểm nhân sáu là ba điểm, đủ để đổi "
            "hạng."
        ),
    ))

    S.append(Scene(
        id="09-writing-key", kind="rubric", chapter=CHAPTER, section="SAU GIỜ LÀM BÀI",
        params={
            "kicker": "ĐÁP ÁN GỢI Ý · VIẾT", "right": "4,0 ĐIỂM",
            "title": "Bảng điểm bài nghị luận thuyết phục",
            "heads": ["Tiêu chí", "Yêu cầu cần đạt", "Điểm"],
            "rows": [
                {"band": "Xác định vấn đề", "desc": "Đúng thói quen cần từ bỏ; đúng đối tượng là một người bạn; đúng mục đích thuyết phục.", "points": "1,0"},
                {"band": "Hệ thống luận điểm", "desc": "Biểu hiện – nguyên nhân – hệ quả – giải pháp; mạch lạc, không trùng lặp.", "points": "1,0"},
                {"band": "Lí lẽ, bằng chứng", "desc": "Lí lẽ thuyết phục; bằng chứng gần gũi, tiêu biểu, xác thực.", "points": "1,0"},
                {"band": "Giọng điệu, sáng tạo", "desc": "Cảm thông, tôn trọng; dự đoán và hoá giải tâm lí e ngại; có yếu tố biểu cảm.", "points": "1,0"},
            ],
            "note": "Trừ tối đa 0,5 điểm cho lỗi diễn đạt, chính tả, dùng từ. Bài dưới 400 chữ không được "
                    "tính điểm đầy đủ dù ý tốt.",
        },
        narration=(
            "Và đây là bảng điểm cho bài viết. Bốn tiêu chí, mỗi tiêu chí một điểm. Xác định vấn đề: đúng "
            "thói quen, đúng đối tượng, đúng mục đích. Hệ thống luận điểm: biểu hiện, nguyên nhân, hệ quả, "
            "giải pháp, mạch lạc. Lí lẽ và bằng chứng: thuyết phục, gần gũi, tiêu biểu. Giọng điệu và sáng "
            "tạo: cảm thông, tôn trọng, có dự đoán tâm lí. Có một lưu ý quan trọng ở phần ghi chú: bài dưới "
            "bốn trăm chữ không được tính điểm đầy đủ dù ý tốt. Độ dài không phải hình thức, nó là một phần "
            "của yêu cầu. Và lỗi diễn đạt, chính tả có thể bị trừ tới nửa điểm, đủ để thay đổi kết quả."
        ),
    ))

    S.append(Scene(
        id="09-final-words", kind="closing", chapter=CHAPTER, section="KẾT",
        params={
            "kicker": "LỜI NHẮN CUỐI",
            "title": "Học văn là học cách lắng nghe",
            "text": "Ba tiếng đồng hồ vừa rồi không dạy em thuộc một bài thơ. Nó dạy em cách đọc một văn bản "
                    "lạ, cách gọi tên cái đẹp, cách nói điều mình tin bằng giọng của một người bạn. "
                    "Những kĩ năng ấy sẽ còn ở lại với em lâu hơn mọi kì thi.",
            "sign": "Chúc em bình tĩnh, tự tin và viết được bài văn của chính mình.",
            "right": "CẢM ƠN EM ĐÃ ĐỒNG HÀNH",
        },
        narration=(
            "Ba tiếng đồng hồ vừa rồi không dạy em thuộc một bài thơ. Nó dạy em cách đọc một văn bản lạ, cách "
            "gọi tên cái đẹp, và cách nói điều mình tin bằng giọng của một người bạn. Những kĩ năng ấy sẽ còn "
            "ở lại với em lâu hơn mọi kì thi. Khi em bước vào phòng thi thật, hãy nhớ ba điều. Đọc đề hai lần, "
            "gạch chân động từ. Viết câu chủ đề ở đầu mỗi đoạn. Và dành năm phút cuối để đọc lại bài. "
            "Cô chúc em bình tĩnh, tự tin, và viết được bài văn của chính mình. Cảm ơn em đã đi cùng cô suốt "
            "chặng đường này."
        ),
        hold=10,
    ))

    S.append(Scene(
        id="09-credits", kind="recap", chapter=CHAPTER, section="KẾT",
        params={
            "kicker": "THÔNG TIN BỘ VIDEO", "title": "Về bộ video này",
            "right": "GHI CHÚ NGUỒN",
            "items": [
                {"no": "01", "title": "Cơ sở", "detail": "Ma trận & bản đặc tả đề kiểm tra cuối HKI — Ngữ văn 10, 2026–2027 (DOCX trong kho)."},
                {"no": "02", "title": "Thơ", "detail": "Mùa xuân nho nhỏ — Thanh Hải (1980), ngữ liệu của đề."},
                {"no": "03", "title": "Đề", "detail": "11 câu, 10 điểm: 10 câu đọc hiểu (6,0) + 1 bài viết (4,0)."},
                {"no": "04", "title": "Dựng phim", "detail": "Python · Pillow · FFmpeg · GitHub Actions."},
                {"no": "05", "title": "Chữ", "detail": "Be Vietnam Pro & Lora (SIL Open Font License)."},
                {"no": "06", "title": "Lưu ý", "detail": "Đề và đáp án là bản biên soạn theo ma trận; không phải đề chính thức."},
            ],
        },
        narration=(
            "Một vài thông tin về bộ video, để em biết mình đang học từ đâu. Nó được xây dựng dựa trên ma trận "
            "và bản đặc tả đề kiểm tra cuối học kì một, môn Ngữ văn lớp mười, năm học hai nghìn không trăm "
            "hai mươi sáu đến hai nghìn không trăm hai mươi bảy. Bài thơ là Mùa xuân nho nhỏ của Thanh Hải, "
            "ngữ liệu của đề. Toàn bộ đề gồm mười một câu, mười điểm. Bộ video được dựng bằng Python, Pillow, "
            "FFmpeg và GitHub Actions, với hai bộ chữ Be Vietnam Pro và Lora. Và một lưu ý quan trọng: đề và "
            "đáp án trong video là bản biên soạn theo ma trận, không phải đề chính thức của bất kì trường "
            "nào. Hãy dùng nó như một bộ luyện tập, và luôn đối chiếu với hướng dẫn của thầy cô."
        ),
    ))
    return S
