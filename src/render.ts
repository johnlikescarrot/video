import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { SCENES, previewScenes } from "./data.js";
import { sceneDuration, SUBJECT_COLORS, type Scene, type Question } from "./types.js";
import { generateMusic } from "./music.js";

const W = 1280, H = 720, FPS = 24;
const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

// ── Fonts (DejaVu ở local, Noto ở GitHub Actions) ─────────────────────────
const FONT_CANDIDATES: Array<[string[], string]> = [
  [["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"], "VideoSans"],
  [["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"], "VideoSansBold"],
];
let fontReady = false;
for (const [paths, family] of FONT_CANDIDATES) {
  for (const p of paths) if (existsSync(p)) { GlobalFonts.registerFromPath(p, family); fontReady = true; break; }
}
if (!fontReady) console.warn("[cảnh báo] Không tìm thấy font hệ thống — GitHub Actions sẽ cài fonts-noto-core. Vẫn thử render bằng font mặc định.");
const F = (bold: boolean, size: number) => `${bold ? "700 " : ""}${size}px ${bold ? "VideoSansBold" : "VideoSans"}, sans-serif`;

// ── Canvas helpers ─────────────────────────────────────────────────────────
type Ctx = any; type Cnv = any;
const mk = (): Cnv => createCanvas(W, H);
function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function wrap(ctx: Ctx, text: string, maxW: number, maxLines = 99): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    if (!words.length) { lines.push(""); continue; }
    let cur = "";
    for (const w of words) {
      const test = cur ? cur + " " + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) lines.push(cur);
  }
  return lines.slice(0, maxLines);
}
function drawTextBlock(ctx: Ctx, lines: string[], x: number, y: number, lh: number, maxLinesShown = 99) {
  let yy = y;
  for (const ln of lines.slice(0, maxLinesShown)) { ctx.fillText(ln, x, yy); yy += lh; }
  return yy;
}
function seededRand(seed: number) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

// ── Vẽ nền + header chung ──────────────────────────────────────────────────
function drawBase(ctx: Ctx, scene: Scene, idx: number, total: number) {
  const col = SUBJECT_COLORS[scene.subject];
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, col.soft); g.addColorStop(0.55, "#0b1020"); g.addColorStop(1, "#070a14");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // vòng trang trí tĩnh mờ
  ctx.save(); ctx.globalAlpha = 0.10; ctx.strokeStyle = col.main; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(W - 90 - i * 46, 120, 30 + i * 34, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
  // pill môn học
  ctx.font = F(true, 24);
  const label = scene.subject === "Tổng quan" ? "TỔNG QUAN" : scene.subject.toUpperCase();
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = col.glow; rr(ctx, 28, 22, tw + 44, 42, 21); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.fillText(label, 50, 52);
  // chương
  ctx.font = F(false, 22); ctx.fillStyle = "rgba(255,255,255,0.82)";
  const ch = scene.chapter;
  ctx.fillText(ch.length > 58 ? ch.slice(0, 58) + "…" : ch, 28 + tw + 60, 51);
  // chip mức độ / dạng
  const chip = scene.kind === "question" ? `${scene.level} • ${scene.qtype}` : "KIẾN THỨC TRỌNG TÂM";
  ctx.font = F(true, 19);
  const cw = ctx.measureText(chip).width;
  ctx.fillStyle = "rgba(255,255,255,0.12)"; rr(ctx, W - cw - 56, 24, cw + 28, 38, 19); ctx.fill();
  ctx.fillStyle = col.main; ctx.fillText(chip, W - cw - 42, 50);
  // số cảnh + id
  ctx.font = F(false, 18); ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillText(`${idx + 1}/${total}`, W - 84, H - 26);
  if (scene.kind === "question") ctx.fillText(scene.id, 28, H - 26);
}

