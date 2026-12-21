// Vẽ các loại cảnh của video: intro, mục, ma trận, câu hỏi, dàn ý, tổng kết…
// Mỗi cảnh luôn có chuyển động: nền hoạt hình, card bay nhẹ, reveal theo tiến trình.
import type { MCQ, Passage, RQ, Subject, TFQ, SLQ, ESQ } from './content/types';
import { clamp01, easeOutBack, easeOutCubic, easeOutElastic, easeOutExpo, seg } from './anim';
import { drawBackground, mix, rgba, shineSweep } from './background';
import {
  bullet, card, chip, paragraph, progressBar, rr, stepDots, text, underlineSweep, type Ctx,
} from './draw';
import { springEase, theme } from './theme';
import { measureRuns, wrapLines } from './fonts';

export type SceneData = {
  kind:
    | 'intro' | 'section' | 'matrix' | 'mc' | 'tf' | 'sl' | 'es' | 'outline'
    | 'pass' | 'rq' | 'exp' | 'tips' | 'outro' | 'trans';
  duration: number;
  subject?: Subject;
  color: string;
  title?: string;
  subtitle?: string;
  note?: string;
  q?: MCQ | TFQ | SLQ | ESQ | Passage | RQ;
  outline?: ESQ['outline'];
  code?: string;
  level?: string;
  exp?: string[];
  expTitle?: string;
  bullets?: string[];
  matrixRows?: { topic: string; know: string; understand: string; apply: string; pct: string }[];
  stats?: string[];
  idx?: number;
  total?: number;
  sectionIdx?: number;
  sectionTotal?: number;
  transLabel?: string;
  global?: GlobalInfo;
};

export type GlobalInfo = {
  progress: number; // 0..1 toàn video
  fracs: { start: number; end: number; color: string }[];
  clock: string; // mm:ss / hh:mm:ss đã phát
};

const W = 1920, H = 1080;
const MX = 96; // lề ngang

// ───────────────────────── chrome chung ─────────────────────────
function chrome(ctx: Ctx, s: SceneData, t: number) {
  // header
  if (s.subject) {
    chip(ctx, MX, 44, `📘  ${s.subject.name}`, {
      bg: rgba(s.color, 0.22), fg: '#ffffff', size: 27, weight: 700, padX: 24, h: 54,
      alpha: seg(t, 0.1, 0.5),
    });
  }
  text(ctx, 'ÔN THI CUỐI HỌC KỲ I · 2026–2027', W - MX, 82, 24, 'rgba(255,255,255,0.75)',
    600, 'right', seg(t, 0.2, 0.6));

  // progress dưới cùng
  const g = s.global;
  if (g) {
    progressBar(ctx, W, 10, g.progress, g.fracs, H - 46);
    text(ctx, g.clock, W - MX, H - 70, 24, 'rgba(255,255,255,0.7)', 600, 'right',
      seg(t, 0.3, 0.6));
  }
}

function stageCard(s: SceneData, t: number, h = 770, y = 148): { x: number; y: number; w: number; h: number; float: number } {
  const float = Math.sin(t * 0.9) * 4;
  return { x: MX, y, w: W - MX * 2, h, float };
}

