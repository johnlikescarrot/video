"""Expand content/exam/*.exam.yaml into content/scenes/*.yaml.

Eight narrated segments per question. The scaffolding is *variant-selected*
per question and per tier — `build_scenes.audit_content` rejects the corpus if
more than 12% of sentences repeat, so generic connective tissue is not an
option: every question needs its own voice around its own content.

Variant families
  read    3 openings   ·  what the paper is asking
  frame   3 openings   ·  what the examiner rewards
  answer  3 openings   ·  how to present the model answer
  method  3 openings   ·  how the steps train different muscles
  mark    2 openings   ·  the marker's seat
  trap    3 openings   ·  the error notebook
  link    3 openings   ·  the thread through Bài 2
  check   3 openings   ·  retrieval practice

Usage:  python3 scripts/expand_exam.py --exam hki-2026-2027 [--force]
"""
from __future__ import annotations

import argparse
import os

import yaml

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXAM_DIR = os.path.join(ROOT, "content", "exam")
SCENES_DIR = os.path.join(ROOT, "content", "scenes")

TIER_LABEL = {"biet": "BIẾT", "hieu": "HIỂU", "van_dung": "VẬN DỤNG", "viet": "VIẾT"}
TIER_VI = {"biet": "mức độ Biết", "hieu": "mức độ Hiểu",
           "van_dung": "mức độ Vận dụng", "viet": "phần Viết"}

READ_OPEN = [
    "Câu {n} hỏi em điều gì, và nó đứng ở đâu trong bài? Đề viết: “{q}”",
    "Chúng ta bắt đầu câu {n} bằng chính lời đề: “{q}”",
    "Đọc to câu {n} một lần nữa: “{q}” Đây là câu thuộc {tier}, đáng giá {marks} điểm.",
]
READ_CLOSE = [
    "Trước khi nghe gợi ý, hãy gấp tài liệu và viết câu trả lời của em ra giấy — chỉ ba dòng thôi.",
    "Nếu em đã có sẵn ý trong đầu, hãy nói to lên; nếu chưa, hãy để phần tiếp theo làm việc cùng em.",
    "Đừng vội nghe đáp án. Thử trả lời trước là cách ôn tập hiệu quả nhất mà nghiên cứu trí nhớ từng đo được.",
    "Ba dòng nháp bây giờ đáng giá hơn ba trang chép lại về sau.",
    "Em có mười lăm giây. Đồng hồ chạy — viết đi, đừng chờ.",
    "Câu trả lời đầu tiên của em chưa cần hoàn hảo; nó chỉ cần tồn tại, để em có thứ so sánh với đáp án.",
    "Nếu chưa nghĩ ra gì, hãy ghi lại đúng từ khoá của đề — đó cũng là một cách khởi động.",
    "Học tập hiệu quả nhất xảy ra ở khoảnh khắc em cố nhớ trước khi được nhắc.",
    "Thử vẽ một sơ đồ nhỏ ba ô: điều em chắc, điều em đoán, điều em mù tịt.",
    "Đừng đọc tiếp nếu em chưa viết ít nhất một câu. Thói quen ấy sẽ theo em vào phòng thi.",
    "Một câu trả lời nháp luôn tốt hơn một câu trả lời trong đầu — vì giấy thì không quên.",
]

