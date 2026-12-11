"""Ngữ văn 10 revision-video renderer.

Layers
------
tokens.py    design-system tokens parsed from design-systems/ngu-van-10/tokens.css
textutil.py  Vietnamese-aware fonts, wrapping and fitting
slides.py    scene model + PIL slide layouts (the "components")
audio.py     edge-tts narration with cache + mock mode
timeline.py  exact scene start/end times from narration lengths
encode.py    frame stream → ffmpeg H.264 MP4
build.py     end-to-end orchestration
"""
__version__ = "1.0.0"
