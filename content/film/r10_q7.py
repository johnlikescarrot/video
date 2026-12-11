"""Câu 7 — phân tích tác dụng của hình ảnh nhân hóa "Tiếng chim khâu nắng" (Thông hiểu)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q7", "Câu 7 · Thông hiểu (1)", 10, [
    divider(
        "10", "Câu 7 · Giá trị thẩm mĩ",
        "Từ câu này trở đi, đề không hỏi “có gì” mà hỏi “đẹp thế nào, có tác dụng gì”. "
        "Câu trả lời đúng là câu trả lời có **hai tầng**: hình ảnh và hiệu quả.",
        ["Từ “biết” sang “hiểu”", "Hai tầng của câu trả lời", "Dàn ý 4 bước", "Bài mẫu"],
        kicker="Chặng bốn · Thông hiểu", progress=0.24, header_right="CÂU 7",
        narration=(
            "Từ câu bảy trở đi, đề không còn hỏi có gì, mà hỏi đẹp thế nào và có tác dụng gì. "
            "Đây là chỗ ranh giới giữa biết và hiểu thể hiện rõ nhất, và cũng là chỗ nhiều bạn mất điểm vì trả lời "
            "như một câu nhận biết. Một câu trả lời thông hiểu cần hai tầng: tầng hình ảnh và tầng hiệu quả. "
            "Trong chặng này, ta tập viết đủ hai tầng trên một câu thơ đẹp nhất của bài."
        ),
    ),
    question(
        "CÂU 7 · THÔNG HIỂU · 0,5 ĐIỂM",
        "Phân tích tác dụng của hình ảnh nhân hóa “Tiếng chim khâu nắng” trong việc gợi tả không gian "
        "và cảm xúc của bài thơ.",
        "Thông hiểu", "0,5 điểm", "5 phút",
        sub="Đề đã gợi hai hướng: **không gian** và **cảm xúc**. Trả lời đủ hai hướng là đủ ý.",
        tag="ĐỌC HIỂU · CÂU 7/10", progress=0.242, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Phân tích tác dụng của hình ảnh nhân hóa Tiếng chim khâu nắng trong việc gợi tả không gian "
            "và cảm xúc của bài thơ. Hãy để ý: đề đã gợi hai hướng — không gian và cảm xúc. Trả lời đủ hai hướng là đủ ý. "
            "Năm phút cho câu này, và hãy viết thành một đoạn ngắn, không phải gạch đầu dòng."
        ),
    ),
    explain(
        "Giải mã hình ảnh trước khi phân tích",
        body=["Muốn phân tích tác dụng, trước hết phải **nhìn thấy** điều kỳ diệu trong cách nói. Câu thơ không nói "
              "“tiếng chim hót trong nắng”; nó nói tiếng chim **khâu nắng vào cây**. Ba từ ấy làm ba việc khác nhau."],
        numbered=[
            "**“Khâu”** — động từ của nghề may: chầm chậm, tỉ mỉ, từng mũi một. Tiếng chim thành người thợ.",
            "**“Nắng”** — chất liệu được khâu, một thứ mềm, ấm, có thể “đính” vào vật khác.",
            "**“Vào cây”** — chỗ nhận: cả cây như được “đính” nắng lên, từng mảng, từng kẽ lá.",
            "→ Kết quả: tiếng chim không còn là âm thanh; nó thành **hành động có bàn tay**, biến nắng thành sợi chỉ, biến cây thành tấm vải.",
        ],
        callout={"label": "Phép thử của người viết",
                 "text": "Nếu bỏ chữ “khâu” và thay bằng “hót”, câu thơ mất gì? Mất đúng cái hay: sự tỉ mỉ, "
                         "sự ấm áp, sự sống động có chủ đích. Trả lời được câu này là em đã hiểu tác dụng."},
        aside={"label": "Từ khóa nên dùng", "bullets": [
            "Tỉ mỉ, chầm chậm",
            "Ấm áp, sinh động",
            "Hữu hình hóa cái vô hình",
            "Đánh thức giác quan"]},
        kicker="Giải mã", progress=0.244, header_right="BA TỪ",
        narration=(
            "Muốn phân tích tác dụng, trước hết phải nhìn thấy điều kỳ diệu trong cách nói. Câu thơ không nói tiếng chim hót trong nắng; "
            "nó nói tiếng chim khâu nắng vào cây. Ba từ ấy làm ba việc khác nhau. Khâu là động từ của nghề may: chầm chậm, tỉ mỉ, "
            "từng mũi một — tiếng chim thành người thợ. Nắng là chất liệu được khâu, một thứ mềm, ấm, có thể đính vào vật khác. "
            "Vào cây là chỗ nhận: cả cây như được đính nắng lên, từng mảng, từng kẽ lá. "
            "Kết quả: tiếng chim không còn là âm thanh; nó thành hành động có bàn tay, biến nắng thành sợi chỉ, biến cây thành tấm vải. "
            "Phép thử của người viết: nếu bỏ chữ khâu và thay bằng chữ hót, câu thơ mất gì? Mất đúng cái hay: sự tỉ mỉ, "
            "sự ấm áp, sự sống động có chủ đích."
        ),
    ),
    explain(
        "Tầng 1 — tác dụng với **không gian**",
        body=["Câu thơ dựng một không gian sau mưa, buổi sáng, trong vườn. Nhưng nó không tả bằng màu hay bằng hình, "
              "mà bằng **cách ánh sáng được xếp vào cây** — qua âm thanh và động tác may."],
        bullets=[
            "Không gian **hữu hình**: nắng trở thành sợi chỉ, cây trở thành tấm vải — người đọc “thấy” được ánh sáng đang được đính lên lá.",
            "Không gian **có nhịp**: động tác khâu gợi nhịp chậm, đều — đúng nhịp một buổi sáng yên tĩnh sau mưa.",
            "Không gian **ấm**: nắng là thứ ấm, được “khâu” vào cây khiến cả khu vườn như được sưởi.",
            "Không gian **sống**: chim không hót cho vui; nó đang làm việc, làm khu vườn đẹp hơn từng chút.",
        ],
        callout={"label": "Câu chốt cho tầng 1",
                 "text": "“Hình ảnh nhân hóa khiến không gian sau mưa không còn là phông nền tĩnh — nó trở thành một "
                         "căn phòng đang được ai đó trang trí bằng nắng, vừa ấm vừa sống.”"},
        kicker="Tác dụng 1", progress=0.246, header_right="KHÔNG GIAN",
        narration=(
            "Tầng một, tác dụng với không gian. Câu thơ dựng một không gian sau mưa, buổi sáng, trong vườn. "
            "Nhưng nó không tả bằng màu hay bằng hình, mà bằng cách ánh sáng được xếp vào cây, qua âm thanh và động tác may. "
            "Không gian trở nên hữu hình: nắng thành sợi chỉ, cây thành tấm vải, người đọc thấy được ánh sáng đang được đính lên lá. "
            "Không gian có nhịp: động tác khâu gợi nhịp chậm, đều, đúng nhịp một buổi sáng yên tĩnh sau mưa. "
            "Không gian ấm: nắng được khâu vào cây khiến cả khu vườn như được sưởi. "
            "Và không gian sống: chim không hót cho vui, nó đang làm việc, làm khu vườn đẹp hơn từng chút. "
            "Câu chốt cho tầng một: hình ảnh nhân hóa khiến không gian sau mưa không còn là phông nền tĩnh — "
            "nó trở thành một căn phòng đang được ai đó trang trí bằng nắng."
        ),
    ),
    explain(
        "Tầng 2 — tác dụng với **cảm xúc**",
        body=["Câu thơ không chỉ tả cảnh. Nó tiết lộ cách người con **nhìn** cảnh: bằng con mắt của người biết ơn, "
              "nhìn thấy công việc lặng lẽ trong những điều bình thường."],
        bullets=[
            "**Tình yêu quê nhà**: chỉ người yêu khu vườn của mình mới nghe ra tiếng chim đang “làm việc”.",
            "**Sự nâng niu cái nhỏ bé**: một tiếng chim, một sợi nắng — những thứ nhỏ được nhìn bằng sự trìu mến.",
            "**Niềm tin vào sự sống**: sau mưa, mọi thứ không ngủ yên mà đang được chăm sóc, đang lớn lên.",
            "**Tâm hồn người con**: dịu dàng, tinh tế, biết nhận ra vẻ đẹp ẩn trong việc bình thường.",
        ],
        callout={"label": "Câu chốt cho tầng 2",
                 "text": "“Cảm xúc nâng lên từ cái nhìn: người con nhìn buổi sáng như nhìn một người thợ lặng lẽ, "
                         "và qua đó bộc lộ một tâm hồn biết ơn, biết yêu những điều nhỏ.”"},
        kicker="Tác dụng 2", progress=0.248, header_right="CẢM XÚC",
        narration=(
            "Tầng hai, tác dụng với cảm xúc. Câu thơ không chỉ tả cảnh; nó tiết lộ cách người con nhìn cảnh: "
            "bằng con mắt của người biết ơn, nhìn thấy công việc lặng lẽ trong những điều bình thường. "
            "Tình yêu quê nhà: chỉ người yêu khu vườn của mình mới nghe ra tiếng chim đang làm việc. "
            "Sự nâng niu cái nhỏ bé: một tiếng chim, một sợi nắng — những thứ nhỏ được nhìn bằng sự trìu mến. "
            "Niềm tin vào sự sống: sau mưa, mọi thứ không ngủ yên mà đang được chăm sóc, đang lớn lên. "
            "Và tâm hồn người con: dịu dàng, tinh tế, biết nhận ra vẻ đẹp ẩn trong việc bình thường. "
            "Câu chốt: cảm xúc nâng lên từ cái nhìn — người con nhìn buổi sáng như nhìn một người thợ lặng lẽ."
        ),
    ),
    steps(
        "Dàn ý 4 bước cho một câu thông hiểu",
        [{"t": "Chỉ ra hình ảnh", "d": "“Câu thơ nhân hóa tiếng chim qua động từ ‘khâu’…”", "tag": "1 câu"},
         {"t": "Giải mã cách nói", "d": "“…biến tiếng chim thành người thợ may, nắng thành sợi chỉ, cây thành tấm vải…”", "tag": "1–2 câu"},
         {"t": "Nói tác dụng — không gian", "d": "“…khiến không gian sau mưa hữu hình, có nhịp, ấm và sống…”", "tag": "1–2 câu"},
         {"t": "Nói tác dụng — cảm xúc", "d": "“…và bộc lộ tâm hồn biết ơn, nâng niu của người con trước quê nhà.”", "tag": "1 câu"}],
        note="Bốn bước, khoảng 5–7 câu. Đây chính là khuôn em dùng lại cho câu 8 và câu 9.",
        note_label="Khuôn dùng lại", progress=0.25, header_right="DÀN Ý",
        narration=(
            "Dàn ý bốn bước cho một câu thông hiểu. Bước một, chỉ ra hình ảnh: câu thơ nhân hóa tiếng chim qua động từ khâu. "
            "Bước hai, giải mã cách nói: biến tiếng chim thành người thợ may, nắng thành sợi chỉ, cây thành tấm vải. "
            "Bước ba, nói tác dụng với không gian: khiến không gian sau mưa hữu hình, có nhịp, ấm và sống. "
            "Bước bốn, nói tác dụng với cảm xúc: bộc lộ tâm hồn biết ơn, nâng niu của người con trước quê nhà. "
            "Bốn bước, khoảng năm đến bảy câu. Đây chính là khuôn em dùng lại cho câu tám và câu chín."
        ),
    ),
    explain(
        "Bài mẫu ngắn — 6 câu, đủ 0,5 điểm",
        body=["Câu thơ nhân hóa tiếng chim qua động từ “khâu”, biến tiếng chim thành một người thợ may tỉ mỉ, "
              "biến nắng thành sợi chỉ và cây thành tấm vải. Nhờ đó, không gian sau mưa trở nên hữu hình: người đọc "
              "như nhìn thấy ánh nắng đang được đính dần lên từng kẽ lá. Động tác khâu còn đem lại nhịp chậm, đều, "
              "đúng cái nhịp yên tĩnh của một buổi sáng sau mưa. Về cảm xúc, hình ảnh này cho thấy người con nhìn "
              "quê nhà bằng con mắt biết ơn, nhận ra công việc lặng lẽ trong những điều bình thường. "
              "Qua một tiếng chim, một sợi nắng, bài thơ bộc lộ tâm hồn dịu dàng, nâng niu cái nhỏ bé — "
              "và chính tâm hồn ấy làm nên vẻ đẹp của cả bài thơ."],
        aside={"label": "Tự chấm", "bullets": [
            "Có chỉ ra hình ảnh? (+1)",
            "Có giải mã cách nói? (+1)",
            "Có tác dụng không gian? (+1)",
            "Có tác dụng cảm xúc? (+1)",
            "Có câu chốt? (+1)"]},
        kicker="Bài mẫu", progress=0.252, header_right="MẪU",
        narration=(
            "Bài mẫu, sáu câu, đủ nửa điểm. Câu thơ nhân hóa tiếng chim qua động từ khâu, biến tiếng chim thành một người thợ may tỉ mỉ, "
            "biến nắng thành sợi chỉ và cây thành tấm vải. Nhờ đó, không gian sau mưa trở nên hữu hình: "
            "người đọc như nhìn thấy ánh nắng đang được đính dần lên từng kẽ lá. Động tác khâu còn đem lại nhịp chậm, đều, "
            "đúng cái nhịp yên tĩnh của một buổi sáng sau mưa. Về cảm xúc, hình ảnh này cho thấy người con nhìn quê nhà "
            "bằng con mắt biết ơn, nhận ra công việc lặng lẽ trong những điều bình thường. Qua một tiếng chim, một sợi nắng, "
            "bài thơ bộc lộ tâm hồn dịu dàng, nâng niu cái nhỏ bé — và chính tâm hồn ấy làm nên vẻ đẹp của cả bài thơ."
        ),
        size=28,
    ),
    table(
        "Câu 7 mất điểm ở đâu?",
        ["Lỗi", "Dấu hiệu", "Sửa"],
        [["Chỉ gọi tên biện pháp", "“Câu thơ dùng nhân hóa” rồi hết", "Thêm 3 câu: giải mã, không gian, cảm xúc"],
         ["Kể lại cảnh", "“Buổi sáng chim hót trong nắng rất đẹp”", "Nói cơ chế: tiếng chim thành người thợ"],
         ["Bỏ một hướng của đề", "Chỉ nói cảm xúc, không nói không gian", "Đề gợi hai hướng — trả lời đủ hai"],
         ["Không có câu chốt", "Đoạn văn dừng giữa chừng", "Kết bằng một câu khẳng định giá trị"]],
        colw=[0.26, 0.36, 0.38],
        kicker="Sửa lỗi", progress=0.256, header_right="SỬA LỖI",
        narration=(
            "Câu bảy mất điểm ở bốn chỗ. Một, chỉ gọi tên biện pháp rồi hết — cần thêm ba câu: giải mã, không gian, cảm xúc. "
            "Hai, kể lại cảnh thay vì phân tích cơ chế. Ba, bỏ một hướng của đề — chỉ nói cảm xúc mà không nói không gian. "
            "Bốn, không có câu chốt, đoạn văn dừng giữa chừng. Mỗi lỗi đều nhỏ, nhưng cộng lại đủ để câu trả lời "
            "rơi từ nửa điểm xuống một phần tư điểm."
        ),
    ),
    quote(
        "Phân tích tác dụng là trả lời câu hỏi: nếu tác giả **không viết như vậy** mà viết theo cách thường, ta mất gì?",
        "NGUYÊN TẮC THÔNG HIỂU",
        note="Câu hỏi ấy luôn cho em một câu trả lời cụ thể — và cụ thể là thứ người chấm tìm.",
        kicker="Chốt hạ", progress=0.26, header_right="CHỐT",
        narration=(
            "Phân tích tác dụng là trả lời câu hỏi: nếu tác giả không viết như vậy mà viết theo cách thường, ta mất gì? "
            "Câu hỏi ấy luôn cho em một câu trả lời cụ thể — và cụ thể là thứ người chấm tìm. "
            "Hãy thử ngay với câu thơ này: thay khâu bằng hót, và tự nói xem em mất gì."
        ),
        size=46,
    ),
], summary="Câu 7: tác dụng nhân hóa — hai tầng không gian và cảm xúc, dàn ý 4 bước, bài mẫu.")
