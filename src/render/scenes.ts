/** Vẽ từng cảnh (scene) của video. Mỗi frame luôn có chuyển động. */
import { createCanvas } from '@napi-rs/canvas';
import { WIDTH as W, HEIGHT as H, SubjectId } from '../config';
import type { Question, Scene } from '../types';
import {
  PALETTE, SUBJECT_STYLE, LEVEL_COLOR, font, fillRoundRect, strokeRoundRect,
  revealText, wrapText, chip,
} from './theme';
import {
  drawBackground, drawParticles, drawFloatingShapes, drawSubjectIcon,
  drawCountdown, drawConfetti, burstConfetti, drawHeader, drawFooterProgress,
  drawWipe, Particle, Confetti,
} from './effects';

export interface RenderCtx {
  ctx: CanvasRenderingContext2D;
  particles: Particle[];
  /** thời gian toàn video (giây) */
  gt: number;
  /** tiến độ tổng 0..1 */
  overall: number;
}

const easeOutBack = (x: number): number => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const easeOutCubic = (x: number): number => 1 - Math.pow(1 - x, 3);
const clamp01 = (x: number): number => Math.max(0, Math.min(1, x));

/** Phân bố reveal cho từng dòng theo tổng cửa sổ. */
function lineReveal(text: string, start: number, end: number, u: number, charRate = 42): string {
  const p = clamp01((u - start) / Math.max(0.001, end - start));
  const chars = text.length;
  const timeNeeded = chars / charRate; // giây (đơn vị u đã quy về duration? -> dùng tỉ lệ ký tự)
  // dùng tỉ lệ: reveal tuyến tính theo thời gian trong cửa sổ
  return revealText(text, p);
}

/* ============================ INTRO ============================ */

function renderIntro(rc: RenderCtx, lt: number, dur: number): void {
  const { ctx, particles, gt } = rc;
  drawBackground(ctx, gt, '#ffd166');
  drawParticles(ctx, particles, gt);
  drawFloatingShapes(ctx, gt, '#ffd166');

  const u = lt / dur;

  // Logo 4 icon tròn quay
  const icons: SubjectId[] = ['van', 'toan', 'vly', 'anh'];
  const cx = W / 2, cy = 210;
  icons.forEach((s, i) => {
    const a = gt * 0.5 + (i * Math.PI) / 2;
    const rx = 330 + Math.sin(gt * 0.8 + i) * 12;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * 58;
    const st = SUBJECT_STYLE[s];
    ctx.save();
    ctx.globalAlpha = 0.95;
    fillRoundRect(ctx, x - 46, y - 46, 92, 92, 24, st.accent + '26');
    strokeRoundRect(ctx, x - 46, y - 46, 92, 92, 24, st.accent, 3);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    drawSubjectIcon(ctx, s, x, y, gt, 26);
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  });

  // Tiêu đề chính pop-in theo chữ
  const title = 'ÔN THI CUỐI KỲ I - LỚP 10';
  const sub = 'Năm học 2026 - 2027';
  ctx.textAlign = 'center';
  const popP = clamp01((lt - 0.6) / 1.6);
  ctx.font = 'bold 76px "DejaVu Sans"';
  let totalW = 0;
  const widths: number[] = [];
  for (const ch of title) { const w = ctx.measureText(ch).width; widths.push(w); totalW += w; }
  let x0 = W / 2 - totalW / 2;
  title.split('').forEach((ch, i) => {
    const cp = clamp01(popP * title.length * 1.3 - i);
    const sc = easeOutBack(cp);
    ctx.save();
    ctx.globalAlpha = cp;
    ctx.translate(x0 + widths[i] / 2, 385);
    ctx.scale(sc, sc);
    const g = ctx.createLinearGradient(0, -40, 0, 40);
    g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#ffd166');
    ctx.fillStyle = g;
    ctx.fillText(ch, 0, 26);
    ctx.restore();
    x0 += widths[i];
  });

  ctx.font = 'bold 34px "DejaVu Sans"';
  ctx.fillStyle = '#8ecae6';
  const sp = clamp01((lt - 2.0) / 1.2);
  ctx.globalAlpha = sp;
  ctx.fillText(sub, W / 2, 448 + (1 - easeOutCubic(sp)) * 24);
  ctx.globalAlpha = 1;

  // Dải băng động
  const ribbonY = 500;
  const slide = easeOutCubic(clamp01((lt - 2.8) / 1.0));
  const rw = 900 * slide;
  fillRoundRect(ctx, W / 2 - rw / 2, ribbonY, rw, 64, 32, 'rgba(255,77,109,0.92)');
  if (slide > 0.98) {
    ctx.font = 'bold 26px "DejaVu Sans"';
    ctx.fillStyle = '#fff';
    ctx.fillText('★ 4 MÔN · TẤT CẢ CÂU HỎI · MỌI GIÂY ĐỀU CÓ HOẠT HÌNH', W / 2, ribbonY + 41);
  }

  // Thanh tiến độ "preview"
  ctx.font = 'bold 22px "DejaVu Sans"';
  ctx.fillStyle = PALETTE.textDim;
  const hintP = clamp01((lt - 4) / 1);
  ctx.globalAlpha = hintP;
  const secs = Math.round(dur);
  ctx.fillText('Video dài hơn 90 phút  ·  Nhạc nền thư giãn  ·  Lời giải chi tiết từng câu', W / 2, 620);
  ctx.globalAlpha = 1;

  // đồng hồ đếm ngược nhỏ tới nội dung
  if (u > 0.75) {
    const remain = Math.max(1, Math.ceil((1 - u) * (dur - 4)));
    ctx.font = 'bold 20px "DejaVu Sans"';
    ctx.fillStyle = PALETTE.accent;
    ctx.fillText(`Bắt đầu sau ${remain}...`, W / 2, 664);
  }
  ctx.textAlign = 'left';
}

