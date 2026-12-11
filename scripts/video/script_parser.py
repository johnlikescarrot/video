"""Parser cho kịch bản video (content/script/*.md).

Định dạng:
  #LAYOUT <cover|section|question|content|answer|poem|closing>
  #TITLE <text>
  #SUBTITLE <text>
  #META <f1>|<f2>|<f3>          (question: "Câu 1|Nhận biết|0,5 điểm")
  #NARRATE                      (các dòng sau là lời đọc, đến directive kế)

Các dòng khác là body (hiển thị trên slide). Trống dòng = ngắt đoạn.
"""
from __future__ import annotations

import os
import re
import unicodedata
from dataclasses import dataclass, field
from typing import List

ALLOWED_LAYOUTS = {"cover", "section", "question", "content", "answer", "poem", "closing"}
DIRECTIVES = {"LAYOUT", "TITLE", "SUBTITLE", "META", "NARRATE"}

# Giới hạn ký tự lời đọc cho mỗi scene (sau khi chia nhỏ)
MAX_NARRATION_CHARS = 720
HARD_MAX_CHARS = 900


@dataclass
class Scene:
    layout: str
    title: str = ""
    subtitle: str = ""
    meta: str = ""
    body: List[str] = field(default_factory=list)
    narrate: List[str] = field(default_factory=list)
    source: str = ""
    # được điền sau khi chia nhỏ
    part_index: int = 1
    part_total: int = 1

    @property
    def display_title(self) -> str:
        if self.part_total > 1 and self.part_index > 1:
            return f"{self.title} (tiếp {self.part_index})"
        return self.title


def _normalize_line(line: str) -> str:
    return unicodedata.normalize("NFC", line.rstrip("\n"))


def parse_file(path: str) -> List[Scene]:
    scenes: List[Scene] = []
    current: Scene | None = None
    mode = "body"  # body | narrate
    with open(path, encoding="utf-8") as fh:
        for lineno, raw in enumerate(fh, 1):
            line = _normalize_line(raw)
            stripped = line.strip()
            if stripped.startswith("#"):
                token = stripped[1:].split(None, 1)
                name = token[0] if token else ""
                rest = token[1].strip() if len(token) > 1 else ""
                if name not in DIRECTIVES:
                    raise ValueError(f"{path}:{lineno}: directive không hợp lệ: {stripped!r}")
                if name == "LAYOUT":
                    if rest not in ALLOWED_LAYOUTS:
                        raise ValueError(f"{path}:{lineno}: layout không hợp lệ: {rest!r}")
                    current = Scene(layout=rest, source=os.path.basename(path))
                    scenes.append(current)
                    mode = "body"
                else:
                    if current is None:
                        raise ValueError(f"{path}:{lineno}: directive trước khi có #LAYOUT")
                    if name == "TITLE":
                        current.title = rest
                        mode = "body"
                    elif name == "SUBTITLE":
                        current.subtitle = rest
                        mode = "body"
                    elif name == "META":
                        current.meta = rest
                        mode = "body"
                    elif name == "NARRATE":
                        mode = "narrate"
            else:
                if current is None:
                    if stripped == "":
                        continue
                    raise ValueError(f"{path}:{lineno}: nội dung trước khi có #LAYOUT")
                if mode == "narrate":
                    current.narrate.append(stripped)
                else:
                    if stripped:
                        current.body.append(stripped)
    if not scenes:
        raise ValueError(f"{path}: không có scene nào")
    return scenes


def parse_dir(content_dir: str) -> List[Scene]:
    files = sorted(
        os.path.join(content_dir, f)
        for f in os.listdir(content_dir)
        if f.endswith(".md")
    )
    if not files:
        raise FileNotFoundError(f"Không tìm thấy file .md trong {content_dir}")
    scenes: List[Scene] = []
    for path in files:
        scenes.extend(parse_file(path))
    return scenes


# ---------------------------------------------------------------- narration