// ───────────────────────── INTRO ─────────────────────────
function drawIntro(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, theme.accent);
  const cx = W / 2;

  const badge = springEase(clamp01((t - 0.3) / 0.7));
  chip(ctx, cx - 240 * badge, 150 - 10 * (1 - badge), 'LỚP 10 · NĂM HỌC 2026–2027', {
    bg: theme.warn, fg: '#4a3b00', size: 30, weight: 800, padX: 30, h: 62,
    alpha: badge, scale: 0.6 + 0.4 * badge,
  });

  const p1 = seg(t, 0.8, 0.9, easeOutExpo);
  ctx.save();
  ctx.globalAlpha = p1;
  const y1 = 330 + (1 - p1) * 70;
  text(ctx, 'ÔN THI CUỐI HỌC KỲ I', cx, y1, 104, '#ffffff', 800, 'center');
  ctx.restore();

  const p2 = seg(t, 1.5, 0.8, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = p2;
  text(ctx, 'Tổng hợp theo 4 MA TRẬN kiểm tra · Đáp án & Lời giải chi tiết',
    cx, 415 + (1 - p2) * 40, 36, 'rgba(255,255,255,0.9)', 500, 'center');
  ctx.restore();

  // 4 chip môn nhảy lần lượt
  const subs = s.bullets ?? [];
  let x = cx - 560;
  subs.forEach((label, i) => {
    const p = springEase(clamp01((t - (2.2 + i * 0.35)) / 0.7));
    if (p <= 0) return;
    const colors = [theme.danger, theme.blue, theme.warn, theme.accent];
    const w = chip(ctx, x, 500 + Math.sin(t * 2 + i) * 6, label, {
      bg: colors[i % 4], fg: i === 2 ? '#4a3b00' : '#ffffff', size: 30, weight: 800,
      padX: 28, h: 64, alpha: clamp01(p), scale: 0.5 + 0.5 * p,
    });
    x += w + 28;
    if (i === subs.length - 1) x = x; // giữ
  });

  // thống kê
  const p3 = seg(t, 4.0, 0.8, easeOutCubic);
  if (p3 > 0) {
    const stats = s.stats ?? ['CÂU HỎI', '4 MA TRẬN', 'ĐÁP ÁN 100%', 'DÀI > 90 PHÚT'];
    let sx = cx - 520;
    stats.forEach((st, i) => {
      const pp = springEase(clamp01((t - (4.0 + i * 0.25)) / 0.6));
      chip(ctx, sx, 620, st, {
        bg: 'rgba(255,255,255,0.14)', fg: '#ffffff', size: 25, weight: 700, padX: 24, h: 54,
        alpha: pp, scale: 0.7 + 0.3 * pp,
      });
      sx += measureRuns(ctx, st, 700, 25) + 48 + 28;
    });
  }

  // nguồn
  const p4 = seg(t, 5.5, 1);
  text(ctx, 'NGUỒN: VIETJACK · LOIGIAIHAY · MA TRẬN CK1 LỚP 10 (4 MÔN)',
    cx, 760, 26, 'rgba(255,255,255,0.65)', 600, 'center', p4);

  // hình trang trí nhảy
  const shapes: [number, number, number, string][] = [
    [240, 300, 46, theme.danger], [1680, 260, 54, theme.blue],
    [300, 820, 40, theme.accent], [1640, 800, 44, theme.violet],
    [960, 880, 36, theme.warn],
  ];
  shapes.forEach(([sx, sy, r, col], i) => {
    const bob = Math.sin(t * 1.6 + i * 1.7) * 18;
    const rot = t * (0.6 + i * 0.13);
    const pp = seg(t, 1.2 + i * 0.3, 0.6, easeOutBack);
    if (pp <= 0) return;
    ctx.save();
    ctx.globalAlpha = 0.9 * pp;
    ctx.translate(sx, sy + bob);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    if (i % 2 === 0) {
      rr(ctx, -r, -r, r * 2, r * 2, 14);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  // nút "bắt đầu" nhấp nháy
  const bp = (0.75 + 0.25 * Math.sin(t * 4)) * seg(t, 6.5, 0.8);
  const bw = 460;
  ctx.save();
  ctx.globalAlpha = bp;
  card(ctx, cx - bw / 2, 850, bw, 84, { fill: theme.accent, shadow: 'rgba(0,0,0,0.4)', shadowDy: 8 });
  ctx.restore();
  text(ctx, '▶  BẮT ĐẦU ÔN TẬP', cx, 906, 34, '#ffffff', 800, 'center', bp);
}

// ───────────────────────── SECTION ─────────────────────────
function drawSection(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const c = stageCard(s, t, 700, 190);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.06)', border: rgba(s.color, 0.5), float: c.float, shadow: 'rgba(0,0,0,0.3)' });

  const num = String((s.sectionIdx ?? 0) + 1).padStart(2, '0');
  const pn = springEase(clamp01((t - 0.2) / 0.8));
  ctx.save();
  ctx.globalAlpha = 0.25 * pn;
  text(ctx, num, c.x + 70, c.y + 320 + (1 - pn) * 60, 300, s.color, 800);
  ctx.restore();

  const pt = seg(t, 0.5, 0.9, easeOutExpo);
  ctx.save();
  ctx.globalAlpha = pt;
  text(ctx, s.title ?? '', c.x + 420, c.y + 260 + (1 - pt) * 50, 72, '#ffffff', 800);
  ctx.restore();
  underlineSweep(ctx, c.x + 420, c.y + 300, 900, seg(t, 1.0, 0.9), s.color, 10);

  if (s.subtitle) {
    const ps = seg(t, 1.2, 0.8);
    ctx.save();
    ctx.globalAlpha = ps;
    paragraph(ctx, s.subtitle, c.x + 420, c.y + 380, 1150, 32, 'rgba(255,255,255,0.88)', 500, 1.5, ps);
    ctx.restore();
  }
  if (s.note) {
    const pn2 = seg(t, 1.8, 0.8);
    chip(ctx, c.x + 420, c.y + 540, `💡 ${s.note}`, {
      bg: rgba(s.color, 0.25), fg: '#ffffff', size: 26, weight: 600, padX: 24, h: 56, alpha: pn2,
    });
  }

  // thanh tiến trình câu hỏi trong mục
  if (s.total && s.total > 0) {
    const pp = seg(t, 1.5, 0.7);
    stepDots(ctx, c.x + 430, c.y + c.h - 80, Math.min(s.total, 14), 0, s.color);
    ctx.globalAlpha = pp;
    text(ctx, `${s.total} câu hỏi trong mục này`, c.x + 430 + Math.min(s.total, 14) * 26 + 30,
      c.y + c.h - 72, 26, 'rgba(255,255,255,0.7)', 600, 'left', pp);
    ctx.globalAlpha = 1;
  }
}

// ───────────────────────── MATRIX ─────────────────────────
function drawMatrix(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const c = stageCard(s, t, 800, 140);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.05)', border: rgba(s.color, 0.45), float: c.float });

  const pt = seg(t, 0.2, 0.7, easeOutExpo);
  text(ctx, s.title ?? 'MA TRẬN ĐỀ KIỂM TRA', c.x + 56, c.y + 90 + (1 - pt) * 30, 54, '#ffffff', 800, 'left', pt);
  chip(ctx, c.x + c.w - 360, c.y + 46, s.subject?.name ?? '', { bg: s.color, fg: s.subject?.id === 'vatly' ? '#4a3b00' : '#ffffff', size: 26, weight: 800, padX: 24, h: 54, alpha: seg(t, 0.5, 0.5) });

  const rows = s.matrixRows ?? [];
  const colX = [c.x + 56, c.x + 760, c.x + 950, c.x + 1140, c.x + 1360];
  const headY = c.y + 160;
  const hp = seg(t, 0.6, 0.5);
  ['NỘI DUNG / ĐƠN VỊ KIẾN THỨC', 'BIẾT', 'HIỂU', 'VẬN DỤNG', 'TỈ LỆ'].forEach((h, i) => {
    text(ctx, h, colX[i], headY, 24, s.color, 800, 'left', hp);
  });
  ctx.fillStyle = rgba(s.color, 0.4);
  ctx.fillRect(c.x + 56, headY + 18, c.w - 112, 3);

  rows.forEach((r, i) => {
    const p = springEase(clamp01((t - (1.0 + i * 0.45)) / 0.7));
    if (p <= 0) return;
    const ry = headY + 78 + i * 84;
    ctx.save();
    ctx.globalAlpha = clamp01(p);
    const rx = c.x + 56 + (1 - p) * -60;
    if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      rr(ctx, rx - 16, ry - 44, c.w - 80, 70, 12);
      ctx.fill();
    }
    text(ctx, r.topic, rx, ry, 28, '#ffffff', 700);
    text(ctx, r.know, colX[1], ry, 27, 'rgba(255,255,255,0.85)', 600);
    text(ctx, r.understand, colX[2], ry, 27, 'rgba(255,255,255,0.85)', 600);
    text(ctx, r.apply, colX[3], ry, 27, 'rgba(255,255,255,0.85)', 600);
    // thanh tỉ lệ tăng dần
    const pct = parseFloat(r.pct) || 0;
    const barW = 240 * (clamp01((t - (1.2 + i * 0.45)) / 0.8)) * (pct / 100);
    ctx.fillStyle = rgba(s.color, 0.85);
    rr(ctx, colX[4], ry - 26, Math.max(6, barW), 22, 11);
    ctx.fill();
    text(ctx, r.pct, colX[4] + 250, ry, 26, s.color, 800);
    ctx.restore();
  });

  // mô tả thêm
  const desc = s.note ?? '';
  if (desc) {
    const pd = seg(t, 1.2 + rows.length * 0.45, 0.8);
    ctx.save();
    ctx.globalAlpha = pd;
    paragraph(ctx, desc, c.x + 56, c.y + c.h - 130, c.w - 112, 27, 'rgba(255,255,255,0.85)', 500, 1.45, pd);
    ctx.restore();
  }
}