/* ============================ SECTION INTRO ============================ */

function renderSection(rc: RenderCtx, s: Extract<Scene, { kind: 'section' }>, lt: number): void {
  const { ctx, particles, gt } = rc;
  const st = SUBJECT_STYLE[s.data.subject];
  drawBackground(ctx, gt, st.accent);
  drawParticles(ctx, particles, gt);
  drawFloatingShapes(ctx, gt, st.accent);

  // icon lớn giữa trái
  const iconP = easeOutBack(clamp01(lt / 0.9));
  ctx.save();
  ctx.translate(230, 330);
  ctx.scale(iconP, iconP);
  ctx.globalAlpha = iconP;
  drawSubjectIcon(ctx, s.data.subject, 0, 0, gt, 90);
  ctx.restore();
  ctx.globalAlpha = 1;

  // tiêu đề trượt vào
  const tp = easeOutCubic(clamp01((lt - 0.3) / 0.9));
  ctx.font = 'bold 64px "DejaVu Sans"';
  ctx.fillStyle = st.accent;
  ctx.fillText(s.data.title, 400 + (1 - tp) * 120, 240);
  ctx.globalAlpha = tp;
  ctx.font = 'bold 28px "DejaVu Sans"';
  ctx.fillStyle = PALETTE.text;
  ctx.fillText(s.data.subtitle, 402, 290);

  // các dòng ma trận slide-in lần lượt
  s.data.bullets.forEach((b, i) => {
    const bp = easeOutCubic(clamp01((lt - (1.2 + i * 0.45)) / 0.7));
    if (bp <= 0) return;
    const y = 340 + i * 62;
    ctx.globalAlpha = bp;
    fillRoundRect(ctx, 400 + (1 - bp) * 60, y - 34, 820, 50, 14, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = st.accent2;
    ctx.beginPath(); ctx.arc(430 + (1 - bp) * 60, y - 9, 6, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 23px "DejaVu Sans"';
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(b, 452 + (1 - bp) * 60, y - 1);
    ctx.globalAlpha = 1;
  });

  // số liệu lớn nhảy số
  const np = clamp01((lt - 1.5) / 1.2);
  ctx.font = 'bold 120px "DejaVu Sans"';
  ctx.fillStyle = st.accent + '33';
  ctx.textAlign = 'right';
  ctx.fillText(s.data.subtitle.includes('điểm') ? '10' : '★', 1215, 200 + Math.sin(gt * 2) * 8);
  ctx.textAlign = 'left';

  drawWipe(ctx, 1 - clamp01(lt / 0.45), st.accent);
}

/* ============================ QUESTION ============================ */

let _measureCtx: CanvasRenderingContext2D | null = null;
function getMeasure(): CanvasRenderingContext2D {
  if (!_measureCtx) {
    // dùng một canvas nhỏ để đo (không vẽ ra màn hình)
    _measureCtx = createCanvas(10, 10).getContext('2d');
  }
  return _measureCtx!;
}

function renderQuestion(rc: RenderCtx, s: Extract<Scene, { kind: 'question' }>, lt: number): void {
  const { ctx, particles, gt } = rc;
  const q = s.q;
  const st = SUBJECT_STYLE[q.subject];
  const dur = s.duration;
  const u = lt / dur;
  const sceneKey = (s as any).q.id as string; // mỗi câu 1 khóa riêng

  drawBackground(ctx, gt, st.accent);
  drawParticles(ctx, particles, gt);

  // header
  drawHeader(ctx, q.subject, q.topic, `Câu ${s.index}/${s.total}`, gt);

  // tiến độ câu hỏi
  drawFooterProgress(ctx, rc.overall, u);

  // card trượt vào/ra
  const inP = easeOutBack(clamp01(lt / 0.5));
  const outP = clamp01((lt - (dur - 0.35)) / 0.35);
  const slideY = (1 - inP) * 60 + outP * -40;
  const float = Math.sin(gt * 1.4) * 3;
  const cardX = 32, cardY = 96 + slideY + float, cardW = W - 64, cardH = 548;
  const cardAlpha = clamp01(lt / 0.3) * (1 - outP);

  ctx.save();
  ctx.globalAlpha = cardAlpha;
  fillRoundRect(ctx, cardX + 6, cardY + 8, cardW, cardH, 26, 'rgba(0,0,0,0.45)');
  fillRoundRect(ctx, cardX, cardY, cardW, cardH, 26, PALETTE.card);
  strokeRoundRect(ctx, cardX, cardY, cardW, cardH, 26, st.accent + '88', 3);

  // stripe màu môn bên trái
  fillRoundRect(ctx, cardX, cardY + 24, 8, cardH - 48, 4, st.accent);

  const innerX = cardX + 34;
  const innerW = cardW - 68;

  // chips: level + points
  let chipX = innerX;
  const lvColor = LEVEL_COLOR[q.level] ?? '#ffd166';
  ctx.font = font(19, true);
  const lvW = ctx.measureText(q.level).width + 30;
  fillRoundRect(ctx, chipX, cardY + 22, lvW, 34, 17, lvColor + '33');
  strokeRoundRect(ctx, chipX, cardY + 22, lvW, 34, 17, lvColor, 2);
  ctx.fillStyle = lvColor;
  ctx.fillText(q.level, chipX + 15, cardY + 45);
  chipX += lvW + 12;
  if (q.points) {
    ctx.font = font(19, true);
    const pW = ctx.measureText('★ ' + q.points).width + 30;
    const pop = easeOutBack(clamp01((u - 0.9) / 0.1));
    if (pop > 0) {
      ctx.save();
      ctx.translate(chipX + pW / 2, cardY + 39);
      ctx.scale(pop, pop);
      fillRoundRect(ctx, -pW / 2, -17, pW, 34, 17, '#2dd4a733');
      strokeRoundRect(ctx, -pW / 2, -17, pW, 34, 17, '#2dd4a7', 2);
      ctx.fillStyle = '#2dd4a7';
      ctx.textAlign = 'center';
      ctx.fillText('★ ' + q.points, 0, 7);
      ctx.textAlign = 'left';
      ctx.restore();
    }
  }

  /* ---- tên phần thi (trái tim của câu hỏi) — fade khi lộ đáp án ---- */
  if (q.part) {
    const partAlpha = cardAlpha * (1 - clamp01((u - 0.55) / 0.06));
    if (partAlpha > 0.02) {
      ctx.globalAlpha = partAlpha;
      ctx.font = font(17, true);
      const maxW = innerW - lvW - 40;
      let ptext = '▸ ' + q.part;
      while (ctx.measureText(ptext).width > maxW && ptext.length > 6) ptext = ptext.slice(0, -2);
      if (ptext !== '▸ ' + q.part) ptext = ptext.slice(0, -1) + '…';
      ctx.fillStyle = PALETTE.textDim;
      ctx.textAlign = 'right';
      ctx.fillText(ptext, innerX + innerW, cardY + 45);
      ctx.textAlign = 'left';
      ctx.globalAlpha = cardAlpha;
    }
  }

  /* ---- đề bài (typewriter theo dòng) ---- */
  const mctx = getMeasure();
  const promptFont = 25;
  mctx.font = font(promptFont, true); // vẽ bằng font đậm → phải đo bằng font đậm
  const promptLines: string[] = [];
  for (const raw of q.prompt) {
    if (raw === '') { promptLines.push(''); continue; }
    promptLines.push(...wrapText(mctx, raw, innerW - 10));
  }
  const maxPrompt = q.kind === 'mcq' || q.kind === 'tf' ? 5 : 9;
  const shownPrompt = promptLines.slice(0, maxPrompt);

  // cửa sổ reveal đề bài: 0.06 -> 0.36
  const pStart = 0.05, pEnd = 0.36;
  const pU = clamp01((u - pStart) / (pEnd - pStart));
  const charsTotal = shownPrompt.reduce((a, l) => a + l.length + 1, 0);
  let charBudget = pU * charsTotal;

  ctx.font = font(promptFont, true);
  let ty = cardY + 96;
  const lineH = 36;
  for (const line of shownPrompt) {
    const take = Math.min(line.length, Math.max(0, Math.floor(charBudget)));
    const vis = line.slice(0, take);
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(vis, innerX, ty);
    // con trỏ nhấp nháy cuối dòng đang gõ
    if (take > 0 && take < line.length && Math.floor(gt * 3) % 2 === 0) {
      const wsub = ctx.measureText(vis).width;
      ctx.fillStyle = st.accent;
      ctx.fillRect(innerX + wsub + 3, ty - 22, 12, 26);
    }
    ty += lineH;
    charBudget -= line.length + 1;
    if (charBudget <= 0 && line === shownPrompt[shownPrompt.length - 1]) break;
  }

  const hasChoices = !!q.choices?.length;
  const promptBottom = ty + 8;

  /* ---- đáp án A/B/C/D ---- */
  let answerRevealed = false;
  const revealU = 0.60;
  if (hasChoices) {
    const cStart = 0.37, cEnd = 0.47;
    const boxW = (innerW - 24) / 2;
    const boxH = 64;
    const cols = q.choices!.length > 2 ? 2 : 1;
    q.choices!.forEach((ch, i) => {
      const cp = easeOutCubic(clamp01((u - (cStart + i * 0.025)) / (cEnd - cStart)));
      if (cp <= 0) return;
      const col = i % cols, row = Math.floor(i / cols);
      const bx = innerX + col * (boxW + 24) + (1 - cp) * (col === 0 ? -50 : 50);
      const by = promptBottom + 14 + row * (boxH + 16);
      const letter = 'ABCD'[i];
      const isCorrect = typeof q.answer === 'number' && q.answer === i;

      let bg = 'rgba(255,255,255,0.07)';
      let border = 'rgba(255,255,255,0.18)';
      let fg: string = PALETTE.text;
      if (u >= revealU) {
        if (isCorrect) {
          const pulse = 0.5 + 0.5 * Math.sin(gt * 6);
          bg = `rgba(45,212,167,${0.18 + pulse * 0.12})`;
          border = '#2dd4a7';
          fg = '#c8fff1';
        } else {
          bg = 'rgba(255,255,255,0.05)';
          border = 'rgba(255,255,255,0.12)';
          fg = 'rgba(241,250,238,0.55)';
        }
      }
      ctx.globalAlpha = cp;
      fillRoundRect(ctx, bx, by, boxW, boxH, 16, bg);
      strokeRoundRect(ctx, bx, by, boxW, boxH, 16, border, 2.5);
      // hộp chữ cái
      fillRoundRect(ctx, bx + 12, by + 13, 38, 38, 12, u >= revealU && isCorrect ? '#2dd4a7' : st.accent + 'cc');
      ctx.font = 'bold 22px "DejaVu Sans"';
      ctx.fillStyle = u >= revealU && isCorrect ? '#04301f' : '#14213d';
      ctx.textAlign = 'center';
      ctx.fillText(letter, bx + 31, by + 40);
      ctx.textAlign = 'left';
      ctx.font = font(21, true);
      ctx.fillStyle = fg;
      // text choices có thể dài -> wrap 1 dòng
      let ctext = ch;
      while (ctx.measureText(ctext).width > boxW - 70 && ctext.length > 5) ctext = ctext.slice(0, -2);
      if (ctext !== ch) ctext = ctext.slice(0, -1) + '…';
      ctx.fillText(ctext, bx + 62, by + 40);
      // dấu tick / cross
      if (u >= revealU) {
        ctx.font = 'bold 26px "DejaVu Sans"';
        ctx.textAlign = 'right';
        if (isCorrect) {
          const tp = clamp01((u - revealU) / 0.08);
          ctx.globalAlpha = cp * tp;
          ctx.fillStyle = '#2dd4a7';
          ctx.fillText('✔', bx + boxW - 14, by + 42);
          // hiệu ứng pop khung
          ctx.globalAlpha = cp * (1 - tp) * 0.9;
          strokeRoundRect(ctx, bx - 4, by - 4, boxW + 8, boxH + 8, 18, '#2dd4a7', 3);
        }
        ctx.textAlign = 'left';
      }
      ctx.globalAlpha = 1;
    });
    answerRevealed = u >= revealU;
  }

  ctx.globalAlpha = cardAlpha; // khôi phục alpha card sau các đoạn tự đặt alpha

  /* ---- vòng đếm ngược ---- */
  const cdStart = 0.46, cdEnd = 0.60;
  if (u > cdStart - 0.02 && u < cdEnd + 0.02 && lt > 1) {
    const p = clamp01((u - cdStart) / (cdEnd - cdStart));
    // với có lựa chọn: đặt giữa vùng dưới choices (sẽ là panel lời giải sau đó)
    // không có lựa chọn: bên phải, dưới phần đề bài
    const cols = hasChoices ? (q.choices!.length > 2 ? 2 : 1) : 1;
    const rows = hasChoices ? Math.ceil(q.choices!.length / cols) : 0;
    const cx = hasChoices ? W / 2 : W - 200;
    const cy = hasChoices
      ? promptBottom + 14 + rows * 80 + 92
      : promptBottom + 130;
    if (p < 1 || u < cdEnd) drawCountdown(ctx, cx, cy, 62, Math.min(1, p), gt);
  }

  /* ---- panel lời giải ---- */
  const solStart = 0.64;
  const solEnd = 0.96;
  if (u >= solStart) {
    ctx.globalAlpha = cardAlpha;
    const solLines = q.solution;
    // khu vực: nếu có choices -> nửa dưới card; không -> dưới prompt
    const panelY = hasChoices
      ? promptBottom + 14 + Math.ceil(q.choices!.length / 2) * 80 + 6
      : promptBottom + 16;
    const panelH = cardY + cardH - 26 - panelY;
    const panelX = innerX;
    const panelW = hasChoices ? innerW : innerW;

    if (panelH > 60) {
      const ap = easeOutCubic(clamp01((u - solStart) / 0.05));
      ctx.globalAlpha = ap;
      fillRoundRect(ctx, panelX, panelY, panelW, panelH, 16, 'rgba(45,212,167,0.08)');
      strokeRoundRect(ctx, panelX, panelY, panelW, panelH, 16, '#2dd4a755', 2);
      ctx.font = font(20, true);
      ctx.fillStyle = '#2dd4a7';
      ctx.fillText('▸ LỜI GIẢI', panelX + 18, panelY + 30);
      ctx.globalAlpha = 1;

      // reveal lần lượt các dòng lời giải
      const avail = panelH - 46;
      const solFont = 20;
      const solLineH = Math.min(30, avail / Math.max(1, solLines.length));
      mctx.font = font(solFont);
      let sy = panelY + 58;
      const window = (solEnd - solStart) / Math.max(1, solLines.length);
      solLines.forEach((raw, i) => {
        const ls = solStart + 0.03 + i * window;
        const lp = clamp01((u - ls) / (window * 0.85));
        if (lp <= 0) return;
        const wrapped = wrapText(mctx, raw, panelW - 60).slice(0, 2);
        wrapped.forEach((wl, j) => {
          const vis = revealText(wl, lp);
          ctx.globalAlpha = lp;
          if (j === 0) {
            ctx.fillStyle = i === solLines.length - 1 && q.kind === 'mcq' ? '#ffd166' : '#2dd4a7';
            ctx.fillText(i === solLines.length - 1 && q.kind !== 'mcq' ? '▸' : (j === 0 ? '▸' : ' '), panelX + 16, sy);
          }
          ctx.fillStyle = i === solLines.length - 1 && q.kind === 'mcq' ? '#ffd166' : PALETTE.text;
          ctx.font = font(solFont, i === solLines.length - 1 && q.kind === 'mcq');
          ctx.fillText(vis, panelX + 38, sy);
          ctx.font = font(solFont);
          sy += solLineH;
          ctx.globalAlpha = cardAlpha;
        });
        sy += 2;
      });
    }
  }

  /* ---- chip đáp án lớn ---- */
  if (answerRevealed || (u >= revealU && !hasChoices)) {
    const ap = easeOutBack(clamp01((u - revealU) / 0.1));
    if (ap > 0) {
      ctx.globalAlpha = cardAlpha;
      const label = typeof q.answer === 'number' ? `ĐÁP ÁN: ${'ABCD'[q.answer]}` : `ĐÁP ÁN: ${q.answer}`;
      ctx.save();
      ctx.font = 'bold 30px "DejaVu Sans"';
      const tw = ctx.measureText(label).width;
      const bw = tw + 56;
      const bx = W - 48 - bw, by = cardY + 18;
      ctx.translate(bx + bw / 2, by + 26);
      ctx.scale(ap, ap);
      fillRoundRect(ctx, -bw / 2, -26, bw, 52, 26, '#2dd4a7');
      ctx.fillStyle = '#04301f';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, 11);
      ctx.restore();
      ctx.textAlign = 'left';
    }
  }

  ctx.restore(); // end card alpha

  /* ---- confetti khi vừa lộ đáp án ---- */
  if (u >= revealU && u < revealU + 0.5 && (rc as any)._burstScene !== sceneKey) {
    (rc as any)._burstScene = sceneKey;
    (rc as any)._burst = burstConfetti(W / 2, cardY + 160, 46, [st.accent, '#2dd4a7', '#ffd166', '#ffffff'], 11);
    (rc as any)._burstT = gt;
  }
  const burst = (rc as any)._burst as Confetti[] | undefined;
  if (burst && gt - ((rc as any)._burstT as number) < 2.4) {
    drawConfetti(ctx, burst, 1 / 24);
  } else if (burst) {
    (rc as any)._burst = null;
  }

  drawWipe(ctx, 1 - clamp01(lt / 0.4), st.accent);
}

/* ============================ TIP ============================ */

function renderTip(rc: RenderCtx, s: Extract<Scene, { kind: 'tip' }>, lt: number): void {
  const { ctx, particles, gt } = rc;
  drawBackground(ctx, gt, '#2dd4a7');
  drawParticles(ctx, particles, gt);

  const pop = easeOutBack(clamp01(lt / 0.7));
  ctx.save();
  ctx.translate(W / 2, 190);
  ctx.scale(pop, pop);
  ctx.font = 'bold 96px "DejaVu Sans"';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.fillText('★', 0, 34);
  ctx.restore();
  ctx.textAlign = 'left';

  const tp = easeOutCubic(clamp01((lt - 0.4) / 0.8));
  ctx.font = 'bold 52px "DejaVu Sans"';
  ctx.fillStyle = '#2dd4a7';
  ctx.textAlign = 'center';
  ctx.fillText(s.title, W / 2, 320 + (1 - tp) * 30);
  ctx.textAlign = 'left';

  s.lines.forEach((l, i) => {
    const lp = easeOutCubic(clamp01((lt - (1.0 + i * 0.5)) / 0.7));
    if (lp <= 0) return;
    ctx.globalAlpha = lp;
    ctx.font = 'bold 30px "DejaVu Sans"';
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = 'center';
    ctx.fillText(l, W / 2 + (1 - lp) * 40, 400 + i * 58);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  });

  drawWipe(ctx, 1 - clamp01(lt / 0.4), '#2dd4a7');
}

/* ============================ SCOREBOARD ============================ */

function renderScoreboard(rc: RenderCtx, s: Extract<Scene, { kind: 'scoreboard' }>, lt: number): void {
  const { ctx, particles, gt } = rc;
  const st = SUBJECT_STYLE[s.subject];
  drawBackground(ctx, gt, st.accent);
  drawParticles(ctx, particles, gt);

  ctx.font = 'bold 46px "DejaVu Sans"';
  ctx.fillStyle = st.accent;
  ctx.textAlign = 'center';
  ctx.fillText(`BẢNG ĐIỂM ${st.short} - KẾT QUẢ HỌC TẬP`, W / 2, 140 + Math.sin(gt * 2) * 4);
  ctx.textAlign = 'left';

  s.rows.forEach((r, i) => {
    const rp = easeOutCubic(clamp01((lt - (0.6 + i * 0.4)) / 0.6));
    if (rp <= 0) return;
    const y = 210 + i * 74;
    ctx.globalAlpha = rp;
    fillRoundRect(ctx, 160 + (1 - rp) * -80, y, W - 320, 60, 18, 'rgba(0,0,0,0.42)');
    strokeRoundRect(ctx, 160 + (1 - rp) * -80, y, W - 320, 60, 18, st.accent + '55', 2);
    ctx.font = 'bold 26px "DejaVu Sans"';
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(r, 200 + (1 - rp) * -80, y + 38);
    // sao điểm nhấp nháy
    ctx.font = '30px "DejaVu Sans"';
    ctx.fillStyle = '#ffd166';
    const stars = '★★★★★';
    ctx.fillText(stars, W - 360, y + 40 + Math.sin(gt * 4 + i) * 3);
    ctx.globalAlpha = 1;
  });

  ctx.textAlign = 'center';
  ctx.font = 'bold 30px "DejaVu Sans"';
  ctx.fillStyle = '#2dd4a7';
  const gp = clamp01((lt - 0.6 - s.rows.length * 0.4) / 0.8);
  ctx.globalAlpha = gp;
  ctx.fillText('MỤC TIÊU: 10/10 ĐIỂM TUYỆT ĐỐI ★', W / 2, 210 + s.rows.length * 74 + 60);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';

  drawWipe(ctx, 1 - clamp01(lt / 0.4), st.accent);
}

/* ============================ TRANSITION ============================ */

function renderTransition(rc: RenderCtx, s: Extract<Scene, { kind: 'transition' }>, lt: number): void {
  const { ctx, particles, gt } = rc;
  const a = SUBJECT_STYLE[s.from], b = SUBJECT_STYLE[s.to];
  drawBackground(ctx, gt, b.accent);
  drawParticles(ctx, particles, gt);

  const u = lt / s.duration;
  const p = u < 0.5 ? u * 2 : (1 - u) * 2;

  // hai icon môn bay ngang qua
  const xa = -100 + (W + 200) * clamp01(u * 1.4);
  const xb = W + 100 - (W + 200) * clamp01(u * 1.4);
  ctx.textAlign = 'left';
  ctx.globalAlpha = clamp01(p * 1.5);
  drawSubjectIcon(ctx, s.from, xa, H / 2 + Math.sin(gt * 6) * 26, gt, 64);
  drawSubjectIcon(ctx, s.to, xb, H / 2 - Math.sin(gt * 6) * 26, gt, 64);

  ctx.font = 'bold 44px "DejaVu Sans"';
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = 'center';
  ctx.fillText(`${a.short}  →  ${b.short}`, W / 2, H / 2 + 130);
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  drawWipe(ctx, 1 - clamp01(lt / 0.5), b.accent);
}

/* ============================ OUTRO ============================ */

function renderOutro(rc: RenderCtx, lt: number, dur: number): void {
  const { ctx, particles, gt } = rc;
  drawBackground(ctx, gt, '#ffd166');
  drawParticles(ctx, particles, gt);
  drawFloatingShapes(ctx, gt, '#ffd166');

  // confetti rơi liên tục
  if (Math.floor(gt * 8) % 3 === 0 && !(rc as any)._oc) {
    (rc as any)._oc = burstConfetti(Math.random() * W, -20, 8, ['#ffd166', '#2dd4a7', '#ff4d6d', '#a78bfa', '#22d3ee'], Math.floor(gt * 1000) % 9999);
  }
  const oc = (rc as any)._oc as Confetti[] | undefined;
  if (oc) {
    drawConfetti(ctx, oc, 1 / 24);
    (rc as any)._oc = oc.filter((c) => c.life < 3);
  }

  const pop = easeOutBack(clamp01((lt - 0.4) / 1.2));
  ctx.save();
  ctx.translate(W / 2, 260);
  ctx.scale(pop, pop);
  ctx.textAlign = 'center';
  ctx.font = 'bold 84px "DejaVu Sans"';
  const g = ctx.createLinearGradient(0, -60, 0, 60);
  g.addColorStop(0, '#fff'); g.addColorStop(1, '#ffd166');
  ctx.fillStyle = g;
  ctx.fillText('CHÚC CÁC EM ĐẠT 10/10!', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left';

  const subP = easeOutCubic(clamp01((lt - 1.6) / 1));
  ctx.globalAlpha = subP;
  ctx.textAlign = 'center';
  ctx.font = 'bold 32px "DejaVu Sans"';
  ctx.fillStyle = '#8ecae6';
  ctx.fillText('Ôn đúng ma trận · Lời giải chi tiết · Tự tin bước vào phòng thi', W / 2, 340 + (1 - subP) * 20);

  const subjects: SubjectId[] = ['van', 'toan', 'vly', 'anh'];
  subjects.forEach((s, i) => {
    const sp = easeOutCubic(clamp01((lt - (2.4 + i * 0.4)) / 0.7));
    if (sp <= 0) return;
    const st = SUBJECT_STYLE[s];
    const x = 170 + i * 250;
    ctx.globalAlpha = sp;
    fillRoundRect(ctx, x - 90, 400 + (1 - sp) * 40, 180, 96, 22, 'rgba(0,0,0,0.5)');
    strokeRoundRect(ctx, x - 90, 400 + (1 - sp) * 40, 180, 96, 22, st.accent, 3);
    drawSubjectIcon(ctx, s, x, 446 + (1 - sp) * 40, gt + i, 26);
    ctx.font = 'bold 20px "DejaVu Sans"';
    ctx.fillStyle = st.accent;
    ctx.textAlign = 'center';
    ctx.fillText(st.short, x, 530);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  });

  ctx.textAlign = 'center';
  ctx.font = 'bold 26px "DejaVu Sans"';
  ctx.fillStyle = PALETTE.textDim;
  const likeP = clamp01((lt - 4.5) / 1);
  ctx.globalAlpha = likeP;
  ctx.fillText('LIKE & ĐĂNG KÝ để không bỏ lỡ các video ôn thi tiếp theo!', W / 2, 630);
  ctx.globalAlpha = 1;

  if (lt > dur - 4) {
    ctx.font = 'bold 30px "DejaVu Sans"';
    ctx.fillStyle = '#2dd4a7';
    ctx.fillText('HẾT VIDEO — CHÚC CÁC EM THI TỐT LÒNG!', W / 2, 676);
  }
  ctx.textAlign = 'left';
}

/* ============================ DISPATCH ============================ */

export function renderScene(rc: RenderCtx, scene: Scene, lt: number): void {
  switch (scene.kind) {
    case 'intro': renderIntro(rc, lt, scene.duration); break;
    case 'section': renderSection(rc, scene, lt); break;
    case 'question': renderQuestion(rc, scene, lt); break;
    case 'tip': renderTip(rc, scene, lt); break;
    case 'scoreboard': renderScoreboard(rc, scene, lt); break;
    case 'transition': renderTransition(rc, scene, lt); break;
    case 'outro': renderOutro(rc, lt, scene.duration); break;
  }
}
