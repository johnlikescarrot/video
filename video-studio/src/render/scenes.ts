import { Scene, SUBJECTS, SubjectId, Question } from '../types';
import { C, W, H } from '../theme';
import {
  Ctx,
  rr,
  wrapLines,
  drawWrapped,
  badge,
  measureBadge,
  drawBackground,
  drawHeader,
  drawEqualizer,
  drawFooter,
  confetti,
  countdownRing,
  answerStamp,
  rays,
  easeOutCubic,
  clamp,
  rand,
} from './draw';
import { F } from './fonts';
import { spring, easeOutBack, easeInOutCubic, typewriter, seg, bob } from '../anim';

const LEVEL_LABEL: Record<string, string> = {
  NB: 'BIẾT',
  TH: 'HIỂU',
  VD: 'VẬN DỤNG',
};
const KIND_LABEL: Record<string, string> = {
  mcq: '▣ TRẮC NGHIỆM',
  tf: '↻ ĐÚNG / SAI',
  short: '✎ TRẢ LỜI NGẮN',
  essay: '▤ TỰ LUẬN',
  listen: '♪ NGHE HIỂU',
};

function subjectColor(s?: SubjectId): string {
  return s ? SUBJECTS[s].color : C.gold;
}

/* ================= INTRO ================= */
export function drawIntro(ctx: Ctx, frame: number, p: number, scene: Scene) {
  const accent = C.gold;

  // logo "10" bật lên bằng spring
  const logoP = spring(clamp(p / 0.14));
  const cx = W / 2;
  const cy = 210 + bob(frame, 0.05, 4);
  const size = 96;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(0.3 + 0.7 * logoP, 0.3 + 0.7 * logoP);
  ctx.globalAlpha = clamp(p / 0.08);
  const lg = ctx.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2);
  lg.addColorStop(0, '#FFD166');
  lg.addColorStop(1, '#FF8A5B');
  ctx.fillStyle = lg;
  rr(ctx, -size / 2, -size / 2, size, size, 24);
  ctx.fill();
  ctx.font = F.bold(52);
  ctx.fillStyle = '#1B1405';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('10', 0, 4);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
  ctx.globalAlpha = 1;

  // tiêu đề
  const t1 = easeOutCubic(seg(p, 0.10, 0.30));
  ctx.save();
  ctx.globalAlpha = t1;
  ctx.font = F.bold(64);
  ctx.fillStyle = C.text;
  ctx.textAlign = 'center';
  const title = scene.title ?? '';
  ctx.fillText(typewriter(title, seg(p, 0.10, 0.34)), cx + (1 - t1) * -60, 330);
  ctx.font = F.bold(40);
  ctx.fillStyle = accent;
  const sub = scene.subtitle ?? '';
  ctx.fillText(typewriter(sub, seg(p, 0.20, 0.42)), cx + (1 - t1) * 60, 386);
  ctx.textAlign = 'left';
  ctx.restore();

  // 4 chip môn học
  const chips: SubjectId[] = ['ngu-van', 'toan', 'vat-li', 'tieng-anh'];
  let chipX = 0;
  const chipW = 250;
  const gap = 24;
  chipX = (W - (chipW * 4 + gap * 3)) / 2;
  chips.forEach((id, i) => {
    const sp = spring(clamp((p - (0.34 + i * 0.05)) / 0.16));
    if (sp <= 0) return;
    const m = SUBJECTS[id];
    const y = 430;
    ctx.save();
    ctx.globalAlpha = clamp(sp * 1.4);
    ctx.translate(chipX + i * (chipW + gap) + chipW / 2, y + 27);
    ctx.scale(0.5 + 0.5 * sp, 0.5 + 0.5 * sp);
    ctx.fillStyle = m.colorSoft;
    rr(ctx, -chipW / 2, -27, chipW, 54, 27);
    ctx.fill();
    ctx.strokeStyle = m.color;
    ctx.lineWidth = 2;
    rr(ctx, -chipW / 2, -27, chipW, 54, 27);
    ctx.stroke();
    ctx.font = F.bold(22);
    ctx.fillStyle = m.color;
    ctx.fillText(m.glyph, -chipW / 2 + 18, 8);
    ctx.fillStyle = C.text;
    ctx.fillText(m.name, -chipW / 2 + 56, 8);
    ctx.restore();
  });
  ctx.globalAlpha = 1;

  // badge tính năng
  const feats = ['◆ DÀI HƠN 90 PHÚT', '▲ HOẠT HÌNH MỌI GIÂY', '♪ NHẠC CHẾ TÁC RIÊNG', '★ CAM KẾT 10 ĐIỂM'];
  let fx = 0;
  const fw = feats.map((f) => measureBadge(ctx, f, 16) + 16);
  fx = (W - fw.reduce((a, b) => a + b, 0) - 12 * (feats.length - 1)) / 2;
  feats.forEach((f, i) => {
    const sp = spring(clamp((p - (0.52 + i * 0.05)) / 0.14));
    if (sp <= 0) return;
    ctx.save();
    ctx.globalAlpha = clamp(sp * 1.5);
    ctx.translate(fx + fw[i] / 2, 516);
    ctx.scale(0.7 + 0.3 * sp, 0.7 + 0.3 * sp);
    badge(ctx, -fw[i] / 2, -15, f, 'rgba(255,255,255,0.10)', i === 3 ? C.gold : C.text, 16, 14, 30);
    ctx.restore();
    fx += fw[i] + 12;
  });
  ctx.globalAlpha = 1;

  // dòng nguồn
  const lines = scene.lines ?? [];
  lines.forEach((ln, i) => {
    const a = easeOutCubic(seg(p, 0.66 + i * 0.06, 0.78 + i * 0.06));
    ctx.globalAlpha = a;
    ctx.font = F.reg(17);
    ctx.fillStyle = C.textDim;
    ctx.textAlign = 'center';
    ctx.fillText(ln, W / 2, 576 + i * 26 + (1 - a) * 14);
    ctx.textAlign = 'left';
  });
  ctx.globalAlpha = 1;

  confetti(ctx, frame, 0, 46, 0, -60, W, 200, [
    '#FFD166',
    '#4D96FF',
    '#FF6B8B',
    '#2FD98F',
    '#A78BFA',
  ]);
}

