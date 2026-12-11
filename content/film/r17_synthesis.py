"""Tổng hợp — bản đồ câu hỏi, bảng thuật ngữ, chiến lược phòng thi, bẫy."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("synthesis", "Tổng hợp · Kĩ năng", 17, [
    divider(
        "17", "Tổng hợp kĩ năng",
        "Đến đây em đã đi hết 11 câu. Chặng này gom lại thành một bản đồ: câu nào cần gì, dùng thuật ngữ nào, "
        "và những cái bẫy nào đang chờ trong phòng thi.",
        ["Bản đồ 11 câu", "Bảng thuật ngữ", "Chiến lược phòng thi", "Bảy cái bẫy"],
        kicker="Chặng bảy · Tổng hợp", progress=0.44, header_right="TỔNG HỢP",
        narration=(
            "Đến đây em đã đi hết mười một câu. Chặng tổng hợp này gom lại thành một bản đồ: câu nào cần gì, "
            "dùng thuật ngữ nào, và những cái bẫy nào đang chờ trong phòng thi. "
            "Đây là chặng em nên xem lại lần cuối trước khi thi — không phải để học thêm, mà để nhớ đường đi."
        ),
    ),
    table(
        "Bản đồ 11 câu — nhìn một lần, nhớ cả đề",
        ["Câu", "Yêu cầu", "Mức", "Điểm", "Việc phải làm"],
        [["1", "Thể thơ + căn cứ", "Biết", "0,5", "Gọi tên + một dấu hiệu hình thức"],
         ["2", "Nhân vật & đối tượng trữ tình", "Biết", "0,5", "Hai cái tên, một câu"],
         ["3", "Hai hình ảnh thiên nhiên", "Biết", "0,5", "Trích nguyên văn hai cụm"],
         ["4", "Từ ngữ trực tiếp", "Biết", "0,5", "Một từ nói thẳng cảm xúc"],
         ["5", "Biện pháp tu từ + dấu hiệu", "Biết", "0,5", "Tên + từ ngữ làm dấu hiệu"],
         ["6", "Gieo vần một khổ", "Biết", "0,5", "Cặp vần + vị trí + nhận xét"],
         ["7", "Tác dụng nhân hóa", "Hiểu", "0,5", "Hai tầng: không gian, cảm xúc"],
         ["8", "Bàn tay mẹ & bậc thềm", "Hiểu", "0,5", "Chỉ chi tiết → giải nghĩa → nối"],
         ["9", "Cảm hứng + thông điệp", "Hiểu", "1,0", "Hai ý + hai dẫn chứng"],
         ["10", "Bài học + liên hệ", "Vận dụng", "1,0", "5–7 câu, có chi tiết thật"],
         ["11", "Bài văn thuyết phục", "Tích hợp", "4,0", "5 phần, giọng tôn trọng"]],
        colw=[0.07, 0.28, 0.12, 0.1, 0.43],
        row_h=62,
        foot="Cộng điểm: 6,0 đọc hiểu + 4,0 viết = 10,0. Đếm câu trước khi làm bài là cách tránh bỏ sót.",
        kicker="Bản đồ", progress=0.442, header_right="11 CÂU",
        narration=(
            "Bản đồ mười một câu. Câu một, thể thơ và căn cứ, mức biết, nửa điểm: gọi tên và nêu một dấu hiệu hình thức. "
            "Câu hai, nhân vật và đối tượng trữ tình, nửa điểm: hai cái tên, một câu. Câu ba, hai hình ảnh thiên nhiên: trích nguyên văn hai cụm. "
            "Câu bốn, từ ngữ trực tiếp: một từ nói thẳng cảm xúc. Câu năm, biện pháp tu từ và dấu hiệu: tên cộng từ ngữ làm dấu hiệu. "
            "Câu sáu, gieo vần một khổ: cặp vần, vị trí, nhận xét. Câu bảy, tác dụng nhân hóa, mức hiểu: hai tầng, không gian và cảm xúc. "
            "Câu tám, bàn tay mẹ và bậc thềm: chỉ chi tiết, giải nghĩa, nối tình cảm. Câu chín, cảm hứng và thông điệp, một điểm: hai ý, hai dẫn chứng. "
            "Câu mười, bài học và liên hệ, một điểm: năm đến bảy câu, có chi tiết thật. Câu mười một, bài văn thuyết phục, bốn điểm: năm phần, giọng tôn trọng. "
            "Cộng lại: sáu điểm đọc hiểu, bốn điểm viết, mười điểm."
        ),
    ),
    table(
        "Bảng thuật ngữ — dùng đúng tên, được đúng điểm",
        ["Thuật ngữ", "Nghĩa ngắn", "Dùng ở câu"],
        [["Nhân vật trữ tình", "Cái tôi đang nói trong bài thơ", "2"],
         ["Đối tượng trữ tình", "Điều cái tôi ấy hướng tới", "2"],
         ["Lục bát biến thể", "Lục bát có dòng ngắt khác chuẩn", "1, 6"],
         ["Vần chân / vần bằng", "Vần ở cuối dòng / vần thanh huyền, không", "6"],
         ["Nhân hóa", "Trao hành động người cho vật", "5, 7"],
         ["Giá trị thẩm mĩ", "Vẻ đẹp mà hình ảnh mang lại", "7, 9"],
         ["Tác dụng biểu đạt", "Vai trò của hình ảnh trong việc chuyển tải nội dung, cảm xúc", "7, 9"],
         ["Cảm hứng chủ đạo", "Tình cảm nền của cả bài", "9"],
         ["Thông điệp", "Điều tác giả muốn gửi gắm", "9"],
         ["Thuyết phục", "Làm người khác muốn thay đổi, không phải bắt họ im", "11"]],
        colw=[0.26, 0.56, 0.18],
        row_h=62,
        foot="Nếu quên một thuật ngữ, hãy diễn giải thay vì đoán bừa — người chấm trừ ít hơn khi em trung thực và rõ ràng.",
        kicker="Thuật ngữ", progress=0.446, header_right="BẢNG TỪ",
        narration=(
            "Bảng thuật ngữ, dùng đúng tên thì được đúng điểm. Nhân vật trữ tình là cái tôi đang nói trong bài thơ, dùng ở câu hai. "
            "Đối tượng trữ tình là điều cái tôi ấy hướng tới, câu hai. Lục bát biến thể là lục bát có dòng ngắt khác chuẩn, câu một và câu sáu. "
            "Vần chân là vần ở cuối dòng, vần bằng là vần thanh huyền hoặc thanh không, câu sáu. Nhân hóa là trao hành động người cho vật, câu năm và câu bảy. "
            "Giá trị thẩm mĩ là vẻ đẹp mà hình ảnh mang lại. Tác dụng biểu đạt là vai trò của hình ảnh trong việc chuyển tải nội dung, cảm xúc. "
            "Cảm hứng chủ đạo là tình cảm nền của cả bài. Thông điệp là điều tác giả muốn gửi gắm. "
            "Và thuyết phục là làm người khác muốn thay đổi, không phải bắt họ im. "
            "Nếu quên một thuật ngữ, hãy diễn giải thay vì đoán bừa."
        ),
    ),
    steps(
        "Chiến lược phòng thi — 5 mốc, 90 phút",
        [{"t": "0–3 phút · Đếm", "d": "Đếm số câu, đánh dấu câu dễ và câu khó bằng bút chì; xác định câu nào 0,5, câu nào 1,0, câu nào 4,0.", "tag": "3'"},
         {"t": "3–12 phút · Đọc ngữ liệu", "d": "Đọc bài thơ hai lượt, gạch hình ảnh, khoanh từ ngữ lạ; chưa viết gì.", "tag": "9'"},
         {"t": "12–30 phút · Sáu câu biết", "d": "Làm liền một mạch sáu câu 0,5 điểm; mỗi câu 3 phút; không lan man.", "tag": "18'"},
         {"t": "30–45 phút · Ba câu hiểu + vận dụng", "d": "Câu 7, 8 mỗi câu 5 phút; câu 9 và 10 mỗi câu 8 phút.", "tag": "15'"},
         {"t": "45–88 phút · Viết", "d": "5 phút dàn ý, 33 phút viết, 5 phút đọc lại. Không vượt mốc 88.", "tag": "43'"},
         {"t": "88–90 phút · Rà soát", "d": "Chính tả, tên thuật ngữ, số câu, dấu ngoặc kép cho dẫn chứng.", "tag": "2'"}],
        note="Nếu bí một câu, hãy đánh dấu và đi tiếp. Một câu 0,5 không đáng để mất 10 phút của bài viết 4,0.",
        note_label="Quy tắc vàng", progress=0.45, header_right="90 PHÚT",
        narration=(
            "Chiến lược phòng thi, năm mốc trong chín mươi phút. Không, ba phút đầu đếm số câu, đánh dấu câu dễ và khó, "
            "xác định câu nào nửa điểm, câu nào một điểm, câu nào bốn điểm. Từ phút ba đến mười hai, đọc ngữ liệu hai lượt, "
            "gạch hình ảnh, khoanh từ ngữ lạ, chưa viết gì. Từ phút mười hai đến ba mươi, làm liền một mạch sáu câu nửa điểm, "
            "mỗi câu ba phút, không lan man. Từ phút ba mươi đến bốn mươi lăm, ba câu hiểu và câu vận dụng: câu bảy, câu tám mỗi câu năm phút; "
            "câu chín, câu mười mỗi câu tám phút. Từ phút bốn mươi lăm đến tám mươi tám, viết bài: năm phút dàn ý, ba mươi ba phút viết, "
            "năm phút đọc lại. Hai phút cuối rà soát chính tả, tên thuật ngữ, số câu và dấu ngoặc kép. "
            "Quy tắc vàng: nếu bí một câu, hãy đánh dấu và đi tiếp; một câu nửa điểm không đáng để mất mười phút của bài viết bốn điểm."
        ),
    ),
    table(
        "Bảy cái bẫy trong đề này",
        ["Bẫy", "Ai dễ mắc", "Cách tránh"],
        [["Nhầm tác giả với nhân vật trữ tình", "Câu 2", "Hỏi: ai đang nói trong bài, không phải ai viết bài"],
         ["Chọn hình ảnh con người cho câu thiên nhiên", "Câu 3", "Chỉ mưa, mầm, mây, phù sa, trời"],
         ["Chọn hình ảnh gián tiếp cho câu trực tiếp", "Câu 4", "Tìm động từ, tính từ chỉ cảm xúc"],
         ["Gọi tên biện pháp mà không chỉ dấu hiệu", "Câu 5", "Đặt từ ngữ làm dấu hiệu trong ngoặc kép"],
         ["Chỉ chỉ ra vần, không nhận xét", "Câu 6", "Thêm một câu về âm hưởng, nhịp"],
         ["Nêu cảm hứng mà không có dẫn chứng", "Câu 9", "Một dẫn chứng cho cảm hứng, một cho thông điệp"],
         ["Viết cho “giới trẻ” thay vì một người bạn", "Câu 11", "Dùng mình và bạn, viết cho một người có tên"]],
        colw=[0.36, 0.2, 0.44],
        row_h=78,
        kicker="Cái bẫy", progress=0.454, header_right="BẢY BẪY",
        narration=(
            "Bảy cái bẫy trong đề này. Bẫy một, nhầm tác giả với nhân vật trữ tình, dễ mắc ở câu hai; cách tránh: hỏi ai đang nói trong bài, "
            "không phải ai viết bài. Bẫy hai, chọn hình ảnh con người cho câu thiên nhiên, câu ba; chỉ chọn mưa, mầm, mây, phù sa, trời. "
            "Bẫy ba, chọn hình ảnh gián tiếp cho câu trực tiếp, câu bốn; hãy tìm động từ, tính từ chỉ cảm xúc. "
            "Bẫy bốn, gọi tên biện pháp mà không chỉ dấu hiệu, câu năm; đặt từ ngữ làm dấu hiệu trong ngoặc kép. "
            "Bẫy năm, chỉ chỉ ra vần mà không nhận xét, câu sáu; thêm một câu về âm hưởng, nhịp. "
            "Bẫy sáu, nêu cảm hứng mà không có dẫn chứng, câu chín; một dẫn chứng cho cảm hứng, một cho thông điệp. "
            "Bẫy bảy, viết cho giới trẻ thay vì một người bạn, câu mười một; dùng mình và bạn, viết cho một người có tên."
        ),
    ),
    explain(
        "Nếu chỉ còn một ngày — ôn thế nào?",
        body=["Một ngày không đủ để học lại cả chương trình. Nhưng đủ để nhớ ba thứ, và ba thứ ấy thường chiếm phần lớn số điểm."],
        numbered=[
            "**Sáng: đọc lại bài thơ và bản đồ 11 câu.** Không học thêm gì mới; chỉ nhớ câu nào hỏi gì, cần gì.",
            "**Chiều: viết một bài thuyết phục trong 45 phút.** Dùng đúng khung 5 phần; tự chấm bằng 4 tiêu chí.",
            "**Tối: đọc bảng thuật ngữ và bảy cái bẫy.** Đọc to, chậm, hai lần. Đi ngủ sớm.",
        ],
        callout={"label": "Đừng làm gì trong ngày cuối",
                 "text": "Đừng học một tác phẩm mới, đừng đọc quá nhiều bài mẫu, đừng thức khuya. Ngày cuối là để **nhớ đường**, không phải để đi thêm đường mới."},
        aside={"label": "Ba thứ mang vào", "bullets": [
            "Khung 5 phần của bài viết.",
            "Bảng 11 câu.",
            "Bảy cái bẫy.",
            "→ Tất cả đã có trong video này."]},
        kicker="Ôn cấp tốc", progress=0.458, header_right="MỘT NGÀY",
        narration=(
            "Nếu chỉ còn một ngày, ôn thế nào? Một ngày không đủ để học lại cả chương trình, nhưng đủ để nhớ ba thứ, "
            "và ba thứ ấy thường chiếm phần lớn số điểm. Sáng: đọc lại bài thơ và bản đồ mười một câu — không học thêm gì mới, "
            "chỉ nhớ câu nào hỏi gì, cần gì. Chiều: viết một bài thuyết phục trong bốn mươi lăm phút, dùng đúng khung năm phần, "
            "tự chấm bằng bốn tiêu chí. Tối: đọc bảng thuật ngữ và bảy cái bẫy, đọc to, chậm, hai lần, rồi đi ngủ sớm. "
            "Đừng học một tác phẩm mới, đừng đọc quá nhiều bài mẫu, đừng thức khuya. Ngày cuối là để nhớ đường, không phải để đi thêm đường mới."
        ),
    ),
    quote(
        "Đề thi không hỏi em đã học bao nhiêu. Nó hỏi em có biết dùng những gì mình đã học hay không.",
        "TƯ DUY PHÒNG THI",
        note="Vì thế, hãy ôn bằng cách tự hỏi và tự viết, không phải bằng cách đọc lại cho quen mắt.",
        kicker="Chốt hạ", progress=0.462, header_right="CHỐT",
        narration=(
            "Đề thi không hỏi em đã học bao nhiêu. Nó hỏi em có biết dùng những gì mình đã học hay không. "
            "Vì thế, hãy ôn bằng cách tự hỏi và tự viết, không phải bằng cách đọc lại cho quen mắt."
        ),
        size=50,
    ),
], summary="Tổng hợp: bản đồ 11 câu, bảng thuật ngữ, 90-minute strategy, bảy bẫy, ôn 1 ngày.")
