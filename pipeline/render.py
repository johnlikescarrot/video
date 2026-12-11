"""Compose one slide segment: still + slide art -> mp4 with narration baked in.

Encoding is done with 1fps still inputs + filter timing, then libx264 at a
long GOP so a 3-hour film stays small and renders fast.
"""
import os
import subprocess
import sys

from renderer import slides
from renderer.tokens import FPS, W, H
from .ffmpeg_util import ff


def render_still(scene, progress, poster_dir, chapter_meta):
    meta = dict(scene)
    meta["progress"] = progress
    meta["chapter_title"] = chapter_meta
    img = slides.render(meta, scene.get("beat_durs"), progress)
    path = os.path.join(poster_dir, scene["id"] + ".png")
    img.save(path, optimize=False)
    return path


def _beat_audio(beats, gap=0.35):
    """concat beat mp3s with a small breath between them; returns (path, durations)."""
    from .ffmpeg_util import ff, probe_duration
    if len(beats) == 1:
        return beats[0], [probe_duration(beats[0])]
    # note: a gap of 0.35 s is inserted between beats by the filter below
    list_path = beats[0] + ".concat.txt"
    with open(list_path, "w", encoding="utf-8") as fh:
        for b in beats:
            fh.write(f"file '{os.path.abspath(b)}'\n")
        # silence inserted between beats
        silence = beats[0] + ".silence.mp3"
        subprocess.run([ff(), "-y", "-f", "lavfi", "-i",
                        "anullsrc=r=48000:cl=stereo", "-t", f"{gap:.3f}",
                        "-c:a", "libmp3lame", "-b:a", "64k", silence],
                       capture_output=True, text=True)
    # build a filtered concat: beat, silence, beat, silence ...
    args = ["-y"]
    for b in beats:
        args += ["-i", b]
    total = sum(probe_duration(b) for b in beats)
    args += ["-f", "lavfi", "-t", f"{total + gap*(len(beats)-1):.3f}",
             "-i", "anullsrc=r=48000:cl=stereo", "-filter_complex",
             "".join(f"[{i}:a]" for i in range(len(beats))) +
             f"concat=n={len(beats)}:v=0:a=1[c]", "-map", "[c]",
             "-c:a", "libmp3lame", "-b:a", "96k", list_path + ".mp3"]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError("beat concat failed: " + proc.stderr[-1500:])
    return list_path + ".mp3", [probe_duration(b) for b in beats]


def make_segment(scene, still_path, out_path, crf=28, preset="ultrafast"):
    dur = scene["duration"]
    fade_out_start = max(0.0, dur - 0.55)
    audio_in, beat_durs = _beat_audio(scene["beats"]) if scene.get("beats") else (scene["audio"], [scene["audio_dur"]])
    vf = (
        f"[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS},"
        f"fade=t=in:st=0:d=0.42,fade=t=out:st={fade_out_start:.3f}:d=0.55,"
        f"format=yuv420p[v]"
    )
    args = [
        "-y", "-loop", "1", "-framerate", "1", "-t", f"{dur:.3f}", "-i", still_path,
        "-i", audio_in,
        "-filter_complex", vf,
        "-map", "[v]", "-map", "1:a",
        "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
        "-tune", "stillimage", "-pix_fmt", "yuv420p",
        "-g", "120", "-keyint_min", "24", "-sc_threshold", "0",
        "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
        "-af", f"adelay={int(scene['start_pad']*1000)}|{int(scene['start_pad']*1000)},"
               f"apad,atrim=0:{dur:.3f}",
        "-t", f"{dur:.3f}",
        "-movflags", "+faststart",
        out_path,
    ]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"segment {scene['id']} failed:\n{proc.stderr[-2500:]}")
    return out_path


def concat_segments(segments, out_path, workdir):
    list_path = os.path.join(workdir, "concat.txt")
    with open(list_path, "w", encoding="utf-8") as fh:
        for seg in segments:
            fh.write(f"file '{seg}'\n")
    args = ["-y", "-f", "concat", "-safe", "0", "-i", list_path,
            "-c", "copy", "-movflags", "+faststart", out_path]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError("concat failed:\n" + proc.stderr[-2500:])
    return out_path


COUNT_FONT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                           "assets", "fonts", "be-vietnam-pro-700.ttf")
_GOLD = "0xC9A227"


def _practice_still(scene, still_root):
    meta = dict(scene)
    meta["no_digits"] = True          # digits are drawn by ffmpeg each second
    meta["elapsed"] = 0
    from renderer import slides as _slides
    img = _slides.render(meta, None, scene.get("progress", 0.5))
    path = os.path.join(still_root, scene["id"] + "_hold.png")
    img.save(path)
    return path