/* ================= SECTION ================= */
export function drawSection(ctx: Ctx, frame: number, p: number, scene: Scene) {
  const color = subjectColor(scene.subject);
  const m = scene.subject ? SUBJECTS[scene.subject] : null;

  // vòng tròn trang trí xoay
  ctx.save();
  ctx.translate(W / 2, 330);
  ctx.rotate(frame * 0.004);
  ctx.strokeStyle = color + '55';
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 14]);
  ctx.beginPath();
  ctx.arc(0, 0, 235, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // vòng tròn glyph môn học lớn đập nhịp
  const ep = spring(clamp(p / 0.15));
  if (m) {
    ctx.save();
    ctx.globalAlpha = clamp(ep * 1.5);
    ctx.translate(W / 2, 150 + bob(frame, 0.07, 6));
    ctx.scale(0.4 + 0.6 * ep, 0.4 + 0.6 * ep);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = color + '26';
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = F.bold(56);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.glyph, 0, 4);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // tiêu đề (máy chữ)
  ctx.textAlign = 'center';
  ctx.font = F.bold(36);
  ctx.fillStyle = C.text;
  ctx.fillText(typewriter(scene.title ?? '', seg(p, 0.06, 0.42)), W / 2, 258);

  ctx.font = F.bold(20);
  ctx.fillStyle = color;
  ctx.globalAlpha = easeOutCubic(seg(p, 0.3, 0.5));
  ctx.fillText(scene.subtitle ?? '', W / 2, 296);
  ctx.globalAlpha = 1;

  // các dòng info trượt lên
  const lines = scene.lines ?? [];
  lines.forEach((ln, i) => {
    const a = easeOutCubic(seg(p, 0.42 + i * 0.09, 0.58 + i * 0.09));
    if (a <= 0) return;
    ctx.globalAlpha = a;
    const wrapped = wrapLines(ctx, ln, F.reg(18), 860);
    const y0 = 350 + i * 60 + (1 - a) * 24;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    rr(ctx, W / 2 - 440, y0 - 26, 880, wrapped.length * 26 + 20, 12);
    ctx.fill();
    ctx.fillStyle = C.text;
    ctx.textAlign = 'center';
    wrapped.forEach((wl, j) => ctx.fillText(wl, W / 2, y0 + j * 26));
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  });

  // badge số câu hỏi
  const sec = scene.section;
  if (sec) {
    const sp = spring(clamp((p - 0.55) / 0.2));
    if (sp > 0) {
      const txt = `${sec.questions.length} CÂU HỎI · ${sec.title.split(' - ')[0]}`;
      ctx.save();
      ctx.globalAlpha = clamp(sp * 1.5);
      ctx.translate(W / 2, 580);
      ctx.scale(0.8 + 0.2 * sp, 0.8 + 0.2 * sp);
      badge(ctx, -measureBadge(ctx, txt, 17) / 2, -16, txt, color + '33', color, 17, 16, 32);
      ctx.restore();
      ctx.globalAlpha = 1;
    }
  }
}