def _clean_for_speech(text: str) -> str:
    """Chuẩn hoá title/meta để TTS đọc tự nhiên."""
    text = text.replace("·", ",")
    text = text.replace("–", " đến ")
    text = text.replace("—", ",")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def question_prefix(meta: str) -> str:
    parts = [p.strip() for p in meta.split("|")] if meta else []
    if not parts:
        return ""
    bits = []
    if parts[0]:
        bits.append(parts[0] + ".")
    if len(parts) > 1 and parts[1]:
        bits.append(f"Mức độ: {parts[1]}.")
    if len(parts) > 2 and parts[2]:
        bits.append(f"Điểm: {parts[2]}.")
    return " ".join(bits)


def default_narration(scene: Scene) -> str:
    if scene.narrate:
        return _clean_for_speech(" ".join(scene.narrate))
    parts: List[str] = []
    if scene.layout == "question":
        prefix = question_prefix(scene.meta)
        if prefix:
            parts.append(prefix)
    elif scene.title:
        parts.append(_clean_for_speech(scene.title) + ".")
        if scene.layout == "poem" and scene.subtitle:
            parts.append(_clean_for_speech(scene.subtitle) + ".")
    parts.extend(scene.body)
    return _clean_for_speech(" ".join(parts))


# ---------------------------------------------------------------- chunking

_SENT_SPLIT = re.compile(r"(?<=[.!?…])\s+")


def _split_sentences(text: str) -> List[str]:
    return [s.strip() for s in _SENT_SPLIT.split(text) if s.strip()]


def _hard_split(text: str, limit: int) -> List[str]:
    words = text.split()
    chunks: List[str] = []
    cur: List[str] = []
    cur_len = 0
    for w in words:
        if cur_len + len(w) + 1 > limit and cur:
            chunks.append(" ".join(cur))
            cur, cur_len = [w], len(w)
        else:
            cur.append(w)
            cur_len += len(w) + 1
    if cur:
        chunks.append(" ".join(cur))
    return chunks


def chunk_text(text: str, limit: int = MAX_NARRATION_CHARS) -> List[str]:
    if len(text) <= limit:
        return [text]
    pieces: List[str] = []
    for sent in _split_sentences(text):
        if len(sent) > limit:
            pieces.extend(_hard_split(sent, limit))
        else:
            pieces.append(sent)
    # gộp câu thành gói <= limit
    packs: List[str] = []
    cur = ""
    for sent in pieces:
        if cur and len(cur) + 1 + len(sent) > limit:
            packs.append(cur)
            cur = sent
        else:
            cur = f"{cur} {sent}".strip() if cur else sent
    if cur:
        packs.append(cur)
    return packs


def expand_scenes(scenes: List[Scene]) -> List[Scene]:
    """Tạo scene cuối cùng: mỗi scene có narration vừa một slide, đã chia part."""
    out: List[Scene] = []
    for sc in scenes:
        narration = default_narration(sc)
        if not narration:
            raise ValueError(f"{sc.source}: scene {sc.layout!r} rỗng ({sc.title!r})")
        if len(narration) <= MAX_NARRATION_CHARS or sc.layout in {"cover", "section", "question", "poem", "closing"}:
            if len(narration) > HARD_MAX_CHARS:
                raise ValueError(
                    f"{sc.source}: scene {sc.layout} quá dài ({len(narration)} ký tự): {sc.title!r}"
                )
            sc.narrate = [narration]
            out.append(sc)
            continue
        packs = chunk_text(narration)
        for i, pack in enumerate(packs, 1):
            clone = Scene(
                layout=sc.layout,
                title=sc.title,
                subtitle=sc.subtitle,
                meta=sc.meta,
                body=sc.body,
                narrate=[pack],
                source=sc.source,
                part_index=i,
                part_total=len(packs),
            )
            out.append(clone)
    # điền part_total cho các group cùng title (content/answer bị chia)
    return out


def normalized_for_match(text: str) -> str:
    """Chuẩn hoá để so khớp câu hỏi (bỏ dấu câu, khoảng trắng, chữ hoa)."""
    text = unicodedata.normalize("NFC", text).lower()
    return re.sub(r"[^0-9a-zà-ỹđ]", "", text)