// ───────────────────────── MCQ ─────────────────────────
function drawMC(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as MCQ;
  const c = stageCard(s, t, 810, 140);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });
  shineSweep(ctx, c.x, c.y, c.w, c.h, t, 1);

  // header câu
  const pc = springEase(clamp01(t / 0.5));
  chip(ctx, c.x + 48, c.y + 40, q.code, { bg: s.color, fg: s.color === theme.warn ? '#4a3b00' : '#ffffff', size: 30, weight: 800, padX: 26, h: 60, scale: 0.6 + 0.4 * pc, alpha: clamp01(pc) });
  if (q.topic) {
    chip(ctx, c.x + 240, c.y + 46, q.topic, { bg: 'rgba(255,255,255,0.14)', fg: '#fff', size: 24, weight: 600, padX: 20, h: 48, alpha: seg(t, 0.3, 0.5) });
  }
  if (s.total) {
    text(ctx, `${s.idx ?? 1}/${s.total}`, c.x + c.w - 48, c.y + 84, 30, 'rgba(255,255,255,0.75)', 700, 'right', seg(t, 0.3, 0.5));
  }

  // stem
  const ps = seg(t, 0.35, 0.7, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = ps;
  const stemY = c.y + 150 + (1 - ps) * 24;
  const stemH = paragraph(ctx, q.stem, c.x + 48, stemY, c.w - 96, 34, '#ffffff', 600, 1.42, ps);
  ctx.restore();

  // options
  const optY = c.y + 160 + Math.max(stemH, 70);
  const letters = ['A', 'B', 'C', 'D'];
  const revealAt = Math.max(s.duration * 0.5, (optY - c.y) * 0.02 + 3.2);
  const optH = 74;
  const optGap = 18;
  q.opts.forEach((o, i) => {
    const p = springEase(clamp01((t - (1.0 + i * 0.35)) / 0.65));
    if (p <= 0) return;
    const oy = optY + i * (optH + optGap) + (1 - p) * 40;
    const isAns = i === q.ans;
    const revealed = t >= revealAt;
    const hl = revealed && isAns ? springEase(clamp01((t - revealAt) / 0.55)) : 0;
    const dim = revealed && !isAns ? 0.45 : 1;
    ctx.save();
    ctx.globalAlpha = clamp01(p) * dim;
    const fill = isAns && revealed ? mix('#1f8f00', '#2ecc12', hl) : 'rgba(255,255,255,0.1)';
    const scale = 1 + (isAns && revealed ? hl * 0.02 : 0);
    ctx.save();
    ctx.translate(c.x + 48, oy);
    ctx.scale(scale, scale);
    card(ctx, 0, 0, c.w - 96, optH, {
      fill, shadow: isAns && revealed ? rgba('#58cc02', 0.5 * hl) : 'rgba(0,0,0,0.25)',
      shadowDy: isAns && revealed ? 10 * hl : 5, radius: 18, float: 0,
    });
    // letter bubble
    ctx.fillStyle = isAns && revealed ? '#ffffff' : rgba(s.color, 0.9);
    ctx.beginPath();
    ctx.arc(38, optH / 2, 24, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, letters[i], 38, optH / 2 + 10, 28, isAns && revealed ? '#1f8f00' : '#ffffff', 800, 'center');
    text(ctx, o, 84, optH / 2 + 11, 30, '#ffffff', isAns && revealed ? 800 : 500);
    ctx.restore();
    // dấu tick khi đúng
    if (isAns && revealed) {
      const tp = easeOutBack(clamp01((t - revealAt - 0.15) / 0.5));
      ctx.globalAlpha = tp;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(c.x + c.w - 90, oy + optH / 2, 26 * tp, 0, Math.PI * 2);
      ctx.fill();
      text(ctx, '✓', c.x + c.w - 90, oy + optH / 2 + 11, 32, '#1f8f00', 800, 'center');
    }
    ctx.restore();
  });

  // chip đáp án
  if (t >= revealAt) {
    const pa = springEase(clamp01((t - revealAt) / 0.5));
    chip(ctx, c.x + c.w - 420, c.y + 40, `ĐÁP ÁN: ${letters[q.ans]}`, {
      bg: theme.accent, fg: '#ffffff', size: 30, weight: 800, padX: 26, h: 60,
      scale: 0.5 + 0.5 * pa, alpha: clamp01(pa),
    });
  }

  // giải thích ngắn inline (nếu có)
  const exp = s.exp ?? [];
  if (exp.length && t >= revealAt + 0.8) {
    const show = exp.slice(0, 2);
    let ey = c.y + c.h - 30 - show.length * 44;
    show.forEach((e, i) => {
      const p = seg(t, revealAt + 0.8 + i * 0.5, 0.6);
      if (p <= 0) return;
      bullet(ctx, e, c.x + 60, ey + i * 44 + 40, c.w - 140, 26, 'rgba(255,255,255,0.92)', s.color, p, 1 - p);
    });
  }
}