/* ================= QUESTION ================= */
function drawPassagePanel(
  ctx: Ctx,
  q: Question,
  frame: number,
  p: number,
  x: number,
  y: number,
  w: number,
  h: number,
  accent: string
) {
  ctx.fillStyle = 'rgba(10,14,31,0.72)';
  rr(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = accent + '66';
  ctx.lineWidth = 1.5;
  rr(ctx, x, y, w, h, 16);
  ctx.stroke();

  let cy = y + 30;
  if (q.passageTitle) {
    ctx.font = F.bold(15);
    ctx.fillStyle = accent;
    const tLines = wrapLines(ctx, q.passageTitle, F.bold(15), w - 32);
    tLines.forEach((l) => {
      ctx.fillText(l, x + 16, cy);
      cy += 20;
    });
    cy += 4;
  }

  const text = q.passage ?? '';
  let fontPx = 15;
  let lineH = 21;
  let lines = wrapLines(ctx, text, F.reg(fontPx), w - 32);
  // co font nếu quá dài
  while (lines.length * lineH > h - (cy - y) - (q.passageSource ? 40 : 16) && fontPx > 11) {
    fontPx -= 1;
    lineH -= 1;
    lines = wrapLines(ctx, text, F.reg(fontPx), w - 32);
  }
  const textH = lines.length * lineH;
  const panelTextH = h - (cy - y) - (q.passageSource ? 42 : 16);
  const maxScroll = Math.max(0, textH - panelTextH);
  const scroll = maxScroll * easeInOutCubic(seg(p, 0.18, 0.8));

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 8, cy - 15, w - 16, panelTextH + 8);
  ctx.clip();
  ctx.font = F.reg(fontPx);
  lines.forEach((ln, i) => {
    const appear = easeOutCubic(seg(p, 0.01 + i * 0.008, 0.06 + i * 0.008));
    if (appear <= 0) return;
    ctx.globalAlpha = appear;
    ctx.fillStyle = i % 2 === 0 ? C.text : '#DCE4FF';
    ctx.fillText(ln, x + 16, cy + i * lineH - scroll);
  });
  ctx.globalAlpha = 1;
  ctx.restore();

  if (q.passageSource) {
    ctx.font = F.italicSafe(12.5);
    ctx.fillStyle = C.textDim;
    const sLines = wrapLines(ctx, q.passageSource, F.italicSafe(12.5), w - 32);
    sLines.forEach((l, i) => ctx.fillText(l, x + 16, y + h - 26 + i * 15 - (sLines.length - 1) * 15));
  }
}

