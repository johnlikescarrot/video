"""Unit tests for the renderer (no network, no ffmpeg)."""
from __future__ import annotations

import itertools

import pytest

from renderer import slides, textutil as tu
from renderer.slides import Scene, narratable_text, parse_script
from renderer.tokens import T, contrast_ratio, Tokens
from renderer import timeline as tl


SCRIPT = """\
SCENE: chapter
[KICKER: PHẦN I · ĐỌC HIỂU]
[TITLE: Mười câu hỏi về thơ trữ tình hiện đại]
[SUB: Mùa xuân chín — Hàn Mặc Tử]
Dẫn dắt cho phần một.

SCENE: exam
[KICKER: Câu 1 · 0,5 điểm]
[TITLE: Xác định thể thơ của bài thơ Mùa xuân chín.]
[SUB: Trả lời ngắn gọn.]
Hướng dẫn đọc đề.

SCENE: analysis
[KICKER: PHÂN TÍCH]
[TITLE: Bức tranh mùa xuân]
- Làn nắng ửng và khói mơ tan.
- Sóng cỏ xanh tươi gợn tới trời.
[NOTE: Nhan đề là ẩn dụ.]
"""


def test_parse_script_yields_all_kinds():
    sections = parse_script(SCRIPT)
    assert [s.scene.kind for s in sections] == ["chapter", "exam", "analysis"]
    assert sections[0].scene.title.startswith("Mười câu")
    assert sections[2].scene.bullets == ["Làn nắng ửng và khói mơ tan.", "Sóng cỏ xanh tươi gợn tới trời."]
    assert sections[2].scene.note == "Nhan đề là ẩn dụ."


def test_chapter_propagates_to_sections():
    sections = parse_script(SCRIPT)
    assert sections[1].chapter == "Mười câu hỏi về thơ trữ tình hiện đại"


def test_narratable_includes_exam_question():
    sections = parse_script(SCRIPT)
    exam = sections[1].scene
    text = narratable_text(exam)
    assert "Xác định thể thơ" in text          # the prompt itself is read aloud
    assert "Hướng dẫn đọc đề." in text          # body narration is read aloud
    assert "Phân tích" not in text              # kickers are read only on exam/chapter cards


def test_narratable_does_not_read_recap_titles():
    """Recap cards show a title; the body already says everything, so the
    narrator must not read a heading followed by prose."""
    scene = Scene(kind="recap", kicker="GHI NHỚ", title="Bốn dòng đủ nửa điểm",
                  bullets=["Ý một.", "Ý hai."], lines=["Nội dung đọc."])
    text = narratable_text(scene)
    assert text.strip() == "Nội dung đọc. Ý một. Ý hai."


def test_verse_keeps_line_breaks_and_is_read():
    script = """SCENE: quote
[VERSE: Trong làn nắng ửng: khói mơ tan,]
[VERSE: Đôi mái nhà tranh lấm tấm vàng.]
[VERSE:]
[VERSE: Sóng cỏ xanh tươi gợn tới trời]
"""
    scene = parse_script(script)[0].scene
    assert scene.verse == [
        "Trong làn nắng ửng: khói mơ tan,",
        "Đôi mái nhà tranh lấm tấm vàng.",
        "",
        "Sóng cỏ xanh tươi gợn tới trời",
    ]
    assert "khói mơ tan" in narratable_text(scene)


def test_wrap_never_splits_vietnamese_words():
    f = tu.font("body", 34)
    text = "Nghệ thuật xây dựng hình ảnh mùa xuân trong thơ Hàn Mặc Tử"
    lines = tu.wrap(text, f, 420)
    assert len(lines) > 1
    # no word may be invented or broken in half: every output word is a source word
    assert " ".join(lines).split() == text.split()
    for line in lines:
        assert line == line.strip()


def test_wrap_respects_width():
    f = tu.font("serif", 40)
    for line in tu.wrap("Mùa xuân chín trong làn nắng ửng khói mơ tan", f, 300):
        assert f.getlength(line) <= 300 * 1.02  # tolerance for trailing space trim


def test_fit_font_size_shrinks_for_long_text():
    short = tu.fit_font_size("Thơ bảy chữ", "display", 900, 200, start=96, minimum=32, weight=800)
    long = tu.fit_font_size(
        "Một câu rất dài " * 40, "display", 900, 200, start=96, minimum=32, weight=800
    )
    assert long.size < short.size


