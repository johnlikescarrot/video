"""Film registry — the ordered reels that make up the final video.

Each reel is imported lazily so a partially written chapter still lets the
rest of the film be previewed locally; content validation (tests/test_film.py)
requires every reel listed in PLAN to exist before a release build.
"""
from __future__ import annotations

REEL_MODULES = [
    # module name, reel key, chapter title, order
    ("r01_intro", "intro", "Mở đầu · Cách dùng video", 1),
    ("r02_exam", "exam", "Đề kiểm tra · 90 phút", 2),
    ("r03_reading", "reading", "Đọc ngữ liệu", 3),
    ("r04_q1", "q1", "Câu 1 · Thể thơ", 4),
    ("r05_q2", "q2", "Câu 2 · Nhân vật trữ tình", 5),
    ("r06_q3", "q3", "Câu 3 · Hình ảnh thiên nhiên", 6),
    ("r07_q4", "q4", "Câu 4 · Từ ngữ trực tiếp", 7),
    ("r08_q5", "q5", "Câu 5 · Biện pháp tu từ", 8),
    ("r09_q6", "q6", "Câu 6 · Gieo vần, ngắt nhịp", 9),
    ("r10_q7", "q7", "Câu 7 · Thông hiểu (1)", 10),
    ("r11_q8", "q8", "Câu 8 · Thông hiểu (2)", 11),
    ("r12_q9", "q9", "Câu 9 · Thông hiểu (3)", 12),
    ("r13_q10", "q10", "Câu 10 · Vận dụng", 13),
    ("r14_writing1", "writing1", "Viết · Mở đề, thuyết phục", 14),
    ("r15_writing2", "writing2", "Viết · Dàn ý bài mẫu", 15),
    ("r16_writing3", "writing3", "Viết · Bài mẫu & lỗi thường gặp", 16),
    ("r18_deep", "deep", "Đọc sâu · Năm khổ thơ", 18),
    ("r17_synthesis", "synthesis", "Tổng hợp · Kĩ năng & chiến lược", 20),
    ("r19_closing", "closing", "Kết · Tự rà soát & lời nhắn", 21),
]

REELS = []


def _load() -> None:
    import importlib
    reels = []
    for module, key, title, order in REEL_MODULES:
        try:
            mod = importlib.import_module(f"content.film.{module}")
        except ModuleNotFoundError as exc:
            if exc.name in (f"content.film.{module}", module):
                print(f"[film] skip missing reel module {module}", file=__import__("sys").stderr)
                continue
            raise
        reel = getattr(mod, "REEL", None)
        if reel is None:
            raise RuntimeError(f"{module} must define REEL")
        if reel.key != key:
            raise RuntimeError(f"{module}: REEL.key {reel.key!r} != {key!r}")
        reels.append(reel)
    REELS[:] = sorted(reels, key=lambda r: r.order)


_load()
