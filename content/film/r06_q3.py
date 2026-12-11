"""Câu 3 — hai hình ảnh thiên nhiên sau cơn mưa (Nhận biết, 0,5 điểm)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, hero, poem, question, quote, S, steps, table

REEL = Reel("q3", "Câu 3 · Hình ảnh thiên nhiên", 6, [
    divider(
        "06", "Câu 3 · Hình ảnh thiên nhiên",
        "Câu hỏi đơn giản nhất đề, nhưng cũng là chỗ dễ trích dẫn sai nhất: phải là hình ảnh **của bài thơ**, "
        "không phải hình ảnh em tưởng tượng.",
        ["Đọc lại khổ 1 trong đầu", "Chọn hình ảnh có thật", "Trích nguyên văn", "Đừng thêm bình luận"],
        kicker="Chặng ba · Nhận biết", progress=0.13, header_right="CÂU 3",
        narration=(
            "Câu ba yêu cầu chỉ ra hai hình ảnh gợi tả thiên nhiên sau cơn mưa. Đây là câu hỏi đơn giản nhất trong đề, "
            "nhưng cũng là chỗ dễ trích dẫn sai nhất: hình ảnh phải là hình ảnh của bài thơ, "
            "không phải hình ảnh em tưởng tượng ra. Trong chặng này, ta chọn đúng, trích đúng, và viết đủ."
        ),
    ),
    question(
        "CÂU 3 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Chỉ ra hai hình ảnh gợi tả thiên nhiên sau cơn mưa trong văn bản.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Hai hình ảnh, không cần phân tích. Mỗi hình ảnh nên kèm một cụm từ nguyên văn để chứng minh.",
        tag="ĐỌC HIỂU · CÂU 3/10", progress=0.132, header_right="ĐỀ BÀI",
        min_hold=5,
        narration=(
            "Đề bài: Chỉ ra hai hình ảnh gợi tả thiên nhiên sau cơn mưa trong văn bản. "
            "Hai hình ảnh, không cần phân tích. Mỗi hình ảnh nên kèm một cụm từ nguyên văn để chứng minh là em "
            "lấy từ bài thơ, chứ không phải nói chung chung. Câu này hai phút là đủ, thậm chí một phút rưỡi."
        ),
    ),
    explain(
        "Bốn hình ảnh thiên nhiên — chọn hai, chép nguyên văn",
        body=["Bài thơ có ít nhất bốn hình ảnh thiên nhiên sau mưa. Em chỉ cần **hai**, nên hãy chọn hai hình ảnh "
              "em chắc chắn nhất về từ ngữ, để trích dẫn không sai một chữ."],
        numbered=[
            "**“Mưa vừa khép cửa ngoài hiên”** — mưa như người đóng cửa, không gian vừa tạnh.",
            "**“Mầm non nghiêng giọt, trời lên sắc ngà”** — giọt nước còn đọng trên mầm, trời chuyển màu ngà.",
            "**“Ngõ nhỏ đầy mây”** — mây tràn xuống ngõ sau mưa, không gian ẩm và mềm.",
            "**“Bậc thềm còn đọng phù sa”** — phù sa theo nước mưa đọng lại trên thềm.",
        ],
        callout={"label": "Ranh giới quan trọng",
                 "text": "Chỉ chọn hình ảnh **thiên nhiên**. “Bàn tay thơm đất” hay “dấu chân ai” là hình ảnh con người — "
                         "dùng vào đây là lạc yêu cầu."},
        aside={"label": "Mẹo nhớ", "bullets": [
            "Mưa – mầm – mây – phù sa: bốn chữ M.",
            "Cả bốn đều ở nửa đầu bài thơ.",
            "Trích đúng cả cụm, đừng ghép nửa câu."]},
        kicker="Chọn hình ảnh", progress=0.134, header_right="BỐN HÌNH ẢNH",
        narration=(
            "Bài thơ có ít nhất bốn hình ảnh thiên nhiên sau mưa, và em chỉ cần hai. Hình ảnh thứ nhất: mưa vừa khép cửa ngoài hiên — "
            "mưa như người đóng cửa, không gian vừa tạnh. Thứ hai: mầm non nghiêng giọt, trời lên sắc ngà — giọt nước còn đọng trên mầm, "
            "trời chuyển màu ngà. Thứ ba: ngõ nhỏ đầy mây — mây tràn xuống ngõ sau mưa. Thứ tư: bậc thềm còn đọng phù sa — "
            "phù sa theo nước mưa đọng lại trên thềm. Nhớ bốn chữ M: mưa, mầm, mây, phù sa. "
            "Và lưu ý ranh giới: chỉ chọn hình ảnh thiên nhiên. Bàn tay thơm đất hay dấu chân ai là hình ảnh con người, "
            "dùng vào đây là lạc yêu cầu."
        ),
    ),
    poem(
        "HAI KHỔ ĐẦU — ĐỌC LẠI ĐỂ CHỌN HÌNH ẢNH",
        [["Mưa vừa khép cửa ngoài hiên,", "Mầm non nghiêng giọt, trời lên sắc ngà."],
         ["Mẹ hong một nhánh hương hoa,", "Bàn tay thơm đất đi qua tháng ngày."],
         ["Con nghe ngõ nhỏ đầy mây,", "Tiếng chim khâu nắng vào cây trước nhà."],
         ["Bậc thềm còn đọng phù sa,", "Dấu chân ai mở lối xa dịu dàng."]],
        author="Trích Bậc thềm sau mưa · khổ 1–4",
        kicker="Ngữ liệu", marginalia="Gạch chân bằng bút chì.\nKhoanh tròn hai hình ảnh em chọn.\nKhông chép lẫn giữa các câu.",
        caption="Ở đây, bốn hình ảnh thiên nhiên nằm rải ở khổ 1, 3 và 4.",
        progress=0.136, header_right="ĐỌC LẠI",
        narration=(
            "Hãy đọc lại bốn khổ đầu, chậm, và gạch chân bằng bút chì những hình ảnh thiên nhiên. "
            "Mưa vừa khép cửa ngoài hiên, mầm non nghiêng giọt, trời lên sắc ngà. Mẹ hong một nhánh hương hoa, "
            "bàn tay thơm đất đi qua tháng ngày. Con nghe ngõ nhỏ đầy mây, tiếng chim khâu nắng vào cây trước nhà. "
            "Bậc thềm còn đọng phù sa, dấu chân ai mở lối xa dịu dàng. "
            "Trong bốn khổ này, hình ảnh thiên nhiên nằm ở khổ một, khổ ba và khổ bốn. "
            "Hãy chọn hai hình ảnh em chắc chắn nhất về từ ngữ, và chép nguyên văn cả cụm."
        ),
        size=31,
    ),
    compare(
        "Chọn đúng và chọn sai",
        [{"h": "Đúng", "accent": (110, 138, 107),
          "items": ["“Mầm non nghiêng giọt” — có trong câu 2.", "“Bậc thềm còn đọng phù sa” — có trong câu 7."]},
         {"h": "Sai", "accent": (166, 64, 43),
          "items": ["“Bầu trời trong xanh sau mưa” — không có trong bài.", "“Những giọt mưa long lanh” — bài không viết vậy."]}],
        note="Nguyên tắc: mọi hình ảnh phải trích được từ ngữ trong bài. Nếu em không chỉ ra được cụm từ, đó là hình ảnh em tự nghĩ ra.",
        compact=True, size=25, kicker="Phân biệt", progress=0.138, header_right="ĐÚNG / SAI",
        narration=(
            "Phân biệt chọn đúng và chọn sai. Đúng là những hình ảnh trích được nguyên văn: mầm non nghiêng giọt ở câu hai, "
            "bậc thềm còn đọng phù sa ở câu bảy. Sai là những hình ảnh em tự nghĩ ra: bầu trời trong xanh sau mưa, "
            "những giọt mưa long lanh — bài thơ không viết như vậy. Nguyên tắc rất đơn giản: mọi hình ảnh phải trích được "
            "từ ngữ trong bài. Nếu em không chỉ ra được cụm từ, đó là hình ảnh em tự nghĩ ra, không phải của bài thơ."
        ),
    ),
    steps(
        "Viết câu trả lời trong 30 giây",
        [{"t": "Mở bằng số lượng", "d": "“Hai hình ảnh thiên nhiên sau cơn mưa là:”", "tag": "0,1"},
         {"t": "Hình ảnh 1 + nguyên văn", "d": "“Hình ảnh mầm non nghiêng giọt (câu 2).”", "tag": "0,2"},
         {"t": "Hình ảnh 2 + nguyên văn", "d": "“Hình ảnh bậc thềm còn đọng phù sa (câu 7).”", "tag": "0,2"},
         {"t": "Dừng", "d": "Không bình luận, không phân tích — câu nhận biết chỉ cần chỉ ra.", "tag": "0"}],
        note="Nếu em có thời gian, thêm một câu nói hai hình ảnh ấy gợi không gian sạch, mới, tĩnh — nhưng đó là phần thêm, không bắt buộc.",
        note_label="Phần thêm", progress=0.14, header_right="CÁCH VIẾT",
        narration=(
            "Viết trong ba mươi giây. Mở bằng số lượng: hai hình ảnh thiên nhiên sau cơn mưa là. "
            "Hình ảnh một, mầm non nghiêng giọt, câu hai. Hình ảnh hai, bậc thềm còn đọng phù sa, câu bảy. "
            "Rồi dừng. Không bình luận, không phân tích — câu nhận biết chỉ cần chỉ ra. Nếu còn thời gian, "
            "em có thể thêm một câu nói hai hình ảnh ấy gợi một không gian sạch, mới, tĩnh, "
            "nhưng đó là phần thêm, không bắt buộc để được điểm."
        ),
    ),
    table(
        "Lỗi thường gặp ở câu 3",
        ["Lỗi", "Hậu quả", "Cách tránh"],
        [["Chỉ nêu một hình ảnh", "Mất nửa điểm — đề yêu cầu hai", "Đếm 1, 2 trước khi viết"],
         ["Nêu hình ảnh con người", "Không đúng yêu cầu “thiên nhiên”", "Chỉ chọn mưa, mầm, mây, phù sa, trời"],
         ["Không trích nguyên văn", "Người chấm không đối chiếu được", "Đặt cụm từ trong ngoặc kép"],
         ["Phân tích dài dòng", "Mất thời gian, không thêm điểm", "Dừng sau hình ảnh thứ hai"]],
        colw=[0.28, 0.34, 0.38],
        kicker="Lỗi thường gặp", progress=0.142, header_right="SỬA LỖI",
        narration=(
            "Bốn lỗi thường gặp. Một, chỉ nêu một hình ảnh — mất nửa điểm vì đề yêu cầu hai. Hai, nêu hình ảnh con người — "
            "không đúng yêu cầu thiên nhiên. Ba, không trích nguyên văn — người chấm không đối chiếu được. "
            "Bốn, phân tích dài dòng — mất thời gian mà không thêm điểm. Cách tránh rất gọn: đếm một, hai trước khi viết; "
            "chỉ chọn mưa, mầm, mây, phù sa, trời; đặt cụm từ trong ngoặc kép; và dừng sau hình ảnh thứ hai."
        ),
    ),
    quote(
        "Hình ảnh thiên nhiên trong bài đều có một điểm chung: chúng **vừa mới xảy ra** — mưa vừa tạnh, mầm còn ướt, phù sa còn đọng.",
        "GHI NHỚ",
        note="Chính vì “vừa” và “còn” mà bài thơ có được cái không khí tĩnh, sạch, như vừa được lau lại.",
        kicker="Chốt hạ", progress=0.144, header_right="CHỐT",
        narration=(
            "Hình ảnh thiên nhiên trong bài đều có một điểm chung: chúng vừa mới xảy ra — mưa vừa tạnh, mầm còn ướt, "
            "phù sa còn đọng. Chính vì những chữ vừa và còn mà bài thơ có được cái không khí tĩnh, sạch, như vừa được lau lại. "
            "Câu ba kết thúc ở đây. Hãy tự viết lại câu trả lời, đặt hai hình ảnh trong ngoặc kép, và đếm lại xem đã đủ hai chưa."
        ),
        size=46,
    ),
], summary="Câu 3: bốn hình ảnh thiên nhiên, cách trích nguyên văn, lỗi thường gặp.")
