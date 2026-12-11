"""Câu 6 — nhận xét cách gieo vần trong một khổ thơ (Nhận biết)."""
from __future__ import annotations

from .common import Reel, compare, divider, explain, question, quote, S, steps, table

REEL = Reel("q6", "Câu 6 · Gieo vần", 9, [
    divider(
        "09", "Câu 6 · Gieo vần",
        "Gieo vần là chuyện của tai, nhưng trả lời phải bằng mắt: tìm đúng tiếng vần, đúng vị trí, đúng kiểu vần.",
        ["Vần là gì, ở đâu", "Ba khổ, ba cặp vần", "Cách gọi tên vần", "Câu trả lời mẫu"],
        kicker="Chặng ba · Nhận biết", progress=0.21, header_right="CÂU 6",
        narration=(
            "Câu sáu yêu cầu nhận xét cách gieo vần ở các dòng thơ trong một khổ thơ em chọn. "
            "Đây là câu cuối của nhóm nhận biết, và cũng là câu dễ thấy mơ hồ nhất — nhưng thực ra rất máy móc. "
            "Gieo vần là chuyện của tai, nhưng trả lời phải bằng mắt: tìm đúng tiếng vần, đúng vị trí, đúng kiểu vần. "
            "Trong chặng này, ta làm việc đó trên ba khổ thơ."
        ),
    ),
    question(
        "CÂU 6 · NHẬN BIẾT · 0,5 ĐIỂM",
        "Nhận xét cách gieo vần ở các dòng thơ trong một khổ thơ em chọn.",
        "Nhận biết", "0,5 điểm", "2 phút",
        sub="Em được **chọn** khổ thơ. Hãy chọn khổ có cặp vần rõ nhất, rồi gọi tên vị trí và kiểu vần.",
        tag="ĐỌC HIỂU · CÂU 6/10", progress=0.212, header_right="ĐỀ BÀI",
        narration=(
            "Đề bài: Nhận xét cách gieo vần ở các dòng thơ trong một khổ thơ em chọn. "
            "Chữ em chọn rất quan trọng: em được quyền chọn khổ thơ. Hãy chọn khổ có cặp vần rõ nhất, "
            "rồi gọi tên vị trí và kiểu vần. Hai phút, và nhớ chỉ ra tiếng vần bằng cách trích đúng hai từ."
        ),
    ),
    explain(
        "Chọn khổ 1 — cặp vần **hiên – lên** ở tiếng thứ 6",
        body=["Khổ 1 có cặp vần sạch và dễ chỉ nhất trong bài: **hiên – lên**. Cả hai đều nằm ở tiếng thứ 6 "
              "của dòng lục và dòng bát — đúng vị trí vần chân của lục bát."],
        bullets=[
            "Dòng 1: “Mưa vừa khép cửa ngoài **hiên**” — tiếng thứ 6, vần chân.",
            "Dòng 2: “Mầm non nghiêng giọt, trời **lên** sắc ngà” — tiếng thứ 6, vần chân.",
            "Kiểu vần: **vần chân**, **vần bằng** (cả hiên và lên đều thanh bằng).",
            "Nhận xét: cách gieo vần nối hai dòng thành một cặp, tạo âm hưởng êm, liền mạch như lời kể.",
        ],
        callout={"label": "Từ dùng đúng",
                 "text": "“Vần chân” (vần ở cuối dòng) — khác “vần lưng” (vần ở giữa dòng). "
                         "“Vần bằng” (thanh huyền, không) — khác “vần trắc” (sắc, hỏi, ngã, nặng). "
                         "Dùng đúng hai thuật ngữ này là câu trả lời đã nổi bật."},
        aside={"label": "Bảng vần cả bài", "bullets": [
            "Khổ 1: hiên – lên",
            "Khổ 2: hoa – qua",
            "Khổ 3: mây – cây",
            "Khổ 4: sa – xa",
            "Khổ 5: ngàn – an"]},
        kicker="Chọn khổ 1", progress=0.214, header_right="VẦN CHÂN",
        narration=(
            "Hãy chọn khổ một, vì cặp vần ở đây sạch và dễ chỉ nhất: hiên – lên. "
            "Dòng một: mưa vừa khép cửa ngoài hiên — hiên là tiếng thứ sáu, vần chân. "
            "Dòng hai: mầm non nghiêng giọt, trời lên sắc ngà — lên cũng là tiếng thứ sáu, vần chân. "
            "Kiểu vần là vần chân, vần bằng, vì cả hiên và lên đều mang thanh bằng. "
            "Nhận xét: cách gieo vần nối hai dòng thành một cặp, tạo âm hưởng êm, liền mạch như lời kể. "
            "Chú ý dùng đúng thuật ngữ: vần chân khác vần lưng; vần bằng khác vần trắc."
        ),
    ),
    table(
        "Năm khổ, năm cặp vần — em chỉ cần một",
        ["Khổ", "Dòng 6 chữ", "Dòng 8 chữ", "Cặp vần"],
        [["1", "… khép cửa ngoài **hiên**", "… trời **lên** sắc ngà", "hiên – lên"],
         ["2", "Mẹ hong một nhánh hương **hoa**", "Bàn tay thơm đất đi **qua** tháng ngày", "hoa – qua"],
         ["3", "Con **nghe** ngõ nhỏ đầy **mây**", "Tiếng chim khâu nắng vào **cây** trước nhà", "mây – cây"],
         ["4", "Bậc thềm còn đọng phù **sa**", "Dấu chân ai mở lối **xa** dịu dàng", "sa – xa"],
         ["5", "Mai dù gió cuốn mây **ngàn**", "Xin gìn một hạt bình **an** trong lòng", "ngàn – an"]],
        colw=[0.07, 0.35, 0.38, 0.2],
        foot="Mọi cặp vần đều rơi đúng tiếng thứ 6 — đây là dấu hiệu chắc chắn của lục bát, không phải ngẫu nhiên.",
        kicker="Toàn bài", progress=0.216, header_right="BẢNG VẦN",
        narration=(
            "Năm khổ, năm cặp vần, và em chỉ cần một. Khổ một, hiên vần với lên. Khổ hai, hoa vần với qua. "
            "Khổ ba, mây vần với cây. Khổ bốn, sa vần với xa. Khổ năm, ngàn vần với an. "
            "Mọi cặp vần đều rơi đúng tiếng thứ sáu — đây là dấu hiệu chắc chắn của lục bát, không phải ngẫu nhiên. "
            "Khi trả lời, chỉ cần chọn một khổ, chỉ đúng hai tiếng vần, gọi tên kiểu vần, và thêm một câu nhận xét về âm hưởng."
        ),
    ),
    steps(
        "Bốn câu cho một câu trả lời trọn điểm",
        [{"t": "Chọn khổ", "d": "“Trong khổ 1, …” — nêu rõ em đang nói về khổ nào.", "tag": "—"},
         {"t": "Chỉ hai tiếng vần", "d": "“tiếng ‘hiên’ (dòng 1) vần với tiếng ‘lên’ (dòng 2)”", "tag": "0,25"},
         {"t": "Gọi tên kiểu vần", "d": "“đều ở tiếng thứ 6 — vần chân, vần bằng”", "tag": "0,25"},
         {"t": "Nhận xét âm hưởng", "d": "“cách gieo vần nối hai dòng, tạo âm hưởng êm, liền mạch”", "tag": "+"}],
        note="Bước 4 là phần “nhận xét” trong đề. Không có nó, câu trả lời mới chỉ là “chỉ ra”, chưa phải “nhận xét”.",
        note_label="Đừng bỏ bước 4", progress=0.218, header_right="CÁCH VIẾT",
        narration=(
            "Bốn câu cho một câu trả lời trọn điểm. Một, chọn khổ và nêu rõ: trong khổ một. "
            "Hai, chỉ hai tiếng vần: tiếng hiên ở dòng một vần với tiếng lên ở dòng hai. "
            "Ba, gọi tên kiểu vần: đều ở tiếng thứ sáu, vần chân, vần bằng. "
            "Bốn, nhận xét âm hưởng: cách gieo vần nối hai dòng, tạo âm hưởng êm, liền mạch. "
            "Bước bốn là phần nhận xét trong đề; không có nó, câu trả lời mới chỉ là chỉ ra, chưa phải nhận xét."
        ),
    ),
    compare(
        "Vần chân và vần lưng — thuật ngữ cần phân biệt",
        [{"h": "Vần chân", "accent": (166, 64, 43),
          "items": ["Vần ở **cuối** dòng thơ.", "Phổ biến nhất trong lục bát.", "Ví dụ: hiên – lên."]},
         {"h": "Vần lưng", "accent": (194, 134, 47),
          "items": ["Vần ở **giữa** dòng (tiếng thứ 6 dòng 6 với tiếng thứ 8 dòng 8).", "Ít gặp hơn, thường ở ca dao.", "Không phải vần trong bài này."]}],
        note="Nếu em gọi đúng “vần chân”, người chấm biết em hiểu thuật ngữ. Nếu chỉ nói “gieo vần ở cuối dòng”, vẫn được điểm nhưng kém chính xác.",
        compact=True, size=26, kicker="Thuật ngữ", progress=0.22, header_right="VẦN CHÂN/LƯNG",
        narration=(
            "Phân biệt vần chân và vần lưng. Vần chân là vần ở cuối dòng thơ, phổ biến nhất trong lục bát, "
            "ví dụ hiên – lên. Vần lưng là vần ở giữa dòng, ít gặp hơn, thường thấy ở ca dao, và không phải vần trong bài này. "
            "Nếu em gọi đúng vần chân, người chấm biết em hiểu thuật ngữ; nếu chỉ nói gieo vần ở cuối dòng, "
            "vẫn được điểm nhưng kém chính xác."
        ),
    ),
    table(
        "Lỗi thường gặp khi làm câu 6",
        ["Lỗi", "Vì sao sai", "Sửa"],
        [["Chép cả bài rồi khoanh vần", "Không trả lời đúng yêu cầu “một khổ”", "Chỉ chép khổ em chọn"],
         ["Chỉ ra vần nhưng không nhận xét", "Thiếu phần “nhận xét” trong đề", "Thêm một câu về âm hưởng, nhịp"],
         ["Nói “vần lưng” khi là vần chân", "Sai thuật ngữ", "Kiểm tra: vần ở cuối dòng là vần chân"]],
        colw=[0.3, 0.36, 0.34],
        kicker="Sửa lỗi", progress=0.222, header_right="SỬA LỖI",
        narration=(
            "Ba lỗi thường gặp. Một, chép cả bài rồi khoanh vần — không trả lời đúng yêu cầu một khổ. "
            "Hai, chỉ ra vần nhưng không nhận xét — thiếu phần nhận xét trong đề. "
            "Ba, nói vần lưng khi thực ra là vần chân — sai thuật ngữ. Kiểm tra rất nhanh: nếu vần ở cuối dòng, đó là vần chân."
        ),
    ),
    quote(
        "Vần là sợi chỉ mảnh nối các dòng thơ lại — không nhìn thấy, nhưng thiếu nó, bài thơ rời ra từng mảnh.",
        "GHI NHỚ",
        note="Câu 6 không hỏi em cảm nhận vần hay hay dở. Nó hỏi em có nhìn ra sợi chỉ ấy không.",
        kicker="Chốt hạ", progress=0.224, header_right="CHỐT",
        narration=(
            "Vần là sợi chỉ mảnh nối các dòng thơ lại: không nhìn thấy, nhưng thiếu nó, bài thơ rời ra từng mảnh. "
            "Câu sáu không hỏi em cảm nhận vần hay hay dở; nó hỏi em có nhìn ra sợi chỉ ấy không. "
            "Hãy ghi vào sổ: năm cặp vần, đều ở tiếng thứ sáu, đều là vần chân — đó là câu trả lời cho mọi khổ em chọn."
        ),
        size=46,
    ),
], summary="Câu 6: gieo vần — hiên–lên, vần chân, vần bằng, cách nhận xét âm hưởng.")