function drawDiagram(ctx: Ctx, kind: string, color: string, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = F(true, 22);
  const cx = x + w / 2, cy = y + h / 2;
  const arrow = (x1: number, y1: number, x2: number, y2: number, c = color) => {
    ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 13 * Math.cos(ang - 0.42), y2 - 13 * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - 13 * Math.cos(ang + 0.42), y2 - 13 * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  };
  if (kind === "sets") {
    ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.arc(x + w * 0.38, cy, h * 0.36, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + w * 0.62, cy, h * 0.36, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.28; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x + w * 0.5, cy, h * 0.36, -1.1, 1.1); ctx.arc(x + w * 0.5, cy, h * 0.36, Math.PI + 1.1, Math.PI - 1.1, true); ctx.fill();
    ctx.globalAlpha = 1; ctx.fillStyle = "#fff";
    ctx.fillText("A", x + w * 0.24, cy + 8); ctx.fillText("B", x + w * 0.72, cy + 8);
  } else if (kind === "axes" || kind === "graph") {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 12, cy); ctx.lineTo(x + w - 12, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 60, y + 14); ctx.lineTo(cx - 60, y + h - 14); ctx.stroke();
    if (kind === "axes") {
      ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(cx - 60, cy); ctx.lineTo(cx + 130, cy); ctx.lineTo(cx - 60, cy - 150); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.fillText("(0;0)", cx - 58, cy + 26); ctx.fillText("(4;0)", cx + 108, cy + 26); ctx.fillText("(0;4)", cx - 96, cy - 140);
    } else {
      ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.beginPath();
      ctx.moveTo(x + 30, y + h - 40); ctx.lineTo(cx - 20, y + 60); ctx.lineTo(x + w - 36, y + 110); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.fillText("d", x + w - 44, y + 32); ctx.fillText("t", x + w - 26, cy + 30);
    }
  } else if (kind === "triangle" || kind === "trig") {
    const A = { x: x + 30, y: y + h - 34 }, B = { x: x + w - 40, y: y + h - 34 }, C = { x: x + w * 0.34, y: y + 36 };
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(A.x, A.y, 52, -0.9, 0); ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillText("A", A.x - 4, A.y + 30); ctx.fillText("B", B.x - 4, B.y + 30); ctx.fillText("C", C.x - 8, C.y - 10);
    if (kind === "trig") { ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(C.x, B.y); ctx.stroke(); ctx.setLineDash([]); }
  } else if (kind === "vector") {
    arrow(cx - 130, cy + 60, cx + 60, cy - 70);
    arrow(cx - 130, cy + 60, cx + 150, cy + 10, "#fbbf24");
    ctx.setLineDash([9, 7]); arrow(cx + 60, cy - 70, cx + 150, cy + 10, "#34d399"); ctx.setLineDash([]);
    ctx.fillStyle = "#fff"; ctx.fillText("u", cx + 66, cy - 66); ctx.fillText("v", cx + 156, cy + 4); ctx.fillText("u+v", cx + 96, cy - 96);
  } else if (kind === "motion") {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 24, cy + 60); ctx.lineTo(x + w - 24, cy + 60); ctx.stroke();
    for (let i = 0; i <= 4; i++) { const tx = x + 40 + i * (w - 80) / 4; ctx.beginPath(); ctx.moveTo(tx, cy + 48); ctx.lineTo(tx, cy + 72); ctx.stroke(); }
    arrow(x + 50, cy - 10, x + w - 70, cy - 10);
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x + 60, cy + 26, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillText("v", x + w - 84, cy - 20);
  } else if (kind === "forces") {
    // mặt đất + vật
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 18, cy + 84); ctx.lineTo(x + w - 18, cy + 84); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.16)"; ctx.fillRect(cx - 70, cy + 10, 140, 74);
    ctx.strokeStyle = "#fff"; ctx.strokeRect(cx - 70, cy + 10, 140, 74);
    arrow(cx + 70, cy + 46, cx + 190, cy + 46);
    arrow(cx + 70, cy + 66, cx - 20, cy + 66, "#f87171");
    arrow(cx, cy + 46, cx, cy + 150, "#38bdf8");
    arrow(cx, cy + 10, cx, cy - 80, "#34d399");
    ctx.fillStyle = "#fff"; ctx.font = F(true, 20);
    ctx.fillText("F", cx + 196, cy + 40); ctx.fillText("Fms", cx - 44, cy + 92); ctx.fillText("P", cx + 10, cy + 150); ctx.fillText("N", cx + 10, cy - 86);
  } else if (kind === "incline") {
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 30, cy + 90); ctx.lineTo(x + w - 40, cy + 90); ctx.lineTo(x + w - 40, cy - 90); ctx.closePath(); ctx.stroke();
    ctx.save(); ctx.translate(cx + 60, cy - 20); ctx.rotate(-0.62);
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(-46, -34, 92, 66); ctx.strokeStyle = "#fff"; ctx.strokeRect(-46, -34, 92, 66); ctx.restore();
    ctx.fillStyle = "#fff"; ctx.fillText("α", x + w - 84, cy + 62);
  }
  ctx.restore();
}

