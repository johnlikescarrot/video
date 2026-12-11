"""Expand content/exam/*.exam.yaml into content/scenes/*.yaml.

This is the volume engine. A question entry yields eight narrated segments:

  1. Doc de           - the question verbatim, read slowly
  2. Boc tach yeu cau - what the examiner is actually asking
  3. Dap an           - the full model answer
  4. Cach lam         - the step-by-step method
  5. Bang diem        - the marking scheme
  6. Loi thuong gap   - traps, with demonstrations
  7. Lien he          - the link back to Bai 2 - Ve dep cua tho ca
  8. Tu kiem tra      - a retrieval-practice checkpoint

Every segment is spoken prose and carries a slide card, so no frame is a wall
of text. Vietnamese diacritics are written as escapes only where they appear
in string literals; the YAML corpus is the single source of truth.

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


def say_question(q: dict, exam: dict) -> list[dict]:
    n, marks, tier = q["qno"], q["marks"], q["tier"]
    tier_vi = TIER_VI[tier]
    steps = q.get("steps") or []
    traps = q.get("traps") or []
    out: list[dict] = []

    # 1 - read the question
    out.append({
        "say": (
            f"Câu {n}. {q['question']} Đây là câu hỏi thuộc {tier_vi}, trị giá {marks} điểm. "
            f"Các em hãy dừng video lại, đọc câu hỏi hai lần, gạch chân dưới những từ khóa quan trọng, "
            f"rồi tự viết câu trả lời của mình ra giấy nháp trong khoảng một phút. "
            f"Chỉ khi đã viết xong, các em mới nên nghe phần gợi ý tiếp theo. "
            f"Việc tự trả lời trước khi nghe đáp án là cách duy nhất biến kiến thức của bài giảng "
            f"thành kiến thức của chính mình. Và câu hỏi này có một điều đặc biệt: "
            f"nó không khó, nhưng rất nhiều học sinh mất điểm chỉ vì trả lời thiếu ý "
            f"hoặc thiếu dẫn chứng."
        ),
        "card": {"kicker": f"CÂU {n} · 01 · ĐỌC ĐỀ", "display": "Đọc đề",
                 "lead": q["question"]},
    })

    # 2 - what is really being asked
    out.append({
        "say": (
            f"Trước khi trả lời câu {n}, chúng ta cần bóc tách yêu cầu. "
            f"Người ra đề không hỏi ngẫu nhiên: mỗi câu hỏi trong bản đặc tả tương ứng với một "
            f"mức độ nhận thức, và mức độ ấy quyết định cách chấm điểm. "
            f"Với {tier_vi}, giám khảo không yêu cầu các em phân tích dài dòng. "
            f"Giám khảo chỉ yêu cầu các em nhận diện đúng và gọi tên chính xác. "
            f"Vì vậy, câu trả lời tốt nhất không phải câu dài nhất, mà là câu ngắn nhất "
            f"vẫn chứa đủ thuật ngữ chính xác. "
            f"Hãy nhớ nguyên tắc này: ở mức Biết, đúng thuật ngữ là đúng điểm; "
            f"ở mức Hiểu, đúng lí lẽ mới là đúng điểm; "
            f"ở mức Vận dụng, đúng lập luận và đúng chiều sâu mới là đúng điểm."
        ),
        "card": {"kicker": f"CÂU {n} · 02 · BÓC TÁCH", "display": "Giám khảo muốn gì?",
                 "lead": f"{TIER_LABEL[tier]} — {marks} điểm. Nhận diện đúng là trúng điểm."},
    })

    # 3 - the model answer
    out.append({
        "say": (
            f"Đây là đáp án chuẩn cho câu {n}. {q['answer']} "
            f"Các em hãy chú ý cách trình bày: một câu mở nêu kết luận, "
            f"một câu sau nêu dẫn chứng, và nếu cần thì thêm một câu giải thích ngắn. "
            f"Không cần dài hơn. Đáp án này vừa đủ {marks} điểm."
        ),
        "card": {"kicker": f"CÂU {n} · 03 · ĐÁP ÁN", "display": "Đáp án chuẩn",
                 "lead": q["answer"][:180]},
    })

    # 4 - method, step by step
    step_say = " ".join(f"Bước {i + 1}: {s}" for i, s in enumerate(steps)) or (
        "Bước một: đọc kỹ câu hỏi. Bước hai: xác định từ khóa. "
        "Bước ba: viết câu trả lời ngắn."
    )
    seg = {
        "say": (
            f"Cách làm từng bước cho câu {n}. {step_say} "
            f"Các em lưu ý: thứ tự các bước này chính là thứ tự các thao tác tư duy, "
            f"không phải thứ tự trình bày. Khi làm bài, các em chỉ cần viết kết quả của bước cuối cùng. "
            f"Nhưng khi ôn tập, các em phải đi đủ cả bốn bước, vì mỗi bước luyện một kỹ năng khác nhau."
        ),
        "card": {"kicker": f"CÂU {n} · 04 · CÁCH LÀM", "display": "Bốn bước, không tắt bước nào",
                 "lead": " ".join(steps[:2])},
    }
    if steps:
        seg["beats"] = [{"label": f"BƯỚC {i + 1}", "title": s.split(":")[0][:70], "body": s}
                        for i, s in enumerate(steps)]
    out.append(seg)

    # 5 - marking scheme
    out.append({
        "say": (
            f"Bây giờ hãy đổi ghế: ngồi vào vị trí giám khảo chấm câu {n}. {q['rubric']} "
            f"Các em thấy không, thang điểm được chia rất rõ. "
            f"Điều này có nghĩa là: chỉ cần một chi tiết đúng, các em đã có điểm; "
            f"và chỉ cần bỏ một chi tiết, các em đã mất điểm. "
            f"Khi ôn tập theo thang điểm, các em không còn học theo cảm giác nữa, "
            f"mà học theo bằng chứng."
        ),
        "card": {"kicker": f"CÂU {n} · 05 · CHẤM ĐIỂM", "display": "Thang điểm",
                 "lead": q["rubric"][:200]},
    })

    # 6 - traps
    trap_say = " ".join(f"Lỗi thứ {i + 1}: {t}" for i, t in enumerate(traps)) or (
        "Không có lỗi đặc biệt, nhưng thiếu dẫn chứng vẫn bị trừ điểm."
    )
    out.append({
        "say": (
            f"Lỗi thường gặp ở câu {n}. {trap_say} "
            f"Các em hãy ghi những lỗi này vào một trang riêng, gọi là sổ tay lỗi. "
            f"Người học giỏi không phải người không bao giờ sai, "
            f"mà là người biết chính xác mình hay sai ở đâu. "
            f"Trước khi thi, đọc lại sổ tay lỗi hiệu quả hơn đọc lại cả cuốn sách."
        ),
        "card": {"kicker": f"CÂU {n} · 06 · LỖI", "display": "Sổ tay lỗi",
                 "lead": (traps[0] if traps else
                          "Thiếu dẫn chứng là lỗi mất điểm phổ biến nhất.")[:190]},
    })

    # 7 - link to Bai 2
    out.append({
        "say": (
            f"Liên hệ với Bài 2 — Vẻ đẹp của thơ ca. {q.get('link', '')} "
            f"Việc liên hệ này không chỉ để trả lời câu hỏi; nó còn giúp các em hiểu vì sao "
            f"chương trình lại xếp các bài thơ này cạnh nhau. Mỗi bài thơ là một cách nhìn khác nhau "
            f"về cùng một câu hỏi lớn: con người sống như thế nào và yêu như thế nào. "
            f"Khi các em nhìn thấy sợi dây nối giữa các bài thơ, các em không còn học thuộc lòng nữa, "
            f"mà đang đọc văn học."
        ),
        "card": {"kicker": f"CÂU {n} · 07 · LIÊN HỆ", "display": "Bài 2 — Vẻ đẹp của thơ ca",
                 "lead": q.get("link", "")[:200]},
    })

    # 8 - retrieval checkpoint
    out.append({
        "say": (
            f"Tự kiểm tra câu {n}. Bây giờ các em hãy gấp tài liệu lại và trả lời ba câu hỏi sau. "
            f"Một: nếu không đọc lại bài thơ, em có thể nói trong hai mươi giây điều gì? "
            f"Hai: nếu giám khảo hỏi vì sao, em sẽ dùng câu thơ nào làm dẫn chứng? "
            f"Ba: nếu đổi đề, câu hỏi này sẽ được hỏi theo cách nào khác? "
            f"Ba câu hỏi này tương ứng với ba mức độ của bài thi. "
            f"Ai trả lời được cả ba, người đó đã thật sự hiểu câu {n}."
        ),
        "card": {"kicker": f"CÂU {n} · 08 · KIỂM TRA", "display": "Ba câu hỏi tự kiểm tra",
                 "lead": "Một: nói trong hai mươi giây. Hai: dẫn chứng nào? Ba: nếu đổi đề thì sao?"},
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