// ───────────────────────── ĐÚNG / SAI ─────────────────────────
function drawTF(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as TFQ;
  const c = stageCard(s, t, 830, 130);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });

  const pc = springEase(clamp01(t / 0.5));
  chip(ctx, c.x + 48, c.y + 36, q.code, { bg: s.color, fg: '#ffffff', size: 30, weight: 800, padX: 26, h: 58, scale: 0.6 + 0.4 * pc, alpha: clamp01(pc) });
  chip(ctx, c.x + 250, c.y + 42, 'ĐÚNG hay SAI?', { bg: theme.warn, fg: '#4a3b00', size: 24, weight: 800, padX: 20, h: 46, alpha: seg(t, 0.3, 0.5) });

  const ps = seg(t, 0.3, 0.6, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = ps;
  const stemH = paragraph(ctx, q.stem, c.x + 48, c.y + 130, c.w - 96, 32, '#ffffff', 600, 1.4, ps);
  ctx.restore();

  const startY = c.y + 150 + Math.max(stemH, 40);
  const n = q.items.length;
  const itemH = Math.min(140, (c.y + c.h - 60 - startY) / n - 12);
  const span = (s.duration - 4) / n;

  q.items.forEach((it, i) => {
    const t0 = 1.4 + i * span * 0.9;
    const p = springEase(clamp01((t - t0) / 0.6));
    if (p <= 0) return;
    const iy = startY + i * (itemH + 14);
    ctx.save();
    ctx.globalAlpha = clamp01(p);
    const rx = c.x + 48 + (1 - p) * -50;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    rr(ctx, rx, iy, c.w - 96, itemH, 16);
    ctx.fill();
    text(ctx, `${'abcd'[i]})`, rx + 24, iy + 44, 30, s.color, 800);
    paragraph(ctx, it.s, rx + 74, iy + 40, c.w - 96 - 320, 27, '#ffffff', 500, 1.35, 1);

    // verdict pop
    const tv = t0 + 1.1;
    const pv = springEase(clamp01((t - tv) / 0.55));
    if (pv > 0) {
      const ok = it.ok;
      chip(ctx, c.x + c.w - 250, iy + itemH / 2 - 27, ok ? '✓ ĐÚNG' : '✗ SAI', {
        bg: ok ? theme.accent : theme.danger, fg: '#ffffff', size: 27, weight: 800,
        padX: 22, h: 54, scale: 0.4 + 0.6 * pv, alpha: clamp01(pv),
      });
      // giải thích nhỏ
      const pe = seg(t, tv + 0.5, 0.5);
      if (pe > 0 && itemH > 90) {
        text(ctx, it.exp, rx + 74, iy + itemH - 18, 22, 'rgba(255,255,255,0.7)', 500, 'left', pe);
      }
    }
    ctx.restore();
  });
}