// ── Builders từng pha ──────────────────────────────────────────────────────
interface BuiltQuestion { qCanvas: Cnv; revealCanvas: Cnv; explainCanvases: Cnv[]; optionRects: Array<{x:number;y:number;w:number;h:number} | null>; stepRects: Array<{x:number;y:number;w:number;h:number}>; dur: number; qDur: number; revealDur: number; }
function buildQuestion(scene: Question, idx: number, total: number): BuiltQuestion {
  const col = SUBJECT_COLORS[scene.subject];
  const dur = sceneDuration(scene);
  const qDur = scene.qtype === "Tự luận" ? 14 : scene.qtype === "Trả lời ngắn" ? 12 : 11;
  const revealDur = 4;
  const hasDiagram = scene.diagram && scene.diagram !== "none";
  const promptW = hasDiagram ? 740 : 1130;

  // --- Pha câu hỏi ---
  const qC = mk(); const q = qC.getContext("2d");
  drawBase(q, scene, idx, total);
  q.fillStyle = "#ffffff"; q.font = F(true, 33);
  let lines = wrap(q, scene.prompt, promptW);
  if (lines.length > 6) lines = wrap(q, scene.prompt, promptW, 6);
  const promptBottom = drawTextBlock(q, lines, 40, 138, 44) + 6;
  // badge suy nghĩ
  q.font = F(true, 20); const bt = "SUY NGHĨ — TỰ CHỌN ĐÁP ÁN TRƯỚC KHI XEM ĐÁP ÁN";
  const bw = q.measureText(bt).width;
  q.fillStyle = col.glow; rr(q, 40, promptBottom + 12, bw + 34, 38, 19); q.fill();
  q.fillStyle = "#fff"; q.fillText(bt, 57, promptBottom + 38);
  if (hasDiagram) { q.strokeStyle = "rgba(255,255,255,0.25)"; q.lineWidth = 2; rr(q, 816, 104, 424, 330, 16); q.stroke(); drawDiagram(q, scene.diagram!, col.main, 826, 114, 404, 310); }
  if (scene.formula) { q.font = F(false, 23); q.fillStyle = col.main; q.fillText(scene.formula, 40, H - 96); }

  const optionRects: Array<{x:number;y:number;w:number;h:number} | null> = [];
  if (scene.qtype === "Trắc nghiệm" && scene.options) {
    const cardW = hasDiagram ? 580 : 560, cardH = 98, gapX = 24, gapY = 18;
    const startY = Math.max(promptBottom + 66, 300);
    scene.options.forEach((opt, i) => {
      const cx0 = 40 + (i % 2) * (cardW + gapX), cy0 = startY + Math.floor(i / 2) * (cardH + gapY);
      optionRects.push({ x: cx0, y: cy0, w: cardW, h: cardH });
      q.fillStyle = "rgba(255,255,255,0.07)"; rr(q, cx0, cy0, cardW, cardH, 16); q.fill();
      q.strokeStyle = "rgba(255,255,255,0.28)"; q.lineWidth = 2; rr(q, cx0, cy0, cardW, cardH, 16); q.stroke();
      q.fillStyle = col.glow; q.beginPath(); q.arc(cx0 + 38, cy0 + cardH / 2, 24, 0, Math.PI * 2); q.fill();
      q.fillStyle = "#fff"; q.font = F(true, 26); q.fillText("ABCD"[i], cx0 + 29, cy0 + cardH / 2 + 9);
      q.font = F(false, 25); q.fillStyle = "#ffffff";
      const ol = wrap(q, opt, cardW - 104, 2);
      drawTextBlock(q, ol, cx0 + 80, cy0 + 44, 32, 2);
    });
  } else {
    optionRects.push(null);
    q.strokeStyle = "rgba(255,255,255,0.35)"; q.setLineDash([10, 8]); q.lineWidth = 2;
    rr(q, 40, Math.max(promptBottom + 66, 300), hasDiagram ? 1180 : 1130, 120, 16); q.stroke(); q.setLineDash([]);
    q.font = F(false, 26); q.fillStyle = "rgba(255,255,255,0.65)";
    const hint = scene.qtype === "Đúng – Sai" ? "Chấm TỪNG ý độc lập: đúng (Đ) hay sai (S) — ghi ra trước nhé." : "Ghi đáp án của em ra giấy / nháp trước khi xem đáp án.";
    q.fillText(hint, 66, Math.max(promptBottom + 66, 300) + 62);
  }

  // --- Pha chốt đáp án ---
  const rC = mk(); const r = rC.getContext("2d");
  r.drawImage(qC, 0, 0);
  const correctIdx = scene.qtype === "Trắc nghiệm" && scene.options ? scene.options.indexOf(scene.answer) : -1;
  optionRects.forEach((rect, i) => {
    if (!rect) return;
    if (i === correctIdx) {
      r.fillStyle = "rgba(5,150,105,0.88)"; rr(r, rect.x, rect.y, rect.w, rect.h, 16); r.fill();
      r.fillStyle = "#fff"; r.font = F(true, 34); r.fillText("✓", rect.x + rect.w - 52, rect.y + 58);
    } else {
      r.fillStyle = "rgba(2,6,16,0.52)"; rr(r, rect.x, rect.y, rect.w, rect.h, 16); r.fill();
      r.fillStyle = "rgba(248,113,113,0.95)"; r.font = F(true, 30); r.fillText("✗", rect.x + rect.w - 52, rect.y + 56);
    }
  });
  // banner đáp án
  r.fillStyle = "rgba(0,0,0,0.55)"; rr(r, 40, H - 128, W - 80, 76, 16); r.fill();
  r.strokeStyle = correctIdx >= 0 ? "#34d399" : col.main; r.lineWidth = 3; rr(r, 40, H - 128, W - 80, 76, 16); r.stroke();
  r.fillStyle = "#fff"; r.font = F(true, 27);
  const ansLine = `ĐÁP ÁN: ${scene.answer}`;
  const al = wrap(r, ansLine, W - 160, 2);
  drawTextBlock(r, al, 64, H - 94, 34, 2);

  // --- Pha giải thích (nhiều phiên bản theo số bước) ---
  const explainCanvases: Cnv[] = [];
  const stepRects: Array<{x:number;y:number;w:number;h:number}> = [];
  for (let k = 1; k <= scene.explain.length; k++) {
    const eC = mk(); const e = eC.getContext("2d");
    drawBase(e, scene, idx, total);
    e.fillStyle = "#fff"; e.font = F(true, 26);
    const pl = wrap(e, scene.prompt.split("\n")[0], W - 80, 2);
    drawTextBlock(e, pl, 40, 122, 36, 2);
    e.font = F(true, 24); e.fillStyle = "#34d399";
    const at = wrap(e, "ĐÁP ÁN: " + scene.answer, W - 80, 1);
    e.fillText(at[0], 40, 196);
    e.fillStyle = col.main; e.font = F(true, 25); e.fillText("GIẢI THÍCH TỪNG BƯỚC:", 40, 236);
    let y = 258; const rectsNow: Array<{x:number;y:number;w:number;h:number}> = [];
    for (let i = 0; i < k; i++) {
      e.font = F(false, 26);
      const blines = wrap(e, scene.explain[i], W - 190, 3);
      const bh = Math.max(54, blines.length * 34 + 24);
      rectsNow.push({ x: 40, y, w: W - 80, h: bh });
      e.fillStyle = "rgba(255,255,255,0.08)"; rr(e, 40, y, W - 80, bh, 14); e.fill();
      e.strokeStyle = col.main; e.lineWidth = 2; rr(e, 40, y, W - 80, bh, 14); e.stroke();
      e.fillStyle = col.glow; e.beginPath(); e.arc(78, y + bh / 2, 21, 0, Math.PI * 2); e.fill();
      e.fillStyle = "#fff"; e.font = F(true, 23); e.fillText(String(i + 1), 71, y + bh / 2 + 8);
      e.font = F(false, 26); e.fillStyle = "#fff";
      drawTextBlock(e, blines, 118, y + 38, 34, 3);
      y += bh + 14;
      if (y > H - 80) break;
    }
    explainCanvases.push(eC);
    if (k === scene.explain.length) stepRects.push(...rectsNow);
  }
  return { qCanvas: qC, revealCanvas: rC, explainCanvases, optionRects, stepRects, dur, qDur, revealDur };
}

