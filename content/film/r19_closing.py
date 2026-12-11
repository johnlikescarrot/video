"""Chặng cuối — đọc trọn bài thơ, đáp án một dòng cho 11 câu, checklist, lời chúc."""
from __future__ import annotations

from .common import Reel, closing, compare, divider, explain, hero, poem, quote, S, steps, table

REEL = Reel("closing", "Chặng cuối · Tổng duyệt", 19, [
    divider(
        "19", "Tổng duyệt & lời chúc",
        "Một lần cuối, đọc trọn bài thơ. Rồi gom tất cả đáp án vào một trang, để em có thể nhớ cả đề trong ba phút trước khi vào phòng thi.",
        ["Đọc trọn bài thơ", "Đáp án 11 câu, một dòng mỗi câu", "Checklist cuối", "Lời chúc"],
        kicker="Chặng cuối · Tổng duyệt", progress=0.94, header_right="TỔNG DUYỆT",
        narration=(
            "Chặng cuối. Một lần cuối, ta đọc trọn bài thơ Bậc thềm sau mưa. Rồi gom tất cả đáp án vào một trang, "
            "để em có thể nhớ cả đề trong ba phút trước khi vào phòng thi. Sau đó là một checklist ngắn, "
            "và một lời chúc — vì bài học nào rồi cũng nên kết thúc bằng một lời chúc, không phải bằng một lời dặn dò."
        ),
    ),
    poem(
        "Đọc trọn — Bậc thềm sau mưa",
        [["Mưa vừa khép cửa ngoài hiên", "Mầm non nghiêng giọt, trời lên sắc ngà."],
         ["Mẹ hong một nhánh hương hoa", "Bàn tay thơm đất đi qua tháng ngày."],
         ["Con nghe ngõ nhỏ đầy mây", "Tiếng chim khâu nắng vào cây trước nhà."],
         ["Bậc thềm còn đọng phù sa", "Dấu chân ai mở lối xa dịu dàng."],
         ["Gió đưa hương lúa lên ngàn", "Xin gìn một hạt bình an trong lòng."]],
        author="Ngữ liệu của đề — đọc chậm, để nghe nhịp",
        kicker="Ngữ liệu", progress=0.945, header_right="BÀI THƠ",
        narration=(
            "Bài thơ Bậc thềm sau mưa. Khổ một: Mưa vừa khép cửa ngoài hiên. Mầm non nghiêng giọt, trời lên sắc ngà. "
            "Khổ hai: Mẹ hong một nhánh hương hoa. Bàn tay thơm đất đi qua tháng ngày. "
            "Khổ ba: Con nghe ngõ nhỏ đầy mây. Tiếng chim khâu nắng vào cây trước nhà. "
            "Khổ bốn: Bậc thềm còn đọng phù sa. Dấu chân ai mở lối xa dịu dàng. "
            "Khổ năm: Gió đưa hương lúa lên ngàn. Xin gìn một hạt bình an trong lòng. "
            "Đọc chậm, để nghe nhịp sáu tám. Mỗi dòng sáu, rồi tám. Và nghe chữ cuối dòng sáu vọng xuống dòng tám: hiên — lên, "
            "hoa — qua, mây — cây, sa — xa, ngàn — an. Đó chính là vần chân của lục bát, và cũng là câu trả lời cho câu sáu."
        ),
    ),
    table(
        "Đáp án 11 câu — một dòng mỗi câu",
        ["Câu", "Đáp án ngắn"],
        [["1", "Thể thơ lục bát; câu sáu chen câu tám, tiếng thứ sáu hiệp vần với tiếng thứ tám"],
         ["2", "Nhân vật trữ tình: người con. Đối tượng: mẹ, quê nhà, sự bình an"],
         ["3", "“Mưa vừa khép cửa ngoài hiên”, “Mầm non nghiêng giọt”, “Ngõ nhỏ đầy mây”, “Bậc thềm còn đọng phù sa”"],
         ["4", "“Xin”, “gìn”, “thơm”, “dịu dàng” — từ ngữ trực tiếp bộc lộ cảm xúc"],
         ["5", "Nhân hóa; dấu hiệu: động từ “khâu” (tiếng chim khâu nắng)"],
         ["6", "Vần chân, vần bằng: hiên–lên, hoa–qua, mây–cây, sa–xa, ngàn–an"],
         ["7", "Nhân hóa làm quê nhà có hơi thở, có bàn tay; không gian trở nên gần gũi, ấm áp"],
         ["8", "Bàn tay mẹ: sự chăm sóc bền bỉ. Bậc thềm: lối về, sự tiếp nối. Cùng một tình cảm"],
         ["9", "Cảm hứng: tình yêu quê hương và lòng biết ơn mẹ. Thông điệp: giữ bình an, giữ điều nhỏ"],
         ["10", "Bài học: bình an là hạt nhỏ phải tự giữ; liên hệ một trải nghiệm có chi tiết thật"],
         ["11", "Bài văn 5 phần, 500–600 chữ, giọng tình cảm, tôn trọng, khích lệ người bạn"]],
        colw=[0.06, 0.94],
        row_h=76,
        foot="Trang này là bản đồ của cả đề. Nếu chỉ nhớ được một thứ, hãy nhớ trang này.",
        kicker="Đáp án", progress=0.95, header_right="MỘT TRANG",
        narration=(
            "Đáp án mười một câu, một dòng mỗi câu. Câu một: thể thơ lục bát; câu sáu chen câu tám, tiếng thứ sáu hiệp vần với tiếng thứ tám. "
            "Câu hai: nhân vật trữ tình là người con; đối tượng là mẹ, quê nhà, sự bình an. "
            "Câu ba: mưa vừa khép cửa ngoài hiên, mầm non nghiêng giọt, ngõ nhỏ đầy mây, bậc thềm còn đọng phù sa. "
            "Câu bốn: xin, gìn, thơm, dịu dàng — từ ngữ trực tiếp bộc lộ cảm xúc. "
            "Câu năm: nhân hóa; dấu hiệu là động từ khâu, trong tiếng chim khâu nắng. "
            "Câu sáu: vần chân, vần bằng — hiên lên, hoa qua, mây cây, sa xa, ngàn an. "
            "Câu bảy: nhân hóa làm quê nhà có hơi thở, có bàn tay; không gian trở nên gần gũi, ấm áp. "
            "Câu tám: bàn tay mẹ là sự chăm sóc bền bỉ; bậc thềm là lối về, sự tiếp nối; cùng một tình cảm. "
            "Câu chín: cảm hứng là tình yêu quê hương và lòng biết ơn mẹ; thông điệp là giữ bình an, giữ điều nhỏ. "
            "Câu mười: bài học là bình an là hạt nhỏ phải tự giữ; liên hệ một trải nghiệm có chi tiết thật. "
            "Câu mười một: bài văn năm phần, năm trăm đến sáu trăm chữ, giọng tình cảm, tôn trọng, khích lệ người bạn. "
            "Trang này là bản đồ của cả đề. Nếu chỉ nhớ được một thứ, hãy nhớ trang này."
        ),
    ),
    compare(
        "Hai bài — khác nhau ở đâu?",
        [{"h": "Bài đạt 8–10", "accent": (110, 138, 107),
          "items": ["Trả lời đúng trọng tâm từng câu", "Có dẫn chứng nằm trong bài thơ", "Biết gọi tên biện pháp + chỉ dấu hiệu", "Bài viết có một người nghe cụ thể", "Giọng tôn trọng, có lời mời"]},
         {"h": "Bài 5–6", "accent": (166, 64, 43),
          "items": ["Trả lời đúng nhưng chung chung", "Dẫn chứng nhớ mang máng, không trích", "Gọi tên biện pháp nhưng không chỉ dấu hiệu", "Viết cho “các bạn trẻ nói chung”", "Kết bài bằng lời dặn dò, không có lời mời"]}],
        note="Khác biệt không nằm ở viết dài hơn. Nó nằm ở **một dẫn chứng** và **một người nghe**. Thêm hai thứ ấy, điểm đổi hẳn.",
        compact=True, size=25, kicker="So sánh", progress=0.955, header_right="8–10 / 5–6",
        narration=(
            "Hai bài, khác nhau ở đâu? Bài đạt tám đến mười: trả lời đúng trọng tâm từng câu, có dẫn chứng nằm trong bài thơ, "
            "biết gọi tên biện pháp và chỉ dấu hiệu, bài viết có một người nghe cụ thể, giọng tôn trọng và có lời mời. "
            "Bài năm đến sáu: trả lời đúng nhưng chung chung, dẫn chứng nhớ mang máng không trích, gọi tên biện pháp nhưng không chỉ dấu hiệu, "
            "viết cho các bạn trẻ nói chung, kết bài bằng lời dặn dò mà không có lời mời. "
            "Khác biệt không nằm ở viết dài hơn. Nó nằm ở một dẫn chứng và một người nghe. Thêm hai thứ ấy, điểm đổi hẳn."
        ),
    ),
    steps(
        "Checklist đêm trước ngày thi",
        [{"t": "Đọc lại bài thơ một lần", "d": "Không học thêm; chỉ đọc để nhớ nhịp và nhớ năm khổ.", "tag": "10'"},
         {"t": "Đọc trang đáp án 11 câu", "d": "Trang cuối của video này; đọc to, chậm, hai lần.", "tag": "10'"},
         {"t": "Viết một đoạn 5 câu cho câu 10", "d": "Chọn sẵn một trải nghiệm thật — nghĩ trước để trong phòng thi không phải nghĩ.", "tag": "15'"},
         {"t": "Chuẩn bị đồ dùng", "d": "Bút, thước, giấy nháp, đồng hồ; chuẩn bị từ tối, không để sáng hôm sau.", "tag": "5'"},
         {"t": "Đi ngủ sớm", "d": "Một giấc ngủ đủ tốt hơn một tiếng học thêm. Đây là lời khuyên có cơ sở, không phải câu an ủi.", "tag": "—"}],
        note="Năm việc, khoảng 40 phút. Làm xong thì đóng sách — và tin vào những gì mình đã chuẩn bị.",
        note_label="Đêm trước", progress=0.96, header_right="CHECKLIST",
        narration=(
            "Checklist đêm trước ngày thi. Một, đọc lại bài thơ một lần — không học thêm, chỉ đọc để nhớ nhịp và nhớ năm khổ, mười phút. "
            "Hai, đọc trang đáp án mười một câu, trang cuối của video này, đọc to, chậm, hai lần, mười phút. "
            "Ba, viết một đoạn năm câu cho câu mười: chọn sẵn một trải nghiệm thật, nghĩ trước để trong phòng thi không phải nghĩ, mười lăm phút. "
            "Bốn, chuẩn bị đồ dùng: bút, thước, giấy nháp, đồng hồ; chuẩn bị từ tối, không để sáng hôm sau. "
            "Năm, đi ngủ sớm. Một giấc ngủ đủ tốt hơn một tiếng học thêm — đây là lời khuyên có cơ sở, không phải câu an ủi. "
            "Năm việc, khoảng bốn mươi phút. Làm xong thì đóng sách, và tin vào những gì mình đã chuẩn bị."
        ),
    ),
    explain(
        "Ba câu hỏi học sinh hay hỏi nhất — trả lời thẳng",
        body=["Trong các buổi ôn tập, ba câu hỏi này xuất hiện nhiều nhất. Trả lời thẳng để em khỏi mất thời gian."],
        numbered=[
            "**“Trả lời ngắn có bị trừ điểm không?”** Không, nếu đủ ý. Câu 0,5 điểm chỉ cần 2–3 câu. Viết dài mà không có ý mới dễ mất điểm hơn.",
            "**“Có được dùng lại dẫn chứng cho nhiều câu không?”** Được, nhưng phải khai thác một khía cạnh khác. Cùng một câu thơ, câu 7 hỏi tác dụng, câu 9 hỏi cảm hứng — hai việc khác nhau.",
            "**“Bài viết có được dùng “em” thay “mình” không?”** Được. Chỉ cần nhất quán từ đầu đến cuối, và phù hợp với đối tượng là một người bạn cùng lứa.",
        ],
        callout={"label": "Một câu hỏi nữa",
                 "text": "“Nếu em không thuộc bài thơ thì sao?” — Em không cần thuộc; đề in bài thơ. Em cần biết **đọc** nó: tìm hình ảnh, tìm biện pháp, "
                         "và nói được cảm xúc. Đó là toàn bộ kĩ năng của phần đọc hiểu."},
        aside={"label": "Ba điều cốt lõi", "bullets": [
            "Đủ ý, không dài.",
            "Dẫn chứng phải trích.",
            "Nhất quán cách xưng hô."]},
        kicker="Hỏi đáp", progress=0.965, header_right="HỎI ĐÁP",
        narration=(
            "Ba câu hỏi học sinh hay hỏi nhất, trả lời thẳng. Một: trả lời ngắn có bị trừ điểm không? Không, nếu đủ ý. "
            "Câu nửa điểm chỉ cần hai đến ba câu; viết dài mà không có ý mới dễ mất điểm hơn. "
            "Hai: có được dùng lại dẫn chứng cho nhiều câu không? Được, nhưng phải khai thác một khía cạnh khác. "
            "Cùng một câu thơ, câu bảy hỏi tác dụng, câu chín hỏi cảm hứng — hai việc khác nhau. "
            "Ba: bài viết có được dùng em thay mình không? Được. Chỉ cần nhất quán từ đầu đến cuối, và phù hợp với đối tượng là một người bạn cùng lứa. "
            "Và một câu hỏi nữa: nếu em không thuộc bài thơ thì sao? Em không cần thuộc, vì đề in bài thơ. "
            "Em cần biết đọc nó: tìm hình ảnh, tìm biện pháp, và nói được cảm xúc. Đó là toàn bộ kĩ năng của phần đọc hiểu."
        ),
    ),
    hero(
        "Đọc chậm, trả lời đủ, viết cho một người.",
        sub="Ba việc ấy, cộng lại, là toàn bộ bí quyết của bài thi này.",
        kicker="Tóm lại", progress=0.975, header_right="BA VIỆC",
        narration=(
            "Đọc chậm, trả lời đủ, viết cho một người. Ba việc ấy, cộng lại, là toàn bộ bí quyết của bài thi này. "
            "Không có mẹo nào khác. Đọc chậm để thấy hình ảnh; trả lời đủ để không mất điểm oan; "
            "và viết cho một người để câu văn có hơi ấm."
        ),
    ),
    quote(
        "Cái nhỏ giữ được thì bình an giữ được. Một hạt bình an trong lòng — bắt đầu từ một trang vở, một buổi tối, một người bạn.",
        "LỜI CUỐI",
        note="Chúc em làm bài bình tĩnh, viết đúng, và nhớ: đề thi chỉ là một buổi — điều em học được mới ở lại lâu hơn.",
        kicker="Lời cuối", progress=0.985, header_right="LỜI CUỐI",
        narration=(
            "Cái nhỏ giữ được thì bình an giữ được. Một hạt bình an trong lòng — bắt đầu từ một trang vở, một buổi tối, một người bạn. "
            "Chúc em làm bài bình tĩnh, viết đúng, và nhớ: đề thi chỉ là một buổi — điều em học được mới ở lại lâu hơn."
        ),
        size=48,
    ),
    closing(
        "Hết.",
        ["Ngữ văn 10 · Học kì I · Năm học 2026–2027",
         "Đề kiểm tra cuối học kì I — 11 câu, 10 điểm, 90 phút",
         "Chúc em thi tốt."],
        kicker="Kết", progress=1.0, header_right="HẾT",
        narration=(
            "Hết. Ngữ văn mười, học kì một, năm học hai nghìn không trăm hai mươi sáu đến hai nghìn không trăm hai mươi bảy. "
            "Đề kiểm tra cuối học kì một: mười một câu, mười điểm, chín mươi phút. Chúc em thi tốt."
        ),
    ),
], summary="Tổng duyệt: đọc trọn bài thơ, đáp án 11 câu một trang, so sánh bài 8–10/5–6, checklist, hỏi đáp, lời chúc.")
