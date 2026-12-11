"""Reel 1 — open the notebook: what this film is, how to use it, how to plan 90 minutes."""
from __future__ import annotations

from .common import Reel, agenda, compare, divider, explain, quote, S, steps, table, title

REEL = Reel("intro", "Mở đầu · Cách dùng video", 1, [
    title(
        "Đề luyện tập theo ma trận · tự luận 100% · 90 phút làm bài",
        "NGỮ VĂN", "LỚP 10",
        kicker="Đề kiểm tra cuối học kỳ I · 2026–2027",
        subtitle="Dựng theo tài liệu MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026–2027: "
                   "40% Biết · 30% Hiểu · 30% Vận dụng · 10,0 điểm · 11 câu hỏi.",
        meta=[{"k": "Phần I", "v": "Đọc hiểu · 10 câu · 6,0 điểm"},
              {"k": "Phần II", "v": "Viết · 1 câu · 4,0 điểm"},
              {"k": "Ngữ liệu", "v": "Thơ trữ tình hiện đại — bài thơ in trọn trong video"},
              {"k": "Cách dùng", "v": "Dừng video, tự viết, rồi mới nghe gợi ý"}],
        foot="Ngữ liệu và đáp án biên soạn riêng cho đề luyện tập; không phải đề thi chính thức.",
        progress=0.0, header_left="VỞ ÔN THI", header_right="BÌA",
        narration=(
            "Chào các em học sinh lớp mười. Đây là video ôn tập đề kiểm tra cuối học kì một môn Ngữ văn, "
            "năm học hai nghìn không trăm hai mươi sáu, hai nghìn không trăm hai mươi bảy. "
            "Video đi qua toàn bộ mười một câu hỏi của đề: mười câu đọc hiểu và một câu viết bốn điểm. "
            "Với từng câu, em sẽ thấy đề bài, cách phân tích yêu cầu, dàn ý trả lời, một bài mẫu ngắn, "
            "và những lỗi thường mất điểm. Cách dùng tốt nhất rất đơn giản: khi video nêu câu hỏi, hãy dừng lại, "
            "tự viết câu trả lời của mình, rồi mới bấm xem gợi ý và so sánh."
        ),
        min_hold=9, tail=1.6,
    ),
    agenda(
        "Sáu chặng của buổi ôn tập",
        [{"t": "Mở đề và nhìn toàn cảnh", "s": "Cấu trúc, ma trận, cách chia 90 phút", "m": "12 phút"},
         {"t": "Đọc ngữ liệu", "s": "Ba lượt đọc: nghe, nhìn, hỏi", "m": "9 phút"},
         {"t": "Sáu câu nhận biết", "s": "Thể thơ, nhân vật trữ tình, hình ảnh, tu từ, gieo vần", "m": "45 phút"},
         {"t": "Ba câu thông hiểu", "s": "Giá trị thẩm mĩ, tác dụng biểu đạt, cảm hứng", "m": "42 phút"},
         {"t": "Câu vận dụng", "s": "Bài học và liên hệ cá nhân", "m": "16 phút"},
         {"t": "Bài viết 4,0 điểm", "s": "Thuyết phục từ bỏ một thói quen — dàn ý và bài mẫu", "m": "95 phút"}],
        kicker="Lộ trình",
        lead="Mỗi chặng có một mục tiêu riêng và một mốc thời gian để em tự đối chiếu. "
             "Chặng nào cũng có phần dừng để em viết trước khi xem đáp án.",
        progress=0.004, header_right="LỘ TRÌNH",
        narration=(
            "Buổi ôn tập chia làm sáu chặng. Chặng một, mở đề và nhìn toàn cảnh: cấu trúc đề, ma trận điểm, "
            "và cách chia chín mươi phút. Chặng hai, đọc ngữ liệu theo ba lượt. "
            "Chặng ba, sáu câu nhận biết. Chặng bốn, ba câu thông hiểu. Chặng năm, câu vận dụng. "
            "Chặng sáu, bài viết bốn điểm — phần dài nhất, vì đây là chỗ nhiều bạn mất nhiều điểm nhất. "
            "Mỗi chặng đều có một mục tiêu và một mốc thời gian, để em biết mình đang đi đâu và còn bao xa."
        ),
    ),
    explain(
        "Ba nguyên tắc học cùng video này",
        body=["Video này không phải một bài giảng để nghe thụ động. Nó được thiết kế như một "
              "**phiên làm bài có hướng dẫn**: có đề, có thời gian, có khoảng trống để em viết, và có tiêu chí "
              "để em tự chấm."],
        numbered=[
            "**Viết trước, nghe sau.** Ở mỗi câu, video dành một khoảng lặng. Hãy dừng và viết câu trả lời của em trước khi nghe gợi ý.",
            "**So theo tiêu chí, không so theo cảm giác.** Mỗi câu có một khung điểm. Đối chiếu câu trả lời với khung ấy để biết mình mất điểm ở đâu.",
            "**Ghi lại lỗi, không chỉ ghi đáp án.** Một cuốn sổ lỗi — sai kiểu gì, vì sao sai, sửa thế nào — có giá trị hơn mười bài mẫu đọc qua.",
        ],
        callout={"label": "Nếu em chỉ có 20 phút",
                 "text": "Xem chặng 1, chặng 6 và bảng tự rà soát ở cuối. Ba phần này cho em khung điểm "
                         "và tiêu chí chấm — phần còn lại có thể xem lại sau, theo từng câu yếu của em."},
        aside={"label": "Cần chuẩn bị", "bullets": [
            "Một cuốn vở ôn thi riêng.",
            "Bút hai màu: một để viết, một để sửa.",
            "Điện thoại bấm giờ 90 phút.",
            "Tâm thế: đây là phòng thi thu nhỏ."]},
        kicker="Cách học", progress=0.008, header_right="NGUYÊN TẮC",
        narration=(
            "Ba nguyên tắc học cùng video. Thứ nhất, viết trước, nghe sau: ở mỗi câu, video dành một khoảng lặng "
            "để em viết, rồi mới đưa gợi ý. Thứ hai, so theo tiêu chí chứ không so theo cảm giác: mỗi câu có một khung điểm, "
            "đối chiếu câu trả lời với khung ấy để biết mình mất điểm ở đâu. Thứ ba, ghi lại lỗi chứ đừng chỉ ghi đáp án: "
            "một cuốn sổ lỗi có giá trị hơn mười bài mẫu đọc qua. Nếu em chỉ có hai mươi phút, hãy xem chặng một, "
            "chặng sáu và bảng tự rà soát ở cuối — ba phần này cho em khung điểm và tiêu chí chấm."
        ),
    ),
    table(
        "Ma trận đề — nhìn một lần, nhớ cả buổi",
        ["Kĩ năng", "Nội dung", "Biết", "Hiểu", "Vận dụng", "Điểm"],
        [["Đọc hiểu", "Thơ trữ tình hiện đại", "6 câu · 3,0", "3 câu · 2,0", "1 câu · 1,0", "6,0"],
         ["Viết", "Thuyết phục từ bỏ một thói quen / quan niệm", "1,0", "1,0", "2,0", "4,0"],
         ["Tổng", "", "4,0 · 40%", "3,0 · 30%", "3,0 · 30%", "10,0"]],
        colw=[0.13, 0.37, 0.13, 0.13, 0.12, 0.12],
        foot="Nguồn: mục I. Ma trận đề kiểm tra — tài liệu MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026–2027.",
        kicker="Ma trận", progress=0.012, header_right="MA TRẬN",
        narration=(
            "Đây là ma trận đề, nhìn một lần và nhớ cả buổi. Phần đọc hiểu gồm mười câu, sáu điểm: sáu câu nhận biết "
            "ba điểm, ba câu thông hiểu hai điểm, một câu vận dụng một điểm. Phần viết một câu, bốn điểm, "
            "được chấm tích hợp: một điểm biết, một điểm hiểu, hai điểm vận dụng. Tổng lại đúng bốn mươi phần trăm biết, "
            "ba mươi phần trăm hiểu, ba mươi phần trăm vận dụng. Một điều rất thực dụng: chỉ cần làm chắc phần biết "
            "và phần hiểu, em đã có bảy điểm trước khi viết bài."
        ),
    ),
    steps(
        "Chia 90 phút — bốn mốc không được vượt",
        [{"t": "0–5 phút · Đọc đề", "d": "Đọc trọn đề một lượt, gạch yêu cầu, xác định điểm từng câu.", "tag": "5'"},
         {"t": "5–40 phút · Đọc hiểu", "d": "Trả lời 10 câu theo thứ tự dễ trước, chừa 3 phút rà lại.", "tag": "35'"},
         {"t": "40–85 phút · Viết", "d": "5 phút lập dàn ý, 35 phút viết, 5 phút đọc lại và sửa lỗi.", "tag": "45'"},
         {"t": "85–90 phút · Rà soát", "d": "Kiểm tra chính tả, câu, dẫn chứng; bổ sung ý còn thiếu.", "tag": "5'"}],
        note="Mốc quan trọng nhất là phút 40: chưa xong đọc hiểu vẫn phải chuyển sang viết, vì bài viết chiếm gần nửa số điểm.",
        note_label="Cảnh báo thời gian", progress=0.016, header_right="CHIA THỜI GIAN",
        narration=(
            "Chia chín mươi phút thành bốn mốc. Năm phút đầu đọc đề và gạch yêu cầu. Từ phút năm đến phút bốn mươi, "
            "trả lời mười câu đọc hiểu, câu dễ làm trước, chừa ba phút rà lại. Từ phút bốn mươi đến tám mươi lăm, viết bài: "
            "năm phút lập dàn ý, ba mươi lăm phút viết, năm phút đọc lại. Năm phút cuối rà soát chính tả và bổ sung ý thiếu. "
            "Mốc quan trọng nhất là phút bốn mươi: dù chưa xong đọc hiểu, em vẫn phải chuyển sang viết, "
            "vì bài viết chiếm gần một nửa số điểm."
        ),
    ),
    quote(
        "Một bài thi không đo em thông minh đến đâu, nó đo em có biết cách đi qua từng câu hỏi hay không.",
        "NGUYÊN TẮC LÀM BÀI",
        note="Vì vậy video này dạy cách đi, không chỉ dạy đáp án. Mỗi câu hỏi là một bước chân có chủ đích.",
        kicker="Ghi vào đầu", progress=0.019, header_right="TƯ DUY",
        narration=(
            "Một bài thi không đo em thông minh đến đâu, nó đo em có biết cách đi qua từng câu hỏi hay không. "
            "Vì thế video này dạy cách đi, không chỉ dạy đáp án. Mỗi câu hỏi là một bước chân có chủ đích, "
            "và mỗi bước đều để lại điểm trên giấy."
        ),
        size=56,
    ),
], summary="Mở đề: cấu trúc, ma trận, nguyên tắc học, cách chia 90 phút.")
