#!/usr/bin/env python3
"""probe.py — evidence about the build environment.

Writes build/probe/report.json + summary.md. Never raises on a failed probe:
a negative fact is as useful as a positive one.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import socket
import ssl
import subprocess
import sys
import time
import urllib.request
from pathlib import Path


def check_browser() -> dict:
    """Is a headless Chromium available for HTML-based motion capture?"""
    for name in ("chromium-browser", "chromium", "google-chrome", "google-chrome-stable"):
        path = shutil.which(name)
        if path:
            try:
                v = subprocess.run([path, "--version"], capture_output=True, text=True,
                                   timeout=15).stdout.strip()
            except Exception:
                v = ""
            return {"ok": True, "bin": path, "version": v[:80]}
    try:
        import playwright  # noqa: F401
        return {"ok": True, "bin": "playwright", "version": "python package present"}
    except Exception:
        pass
    return {"ok": False}


def check_fonts() -> dict:
    """Be Vietnam Pro needs a full Vietnamese coverage face; check the usual dirs."""
    root = Path("/usr/share/fonts")
    found = []
    if root.exists():
        for p in root.rglob("*.ttf"):
            n = p.name.lower()
            if "noto" in n or "dejavu" in n:
                found.append(p.name)
    return {"count": len(found), "dejavu": any("dejavu" in f.lower() for f in found),
            "noto": any("noto" in f.lower() for f in found)}


def check_ffmpeg() -> dict:
    exe = shutil.which("ffmpeg")
    if not exe:
        return {"ok": False}
    out = subprocess.run([exe, "-hide_banner", "-version"], capture_output=True, text=True)
    filters = subprocess.run([exe, "-hide_banner", "-filters"], capture_output=True, text=True)
    encoders = subprocess.run([exe, "-hide_banner", "-encoders"], capture_output=True, text=True)
    return {
        "ok": True,
        "version": out.stdout.splitlines()[0] if out.stdout else "",
        "filters": sorted({line.split()[1] for line in filters.stdout.splitlines()
                           if len(line.split()) > 1 and line.split()[1] in {
                               "drawtext", "fade", "crop", "zoompan", "amix", "aecho",
                               "subtitles", "ass", "noise", "tpad", "afade"}}),
        "encoders": sorted({line.split()[1] for line in encoders.stdout.splitlines()
                            if "libx264" in line or " aac " in line or "libx265" in line}),
    }


def check_host(host: str, port: int = 443, timeout: float = 6.0) -> dict:
    try:
        t0 = time.time()
        with socket.create_connection((host, port), timeout=timeout):
            return {"ok": True, "ms": round((time.time() - t0) * 1000)}
    except Exception as exc:
        return {"ok": False, "error": f"{type(exc).__name__}: {exc}"}


def check_tls(host: str, timeout: float = 6.0) -> dict:
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection((host, 443), timeout=timeout) as sock:
            with ctx.wrap_socket(sock, server_hostname=host) as ss:
                return {"ok": True, "cn": (ss.getpeercert() or {}).get("subject", [])}
    except Exception as exc:
        return {"ok": False, "error": f"{type(exc).__name__}: {exc}"}


def check_http(url: str, timeout: float = 8.0) -> dict:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "open-design-film-probe"})
        t0 = time.time()
        with urllib.request.urlopen(req, timeout=timeout) as r:
            body = r.read(256)
        return {"ok": True, "status": r.status, "ms": round((time.time() - t0) * 1000),
                "head": body[:60].decode("utf-8", "replace")}
    except Exception as exc:
        return {"ok": False, "error": f"{type(exc).__name__}: {str(exc)[:180]}"}


def check_edge_tts(voice: str = "vi-VN-HoaiMyNeural") -> dict:
    try:
        import edge_tts
    except Exception as exc:
        return {"ok": False, "stage": "import", "error": str(exc)}

    async def go() -> dict:
        voices = await asyncio.wait_for(edge_tts.list_voices(), 25)
        vi = [v["ShortName"] for v in voices if v["Locale"].startswith("vi-")]
        comm = edge_tts.Communicate(
            "Xin chào các em học sinh lớp mười. Đây là bản thử giọng đọc tiếng Việt "
            "cho video ôn tập Ngữ văn, năm học hai nghìn không trăm hai mươi sáu.",
            voice, rate="+0%")
        audio = 0
        words = 0
        t0 = time.time()
        async for ch in comm.stream():
            if ch["type"] == "audio":
                audio += len(ch["data"])
            elif ch["type"] == "WordBoundary":
                words += 1
        return {"ok": audio > 4000, "voices": vi, "bytes": audio, "words": words,
                "seconds": round(time.time() - t0, 2)}

    try:
        return asyncio.run(asyncio.wait_for(go(), 60))
    except Exception as exc:
        return {"ok": False, "stage": "synthesize", "error": f"{type(exc).__name__}: {str(exc)[:300]}"}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default="build/probe/report.json")
    ap.add_argument("--voice", default="vi-VN-HoaiMyNeural")
    args = ap.parse_args()

    report = {
        "generated": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "runner": os.environ.get("RUNNER_NAME", socket.gethostname()),
        "cpus": os.cpu_count(),
        "disk_free_gb": None,
        "python": sys.version.split()[0],
        "ffmpeg": check_ffmpeg(),
        "hosts": {h: check_host(h) for h in (
            "speech.platform.bing.com", "api.msedgeservices.com", "translate.google.com",
            "pypi.org", "github.com")},
        "tls": {h: check_tls(h) for h in ("speech.platform.bing.com", "translate.google.com")},
        "http": {u: check_http(u) for u in (
            "https://translate.google.com/",
            "https://api.msedgeservices.com/tts/cognitiveservices/voices/list")},
        "edge_tts": check_edge_tts(args.voice),
        "browser": check_browser(),
        "fonts": check_fonts(),
    }
    try:
        st = os.statvfs("/")
        report["disk_free_gb"] = round(st.f_bavail * st.f_frsize / 1e9, 1)
    except Exception:
        pass
    out = Path(args.json)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")

    ok = report["edge_tts"].get("ok")
    lines = [
        "# Probe summary", "",
        f"- runner: {report['runner']} · {report['cpus']} vCPU · disk {report['disk_free_gb']} GB",
        f"- python {report['python']} · ffmpeg {report['ffmpeg'].get('version', 'missing')}",
        f"- TTS (edge-tts vi-VN): **{'OK' if ok else 'FAILED'}**",
    ]
    if ok:
        lines.append(f"  - voices: {', '.join(report['edge_tts']['voices'])}")
        lines.append(f"  - sample: {report['edge_tts']['bytes']} bytes, "
                     f"{report['edge_tts']['words']} word boundaries")
    else:
        lines.append(f"  - {report['edge_tts'].get('error', '')[:300]}")
    lines.append("")
    for host, res in report["hosts"].items():
        lines.append(f"- {host}: {'open' if res.get('ok') else 'blocked'}"
                     f"{' · ' + str(res.get('ms')) + ' ms' if res.get('ok') else ''}")
    Path(out.parent / "summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))
    if os.environ.get("PROBE_STRICT") == "1" and not ok:
        sys.exit(3)


if __name__ == "__main__":
    main()