def render_hold_segment(scene, still_root, out_path, crf=28, preset="ultrafast"):
    """Spoken instruction, then a live per-second countdown drawn by ffmpeg."""
    hold = float(scene["hold"])
    intro = float(scene["audio_dur"]) + 0.9
    total = intro + hold + 0.6
    still = _practice_still(scene, still_root)
    remaining = f"max(0\,{hold}-(t-{intro}))"
    mins = f"floor(({remaining})/60)"
    secs = f"mod(floor({remaining})\,60)"
    txt = f"%{{eif\\:{mins}\\:d\\:2}}\\:%{{eif\\:{secs}\\:d\\:2}}"
    # ring centre must match renderer/slides.practice()
    cx, cy = 1920 - 250, 690
    vf = (
        f"[0:v]scale={W}:{H}:flags=lanczos,setsar=1,fps={FPS},"
        f"drawtext=fontfile='{COUNT_FONT}':text='{txt}':fontcolor=0xF5EFE2:fontsize=46:"
        f"x={cx}-(text_w/2):y={cy}-34:enable='gte(t,{intro})',"
        f"drawbox=x={cx-110}:y={cy+90}:w='220*max(0\,min(1\,({hold}-(t-{intro}))/{hold}))':"
        f"h=6:color={_GOLD}@0.85:t=fill:enable='gte(t,{intro})',"
        f"fade=t=in:st=0:d=0.42,fade=t=out:st={max(0, total-0.55):.3f}:d=0.55,"
        f"format=yuv420p[v]"
    )
    af = (f"adelay={int(scene['start_pad']*1000)}|{int(scene['start_pad']*1000)},"
          f"apad,atrim=0:{total:.3f}")
    args = ["-y", "-loop", "1", "-framerate", "1", "-t", f"{total:.3f}", "-i", still,
            "-i", scene["audio"],
            "-filter_complex", vf,
            "-map", "[v]", "-map", "1:a",
            "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
            "-tune", "stillimage", "-pix_fmt", "yuv420p",
            "-g", "120", "-keyint_min", "24", "-sc_threshold", "0",
            "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
            "-af", af, "-t", f"{total:.3f}", "-movflags", "+faststart", out_path]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"hold segment {scene['id']} failed:\n{proc.stderr[-2500:]}")
    return out_path


def make_read_segment(scene, chunks, out_path, crf=28, preset="ultrafast"):
    """Highlight-synced recitation: stills switch at beat offsets.

    chunks: [(t_start, png_path)] with t relative to narration start.
    A small crossfade between chunks would blur text, so the stills cut hard
    on the beat; that reads as a page turn, which is the intent.
    """
    from .ffmpeg_util import ff
    dur = scene["duration"]
    lead = scene["start_pad"]
    audio_in, _ = _beat_audio(scene["beats"])
    # timeline: base still until first offset, then chunks
    filters = ["[0:v]scale=%d:%d:flags=lanczos,setsar=1,fps=%d,format=yuv420p[base]"
               % (W, H, FPS)]
    cur = "base"
    labels = [("base", 0.0)]
    for i, (t_start, path) in enumerate(chunks[1:], start=1):
        start = lead + chunks[i][0]
        end = lead + (chunks[i + 1][0] if i + 1 < len(chunks) else dur)
        filters.append(
            "[%d:v]scale=%d:%d:flags=lanczos,setsar=1,fps=%d,format=yuv420p,"
            "trim=duration=%.3f,setpts=PTS-STARTPTS+%.3f/TB[c%d]"
            % (i, W, H, FPS, max(0.4, end - start), start, i))
        nxt = "v%d" % i
        filters.append("[%s][c%d]overlay=0:0:format=auto:eof_action=pass[%s]" % (cur, i, nxt))
        cur = nxt
    filters.append("[%s]fade=t=in:st=0:d=0.42,fade=t=out:st=%.3f:d=0.55,format=yuv420p[vout]"
                   % (cur, max(0.0, dur - 0.55)))
    inputs = []
    for t, path in chunks:
        inputs += ["-loop", "1", "-framerate", "1", "-t", "%.3f" % dur, "-i", path]
    args = ["-y"] + inputs + ["-i", audio_in,
            "-filter_complex", ";".join(filters),
            "-map", "[vout]", "-map", "%d:a" % len(chunks),
            "-c:v", "libx264", "-preset", preset, "-crf", str(crf),
            "-tune", "stillimage", "-pix_fmt", "yuv420p",
            "-g", "120", "-keyint_min", "24", "-sc_threshold", "0",
            "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
            "-af", "adelay=%d|%d,apad,atrim=0:%.3f" % (int(lead * 1000), int(lead * 1000), dur),
            "-t", "%.3f" % dur, "-movflags", "+faststart", out_path]
    proc = subprocess.run([ff()] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError("read segment %s failed:\n%s" % (scene["id"], proc.stderr[-2500:]))
    return out_path
