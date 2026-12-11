"""Câu 9 — cảm hứng chủ đạo và thông điệp, lí giải bằng hai chi tiết (Thông hiểu)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q9", "Câu 9 · Thông hiểu (3)", 12, [
    divider(
        "12", "Câu 9 · Cảm hứng và thông điệp",
        "Hai câu hỏi lớn: bài thơ đứng trên cảm hứng nào, và gửi tới em điều gì? "
        "Đây là câu độc lập duy nhất giữa phần đọc hiểu được một điểm trọn vẹn.",
        ["Cảm hứng chủ đạo là gì", "Thông điệp và cách phân biệt", "Dẫn chứng sống còn", "Bài mẫu"],
        kicker="Chặng bốn · Thông hiểu", progress=0.31, header_right="CÂU 9",
        narration=(
            "Câu chín là câu độc lập duy nhất giữa phần đọc hiểu được một điểm trọn vẹn. Đề hỏi hai thứ: "
            "cảm hứng chủ đạo của bài thơ và thông điệp của nó, và bắt buộc phải lí giải bằng ít nhất hai chi tiết "
            "trong văn bản. Hai câu hỏi lớn: bài thơ đứng trên cảm hứng nào, và gửi tới em điều gì. "
            "Trong chặng này, ta học cách trả lời cả hai mà không bị chung chung."
        ),
    ),
    question(
        "CÂU 9 · THÔNG HIỂU · 1,0 ĐIỂM",
        "Nêu cảm hứng chủ đạo và thông điệp của bài thơ. Lí giải bằng ít nhất hai chi tiết cụ thể trong văn bản.",
        "Thông hiểu", "1,0 điểm", "6 phút",
        sub="Ba việc: **cảm hứng** + **thông điệp** + **hai dẫn chứng**. Thiếu dẫn chứng, điểm tối đa là 0,5.",
        tag="ĐỌC HIỂU · CÂU 9/10", progress=0.312, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Nêu cảm hứng chủ đạo và thông điệp của bài thơ. Lí giải bằng ít nhất hai chi tiết cụ thể trong văn bản. "
            "Ba việc phải làm: cảm hứng, thông điệp, và hai dẫn chứng. Nếu thiếu dẫn chứng, điểm tối đa chỉ còn một nửa. "
            "Sáu phút, và hãy viết thành hai đoạn: một đoạn cảm hứng, một đoạn thông điệp."
        ),
    ),
    explain(
        "Cảm hứng chủ đạo — trả lời bằng **một câu tính từ + một câu động từ**",
        body=["Cảm hứng chủ đạo là nguồn cảm xúc lớn nhất mà cả bài thơ toả ra. Nó không phải một đề tài, cũng không phải một ý tưởng; "
              "đó là **tình cảm nền** làm nên bài thơ. Với bài này, câu trả lời có thể viết rất gọn."],
        numbered=[
            "**Một câu tính từ:** “Cảm hứng chủ đạo của bài thơ là cảm hứng về những điều nhỏ bé, bình dị mà bền vững.”",
            "**Một câu động từ:** “Đó là cảm hứng nâng niu, gìn giữ và biết ơn — hướng về gia đình, quê nhà.”",
            "**Một câu kiểm tra:** thử gộp lại — “bài thơ này có viết để ca ngợi một điều lớn lao không?” Nếu không, cảm hứng ấy đúng là về cái nhỏ.",
        ],
        callout={"label": "Đừng nhầm cảm hứng với thông điệp",
                 "text": "Cảm hứng là **nguồn cảm xúc** (bài thơ được viết ra từ đâu). Thông điệp là **điều muốn gửi gắm** "
                         "(bài thơ muốn em nhớ gì). Cảm hứng trả lời “từ cảm xúc nào”, thông điệp trả lời “để làm gì”."},
        aside={"label": "Từ ngữ an toàn", "bullets": [
            "Nâng niu, trân trọng",
            "Biết ơn, gìn giữ",
            "Bình dị, bền vững",
            "Yêu thương quê nhà"]},
        kicker="Cảm hứng", progress=0.314, header_right="CẢM HỨNG",
        narration=(
            "Cảm hứng chủ đạo là nguồn cảm xúc lớn nhất mà cả bài thơ toả ra. Nó không phải một đề tài, cũng không phải một ý tưởng; "
            "đó là tình cảm nền làm nên bài thơ. Với bài này, câu trả lời có thể viết rất gọn bằng hai câu. "
            "Một câu tính từ: cảm hứng chủ đạo của bài thơ là cảm hứng về những điều nhỏ bé, bình dị mà bền vững. "
            "Một câu động từ: đó là cảm hứng nâng niu, gìn giữ và biết ơn — hướng về gia đình, quê nhà. "
            "Câu kiểm tra: thử gộp lại — bài thơ này có viết để ca ngợi một điều lớn lao không? Nếu không, "
            "cảm hứng ấy đúng là về cái nhỏ. Và đừng nhầm cảm hứng với thông điệp: cảm hứng là nguồn cảm xúc, thông điệp là điều muốn gửi gắm."
        ),
    ),
    explain(
        "Thông điệp — phải **cụ thể**, không được sáo",
        body=["Một thông điệp tốt phải trả lời được câu hỏi: **sau khi đọc xong, em sẽ làm gì khác đi?** "
              "Nếu câu trả lời là “em thấy yêu quê hơn”, thông điệp còn quá chung. Hãy làm nó cụ thể hơn."],
        bullets=[
            "**Thông điệp về cách nhìn:** hãy học cách nhìn những điều bình thường (một bàn tay, một bậc thềm) như những điều quý.",
            "**Thông điệp về cách sống:** hạnh phúc không ở đâu xa — nó nằm trong việc được giữ gìn những gì nhỏ bé.",
            "**Thông điệp về cách nhớ:** nhớ quê không phải nhớ một ý niệm, mà nhớ một chi tiết — một bậc đá còn ướt, một bàn tay còn thơm đất.",
        ],
        callout={"label": "Thử thách bản thân",
                 "text": "Nếu thông điệp của em có thể dán vào bất kỳ bài thơ nào khác, nó chưa đủ riêng. "
                         "Thông điệp đúng phải có **dấu vết bài thơ này** trong câu chữ của nó."},
        kicker="Thông điệp", progress=0.316, header_right="THÔNG ĐIỆP",
        narration=(
            "Thông điệp phải cụ thể, không được sáo. Một thông điệp tốt phải trả lời được câu hỏi: sau khi đọc xong, em sẽ làm gì khác đi? "
            "Nếu câu trả lời là em thấy yêu quê hơn, thông điệp còn quá chung. Hãy làm nó cụ thể hơn. "
            "Thông điệp về cách nhìn: hãy học cách nhìn những điều bình thường như một bàn tay, một bậc thềm như những điều quý. "
            "Thông điệp về cách sống: hạnh phúc không ở đâu xa; nó nằm trong việc được giữ gìn những gì nhỏ bé. "
            "Thông điệp về cách nhớ: nhớ quê không phải nhớ một ý niệm, mà nhớ một chi tiết. "
            "Thử thách bản thân: nếu thông điệp của em có thể dán vào bất kỳ bài thơ nào khác, nó chưa đủ riêng."
        ),
    ),
    table(
        "Hai dẫn chứng — chọn cặp nào?",
        ["Cặp dẫn chứng", "Dùng cho ý gì", "Mức độ thuyết phục"],
        [["“Bàn tay thơm đất” + “Xin gìn một hạt bình an”", "Nâng niu cái nhỏ bé → khát vọng giữ gìn", "Rất cao: một hình ảnh + một lời nhắn"],
         ["“Mưa vừa khép cửa ngoài hiên” + “Bậc thềm còn đọng phù sa”", "Không gian quê nhà cụ thể", "Cao: hai hình ảnh thiên nhiên"],
         ["“Tiếng chim khâu nắng” + “Dấu chân ai mở lối xa”", "Cái nhỏ làm nên cái sống → đi xa mà nhớ", "Cao: một câu tả + một câu gợi nhớ"]],
        colw=[0.44, 0.34, 0.22],
        foot="Nguyên tắc: mỗi dẫn chứng phải phục vụ đúng ý em đang nói. Đừng liệt kê nhiều chi tiết mà không gắn với ý nào.",
        kicker="Dẫn chứng", progress=0.318, header_right="DẪN CHỨNG",
        narration=(
            "Hai dẫn chứng — chọn cặp nào? Cặp thứ nhất: bàn tay thơm đất và xin gìn một hạt bình an, dùng cho ý nâng niu cái nhỏ bé "
            "và khát vọng giữ gìn; rất thuyết phục vì có một hình ảnh và một lời nhắn. Cặp thứ hai: mưa vừa khép cửa ngoài hiên "
            "và bậc thềm còn đọng phù sa, dùng cho không gian quê nhà cụ thể. Cặp thứ ba: tiếng chim khâu nắng và dấu chân ai mở lối xa, "
            "dùng cho cái nhỏ làm nên cái sống, và đi xa mà nhớ. Nguyên tắc: mỗi dẫn chứng phải phục vụ đúng ý em đang nói. "
            "Đừng liệt kê nhiều chi tiết mà không gắn với ý nào."
        ),
    ),
    steps(
        "Dàn ý 2 đoạn, 7 câu",
        [{"t": "Đoạn 1 · Cảm hứng", "d": "Nêu cảm hứng chủ đạo + một dẫn chứng giải thích (“bàn tay thơm đất” cho thấy…).", "tag": "3 câu"},
         {"t": "Đoạn 2 · Thông điệp", "d": "Nêu thông điệp cụ thể + một dẫn chứng (“xin gìn một hạt bình an” hướng tới…).", "tag": "3 câu"},
         {"t": "Câu kết", "d": "“Hai điều ấy gặp nhau ở một điểm: bài thơ dạy ta yêu cái nhỏ, và yêu một cách bền bỉ.”", "tag": "1 câu"}],
        note="Chỉ cần hai dẫn chứng, nhưng phải đúng chỗ. Một dẫn chứng cho cảm hứng, một cho thông điệp — đó là cách chia an toàn nhất.",
        note_label="Chia dẫn chứng", progress=0.32, header_right="DÀN Ý",
        narration=(
            "Dàn ý hai đoạn, bảy câu. Đoạn một, cảm hứng: nêu cảm hứng chủ đạo và một dẫn chứng giải thích — "
            "bàn tay thơm đất cho thấy điều gì. Đoạn hai, thông điệp: nêu thông điệp cụ thể và một dẫn chứng — "
            "xin gìn một hạt bình an hướng tới điều gì. Câu kết: hai điều ấy gặp nhau ở một điểm — bài thơ dạy ta yêu cái nhỏ, "
            "và yêu một cách bền bỉ. Chỉ cần hai dẫn chứng, nhưng phải đúng chỗ: một cho cảm hứng, một cho thông điệp."
        ),
    ),
    explain(
        "Bài mẫu — 8 câu, trọn 1,0 điểm",
        body=["Cảm hứng chủ đạo của bài thơ là cảm hứng về những điều nhỏ bé, bình dị mà bền vững: một bàn tay mẹ, "
              "một bậc thềm, một tiếng chim. Chi tiết “bàn tay thơm đất đi qua tháng ngày” cho thấy điều ấy rất rõ: "
              "bàn tay làm việc lặng lẽ, và chữ “thơm” biến công việc bình thường thành một điều đáng trân trọng. "
              "Từ cảm hứng ấy, bài thơ gửi một thông điệp cụ thể: hãy học cách nhìn những điều bình thường như những điều quý, "
              "và hãy giữ gìn chúng. Lời nhắn “Xin gìn một hạt bình an trong lòng” là dẫn chứng rõ nhất: "
              "cái cần giữ không phải một điều lớn lao, mà là một hạt nhỏ trong tâm hồn. Hai điều ấy gặp nhau ở một điểm: "
              "bài thơ dạy ta yêu cái nhỏ, và yêu một cách bền bỉ — không ồn ào, không vội vã, như mưa về rồi lại đi."],
        kicker="Bài mẫu", progress=0.322, header_right="MẪU",
        narration=(
            "Bài mẫu, tám câu, trọn một điểm. Cảm hứng chủ đạo của bài thơ là cảm hứng về những điều nhỏ bé, bình dị mà bền vững: "
            "một bàn tay mẹ, một bậc thềm, một tiếng chim. Chi tiết bàn tay thơm đất đi qua tháng ngày cho thấy điều ấy rất rõ: "
            "bàn tay làm việc lặng lẽ, và chữ thơm biến công việc bình thường thành một điều đáng trân trọng. "
            "Từ cảm hứng ấy, bài thơ gửi một thông điệp cụ thể: hãy học cách nhìn những điều bình thường như những điều quý, "
            "và hãy giữ gìn chúng. Lời nhắn xin gìn một hạt bình an trong lòng là dẫn chứng rõ nhất: "
            "cái cần giữ không phải một điều lớn lao, mà là một hạt nhỏ trong tâm hồn. Hai điều ấy gặp nhau ở một điểm: "
            "bài thơ dạy ta yêu cái nhỏ, và yêu một cách bền bỉ — không ồn ào, không vội vã, như mưa về rồi lại đi."
        ),
        size=28,
    ),
    table(
        "Khung điểm câu 9 — 1,0 điểm chia thế nào?",
        ["Phần", "Điểm", "Yêu cầu"],
        [["Nêu đúng cảm hứng chủ đạo", "0,3", "Cụ thể, không sáo; có tính từ/động từ chỉ tình cảm nền"],
         ["Nêu đúng thông điệp", "0,3", "Cụ thể, gắn với bài thơ này, không dán được vào bài khác"],
         ["Hai dẫn chứng + lí giải", "0,3", "Mỗi dẫn chứng phải được giải thích, không chỉ liệt kê"],
         ["Diễn đạt mạch lạc", "0,1", "Câu rõ, đoạn rõ, không lặp"]],
        colw=[0.4, 0.12, 0.48],
        foot="Cộng lại đúng 1,0 điểm. Đây là khung tham khảo khi tự chấm bài của mình.",
        kicker="Tự chấm", progress=0.324, header_right="KHUNG ĐIỂM",
        narration=(
            "Khung điểm câu chín, một điểm chia thế nào. Nêu đúng cảm hứng chủ đạo: không phẩy ba. Nêu đúng thông điệp: không phẩy ba. "
            "Hai dẫn chứng kèm lí giải: không phẩy ba. Diễn đạt mạch lạc: không phẩy một. Cộng lại đúng một điểm. "
            "Đây là khung tham khảo khi em tự chấm bài của mình — hãy dùng nó thay vì cảm giác chung chung."
        ),
    ),
    quote(
        "Cảm hứng là chỗ bài thơ bắt đầu. Thông điệp là chỗ nó muốn em đi tới. Câu 9 hỏi em cả hai đầu của con đường ấy.",
        "NGUYÊN TẮC",
        note="Khi viết, hãy nhớ: cảm hứng cần một tính từ, thông điệp cần một việc làm. Không có việc làm, thông điệp còn sáo.",
        kicker="Chốt hạ", progress=0.328, header_right="CHỐT",
        narration=(
            "Cảm hứng là chỗ bài thơ bắt đầu. Thông điệp là chỗ nó muốn em đi tới. Câu chín hỏi em cả hai đầu của con đường ấy. "
            "Khi viết, hãy nhớ: cảm hứng cần một tính từ, thông điệp cần một việc làm. Không có việc làm, thông điệp còn sáo."
        ),
        size=48,
    ),
], summary="Câu 9: cảm hứng chủ đạo, thông điệp, hai dẫn chứng, khung điểm 1,0.")
