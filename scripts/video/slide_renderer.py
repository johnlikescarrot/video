"""Sinh HTML slide và chụp PNG bằng headless Chrome (giống triết lý
HTML → MP4 của HyperFrames trong open-design: HTML là nguồn truth).
"""
from __future__ import annotations

import html
import os
import shutil
import subprocess
import time
from typing import List

from script_parser import Scene

WIDTH, HEIGHT = 1920, 1080

LEVEL_COLORS = {
    "nhận biết": "#4ade80",
    "biết": "#4ade80",
    "thông hiểu": "#7fb3ff",
    "hiểu": "#7fb3ff",
    "vận dụng": "#f2b45c",
    "vận dụng tổng hợp": "#f2b45c",
}

BASE_CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
html,body { width:1920px; height:1080px; overflow:hidden; }
body {
  font-family:"Noto Sans","DejaVu Sans",sans-serif;
  color:#eef3fa; position:relative;
  background:
    radial-gradient(1100px 700px at 12% -10%, rgba(127,179,255,.16), transparent 60%),
    radial-gradient(900px 650px at 105% 110%, rgba(242,180,92,.13), transparent 60%),
    linear-gradient(135deg,#0b1626 0%,#12233b 55%,#0d1b2a 100%);
}
.frame { position:absolute; inset:0; display:flex; flex-direction:column; }
.top {
  display:flex; justify-content:space-between; align-items:center;
  padding:34px 64px 0; font-size:21px; letter-spacing:.14em; color:#9db2cc;
  text-transform:uppercase;
}
.top .brand b { color:#f2b45c; font-weight:700; }
.progress { position:absolute; left:0; bottom:0; height:10px; width:100%; background:rgba(255,255,255,.08); }
.progress > i { display:block; height:100%; background:linear-gradient(90deg,#f2b45c,#ffd9a0); }
.mid { flex:1; display:flex; flex-direction:column; justify-content:center; padding:24px 110px 70px; }
.kicker { color:#f2b45c; letter-spacing:.3em; font-size:24px; text-transform:uppercase; margin-bottom:22px; }
h1 { font-size:64px; line-height:1.22; font-weight:800; }
h2 { font-size:46px; line-height:1.3; font-weight:700; margin-bottom:34px; }
.sub { color:#9db2cc; font-size:30px; line-height:1.5; margin-top:22px; }
p { font-size:31px; line-height:1.62; color:#dce7f5; margin:0 0 20px; }
p:last-child { margin-bottom:0; }
.center { text-align:center; align-items:center; }
.rule { width:170px; height:5px; background:#f2b45c; border-radius:3px; margin:34px auto; }
.chips { display:flex; gap:18px; justify-content:center; margin-top:36px; flex-wrap:wrap; }
.chip {
  border:1.5px solid rgba(242,180,92,.55); color:#ffd9a0; border-radius:999px;
  padding:12px 26px; font-size:24px; background:rgba(242,180,92,.08);
}
.badges { display:flex; gap:16px; margin-bottom:34px; flex-wrap:wrap; }
.badge {
  font-size:26px; font-weight:700; padding:12px 26px; border-radius:12px;
  background:rgba(127,179,255,.14); border:1.5px solid rgba(127,179,255,.5); color:#cfe3ff;
}
.badge.gold { background:rgba(242,180,92,.14); border-color:rgba(242,180,92,.55); color:#ffd9a0; }
.badge.green { background:rgba(74,222,128,.12); border-color:rgba(74,222,128,.5); color:#a7f3c0; }
.qtext { font-size:42px; line-height:1.55; font-weight:600; color:#f4f8fd; }
.hint { margin-top:40px; color:#9db2cc; font-size:24px; letter-spacing:.08em; }
.ribbon {
  display:inline-block; background:linear-gradient(90deg,#f2b45c,#ffd9a0); color:#3a2508;
  font-weight:800; font-size:23px; letter-spacing:.18em; padding:10px 24px;
  border-radius:8px; margin-bottom:26px; text-transform:uppercase;
}
.poem { font-family:"Noto Serif","DejaVu Serif",serif; text-align:center; }
.poem p { font-size:37px; line-height:1.8; margin:0; color:#f2f6fb; font-style:italic; }
.poem .ptitle { font-size:52px; font-weight:800; font-style:normal; letter-spacing:.12em; margin-bottom:10px; color:#ffd9a0; }
.poem .psub { font-size:24px; font-style:normal; color:#9db2cc; margin-bottom:34px; letter-spacing:.08em; }
.foot {
  position:absolute; left:64px; right:64px; bottom:34px; display:flex;
  justify-content:space-between; font-size:22px; color:#7f95b3; letter-spacing:.06em;
}
"""


def _find_chrome(explicit: str | None = None) -> str:
    if explicit:
        return explicit
    env = os.environ.get("CHROME_BIN")
    if env:
        return env
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome"):
        path = shutil.which(name)
        if path:
            return path
    raise RuntimeError("Không tìm thấy Chrome/Chromium (google-chrome). Cần để render slide.")


def _esc(text: str) -> str:
    return html.escape(text, quote=False)


def scene_html(scene: Scene, index: int, total: int, footer: str = "") -> str:
    pct = int(round((index + 1) / max(total, 1) * 100))
    top = (
        f'<div class="top"><span class="brand"><b>ÔN TẬP</b> NGỮ VĂN 10 · HỌC KỲ I · 2026–2027</span>'
        f"<span>{index + 1}/{total}</span></div>"
    )
    progress = f'<div class="progress"><i style="width:{pct}%"></i></div>'
    foot = f'<div class="foot"><span>{_esc(footer)}</span><span>{pct}%</span></div>'

    body = ""
    layout = scene.layout
    if layout == "cover":
        chips = "".join(f'<span class="chip">{_esc(c)}</span>' for c in scene.meta.split("·")) if scene.meta else ""
        body = (
            '<div class="mid center">'
            f'<div class="kicker">ĐỀ KIỂM TRA CUỐI HỌC KỲ I</div>'
            f"<h1>{_esc(scene.title)}</h1>"
            '<div class="rule"></div>'
            f'<div class="sub">{_esc(scene.subtitle)}</div>'
            f'<div class="chips">{chips}</div>'
            "</div>"
        )
    elif layout == "section":
        body = (
            '<div class="mid">'
            f'<div class="kicker">PHẦN MỤC</div>'
            f"<h1>{_esc(scene.title)}</h1>"
            '<div class="rule" style="margin:34px 0"></div>'
            f'<div class="sub">{_esc(scene.subtitle)}</div>'
            "</div>"
        )
    elif layout == "question":
        parts = [p.strip() for p in scene.meta.split("|")] if scene.meta else []
        badges = []
        if len(parts) > 0 and parts[0]:
            badges.append(f'<span class="badge gold">{_esc(parts[0])}</span>')
        if len(parts) > 1 and parts[1]:
            lvl = parts[1].lower()
            cls = "green" if ("nhận biết" in lvl or lvl == "biết") else ("gold" if "vận dụng" in lvl else "")
            badges.append(f'<span class="badge {cls}">{_esc(parts[1])}</span>')
        if len(parts) > 2 and parts[2]:
            badges.append(f'<span class="badge">{_esc(parts[2])}</span>')
        qbody = "".join(f"<p>{_esc(line)}</p>" for line in scene.body)
        body = (
            '<div class="mid">'
            f'<div class="badges">{"".join(badges)}</div>'
            f'<h2>{_esc(scene.title)}</h2>'
            f'<div class="qtext">{qbody}</div>'
            '<div class="hint">▸ Tự trả lời trước khi xem lời giải ở các slide kế tiếp</div>'
            "</div>"
        )
    elif layout == "poem":
        lines = "".join(f"<p>{_esc(line)}</p>" for line in scene.body)
        body = (
            '<div class="mid center poem">'
            f'<div class="ptitle">{_esc(scene.title)}</div>'
            f'<div class="psub">{_esc(scene.subtitle)}</div>'
            f"{lines}</div>"
        )
    elif layout == "closing":
        paras = "".join(f"<p>{_esc(line)}</p>" for line in scene.body)
        body = (
            '<div class="mid center">'
            f'<h1>{_esc(scene.title)}</h1><div class="rule"></div>'
            f'<div class="sub">{paras}</div>'
            "</div>"
        )
    else:  # content / answer
        ribbon = '<div class="ribbon">Lời giải mẫu</div>' if layout == "answer" else ""
        paras = "".join(f"<p>{_esc(line)}</p>" for line in scene.body)
        body = (
            '<div class="mid">'
            f"{ribbon}<h2>{_esc(scene.display_title)}</h2>{paras}"
            "</div>"
        )

    return (
        "<!DOCTYPE html><html><head><meta charset=\"utf-8\">"
        f"<style>{BASE_CSS}</style></head><body>"
        f'<div class="frame">{top}{body}{foot}{progress}</div>'
        "</body></html>"
    )


def render_png(scene: Scene, index: int, total: int, html_dir: str, png_dir: str,
               chrome: str | None = None, footer: str = "") -> str:
    os.makedirs(html_dir, exist_ok=True)
    os.makedirs(png_dir, exist_ok=True)
    html_path = os.path.join(html_dir, f"{index:04d}.html")
    png_path = os.path.join(png_dir, f"{index:04d}.png")
    markup = scene_html(scene, index, total, footer)
    with open(html_path, "w", encoding="utf-8") as fh:
        fh.write(markup)

    chrome_bin = _find_chrome(chrome)
    cmd = [
        chrome_bin,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-dev-shm-usage",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        f"--window-size={WIDTH},{HEIGHT}",
        "--virtual-time-budget=4000",
        f"--screenshot={png_path}",
        f"file://{os.path.abspath(html_path)}",
    ]
    last_err = ""
    for attempt in (1, 2):
        if os.path.exists(png_path):
            try:
                os.remove(png_path)
            except OSError:
                pass
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if os.path.exists(png_path) and os.path.getsize(png_path) > 20_000:
            return png_path
        last_err = (proc.stderr or proc.stdout or "")[:500]
        time.sleep(1.5 * attempt)
    raise RuntimeError(f"Chrome screenshot thất bại cho scene {index}: {last_err}")


def render_all(scenes: List[Scene], html_dir: str, png_dir: str,
               chrome: str | None = None, workers: int = 4) -> List[str]:
    from concurrent.futures import ThreadPoolExecutor

    total = len(scenes)
    paths: List[str | None] = [None] * total

    def work(i: int) -> None:
        scene = scenes[i]
        footer = scene.source.replace(".md", "")
        paths[i] = render_png(scene, i, total, html_dir, png_dir, chrome, footer)

    with ThreadPoolExecutor(max_workers=max(1, workers)) as pool:
        list(pool.map(work, range(total)))
    result = [p for p in paths if p]
    if len(result) != total:
        raise RuntimeError("Thiếu screenshot slide")
    return result
