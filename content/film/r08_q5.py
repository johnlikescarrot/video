"""Câu 5 — biện pháp tu từ trong "Tiếng chim khâu nắng vào cây" (Nhận biết)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, question, quote, S, steps, table

REEL = Reel("q5", "Câu 5 · Biện pháp tu từ", 8, [
    divider(
        "08", "Câu 5 · Biện pháp tu từ",
        "“Tiếng chim khâu nắng vào cây” là câu thơ đẹp nhất bài — và cũng là câu bị gọi sai tên biện pháp nhiều nhất. "
        "Hãy học cách gọi đúng và chỉ đúng dấu hiệu.",
        ["Gọi tên biện pháp", "Chỉ dấu hiệu", "Vì sao không phải so sánh", "Câu trả lời mẫu"],
        kicker="Chặng ba · Nhận biết", progress=0.19, header_right="CÂU 5",
        narration=(
            "Câu năm yêu cầu chỉ ra một biện pháp tu từ trong câu thơ Tiếng chim khâu nắng vào cây trước nhà "
            "và nêu dấu hiệu nhận biết. Đây là câu thơ đẹp nhất bài, và cũng là câu bị gọi sai tên biện pháp nhiều nhất. "
            "Trong chặng này, ta học cách gọi đúng, chỉ đúng dấu hiệu, và hiểu vì sao đây không phải phép so sánh."
        ),
    ),
    question(
        "CÂU 5 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Chỉ ra một biện pháp tu từ trong câu thơ “Tiếng chim khâu nắng vào cây trước nhà” và nêu dấu hiệu nhận biết.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Hai phần: **tên biện pháp** + **dấu hiệu**. Dấu hiệu là chỗ chữ nghĩa “lệch” khỏi cách nói thông thường.",
        tag="ĐỌC HIỂU · CÂU 5/10", progress=0.192, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Chỉ ra một biện pháp tu từ trong câu thơ Tiếng chim khâu nắng vào cây trước nhà và nêu dấu hiệu nhận biết. "
            "Hai phần: tên biện pháp và dấu hiệu. Dấu hiệu là chỗ chữ nghĩa lệch khỏi cách nói thông thường. "
            "Trong câu thơ này, chỗ lệch nằm ở một động từ rất cụ thể."
        ),
    ),
    explain(
        "Đáp án: **nhân hóa** — dấu hiệu nằm ở động từ “khâu”",
        body=["Câu thơ dùng **nhân hóa**: trao cho tiếng chim một hành động của con người. Dấu hiệu nằm ở chữ “khâu” — "
              "một động từ chỉ việc làm của người thợ may, được đặt vào chủ thể là tiếng chim."],
        bullets=[
            "**Chủ thể:** “Tiếng chim” — một sự vật vô hình, không có tay, không biết may.",
            "**Hành động:** “khâu” — động từ chỉ việc làm của con người.",
            "→ Ghép lại: sự vật được trao hành động của người — đó chính là **nhân hóa**.",
            "**Tác dụng (nếu cần):** làm tiếng chim trở nên có bàn tay, có ý thức, đang “may” ánh nắng vào cây — khiến buổi sáng sau mưa sống động, ấm áp.",
        ],
        callout={"label": "Cách gọi tên nhanh",
                 "text": "Nhìn xem **ai đang làm gì**. Nếu một vật vô tri làm việc của người (khâu, hong, khép cửa, mở lối), "
                         "đó là nhân hóa. Cả bài thơ này có bốn phép nhân hóa như vậy."},
        aside={"label": "Đừng gọi sai", "bullets": [
            "Không phải so sánh — không có từ “như”, “bằng”.",
            "Không phải ẩn dụ chuyển đổi cảm giác — không đổi giác quan.",
            "Không phải điệp ngữ — không lặp từ.",
            "Không phải đảo ngữ — trật tự câu bình thường."],
            "accent": (166, 64, 43)},
        kicker="Đáp án", progress=0.194, header_right="NHÂN HÓA",
        narration=(
            "Đáp án là nhân hóa. Câu thơ trao cho tiếng chim một hành động của con người. Dấu hiệu nằm ở chữ khâu — "
            "một động từ chỉ việc làm của người thợ may, được đặt vào chủ thể là tiếng chim. "
            "Chủ thể là tiếng chim, một sự vật vô hình, không có tay, không biết may. Hành động là khâu, việc làm của con người. "
            "Ghép lại: sự vật được trao hành động của người — đó chính là nhân hóa. "
            "Nếu cần nói tác dụng: tiếng chim trở nên có bàn tay, có ý thức, đang may ánh nắng vào cây, khiến buổi sáng sau mưa "
            "sống động và ấm áp. Cách gọi tên nhanh: nhìn xem ai đang làm gì. Nếu một vật vô tri làm việc của người, đó là nhân hóa. "
            "Cả bài thơ có bốn phép nhân hóa như vậy."
        ),
    ),
    compare(
        "Nhân hóa, so sánh, ẩn dụ — phân biệt bằng dấu hiệu hình thức",
        [{"h": "Nhân hóa", "accent": (166, 64, 43),
          "items": ["Vật vô tri + hành động của người", "“Tiếng chim khâu nắng”", "“Mưa khép cửa”"]},
         {"h": "So sánh", "accent": (194, 134, 47),
          "items": ["Có từ so sánh: như, bằng, tựa", "“Tiếng chim như người khâu nắng”", "Không có trong câu này"]},
         {"h": "Ẩn dụ", "accent": (110, 138, 107),
          "items": ["Gọi A bằng tên B vì giống nhau", "“Một hạt bình an” (ẩn dụ)", "Không phải dấu hiệu của câu này"]}],
        note="Dấu hiệu hình thức là bằng chứng. Khi đề yêu cầu “nêu dấu hiệu”, em phải chỉ được từ ngữ cụ thể, không chỉ nói tên biện pháp.",
        compact=True, size=25, kicker="Phân biệt", progress=0.196, header_right="DẤU HIỆU",
        narration=(
            "Phân biệt ba biện pháp bằng dấu hiệu hình thức. Nhân hóa: vật vô tri đi với hành động của người — "
            "tiếng chim khâu nắng, mưa khép cửa. So sánh: phải có từ so sánh như như, bằng, tựa — câu này không có. "
            "Ẩn dụ: gọi A bằng tên B vì giống nhau — câu này cũng không phải. "
            "Dấu hiệu hình thức là bằng chứng; khi đề yêu cầu nêu dấu hiệu, em phải chỉ được từ ngữ cụ thể, "
            "không chỉ nói tên biện pháp."
        ),
    ),
    steps(
        "Viết trong ba câu",
        [{"t": "Gọi tên", "d": "“Câu thơ sử dụng biện pháp nhân hóa.”", "tag": "0,25"},
         {"t": "Chỉ dấu hiệu", "d": "“Dấu hiệu: động từ ‘khâu’ — việc làm của con người — được gắn cho ‘tiếng chim’.”", "tag": "0,25"},
         {"t": "Tác dụng (tùy chọn)", "d": "“Nhờ đó tiếng chim có bàn tay, biết may nắng, khiến buổi sáng sau mưa sống động.”", "tag": "+"},
         {"t": "Không liệt kê", "d": "Không kể tên năm biện pháp cùng lúc; đề chỉ cần một.", "tag": "0"}],
        note="Nếu gọi được tên biện pháp mà không chỉ đúng từ ngữ, em thường chỉ được nửa điểm.",
        note_label="Lưu ý", progress=0.198, header_right="CÁCH VIẾT",
        narration=(
            "Viết trong ba câu. Câu một gọi tên: câu thơ sử dụng biện pháp nhân hóa. Câu hai chỉ dấu hiệu: động từ khâu, "
            "việc làm của con người, được gắn cho tiếng chim. Câu ba nói tác dụng nếu còn chỗ: nhờ đó tiếng chim có bàn tay, "
            "biết may nắng, khiến buổi sáng sau mưa sống động. Và đừng liệt kê năm biện pháp cùng lúc — đề chỉ cần một. "
            "Nếu gọi được tên mà không chỉ đúng từ ngữ, em thường chỉ được nửa điểm."
        ),
    ),
    table(
        "Bốn phép nhân hóa trong bài — em nên nhớ cả bốn",
        ["Câu thơ", "Vật được nhân hóa", "Hành động của người"],
        [["“Mưa vừa khép cửa ngoài hiên”", "Mưa", "khép cửa"],
         ["“Mẹ hong một nhánh hương hoa”", "Mẹ (người, nhưng “hong” là động từ chăm sóc)", "hong"],
         ["“Tiếng chim khâu nắng vào cây”", "Tiếng chim", "khâu"],
         ["“Dấu chân ai mở lối xa”", "Dấu chân", "mở lối"]],
        colw=[0.46, 0.26, 0.28],
        foot="Câu 5 chỉ hỏi câu thứ ba, nhưng biết cả bốn sẽ giúp em ở câu 7 (phân tích tác dụng).",
        kicker="Mở rộng", progress=0.2, header_right="BỐN PHÉP",
        narration=(
            "Cả bài thơ có bốn phép nhân hóa, và em nên nhớ cả bốn. Mưa vừa khép cửa ngoài hiên — mưa khép cửa. "
            "Mẹ hong một nhánh hương hoa — mẹ hong. Tiếng chim khâu nắng vào cây — tiếng chim khâu. "
            "Dấu chân ai mở lối xa — dấu chân mở lối. Câu năm chỉ hỏi câu thứ ba, nhưng biết cả bốn sẽ giúp em ở câu bảy, "
            "khi đề yêu cầu phân tích tác dụng của hình ảnh nhân hóa."
        ),
    ),
    quote(
        "“Tiếng chim khâu nắng vào cây” — chỉ một động từ “khâu”, và buổi sáng bỗng có bàn tay.",
        "BẬC THỀM SAU MƯA · khổ 3",
        note="Câu 5 dạy em một phản xạ: gặp câu thơ lạ, hãy tìm chỗ “lệch” — chỗ một vật làm việc không thuộc về nó.",
        kicker="Chốt hạ", progress=0.202, header_right="CHỐT",
        narration=(
            "Tiếng chim khâu nắng vào cây — chỉ một động từ khâu, và buổi sáng bỗng có bàn tay. "
            "Câu năm dạy em một phản xạ: gặp câu thơ lạ, hãy tìm chỗ lệch, chỗ một vật làm việc không thuộc về nó. "
            "Đó thường là nơi biện pháp tu từ đang đứng."
        ),
        size=50,
    ),
], summary="Câu 5: nhân hóa qua động từ “khâu”, dấu hiệu, phân biệt với so sánh/ẩn dụ, bốn phép nhân hóa trong bài.")