// ───────────────────────── TRẢ LỜI NGẮN ─────────────────────────
function drawSL(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as SLQ;
  const c = stageCard(s, t, 800, 140);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });
  shineSweep(ctx, c.x, c.y, c.w, c.h, t, 2);

  const pc = springEase(clamp01(t / 0.5));
  chip(ctx, c.x + 48, c.y + 40, q.code, { bg: s.color, fg: s.color === theme.warn ? '#4a3b00' : '#ffffff', size: 30, weight: 800, padX: 26, h: 60, scale: 0.6 + 0.4 * pc, alpha: clamp01(pc) });
  chip(ctx, c.x + 250, c.y + 46, 'TRẢ LỜI NGẮN', { bg: 'rgba(255,255,255,0.14)', fg: '#fff', size: 24, weight: 700, padX: 20, h: 48, alpha: seg(t, 0.3, 0.5) });

  const ps = seg(t, 0.35, 0.7, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = ps;
  const stemH = paragraph(ctx, q.stem, c.x + 48, c.y + 150, c.w - 96, 33, '#ffffff', 600, 1.45, ps);
  ctx.restore();

  const revealAt = Math.max(s.duration * 0.32, 2.6);
  if (t >= revealAt) {
    const pa = springEase(clamp01((t - revealAt) / 0.6));
    const ay = c.y + 170 + Math.max(stemH, 60);
    ctx.save();
    ctx.globalAlpha = clamp01(pa);
    const ay2 = ay + (1 - pa) * 30;
    card(ctx, c.x + 48, ay2, c.w - 96, 110, {
      fill: rgba('#58cc02', 0.16), border: rgba(theme.accent, 0.8), shadow: 'rgba(0,0,0,0.25)', radius: 18,
    });
    text(ctx, 'ĐÁP ÁN', c.x + 76, ay2 + 44, 24, theme.accentHover, 800);
    paragraph(ctx, q.ans, c.x + 76, ay2 + 86, c.w - 160, 32, '#ffffff', 700, 1.3, 1);
    ctx.restore();
  }

  const exp = s.exp ?? [];
  let ey = c.y + 170 + Math.max(stemH, 60) + 150;
  const span = Math.max(0.8, (s.duration - revealAt - 1) / Math.max(1, exp.length));
  exp.slice(0, 4).forEach((e, i) => {
    const p = seg(t, revealAt + 1 + i * span, 0.6);
    if (p <= 0) return;
    bullet(ctx, e, c.x + 60, ey + i * 56 + 30, c.w - 150, 27, 'rgba(255,255,255,0.92)', s.color, p, 1 - p);
  });
}