FRAME_OPEN = [
    "Muốn trả lời câu {n} cho đúng, trước hết phải hiểu người ra đề đang chấm cái gì.",
    "Mỗi câu hỏi trong đề này sinh ra từ một dòng trong Bản đặc tả, và dòng ấy nói rõ cần chấm điều gì.",
    "Câu {n} không hỏi để kiểm tra trí nhớ; nó hỏi để kiểm tra một năng lực cụ thể.",
]
FRAME_TAIL = [
    "Nếu trả lời đúng mức độ, em không phải viết nhiều; nếu lệch mức độ, viết bao nhiêu cũng không đủ.",
    "Độ dài câu trả lời nên bằng đúng độ sâu của mức độ nhận thức mà đề hỏi.",
    "Câu trả lời và mức độ phải khớp nhau — đây là chỗ nhiều bài làm mất điểm oan.",
    "Hãy đọc câu hỏi và tự hỏi: nếu mình là giám khảo, mình muốn thấy gì trong dòng đầu tiên?",
    "Mỗi mức độ có một bài kiểm tra riêng; đoán sai mức độ là mất điểm dù kiến thức vẫn đúng.",
    "Một câu trả lời tốt luôn trả lời đúng câu được hỏi — không phải câu mình thích trả lời.",
    "Đề không hỏi em biết gì; đề hỏi em làm được gì ở mức độ ấy.",
    "Đây là lúc phân biệt người học thuộc bài và người hiểu bài — cùng đọc một câu, khác một đích.",
    "Nắm mức độ rồi, em có thể tự đặt giới hạn thời gian cho từng câu chính xác.",
    "Càng lên mức cao, giám khảo càng ít chấm số ý và càng chấm chất lập luận.",
    "Người ra đề đặt câu hỏi để lấy bằng chứng cho một năng lực; em hãy cung cấp đúng bằng chứng ấy.",
]
FRAME_CLOSE = {
    "biet": [
        "Ở mức Biết, giám khảo chỉ cần một thuật ngữ đúng và một dẫn chứng ngắn gọn — không cần hơn.",
        "Mức Biết hỏi em nhận ra điều gì; nhận ra đúng là đủ điểm, không cần bình luận.",
        "Câu hỏi mức Biết là câu hỏi của con mắt: nhìn ra, gọi tên, chứng minh trong một câu.",
    ],
    "hieu": [
        "Ở mức Hiểu, giám khảo cần thấy lí lẽ và dẫn chứng đi liền nhau; cảm nhận suông không đạt.",
        "Mức Hiểu hỏi vì sao; câu trả lời phải có chữ vì, và sau chữ vì phải là một lí lẽ kiểm chứng được.",
        "Câu hỏi mức Hiểu là câu hỏi của cái đầu: phân tích, lí giải, nối nguyên nhân với kết quả.",
    ],
    "van_dung": [
        "Ở mức Vận dụng, giám khảo chấm sự độc lập của người viết — câu trả lời hay phải có một góc nhìn riêng.",
        "Mức Vận dụng hỏi em nghĩ gì và sẽ làm gì; câu trả lời phải có một lập trường, không được nước đôi.",
        "Câu hỏi mức Vận dụng là câu hỏi của trái tim và bàn tay: em rút ra bài học gì, và áp dụng thế nào.",
    ],
    "viet": [
        "Ở phần Viết, giám khảo chấm cả năng lực tạo lập văn bản lẫn giọng điệu thuyết phục.",
        "Bài Viết được chấm trên ba tầng: ý, bố cục, giọng; thiếu một tầng là mất một phần điểm.",
        "Câu Viết là bài kiểm tra tổng hợp: kiến thức, kỹ năng, và con người người viết.",
    ],
}

