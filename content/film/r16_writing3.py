"""Bài viết — phần 3: lỗi thường gặp, ba bài mẫu ngắn theo thói quen khác, tự chấm."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("writing3", "Viết · Lỗi & ba bài mẫu", 16, [
    divider(
        "16", "Lỗi thường gặp & ba bài mẫu",
        "Ba bài viết cùng đề, cùng khung — nhưng mỗi bài chọn một thói quen khác. Đọc cả ba để thấy: khung thì giữ, "
        "chất liệu thì đổi.",
        ["Bốn lỗi mất điểm", "Ba bài mẫu ngắn", "Tự chấm theo 4 tiêu chí", "Bài tập về nhà"],
        kicker="Chặng sáu · Viết 4,0 điểm", progress=0.42, header_right="LỖI & MẪU",
        narration=(
            "Chặng thứ ba của phần viết: lỗi thường gặp và ba bài mẫu ngắn. Ba bài viết cùng đề, cùng khung, "
            "nhưng mỗi bài chọn một thói quen khác. Đọc cả ba để thấy một điều: khung thì giữ, chất liệu thì đổi. "
            "Sau ba bài mẫu, ta tự chấm theo bốn tiêu chí, và kết thúc bằng một bài tập về nhà nhỏ nhưng thật."
        ),
    ),
    table(
        "Bốn lỗi mất điểm — và cách sửa từng lỗi",
        ["Lỗi", "Dấu hiệu trong bài", "Thiệt hại", "Cách sửa"],
        [["Lạc đối tượng", "Viết cho “các bạn trẻ”, “xã hội”", "Mất 0,5–1,0 điểm tiêu chí 1", "Đổi thành “bạn”, “mình”; viết cho một người có tên"],
         ["Thiếu một phần", "Có biểu hiện, nguyên nhân, hệ quả, nhưng không có giải pháp", "Mất 0,5 điểm tiêu chí 2", "Đếm đủ 5 phần trước khi viết"],
         ["Dẫn chứng giả", "“Theo nghiên cứu của các nhà khoa học…” không nguồn", "Mất 0,5 điểm tiêu chí 3", "Dùng một chuyện thật, nhỏ, của chính em"],
         ["Giọng dạy đời", "“Bạn phải…”, “Đừng lười nữa!”", "Mất 0,5 điểm tiêu chí 4", "“Bạn thử…”, “mình cùng…” — đề xuất, không ra lệnh"]],
        colw=[0.16, 0.32, 0.2, 0.32],
        foot="Bốn lỗi này tương ứng đúng bốn tiêu chí chấm. Tránh được bốn lỗi là giữ được bốn điểm.",
        kicker="Lỗi thường gặp", progress=0.422, header_right="BỐN LỖI",
        narration=(
            "Bốn lỗi mất điểm, và cách sửa từng lỗi. Lỗi một, lạc đối tượng: viết cho các bạn trẻ, cho xã hội — mất nửa đến một điểm "
            "ở tiêu chí một; cách sửa là đổi thành bạn, mình, viết cho một người có tên. "
            "Lỗi hai, thiếu một phần: có biểu hiện, nguyên nhân, hệ quả nhưng không có giải pháp — mất nửa điểm tiêu chí hai; "
            "cách sửa là đếm đủ năm phần trước khi viết. Lỗi ba, dẫn chứng giả: theo nghiên cứu của các nhà khoa học mà không nguồn — "
            "mất nửa điểm tiêu chí ba; hãy dùng một chuyện thật, nhỏ, của chính em. "
            "Lỗi bốn, giọng dạy đời: bạn phải, đừng lười nữa — mất nửa điểm tiêu chí bốn; hãy nói bạn thử, mình cùng. "
            "Bốn lỗi này tương ứng đúng bốn tiêu chí chấm."
        ),
    ),
    explain(
        "Bài mẫu 2 — **từ bỏ thói quen học vẹt**",
        body=["**Mở.** Có một kiểu học mà mình đã từng thấy ở rất nhiều bạn, và ở chính mình: học thuộc để qua bài kiểm tra, "
              "rồi ba hôm sau không còn nhớ gì. Mình viết bài này để mời bạn thử một cách học khác.",
              "**Biểu hiện.** Bạn học bằng cách đọc đi đọc lại cho thuộc lòng, gạch chân gần hết trang, và trước giờ kiểm tra thì học "
              "một mạch hai tiếng. Kết quả là điểm có thể ổn, nhưng khi thầy hỏi lại một câu khác, bạn không trả lời được.",
              "**Nguyên nhân.** Học vẹt không phải vì lười — nó là cách nhanh nhất để có cảm giác an toàn. Khi thời gian ít, "
              "học thuộc là việc dễ thấy mình đã làm gì đó.",
              "**Hệ quả.** Nhưng kiến thức học như vậy rất mỏng. Nó không nối được với bài khác, không dùng được khi đề đổi cách hỏi, "
              "và lâu dần, bạn mất niềm tin vào khả năng hiểu của mình.",
              "**Giải pháp.** Bạn thử một việc nhỏ: sau mỗi đoạn, gấp sách lại và tự hỏi “mình vừa học cái gì, bằng lời của mình”. "
              "Đó là một phút, nhưng nó biến việc đọc thành việc hiểu.",
              "**Kết.** Mình không nói cách cũ là sai hoàn toàn. Mình chỉ muốn bạn thử thêm một phút ấy, và xem cảm giác "
              "khi hiểu một bài khác với khi thuộc một bài như thế nào."],
        kicker="Bài mẫu 2", progress=0.424, header_right="MẪU · HỌC VẸT",
        narration=(
            "Bài mẫu hai — từ bỏ thói quen học vẹt. Mở. Có một kiểu học mà mình đã từng thấy ở rất nhiều bạn, và ở chính mình: "
            "học thuộc để qua bài kiểm tra, rồi ba hôm sau không còn nhớ gì. Mình viết bài này để mời bạn thử một cách học khác. "
            "Biểu hiện. Bạn học bằng cách đọc đi đọc lại cho thuộc lòng, gạch chân gần hết trang, và trước giờ kiểm tra thì học "
            "một mạch hai tiếng. Kết quả là điểm có thể ổn, nhưng khi thầy hỏi lại một câu khác, bạn không trả lời được. "
            "Nguyên nhân. Học vẹt không phải vì lười; nó là cách nhanh nhất để có cảm giác an toàn. Khi thời gian ít, "
            "học thuộc là việc dễ thấy mình đã làm gì đó. Hệ quả. Nhưng kiến thức học như vậy rất mỏng. "
            "Nó không nối được với bài khác, không dùng được khi đề đổi cách hỏi, và lâu dần, bạn mất niềm tin vào khả năng hiểu của mình. "
            "Giải pháp. Bạn thử một việc nhỏ: sau mỗi đoạn, gấp sách lại và tự hỏi mình vừa học cái gì, bằng lời của mình. "
            "Đó là một phút, nhưng nó biến việc đọc thành việc hiểu. Kết. Mình không nói cách cũ là sai hoàn toàn; "
            "mình chỉ muốn bạn thử thêm một phút ấy."
        ),
        size=25,
    ),
    explain(
        "Bài mẫu 3 — **từ bỏ thói quen học trong lo lắng**",
        body=["**Mở.** Có một kiểu học nghe rất “chăm”: học từ sáng đến tối, không dám nghỉ một phút. Nhưng bên trong kiểu học ấy "
              "thường là lo lắng, chứ không phải ham hiểu. Mình muốn nói với bạn về kiểu học ấy.",
              "**Biểu hiện.** Bạn học liên tục nhưng không thấy tiến bộ, mở sách ra là thấy nặng, học xong lại sợ mình chưa đủ; "
              "bạn cũng thường so mình với người khác và thấy mình tụt lại.",
              "**Nguyên nhân.** Học trong lo lắng thường đến từ việc đặt mục tiêu là “không được thua bạn” thay vì “hiểu được bài”. "
              "Khi thước đo là người khác, học bao nhiêu cũng thấy thiếu.",
              "**Hệ quả.** Cách học ấy làm bạn mệt mà không nhớ lâu; nó biến việc học thành một cuộc đua, và cuộc đua thì không có điểm dừng.",
              "**Giải pháp.** Bạn thử đổi thước đo: mỗi ngày một việc nhỏ đo được — một công thức hiểu đúng, một đoạn văn tự viết lại. "
              "Và cho mình một khoảng nghỉ thật, không màn hình, mười lăm phút.",
              "**Kết.** Mình muốn bạn học vì bạn thấy mình lớn lên, không vì bạn sợ mình tụt lại. Thử một ngày như vậy — "
              "và để ý xem buổi tối ấy bạn có thấy nhẹ hơn không."],
        kicker="Bài mẫu 3", progress=0.426, header_right="MẪU · LO LẮNG",
        narration=(
            "Bài mẫu ba — từ bỏ thói quen học trong lo lắng. Mở. Có một kiểu học nghe rất chăm: học từ sáng đến tối, "
            "không dám nghỉ một phút. Nhưng bên trong kiểu học ấy thường là lo lắng, chứ không phải ham hiểu. "
            "Mình muốn nói với bạn về kiểu học ấy. Biểu hiện. Bạn học liên tục nhưng không thấy tiến bộ, mở sách ra là thấy nặng, "
            "học xong lại sợ mình chưa đủ; bạn cũng thường so mình với người khác và thấy mình tụt lại. "
            "Nguyên nhân. Học trong lo lắng thường đến từ việc đặt mục tiêu là không được thua bạn thay vì hiểu được bài. "
            "Khi thước đo là người khác, học bao nhiêu cũng thấy thiếu. Hệ quả. Cách học ấy làm bạn mệt mà không nhớ lâu; "
            "nó biến việc học thành một cuộc đua, và cuộc đua thì không có điểm dừng. "
            "Giải pháp. Bạn thử đổi thước đo: mỗi ngày một việc nhỏ đo được — một công thức hiểu đúng, một đoạn văn tự viết lại. "
            "Và cho mình một khoảng nghỉ thật, không màn hình, mười lăm phút. Kết. Mình muốn bạn học vì bạn thấy mình lớn lên, "
            "không vì bạn sợ mình tụt lại."
        ),
        size=25,
    ),
    steps(
        "Tự chấm bài của em trong 5 phút",
        [{"t": "Đúng vấn đề?", "d": "Bài có viết cho **một người bạn** và về **một thói quen** không? Nếu không, sửa câu mở và xưng hô trước.", "tag": "1,0"},
         {"t": "Đủ 5 phần?", "d": "Đếm: biểu hiện, nguyên nhân, hệ quả, giải pháp, kết. Thiếu phần nào, bổ sung một đoạn ngắn.", "tag": "1,0"},
         {"t": "Dẫn chứng thật?", "d": "Có ít nhất một chi tiết **có thể hình dung** — một thời điểm, một hành động cụ thể.", "tag": "1,0"},
         {"t": "Giọng tôn trọng?", "d": "Đọc to câu kết. Có lời mời, có lựa chọn, không có mệnh lệnh.", "tag": "1,0"}],
        note="Bốn câu hỏi, bốn điểm. Đây là cách tự chấm nhanh nhất trước khi nộp bài, và cũng là cách ôn tập hiệu quả nhất.",
        note_label="Cách dùng", progress=0.428, header_right="TỰ CHẤM",
        narration=(
            "Tự chấm bài của em trong năm phút, bằng bốn câu hỏi. Một, đúng vấn đề chưa? Bài có viết cho một người bạn "
            "và về một thói quen không? Nếu không, sửa câu mở và xưng hô trước. Hai, đủ năm phần chưa? "
            "Đếm biểu hiện, nguyên nhân, hệ quả, giải pháp, kết; thiếu phần nào thì bổ sung một đoạn ngắn. "
            "Ba, dẫn chứng có thật chưa? Có ít nhất một chi tiết có thể hình dung — một thời điểm, một hành động cụ thể. "
            "Bốn, giọng có tôn trọng không? Đọc to câu kết: có lời mời, có lựa chọn, không có mệnh lệnh. "
            "Bốn câu hỏi, bốn điểm. Đây là cách tự chấm nhanh nhất trước khi nộp."
        ),
    ),
    explain(
        "Bài tập về nhà — viết thật, trong 45 phút",
        body=["Hãy đặt điện thoại sang một bên, mở vở, và viết bài của em trong đúng bốn mươi lăm phút — như trong phòng thi. "
              "Đề bài chính là đề ở đầu chặng này. Ba điều cần nhớ khi viết:"],
        numbered=[
            "**Năm phút đầu không viết.** Chỉ đọc đề, trả lời sáu câu hỏi, viết dàn ý một dòng cho mỗi phần.",
            "**Ba mươi lăm phút viết liền mạch.** Không dừng để sửa từng câu; viết xong cả đoạn rồi mới sửa.",
            "**Năm phút cuối tự chấm.** Dùng bốn câu hỏi ở trên, sửa đúng những chỗ mất điểm.",
        ],
        callout={"label": "Sau khi viết xong",
                 "text": "Đối chiếu bài của em với bài mẫu trong chặng trước. Nhưng đừng chép lại bài mẫu — hãy lấy **khung**, "
                         "và giữ **chất liệu của em**. Một chi tiết thật của em có giá trị hơn mười câu mẫu hay."},
        kicker="Bài tập", progress=0.43, header_right="BÀI TẬP",
        narration=(
            "Bài tập về nhà — viết thật, trong bốn mươi lăm phút. Hãy đặt điện thoại sang một bên, mở vở, và viết bài của em "
            "trong đúng bốn mươi lăm phút như trong phòng thi. Đề bài chính là đề ở đầu chặng này. "
            "Ba điều cần nhớ khi viết. Một, năm phút đầu không viết: chỉ đọc đề, trả lời sáu câu hỏi, viết dàn ý một dòng cho mỗi phần. "
            "Hai, ba mươi lăm phút viết liền mạch: không dừng để sửa từng câu, viết xong cả đoạn rồi mới sửa. "
            "Ba, năm phút cuối tự chấm bằng bốn câu hỏi ở trên, sửa đúng những chỗ mất điểm. "
            "Sau khi viết xong, đối chiếu bài của em với bài mẫu, nhưng đừng chép lại bài mẫu — hãy lấy khung, và giữ chất liệu của em."
        ),
    ),
    quote(
        "Ba bài mẫu, ba thói quen, một khung. Khung là thứ em học được; chất liệu là thứ chỉ em mới có.",
        "KẾT PHẦN VIẾT",
        note="Đây là câu cuối của phần viết. Hãy tự viết bài của em — và nếu chỉ viết được một đoạn, hãy viết đoạn mở bài thật tốt.",
        kicker="Chốt hạ", progress=0.434, header_right="CHỐT",
        narration=(
            "Ba bài mẫu, ba thói quen, một khung. Khung là thứ em học được; chất liệu là thứ chỉ em mới có. "
            "Đây là câu cuối của phần viết. Hãy tự viết bài của em — và nếu chỉ viết được một đoạn, hãy viết đoạn mở bài thật tốt."
        ),
        size=50,
    ),
], summary="Viết 3/3: bốn lỗi, ba bài mẫu theo ba thói quen khác, tự chấm, bài tập.")
