"""Bài viết 4,0 điểm — phần 1: hiểu đề, chọn vấn đề, xác định giọng điệu."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("writing1", "Viết · Mở đề, thuyết phục", 14, [
    divider(
        "14", "Phần II · Viết",
        "Bốn điểm, gần một nửa số điểm của đề, và cũng là chỗ có thể mất điểm nhiều nhất — không phải vì khó, "
        "mà vì viết lạc hoặc viết áp đặt.",
        ["Bóc đề trong 5 phút", "Chọn vấn đề", "Xác định giọng", "Một thói quen, không phải một đề tài"],
        kicker="Chặng sáu · Viết 4,0 điểm", progress=0.38, header_right="PHẦN VIẾT",
        narration=(
            "Bây giờ chúng ta bước vào phần hai, phần viết, bốn điểm — gần một nửa số điểm của đề. "
            "Đây là chỗ có thể mất điểm nhiều nhất, không phải vì khó, mà vì viết lạc hoặc viết áp đặt. "
            "Phần này chia làm ba chặng nhỏ: hiểu đề và chọn vấn đề; dàn ý và bài mẫu; và lỗi thường gặp cùng cách sửa. "
            "Chặng đầu tiên quyết định gần như toàn bộ điểm cao hay thấp của bài."
        ),
    ),
    question(
        "CÂU 11 · PHẦN II · VIẾT · 4,0 ĐIỂM",
        "Viết bài văn nghị luận (khoảng 500–600 chữ) thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. "
        "Bài viết cần nêu biểu hiện và nguyên nhân của thói quen; phân tích những hệ quả; đề xuất cách thay đổi khả thi; "
        "dùng lí lẽ, dẫn chứng phù hợp; thể hiện sự cảm thông, tôn trọng và khích lệ người được thuyết phục.",
        "Tự luận tích hợp", "4,0 điểm", "45 phút",
        sub="Yêu cầu gồm **năm việc**: biểu hiện – nguyên nhân – hệ quả – giải pháp – giọng điệu. Đây là khung, cũng là tiêu chí chấm.",
        tag="PHẦN II · VIẾT", progress=0.382, header_right="ĐỀ BÀI",
        text_size=31, response=False, min_hold=8,
        narration=(
            "Đề bài: Viết bài văn nghị luận khoảng năm trăm đến sáu trăm chữ thuyết phục một người bạn từ bỏ thói quen trì hoãn việc học. "
            "Bài viết cần nêu biểu hiện và nguyên nhân của thói quen; phân tích những hệ quả; đề xuất cách thay đổi khả thi; "
            "dùng lí lẽ, dẫn chứng phù hợp; thể hiện sự cảm thông, tôn trọng và khích lệ người được thuyết phục. "
            "Hãy đếm: đề yêu cầu năm việc. Biểu hiện, nguyên nhân, hệ quả, giải pháp, giọng điệu. Năm việc này chính là năm tiêu chí chấm. "
            "Em có thể chọn một trải nghiệm gần gũi làm dẫn chứng. Bốn mươi lăm phút."
        ),
    ),
    explain(
        "Bóc đề trong 5 phút — sáu câu hỏi phải trả lời trước khi viết",
        body=["Viết lạc không bắt đầu từ lúc viết, mà từ lúc đọc đề quá nhanh. Năm phút đọc đề là năm phút quyết định điểm. "
              "Hãy trả lời sáu câu hỏi này bằng bút chì, ngay trên đề."],
        numbered=[
            "**Viết cho ai?** Một người bạn — không phải thầy cô, không phải “các bạn trẻ nói chung”.",
            "**Viết về cái gì?** Một thói quen cụ thể — không phải “lối sống của giới trẻ”.",
            "**Viết để làm gì?** Thuyết phục bạn ấy **từ bỏ** — không phải chỉ phân tích.",
            "**Giọng như thế nào?** Cảm thông, tôn trọng, khích lệ — không hô hào, không dạy đời.",
            "**Bằng chứng nào?** Một câu chuyệncó thật, gần gũi, đủ cụ thể để người đọc tin.",
            "**Bài dài bao nhiêu?** 500–600 chữ — khoảng 4–5 đoạn thân bài.",
        ],
        callout={"label": "Sai một ô, lạc cả bài",
                 "text": "Nếu câu 1 trả lời “cho các bạn trẻ nói chung” và câu 2 trả lời “lối sống”, bài viết sẽ thành một bài nghị luận xã hội "
                         "chung chung và mất ngay điểm “đúng đối tượng, đúng vấn đề”."},
        aside={"label": "Viết ra giấy nháp", "bullets": [
            "Bạn: tên/kiểu người cụ thể",
            "Thói quen: chỉ một",
            "Mục đích: từ bỏ",
            "Giọng: cảm thông",
            "Bằng chứng: một chuyện thật"]},
        kicker="Đọc đề", progress=0.384, header_right="SÁU CÂU HỎI",
        narration=(
            "Bóc đề trong năm phút, bằng sáu câu hỏi phải trả lời trước khi viết. Viết lạc không bắt đầu từ lúc viết, "
            "mà từ lúc đọc đề quá nhanh. Một, viết cho ai? Một người bạn — không phải thầy cô, không phải các bạn trẻ nói chung. "
            "Hai, viết về cái gì? Một thói quen cụ thể — không phải lối sống của giới trẻ. Ba, viết để làm gì? "
            "Thuyết phục bạn ấy từ bỏ — không phải chỉ phân tích. Bốn, giọng như thế nào? Cảm thông, tôn trọng, khích lệ — "
            "không hô hào, không dạy đời. Năm, bằng chứng nào? Một câu chuyện có thật, gần gũi, đủ cụ thể để người đọc tin. "
            "Sáu, bài dài bao nhiêu? Năm trăm đến sáu trăm chữ, khoảng bốn đến năm đoạn thân bài. "
            "Sai một ô, lạc cả bài. Nếu câu một trả lời cho các bạn trẻ nói chung và câu hai trả lời lối sống, "
            "bài viết sẽ thành một bài nghị luận xã hội chung chung."
        ),
    ),
    compare(
        "Hai đề bài — một đề lạc, một đề đúng",
        [{"h": "Đề lạc", "accent": (166, 64, 43),
          "items": ["“Giới trẻ ngày nay lười học”", "Viết cho “các bạn trẻ”", "Mục đích: phân tích hiện tượng", "Không có người nghe cụ thể"]},
         {"h": "Đề đúng", "accent": (110, 138, 107),
          "items": ["“Một bạn trong lớp mình hay trì hoãn việc học”", "Viết cho **một người bạn có tên**", "Mục đích: thuyết phục bạn ấy từ bỏ", "Có người nghe, có giọng, có lời mời"]}],
        note="Cùng một chủ đề, nhưng đề thứ hai mới đúng yêu cầu “thuyết phục một người bạn”. Hãy tự viết đề bài của mình trước khi viết bài.",
        compact=True, size=25, kicker="Chọn vấn đề", progress=0.386, header_right="ĐÚNG/LẠC",
        narration=(
            "Hai đề bài, một đề lạc và một đề đúng. Đề lạc: giới trẻ ngày nay lười học, viết cho các bạn trẻ, mục đích phân tích hiện tượng, "
            "không có người nghe cụ thể. Đề đúng: một bạn trong lớp mình hay trì hoãn việc học, viết cho một người bạn có tên, "
            "mục đích thuyết phục bạn ấy từ bỏ, có người nghe, có giọng, có lời mời. "
            "Cùng một chủ đề, nhưng đề thứ hai mới đúng yêu cầu thuyết phục một người bạn. "
            "Hãy tự viết đề bài của mình, bằng một câu, trước khi viết bài."
        ),
    ),
    explain(
        "Chọn **một** thói quen — đừng chọn cả một tính cách",
        body=["Đề cho em tự do, nhưng tự do cũng là cái bẫy. Có ba kiểu thói quen dễ viết và dễ thuyết phục. "
              "Chọn một, đừng chọn cả ba."],
        bullets=[
            "**Trì hoãn việc học (theo đề):** hay để bài tập đến sát hạn, hay nói “mai làm”, học đối phó trước giờ kiểm tra.",
            "**Học vẹt để đối phó:** học thuộc mà không hiểu, học trước giờ kiểm tra rồi quên, chỉ học khi có điểm.",
            "**Học trong lo lắng:** học liên tục nhưng không nghỉ, học trong sợ hãi, so sánh với người khác.",
        ],
        callout={"label": "Bài học kinh điển",
                 "text": "Càng cụ thể, càng thuyết phục. “Trì hoãn việc học” có thể mô tả bằng ba biểu hiện: để bài đến sát hạn, "
                         "học đối phó, và tự hứa “mai làm”. Ba biểu hiện ấy đủ cho cả một đoạn văn."},
        aside={"label": "Ba biểu hiện tôi chọn", "bullets": [
            "Để bài tập đến 9 giờ tối.",
            "Nói “mai làm” ít nhất ba lần.",
            "Học đối phó trước giờ kiểm tra."]},
        kicker="Chọn thói quen", progress=0.388, header_right="MỘT THÓI QUEN",
        narration=(
            "Chọn một thói quen, đừng chọn cả một tính cách. Đề cho em tự do, nhưng tự do cũng là cái bẫy. "
            "Có ba kiểu thói quen dễ viết và dễ thuyết phục. Trì hoãn việc học, đúng như đề: hay để bài tập đến sát hạn, "
            "hay nói mai làm, học đối phó trước giờ kiểm tra. Học vẹt để đối phó: học thuộc mà không hiểu, học trước giờ kiểm tra rồi quên. "
            "Học trong lo lắng: học liên tục nhưng không nghỉ, học trong sợ hãi, so sánh với người khác. "
            "Hãy chọn một. Càng cụ thể, càng thuyết phục: trì hoãn việc học có thể mô tả bằng ba biểu hiện — "
            "để bài đến sát hạn, học đối phó, và tự hứa mai làm."
        ),
    ),
    explain(
        "Giong điệu: **ba nguyên tắc** để không áp đặt",
        body=["Đề yêu cầu “cảm thông, tôn trọng, khích lệ”. Đây không phải lời khuyên đạo đức — đây là tiêu chí chấm điểm. "
              "Một bài viết đúng lập luận nhưng giọng dạy đời sẽ mất điểm ở tiêu chí thứ tư."],
        numbered=[
            "**Cảm thông trước, phân tích sau.** Mở bằng một tình huống bạn ấy thấy đúng về mình, rồi mới bàn nguyên nhân.",
            "**Dùng “mình” và “bạn”, không dùng “những người như bạn”.** Ngôi thứ hai số ít tạo cảm giác được nói riêng.",
            "**Đề xuất, không ra lệnh.** “Bạn thử…” thay cho “Bạn phải…” — và luôn kèm một lựa chọn thay thế.",
        ],
        callout={"label": "Phép thử giọng điệu",
                 "text": "Đọc to một câu trong bài. Nếu em thấy khó chịu khi nghe người khác nói với mình như vậy, câu ấy sai giọng."},
        aside={"label": "Câu nên tránh", "bullets": [
            "“Ai cũng biết…”",
            "“Bạn thật vô trách nhiệm.”",
            "“Đừng lười nữa!”",
            "“Nếu không sửa thì… hậu quả khôn lường.”"]},
        kicker="Giọng điệu", progress=0.39, header_right="GIỌNG",
        narration=(
            "Giọng điệu — ba nguyên tắc để không áp đặt. Đề yêu cầu cảm thông, tôn trọng, khích lệ. Đây không phải lời khuyên đạo đức; "
            "đây là tiêu chí chấm điểm. Một bài viết đúng lập luận nhưng giọng dạy đời sẽ mất điểm ở tiêu chí thứ tư. "
            "Một, cảm thông trước, phân tích sau: mở bằng một tình huống bạn ấy thấy đúng về mình, rồi mới bàn nguyên nhân. "
            "Hai, dùng mình và bạn, không dùng những người như bạn: ngôi thứ hai số ít tạo cảm giác được nói riêng. "
            "Ba, đề xuất, không ra lệnh: bạn thử thay cho bạn phải, và luôn kèm một lựa chọn thay thế. "
            "Phép thử giọng điệu: đọc to một câu trong bài; nếu em thấy khó chịu khi nghe người khác nói với mình như vậy, câu ấy sai giọng."
        ),
    ),
    table(
        "Khung điểm bài viết — 4,0 chia thế nào?",
        ["Tiêu chí", "Điểm", "Em cần làm gì"],
        [["Đúng vấn đề, đúng kiểu bài", "1,0", "Một thói quen cụ thể; bài thuyết phục, không phải phân tích"],
         ["Lập luận mạch lạc", "1,0", "Biểu hiện → nguyên nhân → hệ quả → giải pháp"],
         ["Dẫn chứng xác thực, gần gũi", "1,0", "Một câu chuyện có thật; số liệu vừa phải"],
         ["Giọng thuyết phục, sáng tạo", "1,0", "Cảm thông, tôn trọng; kết bằng lời mời nhẹ"]],
        colw=[0.34, 0.12, 0.54],
        foot="Bốn dòng trên là bốn tiêu chí chấm. Hãy tự hỏi: bài của mình đủ cả bốn chưa?",
        kicker="Tiêu chí chấm", progress=0.392, header_right="KHUNG ĐIỂM",
        narration=(
            "Khung điểm bài viết, bốn điểm chia thế nào. Đúng vấn đề và đúng kiểu bài: một điểm — một thói quen cụ thể, "
            "bài thuyết phục chứ không phải phân tích. Lập luận mạch lạc: một điểm — biểu hiện, nguyên nhân, hệ quả, giải pháp. "
            "Dẫn chứng xác thực, gần gũi: một điểm — một câu chuyện có thật, số liệu vừa phải. "
            "Giọng thuyết phục, sáng tạo: một điểm — cảm thông, tôn trọng, kết bằng lời mời nhẹ. "
            "Bốn dòng trên là bốn tiêu chí chấm. Hãy tự hỏi: bài của mình đủ cả bốn chưa?"
        ),
    ),
    quote(
        "Thuyết phục không phải làm cho người khác im lặng. Thuyết phục là làm cho họ muốn thay đổi — bằng chính họ.",
        "NGUYÊN TẮC VIẾT",
        note="Một bài thuyết phục tốt luôn để cho người nghe một lựa chọn, và một lời mời. Đó là chỗ khác biệt với một bài phê bình.",
        kicker="Chốt hạ", progress=0.396, header_right="CHỐT",
        narration=(
            "Thuyết phục không phải làm cho người khác im lặng. Thuyết phục là làm cho họ muốn thay đổi — bằng chính họ. "
            "Một bài thuyết phục tốt luôn để cho người nghe một lựa chọn, và một lời mời. Đó là chỗ khác biệt với một bài phê bình."
        ),
        size=48,
    ),
], summary="Viết 1/3: bóc đề, chọn một thói quen, giọng điệu, khung 4 tiêu chí.")