// ───────────────────────── TỰ LUẬN / ĐOẠN TRÍCH ─────────────────────────
function drawES(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as ESQ;
  const c = stageCard(s, t, 780, 150);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.45), float: c.float });
  shineSweep(ctx, c.x, c.y, c.w, c.h, t, 0.4);

  const pc = springEase(clamp01(t / 0.5));
  chip(ctx, c.x + 48, c.y + 40, q.code, { bg: s.color, fg: '#ffffff', size: 30, weight: 800, padX: 26, h: 60, scale: 0.6 + 0.4 * pc, alpha: clamp01(pc) });
  chip(ctx, c.x + 260, c.y + 46, q.level ?? 'TỰ LUẬN', { bg: theme.violet, fg: '#ffffff', size: 24, weight: 800, padX: 20, h: 48, alpha: seg(t, 0.3, 0.5) });

  const ps = seg(t, 0.6, 1.0, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = ps;
  paragraph(ctx, q.prompt, c.x + 60, c.y + 190 + (1 - ps) * 30, c.w - 120, 38, '#ffffff', 600, 1.5, ps);
  ctx.restore();

  const ph = seg(t, s.duration - 3.2, 1);
  if (ph > 0) {
    chip(ctx, c.x + 60, c.y + c.h - 110, '📝  XEM DÀN Ý CHI TIẾT →', {
      bg: rgba(s.color, 0.3), fg: '#ffffff', size: 28, weight: 700, padX: 26, h: 60,
      alpha: ph, scale: 0.8 + 0.2 * ph,
    });
  }
}

function drawOutline(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as ESQ;
  const c = stageCard(s, t, 830, 130);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });

  const pt = seg(t, 0.2, 0.6, easeOutExpo);
  chip(ctx, c.x + 48, c.y + 36, `DÀN Ý · ${q.code}`, { bg: theme.violet, fg: '#ffffff', size: 28, weight: 800, padX: 24, h: 56, alpha: pt, scale: 0.7 + 0.3 * pt });
  const pp = seg(t, 0.4, 0.6);
  paragraph(ctx, q.prompt, c.x + 420, c.y + 68, c.w - 480, 27, 'rgba(255,255,255,0.85)', 500, 1.35, pp);

  const outline = s.outline ?? [];
  const nPts = outline.reduce((a, o) => a + o.pts.length, 0);
  const span = Math.max(0.7, (s.duration - 2.5) / Math.max(1, nPts));
  let y = c.y + 170;
  let k = 0;
  outline.forEach((o) => {
    const ph = seg(t, 0.8 + k * span, 0.55);
    if (ph > 0) {
      ctx.save();
      ctx.globalAlpha = ph;
      text(ctx, o.h, c.x + 64, y + (1 - ph) * 20, 32, s.color, 800, 'left', ph);
      ctx.restore();
    }
    y += 56;
    k++;
    o.pts.forEach((p) => {
      const pv = seg(t, 0.8 + k * span, 0.55);
      if (pv > 0) {
        y += bullet(ctx, p, c.x + 72, y + 34, c.w - 190, 28, 'rgba(255,255,255,0.92)', s.color, pv, 1 - pv);
        y += 10;
      } else {
        y += 50;
      }
      k++;
    });
    y += 16;
  });
}

function drawPass(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const p = s.q as Passage;
  const c = stageCard(s, t, 840, 120);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.06)', border: rgba(s.color, 0.45), float: c.float });

  const pt = seg(t, 0.2, 0.6, easeOutExpo);
  chip(ctx, c.x + 48, c.y + 36, p.title ? `📖 ${p.title}` : '📖 ĐOẠN TRÍCH', {
    bg: s.color, fg: s.color === theme.warn ? '#4a3b00' : '#ffffff', size: 28, weight: 800,
    padX: 24, h: 56, alpha: pt, scale: 0.7 + 0.3 * pt,
  });

  const lines = p.lines;
  const span = Math.max(0.35, (s.duration * 0.75) / Math.max(1, lines.length));
  let y = c.y + 150;
  lines.forEach((ln, i) => {
    const pl = seg(t, 0.7 + i * span, 0.5, easeOutCubic);
    if (pl <= 0) return;
    ctx.save();
    ctx.globalAlpha = pl;
    const isPoem = ln.startsWith('  ') || ln === '';
    const x = c.x + (isPoem ? 260 : 80);
    text(ctx, ln.trim() || '·', x, y + (1 - pl) * 16, 31, '#ffffff', isPoem ? 500 : 400, 'left', pl);
    ctx.restore();
    y += 50;
  });

  const pe = seg(t, s.duration * 0.82, 0.7);
  if (pe > 0) {
    chip(ctx, c.x + c.w - 560, c.y + c.h - 96, '➡  TRẢ LỜI CÁC CÂU HỎI', {
      bg: rgba(theme.accent, 0.9), fg: '#ffffff', size: 27, weight: 800, padX: 26, h: 58, alpha: pe,
    });
  }
}

