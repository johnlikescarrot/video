"""Reel 2 — the exam paper itself, read aloud in full, with the 90-minute clock."""
from __future__ import annotations

from .common import Reel, divider, explain, poem, question, quote, S

REEL = Reel("exam", "Đề kiểm tra · 90 phút", 2, [
    divider(
        "02", "Đề kiểm tra",
        "Một đề tự luận 100% trong 90 phút: sáu điểm đọc hiểu, bốn điểm viết. "
        "Ta đọc trọn đề một lần, rồi mới lần lượt mổ xẻ từng câu.",
        ["Phần I · Đọc hiểu (6,0 điểm)", "Phần II · Viết (4,0 điểm)",
         "Ma trận 40 – 30 – 30", "Cách chia 90 phút"],
        kicker="Chặng hai · Nhìn toàn cảnh", progress=0.033,
        header_right="ĐỀ KIỂM TRA",
        narration=(
            "Chào các em. Đây là video ôn tập đề kiểm tra cuối học kì một môn Ngữ văn lớp mười, "
            "năm học hai nghìn không trăm hai mươi sáu, hai nghìn không trăm hai mươi bảy. "
            "Trước khi giải từng câu, chúng ta sẽ đọc trọn đề một lượt, đúng như khi em nhận đề trong phòng thi: "
            "đọc chậm, đánh dấu yêu cầu, và nhìn thấy toàn bộ bản đồ điểm trước khi đặt bút."
        ),
        tail=1.4,
    ),
    explain(
        "Cấu trúc đề trong một khung hình",
        body=[
            "Đề gồm hai phần. **Phần I. Đọc hiểu (6,0 điểm)** cho một văn bản thơ trữ tình hiện đại "
            "và mười câu hỏi: sáu câu nhận biết (3,0 điểm), ba câu thông hiểu (2,0 điểm), một câu vận dụng (1,0 điểm).",
            "**Phần II. Viết (4,0 điểm)** yêu cầu viết bài văn nghị luận thuyết phục người khác từ bỏ một thói quen "
            "hay một quan niệm. Câu viết là câu hỏi tích hợp cả ba mức độ: biết, hiểu, vận dụng.",
        ],
        numbered=[
            "**Biết 40%** — gọi đúng tên, chỉ đúng chỗ: thể thơ, nhân vật trữ tình, hình ảnh, biện pháp tu từ.",
            "**Hiểu 30%** — lí giải bằng dẫn chứng: giá trị thẩm mĩ, tác dụng biểu đạt, cảm hứng chủ đạo.",
            "**Vận dụng 30%** — rút bài học, liên hệ, và viết một bài thuyết phục có giọng điệu.",
        ],
        aside={"label": "Nhìn nhanh", "bullets": [
            "10,0 điểm · 11 câu hỏi",
            "Đọc hiểu: 10 câu / 6,0 điểm",
            "Viết: 1 câu / 4,0 điểm",
            "Thời gian: 90 phút",
            "Hình thức: tự luận 100%"]},
        kicker="Toàn cảnh đề", progress=0.04,
        header_right="CẤU TRÚC ĐỀ",
        narration=(
            "Nhìn toàn cảnh, đề có mười một câu hỏi và mười điểm. Phần đọc hiểu chiếm sáu điểm, "
            "gồm mười câu: sáu câu nhận biết, ba câu thông hiểu và một câu vận dụng. Phần viết chiếm bốn điểm, "
            "chỉ một câu nhưng là câu nặng nhất. Toàn bộ đề được thiết kế theo tỉ lệ bốn mươi phần trăm biết, "
            "ba mươi phần trăm hiểu và ba mươi phần trăm vận dụng. Hiểu tỉ lệ này, em sẽ biết câu nào cần "
            "trả lời nhanh, câu nào cần đầu tư thời gian."
        ),
    ),
    explain(
        "Phần I · Đọc hiểu — sáu câu nhận biết",
        body=["Sáu câu đầu kiểm tra việc em có **đọc đúng văn bản** hay không. Đáp án nằm trong bài thơ, "
              "không cần suy diễn nhiều. Mỗi câu 0,5 điểm; viết gọn, đúng ý là đủ."],
        numbered=[
            "Nhận biết thể thơ và căn cứ hình thức.",
            "Xác định nhân vật trữ tình và đối tượng trữ tình.",
            "Chỉ ra hai hình ảnh gợi tả thiên nhiên sau cơn mưa.",
            "Tìm từ ngữ, hình ảnh thể hiện trực tiếp tình cảm của người con với mẹ.",
            "Chỉ ra một biện pháp tu từ và dấu hiệu nhận biết.",
            "Nhận xét cách gieo vần trong một khổ thơ em chọn.",
        ],
        kicker="Phần I · Nhóm 1", progress=0.042,
        header_right="NHẬN BIẾT",
        narration=(
            "Sáu câu nhận biết lần lượt hỏi: thể thơ và căn cứ, nhân vật trữ tình và đối tượng trữ tình, "
            "hai hình ảnh thiên nhiên sau cơn mưa, một từ ngữ thể hiện trực tiếp tình cảm của người con, "
            "một biện pháp tu từ kèm dấu hiệu nhận biết, và cách gieo vần trong một khổ thơ em chọn. "
            "Sáu câu này cộng lại ba điểm. Mục tiêu của em là lấy trọn ba điểm ấy trong khoảng mười hai đến "
            "mười lăm phút, bằng câu trả lời ngắn, đúng, có dẫn chứng."
        ),
    ),
    explain(
        "Phần I · Đọc hiểu — ba câu thông hiểu và một câu vận dụng",
        body=["Ba câu tiếp theo nâng mức: từ chỗ chỉ ra, em phải **lí giải tác dụng** và **nêu thông điệp** — "
              "mỗi câu 0,5 đến 1,0 điểm. Câu cuối cùng của phần đọc hiểu đòi hỏi em nói bằng giọng của chính mình."],
        numbered=[
            "Phân tích tác dụng của hình ảnh nhân hóa “Tiếng chim khâu nắng”.",
            "Từ chi tiết bàn tay mẹ và bậc thềm, hiểu tình cảm gia đình, quê nhà.",
            "Nêu cảm hứng chủ đạo và thông điệp, lí giải bằng ít nhất hai chi tiết.",
            "Từ lời nhắn “Xin gìn một hạt bình an trong lòng”, rút ra bài học và liên hệ.",
        ],
        callout={"label": "Điểm khác biệt giữa hiểu và biết",
                 "text": "Biết là gọi tên đúng. Hiểu là nói được **vì sao** tên gọi ấy có sức nặng — "
                         "bằng chính ngôn từ của bài thơ."},
        kicker="Phần I · Nhóm 2", progress=0.044,
        header_right="THÔNG HIỂU",
        narration=(
            "Ba câu thông hiểu đi sâu hơn: phân tích tác dụng của hình ảnh nhân hóa, đọc ra tình cảm gia đình "
            "từ bàn tay mẹ và bậc thềm, và nêu cảm hứng cùng thông điệp của bài thơ. Câu vận dụng cuối cùng "
            "của phần đọc hiểu mời em rút ra bài học và liên hệ với đời mình. Ranh giới giữa biết và hiểu rất đơn giản: "
            "biết là gọi đúng tên, hiểu là nói được vì sao cái tên ấy có sức nặng, bằng chính ngôn từ của bài thơ."
        ),
    ),
    question(
        "PHẦN II · VIẾT",
        "Viết bài văn nghị luận (khoảng 500–600 chữ) thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. "
        "Bài viết cần nêu biểu hiện và nguyên nhân của thói quen; phân tích những hệ quả; đề xuất cách thay đổi khả thi; "
        "dùng lí lẽ, dẫn chứng phù hợp; thể hiện sự cảm thông, tôn trọng và khích lệ người được thuyết phục.",
        "Tự luận tích hợp", "4,0 điểm", "45 phút",
        sub="Em có thể lựa chọn một trải nghiệm gần gũi để làm dẫn chứng.",
        tag="PHẦN II · VIẾT", progress=0.046, header_right="PHẦN VIẾT",
        text_size=36, response=False,
        narration=(
            "Phần hai là phần viết, bốn điểm, khoảng bốn mươi lăm phút. Đề yêu cầu viết một bài văn nghị luận "
            "khoảng năm trăm đến sáu trăm chữ, thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. "
            "Bài viết cần nêu biểu hiện và nguyên nhân của thói quen, phân tích hệ quả, đề xuất cách thay đổi khả thi, "
            "dùng lí lẽ và dẫn chứng phù hợp, và quan trọng nhất: thể hiện sự cảm thông, tôn trọng, khích lệ "
            "người được thuyết phục. Đây là câu hỏi tích hợp cả ba mức độ, nên bốn điểm của nó cũng chia theo ba tầng ấy."
        ),
    ),
    quote(
        "Mưa vừa khép cửa ngoài hiên,\nMầm non nghiêng giọt, trời lên sắc ngà.\n"
        "Mẹ hong một nhánh hương hoa,\nBàn tay thơm đất đi qua tháng ngày.",
        "BẬC THỀM SAU MƯA · khổ 1–2",
        note="Văn bản đọc hiểu của đề là một bài thơ trữ tình hiện đại, in trọn trong những trang sau. "
             "Đây là ngữ liệu biên soạn riêng cho đề luyện tập này.",
        kicker="Ngữ liệu", progress=0.048, header_right="NGỮ LIỆU",
        narration=(
            "Ngữ liệu đọc hiểu của đề là bài thơ Bậc thềm sau mưa, một văn bản thơ trữ tình hiện đại được "
            "biên soạn riêng cho đề luyện tập này. Các em sẽ nghe trọn bài thơ ngay sau đây, chậm rãi, "
            "trước khi bước vào câu hỏi đầu tiên. Hãy để tai làm quen với nhịp thơ trước khi mắt tìm dẫn chứng."
        ),
        size=46,
    ),
], summary="Toàn văn đề kiểm tra, cấu trúc điểm và ngữ liệu thơ.")