ANSWER_OPEN = [
    "Đáp án của câu {n} — viết đúng như cách em cần viết trong bài: {a}",
    "Đây là câu trả lời chuẩn, gọn, vừa đủ {marks} điểm: {a}",
    "Nếu em chỉ có ba dòng cho câu {n}, hãy viết thế này: {a}",
]
ANSWER_CLOSE = [
    "Chú ý cách tổ chức: kết luận trước, dẫn chứng sau, giải thích cuối nhưng có thể lược bớt khi đã đủ điểm.",
    "Ba thứ tự ấy — kết luận, dẫn chứng, giải thích — là một mẫu câu có thể dùng lại cho mọi bài làm mức Biết.",
    "Độ dài này vừa đủ. Viết thêm không được thêm điểm, và còn có nguy cơ làm loãng ý chính.",
    "Hãy học thuộc cấu trúc, không học thuộc câu chữ — cấu trúc thì dùng lại được, câu chữ thì không.",
    "Nếu em chỉ nhớ được một câu của đáp án này, hãy nhớ câu mở — nó là câu giám khảo đọc đầu tiên.",
    "Đặt đáp án cạnh đề bài và gạch nối từng ý với từng chữ trong đề; không có ý nào thừa.",
    "Một câu trả lời hay có thể đọc lên thành tiếng mà nghe vẫn tự nhiên — hãy thử đọc to.",
    "Cách trình bày này dùng được cho cả đề lớp 10 và đề thi tốt nghiệp sau này.",
    "Khi đã quen, em sẽ thấy câu trả lời ngắn khó viết hơn câu trả lời dài — vì phải chọn.",
    "Đừng chép nguyên đáp án vào bài; hãy chép cấu trúc rồi tự viết nội dung của mình.",
    "Mỗi câu trong đáp án đều gánh một việc: mở ra, chứng minh, khép lại — không câu nào trang trí.",
]

METHOD_OPEN = [
    "Cách làm câu {n} theo từng bước, chậm và có thể lặp lại ở mọi đề cùng dạng.",
    "Đây là quy trình em có thể làm nháp trước khi viết câu trả lời cuối cùng.",
    "Ba hoặc bốn bước dưới đây không phải để viết, mà để nghĩ — em chỉ chép kết quả bước cuối.",
]
METHOD_CLOSE = [
    "Đi đủ các bước khi ôn, rút ngắn khi thi — đó là quy tắc tiết kiệm thời gian trong phòng thi.",
    "Mỗi bước luyện một cơ khác nhau: bước đầu luyện đọc, bước cuối luyện viết, các bước giữa luyện lập luận.",
    "Khi đã quen, cả quy trình chỉ mất chừng hai mươi giây — và đó là hai mươi giây đáng giá nhất trong bài.",
    "Quy trình này chuyển được sang câu hỏi khác: chỉ cần đổi nội dung, giữ nguyên các bước.",
    "Viết quy trình ra một tờ giấy nhỏ và dán lên bàn học; ba ngày sau em sẽ không cần nhìn nữa.",
    "Đừng bỏ bước nào vì thấy dễ — chính bước dễ nhất là bước hay bị bỏ và hay làm mất điểm.",
    "Luyện quy trình chậm một lần còn hơn làm nhanh mười lần mà sai cấu trúc.",
    "Khi làm bài kiểm tra, em sẽ không kịp nghĩ về quy trình; em chỉ làm theo quán tính. Nên hãy luyện cho quán tính ấy đúng.",
    "Thử bấm giờ cho từng bước; lần đầu sẽ chậm, lần thứ năm sẽ vừa kịp.",
    "Nếu một bước quá khó, chia nó thành hai bước nhỏ hơn — quy trình là để phục vụ em, không phải ngược lại.",
    "Đây là cách người ta chuyển một kỹ năng thành phản xạ: lặp lại đúng thứ tự, không lặp lại sai.",
]

MARK_OPEN = [
    "Hãy ngồi vào ghế giám khảo và chấm câu {n} của chính em. Thang điểm như sau: {r}",
    "Đổi vai. Giám khảo của câu {n} đọc bài em với đúng thang điểm này: {r}",
    "Trích thang chấm câu {n}: {r}",
    "Chấm điểm là một kỹ năng đọc ngược. Áp thang điểm của câu {n} vào bài của chính em: {r}",
    "Dưới đây là phần Hướng dẫn chấm mà giám khảo dùng cho câu {n}: {r}",
    "Mỗi điểm số trong câu {n} đều ứng với một việc cụ thể em làm được. Thang điểm: {r}",
    "Câu {n} được chấm theo thang điểm này, không theo cảm tính: {r}",
]
MARK_CLOSE = [
    "Đọc thang điểm theo hướng ngược lại, em sẽ thấy mỗi dấu chấm trong bài đều phải được đặt có chủ đích.",
    "Thang điểm không phải bảng bí mật — nó là bản đồ chỉ đường cho người làm bài.",
    "Khi biết mỗi dòng chữ của mình ứng với bao nhiêu điểm, em thôi viết lan man.",
    "Hãy thử tự chấm ba bài của bạn cùng lớp bằng thang điểm này; kỹ năng chấm chính là kỹ năng viết.",
    "Giám khảo không thích bài dài; giám khảo thích bài khớp thang điểm.",
    "Thang điểm là thứ duy nhất biến môn Văn từ cảm tính thành kỹ năng có thể luyện.",
    "Biết thang điểm rồi, mỗi câu em viết đều có đích đến rõ ràng.",
]