function drawRQ(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const q = s.q as RQ;
  const c = stageCard(s, t, 780, 150);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });

  const pc = springEase(clamp01(t / 0.5));
  chip(ctx, c.x + 48, c.y + 40, q.code, { bg: s.color, fg: '#ffffff', size: 30, weight: 800, padX: 26, h: 60, scale: 0.6 + 0.4 * pc, alpha: clamp01(pc) });

  const ps = seg(t, 0.3, 0.7, easeOutCubic);
  ctx.save();
  ctx.globalAlpha = ps;
  const stemH = paragraph(ctx, q.prompt, c.x + 48, c.y + 150, c.w - 96, 34, '#ffffff', 600, 1.45, ps);
  ctx.restore();

  const revealAt = Math.max(s.duration * 0.25, 2.2);
  let y = c.y + 170 + Math.max(stemH, 60);
  const span = Math.max(0.8, (s.duration - revealAt - 0.5) / Math.max(1, q.ans.length));
  q.ans.forEach((a, i) => {
    const p = seg(t, revealAt + i * span, 0.6, easeOutCubic);
    if (p <= 0) return;
    y += bullet(ctx, a, c.x + 60, y + 34, c.w - 150, 29, '#ffffff', theme.accent, p, 1 - p) + 12;
  });
}

// ───────────────────────── GIẢI THÍCH (trang phụ) ─────────────────────────
function drawExp(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const c = stageCard(s, t, 780, 150);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.4), float: c.float });

  const pt = seg(t, 0.2, 0.6, easeOutExpo);
  chip(ctx, c.x + 48, c.y + 40, `💡 ${s.expTitle ?? 'LỜI GIẢI CHI TIẾT'}`, {
    bg: theme.warn, fg: '#4a3b00', size: 28, weight: 800, padX: 24, h: 58,
    alpha: pt, scale: 0.7 + 0.3 * pt,
  });

  const exp = s.exp ?? [];
  const span = Math.max(0.7, (s.duration - 2) / Math.max(1, exp.length));
  let y = c.y + 150;
  exp.forEach((e, i) => {
    const p = seg(t, 0.8 + i * span, 0.6, easeOutCubic);
    if (p <= 0) return;
    y += bullet(ctx, e, c.x + 64, y + 36, c.w - 170, 29, 'rgba(255,255,255,0.94)', s.color, p, 1 - p) + 14;
  });
}

