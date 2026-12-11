#!/usr/bin/env python3
"""Deck planner: turn `content/exam.json` + `content/chapters/*.md` into segments.

Chapter DSL (one block per blank-line-separated group)::

    # CHƯƠNG 05 · Câu 1 · Thể thơ        chapter card
    @question 1                          emits the exam question slide right after the card
    > phụ đề chương                      chapter subtitle
    ## Tiêu đề phụ                       section kicker for the following slides
    **Ý chính.** Phần giải thích...      prose slide; bold lead becomes the headline
    **Đoạn tiếp.** ...                   consecutive prose blocks are merged into one calm slide
    - **Nhãn:** nội dung                 list items; consecutive items become one slide
    - nội dung
    > Câu trích dẫn                      pull-quote slide (attribution: next `— Tác giả` line)
    [[luyen]] 60 | Tiêu đề | Gợi ý | lời dẫn     timed practice room
    @answer                              emits the answer guide + common-mistake slides
    @cover                               exam cover slide (uses content/exam.json)
    @poem                                poem slide from content/exam.json
    @table matrix                        score-matrix table slide
    @table points                        level/points table slide

Slide N is narrated by clip N, so voice-over and visuals can never drift.
"""
from __future__ import annotations

import json
import re
from dataclasses import asdict, dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHAPTER_DIR = ROOT / "content" / "chapters"
EXAM_PATH = ROOT / "content" / "exam.json"
TEACHING_PATH = ROOT / "content" / "teaching.json"

BOLD = re.compile(r"\*\*(.+?)\*\*")
MERGE_CHARS = 190          # prose blocks merge while the slide stays comfortable


@dataclass
class Segment:
    index: int = 0
    chapter: str = ""
    kind: str = "narration"          # narration | chapter | question | answer | practice
    layout: str = "prose"
    narration: str = ""
    title: str = ""
    subtitle: str = ""
    kicker: str = ""
    body: list = field(default_factory=list)
    bullets: list = field(default_factory=list)
    chips: list = field(default_factory=list)
    note: str = ""
    footer: str = "ĐỀ LUYỆN TẬP THEO MA TRẬN"
    footer_note: str = ""
    number: str = ""
    question_id: int | None = None
    question: dict | None = None
    poem: dict | None = None
    table: dict | None = None
    quote: str = ""
    attribution: str = ""
    seconds: float | None = None     # fixed length (practice timers)
    audio: str | None = None
    duration: float | None = None

    def to_dict(self) -> dict:
        return asdict(self)


