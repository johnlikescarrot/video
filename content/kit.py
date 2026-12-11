"""Scene helpers shared by every content part."""
from dataclasses import dataclass


def scene(kind, narration, label=None, **meta):
    """One slide + one narration clip. `kind` selects the renderer layout
    unless `layout` is given explicitly; `label` is a short slide title."""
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