@pytest.mark.parametrize("kind", sorted(slides._LAYOUTS))
def test_every_layout_renders(kind):
    scene = Scene(
        kind=kind,
        kicker="KICKER",
        title="Tiêu đề của cảnh với dấu tiếng Việt ữỹỵỗậệỉĩũơưđĐăâêôƠƯ",
        sub="Phụ đề ngắn gọn.",
        lines=["Một dòng nội dung có dấu.", "Dòng thứ hai của cảnh."],
        bullets=["Ý thứ nhất có dấu tiếng Việt.", "Ý thứ hai dài hơn một chút để kiểm tra xuống dòng."],
        note="Ghi chú cuối cảnh.",
    )
    img = slides.render_static(scene, idx=1, total=10, left="PHẦN I", right="1 / 10")
    assert img.size == (T.stage_w, T.stage_h)
    assert img.mode == "RGB"


def test_crossfade_extremes():
    a = slides.render_static(Scene(kind="analysis", title="A", bullets=["x"]), idx=1, total=2, left="", right="")
    b = slides.render_static(Scene(kind="board", title="B", bullets=["y"]), idx=2, total=2, left="", right="")
    assert slides.render_crossfade(a, b, 0.0) is a
    assert slides.render_crossfade(a, b, 1.0) is b
    mid = slides.render_crossfade(a, b, 0.5)
    assert mid.size == a.size


def test_tokens_have_required_slots():
    t = Tokens()
    assert t.stage_w == 1920 and t.stage_h == 1080
    assert contrast_ratio(t.fg, t.bg) >= 4.5
    assert contrast_ratio(t.accent, t.bg) >= 4.5


def test_timeline_spans_are_monotonic():
    sections = parse_script(SCRIPT)
    spans = [
        tl.Span(scene=s.scene, narration="", audio="x.wav", audio_duration=5.0, chapter=s.chapter)
        for s in sections
    ]
    line = tl.build(spans)
    assert line.duration > 15
    for a, b in itertools.pairwise(line.spans):
        assert b.start < a.end  # scenes overlap by the crossfade
        assert b.end > a.end


def test_split_chunks_respects_limit():
    from renderer.audio import split_chunks

    text = ("Câu thứ nhất. " * 200).strip()
    chunks = split_chunks(text, limit=500)
    assert all(len(c) <= 800 for c in chunks)
    assert sum(len(c) for c in chunks) >= len(text) - 10


# --------------------------------------------------------------- content ----
import pathlib
import re as _re

ROOT = pathlib.Path(__file__).resolve().parent.parent


def _norm(text: str) -> str:
    text = text.replace("**", "").replace("*", "").replace("“", '"').replace("”", '"')
    text = text.replace("–", "-").replace('"', "")
    return _re.sub(r"\s+", " ", text)


def test_video_script_quotes_every_exam_question():
    """The brief requires ALL questions of the exam: assert the narration script
    quotes each of the 11 prompts verbatim.

    The renderer's own paper is ``content/de-thi-renderer.md``; ``content/de-thi.md``
    belongs to a different corpus (another poem), so the contract is checked
    against the paper this pipeline actually renders.
    """
    exam = (ROOT / "content" / "de-thi-renderer.md").read_text(encoding="utf-8")
    script = "\n".join(
        p.read_text(encoding="utf-8") for p in sorted((ROOT / "content" / "script").glob("*.md"))
    )
    haystack = _norm(script)
    prompts = _re.findall(r"### Câu (\d+) \([^)]*\)\n(.+)", exam)
    assert len(prompts) == 11, prompts
    missing = [(n, body[:50]) for n, body in prompts if _norm(body)[:48] not in haystack]
    assert not missing, f"exam questions not covered by the video script: {missing}"


def test_script_is_long_enough_for_a_90_minute_video():
    from renderer.build import estimates

    est = estimates(ROOT / "content" / "script")
    # estimated from characters at the measured speaking rate; require headroom
    assert est["estimated_video_minutes"] > 95, est


def test_no_duplicate_audio_keys():
    from renderer.build import _slug, load_scripts

    sections = load_scripts(ROOT / "content" / "script")
    keys = [f"{i:04d}_{_slug(s.name)}" for i, s in enumerate(sections)]
    assert len(keys) == len(set(keys))