interface BuiltLesson { canvases: Cnv[]; rects: Array<{x:number;y:number;w:number;h:number}>; dur: number; }
function buildLesson(scene: Scene & { kind: "lesson" }, idx: number, total: number): BuiltLesson {
  const col = SUBJECT_COLORS[scene.subject];
  const dur = sceneDuration(scene);
  const canvases: Cnv[] = []; const rects: Array<{x:number;y:number;w:number;h:number}> = [];
  for (let k = 0; k <= scene.bullets.length; k++) {
    const c = mk(); const x = c.getContext("2d");
    drawBase(x, scene, idx, total);
    x.fillStyle = "#ffffff"; x.font = F(true, 38);
    const tl = wrap(x, scene.title, W - 80, 2);
    let y = drawTextBlock(x, tl, 40, 142, 46, 2) + 8;
    const rectsNow: Array<{x:number;y:number;w:number;h:number}> = [];
    if (scene.diagram && scene.diagram !== "none") {
      x.strokeStyle = "rgba(255,255,255,0.22)"; x.lineWidth = 2; rr(x, W - 470, y, 430, 300, 16); x.stroke();
      drawDiagram(x, scene.diagram, col.main, W - 460, y + 10, 410, 280);
    }
    const bw = scene.diagram && scene.diagram !== "none" ? W - 560 : W - 80;
    for (let i = 0; i < k; i++) {
      x.font = F(false, 25);
      const blines = wrap(x, scene.bullets[i], bw - 110, 3);
      const bh = Math.max(52, blines.length * 33 + 22);
      rectsNow.push({ x: 40, y, w: bw, h: bh });
      x.fillStyle = "rgba(255,255,255,0.08)"; rr(x, 40, y, bw, bh, 14); x.fill();
      x.fillStyle = col.glow; x.beginPath(); x.arc(70, y + bh / 2, 19, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#fff"; x.font = F(true, 21); x.fillText("•", 64, y + bh / 2 + 7);
      x.font = F(false, 25); x.fillStyle = "#fff";
      drawTextBlock(x, blines, 102, y + 36, 33, 3);
      y += bh + 12;
      if (y > H - 120) break;
    }
    if (scene.formula && k === scene.bullets.length) {
      x.fillStyle = "rgba(0,0,0,0.5)"; rr(x, 40, H - 92, W - 80, 52, 12); x.fill();
      x.strokeStyle = col.main; x.lineWidth = 2; rr(x, 40, H - 92, W - 80, 52, 12); x.stroke();
      x.fillStyle = col.main; x.font = F(true, 24);
      const fl = wrap(x, scene.formula, W - 140, 1);
      x.fillText(fl[0], 62, H - 58);
    }
    canvases.push(c);
    if (k === scene.bullets.length) rects.push(...rectsNow);
  }
  return { canvases, rects, dur };
}

// ── Lớp hoạt hình phủ MỖI GIÂY ─────────────────────────────────────────────
interface Particle { x0: number; y0: number; sp: number; r: number; ph: number; }
function drawOverlay(ctx: Ctx, scene: Scene, tLocal: number, globalT: number, dur: number, opts: {
  optionRects?: Array<{x:number;y:number;w:number;h:number} | null>; correctIdx?: number;
  stepRects?: Array<{x:number;y:number;w:number;h:number}>; phase: "question" | "reveal" | "explain" | "lesson";
  particles: Particle[]; explainStep?: number;
}) {
  const col = SUBJECT_COLORS[scene.subject];
  const sec = Math.floor(tLocal);
  const frac = tLocal - sec;
  // đốm sáng trôi (đổi vị trí mỗi frame, nhấp nháy theo từng giây)
  ctx.save(); ctx.globalAlpha = 0.07;
  for (let i = 0; i < 3; i++) {
    const bx = (W / 2) + Math.sin(globalT * (0.11 + i * 0.05) + i * 2.1) * 430;
    const by = (H / 2) + Math.cos(globalT * (0.09 + i * 0.04) + i * 1.7) * 240;
    ctx.fillStyle = col.main;
    ctx.beginPath(); ctx.arc(bx, by, 64 + i * 24 + Math.sin(globalT * 2 + i) * 10, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // hạt bay
  for (const p of opts.particles) {
    const x = ((p.x0 + globalT * p.sp) % (W + 40)) - 20;
    const y = p.y0 + Math.sin(globalT * 2.2 + p.ph) * 12;
    const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(2 * Math.PI * tLocal + p.ph));
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col.main;
    ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // Trong pha câu hỏi: luân phiên phát sáng từng lựa chọn MỖI GIÂY
  if (opts.phase === "question" && opts.optionRects) {
    const rect = opts.optionRects[sec % opts.optionRects.length];
    if (rect) {
      const pulse = 0.55 + 0.45 * Math.sin(2 * Math.PI * frac);
      ctx.save(); ctx.strokeStyle = col.main; ctx.globalAlpha = pulse; ctx.lineWidth = 5;
      rr(ctx, rect.x - 3, rect.y - 3, rect.w + 6, rect.h + 6, 18); ctx.stroke(); ctx.restore();
      // vòng đếm ngược góc phải-trên của thẻ đang phát sáng (biểu tượng giây)
      ctx.save(); ctx.strokeStyle = col.main; ctx.lineWidth = 5; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.arc(rect.x + rect.w - 30, rect.y + 30, 17, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * (1 - frac)); ctx.stroke(); ctx.restore();
    }
  }
  if (opts.phase === "reveal" && opts.optionRects && opts.correctIdx !== undefined && opts.correctIdx >= 0) {
    const rect = opts.optionRects[opts.correctIdx];
    if (rect) {
      const s = 1 + 0.02 * Math.sin(2 * Math.PI * tLocal);
      ctx.save(); ctx.strokeStyle = "#34d399"; ctx.lineWidth = 6; ctx.globalAlpha = 0.95;
      rr(ctx, rect.x - 4 * s, rect.y - 4 * s, rect.w, rect.h, 18); ctx.stroke();
      ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(rect.x + rect.w - 30, rect.y + 30, 15 + 4 * Math.sin(2 * Math.PI * tLocal), 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  }
  if ((opts.phase === "explain" || opts.phase === "lesson") && opts.stepRects && opts.stepRects.length) {
    const si = Math.min(opts.stepRects.length - 1, Math.max(0, opts.explainStep ?? sec));
    const rect = opts.stepRects[si];
    if (rect) {
      ctx.save(); ctx.strokeStyle = col.main; ctx.lineWidth = 4; ctx.globalAlpha = 0.65 + 0.35 * Math.abs(Math.sin(Math.PI * frac));
      rr(ctx, rect.x - 2, rect.y - 2, rect.w + 4, rect.h + 4, 16); ctx.stroke(); ctx.restore();
    }
  }
  // Huy hiệu xoay ở góc trên-phải (thay đổi góc mỗi giây: 60°/giây)
  ctx.save(); ctx.translate(W - 52, 96); ctx.rotate(globalT * Math.PI / 3);
  ctx.fillStyle = col.glow; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = (i * Math.PI) / 5, rad = i % 2 ? 13 : 26;
    const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
  // Linh vật nhảy MỖI GIÂY (chu kỳ 1s): nảy lên + mắt nhìn theo
  const hop = Math.abs(Math.sin(Math.PI * frac));
  const pop = 1 + 0.18 * Math.max(0, 1 - frac * 3);
  const mx = W - 86, my = H - 96 - hop * 22;
  ctx.save(); ctx.translate(mx, my); ctx.scale(pop, pop);
  ctx.fillStyle = col.glow; ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  const lookX = Math.sin(globalT * 0.7) * 5 - 8;
  ctx.beginPath(); ctx.arc(-10 + lookX, -6, 5.5, 0, Math.PI * 2); ctx.arc(11 + lookX, -6, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#111827";
  ctx.beginPath(); ctx.arc(-10 + lookX * 1.6, -6, 2.6, 0, Math.PI * 2); ctx.arc(11 + lookX * 1.6, -6, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(lookX, 6, 12, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ctx.restore();
  // Thanh tiến trình theo giây (vạch từng giây)
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fillRect(0, H - 12, W, 12);
  const pw = Math.min(1, tLocal / dur) * W;
  ctx.fillStyle = col.main; ctx.fillRect(0, H - 12, pw, 12);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  const tickEvery = Math.max(1, Math.floor(dur));
  for (let sNum = 0; sNum <= tickEvery; sNum += Math.max(1, Math.floor(tickEvery / 40))) {
    const tx = (sNum / tickEvery) * W;
    if (tx <= pw) ctx.fillRect(tx, H - 16, 2, 8);
  }
  ctx.restore();
  // Fade-in đầu cảnh (0.35s)
  if (tLocal < 0.35) { ctx.save(); ctx.fillStyle = `rgba(0,0,0,${(0.35 - tLocal) / 0.35})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}

// ── FFmpeg ─────────────────────────────────────────────────────────────────
function findFfmpeg(): string {
  if (process.env.FFMPEG_PATH && existsSync(process.env.FFMPEG_PATH)) return process.env.FFMPEG_PATH;
  const candidates = [
    "/usr/bin/ffmpeg",
    join(rootDir, "node_modules", "@ffmpeg-installer", "linux-x64", "ffmpeg"),
    join(rootDir, "node_modules", "ffmpeg-static", "ffmpeg"),
  ];
  for (const p of candidates) if (existsSync(p)) return p;
  return "ffmpeg";
}
function rawBuffer(canvas: Cnv): Buffer {
  try {
    const b = (canvas as any).toBuffer("raw");
    if (b && b.length === W * H * 4) return Buffer.from(b);
  } catch { /* fallback bên dưới */ }
  const ctx = canvas.getContext("2d");
  const img = ctx.getImageData(0, 0, W, H);
  return Buffer.from(img.data.buffer, img.data.byteOffset, img.data.byteLength);
}

// ── Render chính ───────────────────────────────────────────────────────────
async function main() {
  const preview = process.argv.includes("--preview");
  const scenes = preview ? previewScenes() : SCENES;
  const totalDur = scenes.reduce((s, sc) => s + sceneDuration(sc), 0);
  console.log(`Render ${preview ? "PREVIEW" : "FULL"}: ${scenes.length} cảnh, ${totalDur}s (${(totalDur / 60).toFixed(1)} phút) ở ${W}x${H}@${FPS}fps`);
  const workDir = join(rootDir, preview ? "dist-preview" : "dist");
  mkdirSync(workDir, { recursive: true });
  const musicPath = join(workDir, "music-loop.wav");
  console.log("Tổng hợp nhạc nền gốc...");
  await generateMusic(musicPath, 240);

  const ffmpeg = findFfmpeg();
  const outPath = join(workDir, preview ? "preview.mp4" : "on-thi-cuoi-HK1-lop10-2026-2027.mp4");
  console.log(`FFmpeg: ${ffmpeg} -> ${outPath}`);
  const ff = spawn(ffmpeg, [
    "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-",
    "-stream_loop", "-1", "-i", musicPath,
    "-map", "0:v", "-map", "1:a",
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart",
    outPath,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const writeFrame = (buf: Buffer) => new Promise<void>((resolve, reject) => {
    if (!ff.stdin.write(buf)) ff.stdin.once("drain", resolve); else resolve();
    ff.stdin.once("error", reject);
  });

  let globalT = 0;
  const canvas = mk(); const ctx = canvas.getContext("2d");
  for (let idx = 0; idx < scenes.length; idx++) {
    const scene = scenes[idx];
    const dur = sceneDuration(scene);
    const rnd = seededRand(idx * 77 + 13);
    const particles: Particle[] = Array.from({ length: 30 }, () => ({ x0: rnd() * W, y0: 110 + rnd() * (H - 200), sp: 18 + rnd() * 55, r: 2 + rnd() * 3.2, ph: rnd() * Math.PI * 2 }));
    const frames = Math.round(dur * FPS);
    if (scene.kind === "lesson") {
      const built = buildLesson(scene, idx, scenes.length);
      const stepDur = dur / (scene.bullets.length + 1);
      for (let f = 0; f < frames; f++) {
        const t = f / FPS;
        const ver = Math.min(scene.bullets.length, Math.floor(t / stepDur));
        ctx.drawImage(built.canvases[ver], 0, 0);
        drawOverlay(ctx, scene, t, globalT, dur, { phase: "lesson", particles, stepRects: ver >= 1 ? built.rects : [], explainStep: Math.max(0, ver - 1) });
        await writeFrame(rawBuffer(canvas));
        globalT += 1 / FPS;
      }
      console.log(`[${idx + 1}/${scenes.length}] ${scene.subject} — ${scene.title.slice(0, 54)} (t=${globalT.toFixed(0)}s)`);
    } else {
      const built = buildQuestion(scene, idx, scenes.length);
      const correctIdx = scene.qtype === "Trắc nghiệm" && scene.options ? scene.options.indexOf(scene.answer) : -1;
      const explainDur = dur - built.qDur - built.revealDur;
      const stepDur = explainDur / Math.max(1, scene.explain.length);
      for (let f = 0; f < frames; f++) {
        const t = f / FPS;
        let base: Cnv, phase: "question" | "reveal" | "explain", step = 0;
        if (t < built.qDur) { base = built.qCanvas; phase = "question"; }
        else if (t < built.qDur + built.revealDur) { base = built.revealCanvas; phase = "reveal"; }
        else {
          step = Math.min(scene.explain.length - 1, Math.floor((t - built.qDur - built.revealDur) / stepDur));
          base = built.explainCanvases[step]; phase = "explain";
        }
        ctx.drawImage(base, 0, 0);
        drawOverlay(ctx, scene, t, globalT, dur, {
          phase, particles, optionRects: built.optionRects, correctIdx,
          stepRects: built.stepRects, explainStep: step,
        });
        await writeFrame(rawBuffer(canvas));
        globalT += 1 / FPS;
      }
      console.log(`[${idx + 1}/${scenes.length}] ${scene.id} ${scene.subject} — ${scene.chapter.slice(0, 40)} (t=${globalT.toFixed(0)}s)`);
    }
  }
  ff.stdin.end();
  const code = await new Promise<number>((resolve) => ff.on("close", (c) => resolve(c ?? 1)));
  if (code !== 0) throw new Error(`FFmpeg kết thúc với mã ${code}`);
  console.log(`HOÀN THÀNH: ${outPath} — thời lượng ${globalT.toFixed(0)}s (${(globalT / 60).toFixed(1)} phút)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
