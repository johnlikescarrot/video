"""Câu 2 — nhân vật trữ tình và đối tượng trữ tình (Nhận biết, 0,5 điểm)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q2", "Câu 2 · Nhân vật trữ tình", 5, [
    divider(
        "05", "Câu 2 · Nhân vật trữ tình",
        "Một bài thơ có người nói và người được nói tới. Gọi đúng hai cái tên ấy là lấy trọn câu hai.",
        ["Phân biệt người nói và người nghe", "Tìm dấu vết trong bài", "Câu trả lời chuẩn", "Vì sao dễ nhầm"],
        kicker="Chặng ba · Nhận biết", progress=0.1, header_right="CÂU 2",
        narration=(
            "Câu hai hỏi về nhân vật trữ tình và đối tượng trữ tình. Nghe thì có vẻ lý thuyết, nhưng thực chất rất cụ thể: "
            "bài thơ có một người đang nói — đó là nhân vật trữ tình; và người ấy đang hướng tới ai hoặc cái gì — đó là đối tượng trữ tình. "
            "Trong chặng này, ta học cách tìm hai cái tên ấy bằng dấu vết trong chính văn bản, "
            "để không phải đoán."
        ),
    ),
    question(
        "CÂU 2 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Xác định nhân vật trữ tình và đối tượng được hướng tới trong bài thơ.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Hai cái tên, hai nửa điểm. Nếu bài thơ dùng đại từ “con”, hãy tìm xem “con” đang nói với ai.",
        tag="ĐỌC HIỂU · CÂU 2/10", progress=0.102, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Xác định nhân vật trữ tình và đối tượng được hướng tới trong bài thơ. "
            "Hai cái tên, hai nửa điểm. Một mẹo rất nhanh: nếu bài thơ dùng đại từ con, hãy tìm xem con đang nói với ai — "
            "người nghe ấy chính là đối tượng trữ tình. Trong bài này, từ con xuất hiện ở khổ ba, và cả bài thơ "
            "như một lời nhắn gửi về phía mẹ và quê nhà."
        ),
    ),
    explain(
        "Nhân vật trữ tình là **người con** — dấu vết nằm ở đâu?",
        body=["Nhân vật trữ tình không phải tác giả ngoài đời, mà là **cái tôi đang lên tiếng trong bài thơ**. "
              "Ở đây, người ấy xưng “con”, quan sát mẹ, nghe ngõ nhỏ, và tự nhủ mình ở khổ cuối."],
        bullets=[
            "Đại từ **“con”** ở khổ 3: “Con nghe ngõ nhỏ đầy mây” — người nói tự xưng, tự nhận mình là con.",
            "Cách nhìn **hướng về mẹ**: bàn tay mẹ, nhánh hương hoa, bậc thềm — người nói đứng ở vị trí người con nhìn mẹ.",
            "Lời **tự nhủ** ở khổ cuối: “Xin gìn một hạt bình an trong lòng” — chủ thể của mong ước là chính người con.",
            "Giọng điệu **êm, kính, nhớ** — giọng của người con, không phải giọng người ngoài quan sát.",
        ],
        callout={"label": "Phân biệt tác giả và nhân vật trữ tình",
                 "text": "Tác giả là người viết bài thơ. Nhân vật trữ tình là **người đang nói trong bài thơ**. "
                         "Trong bài này, người ấy xưng “con” và hướng về mẹ — đó là căn cứ, không phải phỏng đoán."},
        aside={"label": "Dấu vết cần chỉ", "bullets": [
            "Đại từ xưng hô: con.",
            "Động từ nội tâm: nghe, xin.",
            "Đối tượng được nhìn: mẹ, bàn tay, bậc thềm."]},
        kicker="Cách tìm", progress=0.104, header_right="NHÂN VẬT",
        narration=(
            "Nhân vật trữ tình ở đây là người con. Không phải tác giả ngoài đời, mà là cái tôi đang lên tiếng trong bài thơ. "
            "Dấu vết thứ nhất: đại từ con ở khổ ba — con nghe ngõ nhỏ đầy mây. Dấu vết thứ hai: cách nhìn hướng về mẹ, "
            "qua bàn tay mẹ, nhánh hương hoa, bậc thềm. Dấu vết thứ ba: lời tự nhủ ở khổ cuối — xin gìn một hạt bình an trong lòng — "
            "chủ thể của mong ước ấy chính là người con. Và dấu vết thứ tư là giọng điệu: êm, kính, nhớ. "
            "Đó là giọng của người con, không phải giọng người ngoài quan sát."
        ),
    ),
    explain(
        "Đối tượng trữ tình là **mẹ và quê nhà**",
        body=["Đối tượng trữ tình là điều mà nhân vật trữ tình hướng tới: có thể là một người, một nơi, "
              "hoặc một trạng thái. Trong bài, cái hướng tới ấy là **người mẹ gắn với bậc thềm, ngõ nhỏ, quê nhà**."],
        numbered=[
            "**Trực tiếp là mẹ:** khổ 2 đặt mẹ ở trung tâm — “Mẹ hong một nhánh hương hoa”, “bàn tay thơm đất”.",
            "**Gián tiếp là quê nhà:** bậc thềm, ngõ nhỏ, cây trước nhà — những chi tiết chỉ có ở một nơi cụ thể.",
            "**Xa hơn là sự bình an:** lời nhắn cuối khổ cuối mở rộng đối tượng từ mẹ sang một trạng thái tâm hồn.",
        ],
        callout={"label": "Nên viết thế nào",
                 "text": "“Nhân vật trữ tình là người con; đối tượng hướng tới là người mẹ và quê nhà, "
                         "thể hiện ở các chi tiết bàn tay mẹ, bậc thềm, ngõ nhỏ.” Một câu, đủ hai ý, đủ điểm."},
        aside={"label": "Đừng viết", "bullets": [
            "“Nhân vật trữ tình là tác giả” — sai bản chất.",
            "“Đối tượng là thiên nhiên” — bỏ mất mẹ, mất nửa điểm.",
            "Kể lại cả bài thơ — thừa, không thêm điểm."]},
        kicker="Cách tìm", progress=0.106, header_right="ĐỐI TƯỢNG",
        narration=(
            "Đối tượng trữ tình là điều mà nhân vật trữ tình hướng tới. Trong bài, đó là người mẹ gắn với bậc thềm, ngõ nhỏ, quê nhà. "
            "Trực tiếp nhất là mẹ: khổ hai đặt mẹ ở trung tâm với nhánh hương hoa và bàn tay thơm đất. "
            "Gián tiếp là quê nhà: bậc thềm, ngõ nhỏ, cây trước nhà — những chi tiết chỉ có ở một nơi cụ thể. "
            "Xa hơn là sự bình an: lời nhắn cuối bài mở rộng đối tượng từ mẹ sang một trạng thái tâm hồn. "
            "Cách viết gọn nhất là: nhân vật trữ tình là người con; đối tượng hướng tới là người mẹ và quê nhà. "
            "Một câu, hai ý, đủ điểm."
        ),
    ),
    compare(
        "Ba cách trả lời — chỉ một cách đủ điểm",
        [{"h": "Sai bản chất", "accent": (166, 64, 43),
          "items": ["“Nhân vật trữ tình là tác giả Thanh Hải.”", "Lẫn tác giả với cái tôi trong thơ."]},
         {"h": "Thiếu một nửa", "accent": (194, 134, 47),
          "items": ["“Nhân vật trữ tình là người con.”", "Không nói đối tượng hướng tới là ai."]},
         {"h": "Đủ điểm", "accent": (110, 138, 107),
          "items": ["“Nhân vật trữ tình là người con; đối tượng hướng tới là người mẹ và quê nhà.”", "Có dẫn chứng: con, bàn tay mẹ, bậc thềm."]}],
        note="Câu trả lời đủ điểm chỉ cần một câu ghép hai vế — không cần đoạn văn.",
        compact=True, size=24, kicker="So sánh", progress=0.108, header_right="BA CÁCH",
        narration=(
            "Ba cách trả lời, chỉ một cách đủ điểm. Cách một sai bản chất: nhân vật trữ tình là tác giả — "
            "đây là lẫn tác giả với cái tôi trong thơ. Cách hai thiếu một nửa: chỉ nói nhân vật trữ tình là người con mà không nói "
            "đối tượng hướng tới là ai. Cách ba đủ điểm: một câu ghép hai vế — nhân vật trữ tình là người con, "
            "đối tượng hướng tới là người mẹ và quê nhà — kèm dẫn chứng con, bàn tay mẹ, bậc thềm. "
            "Câu trả lời đủ điểm chỉ cần một câu, không cần đoạn văn."
        ),
    ),
    table(
        "Từ vựng phải dùng đúng",
        ["Thuật ngữ", "Nghĩa", "Trong bài này"],
        [["Nhân vật trữ tình", "Cái tôi đang lên tiếng trong bài thơ", "Người con (xưng “con”)"],
         ["Đối tượng trữ tình", "Điều mà cái tôi ấy hướng tới", "Mẹ, quê nhà, sự bình an"],
         ["Tác giả", "Người viết bài thơ", "Không trả lời thay nhân vật trữ tình"]],
        colw=[0.24, 0.4, 0.36],
        kicker="Thuật ngữ", progress=0.11, header_right="TỪ VỰNG",
        narration=(
            "Ba thuật ngữ phải dùng đúng. Nhân vật trữ tình là cái tôi đang lên tiếng trong bài thơ — ở đây là người con xưng con. "
            "Đối tượng trữ tình là điều mà cái tôi ấy hướng tới — ở đây là mẹ, quê nhà và sự bình an. "
            "Tác giả là người viết bài thơ, và tác giả không trả lời thay nhân vật trữ tình. "
            "Ba khái niệm này khác nhau, và đề chỉ hỏi hai khái niệm đầu."
        ),
    ),
    quote(
        "“Con nghe ngõ nhỏ đầy mây” — một chữ “con” nhỏ, nhưng nó xác định ai đang nói trong cả bài thơ.",
        "BẬC THỀM SAU MƯA · khổ 3",
        note="Khi tìm nhân vật trữ tình, hãy tìm đại từ xưng hô trước tiên. Đó là dấu vết rõ nhất và nhanh nhất.",
        kicker="Chốt hạ", progress=0.112, header_right="CHỐT",
        narration=(
            "Con nghe ngõ nhỏ đầy mây — một chữ con nhỏ, nhưng nó xác định ai đang nói trong cả bài thơ. "
            "Khi tìm nhân vật trữ tình, hãy tìm đại từ xưng hô trước tiên; đó là dấu vết rõ nhất và nhanh nhất. "
            "Câu hai kết thúc ở đây. Hãy tự viết lại câu trả lời mẫu một lần, và kiểm tra xem em đã nói đủ hai vế chưa."
        ),
        size=48,
    ),
], summary="Câu 2: nhân vật trữ tình (người con) và đối tượng (mẹ, quê nhà).")