def clean_spoken(text: str) -> str:
    text = BOLD.sub(r"\1", text)
    text = text.replace("**", "").replace("→", ", ").replace("·", ",")
    text = re.sub(r"[|]+", ", ", text)
    text = re.sub(r"[,]{2,}", ",", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def _list_item(line: str) -> dict:
    raw = line[2:].strip()
    m = re.match(r"\*\*(.+?)\*\*\s*(.*)$", raw)
    if m:
        return {"label": m.group(1).rstrip(":：.").strip(), "text": m.group(2).strip()}
    return {"label": "", "text": raw}


# ── chapter parser ───────────────────────────────────────────────────────
def parse_chapter(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    meta = {"title": "", "subtitle": "", "question": None, "blocks": []}
    blocks = meta["blocks"]
    section = ""
    para: list[str] = []
    items: list[dict] = []
    quote: list[str] = []
    attribution = ""

    def flush():
        nonlocal para, items, quote, attribution
        if para:
            joined = " ".join(para).strip()
            m = BOLD.match(joined)
            if m:
                title = m.group(1).strip().rstrip(".")
                rest = joined[m.end():].strip()
                blocks.append({"type": "prose", "title": title,
                               "body": [f"**{title}.** {rest}"] if rest else [], "section": section})
            else:
                blocks.append({"type": "prose", "title": "", "body": [joined], "section": section})
            para = []
        if items:
            blocks.append({"type": "list", "items": items, "section": section})
            items = []
        if quote:
            blocks.append({"type": "quote", "quote": " ".join(q.strip() for q in quote),
                           "attribution": attribution, "section": section})
            quote = []
            attribution = ""

    for line in text.splitlines():
        s = line.rstrip()
        stripped = s.strip()
        if stripped.startswith(">"):
            block = stripped.lstrip(">").strip()
            if block:
                quote.append(block)
            else:
                flush()
            continue
        if not stripped:
            flush()
            continue
        if stripped.startswith("# ") and not meta["title"]:
            meta["title"] = stripped[2:].strip()
            continue
        if stripped.startswith("@question"):
            meta["question"] = int(re.search(r"\d+", stripped).group())
            continue
        if stripped.startswith("> ") and not blocks and not para and not items and not meta["subtitle"]:
            meta["subtitle"] = stripped[2:].strip()
            continue
        if stripped.startswith("@"):
            flush()
            blocks.append({"type": "directive", "name": stripped[1:].split()[0],
                           "arg": stripped[1:].split(maxsplit=1)[1] if len(stripped.split()) > 1 else "",
                           "section": section})
            continue
        if s.startswith("## "):
            flush()
            section = s[3:].strip()
            continue
        if s.startswith("- "):
            if para or quote:
                flush()
            items.append(_list_item(s))
            continue
        if stripped.startswith("[[luyen]]"):
            flush()
            parts = [p.strip() for p in stripped[len("[[luyen]]"):].split("|")]
            blocks.append({"type": "practice", "seconds": float(parts[0] or 60),
                           "title": parts[1] if len(parts) > 1 else "Tự luyện",
                           "hint": parts[2] if len(parts) > 2 else "",
                           "narration": parts[3] if len(parts) > 3 else "", "section": section})
            continue
        if stripped.startswith("— ") and quote:
            attribution = stripped[2:].strip()
            continue
        if items or quote:
            flush()
        para.append(stripped)
    flush()
    return meta


# ── deck builder ─────────────────────────────────────────────────────────
def build_deck() -> dict:
    exam = json.loads(EXAM_PATH.read_text(encoding="utf-8"))
    questions = {q["id"]: q for q in exam["questions"]}
    teaching = json.loads(TEACHING_PATH.read_text(encoding="utf-8")) if TEACHING_PATH.exists() else {}
    segments: list[Segment] = []
    chapters = sorted(CHAPTER_DIR.glob("*.md"))
    if not chapters:
        raise SystemExit("content/chapters is empty")

    def add(seg: Segment) -> Segment:
        seg.index = len(segments)
        segments.append(seg)
        return seg

    for ci, path in enumerate(chapters, start=1):
        meta = parse_chapter(path)
        raw = meta["title"]
        m = re.match(r"(CHƯƠNG\s*\d+)\s*[·:\-]?\s*(.*)$", raw, re.IGNORECASE)
        label = "CHƯƠNG " + f"{ci:02d}"
        title = (m.group(2).strip() if m and m.group(2) else raw).strip()
        qid = meta["question"]
        add(Segment(
            chapter=label, kind="chapter", layout="chapter", number=f"{ci:02d}",
            title=title, subtitle=meta["subtitle"], kicker=label, footer=label,
            narration=clean_spoken(f"{label}. {title}. {meta['subtitle']}"),
        ))
        if qid:
            q = questions[qid]
            part = "ĐỌC HIỂU" if qid < 11 else "VIẾT"
            add(Segment(
                chapter=label, kind="question", layout="question",
                kicker=f"{part} · CÂU {qid:02d} / 11", question_id=qid, question=q,
                title=f"Câu {qid}", footer=f"CÂU {qid:02d} / 11",
                narration=clean_spoken(
                    f"Câu {qid}. Mức độ {q['level']}. {q['points']:g} điểm. Đề bài: {q['prompt']} "
                    "Các em hãy dừng video và viết câu trả lời ra giấy trước khi nghe phần hướng dẫn."),
            ))
            teach = teaching.get(str(qid))
            if teach:
                t = teach
                add(Segment(
                    chapter=label, kind="teaching", layout="prose", kicker="HƯỚNG DẪN TỪNG BƯỚC",
                    title="Bốn bước để làm câu này", body=[f"**Mở.** {t['open']}"],
                    bullets=[{"label": a, "text": b} for a, b in t.get("approach", [])],
                    narration=clean_spoken(t["open"] + " " + " ".join(f"{a}. {b}" for a, b in t.get("approach", []))),
                    footer=f"CÂU {qid:02d} / 11"))
                add(Segment(
                    chapter=label, kind="teaching", layout="numbered", kicker="QUY TRÌNH LÀM BÀI",
                    title=f"Câu {qid} · thao tác theo thứ tự", bullets=[{"label": a, "text": b} for a, b in t.get("approach", [])],
                    narration=clean_spoken("Lần lượt từng thao tác. " + " ".join(f"Bước {i+1}: {a}. {b}" for i, (a, b) in enumerate(t.get("approach", [])))),
                    footer=f"CÂU {qid:02d} / 11"))
                for chunk in t.get("deep", []):
                    m_lead = re.match(r"\*\*(.+?)\*\*\s*(.*)$", chunk)
                    lead, rest = (m_lead.group(1).strip().rstrip("."), m_lead.group(2).strip()) if m_lead else ("", chunk)
                    add(Segment(
                        chapter=label, kind="teaching", layout="prose", kicker="PHÂN TÍCH SÂU",
                        title=lead, body=[rest] if rest else [],
                        narration=clean_spoken(chunk),
                        footer=f"CÂU {qid:02d} / 11"))
                if t.get("practice"):
                    pr = t["practice"]
                    add(Segment(
                        chapter=label, kind="practice", layout="practice", kicker="PHÒNG LUYỆN TẬP",
                        title=pr["title"], seconds=float(pr["seconds"]), body=[pr.get("hint", "")], note=pr.get("hint", ""),
                        narration=clean_spoken(pr.get("narration", "")), footer=f"CÂU {qid:02d} / 11"))
                if qid == 11:
                    add(Segment(
                        chapter=label, kind="practice", layout="practice", kicker="PHÒNG LUYỆN TẬP · BÀI VIẾT",
                        title="Viết trọn bài trong 20 phút", seconds=1200,
                        body=["Viết đủ ba phần, khoảng 500–600 chữ, theo dàn ý đã ghi. Đây là bản nháp đầu tiên, chưa cần hoàn hảo."],
                        note="Sau khi viết xong, hãy tự chấm theo thang điểm ba tầng ở phần sau.",
                        narration=clean_spoken("Bây giờ là phòng luyện tập lớn nhất của buổi học. Hãy viết trọn bài trong hai mươi phút. Đừng dừng lại để sửa từng câu, hãy viết theo dàn ý rồi sửa sau. Đồng hồ bên phải đếm ngược hai mươi phút, các em có thể tạm dừng video nếu cần thêm thời gian."),
                        footer="CÂU 11 / 11"))
                    add(Segment(
                        chapter=label, kind="practice", layout="practice", kicker="PHÒNG LUYỆN TẬP · TỰ CHẤM",
                        title="Tự chấm bài của mình", seconds=600,
                        body=["Đọc lại bài, đối chiếu ba tầng điểm: biết, hiểu, vận dụng. Ghi ra hai điều làm tốt và một điều cần sửa."],
                        note="Tự chấm là kỹ năng quan trọng nhất trước kỳ thi.",
                        narration=clean_spoken("Phòng luyện tập thứ hai của câu mười một. Hãy đọc lại bài viết của mình và tự chấm theo ba tầng điểm. Ghi ra hai điều em làm tốt và một điều em cần sửa. Các em có mười phút."),
                        footer="CÂU 11 / 11"))

        for b in meta["blocks"]:
            section = b.get("section") or ""
            if b["type"] == "prose":
                narration = clean_spoken(" ".join(filter(None, [b.get("title", "")] + b.get("body", []))))
                size = sum(len(x) for x in b.get("body", []))
                prev = segments[-1]
                if (prev.layout == "prose" and prev.chapter == label and prev.kicker == section
                        and size < MERGE_CHARS and sum(len(x) for x in prev.body) < MERGE_CHARS + 80):
                    prev.body.extend(b.get("body", []))
                    prev.narration = (prev.narration + " " + narration).strip()
                    continue
                add(Segment(chapter=label, layout="prose", kicker=section, title=b.get("title", ""),
                            body=[x for x in b.get("body", []) if x], narration=narration,
                            footer=f"CÂU {qid:02d} / 11" if qid else "ĐỀ LUYỆN TẬP THEO MA TRẬN"))
            elif b["type"] == "list":
                words = [(it["label"] + ". " if it["label"] else "") + it["text"] for it in b["items"]]
                add(Segment(
                    chapter=label, layout="numbered" if all(i["label"] for i in b["items"]) else "bullets",
                    kicker=section, title=section or "", bullets=b["items"],
                    narration=clean_spoken(" ".join(words)),
                    footer=f"CÂU {qid:02d} / 11" if qid else "ĐỀ LUYỆN TẬP THEO MA TRẬN"))
            elif b["type"] == "quote":
                add(Segment(chapter=label, layout="quote", kicker=section, quote=b["quote"],
                            attribution=b.get("attribution", ""),
                            narration=clean_spoken(b["quote"] + " " + b.get("attribution", ""))))
            elif b["type"] == "practice":
                add(Segment(
                    chapter=label, kind="practice", layout="practice", kicker="PHÒNG LUYỆN TẬP",
                    title=b["title"], seconds=b["seconds"],
                    body=[b["hint"]] if b.get("hint") else [], note=b.get("hint", ""),
                    narration=clean_spoken(b.get("narration", "")),
                    footer=f"CÂU {qid:02d} / 11" if qid else "ĐỀ LUYỆN TẬP THEO MA TRẬN"))
            elif b["type"] == "directive":
                name = b["name"]
                if name == "cover":
                    add(Segment(
                        chapter=label, layout="cover", kicker="Đề luyện tập theo ma trận",
                        title=f"{exam['title']} · {exam['subject']} {exam['grade']}".replace(" · ", "\n", 0),
                        subtitle=exam["school_year"], chips=[
                            f"Thời gian: {exam['duration_minutes']} phút",
                            exam["format"], f"{len(exam['questions'])} câu · 10,0 điểm", exam["code"]],
                        footer_note="Tài liệu ma trận: MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx",
                        narration=clean_spoken(
                            f"Đề kiểm tra cuối học kỳ một, môn {exam['subject']}, {exam['grade']}, "
                            f"{exam['school_year']}. Thời gian làm bài {exam['duration_minutes']} phút, "
                            f"hình thức tự luận một trăm phần trăm. Đề gồm {len(exam['questions'])} câu, "
                            "tổng cộng mười điểm."),
                        footer="ĐỀ SỐ 01"))
                elif name == "poem":
                    poem = exam["poem"]
                    lines = " ".join(line for st in poem["stanzas"] for line in st)
                    add(Segment(
                        chapter=label, kind="poem", layout="poem", kicker="NGỮ LIỆU · ĐỌC HIỂU",
                        title=poem["title"], poem=poem, note=poem["note"],
                        narration=clean_spoken(f"Ngữ liệu đọc hiểu. Bài thơ {poem['title']}. {lines} "
                                               "Các em hãy đọc chậm một lượt, ghi lại những hình ảnh "
                                               "và từ ngữ gây ấn tượng nhất."),
                        footer="NGỮ LIỆU"))
                elif name == "table":
                    add(table_segment(exam, b["arg"], label))
                elif name == "answer":
                    if not qid:
                        raise SystemExit(f"@answer outside a @question chapter: {path}")
                    q = questions[qid]
                    add(Segment(
                        chapter=label, kind="answer", layout="prose",
                        kicker="ĐÁP ÁN GỢI Ý · CÁCH TRÌNH BÀY", title=f"Hướng dẫn trả lời câu {qid}",
                        body=[f"**Định hướng.** {q['answer_guide']}"],
                        narration=clean_spoken(f"Đáp án gợi ý cho câu {qid}. {q['answer_guide']}"),
                        footer=f"CÂU {qid:02d} / 11"))
                    add(Segment(
                        chapter=label, kind="answer", layout="bullets",
                        kicker="LỖI THƯỜNG GẶP · ĐIỀU CẦN TRÁNH", title="Ba điều cần tránh khi làm câu này",
                        bullets=[{"label": f"Lỗi {i+1}", "text": p} for i, p in enumerate(q.get("pitfalls", []))],
                        narration=clean_spoken("Những lỗi thường gặp. " + " ".join(q.get("pitfalls", []))
                                               + " Hãy đọc lại câu trả lời của mình và tự kiểm tra ba điểm này."),
                        footer=f"CÂU {qid:02d} / 11"))
                    if q.get("samples"):
                        add(Segment(
                            chapter=label, layout="quote", kicker="MẪU CÂU · CÁCH DIỄN ĐẠT",
                            quote=q["samples"][0].split(": ", 1)[-1].strip("“”"),
                            attribution=q["samples"][0].split(":", 1)[0],
                            narration=clean_spoken("Một cách diễn đạt tham khảo. " + q["samples"][0]),
                            footer=f"CÂU {qid:02d} / 11"))
                    if q.get("outline"):
                        add(Segment(
                            chapter=label, layout="numbered", kicker="DÀN Ý CHI TIẾT",
                            title="Khung bài viết theo từng phần",
                            bullets=[{"label": a, "text": t} for a, t in q["outline"]],
                            narration=clean_spoken("Dàn ý chi tiết. " + " ".join(f"{a}. {t}" for a, t in q["outline"])),
                            footer=f"CÂU {qid:02d} / 11"))
                    if q.get("rubric"):
                        add(Segment(
                            chapter=label, layout="bullets", kicker="THANG ĐIỂM · 4,0 ĐIỂM",
                            title="Ba tầng điểm của bài viết",
                            bullets=[{"label": a, "text": t} for a, t in q["rubric"]],
                            narration=clean_spoken("Thang điểm. " + " ".join(f"{a}. {t}" for a, t in q["rubric"])),
                            footer=f"CÂU {qid:02d} / 11"))
                else:
                    raise SystemExit(f"unknown directive @{name} in {path}")
    return {"exam": exam, "segments": [s.to_dict() for s in segments]}


def table_segment(exam: dict, arg: str, label: str) -> Segment:
    m = exam["matrix"]
    if arg == "matrix":
        head = ["Kĩ năng", "Nội dung / đơn vị kiến thức", "Biết", "Hiểu", "Vận dụng", "Điểm", "Tỉ lệ"]
        rows = []
        for r in m["rows"]:
            rows.append([r["skill"], r["content"],
                         f"{r['bieu_biet'][0]} câu · {r['bieu_biet'][1]:g}đ".replace(".", ","),
                         f"{r['thong_hieu'][0]} câu · {r['thong_hieu'][1]:g}đ".replace(".", ","),
                         f"{r['van_dung'][0]} câu · {r['van_dung'][1]:g}đ".replace(".", ","),
                         f"{r['total']:g}".replace(".", ","), r["percent"]])
        rows.append(["Tổng", "Toàn đề · tự luận 100%", "40% · 4,0đ", "30% · 3,0đ", "30% · 3,0đ", "10,0", "100%"])
        narration = ("Ma trận đề. Dòng thứ nhất, đọc hiểu với văn bản thơ trữ tình hiện đại: sáu câu nhận biết "
                     "ba điểm, ba câu thông hiểu hai điểm, một câu vận dụng một điểm, tổng sáu điểm, sáu mươi phần trăm. "
                     "Dòng thứ hai, phần viết về thuyết phục người khác từ bỏ một thói quen hay một quan niệm: "
                     "tích hợp ba mức biết một điểm, hiểu một điểm, vận dụng hai điểm, tổng bốn điểm, bốn mươi phần trăm. "
                     "Tổng toàn đề bốn mươi phần trăm biết, ba mươi phần trăm hiểu, ba mươi phần trăm vận dụng.")
        return Segment(chapter=label, layout="table", kicker="MA TRẬN ĐỀ KIỂM TRA",
                       title="Ma trận đề kiểm tra cuối học kì I · Ngữ văn 10",
                       table={"head": head, "rows": rows, "weights": [1.1, 2.8, 1.15, 1.15, 1.15, 0.8, 0.85],
                              "row_height": 108},
                       note="Nguồn: MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx",
                       narration=clean_spoken(narration), footer="MA TRẬN")
    if arg == "points":
        head = ["Mức độ", "Số câu", "Điểm", "Tỉ lệ", "Vị trí trong đề"]
        rows = [
            ["Nhận biết", "6 câu", "3,0", "30%", "Câu 1 – Câu 6 · Đọc hiểu"],
            ["Thông hiểu", "3 câu", "2,0", "20%", "Câu 7 – Câu 9 · Đọc hiểu"],
            ["Vận dụng", "1 + 1 câu", "1,0 + 2,0", "30%", "Câu 10 · Câu 11 (Viết)"],
            ["Viết (tích hợp)", "1 câu", "4,0", "40%", "Câu 11 · Biết 1,0 · Hiểu 1,0 · Vận dụng 2,0"],
            ["Tổng", "11 câu", "10,0", "100%", "Thời gian làm bài: 90 phút"],
        ]
        narration = ("Bảng phân bổ điểm theo mức độ. Sáu câu nhận biết, ba điểm. Ba câu thông hiểu, hai điểm. "
                     "Câu vận dụng mười, một điểm. Câu viết mười một, bốn điểm, chia thành một điểm biết, "
                     "một điểm hiểu và hai điểm vận dụng. Tổng cộng mười một câu, mười điểm, chín mươi phút.")
        return Segment(chapter=label, layout="table", kicker="PHÂN BỔ ĐIỂM THEO MỨC ĐỘ",
                       title="Mỗi câu hỏi đáng bao nhiêu điểm?",
                       table={"head": head, "rows": rows, "weights": [1.0, 0.8, 1.0, 0.8, 3.2], "row_height": 116},
                       narration=clean_spoken(narration), footer="THANG ĐIỂM")
    raise SystemExit(f"unknown table {arg}")


def main() -> None:
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="dist/deck.json")
    args = ap.parse_args()
    deck = build_deck()
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(deck, ensure_ascii=False, indent=1), encoding="utf-8")
    chars = sum(len(s["narration"]) for s in deck["segments"])
    timers = sum(s["seconds"] or 0 for s in deck["segments"])
    print(f"segments={len(deck['segments'])} narration_chars={chars} "
          f"est_speech_minutes={chars / 14.0 / 60:.1f} timers_minutes={timers / 60:.1f} "
          f"projected_total={(chars / 14.0 + timers) / 60 + len(deck['segments']) * 1.0 / 60:.1f} min")


if __name__ == "__main__":
    main()
