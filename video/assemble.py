# -*- coding: utf-8 -*-
"""assemble.py — concat segment mp4s, verify duration, write build report.

Usage:
  python3 video/assemble.py --parts dist/seg1.mp4 dist/seg2.mp4 ... \
      --out dist/ngu-van-10-hki-2026-2027-full.mp4
Exit 2 if total duration <= 90 minutes (requirement gate).
"""
import argparse
import json
import os
import sys


def probe(path):
    import ffutil
    d, s = ffutil.probe(path)
    return d, s


def main(parts, out_path, min_minutes=90):
    os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
    info = []
    for p in parts:
        d, s = probe(p)
        info.append({"file": os.path.basename(p), "seconds": round(d, 2),
                     "minutes": round(d / 60, 2), "size_mb": round(s / 1e6, 1)})
        print(f"  {os.path.basename(p)}: {d/60:.2f} min, {s/1e6:.0f} MB")
    import ffutil
    ffutil.write_concat_and_join(parts, out_path, reencode=False)
    final_d, final_s = probe(out_path)
    report = {
        "output": os.path.basename(out_path),
        "total_seconds": round(final_d, 2),
        "total_minutes": round(final_d / 60, 2),
        "size_mb": round(final_s / 1e6, 1),
        "min_required_minutes": min_minutes,
        "pass": final_d > min_minutes * 60,
        "segments": info,
    }
    report_path = os.path.join(os.path.dirname(out_path) or ".", "build-report.json")
    with open(report_path, "w") as fh:
        json.dump(report, fh, indent=1)
    print(f"TOTAL: {final_d/60:.2f} min ({final_s/1e6:.0f} MB) → {out_path}")
    print(f"Report: {report_path}")
    if final_d <= min_minutes * 60:
        print(f"FAIL: video shorter than {min_minutes} minutes")
        sys.exit(2)
    print("PASS: duration exceeds", min_minutes, "minutes")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--parts", nargs="+", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--min-minutes", type=float, default=90)
    a = ap.parse_args()
    main(a.parts, a.out, a.min_minutes)
