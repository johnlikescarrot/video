import type { Scene, Storyboard } from "../types.js";
import { SUBJECTS } from "../data/subjects.js";

function esc(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const KIND_LABEL: Record<Scene["kind"], string> = {
  intro: "MỞ ĐẦU",
  "matrix-map": "BẢN ĐỒ ĐỀ THI",
  concept: "KHÁI NIỆM CỐT LÕI",
  "worked-example": "ĐI TỪNG BƯỚC",
  question: "LUYỆN TẬP — LÀM TRƯỚC ĐÁP ÁN",
  "answer-reveal": "ĐÁP ÁN",
  "deep-dive": "ĐÀO SÂU",
  "mock-exam": "MÔ PHỎNG THI THẬT",
  "writing-studio": "XƯỞNG VIẾT",
  "listening-lab": "PHÒNG NGHE",
  "trap-lab": "PHÒNG BẪY SAI LẦM",
  checklist: "CHECKLIST · TỔNG KẾT",
  outro: "KẾT THÚC",
};

function correctOptionIndex(scene: Scene): number {
  if (!scene.question?.options || !scene.question.answer) return -1;
  const ans = scene.question.answer.trim().toUpperCase();
  // Đáp án TNKQ dạng "B", "B (take part in)", "1-A ..." — thử khớp chữ cái đầu đáp án đơn
  if (/^[A-D]\b/.test(ans) && ans.length < 30) {
    const letter = ans[0];
    return scene.question.options.findIndex((o) => o.trim().toUpperCase().startsWith(letter));
  }
  return -1;
}

function sceneHtml(scene: Scene, index: number, start: number, total: number): string {
  const meta = SUBJECTS[scene.subject];
  const end = start + scene.durationSec;
  const q = scene.question;
  const correctIdx = correctOptionIndex(scene);
  const stepGap = q ? Math.max(3, Math.floor((scene.durationSec - scene.revealAtSec) / (q.steps.length + 1))) : 0;

  const bullets = scene.bullets
    .map((b, i) => `<li class="bul" style="--d:${i * 0.35}s"><span class="kw">${esc(b)}</span></li>`)
    .join("");

  const formula = scene.formula ? `<div class="formula">${esc(scene.formula)}</div>` : "";

  let questionHtml = "";
  if (q) {
    const passage = q.passage
      ? `<div class="passage">${esc(q.passage).replaceAll("\n", "<br>")}</div>`
      : "";
    const options = q.options
      ? `<ul class="opts">${q.options
          .map((o, i) => `<li class="opt${i === correctIdx ? " opt-correct" : ""}" data-at="${scene.revealAtSec}">${esc(o)}</li>`)
          .join("")}</ul>`
      : "";
    const steps = q.steps
      .map((st, i) => `<div class="step" data-at="${scene.revealAtSec + i * stepGap}"><span class="step-n">${i + 1}</span><span>${esc(st)}</span></div>`)
      .join("");
    const trapAt = scene.revealAtSec + q.steps.length * stepGap;
    questionHtml = `
      <div class="qpanel">
        <div class="qleft">
          ${passage}
          <div class="qprompt">${esc(q.prompt)}</div>
          ${options}
        </div>
        <div class="qright">
          <div class="answer-badge" data-at="${scene.revealAtSec}">ĐÁP ÁN · ${esc(q.answer)}</div>
          ${steps}
          <div class="trap" data-at="${trapAt}">⚠ Bẫy: ${esc(q.trap)}</div>
        </div>
      </div>`;
  }

  const particles = Array.from({ length: 22 }, (_, i) => `<span class="pt" data-i="${i}"></span>`).join("");

  return `
  <section class="scene${q ? " hasq" : ""}" data-index="${index}" data-start="${start}" data-end="${end}" data-dur="${scene.durationSec}"
    data-reveal="${scene.revealAtSec}" data-subject="${scene.subject}" style="--accent:${meta.accent}">
    <div class="ghost">${esc(meta.ghostWord)}</div>
    <div class="glow"></div>
    <div class="gridlay"></div>
    <div class="particles">${particles}</div>
    <div class="beat-ring"></div>
    <div class="beat-ring r2"></div>
    <header class="shead">
      <span class="chip">${esc(meta.name)}</span>
      <span class="chip chip2">${esc(KIND_LABEL[scene.kind])}</span>
      <span class="chapter">${esc(scene.chapter)}</span>
      <span class="seccount"><span class="secondnum">0</span>s / ${scene.durationSec}s</span>
    </header>
    <div class="scontent">
      <h1 class="stitle">${esc(scene.title)}</h1>
      <p class="ssub">${esc(scene.subtitle)}</p>
      ${formula}
      <ul class="bullets">${bullets}</ul>
      ${questionHtml}
    </div>
    <footer class="sfoot">
      <span>Cảnh ${index + 1}</span>
      <span class="clock">00:00 / ${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}</span>
      <span>HK1 LỚP 10 · 2026–2027</span>
    </footer>
    <div class="scenebar"><i></i></div>
  </section>`;
}

const CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#0B0906;overflow:hidden;font-family:'Noto Sans','Segoe UI','DejaVu Sans',Arial,sans-serif;color:#F5EFE6}
#progress{position:fixed;top:0;left:0;height:6px;background:var(--p,#E8A33D);z-index:99;width:0%}
#stage{position:fixed;left:50%;top:50%;width:1280px;height:720px;margin:-360px 0 0 -640px;transform-origin:center center;background:#16130F;overflow:hidden}
.scene{position:absolute;inset:0;width:1280px;height:720px;padding:44px 64px 58px;opacity:0;pointer-events:none;overflow:hidden}
.scene.active{opacity:1}
.scene::before{content:"";position:absolute;inset:0;background:radial-gradient(900px 520px at 85% -10%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 60%),linear-gradient(160deg,#1B1712,#14110C 70%)}
.ghost{position:absolute;right:-30px;top:56px;font-size:190px;font-weight:900;letter-spacing:.02em;color:transparent;-webkit-text-stroke:2px color-mix(in srgb,var(--accent) 30%,transparent);opacity:.55;white-space:nowrap;z-index:0}
.glow{position:absolute;width:560px;height:560px;border-radius:50%;left:-180px;bottom:-260px;background:var(--accent);opacity:.20;filter:blur(90px);z-index:0}
.gridlay{position:absolute;inset:0;background-image:linear-gradient(color-mix(in srgb,var(--accent) 9%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--accent) 9%,transparent) 1px,transparent 1px);background-size:64px 64px;z-index:0}
.pt{position:absolute;width:9px;height:9px;border-radius:50%;background:var(--accent);opacity:.65;z-index:1;left:0;top:0}
.beat-ring{position:absolute;right:70px;bottom:92px;width:120px;height:120px;border-radius:50%;border:4px solid var(--accent);z-index:2}
.beat-ring.r2{border-color:#F5EFE6}
.shead{position:relative;z-index:3;display:flex;gap:12px;align-items:center}
.chip{background:var(--accent);color:#171310;font-weight:900;font-size:17px;letter-spacing:.06em;padding:7px 14px;border-radius:999px}
.chip2{background:transparent;color:var(--accent);border:2px solid var(--accent)}
.chapter{font-size:19px;color:#B8AD9C;font-weight:600}
.seccount{margin-left:auto;font-family:'DejaVu Sans Mono',Consolas,monospace;font-size:20px;color:var(--accent);font-weight:700}
.scontent{position:relative;z-index:3;margin-top:22px}
.stitle{font-size:58px;line-height:1.06;font-weight:900;margin:0 0 12px;letter-spacing:-.01em;max-width:1150px}
.ssub{font-size:27px;line-height:1.4;color:#D8CDB8;margin:0 0 18px;max-width:1120px}
.formula{display:inline-block;font-family:'DejaVu Sans Mono',Consolas,monospace;font-size:29px;font-weight:700;color:var(--accent);background:rgba(0,0,0,.38);border:2px solid var(--accent);border-radius:14px;padding:12px 22px;margin:0 0 18px}
.bullets{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:13px;max-width:1030px}
.bul{font-size:27px;line-height:1.42;background:rgba(245,239,230,.06);border:1px solid rgba(245,239,230,.14);border-radius:14px;padding:13px 20px 13px 52px;position:relative}
.bul::before{content:counter(b);counter-increment:b;position:absolute;left:14px;top:13px;width:27px;height:27px;border-radius:50%;background:var(--accent);color:#171310;font-size:17px;font-weight:900;display:flex;align-items:center;justify-content:center}
.bullets{counter-reset:b}
.kw{border-radius:6px;padding:1px 2px}
.kw.on{background:var(--accent);color:#171310;font-weight:700}
.qpanel{margin-top:16px;display:grid;grid-template-columns:1.15fr 1fr;gap:22px}
.qleft{background:rgba(0,0,0,.32);border:1px solid rgba(245,239,230,.16);border-radius:18px;padding:18px 22px;max-height:340px;overflow:hidden}
.passage{font-size:21px;line-height:1.45;color:#D8CDB8;white-space:normal;border-bottom:1px dashed rgba(245,239,230,.25);padding-bottom:12px;margin-bottom:12px;max-height:150px;overflow:hidden}
.qprompt{font-size:27px;line-height:1.4;font-weight:700}
.opts{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:9px}
.opt{font-size:24px;line-height:1.35;background:rgba(245,239,230,.07);border-radius:12px;padding:10px 16px}
.opt.opt-correct.revealed{background:#14532D;border:2px solid #4ADE80;color:#DCFCE7;font-weight:700}
.qright{display:flex;flex-direction:column;gap:10px}
.answer-badge{font-size:26px;line-height:1.35;font-weight:900;color:#0E1710;background:#4ADE80;border-radius:14px;padding:13px 18px;opacity:0;transform:translateY(14px) scale(.98)}
.step{display:flex;gap:12px;align-items:flex-start;font-size:23px;line-height:1.4;background:rgba(245,239,230,.08);border-radius:12px;padding:11px 15px;opacity:0;transform:translateX(26px)}
.step-n{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:var(--accent);color:#171310;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:19px}
.trap{font-size:22px;line-height:1.4;background:rgba(251,113,133,.16);border:2px solid #FB7185;color:#FECDD3;border-radius:12px;padding:11px 15px;opacity:0}
.revealed{opacity:1 !important;transform:none !important;transition:opacity .35s ease,transform .35s ease}
.step.revealed{transform:none}
.scene.hasq .stitle{font-size:47px}
.scene.hasq .ssub{font-size:24px;margin-bottom:10px}
.scene.hasq .bul{font-size:23px;padding:9px 16px 9px 46px}
.scene.hasq .bul::before{top:9px}
.scene.hasq .qpanel{margin-top:10px}
.scene.hasq .qleft{max-height:305px}
.scene.hasq .qprompt{font-size:24px}
.scene.hasq .opt{font-size:21px;padding:8px 13px}
.scene.hasq .step{font-size:20px;padding:9px 12px}
.scene.hasq .answer-badge{font-size:22px}
.sfoot{position:absolute;left:64px;right:64px;bottom:16px;z-index:3;display:flex;justify-content:space-between;font-family:'DejaVu Sans Mono',Consolas,monospace;font-size:16px;color:#8E8271;letter-spacing:.08em}
.scenebar{position:absolute;left:0;right:0;bottom:0;height:6px;background:rgba(245,239,230,.08);z-index:4}
.scenebar i{display:block;height:100%;width:0%;background:var(--accent)}
#controls{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:100;display:flex;gap:10px;align-items:center;background:rgba(20,16,12,.88);border:1px solid rgba(245,239,230,.25);border-radius:999px;padding:8px 16px;font-family:monospace;font-size:14px}
#controls button{background:#F5EFE6;color:#171310;border:0;border-radius:999px;padding:7px 14px;font-weight:700;cursor:pointer}
body.capture #controls{display:none}
body.capture #progress{height:6px}
`;

export function buildCompositionHtml(story: Storyboard): string {
  let start = 0;
  const sections = story.scenes.map((scene, i) => {
    const html = sceneHtml(scene, i, start, story.totalDurationSec);
    start += scene.durationSec;
    return html;
  });

  const meta = story.scenes.map((s) => ({
    start: 0, // filled below client-side from dataset
    subject: s.subject,
  }));
  void meta;

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${esc(story.title)}</title>
<style>${CSS}</style>
</head>
<body>
<div id="progress"></div>
<div id="stage">
${sections.join("\n")}
</div>
<div id="controls">
  <button id="btn-prev">◀ Cảnh trước</button>
  <button id="btn-play">⏸ Tạm dừng</button>
  <button id="btn-next">Cảnh sau ▶</button>
  <span id="ctl-clock">00:00</span>
</div>
<!-- HYPERFRAMES_META: ${esc(JSON.stringify({ title: story.title, totalDurationSec: story.totalDurationSec, scenes: story.scenes.length, pattern: "open-design/hyperframes deterministic seek" }))} -->
<script>
(function(){
  var qs = new URLSearchParams(location.search);
  var capture = qs.get("capture") === "1";
  if (capture) document.body.classList.add("capture");
  var sections = Array.prototype.slice.call(document.querySelectorAll(".scene"));
  var TOTAL = ${story.totalDurationSec};
  var starts = sections.map(function(s){ return parseFloat(s.dataset.start); });
  var cache = sections.map(function(s){
    return {
      el: s,
      ring: s.querySelector(".beat-ring"),
      ring2: s.querySelector(".beat-ring.r2"),
      ghost: s.querySelector(".ghost"),
      glow: s.querySelector(".glow"),
      pts: Array.prototype.slice.call(s.querySelectorAll(".pt")),
      secNum: s.querySelector(".secondnum"),
      bar: s.querySelector(".scenebar i"),
      clock: s.querySelector(".clock"),
      kws: Array.prototype.slice.call(s.querySelectorAll(".kw")),
      timed: Array.prototype.slice.call(s.querySelectorAll("[data-at]")),
    };
  });
  var progress = document.getElementById("progress");
  var ctlClock = document.getElementById("ctl-clock");
  var cur = -1;
  function fmt(t){ t=Math.max(0,Math.floor(t)); var m=Math.floor(t/60), s=t%60; return (m<10?"0":"")+m+":"+(s<10?"0":"")+s; }
  function hash(n){ var x = Math.sin(n*127.1+311.7)*43758.5453; return x - Math.floor(x); }
  function seek(t){
    t = ((t % TOTAL) + TOTAL) % TOTAL;
    var idx = 0;
    for (var i=0;i<starts.length;i++){ if (t >= starts[i]) idx = i; else break; }
    var c = cache[idx];
    var local = t - starts[idx];
    var dur = parseFloat(c.el.dataset.dur);
    var second = Math.floor(local);
    var frac = local - second;
    if (idx !== cur){
      sections.forEach(function(s,k){ s.classList.toggle("active", k===idx); });
      // đặt accent cho thanh tiến độ toàn cục theo môn hiện tại
      progress.style.setProperty("--p", getComputedStyle(c.el).getPropertyValue("--accent"));
      cur = idx;
    }
    // === HOẠT HÌNH MỖI GIÂY (hàm thuần của t) ===
    // 1) vòng nhịp lan tỏa trong đúng 1 giây + vòng thứ hai lệch nửa nhịp
    if (c.ring){ c.ring.style.transform = "scale(" + (0.55 + frac*1.5) + ")"; c.ring.style.opacity = (1-frac)*0.75; }
    if (c.ring2){ var f2 = (frac+0.5)%1; c.ring2.style.transform = "scale(" + (0.55 + f2*1.5) + ")"; c.ring2.style.opacity = (1-f2)*0.45; }
    // 2) số giây lật mỗi giây
    c.secNum.textContent = second + 1;
    // 3) hạt bay: vị trí là hàm của (cảnh, hạt, giây) — đổi mỗi giây, mượt theo frac
    for (var p=0;p<c.pts.length;p++){
      var seed = idx*1000 + p*37 + second*11;
      var x = hash(seed)*1180 + frac*22 - 11;
      var y = 640 - hash(seed+7)*600 + Math.sin((local + p)*1.3)*10;
      var sc = 0.6 + hash(seed+13)*1.1;
      c.pts[p].style.transform = "translate(" + x + "px," + y + "px) scale(" + sc + ")";
      c.pts[p].style.opacity = 0.35 + hash(seed+3)*0.6;
    }
    // 4) chữ bóng ma trôi + đốm sáng thở
    if (c.ghost) c.ghost.style.transform = "translateX(" + (-((local*7) % 140)) + "px)";
    if (c.glow) c.glow.style.transform = "scale(" + (1 + 0.10*Math.sin(local*3.14159)) + ")";
    // 5) tô sáng từ khóa lần lượt mỗi ~3 giây
    var onIdx = Math.floor(local/3) % Math.max(1,c.kws.length);
    c.kws.forEach(function(k,ki){ k.classList.toggle("on", ki===onIdx); });
    // 6) hiện đáp án/từng bước đúng mốc data-at
    c.timed.forEach(function(el){
      var at = parseFloat(el.dataset.at);
      el.classList.toggle("revealed", local >= at);
    });
    // 7) thanh tiến độ cảnh + đồng hồ toàn video
    c.bar.style.width = (local/dur*100) + "%";
    progress.style.width = (t/TOTAL*100) + "%";
    var clockTxt = fmt(t) + " / " + fmt(TOTAL);
    if (c.clock) c.clock.textContent = clockTxt;
    if (ctlClock) ctlClock.textContent = clockTxt;
    window.__time = t;
  }
  window.__seek = seek;
  window.__total = TOTAL;
  window.__paused = capture;
  function fit(){
    var s = Math.min(window.innerWidth/1280, window.innerHeight/720);
    document.getElementById("stage").style.transform = "scale(" + s + ")";
  }
  window.addEventListener("resize", fit); fit();
  // Tự động phát khi mở xem thường (trình duyệt) — renderer chụp frame sẽ tắt bằng ?capture=1
  var t0 = performance.now();
  var playing = !capture;
  function loop(now){
    if (playing && !window.__paused) seek((now - t0)/1000);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  var btnPlay = document.getElementById("btn-play");
  function setPlay(v){ playing = v; if (btnPlay) btnPlay.textContent = v ? "⏸ Tạm dừng" : "▶ Phát tiếp"; if (v){ t0 = performance.now() - (window.__time||0)*1000; } }
  if (btnPlay) btnPlay.onclick = function(){ setPlay(!playing); };
  var btnPrev = document.getElementById("btn-prev"), btnNext = document.getElementById("btn-next");
  if (btnPrev) btnPrev.onclick = function(){ setPlay(false); seek(Math.max(0,(window.__time||0)-10)); };
  if (btnNext) btnNext.onclick = function(){ setPlay(false); seek(Math.min(TOTAL-0.1,(window.__time||0)+10)); };
  seek(0);
})();
</script>
</body>
</html>`;
}