export function drawQuestion(ctx: Ctx, frame: number, p: number, scene: Scene) {
  const q = scene.question!;
  const accent = subjectColor(scene.subject);
  const hasPassage = !!q.passage;
  const isThink = (k: string) => k === 'short' || k === 'essay';

  // pha thời gian
  const stemP = seg(p, 0.03, 0.20);
  const optBase = 0.17;
  const optSt = q.kind === 'tf' ? 0.055 : 0.045;
  const answerAt = isThink(q.kind) ? 0.36 : 0.50;
  const solStart = answerAt + 0.05;
  const nSol = q.solution?.length ?? 0;
  const solStep = Math.min(0.04, (0.86 - solStart) / Math.max(1, nSol));
  const tipAt = 0.88;

  // thẻ chính (có rung nhẹ)
  const floatY = bob(frame, 0.045, 3);
  const cardX = 40;
  const cardY = 64 + floatY;
  const cardW = 1200;
  const cardH = 576;
  ctx.fillStyle = 'rgba(20,27,56,0.92)';
  rr(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.fill();
  ctx.strokeStyle = accent + '55';
  ctx.lineWidth = 2;
  rr(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.stroke();
  // dải màu trên cùng
  ctx.save();
  ctx.beginPath();
  rr(ctx, cardX, cardY, cardW, cardH, 22);
  ctx.clip();
  const tg = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  tg.addColorStop(0, accent + 'CC');
  tg.addColorStop(0.5, accent + '22');
  tg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(cardX, cardY, cardW, 6);
  ctx.restore();

  // panel ngữ liệu (trái) + cột nội dung (phải)
  const px = cardX + 16;
  const py = cardY + 18;
  const pw = hasPassage ? 420 : 0;
  const ph = cardH - 36;
  if (hasPassage) drawPassagePanel(ctx, q, frame, p, px, py, pw, ph, accent);

  const contentX = hasPassage ? px + pw + 24 : cardX + 28;
  const contentW = hasPassage ? cardX + cardW - 24 - contentX : cardW - 56;
  const contentY = py + 6;
  const availH = ph - 12;

  // ---- tính layout thích ứng ----
  const base = { stem: 23, stemLH: 31, opt: 18.5, optLH: 25, sol: 16.5, solLH: 23, tip: 15, tipLH: 21 };
  const measure = (f: typeof base) => {
    let hh = 34; // hàng badge
    hh += 10;
    hh += wrapLines(ctx, q.stem, F.bold(f.stem), contentW).length * f.stemLH;
    hh += 12;
    (q.options ?? []).forEach((o) => {
      hh += wrapLines(ctx, o, F.reg(f.opt), contentW - 52).length * f.optLH + 10;
    });
    if (q.options?.length) hh += 6;
    hh += 58; // banner đáp án
    hh += 10;
    (q.solution ?? []).forEach((s) => {
      hh += wrapLines(ctx, s, F.reg(f.sol), contentW - 30).length * f.solLH + 3;
    });
    hh += 12;
    hh += wrapLines(ctx, '★ ' + (q.tip ?? ''), F.reg(f.tip), contentW - 36).length * f.tipLH + 22;
    return hh;
  };
  let scale = clamp(availH / measure(base), 0.62, 1);
  const f = {
    stem: base.stem * scale,
    stemLH: base.stemLH * scale,
    opt: base.opt * scale,
    optLH: base.optLH * scale,
    sol: base.sol * scale,
    solLH: base.solLH * scale,
    tip: base.tip * scale,
    tipLH: base.tipLH * scale,
  };

  let cy = contentY;

  // ---- hàng badge ----
  const badges: [string, string, string][] = [
    [q.label, accent + '33', accent],
    ...(q.points ? ([[q.points, 'rgba(255,209,102,0.15)', C.gold]] as [string, string, string][]) : []),
    ...(q.level ? ([[LEVEL_LABEL[q.level], 'rgba(167,139,250,0.16)', C.purple]] as [string, string, string][]) : []),
    ...(q.topic ? ([[q.topic, 'rgba(255,255,255,0.08)', C.textDim]] as [string, string, string][]) : []),
    [KIND_LABEL[q.kind] ?? '', 'rgba(255,255,255,0.06)', C.textDim],
  ];
  let bx = contentX;
  const bp = spring(clamp(p / 0.08));
  ctx.save();
  ctx.globalAlpha = clamp(bp * 1.5);
  ctx.translate(0, (1 - bp) * -14);
  badges.forEach(([t, bg, fg]) => {
    if (!t) return;
    const wAdded = badge(ctx, bx, cy, t, bg, fg, 14, 11, 28);
    bx += wAdded + 10;
    if (bx > contentX + contentW - 60) {
      // sang hàng mới nếu tràn - đơn giản: dừng lại
    }
  });
  ctx.restore();
  ctx.globalAlpha = 1;
  cy += 48;

  // ---- câu hỏi (máy chữ) ----
  const stemText = typewriter(q.stem, stemP);
  ctx.font = F.bold(f.stem);
  ctx.fillStyle = C.text;
  const stemLines = wrapLines(ctx, q.stem, F.bold(f.stem), contentW);
  const stemShow = Math.ceil(stemLines.length * clamp(stemP * 1.15));
  let sy = cy;
  stemLines.slice(0, stemShow).forEach((ln, i) => {
    // hiệu ứng gạch nháy khi đang "gõ"
    const isTyping = stemP < 1 && i === stemShow - 1;
    let text = ln;
    if (isTyping) {
      const frac = clamp((stemP * stemLines.length - i) * 1.6);
      text = typewriter(ln, frac);
    }
    ctx.fillText(text, contentX, sy);
    sy += f.stemLH;
  });
  void stemText;
  cy = sy + 12;

  // ---- phương án ----
  const opts = q.options ?? [];
  const correctIdx = q.kind === 'mcq' ? q.answer.charCodeAt(0) - 65 : -1;
  const afterAnswer = p >= answerAt;
  opts.forEach((o, i) => {
    const aIn = easeOutCubic(seg(p, optBase + i * optSt, optBase + i * optSt + 0.09));
    if (aIn <= 0) return;
    const letter = q.kind === 'tf' ? ['a', 'b', 'c', 'd'][i] : ['A', 'B', 'C', 'D'][i];
    const oLines = wrapLines(ctx, o, F.reg(f.opt), contentW - 52);
    const rowH = oLines.length * f.optLH + 10;
    const dim = afterAnswer && q.kind === 'mcq' && i !== correctIdx ? 0.45 : 1;
    const good = afterAnswer && q.kind === 'mcq' && i === correctIdx;
    ctx.save();
    ctx.globalAlpha = aIn * dim;
    ctx.translate((1 - aIn) * -36, 0);
    ctx.fillStyle = good ? 'rgba(47,217,143,0.14)' : 'rgba(255,255,255,0.055)';
    rr(ctx, contentX, cy, contentW, rowH, 10);
    ctx.fill();
    if (good) {
      ctx.strokeStyle = C.green;
      ctx.lineWidth = 2;
      rr(ctx, contentX, cy, contentW, rowH, 10);
      ctx.stroke();
    }
    // chửng phương án
    const letterH = 26;
    badge(
      ctx,
      contentX + 10,
      cy + (rowH - letterH) / 2,
      letter,
      good ? C.green : 'rgba(255,255,255,0.13)',
      good ? '#06281B' : accent,
      15,
      10,
      letterH
    );
    ctx.font = F.reg(f.opt);
    ctx.fillStyle = good ? '#DFFBF0' : C.text;
    oLines.forEach((ln, j) => {
      ctx.fillText(ln, contentX + 52, cy + 12 + j * f.optLH + (rowH - oLines.length * f.optLH) / 2 - 4);
    });
    ctx.restore();
    ctx.globalAlpha = 1;
    cy += rowH + 10;
  });
  if (opts.length) cy += 4;

  // ---- vòng đếm ngược (giai đoạn suy nghĩ) ----
  const thinkP = seg(p, opts.length ? optBase + opts.length * optSt + 0.03 : 0.25, answerAt - 0.01);
  if (thinkP > 0 && thinkP < 1 && !isThink(q.kind)) {
    countdownRing(ctx, contentX + contentW - 44, cy - 20, 34, thinkP, accent);
  }

  // ---- đáp án ----
  if (p >= answerAt) {
    const ap = clamp((p - answerAt) / 0.07);
    const answerStr = q.answer;
    if (answerStr.length <= 46) {
      const bannerW = Math.min(
        contentW,
        measureBadge(ctx, 'ĐÁP ÁN: ' + answerStr, 21, 18) + 60
      );
      answerStamp(ctx, contentX, cy, bannerW, 54, ap, 'ĐÁP ÁN: ' + answerStr);
      // tia lấp lánh quanh banner sau khi lộ
      if (ap >= 1) {
        for (let i = 0; i < 14; i++) {
          const ang = rand(i * 3.3) * Math.PI * 2 + frame * 0.05;
          const rad = 46 + rand(i * 7.1) * 26 + Math.sin(frame * 0.2 + i) * 5;
          const sx = contentX + bannerW / 2 + Math.cos(ang) * (bannerW / 2 + 10);
          const sy2 = cy + 27 + Math.sin(ang) * rad;
          ctx.fillStyle = i % 2 ? C.gold : C.green;
          ctx.globalAlpha = 0.5 + 0.5 * Math.sin(frame * 0.3 + i);
          ctx.fillRect(sx, sy2, 4, 4);
        }
        ctx.globalAlpha = 1;
      }
      cy += 64;
    } else {
      // đáp án dài -> băng text
      ctx.globalAlpha = clamp(ap * 2);
      ctx.fillStyle = 'rgba(47,217,143,0.12)';
      rr(ctx, contentX, cy, contentW, 56, 12);
      ctx.fill();
      ctx.font = F.bold(15);
      ctx.fillStyle = C.green;
      ctx.fillText('ĐÁP ÁN', contentX + 14, cy + 21);
      ctx.font = F.reg(16);
      ctx.fillStyle = '#DFFBF0';
      const aLines = wrapLines(ctx, answerStr, F.reg(16), contentW - 110);
      aLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, contentX + 96, cy + 21 + i * 19));
      ctx.globalAlpha = 1;
      cy += 66;
    }
  }

  // ---- lời giải ----
  (q.solution ?? []).forEach((s, i) => {
    const aIn = easeOutCubic(seg(p, solStart + i * solStep, solStart + i * solStep + 0.05));
    if (aIn <= 0) return;
    const sLines = wrapLines(ctx, s, F.reg(f.sol), contentW - 30);
    const rowH = sLines.length * f.solLH + 3;
    ctx.save();
    ctx.globalAlpha = aIn;
    ctx.translate(0, (1 - aIn) * 16);
    // thanh màu bên trái
    ctx.fillStyle = s.startsWith('→') || s.startsWith('Đáp') || s.includes('Đáp số') ? C.gold : accent;
    rr(ctx, contentX, cy, 4, rowH - 4, 2);
    ctx.fill();
    ctx.font = F.reg(f.sol);
    ctx.fillStyle = s.startsWith('★') ? C.gold : '#D7DEFA';
    sLines.forEach((ln, j) => ctx.fillText(ln, contentX + 16, cy + f.sol * 0.95 + j * f.solLH));
    ctx.restore();
    ctx.globalAlpha = 1;
    cy += rowH;
  });

  // ---- mẹo nhớ ----
  if (q.tip && p >= tipAt) {
    const tp = spring(clamp((p - tipAt) / 0.1));
    const tipText = '★ MẸO NHỚ: ' + q.tip;
    const tLines = wrapLines(ctx, tipText, F.reg(f.tip), contentW - 36);
    const tipH = tLines.length * f.tipLH + 20;
    ctx.save();
    ctx.globalAlpha = clamp(tp * 1.5);
    ctx.translate(0, (1 - tp) * 24);
    ctx.fillStyle = 'rgba(255,209,102,0.12)';
    rr(ctx, contentX, cy, contentW, tipH, 12);
    ctx.fill();
    ctx.strokeStyle = C.gold + '99';
    ctx.lineWidth = 1.5;
    rr(ctx, contentX, cy, contentW, tipH, 12);
    ctx.stroke();
    ctx.font = F.reg(f.tip);
    ctx.fillStyle = C.gold;
    tLines.forEach((ln, i) => ctx.fillText(ln, contentX + 18, cy + 16 + i * f.tipLH));
    ctx.restore();
    ctx.globalAlpha = 1;
    cy += tipH;
  }

  // ---- tiến độ câu hỏi nhỏ trên header ----
  void frame;
}

