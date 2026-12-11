"""Load optional content parts (PRs land progressively)."""
import importlib


PART_MODULES = [
    "content.part3_questions",
    "content.part4_writing",
    "content.part5_practice",
    "content.part6_recap",
    "content.part7_literature",
    "content.part8_faq",
    "content.part9_readings",
]


def optional_parts():
    parts = []
    for name in PART_MODULES:
        try:
            mod = importlib.import_module(name)
        except ModuleNotFoundError:
            continue
        if hasattr(mod, "CHAPTERS") and mod.CHAPTERS:
            parts.append(mod)
    return parts
