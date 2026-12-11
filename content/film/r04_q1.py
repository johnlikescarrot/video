"""Câu 1 — thể thơ (Nhận biết, 0,5 điểm)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, question, quote, S, steps, table

REEL = Reel("q1", "Câu 1 · Thể thơ", 4, [
    divider(
        "04", "Câu 1 · Thể thơ",
        "Nhận biết thể thơ là câu dễ lấy điểm nhất trong đề — nếu em nhìn đúng dấu hiệu hình thức "
        "thay vì đoán theo cảm giác.",
        ["Đề bài và yêu cầu", "Ba dấu hiệu nhận diện", "Câu trả lời mẫu", "Lỗi thường gặp"],
        kicker="Chặng ba · Nhận biết", progress=0.078, header_right="CÂU 1",
        narration=(
            "Bây giờ chúng ta bước vào câu một: xác định thể thơ và nêu một căn cứ hình thức. "
            "Đây là câu dễ lấy điểm nhất trong đề, với điều kiện em nhìn đúng dấu hiệu hình thức "
            "thay vì đoán theo cảm giác. Trong chặng này, ta đi qua bốn bước: đọc đề, nhận diện dấu hiệu, "
            "viết câu trả lời mẫu, và tránh bốn lỗi thường gặp."
        ),
    ),
    question(
        "CÂU 1 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Văn bản được viết theo thể thơ nào? Nêu một căn cứ hình thức giúp em xác định thể thơ ấy.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Yêu cầu có hai phần: gọi tên thể thơ, và chỉ ra **một** căn cứ hình thức. Thiếu phần thứ hai là mất nửa điểm.",
        tag="ĐỌC HIỂU · CÂU 1/10", progress=0.08, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Văn bản được viết theo thể thơ nào? Nêu một căn cứ hình thức giúp em xác định thể thơ ấy. "
            "Hãy đọc kĩ: yêu cầu có hai phần. Phần một, gọi tên thể thơ. Phần hai, chỉ ra một căn cứ hình thức. "
            "Rất nhiều bạn chỉ làm phần một và mất nửa điểm. Hai phút là đủ cho câu này, nếu em biết mình "
            "cần nhìn vào đâu."
        ),
    ),
    explain(
        "Ba dấu hiệu để nhận ra **lục bát**",
        body=["Bài thơ là **lục bát**, cụ thể là lục bát có biến thể. Em không cần nhớ cả lý thuyết thể thơ; "
              "chỉ cần kiểm tra ba dấu hiệu sau trên văn bản, theo thứ tự."],
        numbered=[
            "**Số chữ trong dòng:** dòng trên 6 chữ, dòng dưới 8 chữ. Đây là dấu hiệu gốc của lục bát — “lục” là sáu, “bát” là tám.",
            "**Vị trí gieo vần:** tiếng thứ 6 của dòng 6 vần với tiếng thứ 6 của dòng 8. Trong bài: *hiên* – *lên*, *hoa* – *qua*, *mây* – *cây*, *sa* – *xa*, *ngàn* – *an*.",
            "**Ngắt nhịp:** nhịp chẵn, thường 2/2/2 với dòng 6 và 4/4 với dòng 8; giọng đọc êm, gần lời ru.",
        ],
        callout={"label": "Vì sao gọi là “biến thể”",
                 "text": "Bài thơ vẫn giữ trục sáu – tám và cách gieo vần, nhưng có dòng được ngắt thành bảy chữ "
                         "để nhịp kể tự nhiên hơn. Nêu “lục bát” là đúng; thêm “biến thể” là chính xác hơn."},
        aside={"label": "Kiểm tra nhanh", "bullets": [
            "Đếm chữ dòng 1: Mưa / vừa / khép / cửa / ngoài / hiên — 6 chữ.",
            "Đếm chữ dòng 2: Mầm / non / nghiêng / giọt / trời / lên / sắc / ngà — 8 chữ.",
            "Vần: hiên – lên (tiếng thứ 6 của cả hai dòng)."]},
        kicker="Dấu hiệu", progress=0.082, header_right="NHẬN DIỆN",
        narration=(
            "Bài thơ là lục bát, cụ thể là lục bát có biến thể. Em không cần nhớ cả lý thuyết thể thơ, chỉ cần kiểm tra "
            "ba dấu hiệu. Thứ nhất, số chữ trong dòng: dòng trên sáu chữ, dòng dưới tám chữ. Lục là sáu, bát là tám. "
            "Thứ hai, vị trí gieo vần: tiếng thứ sáu của dòng sáu vần với tiếng thứ sáu của dòng tám. "
            "Trong bài, hiên vần với lên, hoa với qua, mây với cây, sa với xa, ngàn với an. "
            "Thứ ba, ngắt nhịp chẵn, hai hai hai hoặc bốn bốn, giọng đọc êm như lời ru. "
            "Vì sao gọi là biến thể? Vì bài thơ vẫn giữ trục sáu tám nhưng có dòng ngắt thành bảy chữ. "
            "Nêu lục bát là đúng, thêm biến thể là chính xác hơn."
        ),
    ),
    compare(
        "Bốn thể thơ dễ nhầm — và cách phân biệt trong 10 giây",
        [{"h": "Lục bát", "accent": (166, 64, 43),
          "items": ["6 – 8 nối tiếp", "Vần: tiếng 6 dòng 6 ↔ tiếng 6 dòng 8", "Nhịp chẵn, êm"]},
         {"h": "Song thất lục bát", "accent": (194, 134, 47),
          "items": ["7 – 7 – 6 – 8", "Có cặp bảy chữ trước", "Thường dài, kể chuyện"]},
         {"h": "Thơ 5 chữ", "accent": (110, 138, 107),
          "items": ["Mọi dòng đều 5 chữ", "Vần có thể liền hoặc cách", "Nhịp 2/3 hoặc 3/2"]},
         {"h": "Thơ tự do", "accent": (91, 107, 120),
          "items": ["Số chữ mỗi dòng không đều", "Không luật vần bắt buộc", "Nhịp theo cảm xúc"]}],
        note="Bài thơ trong đề: số chữ lặp lại theo cặp 6–8 ở mọi khổ, vần rơi đúng tiếng thứ 6 — nên là lục bát.",
        kicker="Phân biệt", progress=0.085, header_right="SO SÁNH",
        narration=(
            "Để chắc chắn, ta phân biệt bốn thể thơ dễ nhầm. Lục bát: sáu tám nối tiếp, vần ở tiếng thứ sáu, nhịp êm. "
            "Song thất lục bát: có cặp bảy chữ đứng trước cặp sáu tám. Thơ năm chữ: mọi dòng đều năm chữ. "
            "Thơ tự do: số chữ mỗi dòng không đều và không bắt buộc vần. Bài thơ trong đề lặp lại cặp sáu tám ở mọi khổ, "
            "vần rơi đúng tiếng thứ sáu, nên chắc chắn là lục bát. Mười giây nhìn ba dấu hiệu này đủ để em không nhầm."
        ),
        compact=True, size=24,
    ),
    steps(
        "Viết câu trả lời trong 4 câu",
        [{"t": "Gọi tên", "d": "“Văn bản được viết theo thể thơ lục bát (biến thể).”", "tag": "0,25"},
         {"t": "Nêu căn cứ", "d": "“Căn cứ: dòng trên 6 chữ, dòng dưới 8 chữ, nối tiếp nhau trong cả bài.”", "tag": "0,25"},
         {"t": "Bổ sung (nếu còn chỗ)", "d": "“Tiếng thứ 6 của dòng 6 vần với tiếng thứ 6 của dòng 8, ví dụ hiên – lên.”", "tag": "+"},
         {"t": "Không lan man", "d": "Không kể lịch sử thể thơ, không phân tích nội dung — câu này chỉ cần tên và dấu hiệu.", "tag": "0"}],
        note="Câu trả lời đủ điểm thường chỉ dài 2–3 dòng. Viết càng gọn, người chấm càng dễ cho điểm.",
        note_label="Độ dài chuẩn", progress=0.088, header_right="CÁCH VIẾT",
        narration=(
            "Cách viết trong bốn câu. Câu một gọi tên: văn bản được viết theo thể thơ lục bát, biến thể. "
            "Câu hai nêu căn cứ: dòng trên sáu chữ, dòng dưới tám chữ, nối tiếp nhau trong cả bài. "
            "Nếu còn chỗ, thêm câu ba: tiếng thứ sáu của dòng sáu vần với tiếng thứ sáu của dòng tám, ví dụ hiên với lên. "
            "Câu bốn là điều không nên làm: không kể lịch sử thể thơ, không phân tích nội dung — câu này chỉ cần tên và dấu hiệu. "
            "Câu trả lời đủ điểm thường chỉ dài hai đến ba dòng."
        ),
    ),
    table(
        "Câu 1 thường mất điểm ở đâu?",
        ["Lỗi", "Vì sao mất điểm", "Sửa thế nào"],
        [["Chỉ ghi “lục bát”", "Thiếu phần căn cứ hình thức — đề yêu cầu hai ý", "Thêm một câu nêu số chữ hoặc vị trí vần"],
         ["Ghi “thơ tự do” vì thấy có dòng 7 chữ", "Nhầm biến thể với tự do; bỏ qua trục 6–8", "Kiểm tra ít nhất ba khổ, không chỉ một dòng"],
         ["Ghi “thơ 6 chữ”", "Chỉ nhìn dòng đầu, bỏ dòng 8", "Đếm cả cặp dòng liền nhau"],
         ["Phân tích nội dung bài thơ", "Lạc yêu cầu, mất thời gian", "Chỉ trả lời đúng hai ý đề hỏi"]],
        colw=[0.28, 0.34, 0.38],
        kicker="Lỗi thường gặp", progress=0.09, header_right="SỬA LỖI",
        narration=(
            "Bốn lỗi thường gặp ở câu một. Một, chỉ ghi lục bát mà quên căn cứ — mất nửa điểm vì đề yêu cầu hai ý. "
            "Hai, ghi thơ tự do vì thấy có dòng bảy chữ — nhầm biến thể với tự do, vì bỏ qua trục sáu tám. "
            "Ba, ghi thơ sáu chữ vì chỉ nhìn dòng đầu — phải đếm cả cặp dòng. Bốn, phân tích nội dung bài thơ — "
            "lạc yêu cầu và mất thời gian. Câu này chỉ hỏi tên và dấu hiệu, trả lời đúng hai ý là trọn điểm."
        ),
    ),
    quote(
        "Lục bát là thể thơ của tiếng Việt: sáu chữ rồi tám chữ, như một hơi thở — ngắn rồi dài.",
        "GHI NHỚ",
        note="Khi em nhớ câu này, em nhớ luôn dấu hiệu: 6 – 8, vần ở tiếng thứ 6, nhịp chẵn êm.",
        kicker="Chốt hạ", progress=0.092, header_right="CHỐT",
        narration=(
            "Chốt lại: lục bát là thể thơ của tiếng Việt, sáu chữ rồi tám chữ, như một hơi thở ngắn rồi dài. "
            "Nhớ câu này là nhớ luôn dấu hiệu: sáu tám, vần ở tiếng thứ sáu, nhịp chẵn êm. "
            "Câu một kết thúc ở đây. Hãy ghi vào sổ lỗi của em: nếu đã từng mất điểm vì quên căn cứ, "
            "hãy viết lại câu trả lời mẫu một lần bằng tay."
        ),
        size=48,
    ),
], summary="Câu 1: lục bát biến thể, ba dấu hiệu, câu trả lời mẫu, lỗi thường gặp.")