/* ================= COMMIT ================= */
export function drawCommit(ctx: Ctx, frame: number, p: number, scene: Scene) {
  const cx = W / 2;
  ctx.textAlign = 'center';
  ctx.font = F.bold(46);
  ctx.fillStyle = C.gold;
  ctx.fillText(typewriter(scene.title ?? '', seg(p, 0.03, 0.3)), cx, 150 + bob(frame, 0.05, 4));
  ctx.textAlign = 'left';

  const lines = scene.lines ?? [];
  lines.forEach((ln, i) => {
    const a = spring(clamp((p - (0.22 + i * 0.1)) / 0.14));
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = clamp(a * 1.4);
    ctx.translate((1 - a) * -60, 0);
    const y = 220 + i * 62;
    ctx.fillStyle = 'rgba(47,217,143,0.10)';
    rr(ctx, 140, y - 30, 1000, 52, 14);
    ctx.fill();
    // dấu tick
    ctx.strokeStyle = C.green;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(166, y - 4);
    ctx.lineTo(178, y + 9);
    ctx.lineTo(202, y - 16);
    ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.font = F.reg(20);
    ctx.fillStyle = C.text;
    const wrapped = wrapLines(ctx, ln, F.reg(20), 900);
    wrapped.forEach((wl, j) => ctx.fillText(wl, 224, y + 4 + j * 24 - (wrapped.length - 1) * 12));
    ctx.restore();
    ctx.globalAlpha = 1;
  });

  confetti(ctx, frame, Math.floor(p * 0.4 * 30 * 4), 30, 100, -40, 1080, 120, [
    '#2FD98F',
    '#FFD166',
    '#4D96FF',
  ]);
}

