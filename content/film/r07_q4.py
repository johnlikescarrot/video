"""Câu 4 — từ ngữ / hình ảnh thể hiện trực tiếp tình cảm của người con (Nhận biết)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, question, quote, S, steps, table

REEL = Reel("q4", "Câu 4 · Từ ngữ trực tiếp", 7, [
    divider(
        "07", "Câu 4 · Từ ngữ trực tiếp",
        "Đề hỏi “trực tiếp”, nên điều quan trọng nhất là phân biệt **nói thẳng** với **gợi ra**. "
        "Một bên là chữ nghĩa, một bên là suy luận.",
        ["“Trực tiếp” nghĩa là gì", "Ba từ ngữ trong bài", "Câu trả lời mẫu", "Lỗi chọn phải hình ảnh gián tiếp"],
        kicker="Chặng ba · Nhận biết", progress=0.16, header_right="CÂU 4",
        narration=(
            "Câu bốn hỏi tìm một từ ngữ hoặc hình ảnh thể hiện trực tiếp sự nâng niu, yêu thương của người con dành cho mẹ. "
            "Đề hỏi chữ trực tiếp, nên điều quan trọng nhất là phân biệt nói thẳng với gợi ra. "
            "Một bên là chữ nghĩa hiện trên trang, một bên là suy luận của người đọc. "
            "Câu này chỉ nửa điểm nhưng dạy một kỹ năng rất quan trọng cho các câu sau: đọc đúng cấp độ biểu đạt."
        ),
    ),
    question(
        "CÂU 4 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Tìm một từ ngữ hoặc hình ảnh thể hiện trực tiếp sự nâng niu, yêu thương của người con dành cho mẹ.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Một từ ngữ là đủ. Nhưng từ ấy phải **có mặt** trong bài thơ, và phải nói thẳng tình cảm, không phải gợi ý.",
        tag="ĐỌC HIỂU · CÂU 4/10", progress=0.162, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Tìm một từ ngữ hoặc hình ảnh thể hiện trực tiếp sự nâng niu, yêu thương của người con dành cho mẹ. "
            "Một từ ngữ là đủ. Nhưng từ ấy phải có mặt trong bài thơ, và phải nói thẳng tình cảm, không phải gợi ý. "
            "Hai phút cho câu này, và hãy nhớ: câu này thưởng cho người đọc kỹ chữ, không thưởng cho người viết dài."
        ),
    ),
    explain(
        "Ba từ ngữ **nói thẳng** tình cảm — và một chỗ dễ nhầm",
        body=["Trong bài, tình cảm của người con hiện ra trực tiếp ở ba chỗ. Cả ba đều là **động từ hoặc từ chỉ mức độ "
              "của tình cảm**, không phải hình ảnh ẩn dụ."],
        numbered=[
            "**“Xin”** (khổ cuối) — một từ cầu mong, hạ mình, thể hiện sự nâng niu điều thiêng liêng.",
            "**“Gìn”** (khổ cuối) — giữ gìn, nâng niu như giữ một vật mong manh; đây là từ trực tiếp nhất.",
            "**“Thơm”** trong “bàn tay thơm đất” — tính từ đánh giá, cho thấy người con thấy mẹ đẹp, mẹ quý.",
            "**“Dịu dàng”** (khổ 4) — từ chỉ phẩm chất của lối đi, mang cảm giác người con nhận ra sự dịu dàng ấy.",
        ],
        callout={"label": "Đừng nhầm “trực tiếp” với “hay”",
                 "text": "“Tiếng chim khâu nắng vào cây” rất hay, nhưng tình cảm của người con ở đó là **gián tiếp**, "
                         "qua cảm nhận về thiên nhiên. Đề hỏi trực tiếp, nên phải chọn từ nói thẳng."},
        aside={"label": "Cách kiểm tra", "bullets": [
            "Từ ấy có trong bài? (đúng chữ)",
            "Từ ấy nói thẳng cảm xúc? (không cần suy luận)",
            "Từ ấy thuộc về người con? (không phải mẹ)",
        ],
            "accent": (194, 134, 47)},
        kicker="Tìm từ ngữ", progress=0.164, header_right="BA TỪ",
        narration=(
            "Trong bài, tình cảm của người con hiện ra trực tiếp ở ba chỗ. Cả ba đều là động từ hoặc từ chỉ mức độ của tình cảm, "
            "không phải hình ảnh ẩn dụ. Thứ nhất, chữ xin ở khổ cuối — một từ cầu mong, hạ mình. Thứ hai, chữ gìn — "
            "giữ gìn, nâng niu như giữ một vật mong manh; đây là từ trực tiếp nhất. Thứ ba, chữ thơm trong bàn tay thơm đất — "
            "một tính từ đánh giá, cho thấy người con thấy mẹ đẹp, mẹ quý. Ngoài ra còn chữ dịu dàng ở khổ bốn. "
            "Đừng nhầm trực tiếp với hay: tiếng chim khâu nắng vào cây rất hay, nhưng tình cảm của người con ở đó là gián tiếp. "
            "Đề hỏi trực tiếp, nên phải chọn từ nói thẳng."
        ),
    ),
    compare(
        "Trực tiếp và gián tiếp — hai cấp độ biểu đạt",
        [{"h": "Trực tiếp", "sub": "Từ ngữ nói thẳng cảm xúc", "accent": (110, 138, 107),
          "items": ["xin gìn", "thơm (bàn tay)", "dịu dàng", "→ Dùng được cho câu 4"]},
         {"h": "Gián tiếp", "sub": "Hình ảnh gợi cảm xúc", "accent": (91, 107, 120),
          "items": ["tiếng chim khâu nắng", "ngõ nhỏ đầy mây", "mầm non nghiêng giọt", "→ Để dành cho câu 7, câu 8"]}],
        note="Mỗi cấp độ biểu đạt trả lời một loại câu hỏi khác nhau. Chọn sai cấp độ là mất điểm dù hiểu bài.",
        compact=True, size=26, kicker="Phân biệt", progress=0.166, header_right="HAI CẤP ĐỘ",
        narration=(
            "Hai cấp độ biểu đạt. Trực tiếp là từ ngữ nói thẳng cảm xúc: xin gìn, thơm trong bàn tay thơm, dịu dàng. "
            "Những từ này dùng được cho câu bốn. Gián tiếp là hình ảnh gợi cảm xúc: tiếng chim khâu nắng, ngõ nhỏ đầy mây, "
            "mầm non nghiêng giọt. Những hình ảnh này để dành cho câu bảy và câu tám. "
            "Mỗi cấp độ biểu đạt trả lời một loại câu hỏi khác nhau; chọn sai cấp độ là mất điểm dù em hiểu bài. "
            "Đây cũng là lý do câu bốn nên trả lời ngắn — càng dài càng dễ trượt sang gián tiếp."
        ),
    ),
    steps(
        "Ba câu trả lời mẫu — chọn một",
        [{"t": "Mẫu gọn nhất", "d": "“Từ ngữ thể hiện trực tiếp tình cảm ấy là từ ‘gìn’ (Xin gìn một hạt bình an trong lòng).”", "tag": "0,5"},
         {"t": "Mẫu hai từ", "d": "“‘Xin’ và ‘gìn’ — hai động từ thể hiện sự cầu mong và nâng niu.”", "tag": "0,5"},
         {"t": "Mẫu có lí giải ngắn", "d": "“‘Gìn’ — giữ gìn, nâng niu; đặt sau chữ ‘xin’ càng cho thấy sự trân trọng.”", "tag": "0,5"},
         {"t": "Điều không nên", "d": "Kể lại cả khổ thơ hoặc phân tích dài — không thêm điểm cho câu nhận biết.", "tag": "0"}],
        note="Mọi mẫu đều dưới 30 chữ. Câu nhận biết được chấm bằng sự chính xác, không bằng độ dài.",
        note_label="Độ dài", progress=0.168, header_right="MẪU",
        narration=(
            "Ba câu trả lời mẫu. Mẫu gọn nhất: từ ngữ thể hiện trực tiếp tình cảm ấy là từ gìn, trong câu xin gìn một hạt bình an trong lòng. "
            "Mẫu hai từ: xin và gìn — hai động từ thể hiện sự cầu mong và nâng niu. Mẫu có lí giải ngắn: gìn — giữ gìn, nâng niu; "
            "đặt sau chữ xin càng cho thấy sự trân trọng. Và điều không nên: kể lại cả khổ thơ hoặc phân tích dài. "
            "Mọi mẫu đều dưới ba mươi chữ, vì câu nhận biết được chấm bằng sự chính xác, không bằng độ dài."
        ),
    ),
    table(
        "Ba lỗi khiến câu 4 mất điểm",
        ["Lỗi", "Ví dụ sai", "Sửa"],
        [["Chọn hình ảnh gián tiếp", "“tiếng chim khâu nắng”", "Đổi sang “gìn”, “xin”, “thơm”, “dịu dàng”"],
         ["Chọn từ của mẹ, không của con", "“bàn tay mẹ”", "Từ phải thể hiện tình cảm **của người con**"],
         ["Không chỉ ra vị trí", "Chỉ ghi “gìn”", "Thêm: “(khổ cuối)” hoặc trích cả cụm"]],
        colw=[0.3, 0.32, 0.38],
        kicker="Lỗi thường gặp", progress=0.17, header_right="SỬA LỖI",
        narration=(
            "Ba lỗi khiến câu bốn mất điểm. Một, chọn hình ảnh gián tiếp như tiếng chim khâu nắng — hãy đổi sang gìn, xin, thơm, dịu dàng. "
            "Hai, chọn từ của mẹ chứ không của con, như bàn tay mẹ — từ phải thể hiện tình cảm của người con. "
            "Ba, không chỉ ra vị trí — chỉ ghi gìn mà không nói ở khổ cuối hoặc không trích cả cụm. "
            "Ba lỗi này đều rất nhỏ, nhưng đủ để mất nửa điểm của một câu dễ."
        ),
    ),
    quote(
        "“Xin gìn” — hai chữ, nhưng chúng nói thẳng điều mà cả bài thơ muốn giữ: một hạt bình an trong lòng.",
        "BẬC THỀM SAU MƯA · khổ cuối",
        note="Câu 4 dạy em một điều dùng cho cả bài: khi đề hỏi “trực tiếp”, hãy tìm động từ và tính từ, đừng tìm ẩn dụ.",
        kicker="Chốt hạ", progress=0.172, header_right="CHỐT",
        narration=(
            "Xin gìn — hai chữ, nhưng chúng nói thẳng điều mà cả bài thơ muốn giữ: một hạt bình an trong lòng. "
            "Câu bốn dạy em một điều dùng được cho cả bài: khi đề hỏi trực tiếp, hãy tìm động từ và tính từ, đừng tìm ẩn dụ. "
            "Hãy ghi vào sổ: xin, gìn, thơm, dịu dàng — bốn từ trực tiếp của bài thơ này."
        ),
        size=50,
    ),
], summary="Câu 4: từ ngữ trực tiếp (xin, gìn, thơm, dịu dàng) và cách phân biệt với gián tiếp.")
