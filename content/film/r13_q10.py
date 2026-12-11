"""Câu 10 — bài học và liên hệ từ "Xin gìn một hạt bình an" (Vận dụng, 1,0 điểm)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q10", "Câu 10 · Vận dụng", 13, [
    divider(
        "13", "Câu 10 · Vận dụng",
        "Câu hỏi duy nhất của phần đọc hiểu cho phép em nói **ý của mình** — và đó cũng là câu dễ viết chung chung nhất. "
        "Cách tránh chung chung: gắn một bài học với một câu chuyện có thật.",
        ["Cấu trúc 3 phần", "Bài học mẫu", "Liên hệ an toàn", "Ba lỗi làm mất điểm"],
        kicker="Chặng năm · Vận dụng", progress=0.34, header_right="CÂU 10",
        narration=(
            "Câu mười là câu hỏi duy nhất của phần đọc hiểu cho phép em nói ý của mình. Và đó cũng là câu dễ viết chung chung nhất. "
            "Đề yêu cầu: từ lời nhắn xin gìn một hạt bình an trong lòng, hãy rút ra một bài học có ý nghĩa với em "
            "và liên hệ với một trải nghiệm hoặc tác phẩm thơ đã học, trình bày khoảng năm đến bảy câu. "
            "Cách tránh chung chung rất rõ: gắn một bài học với một câu chuyện có thật. Trong chặng này, ta làm việc đó ba lần."
        ),
    ),
    question(
        "CÂU 10 · VẬN DỤNG · 1,0 ĐIỂM",
        "Từ lời nhắn “Xin gìn một hạt bình an trong lòng”, hãy rút ra một bài học có ý nghĩa với em "
        "và liên hệ với một trải nghiệm hoặc tác phẩm thơ đã học. Trình bày khoảng 5–7 câu.",
        "Vận dụng", "1,0 điểm", "8 phút",
        sub="Ba phần: **bài học** + **liên hệ** + **khẳng định lại**. Liên hệ có thể là trải nghiệm của em hoặc một bài thơ đã học.",
        tag="ĐỌC HIỂU · CÂU 10/10", progress=0.342, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Từ lời nhắn Xin gìn một hạt bình an trong lòng, hãy rút ra một bài học có ý nghĩa với em "
            "và liên hệ với một trải nghiệm hoặc tác phẩm thơ đã học. Trình bày khoảng năm đến bảy câu. "
            "Ba phần: bài học, liên hệ, khẳng định lại. Liên hệ có thể là trải nghiệm của em hoặc một bài thơ đã học — "
            "nhưng nếu chọn trải nghiệm thật, bài viết sẽ có sức nặng hơn. Tám phút cho câu này, và đừng quên giới hạn "
            "năm đến bảy câu: viết dài quá sẽ loãng."
        ),
    ),
    explain(
        "Giải mã lời nhắn trước khi rút bài học",
        body=["“Xin gìn một hạt bình an trong lòng” có ba từ quan trọng. Nếu bỏ qua từ nào, bài học của em sẽ lệch."],
        numbered=[
            "**“Gìn”** — giữ gìn bằng sự chủ động, bằng việc làm, không phải chỉ mong. Đây là từ đòi hỏi hành động.",
            "**“Hạt”** — một thứ rất nhỏ. Bình an không phải một đại dương, mà một hạt — nhỏ, dễ rơi, dễ mất.",
            "**“Trong lòng”** — chỗ giữ là bên trong, không phải bên ngoài. Không ai giữ hộ em được.",
        ],
        callout={"label": "Bài học tự nó hiện ra",
                 "text": "Ba từ ấy cộng lại cho một bài học rất cụ thể: **bình an là thứ nhỏ, dễ mất, và phải tự mình giữ bằng việc làm** — "
                         "không phải bằng cách chờ nó đến."},
        aside={"label": "Chọn hướng bài học", "bullets": [
            "Về cách sống chậm.",
            "Về việc giữ một thói quen tốt.",
            "Về việc không để điều nhỏ đánh mất mình.",
            "Về một người thân."]},
        kicker="Giải mã", progress=0.344, header_right="BA TỪ",
        narration=(
            "Giải mã lời nhắn trước khi rút bài học. Xin gìn một hạt bình an trong lòng có ba từ quan trọng. "
            "Gìn — giữ gìn bằng sự chủ động, bằng việc làm, không phải chỉ mong; đây là từ đòi hỏi hành động. "
            "Hạt — một thứ rất nhỏ; bình an không phải một đại dương, mà một hạt, nhỏ, dễ rơi, dễ mất. "
            "Trong lòng — chỗ giữ là bên trong, không phải bên ngoài; không ai giữ hộ em được. "
            "Ba từ ấy cộng lại cho một bài học rất cụ thể: bình an là thứ nhỏ, dễ mất, và phải tự mình giữ bằng việc làm — "
            "không phải bằng cách chờ nó đến."
        ),
    ),
    steps(
        "Cấu trúc 5–7 câu, chia giờ rõ ràng",
        [{"t": "Câu 1 · Nêu bài học", "d": "“Từ lời nhắn ấy, em rút ra rằng bình an là điều nhỏ, phải tự mình giữ lấy.”", "tag": "1 câu"},
         {"t": "Câu 2–3 · Lí giải ngắn", "d": "“Nó nhỏ nên dễ mất; nó ở trong lòng nên không ai giữ hộ em được.”", "tag": "2 câu"},
         {"t": "Câu 4–5 · Liên hệ", "d": "Một trải nghiệm cụ thể (kể bằng chi tiết) hoặc một bài thơ đã học (nêu điểm gần gũi).", "tag": "2 câu"},
         {"t": "Câu 6 · Khẳng định", "d": "“Vì thế, em giữ cho mình một việc nhỏ mỗi ngày — đó là cách em gìn hạt ấy.”", "tag": "1 câu"}],
        note="Ba phút cuối dùng để đọc lại và kiểm tra số câu. Nếu quá bảy câu, cắt phần lí giải — đừng cắt phần liên hệ.",
        note_label="Đếm câu", progress=0.346, header_right="CẤU TRÚC",
        narration=(
            "Cấu trúc năm đến bảy câu. Câu một nêu bài học: từ lời nhắn ấy, em rút ra rằng bình an là điều nhỏ, phải tự mình giữ lấy. "
            "Câu hai và ba lí giải ngắn: nó nhỏ nên dễ mất; nó ở trong lòng nên không ai giữ hộ em được. "
            "Câu bốn và năm liên hệ: một trải nghiệm cụ thể kể bằng chi tiết, hoặc một bài thơ đã học nêu điểm gần gũi. "
            "Câu sáu khẳng định: vì thế, em giữ cho mình một việc nhỏ mỗi ngày — đó là cách em gìn hạt ấy. "
            "Ba phút cuối dùng để đọc lại và đếm số câu. Nếu quá bảy câu, hãy cắt phần lí giải, đừng cắt phần liên hệ."
        ),
    ),
    explain(
        "Ba cách liên hệ — và cách nào an toàn nhất",
        body=["Liên hệ là phần khó nhất vì nó phụ thuộc vào vốn sống của em. Có ba cách, mỗi cách có một mức rủi ro khác nhau."],
        bullets=[
            "**Trải nghiệm cá nhân (rủi ro thấp, điểm cao):** một việc rất cụ thể — một buổi tối bỏ điện thoại để ngồi với bà, một lần giữ im lặng thay vì cãi lại mẹ.",
            "**Tác phẩm thơ đã học (rủi ro trung bình, điểm khá):** nêu một bài đã học, chỉ ra điểm gần gũi — ví dụ một bài thơ cũng nói về điều nhỏ bé trong đời sống.",
            "**Liên hệ chung chung (rủi ro cao, điểm thấp):** “trong cuộc sống hiện nay, nhiều bạn trẻ…” — không có chi tiết, không có em trong đó.",
        ],
        callout={"label": "Mẹo chọn liên hệ",
                 "text": "Hãy chọn trải nghiệm mà em có thể nhớ **một chi tiết**: một mùi, một tiếng, một câu nói. Chi tiết ấy là thứ khiến "
                         "câu trả lời có thật. Không có chi tiết, mọi liên hệ đều giống nhau."},
        aside={"label": "Nếu không có trải nghiệm", "bullets": [
            "Chọn một bài thơ trong Bài 2.",
            "Chỉ nêu một điểm gần gũi duy nhất.",
            "Không kể lại cả bài thơ."]},
        kicker="Liên hệ", progress=0.348, header_right="BA KIỂU",
        narration=(
            "Ba cách liên hệ, và cách nào an toàn nhất. Trải nghiệm cá nhân rủi ro thấp, điểm cao — một việc rất cụ thể, "
            "như một buổi tối bỏ điện thoại để ngồi với bà, hay một lần giữ im lặng thay vì cãi lại mẹ. "
            "Tác phẩm thơ đã học rủi ro trung bình, điểm khá — nêu một bài đã học và chỉ ra điểm gần gũi. "
            "Liên hệ chung chung rủi ro cao, điểm thấp — kiểu trong cuộc sống hiện nay, nhiều bạn trẻ — không có chi tiết, "
            "không có em trong đó. Mẹo chọn liên hệ: hãy chọn trải nghiệm mà em có thể nhớ một chi tiết — một mùi, một tiếng, "
            "một câu nói. Chi tiết ấy là thứ khiến câu trả lời có thật."
        ),
    ),
    explain(
        "Bài mẫu A — trải nghiệm cá nhân (6 câu)",
        body=["Từ lời nhắn “Xin gìn một hạt bình an trong lòng”, em hiểu rằng bình an không phải một điều lớn lao chờ sẵn, "
              "mà là một hạt nhỏ mình phải tự giữ mỗi ngày. Nó nhỏ, nên rất dễ rơi mất; nó ở trong lòng, nên không ai giữ hộ em được. "
              "Có lần, sau một tuần thi căng thẳng, em định dành cả buổi tối để lướt điện thoại cho “xả hơi”. "
              "Rồi em nhớ bà đang một mình ở quê, và em gọi cho bà mười lăm phút. Bà kể chuyện cây ổi sau nhà, "
              "giọng bà chậm và ấm, và em thấy lòng mình lắng lại như mặt nước sau mưa. Hóa ra, cái hạt bình an ấy "
              "không nằm trong điện thoại — nó nằm trong mười lăm phút em dành cho một người."],
        kicker="Bài mẫu A", progress=0.35, header_right="MẪU A",
        narration=(
            "Bài mẫu A, trải nghiệm cá nhân, sáu câu. Từ lời nhắn Xin gìn một hạt bình an trong lòng, em hiểu rằng bình an không phải "
            "một điều lớn lao chờ sẵn, mà là một hạt nhỏ mình phải tự giữ mỗi ngày. Nó nhỏ, nên rất dễ rơi mất; "
            "nó ở trong lòng, nên không ai giữ hộ em được. Có lần, sau một tuần thi căng thẳng, em định dành cả buổi tối "
            "để lướt điện thoại cho xả hơi. Rồi em nhớ bà đang một mình ở quê, và em gọi cho bà mười lăm phút. "
            "Bà kể chuyện cây ổi sau nhà, giọng bà chậm và ấm, và em thấy lòng mình lắng lại như mặt nước sau mưa. "
            "Hóa ra, cái hạt bình an ấy không nằm trong điện thoại — nó nằm trong mười lăm phút em dành cho một người."
        ),
        size=27,
    ),
    explain(
        "Bài mẫu B — liên hệ tác phẩm thơ (6 câu)",
        body=["Từ lời nhắn “Xin gìn một hạt bình an trong lòng”, em rút ra rằng những điều đáng giữ nhất thường rất nhỏ, "
              "và phải được giữ bằng sự chủ động. Điều này làm em nhớ tới một bài thơ đã học cũng nói về những điều nhỏ bé "
              "trong đời sống: ở đó, cái đẹp không đến từ những hình ảnh lớn lao, mà từ một việc làm lặng lẽ, "
              "một bàn tay, một bậc thềm quen thuộc. Hai bài thơ gặp nhau ở chỗ: cả hai đều tin rằng cái nhỏ có sức nặng riêng, "
              "và người đọc phải lắng lại mới nghe thấy. Vì thế, em học được một cách đọc: không tìm cái lớn, "
              "mà học cách nhìn kỹ cái nhỏ. Khi em làm được điều đó, mỗi ngày bình thường cũng có thể trở thành một hạt bình an."],
        kicker="Bài mẫu B", progress=0.352, header_right="MẪU B",
        narration=(
            "Bài mẫu B, liên hệ tác phẩm thơ, sáu câu. Từ lời nhắn Xin gìn một hạt bình an trong lòng, em rút ra rằng "
            "những điều đáng giữ nhất thường rất nhỏ, và phải được giữ bằng sự chủ động. Điều này làm em nhớ tới một bài thơ đã học "
            "cũng nói về những điều nhỏ bé trong đời sống: ở đó, cái đẹp không đến từ những hình ảnh lớn lao, mà từ một việc làm lặng lẽ, "
            "một bàn tay, một bậc thềm quen thuộc. Hai bài thơ gặp nhau ở chỗ: cả hai đều tin rằng cái nhỏ có sức nặng riêng, "
            "và người đọc phải lắng lại mới nghe thấy. Vì thế, em học được một cách đọc: không tìm cái lớn, mà học cách nhìn kỹ cái nhỏ. "
            "Khi em làm được điều đó, mỗi ngày bình thường cũng có thể trở thành một hạt bình an."
        ),
        size=27,
    ),
    table(
        "Ba lỗi làm mất điểm câu 10",
        ["Lỗi", "Ví dụ", "Sửa thế nào"],
        [["Bài học sáo", "“Em thấy cuộc sống thật đẹp và em sẽ yêu đời hơn.”", "Gắn với một việc làm cụ thể, một chi tiết nhỏ"],
         ["Liên hệ kể lể", "Kể lại cả câu chuyện tám dòng, không nói điểm gần gũi", "Chỉ hai câu: một chi tiết + một ý nối"],
         ["Quá số câu", "Viết mười hai câu, lạc sang câu 11", "Giới hạn 7 câu; cắt phần lí giải trước"]],
        colw=[0.24, 0.38, 0.38],
        kicker="Sửa lỗi", progress=0.354, header_right="SỬA LỖI",
        narration=(
            "Ba lỗi làm mất điểm câu mười. Một, bài học sáo, kiểu em thấy cuộc sống thật đẹp và em sẽ yêu đời hơn — "
            "hãy gắn với một việc làm cụ thể, một chi tiết nhỏ. Hai, liên hệ kể lể: kể lại cả câu chuyện tám dòng mà không nói điểm gần gũi — "
            "chỉ cần hai câu, một chi tiết và một ý nối. Ba, quá số câu: viết mười hai câu, lạc sang câu mười một — "
            "giới hạn bảy câu, và nếu cần cắt, hãy cắt phần lí giải trước."
        ),
    ),
    quote(
        "Bài học không nằm ở câu em viết. Nó nằm ở chi tiết em nhớ. Có chi tiết, câu văn tự có sức nặng.",
        "NGUYÊN TẮC VẬN DỤNG",
        note="Đọc lại hai bài mẫu: điều làm chúng khác nhau không phải ý, mà là chi tiết — “mười lăm phút gọi cho bà” và “một bậc thềm quen thuộc”.",
        kicker="Chốt hạ", progress=0.358, header_right="CHỐT",
        narration=(
            "Bài học không nằm ở câu em viết; nó nằm ở chi tiết em nhớ. Có chi tiết, câu văn tự có sức nặng. "
            "Đọc lại hai bài mẫu: điều làm chúng khác nhau không phải ý, mà là chi tiết — mười lăm phút gọi cho bà, "
            "và một bậc thềm quen thuộc. Hãy chọn một chi tiết của đời em, và viết sáu câu quanh nó."
        ),
        size=46,
    ),
], summary="Câu 10: bài học + liên hệ, cấu trúc 5–7 câu, hai bài mẫu, ba lỗi.")
