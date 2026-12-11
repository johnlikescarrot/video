"""Scene helpers shared by every content part."""
import re

_SENT = re.compile(r"(?<=[.!?…])\s+")


def scene(kind, narration, label=None, **meta):
    """One slide + one narration clip. `kind` selects the renderer layout unless
    `layout` is given explicitly; `label` is a short slide title."""
    meta.setdefault("layout", kind)
    if label:
        meta.setdefault("title", label)
    meta.setdefault("title", meta.get("kicker", kind))
    return {"kind": kind, "narration": narration, **meta}


def practice(minutes, instruction, checklist=None, narration=None, **meta):
    """A timed writing pause: short instruction, then a live countdown."""
    hold = int(minutes * 60)
    return scene("practice", narration or instruction, hold=hold,
                 instruction=instruction, checklist=checklist or [],
                 minutes=minutes, **meta)


def read_scene(kind, blocks, label=None, lead="", rate="+0%", **meta):
    """A guided recitation narrated paragraph by paragraph.

    `blocks` is the text as it appears on screen (one entry per paragraph).
    `lead` is spoken before the first paragraph and is merged into beat 0 so the
    highlight stays aligned with the voice.
    """
    if isinstance(blocks, str):
        blocks = [b.strip() for b in blocks.split("\n\n") if b.strip()]
    blocks = [b.strip() for b in blocks if b.strip()]
    beats = list(blocks)
    if lead:
        beats[0] = lead.strip() + " " + beats[0]
    sc = scene(kind, " ".join(blocks), label=label, rate=rate, **meta)
    sc["read_blocks"] = blocks
    sc["narration"] = " ".join(beats)
    sc["lead"] = lead
    return sc


def paragraph(text):
    """Split prose into paragraphs for read_scene blocks."""
    return [p.strip() for p in text.split("\n\n") if p.strip()]