/* ================= OUTRO ================= */
export function drawOutro(ctx: Ctx, frame: number, p: number, scene: Scene) {
  const cx = W / 2;
  const cy = 235 + bob(frame, 0.04, 5);

  // tia sáng + huy hiệu 10/10
  const bp = spring(clamp(p / 0.16));
  if (bp > 0) {
    rays(ctx, cx, cy, 86, frame, 'rgba(255,209,102,0.25)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.3 + 0.7 * bp, 0.3 + 0.7 * bp);
    const rg = ctx.createRadialGradient(-20, -24, 8, 0, 0, 78);
    rg.addColorStop(0, '#FFE9A8');
    rg.addColorStop(1, '#FFB84D');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFF6DF';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.font = F.bold(40);
    ctx.fillStyle = '#3A2603';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('10/10', 0, 3);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  ctx.textAlign = 'center';
  ctx.font = F.bold(52);
  ctx.fillStyle = C.text;
  ctx.fillText(typewriter(scene.title ?? '', seg(p, 0.12, 0.4)), cx, 400);
  ctx.font = F.bold(24);
  ctx.fillStyle = C.gold;
  ctx.globalAlpha = easeOutCubic(seg(p, 0.34, 0.5));
  ctx.fillText(scene.subtitle ?? '', cx, 444);
  ctx.globalAlpha = 1;

  const lines = scene.lines ?? [];
  lines.forEach((ln, i) => {
    const a = easeOutCubic(seg(p, 0.5 + i * 0.08, 0.62 + i * 0.08));
    ctx.globalAlpha = a;
    ctx.font = F.reg(16.5);
    ctx.fillStyle = C.textDim;
    ctx.fillText(ln, cx, 496 + i * 26 + (1 - a) * 12);
    ctx.globalAlpha = 1;
  });
  ctx.textAlign = 'left';

  confetti(ctx, frame, Math.floor(p * 30 * 3), 60, 0, -80, W, 240, [
    '#FFD166',
    '#2FD98F',
    '#FF6B8B',
    '#4D96FF',
    '#A78BFA',
  ]);
}

/* ================= GỐC ================= */
export function drawFrameScene(
  ctx: Ctx,
  frame: number,
  scene: Scene,
  localP: number,
  globalProgress: number
) {
  const accent = subjectColor(scene.subject);
  drawBackground(ctx, frame, accent);

  let leftLabel = '★ TỔNG HỢP 4 MÔN · 2026-2027';
  if (scene.subject) {
    const m = SUBJECTS[scene.subject];
    leftLabel = `${m.glyph} ${m.name.toUpperCase()}`;
  }
  if (scene.kind === 'commit') leftLabel = '◆ CAM KẾT 10 ĐIỂM';
  if (scene.kind === 'outro') leftLabel = '★ KẾT THÚC';

  drawHeader(ctx, frame, globalProgress, accent, leftLabel);

  switch (scene.kind) {
    case 'intro':
      drawIntro(ctx, frame, localP, scene);
      break;
    case 'section':
      drawSection(ctx, frame, localP, scene);
      break;
    case 'question':
      drawQuestion(ctx, frame, localP, scene);
      break;
    case 'commit':
      drawCommit(ctx, frame, localP, scene);
      break;
    case 'outro':
      drawOutro(ctx, frame, localP, scene);
      break;
  }

  // footer
  let footer = 'Video ôn thi cuối HKI 2026-2027 · vietjack.com · loigiaihay.com';
  if (scene.kind === 'question' && scene.qIndex) {
    const m = scene.subject ? SUBJECTS[scene.subject].short : '';
    footer = `Câu ${scene.qIndex}/${scene.qTotal} · ${m} · ${scene.question?.topic ?? ''}`;
  }
  drawFooter(ctx, frame, footer);
  drawEqualizer(ctx, frame, accent);
}
