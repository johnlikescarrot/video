"""Chapter 01 — Khởi hành: bản đồ của buổi ôn tập.

Scenes: cover, cold open, agenda, matrix statistics, scoring logic, the
90-minute plan, the exam paper itself, and how to use the film.
"""
from video_engine.core import Scene

CHAPTER = "01"
TITLE = "Khởi hành"


def scenes(exam, wpm):
    S = []

    S.append(Scene(
        id="01-cover", kind="cover", chapter=CHAPTER, section="MỞ ĐẦU",
        params={"film_meta": {"subtitle": "Ôn tập & hướng dẫn giải đề kiểm tra cuối học kì I"}},
        hold=14,
        narration=(
            "Chào các em. Chào mừng các em đến với buổi ôn tập đặc biệt trước kì thi cuối học kì một, "
            "môn Ngữ văn, lớp mười. Trong gần ba tiếng đồng hồ tới đây, chúng ta sẽ cùng đi qua toàn bộ "
            "chín chặng của buổi ôn tập: từ việc hiểu ý nghĩa của một bảng ma trận, đọc trọn một bài thơ, "
            "trả lời mười câu hỏi đọc hiểu, cho tới việc viết một bài nghị luận thuyết phục hoàn chỉnh. "
            "Và ở cuối buổi, các em sẽ có chín mươi phút tự mình làm bài trong phòng thi mô phỏng. "
            "Hãy chuẩn bị giấy bút. Chúng ta bắt đầu."
        ),
        min_duration=16,
    ))

    S.append(Scene(
        id="01-open", kind="statement", chapter=CHAPTER, section="MỞ ĐẦU",
        params={"kicker": "CÂU HỎI ĐẦU TIÊN", "size": 78,
                "text": "Nếu ngày mai em bước vào phòng thi, em sẽ mang theo điều gì "
                        "ngoài cuốn sách giáo khoa?",
                "sub": "Câu trả lời sẽ được viết dần trong suốt ba tiếng đồng hồ tới."},
        narration=(
            "Trước khi bắt đầu, cô muốn đặt ra một câu hỏi. Nếu ngày mai em bước vào phòng thi, "
            "em sẽ mang theo điều gì ngoài cuốn sách giáo khoa? Câu trả lời không phải là những bài học "
            "đã đọc nhiều lần, mà là một năng lực. Đó là năng lực đọc một văn bản lạ, hiểu nó đang nói gì, "
            "và biết cách trình bày suy nghĩ của mình một cách mạch lạc. Ma trận của đề thi cũng đang hỏi "
            "chính câu hỏi ấy. Và bài học của chúng ta hôm nay sẽ trả lời nó từng bước một."
        ),
    ))

    S.append(Scene(
        id="01-agenda", kind="agenda", chapter=CHAPTER, section="MỞ ĐẦU",
        params={
            "title": "Chín chặng của buổi ôn tập",
            "rows": [
                {"no": "01", "title": "Khởi hành", "detail": "Bản đồ đề thi, ma trận và đặc tả", "time": "0:00"},
                {"no": "02", "title": "Trang thơ", "detail": "Đọc trọn bài thơ, xác lập mạch cảm xúc", "time": "0:21"},
                {"no": "03", "title": "Sáu câu Nhận biết", "detail": "Đọc hiểu, 6 câu · 3,0 điểm", "time": "0:50"},
                {"no": "04", "title": "Thông hiểu", "detail": "Lí giải và cảm thụ, 3 câu · 2,0 điểm", "time": "1:12"},
                {"no": "05", "title": "Vận dụng", "detail": "Bài học và liên hệ, 1 câu · 1,0 điểm", "time": "1:34"},
                {"no": "06", "title": "Viết", "detail": "Nghị luận thuyết phục, 4,0 điểm", "time": "1:48"},
                {"no": "07", "title": "Bài mẫu", "detail": "Đọc và chấm một bài viết tham khảo", "time": "2:22"},
                {"no": "08", "title": "Bí kíp", "detail": "Mẹo làm bài và bẫy thường gặp", "time": "2:40"},
                {"no": "09", "title": "Phòng thi", "detail": "90 phút tự luyện với đồng hồ", "time": "2:58"},
            ],
        },
        narration=(
            "Đây là bản đồ của buổi ôn tập. Chín chặng, và mỗi chặng có một việc rõ ràng. "
            "Chặng một, khởi hành: em sẽ hiểu bản chất của đề thi, đọc được ma trận và bản đặc tả, "
            "biết câu nào đáng bao nhiêu điểm, cần bao nhiêu thời gian. Chặng hai, trang thơ: đọc trọn "
            "bài Mùa xuân nho nhỏ của Thanh Hải, lần đầu để cảm, lần sau để hiểu. Ba chặng tiếp theo đi dọc "
            "ba tầng năng lực: nhận biết, thông hiểu và vận dụng, lần lượt tương ứng với sáu câu, ba câu "
            "và một câu. Chặng sáu là phần Viết, bốn điểm, chiếm gần nửa số điểm của đề. Hai chặng sau đó "
            "dành cho những điều thực dụng: đọc bài mẫu để thấy một bài viết tốt trông như thế nào, và "
            "nhớ những mẹo làm bài đã được đúc kết. Chặng cuối cùng là phòng thi: chín mươi phút, "
            "có đồng hồ đếm ngược, không có lời giải bên cạnh. Các em có thể dừng video, tự làm, rồi quay lại."
        ),
    ))

    S.append(Scene(
        id="01-stats", kind="stat", chapter=CHAPTER, section="MỞ ĐẦU",
        params={
            "kicker": "CON SỐ CỦA ĐỀ THI",
            "title": "Một đề thi, bốn con số cần nhớ",
            "right": "MA TRẬN ĐỀ",
            "stats": [
                {"value": "90", "unit": "PHÚT", "label": "Thời gian làm bài, tự luận 100%, không có trắc nghiệm."},
                {"value": "10", "unit": "ĐIỂM", "label": "Phần Đọc hiểu 6,0 điểm; phần Viết 4,0 điểm."},
                {"value": "60%", "unit": "ĐỌC HIỂU", "label": "Mười câu hỏi về văn bản thơ trữ tình hiện đại."},
                {"value": "40%", "unit": "VIẾT", "label": "Một bài nghị luận thuyết phục từ bỏ thói quen, quan niệm."},
            ],
            "note": "Nhớ bốn con số này, em sẽ thấy bài thi bớt lạ: mỗi câu hỏi đều nằm sẵn trên bản đồ.",
        },
        narration=(
            "Bốn con số cần nhớ. Chín mươi phút, và đây là điều quan trọng nhất: đề thi này "
            "không có một câu trắc nghiệm nào. Mọi câu trả lời đều do em viết ra. Mười điểm, chia làm hai "
            "phần rất không đều nhau về số câu nhưng lại khá cân bằng về trọng số. Phần đọc hiểu, sáu "
            "điểm, chiếm sáu mươi phần trăm, gồm tất cả mười câu. Phần viết, bốn điểm, chiếm bốn mươi "
            "phần trăm, chỉ có một câu. Nghĩa là chỉ riêng câu cuối cùng đã gần bằng tổng điểm của "
            "sáu câu đầu cộng lại. Điều đó đòi hỏi một cách phân bổ thời gian rất tỉnh táo, và chúng ta "
            "sẽ làm việc đó ngay sau đây."
        ),
    ))

    S.append(Scene(
        id="01-matrix", kind="points", chapter=CHAPTER, section="MỞ ĐẨU",
        params={
            "kicker": "MA TRẬN ĐỀ",
            "title": "Ba tầng năng lực, một thang đo",
            "right": "BIẾT · HIỂU · VẬN DỤNG",
            "items": [
                {"head": "Nhận biết · 40%",
                 "body": "Mức độ biết. Nhận ra thể thơ, bố cục, từ ngữ, hình ảnh, biện pháp tu từ, "
                         "nhân vật trữ tình. Trả lời trực tiếp, ngắn."},
                {"head": "Thông hiểu · 30%",
                 "body": "Mức độ hiểu. Lí giải tác dụng của yếu tố nghệ thuật, giải thích cảm xúc, "
                         "gọi tên cảm hứng và thông điệp."},
                {"head": "Vận dụng · 30%",
                 "body": "Mức độ vận dụng. Rút ra bài học cho bản thân, liên hệ tác phẩm khác, "
                         "bày tỏ sự rung động; và viết bài nghị luận thuyết phục."},
            ],
        },
        narration=(
            "Ma trận của đề hình dung năng lực của một học sinh như một cái thang ba tầng, và ba tầng "
            "này có trọng số gần như bằng nhau: bốn mươi, ba mươi, ba mươi. Tầng thứ nhất, nhận biết: "
            "nhìn vào bài thơ và chỉ ra được những gì đang có ở đó — thể thơ là gì, nhân vật trữ tình là ai, "
            "hình ảnh nào xuất hiện, biện pháp nào được dùng. Đây là tầng dễ nhất nhưng không được xem "
            "nhẹ, vì nó là nền móng cho mọi tầng sau. Tầng thứ hai, thông hiểu: không chỉ thấy mà còn "
            "phải giải thích. Tại sao tác giả chọn hình ảnh ấy, biện pháp ấy có tác dụng gì, cảm xúc của "
            "nhân vật trữ tình đi qua câu chữ thế nào. Tầng thứ ba, vận dụng: em mang văn bản ra khỏi "
            "trang giấy, nối nó với đời sống của chính em, với những tác phẩm em đã học, và quan trọng "
            "nhất là với cách em viết."
        ),
    ))

    S.append(Scene(
        id="01-scoring", kind="timeline", chapter=CHAPTER, section="MỞ ĐẦU",
        params={
            "kicker": "PHÂN BỔ THỜI GIAN",
            "title": "Chín mươi phút nên đi như thế nào",
            "right": "KẾ HOẠCH LÀM BÀI",
            "rows": [
                {"time": "08:00", "label": "Đọc ngữ liệu", "detail": "Đọc trọn bài thơ hai lượt, ghi chú nhanh bằng bút chì.", "tone": (127, 200, 176)},
                {"time": "04:00", "label": "Sáu câu nhận biết", "detail": "24 phút · mỗi câu trung bình 4 phút · 3,0 điểm.", "tone": (127, 200, 176)},
                {"time": "16:00", "label": "Ba câu thông hiểu", "detail": "5 phút, 5 phút và 6 phút · 2,0 điểm.", "tone": (227, 168, 87)},
                {"time": "07:00", "label": "Câu vận dụng", "detail": "1,0 điểm · trình bày 5–7 câu có liên hệ.", "tone": (217, 140, 122)},
                {"time": "35:00", "label": "Bài viết", "detail": "4,0 điểm · khoảng 500–600 chữ · không được bỏ trống.", "tone": (168, 140, 190)},
                {"time": "05:00", "label": "Tự rà soát", "detail": "Đọc lại, sửa chính tả, bổ sung dẫn chứng còn thiếu.", "tone": (238, 205, 138)},
            ],
            "note": "Cộng lại: 8 + 24 + 16 + 7 + 35 = 90 phút. Luôn để dành 5 phút cuối, đó là 5 phút đáng giá nhất.",
        },
        narration=(
            "Đây là kế hoạch chín mươi phút mà cô khuyên các em tập theo ngay từ bây giờ. Tám phút đầu "
            "chỉ để đọc. Không viết, không làm bài, chỉ đọc trọn bài thơ hai lượt và ghi chú bằng bút chì "
            "những hình ảnh, những từ ngữ mình thấy đắt. Hai mươi tư phút tiếp theo cho sáu câu nhận biết, "
            "trung bình bốn phút một câu. Các em có thể nghĩ rằng sáu câu này dễ, không cần nhiều thời gian "
            "đến thế, nhưng chính sự vội vàng ở những câu dễ lại là nơi mất điểm nhiều nhất. "
            "Mười sáu phút cho ba câu thông hiểu, dài dần theo độ khó và điểm số. Bảy phút cho câu vận "
            "dụng, đủ để em viết năm đến bảy câu thật chặt. Và ba mươi lăm phút cho bài viết, phần lớn "
            "nhất của quỹ thời gian, nhưng cũng là phần xứng đáng nhất với nó. Năm phút còn lại, xin đừng "
            "bỏ qua: đọc lại toàn bài, sửa chính tả, bổ sung dẫn chứng còn thiếu. Năm phút đó thường "
            "quyết định một phần tư điểm số của bài viết."
        ),
    ))


    return S