// ───────────────────────── MẸO ─────────────────────────
function drawTips(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const c = stageCard(s, t, 800, 140);
  card(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(255,255,255,0.055)', border: rgba(s.color, 0.45), float: c.float });

  const pt = seg(t, 0.2, 0.6, easeOutExpo);
  text(ctx, `🏆  MẸO LÀM BÀI – ${s.subject?.name ?? ''}`, c.x + 56, c.y + 96 + (1 - pt) * 24, 50, '#ffffff', 800, 'left', pt);
  underlineSweep(ctx, c.x + 56, c.y + 124, 700, seg(t, 0.6, 0.8), s.color, 8);

  const bullets = s.bullets ?? [];
  const span = Math.max(0.8, (s.duration - 2) / Math.max(1, bullets.length));
  let y = c.y + 190;
  bullets.forEach((b, i) => {
    const p = seg(t, 0.9 + i * span, 0.6, easeOutCubic);
    if (p <= 0) return;
    // badge số
    ctx.save();
    ctx.globalAlpha = p;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(c.x + 84, y + 26, 26 * (0.6 + 0.4 * p), 0, Math.PI * 2);
    ctx.fill();
    text(ctx, String(i + 1), c.x + 84, y + 37, 30, s.color === theme.warn ? '#4a3b00' : '#ffffff', 800, 'center');
    y += paragraph(ctx, b, c.x + 136, y + 36, c.w - 230, 30, '#ffffff', 500, 1.4, p) + 26;
    ctx.restore();
  });
}

// ───────────────────────── OUTRO ─────────────────────────
function drawOutro(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, theme.accent);
  const cx = W / 2;

  const p1 = springEase(clamp01((t - 0.3) / 0.8));
  ctx.save();
  ctx.globalAlpha = clamp01(p1);
  text(ctx, '🎉  CHÚC BẠN THI TỐT – ĐẠT ĐIỂM 10!', cx, 240 + (1 - p1) * 40, 76, '#ffffff', 800, 'center');
  ctx.restore();
  underlineSweep(ctx, cx - 420, 285, 840, seg(t, 0.9, 1), theme.accent, 10);

  // bảng thống kê đếm số
  const rows = s.bullets ?? [];
  rows.forEach((r, i) => {
    const p = springEase(clamp01((t - (1.4 + i * 0.4)) / 0.7));
    if (p <= 0) return;
    const y = 400 + i * 96;
    ctx.save();
    ctx.globalAlpha = clamp01(p);
    const x = cx - 620 + (1 - p) * -80;
    card(ctx, x, y, 1240, 78, { fill: 'rgba(255,255,255,0.1)', shadow: 'rgba(0,0,0,0.3)', radius: 20, float: Math.sin(t * 1.4 + i) * 3 });
    text(ctx, r, x + 40, y + 52, 32, '#ffffff', 600, 'left', clamp01(p));
    ctx.restore();
  });

  const p2 = seg(t, 3.6, 0.9, easeOutCubic);
  if (p2 > 0) {
    const cta = ['👍 LIKE', '🔔 SUBSCRIBE', '📤 CHIA SẺ'];
    let x = cx - 420;
    cta.forEach((c, i) => {
      const pp = springEase(clamp01((t - (3.6 + i * 0.3)) / 0.6));
      const w = chip(ctx, x, 830 + Math.sin(t * 3 + i) * 5, c, {
        bg: [theme.blue, theme.danger, theme.accent][i], fg: '#ffffff', size: 30, weight: 800,
        padX: 30, h: 66, alpha: clamp01(pp), scale: 0.5 + 0.5 * pp,
      });
      x += w + 36;
    });
  }

  const p3 = seg(t, 5, 1);
  text(ctx, 'NGUỒN: VIETJACK · LOIGIAIHAY · MA TRẬN CK1 LỚP 10 (NGỮ VĂN · TOÁN · VẬT LÝ · TIẾNG ANH)',
    cx, 970, 24, 'rgba(255,255,255,0.65)', 600, 'center', p3);
}

// ───────────────────────── TRANS ─────────────────────────
function drawTrans(ctx: Ctx, s: SceneData, t: number) {
  drawBackground(ctx, t, s.color);
  const d = s.duration;
  const inP = easeOutExpo(clamp01(t / (d * 0.35)));
  const outP = easeInCubicLocal(clamp01((t - d * 0.65) / (d * 0.35)));
  const x = -W + inP * W + outP * W;
  ctx.fillStyle = s.color;
  ctx.fillRect(x, 0, W, H);
  // hoa văn chéo trên panel
  ctx.save();
  ctx.translate(x, 0);
  ctx.globalAlpha = 0.15;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 40;
  for (let i = -5; i < 20; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 140 - 400, 0);
    ctx.lineTo(i * 140 + 400, H);
    ctx.stroke();
  }
  ctx.restore();

  const labelAlpha = clamp01((inP - 0.5) * 3) * clamp01((1 - outP) * 3 - 0.0);
  ctx.save();
  ctx.globalAlpha = clamp01(Math.min(labelAlpha, 1 - outP * 0.9));
  const bob = Math.sin(t * 6) * 6;
  text(ctx, s.transLabel ?? '', cxSafe(), H / 2 + bob, 110, s.color === theme.warn ? '#4a3b00' : '#ffffff', 800, 'center');
  ctx.restore();
}
function cxSafe() { return W / 2; }
function easeInCubicLocal(t: number) { return t * t * t; }

// ───────────────────────── dispatch ─────────────────────────
export function drawScene(ctx: Ctx, s: SceneData, t: number) {
  switch (s.kind) {
    case 'intro': drawIntro(ctx, s, t); break;
    case 'section': drawSection(ctx, s, t); break;
    case 'matrix': drawMatrix(ctx, s, t); break;
    case 'mc': drawMC(ctx, s, t); break;
    case 'tf': drawTF(ctx, s, t); break;
    case 'sl': drawSL(ctx, s, t); break;
    case 'es': drawES(ctx, s, t); break;
    case 'outline': drawOutline(ctx, s, t); break;
    case 'pass': drawPass(ctx, s, t); break;
    case 'rq': drawRQ(ctx, s, t); break;
    case 'exp': drawExp(ctx, s, t); break;
    case 'tips': drawTips(ctx, s, t); break;
    case 'outro': drawOutro(ctx, s, t); break;
    case 'trans': drawTrans(ctx, s, t); break;
  }
  // chrome (trừ trans/intro/outro vẫn có progress)
  if (s.kind !== 'trans') chrome(ctx, s, t);
}