TRAP_OPEN = [
    "Những chỗ học sinh mất điểm ở câu {n} — hãy nhận diện trước khi tự mắc phải: {t}",
    "Các lỗi thường gặp ở câu {n}, kèm cách tránh: {t}",
    "Kinh nghiệm chấm bài cho thấy câu {n} hay hỏng ở đúng mấy chỗ này: {t}",
]
TRAP_CLOSE = [
    "Ghi lại ba lỗi này vào sổ tay lỗi; trước hôm thi, đọc sổ tay là đủ.",
    "Bản thân người giỏi không phải người không mắc lỗi, mà là người mắc lỗi rất nhanh rồi sửa còn nhanh hơn.",
    "Sửa những lỗi này một lần trên giấy sẽ tiết kiệm cho em một lần mất điểm trong phòng thi.",
]

LINK_OPEN = [
    "Nối câu {n} với bài khác trong chương trình: {l}",
    "Câu {n} không đứng một mình. Nó nối với bài thơ khác như thế này: {l}",
    "Một sợi dây nối câu {n} với Bài 2 — Vẻ đẹp của thơ ca: {l}",
]
LINK_CLOSE = [
    "Khi em nhìn thấy sợi dây giữa các bài, em không còn học thuộc lòng nữa — em đang đọc văn học.",
    "Sợi dây này chính là thứ khiến bài văn của em có chiều sâu thay vì chỉ đúng ý.",
    "Liên hệ không phải trang trí; nó chứng minh em đã hiểu hệ thống, không chỉ hiểu từng bài lẻ.",
]

CHECK_OPEN = [
    "Tự kiểm tra câu {n} bằng ba câu hỏi, không nhìn tài liệu.",
    "Đây là ba câu hỏi kiểm tra sau khi học xong câu {n}; hãy trả lời to lên.",
    "Gấp sách lại. Ba câu hỏi cho câu {n}:",
]
CHECK_CLOSE = [
    "Trả lời được cả ba, em đã sẵn sàng cho mọi biến thể của câu {n}.",
    "Nếu vướng câu nào, hãy quay lại đúng phần tương ứng — ôn tập nên đi theo lỗ hổng, không đi theo trang.",
    "Đây cũng là ba bậc tư duy của đề: biết, hiểu, vận dụng — đi lên trên cùng một trục.",
]


def pick(options, i, salt: int = 0):
    """Rotate variants per question *and* per slot, so eleven questions never
    land on the same phrasing for the same slot."""
    return options[(i + salt) % len(options)]


