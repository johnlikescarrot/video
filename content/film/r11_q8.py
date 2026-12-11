"""Câu 8 — chi tiết bàn tay mẹ và bậc thềm gợi điều gì về gia đình, quê nhà (Thông hiểu)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q8", "Câu 8 · Thông hiểu (2)", 11, [
    divider(
        "11", "Câu 8 · Chi tiết và ý nghĩa",
        "Bàn tay mẹ và bậc thềm là hai chi tiết nhỏ, nhưng chúng mang cả một ngôi nhà. "
        "Câu hỏi là: làm sao từ một bàn tay, em đọc ra được một quê hương?",
        ["Đọc chi tiết như đọc vật thật", "Bàn tay mẹ", "Bậc thềm", "Hai chi tiết gặp nhau"],
        kicker="Chặng bốn · Thông hiểu", progress=0.28, header_right="CÂU 8",
        narration=(
            "Câu tám hỏi: những chi tiết về bàn tay người mẹ và bậc thềm gợi cho em hiểu gì về tình cảm gia đình, "
            "quê nhà trong bài thơ. Bàn tay mẹ và bậc thềm là hai chi tiết nhỏ, nhưng chúng mang cả một ngôi nhà. "
            "Câu hỏi thật sự là: làm sao từ một bàn tay, em đọc ra được một quê hương? "
            "Trong chặng này, ta học cách đọc chi tiết như đọc một vật thật — có hình dạng, có tuổi, có mùi."
        ),
    ),
    question(
        "CÂU 8 · THÔNG HIỂU · 0,5 ĐIỂM",
        "Những chi tiết về bàn tay người mẹ và bậc thềm gợi cho em hiểu gì về tình cảm gia đình, "
        "quê nhà trong bài thơ?",
        "Thông hiểu", "0,5 điểm", "5 phút",
        sub="Hai chi tiết, hai ý. Mỗi ý cần: chỉ chi tiết → nói chi tiết ấy gợi gì → nối với tình cảm gia đình/quê nhà.",
        tag="ĐỌC HIỂU · CÂU 8/10", progress=0.282, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Những chi tiết về bàn tay người mẹ và bậc thềm gợi cho em hiểu gì về tình cảm gia đình, quê nhà "
            "trong bài thơ. Hai chi tiết, hai ý. Mỗi ý cần ba bước: chỉ chi tiết, nói chi tiết ấy gợi gì, "
            "rồi nối với tình cảm gia đình và quê nhà. Năm phút, và hãy viết thành đoạn văn, không phải gạch đầu dòng."
        ),
    ),
    explain(
        "**Bàn tay mẹ** — một chi tiết, ba lớp nghĩa",
        body=["Bài thơ chỉ nói về bàn tay mẹ trong hai chữ: **“bàn tay thơm đất”**. Nhưng hai chữ ấy mở ra ba lớp."],
        numbered=[
            "**Lớp hình ảnh:** bàn tay làm việc với đất — hong hoa, chăm vườn, lau dọn. Đó là bàn tay lao động, không phải bàn tay trang điểm.",
            "**Lớp thời gian:** “đi qua tháng ngày” — bàn tay ấy đã làm việc suốt một đời, lặng lẽ, không ai ghi lại.",
            "**Lớp tình cảm:** “thơm” — mùi đất được gọi là thơm. Đây là cách người con nói: mẹ tôi đẹp, mẹ tôi quý, công việc của mẹ tôi đáng trân trọng.",
        ],
        callout={"label": "Câu chốt cho bàn tay mẹ",
                 "text": "“Bàn tay thơm đất” biến lao động bình thường thành một điều thiêng liêng: tình mẹ không nói bằng lời, "
                         "mà bằng những việc nhỏ làm đi làm lại suốt một đời."},
        aside={"label": "Từ khóa", "bullets": [
            "Lao động lặng lẽ",
            "Thời gian dài",
            "Thơm = trân trọng",
            "Tình mẹ không lời"]},
        kicker="Chi tiết 1", progress=0.284, header_right="BÀN TAY MẸ",
        narration=(
            "Bàn tay mẹ — một chi tiết, ba lớp nghĩa. Bài thơ chỉ nói về bàn tay mẹ trong hai chữ: bàn tay thơm đất. "
            "Nhưng hai chữ ấy mở ra ba lớp. Lớp hình ảnh: bàn tay làm việc với đất — hong hoa, chăm vườn, lau dọn. "
            "Đó là bàn tay lao động, không phải bàn tay trang điểm. Lớp thời gian: đi qua tháng ngày — bàn tay ấy đã làm việc "
            "suốt một đời, lặng lẽ, không ai ghi lại. Lớp tình cảm: thơm — mùi đất được gọi là thơm. "
            "Đây là cách người con nói: mẹ tôi đẹp, mẹ tôi quý, công việc của mẹ tôi đáng trân trọng. "
            "Câu chốt: bàn tay thơm đất biến lao động bình thường thành một điều thiêng liêng — tình mẹ không nói bằng lời, "
            "mà bằng những việc nhỏ làm đi làm lại suốt một đời."
        ),
    ),
    explain(
        "**Bậc thềm** — chỗ bước vào, chỗ dừng lại",
        body=["Bậc thềm xuất hiện hai lần: “còn đọng phù sa” và trong chính nhan đề bài thơ. Đây không phải chi tiết trang trí — "
              "nó là **ngưỡng cửa** giữa ngoài và trong, giữa đi và về."],
        numbered=[
            "**Phù sa trên thềm:** đất theo nước mưa về đây — dấu vết của một vùng quê, của sông, của mùa.",
            "**Dấu chân mở lối xa:** thềm là nơi có người đã đi qua; đi xa, nhưng vẫn để lại dấu.",
            "**Thềm sau mưa:** vừa ướt, vừa sạch — một khởi đầu, một sự gột rửa.",
            "→ Bậc thềm là nơi quê nhà hiện ra cụ thể nhất: có đất, có người, có nhớ.",
        ],
        callout={"label": "Câu chốt cho bậc thềm",
                 "text": "“Bậc thềm” biến nỗi nhớ thành một chỗ có thể đứng lên: nhớ quê không phải nhớ một ý niệm, "
                         "mà nhớ một bậc đá còn ướt, còn đất, còn dấu chân người."},
        aside={"label": "Vì sao chọn thềm?", "bullets": [
            "Nó ở giữa nhà và ngõ.",
            "Nó chịu mưa, chịu nắng đầu tiên.",
            "Nó là nơi người ta ngồi chờ, ngồi nhớ."]},
        kicker="Chi tiết 2", progress=0.286, header_right="BẬC THỀM",
        narration=(
            "Bậc thềm — chỗ bước vào, chỗ dừng lại. Bậc thềm xuất hiện hai lần: còn đọng phù sa, và trong chính nhan đề bài thơ. "
            "Đây không phải chi tiết trang trí; nó là ngưỡng cửa giữa ngoài và trong, giữa đi và về. "
            "Phù sa trên thềm: đất theo nước mưa về đây, là dấu vết của một vùng quê, của sông, của mùa. "
            "Dấu chân mở lối xa: thềm là nơi có người đã đi qua; đi xa, nhưng vẫn để lại dấu. "
            "Thềm sau mưa: vừa ướt, vừa sạch — một khởi đầu, một sự gột rửa. "
            "Bậc thềm là nơi quê nhà hiện ra cụ thể nhất: có đất, có người, có nhớ."
        ),
    ),
    compare(
        "Hai chi tiết, hai kiểu gợi",
        [{"h": "Bàn tay mẹ", "sub": "Gợi tình mẹ, gợi thời gian",
          "accent": (166, 64, 43),
          "items": ["Hình ảnh: bàn tay làm việc với đất.", "Thời gian: đi qua tháng ngày.", "Tình cảm: thơm — trân trọng."]},
         {"h": "Bậc thềm", "sub": "Gợi quê nhà, gợi nỗi nhớ",
          "accent": (91, 107, 120),
          "items": ["Hình ảnh: thềm còn đọng phù sa.", "Không gian: ngưỡng cửa, lối đi.", "Tình cảm: dấu chân ai — nhớ người đi."]}],
        note="Hai chi tiết không tách rời: bàn tay mẹ làm nên ngôi nhà, bậc thềm là nơi ngôi nhà gặp quê. Gộp lại, ta có một gia đình đứng trong một miền quê.",
        compact=True, size=26, kicker="Đặt cạnh nhau", progress=0.288, header_right="HAI CHI TIẾT",
        narration=(
            "Hai chi tiết, hai kiểu gợi. Bàn tay mẹ gợi tình mẹ và thời gian: bàn tay làm việc với đất, đi qua tháng ngày, "
            "thơm là trân trọng. Bậc thềm gợi quê nhà và nỗi nhớ: thềm còn đọng phù sa, là ngưỡng cửa, lối đi, "
            "và dấu chân ai là nhớ người đi. Hai chi tiết không tách rời: bàn tay mẹ làm nên ngôi nhà, "
            "bậc thềm là nơi ngôi nhà gặp quê. Gộp lại, ta có một gia đình đứng trong một miền quê."
        ),
    ),
    steps(
        "Dàn ý 5 câu, hai chi tiết, một kết luận",
        [{"t": "Mở", "d": "“Hai chi tiết bàn tay mẹ và bậc thềm là hai điểm neo của tình cảm gia đình, quê nhà.”", "tag": "1 câu"},
         {"t": "Bàn tay mẹ", "d": "“Bàn tay thơm đất — lao động lặng lẽ suốt tháng ngày; chữ ‘thơm’ là sự trân trọng.”", "tag": "1–2 câu"},
         {"t": "Bậc thềm", "d": "“Bậc thềm đọng phù sa — quê nhà cụ thể; dấu chân mở lối xa — nhớ người đã đi.”", "tag": "1–2 câu"},
         {"t": "Kết", "d": "“Hai chi tiết gặp nhau ở một điểm: yêu quê là yêu những gì nhỏ, cũ, còn ấm hơi người.”", "tag": "1 câu"}],
        note="Đây là khuôn trả lời cho mọi câu hỏi dạng “chi tiết X gợi điều gì”: chỉ chi tiết → giải nghĩa → nối tình cảm.",
        note_label="Khuôn dùng lại", progress=0.29, header_right="DÀN Ý",
        narration=(
            "Dàn ý năm câu, hai chi tiết, một kết luận. Mở: hai chi tiết bàn tay mẹ và bậc thềm là hai điểm neo "
            "của tình cảm gia đình, quê nhà. Bàn tay mẹ: bàn tay thơm đất — lao động lặng lẽ suốt tháng ngày; "
            "chữ thơm là sự trân trọng. Bậc thềm: thềm đọng phù sa — quê nhà cụ thể; dấu chân mở lối xa — nhớ người đã đi. "
            "Kết: hai chi tiết gặp nhau ở một điểm — yêu quê là yêu những gì nhỏ, cũ, còn ấm hơi người. "
            "Đây là khuôn trả lời cho mọi câu hỏi dạng chi tiết X gợi điều gì: chỉ chi tiết, giải nghĩa, nối tình cảm."
        ),
    ),
    explain(
        "Bài mẫu — 6 câu, đủ ý, đủ cảm",
        body=["Hai chi tiết bàn tay mẹ và bậc thềm là hai điểm neo của tình cảm gia đình, quê nhà trong bài thơ. "
              "Bàn tay mẹ hiện lên qua chữ “thơm”: bàn tay làm việc với đất, hong hoa, chăm vườn, và “đi qua tháng ngày” — "
              "một đời lặng lẽ. Gọi bàn tay ấy là “thơm” là cách người con nói rằng mẹ đẹp, công việc của mẹ đáng trân trọng. "
              "Bậc thềm lại là chỗ quê nhà hiện ra cụ thể nhất: thềm còn đọng phù sa, như đất quê theo mưa về đây; "
              "dấu chân ai mở lối xa, như một người đã đi và để lại dấu. Đặt hai chi tiết cạnh nhau, ta thấy một gia đình "
              "đứng trong một miền quê: ngôi nhà có mẹ làm việc, có thềm đợi người về. Vì thế, yêu quê trong bài thơ này "
              "không phải yêu một ý niệm trừu tượng, mà là yêu những gì nhỏ, cũ, còn ấm hơi người."],
        kicker="Bài mẫu", progress=0.292, header_right="MẪU",
        narration=(
            "Bài mẫu, sáu câu. Hai chi tiết bàn tay mẹ và bậc thềm là hai điểm neo của tình cảm gia đình, quê nhà trong bài thơ. "
            "Bàn tay mẹ hiện lên qua chữ thơm: bàn tay làm việc với đất, hong hoa, chăm vườn, và đi qua tháng ngày — "
            "một đời lặng lẽ. Gọi bàn tay ấy là thơm là cách người con nói rằng mẹ đẹp, công việc của mẹ đáng trân trọng. "
            "Bậc thềm lại là chỗ quê nhà hiện ra cụ thể nhất: thềm còn đọng phù sa, như đất quê theo mưa về đây; "
            "dấu chân ai mở lối xa, như một người đã đi và để lại dấu. Đặt hai chi tiết cạnh nhau, ta thấy một gia đình "
            "đứng trong một miền quê: ngôi nhà có mẹ làm việc, có thềm đợi người về. Vì thế, yêu quê trong bài thơ này "
            "không phải yêu một ý niệm trừu tượng, mà là yêu những gì nhỏ, cũ, còn ấm hơi người."
        ),
        size=29,
    ),
    table(
        "Ba cách nói “gợi điều gì” — chọn cách đủ điểm",
        ["Cách nói", "Vì sao chưa đủ", "Cách nói đủ"],
        [["“Gợi tình mẫu tử thiêng liêng”", "Đúng nhưng chung, không bám chi tiết", "“Chữ ‘thơm’ cho thấy người con coi bàn tay lao động của mẹ là điều quý”"],
         ["“Gợi nỗi nhớ quê hương”", "Không chỉ ra chi tiết nào gợi", "“Phù sa trên thềm là đất quê theo mưa về, nên thềm thành nơi quê hiện ra”"],
         ["“Thể hiện tình cảm sâu sắc”", "Sáo, không kiểm chứng được", "“Hai chi tiết gặp nhau ở cái nhỏ, cũ, còn ấm hơi người”"]],
        colw=[0.26, 0.34, 0.4],
        kicker="Cách viết", progress=0.294, header_right="NÊN/TRÁNH",
        narration=(
            "Ba cách nói gợi điều gì, và cách nào đủ điểm. Cách một: gợi tình mẫu tử thiêng liêng — đúng nhưng chung, "
            "không bám chi tiết. Cách hai: gợi nỗi nhớ quê hương — không chỉ ra chi tiết nào gợi. "
            "Cách ba: thể hiện tình cảm sâu sắc — sáo, không kiểm chứng được. Cách nói đủ điểm luôn bám chi tiết: "
            "chữ thơm cho thấy người con coi bàn tay lao động của mẹ là điều quý; phù sa trên thềm là đất quê theo mưa về. "
            "Nguyên tắc: mỗi ý phải có một chi tiết làm chỗ dựa."
        ),
    ),
    quote(
        "“Bàn tay thơm đất đi qua tháng ngày” — một câu thơ, mà có cả một đời người và cả một miền quê.",
        "BẬC THỀM SAU MƯA · khổ 2",
        note="Câu 8 không hỏi em kể lại chi tiết. Nó hỏi em có nhìn ra điều gì đằng sau một bàn tay, một bậc thềm.",
        kicker="Chốt hạ", progress=0.296, header_right="CHỐT",
        narration=(
            "Bàn tay thơm đất đi qua tháng ngày — một câu thơ, mà có cả một đời người và cả một miền quê. "
            "Câu tám không hỏi em kể lại chi tiết; nó hỏi em có nhìn ra điều gì đằng sau một bàn tay, một bậc thềm. "
            "Hãy tự viết lại đoạn mẫu một lần, rồi so với năm bước trong dàn ý."
        ),
        size=44,
    ),
], summary="Câu 8: bàn tay mẹ và bậc thềm — hai lớp nghĩa, dàn ý 5 câu, bài mẫu.")