def _exam_intro_scenes():
    """The paper itself, before any answers."""
    S = []
    S.append(Scene(
        id="01-paper", kind="points", section="ĐỀ THI", chapter=CHAPTER,
        params={
            "kicker": "ĐỀ CHÍNH THỨC",
            "title": "Cấu trúc tờ đề trong tay em",
            "right": "80 PHÚT · 11 CÂU",
            "items": [
                {"head": "PHẦN I · ĐỌC HIỂU",
                 "body": "Ngữ liệu: Mùa xuân nho nhỏ — Thanh Hải.\n"
                         "Câu 1 đến câu 10 · 6,0 điểm · trả lời trực tiếp."},
                {"head": "PHẦN II · VIẾT",
                 "body": "Câu 11 · 4,0 điểm · nghị luận xã hội, "
                         "khoảng 500–600 chữ, thuyết phục từ bỏ một thói quen hoặc quan niệm."},
            ],
            "footer": "Ghi rõ số câu trước mỗi ý. Điểm trình bày không có, nhưng sự rõ ràng có điểm.",
        },
        narration=(
            "Nhìn vào tờ đề, em sẽ thấy đúng hai phần. Phần một, đọc hiểu, với một bài thơ duy nhất là "
            "Mùa xuân nho nhỏ của Thanh Hải, và mười câu hỏi, tổng cộng sáu điểm. Phần hai, viết, chỉ một "
            "câu nhưng bốn điểm: một bài nghị luận xã hội khoảng năm trăm đến sáu trăm chữ. "
            "Có một chi tiết nhỏ mà nhiều bạn bỏ qua: đề yêu cầu thuyết phục người khác từ bỏ một thói "
            "quen hoặc một quan niệm. Từ thuyết phục là từ khóa. Nó khác với giải thích, khác với bàn "
            "luận. Nghĩa là bài viết của em không phải để chứng minh em giỏi, mà để người đọc thay đổi. "
            "Đó là một bài toán khác, và chúng ta sẽ học nó thật kĩ ở chặng thứ sáu."
        ),
    ))
    return S


def all_scenes(exam, wpm):
    return scenes(exam, wpm) + _exam_intro_scenes()