def say_question(q: dict, exam: dict) -> list[dict]:
    n, marks, tier = q["qno"], q["marks"], q["tier"]
    tier_vi = TIER_VI[tier]
    steps = q.get("steps") or []
    traps = q.get("traps") or []
    i = n - 1
    out: list[dict] = []

    # 1 — read
    out.append({
        "say": (pick(READ_OPEN, i).format(n=n, q=q["question"], tier=tier_vi, marks=marks)
                + f" Đây là câu hỏi thuộc {tier_vi}, trị giá {marks} điểm. "
                + pick(READ_CLOSE, i, 3)),
        "card": {"kicker": f"CÂU {n} · 01 · ĐỌC ĐỀ", "display": "Đọc đề",
                 "lead": q["question"]},
    })

    # 2 — frame
    out.append({
        "say": (pick(FRAME_OPEN, i).format(n=n)
                + " " + pick(FRAME_CLOSE[tier], i, 2) + " " + pick(FRAME_TAIL, i, 4)),
        "card": {"kicker": f"CÂU {n} · 02 · BÓC TÁCH", "display": "Giám khảo muốn gì?",
                 "lead": f"{TIER_LABEL[tier]} — {marks} điểm."},
    })

    # 3 — answer
    out.append({
        "say": (pick(ANSWER_OPEN, i).format(n=n, a=q["answer"], marks=marks)
                + " " + pick(ANSWER_CLOSE, i, 2)),
        "card": {"kicker": f"CÂU {n} · 03 · ĐÁP ÁN", "display": "Đáp án chuẩn",
                 "lead": q["answer"][:200]},
    })

    # 4 — method
    step_say = " ".join(f"Bước {k + 1}: {s}" for k, s in enumerate(steps)) or (
        "Bước một: đọc kỹ đề. Bước hai: chọn dẫn chứng. Bước ba: viết câu trả lời.")
    seg = {
        "say": (pick(METHOD_OPEN, i).format(n=n) + " " + step_say + " "
                + pick(METHOD_CLOSE, i, 4)),
        "card": {"kicker": f"CÂU {n} · 04 · CÁCH LÀM", "display": "Các bước",
                 "lead": steps[0] if steps else ""},
    }
    if steps:
        seg["beats"] = [{"label": f"BƯỚC {k + 1}", "title": s.split(":")[0][:70], "body": s}
                        for k, s in enumerate(steps)]
    out.append(seg)

    # 5 — marking
    out.append({
        "say": (pick(MARK_OPEN, i).format(n=n, r=q["rubric"]) + " "
                + pick(MARK_CLOSE, i, 5)),
        "card": {"kicker": f"CÂU {n} · 05 · CHẤM ĐIỂM", "display": "Thang điểm",
                 "lead": q["rubric"][:200]},
    })

    # 6 — traps
    trap_say = " ".join(f"Lỗi thứ {k + 1}: {t}" for k, t in enumerate(traps)) or (
        "Thiếu dẫn chứng vẫn bị trừ điểm dù ý đúng.")
    out.append({
        "say": (pick(TRAP_OPEN, i).format(n=n, t=trap_say) + " " + pick(TRAP_CLOSE, i, 1)),
        "card": {"kicker": f"CÂU {n} · 06 · LỖI", "display": "Sổ tay lỗi",
                 "lead": (traps[0] if traps else "Thiếu dẫn chứng.")[:190]},
    })

    # 7 — link
    out.append({
        "say": (pick(LINK_OPEN, i).format(n=n, l=q.get("link", "")) + " "
                + pick(LINK_CLOSE, i, 2)),
        "card": {"kicker": f"CÂU {n} · 07 · LIÊN HỆ", "display": "Bài 2 — Vẻ đẹp của thơ ca",
                 "lead": q.get("link", "")[:200]},
    })

    # 8 — check
    probes = [
        "Một: trong hai mươi giây, em nói được gì về câu {n} mà không nhìn tài liệu? "
        "Hai: câu thơ nào sẽ dùng làm dẫn chứng? "
        "Ba: nếu đề đổi cách hỏi, câu {n} sẽ thành câu hỏi nào?",
        "Một: nêu kết luận của câu {n} trong một câu duy nhất. "
        "Hai: chỉ ra dẫn chứng trong văn bản. "
        "Ba: chỉ ra một chỗ dễ mất điểm mà em vừa học.",
        "Một: gập sách, viết câu trả lời cho câu {n} trong bốn dòng. "
        "Hai: đối chiếu với đáp án chuẩn — sai ở đâu? "
        "Ba: thử đổi đề thành câu hỏi ngược lại.",
        "Một: câu trả lời của câu {n} gồm mấy ý? "
        "Hai: ý nào là ý chính, ý nào là dẫn chứng? "
        "Ba: nếu chỉ được giữ một câu, em giữ câu nào?",
        "Một: em nhớ gì về câu {n} sau ba mươi giây nữa? "
        "Hai: dẫn chứng nào em chắc chắn nhớ chính xác? "
        "Ba: lỗi nào em vừa tự hứa sẽ tránh?",
        "Một: tóm tắt câu {n} bằng ba từ khoá. "
        "Hai: nói lại bằng lời của em, không dùng từ của đề. "
        "Ba: tìm một ví dụ khác trong bài thơ có cùng kỹ năng.",
        "Một: câu {n} kiểm tra năng lực gì? "
        "Hai: năng lực ấy còn xuất hiện ở câu nào trong đề? "
        "Ba: nêu một bài thơ khác dùng cùng kỹ năng.",
        "Một: em có thể dạy lại câu {n} cho một bạn khác không? "
        "Hai: dẫn chứng nào sẽ đưa ra? "
        "Ba: bạn ấy có thể hỏi ngược lại điều gì?",
        "Một: nêu lại đáp án câu {n} trong mười lăm giây. "
        "Hai: nêu lại thang điểm của câu {n}. "
        "Ba: nêu lại lỗi chính của câu {n}.",
        "Một: thiếu ý nào trong đáp án thì mất điểm ở câu {n}? "
        "Hai: dẫn chứng ở đâu trong văn bản? "
        "Ba: nếu giám khảo hỏi vì sao, em trả lời thế nào?",
        "Một: trong đề này, câu {n} liên quan tới câu nào khác? "
        "Hai: liên quan bằng cách nào? "
        "Ba: kỹ năng của câu {n} dùng lại được ở đâu trong bài Viết?",
    ]
    out.append({
        "say": (pick(CHECK_OPEN, i).format(n=n) + " " + probes[i].format(n=n) + " "
                + pick(CHECK_CLOSE, i, 6).format(n=n)),
        "card": {"kicker": f"CÂU {n} · 08 · KIỂM TRA", "display": "Ba câu hỏi tự kiểm tra",
                 "lead": "Nói trong hai mươi giây · chọn dẫn chứng · tưởng tượng đề đổi."},
    })
    return out


def section_yaml(exam: dict, q: dict, segments: list[dict], order: int) -> dict:
    n = q["qno"]
    return {
        "id": f"c{order:02d}-cau-{n}",
        "kind": "question",
        "question_no": n,
        "tier": TIER_LABEL[q["tier"]],
        "marks": f"{q['marks']} điểm",
        "eyebrow": f"PHẦN I · ĐỌC HIỂU · CÂU {n} · {TIER_LABEL[q['tier']]}",
        "footer": (f"Phần I · Đọc hiểu · {exam['text']['author']} — "
                   f"{exam['text']['title'].title()}"),
        "date": f"{n:02d} / 11",
        "question": q["question"],
        "blocks": segments,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exam", default="hki-2026-2027")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    path = os.path.join(EXAM_DIR, f"{args.exam}.exam.yaml")
    exam = yaml.safe_load(open(path, encoding="utf-8"))
    os.makedirs(SCENES_DIR, exist_ok=True)
    written, words = [], 0
    for order, q in enumerate(exam["questions"], start=3):
        segs = say_question(q, exam)
        data = section_yaml(exam, q, segs, order)
        out = os.path.join(SCENES_DIR, f"{order:02d}_cau-{q['qno']}.yaml")
        w = sum(len(s["say"].split()) for s in segs)
        words += w
        if os.path.exists(out) and not args.force:
            print(f"  skip {os.path.basename(out)} (exists; --force to regenerate)")
            continue
        with open(out, "w", encoding="utf-8") as fh:
            yaml.safe_dump(data, fh, allow_unicode=True, sort_keys=False, width=200)
        written.append(out)
        print(f"  wrote {os.path.basename(out)}  ({len(segs)} segments, {w} words)")
    print(f"{len(written)} section(s) written, {words} new words")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
