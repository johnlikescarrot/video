/**
 * SCENE RENDERER — vẽ một khung hình 1920×1080 cho một cảnh tại thời điểm t (giây).
 * Mọi cảnh đều chuyển động liên tục (nền, hạt, tiến trình, đánh chữ, thẻ bật, vòng đếm,
 * pháo giấy, gạch chân, highlight chạy…) để "mỗi giây đều có hoạt hình".
 */
import {createCanvas} from '@napi-rs/canvas';
import {COLORS, EASE, FPS, FONT, H, RADIUS, SAFE, THEME, TYPE, W, clamp, ease, lerp, prog, type SubjectId} from '../design/tokens.js';
import {drawBackdrop, drawCheck, drawConfetti, drawCross, drawRing, drawStarfield, drawSubjectIcon, fillRound, roundRect, strokeRound} from '../design/widgets.js';
import {drawTextBlock, layoutText, truncateBlock, visibleLength, type Ctx, type TextBlock} from './text.js';
import type {Scene, SceneTiming} from './types.js';

export type SceneCtx = Ctx;

interface Layout {
  prompt: TextBlock;
  options: TextBlock[];
  steps: TextBlock[];
  passage: TextBlock | null;
  answer: TextBlock;
  formula: TextBlock | null;
  tip: TextBlock | null;
  tfItems: TextBlock[];
  promptMaxLines: number;
  promptSize: number;
  answerSize: number;
}

const layoutCache = new Map<string, Layout>();

/** LRU cache cho layoutText — đo chữ theo từng glyph rất tốn kém, phải cache giữa các frame. */
const textCache = new Map<string, TextBlock>();
function cachedLayout(ctx: Ctx, text: string, maxW: number, size: number, family: string, weight: number, lineHeightMul = 1.28): TextBlock {
  const key = `${family}|${weight}|${size}|${lineHeightMul}|${maxW}|${text}`;
  const hit = textCache.get(key);
  if (hit) return hit;
  const blk = layoutText(ctx, text, maxW, size, family, {weight, lineHeightMul});
  if (textCache.size > 600) {
    // xoá 1/4 cũ nhất
    let n = 0;
    for (const k of textCache.keys()) {
      textCache.delete(k);
      if (++n > 150) break;
    }
  }
  textCache.set(key, blk);
  return blk;
}

function ensureLayout(ctx: Ctx, s: Scene, hasPassage: boolean): Layout {
  const key = s.id + '|' + (hasPassage ? 1 : 0);
  const hit = layoutCache.get(key);
  if (hit) return hit;
  // kích thước cột
  const promptW = hasPassage ? 1040 : 1600;
  const promptSize = hasPassage ? 36 : 40;
  const promptCap = hasPassage ? 300 : 250;
  let pSize = promptSize;
  let prompt = layoutText(ctx, s.prompt, promptW, pSize, FONT.sans, {weight: 700, lineHeightMul: 1.3});
  const maxPromptLines = hasPassage ? 9 : 6;
  while ((prompt.height > promptCap || prompt.lines.length > maxPromptLines) && pSize > 24) {
    pSize -= 1;
    prompt = layoutText(ctx, s.prompt, promptW, pSize, FONT.sans, {weight: 700, lineHeightMul: 1.28});
  }
  const promptMaxLines = maxPromptLines;
  if (prompt.lines.length > maxPromptLines) {
    prompt = truncateBlock(prompt, maxPromptLines);
  }
  const optWidth = hasPassage ? 1040 : 800;
  const options = (s.options ?? []).map((o) =>
    layoutText(ctx, o, optWidth - 110, 32, FONT.sans, {weight: 600, lineHeightMul: 1.26}),
  );
  const steps = s.steps.map((st) => layoutText(ctx, st, hasPassage ? 1040 : 1600, 31, FONT.sans, {weight: 500, lineHeightMul: 1.3}));
  const passage = s.passage ? layoutText(ctx, s.passage, 590, 29, FONT.serif, {weight: 500, lineHeightMul: 1.42}) : null;
  // Banner đáp án: tối đa 2 dòng (co cỡ chữ cho vừa), để nội dung dài không bị cắt mất.
  const answerW = hasPassage ? 1040 - 210 : 1600 - 220;
  const maxAnsLines = hasPassage ? 3 : 1;
  let ansSize = 38;
  let answer = layoutText(ctx, s.answer, answerW, ansSize, FONT.sans, {weight: 800, lineHeightMul: 1.24});
  while (answer.lines.length > maxAnsLines && ansSize > 19) {
    ansSize -= 1;
    answer = layoutText(ctx, s.answer, answerW, ansSize, FONT.sans, {weight: 800, lineHeightMul: 1.24});
  }
  if (answer.lines.length > maxAnsLines) answer = truncateBlock(answer, maxAnsLines);
  const formula = s.formula ? layoutText(ctx, s.formula, 1600, 34, FONT.mono, {weight: 700, lineHeightMul: 1.3}) : null;
  const tip = s.tip ? layoutText(ctx, s.tip, 1600, 30, FONT.sans, {weight: 500, lineHeightMul: 1.3}) : null;
  const tfItems = (s.tfItems ?? []).map((x) => layoutText(ctx, x, 1150, 32, FONT.sans, {weight: 600, lineHeightMul: 1.25}));
  const lay: Layout = {prompt, options, steps, passage, answer, formula, tip, tfItems, promptMaxLines, promptSize: pSize, answerSize: ansSize};
  layoutCache.set(key, lay);
  if (layoutCache.size > 8) {
    const first = layoutCache.keys().next().value;
    if (first) layoutCache.delete(first);
  }
  return lay;
}

/* ------------------------------------------------------------------ */
/* Chrome: thanh trên + thanh tiến trình dưới                          */
/* ------------------------------------------------------------------ */

export interface GlobalInfo {
  subject: SubjectId;
  topic: string;
  sceneIndex: number;
  sceneTotal: number;
  globalSeconds: number;
  totalSeconds: number;
  brand?: string;
}

export function drawChrome(ctx: Ctx, t: number, dur: number, info: GlobalInfo, s: Scene) {
  const th = THEME[info.subject];
  // ---- top bar ----
  ctx.save();
  // gradient mờ phía trên
  const g = ctx.createLinearGradient(0, 0, 0, 132);
  g.addColorStop(0, 'rgba(4,8,22,0.88)');
  g.addColorStop(1, 'rgba(4,8,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 132);

  // badge môn học
  const bx = SAFE.x;
  const by = 34;
  const bw = 286;
  const bh = 58;
  fillRound(ctx, bx, by, bw, bh, RADIUS.pill, th.primaryDeep);
  ctx.save();
  ctx.globalAlpha = 0.28 + 0.08 * Math.sin(t * 2.2);
  fillRound(ctx, bx, by, bw, bh, RADIUS.pill, '#ffffff');
  ctx.restore();
  drawSubjectIcon(ctx, info.subject, bx + 38, by + bh / 2, 38, t, '#ffffff');
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 27px ${FONT.sans}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(th.name, bx + 68, by + bh / 2 + 1);

  // brand giữa phải (đo trước để chừa chỗ cho chủ đề + badge loại câu)
  ctx.font = `800 25px ${FONT.sans}`;
  const brand = info.brand ?? 'ÔN THI 10 ĐIỂM · CUỐI HKI LỚP 10 · 2026–2027';
  const bwid = ctx.measureText(brand).width;
  // badge loại câu (bên trái brand)
  const kindTxt = `${s.kindLabel}`;
  ctx.font = `700 23px ${FONT.sans}`;
  const kw = Math.min(520, ctx.measureText(kindTxt).width + 46);
  const kx = W - SAFE.x - bwid - 34 - kw;

  // chủ đề — chỉ vẽ nếu còn đủ chỗ, cắt ngắn theo khoảng trống
  ctx.font = `600 25px ${FONT.sans}`;
  const topicMaxW = kx - (bx + bw + 22) - 24;
  if (topicMaxW > 90) {
    let topic = info.topic;
    while (topic.length > 4 && ctx.measureText(topic + '…').width > topicMaxW) topic = topic.slice(0, -1);
    ctx.fillStyle = COLORS.textDim;
    ctx.fillText(topic.length < info.topic.length ? topic + '…' : topic, bx + bw + 22, by + bh / 2 + 1);
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = `800 25px ${FONT.sans}`;
  ctx.fillText(brand, W - SAFE.x, by + 22);
  ctx.fillStyle = COLORS.textMute;
  ctx.font = `600 21px ${FONT.mono}`;
  ctx.fillText(`${info.sceneIndex + 1} / ${info.sceneTotal} · ${fmtClock(info.globalSeconds)}`, W - SAFE.x, by + 50);
  ctx.textAlign = 'left';

  // badge loại câu
  fillRound(ctx, kx, by + 6, kw, 46, RADIUS.pill, 'rgba(255,255,255,0.10)');
  strokeRound(ctx, kx, by + 6, kw, 46, RADIUS.pill, th.primary, 2);
  ctx.fillStyle = th.primary;
  ctx.textBaseline = 'middle';
  ctx.fillText(truncate(kindTxt, 22), kx + 23, by + 30);
  ctx.textBaseline = 'alphabetic';
  ctx.restore();

  // ---- thanh tiến trình tổng + thanh cảnh ----
  ctx.save();
  const barY = H - 34;
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(0, barY, W, 8);
  const gp = clamp(info.globalSeconds / Math.max(1, info.totalSeconds));
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, th.primaryDeep);
  grad.addColorStop(0.5, th.primary);
  grad.addColorStop(1, th.accent);
  ctx.fillStyle = grad;
  ctx.fillRect(0, barY, W * gp, 8);
  // đốm sáng chạy theo đầu thanh
  const hx = W * gp;
  const rg = ctx.createRadialGradient(hx, barY + 4, 0, hx, barY + 4, 46);
  rg.addColorStop(0, 'rgba(255,255,255,0.95)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(hx, barY + 4, 46, 0, Math.PI * 2);
  ctx.fill();

  // vạch mốc 10% ... 90%
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let i = 1; i < 10; i++) ctx.fillRect((W * i) / 10, barY, 2, 8);

  // thanh thời gian của cảnh (phía trên thanh tổng)
  const cw = 520;
  const cx0 = W - SAFE.x - cw;
  const cy0 = H - 58;
  fillRound(ctx, cx0, cy0, cw, 12, 6, 'rgba(255,255,255,0.14)');
  fillRound(ctx, cx0, cy0, Math.max(8, cw * clamp(t / Math.max(0.01, dur))), 12, 6, th.primary);
  // đồng hồ đếm ngược trong cảnh
  ctx.fillStyle = COLORS.textDim;
  ctx.font = `700 21px ${FONT.mono}`;
  ctx.textAlign = 'right';
  ctx.fillText(`${Math.max(0, Math.ceil(dur - t))}s`, cx0 - 14, cy0 + 13);
  ctx.textAlign = 'left';
  ctx.restore();
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${m}:${String(ss).padStart(2, '0')}`;
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}

/* ------------------------------------------------------------------ */
/* Các khối vẽ chính                                                   */
/* ------------------------------------------------------------------ */

function drawQuestionHeader(ctx: Ctx, t: number, s: Scene, th: (typeof THEME)[SubjectId]) {
  const x = SAFE.x;
  let y = 128;
  // Số thứ tự câu (badge tròn lớn đập nhẹ)
  const pulse = 1 + 0.04 * Math.sin(t * 3.1);
  const r = 40 * pulse;
  ctx.save();
  ctx.fillStyle = th.primaryDeep;
  ctx.beginPath();
  ctx.arc(x + 40, y + 46, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = th.primary;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 40, y + 46, r + 6, t * 1.4, t * 1.4 + 4.2);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = `800 34px ${FONT.sans}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(shortId(s.id), x + 40, y + 48);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.restore();

  // tiêu đề phụ
  ctx.fillStyle = th.accent;
  ctx.font = `800 30px ${FONT.sans}`;
  ctx.fillText(truncate(s.origin ?? s.topic, 70), x + 100, y + 38);
  ctx.fillStyle = COLORS.textMute;
  ctx.font = `600 23px ${FONT.sans}`;
  const lv = s.level ? `Mức độ: ${levelName(s.level)}` : '';
  ctx.fillText(truncate(`${s.kind === 'theory' ? 'Lý thuyết trọng tâm' : 'Câu hỏi'} · ${lv ? lv + ' · ' : ''}${s.source}`, 100), x + 100, y + 72);
  return y + 104;
}

function shortId(id: string): string {
  const m = id.match(/(\d+)\s*$/);
  return m ? m[1] : id.slice(-3);
}

function levelName(l: string): string {
  switch (l) {
    case 'NB':
      return 'Nhận biết';
    case 'TH':
      return 'Thông hiểu';
    case 'VD':
      return 'Vận dụng';
    case 'VDC':
      return 'Vận dụng cao';
    default:
      return l;
  }
}

function drawPassagePanel(ctx: Ctx, lay: Layout, x: number, y: number, w: number, h: number, t: number, dur: number, th: (typeof THEME)[SubjectId], s: Scene) {
  ctx.save();
  // khung kính
  fillRound(ctx, x, y, w, h, RADIUS.lg, 'rgba(6,10,26,0.74)');
  strokeRound(ctx, x, y, w, h, RADIUS.lg, 'rgba(255,255,255,0.16)', 2);
  // dải màu trên đầu
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, th.primary);
  g.addColorStop(1, th.accent);
  fillRound(ctx, x, y, w, 8, 4, g);
  ctx.fillStyle = th.accent;
  ctx.font = `800 26px ${FONT.sans}`;
  ctx.fillText(s.kind === 'reading' ? '▤ VĂN BẢN ĐỌC' : s.kind === 'listening' ? '▤ BÀI NGHE (SCRIPT)' : '▤ NGỮ LIỆU', x + 26, y + 52);
  const blk = lay.passage!;
  const innerY = y + 78;
  const innerH = h - 104;
  const maxScroll = Math.max(0, blk.height - innerH);
  // tự cuộn theo thời gian
  const scroll = EASE.inOutCubic(prog(t, dur * 0.08, dur * 0.86)) * maxScroll;
  ctx.beginPath();
  const rr = 22;
  roundRect(ctx, x + 10, innerY, w - 20, innerH, rr);
  ctx.clip();
  ctx.save();
  ctx.translate(0, -scroll);
  drawTextBlock(ctx, blk, x + 28, innerY - 6, 29, FONT.serif, {color: '#f6f1e7', weight: 500});
  ctx.restore();
  ctx.restore();
  // thanh cuộn mảnh
  if (maxScroll > 0) {
    ctx.save();
    const trackX = x + w - 14;
    const trackY = innerY;
    const trackH = innerH;
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    fillRound(ctx, trackX, trackY, 6, trackH, 3, 'rgba(255,255,255,0.10)');
    const thumbH = Math.max(40, (innerH / blk.height) * trackH);
    const thumbY = trackY + (scroll / maxScroll) * (trackH - thumbH);
    fillRound(ctx, trackX, thumbY, 6, thumbH, 3, th.primary);
    ctx.restore();
  }
}

function drawOptions(
  ctx: Ctx,
  lay: Layout,
  x: number,
  y: number,
  w: number,
  t: number,
  tShow: number,
  tAnswer: number,
  answerLetter: string,
  th: (typeof THEME)[SubjectId],
  colGap = 24,
  twoCols = false,
) {
  const opts = lay.options;
  if (!opts.length) return y;
  const letterW = 84;
  const cardW = twoCols ? (w - colGap) / 2 : w;
  const heights = opts.map((b, i) => mathCardHeight(b, 32, 1));
  const cardH = 30 + Math.max(...heights.map((h) => Math.round(h)), 64) + 30;
  let cy = y;
  const positions: {x: number; y: number; w: number; h: number}[] = [];
  if (twoCols) {
    for (let i = 0; i < opts.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      positions.push({x: x + col * (cardW + colGap), y: y + row * (cardH + 18), w: cardW, h: cardH});
    }
    cy = y + Math.ceil(opts.length / 2) * (cardH + 18);
  } else {
    for (let i = 0; i < opts.length; i++) {
      positions.push({x, y: y + i * (cardH + 18), w: cardW, h: cardH});
      cy = y + (i + 1) * (cardH + 18);
    }
  }
  for (let i = 0; i < opts.length; i++) {
    const appear = ease(t - tShow, i * 0.22, i * 0.22 + 0.55, EASE.outCubic);
    if (appear <= 0) continue;
    const p = positions[i];
    const letter = 'ABCD'[i];
    const isRight = letter === answerLetter;
    const answered = t >= tAnswer;
    const dim = answered && !isRight;
    const offY = (1 - appear) * 46;
    const scale = 0.94 + 0.06 * appear;
    ctx.save();
    ctx.globalAlpha = appear * (dim ? 0.42 : 1);
    ctx.translate(p.x + p.w / 2, p.y + p.h / 2 + offY);
    ctx.scale(scale, scale);
    ctx.translate(-(p.x + p.w / 2), -(p.y + p.h / 2));

    // nền thẻ
    if (answered && isRight) {
      const flash = 1 - prog(t - tAnswer, 0, 0.5);
      fillRound(ctx, p.x, p.y, p.w, p.h, RADIUS.md, `rgba(34,197,94,${0.24 + 0.3 * flash})`);
      strokeRound(ctx, p.x, p.y, p.w, p.h, RADIUS.md, '#22c55e', 4);
      // glow
      ctx.save();
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 34;
      strokeRound(ctx, p.x, p.y, p.w, p.h, RADIUS.md, 'rgba(34,197,94,0.9)', 3);
      ctx.restore();
    } else {
      fillRound(ctx, p.x, p.y, p.w, p.h, RADIUS.md, 'rgba(255,255,255,0.075)');
      strokeRound(ctx, p.x, p.y, p.w, p.h, RADIUS.md, 'rgba(255,255,255,0.18)', 2);
    }
    // vòng chữ cái
    const lcx = p.x + 46;
    const lcy = p.y + p.h / 2;
    ctx.beginPath();
    ctx.arc(lcx, lcy, 30, 0, Math.PI * 2);
    ctx.fillStyle = answered && isRight ? '#22c55e' : th.primaryDeep;
    ctx.fill();
    if (!answered) {
      ctx.strokeStyle = th.primary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(lcx, lcy, 34, t * 2 + i, t * 2 + i + 3.6);
      ctx.stroke();
    }
    ctx.fillStyle = '#fff';
    ctx.font = `800 32px ${FONT.sans}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, lcx, lcy + 2);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    // nội dung lựa chọn — hiện dần
    const revealFrac = clamp((t - tShow - i * 0.22) / 1.1);
    const shortBlk = adjustToWidth(opts[i], p.w - letterW - 40, 32);
    drawTextBlock(ctx, shortBlk, p.x + letterW + 12, p.y + 24, 32, FONT.sans, {
      color: '#fff',
      weight: 600,
      revealTo: Math.floor(visibleLength(shortBlk) * revealFrac),
    });
    // dấu tick / X
    if (answered && isRight) {
      drawCheck(ctx, p.x + p.w - 52, p.y + p.h / 2, 52, clamp((t - tAnswer) / 0.45));
    } else if (answered && !isRight) {
      drawCross(ctx, p.x + p.w - 52, p.y + p.h / 2, 40, clamp((t - tAnswer) / 0.45));
    }
    ctx.restore();
  }
  return cy;
}

function adjustToWidth(blk: TextBlock, maxW: number, size: number): TextBlock {
  if (blk.lines.length <= 1) return blk;
  // đo lại theo chiều rộng cột thực tế nếu cần: block gốc đã tính với optWidth cố định
  return blk;
}

function mathCardHeight(blk: TextBlock, size: number, linesMin: number): number {
  return Math.max(linesMin, blk.lines.length) * blk.lineHeight;
}

function fitSteps(ctx: Ctx, texts: string[], maxW: number, maxH: number): {blocks: TextBlock[]; size: number} {
  let size = 31;
  const gap = 12;
  const build = (sz: number) => texts.map((tx) => cachedLayout(ctx, tx, maxW - 100, sz, FONT.sans, 500, 1.28));
  let blocks = build(size);
  const total = () => blocks.reduce((a, b) => a + b.height + 32 + gap, 0) + 46;
  while (total() > maxH && size > 16) {
    size -= 1;
    blocks = build(size);
  }
  if (size < 31) {
    // align line heights for rendering at smaller size
    return {blocks, size};
  }
  // size 31: rebuild with original layout positions (identical)
  return {blocks, size: 31};
}

function drawSteps(
  ctx: Ctx,
  lay: Layout,
  x: number,
  y: number,
  w: number,
  maxH: number,
  t: number,
  timing: SceneTiming,
  th: (typeof THEME)[SubjectId],
  src?: Scene,
) {
  let steps = lay.steps;
  if (!steps.length) return;
  let size = 31;
  if (src && src.steps.length === lay.steps.length) {
    const fitted = fitSteps(ctx, src.steps, w, maxH);
    if (fitted.size < 31) {
      steps = fitted.blocks;
      size = fitted.size;
    }
  }
  let cy = y;
  // tiêu đề khối
  ctx.save();
  ctx.fillStyle = th.primary;
  ctx.font = `800 27px ${FONT.sans}`;
  ctx.fillText('▸ LỜI GIẢI TỪNG BƯỚC', x + 8, cy + 30);
  cy += 46;
  // đường dọc nối các bước
  const lineX = x + 26;
  const lineH = Math.min(maxH - 46, 1e9);
  const total = steps.length;
  const activeIdx = timing.stepAt.filter((st) => t >= st).length - 1;
  ctx.restore();
  for (let i = 0; i < total; i++) {
    const t0 = timing.stepAt[i] ?? timing.answerAt + i * 1.2;
    const p = ease(t - t0, 0, 0.6, EASE.outCubic);
    if (t < t0) {
      // vẫn vẽ nền mờ cho bước chưa tới (tạo cảm giác sắp hiện)
      const ghost = clamp((t - (t0 - 1.5)) / 1.5);
      if (ghost > 0) {
        ctx.save();
        ctx.globalAlpha = ghost * 0.25;
        fillRound(ctx, x, cy, w, 58, 18, 'rgba(255,255,255,0.06)');
        ctx.restore();
      }
      cy += 68;
      if (cy > y + maxH) break;
      continue;
    }
    const blk = steps[i];
    const cardH = blk.height + 32;
    const offX = (1 - p) * -40;
    const isLastActive = i === activeIdx;
    ctx.save();
    ctx.globalAlpha = p;
    ctx.translate(offX, 0);
    fillRound(ctx, x, cy, w, cardH, 18, isLastActive ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.065)');
    if (isLastActive) strokeRound(ctx, x, cy, w, cardH, 18, th.primary, 2.5);
    // số bước
    ctx.beginPath();
    ctx.arc(x + 26, cy + 26, 17, 0, Math.PI * 2);
    ctx.fillStyle = isLastActive ? th.primary : 'rgba(255,255,255,0.24)';
    ctx.fill();
    ctx.fillStyle = isLastActive ? '#0b1020' : '#fff';
    ctx.font = `800 21px ${FONT.sans}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), x + 26, cy + 27);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const revealFrac = clamp((t - t0) / Math.max(0.7, Math.min(2.2, blk.height > 90 ? 2.4 : 1.2)));
    drawTextBlock(ctx, blk, x + 56, cy + 16, size, FONT.sans, {
      color: '#f1f5f9',
      weight: 500,
      accentColor: th.accent,
      revealTo: Math.floor(visibleLength(blk) * revealFrac),
    });
    ctx.restore();
    cy += cardH + 12;
    if (cy > y + maxH) break;
  }
}

function drawAnswerBanner(ctx: Ctx, lay: Layout, x: number, y: number, w: number, t: number, tAnswer: number, th: (typeof THEME)[SubjectId], label = 'ĐÁP ÁN') {
  if (t < tAnswer - 0.25) return;
  const p = ease(t - (tAnswer - 0.25), 0, 0.55, EASE.outBack);
  const h = Math.max(76, lay.answer.height + 34);
  ctx.save();
  const yy = y - (1 - p) * 40;
  ctx.globalAlpha = clamp(p);
  // nền gradient xanh lá
  const g = ctx.createLinearGradient(x, yy, x + w, yy);
  g.addColorStop(0, '#15803d');
  g.addColorStop(1, '#22c55e');
  fillRound(ctx, x, yy, w, h, RADIUS.md, g);
  ctx.save();
  ctx.shadowColor = 'rgba(34,197,94,0.7)';
  ctx.shadowBlur = 26 + 10 * Math.sin(t * 6);
  fillRound(ctx, x, yy, w, h, RADIUS.md, 'rgba(34,197,94,0.0)');
  ctx.restore();
  // nhãn
  fillRound(ctx, x + 18, yy + (h - 44) / 2, 132, 44, 22, 'rgba(0,0,0,0.32)');
  ctx.fillStyle = '#fff';
  ctx.font = `800 24px ${FONT.sans}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 36, yy + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  drawTextBlock(ctx, lay.answer, x + 170, yy + (h - lay.answer.height) / 2, lay.answerSize, FONT.sans, {color: '#ffffff', weight: 800, revealTo: Math.floor(visibleLength(lay.answer) * clamp((t - (tAnswer - 0.1)) / 1.1))});
  ctx.restore();
  // pháo giấy
  drawConfetti(ctx, x + w * 0.5, yy + h / 2, t, tAnswer, 3 + Math.floor(tAnswer));
}

function drawFormulaTip(ctx: Ctx, lay: Layout, x: number, y: number, w: number, t: number, dur: number, th: (typeof THEME)[SubjectId], textSize = 30, t0Override?: number) {
  const items: {label: string; blk: TextBlock; color: string}[] = [];
  if (lay.formula) items.push({label: 'CÔNG THỨC / GHI NHỚ', blk: lay.formula, color: th.accent});
  if (lay.tip) items.push({label: 'MẸO NHỚ', blk: lay.tip, color: th.primary});
  if (!items.length) return;
  let cy = y;
  const t0 = t0Override ?? Math.max(dur * 0.5, dur - 8);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const p = ease(t - (t0 + i * 0.8), 0, 0.6, EASE.outCubic);
    const h = it.blk.height + 44;
    if (p <= 0) {
      cy += h + 10;
      continue;
    }
    ctx.save();
    ctx.globalAlpha = p;
    ctx.translate((1 - p) * 30, 0);
    fillRound(ctx, x, cy, w, h, 16, 'rgba(6,10,26,0.86)');
    strokeRound(ctx, x, cy, w, h, 16, it.color, 2);
    ctx.fillStyle = it.color;
    ctx.font = `800 19px ${FONT.sans}`;
    ctx.fillText(it.label, x + 20, cy + 24);
    drawTextBlock(ctx, it.blk, x + 20, cy + 32, textSize, it.label.startsWith('CÔNG') ? FONT.mono : FONT.sans, {color: '#fff', weight: 600});
    ctx.restore();
    cy += h + 10;
  }
}

function drawCountdown(ctx: Ctx, cx: number, cy: number, r: number, t: number, tStart: number, tEnd: number, th: (typeof THEME)[SubjectId]) {
  if (t < tStart || t > tEnd) return;
  const total = tEnd - tStart;
  const left = clamp((tEnd - t) / total);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(6,10,26,0.72)';
  ctx.fill();
  drawRing(ctx, cx, cy, r - 10, 12, left, left > 0.35 ? th.primary : '#f87171');
  ctx.fillStyle = '#fff';
  ctx.font = `800 ${Math.round(r * 0.72)}px ${FONT.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(Math.max(0, Math.ceil(tEnd - t))), cx, cy + 2);
  ctx.font = `700 20px ${FONT.sans}`;
  ctx.fillStyle = COLORS.textDim;
  ctx.fillText('SUY NGHĨ', cx, cy + r * 0.62);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Các bố cục theo loại câu                                            */
/* ------------------------------------------------------------------ */

function renderMCQ(ctx: Ctx, s: Scene, t: number, dur: number, timing: SceneTiming, lay: Layout, info: GlobalInfo) {
  const th = THEME[s.subject];
  const hasPassage = !!lay.passage;
  const topY = drawQuestionHeader(ctx, t, s, th);

  // bố cục cột
  const leftX = SAFE.x;
  const leftW = hasPassage ? 640 : W - SAFE.x * 2;
  const rightX = hasPassage ? leftX + leftW + 30 : leftX;
  const rightW = hasPassage ? W - SAFE.x - rightX : leftW;
  const panelTop = topY;

  // Cột trái (bài đọc/nghe): nếu có công thức + mẹo nhớ thì đặt dưới khung bài đọc để cột phải đủ chỗ cho lời giải
  let leftFootLay: Layout | null = null;
  let leftFootH = 0;
  if (hasPassage && (s.formula || s.tip)) {
    const fsz = 24;
    leftFootLay = {
      ...lay,
      formula: s.formula ? cachedLayout(ctx, s.formula, leftW - 48, fsz, FONT.mono, 700, 1.25) : null,
      tip: s.tip ? cachedLayout(ctx, s.tip, leftW - 48, fsz, FONT.sans, 500, 1.25) : null,
    };
    leftFootH = (leftFootLay.formula ? leftFootLay.formula.height + 54 : 0) + (leftFootLay.tip ? leftFootLay.tip.height + 54 : 0) + (leftFootLay.formula && leftFootLay.tip ? 10 : 0);
  }
  if (hasPassage) {
    const panelH = H - panelTop - SAFE.bottom - 10 - (leftFootH ? leftFootH + 12 : 0);
    drawPassagePanel(ctx, lay, leftX, panelTop, leftW, panelH, t, dur, th, s);
    if (leftFootLay) drawFormulaTip(ctx, leftFootLay, leftX, panelTop + panelH + 12, leftW, t, dur, th, 24, 1.2);
  }

  // --- thẻ câu hỏi ---
  const qX = rightX;
  const qW = hasPassage ? rightW : Math.min(1620, rightW);
  const promptPad = 34;
  const promptH = lay.prompt.height + 84;
  // nền câu hỏi
  const qp = ease(t, 0.05, 0.6, EASE.outCubic);
  ctx.save();
  ctx.globalAlpha = qp;
  fillRound(ctx, qX, panelTop, qW, promptH, RADIUS.lg, 'rgba(8,12,30,0.78)');
  strokeRound(ctx, qX, panelTop, qW, promptH, RADIUS.lg, 'rgba(255,255,255,0.16)', 2);
  // nhãn "ĐỀ BÀI"
  fillRound(ctx, qX + 20, panelTop - 18, 126, 38, 19, th.primaryDeep);
  ctx.fillStyle = '#fff';
  ctx.font = `800 21px ${FONT.sans}`;
  ctx.fillText('ĐỀ BÀI', qX + 38, panelTop + 8);
  ctx.restore();
  // prompt hiện dần (typewriter)
  const revealDur = Math.min(2.6, Math.max(1.0, dur * 0.16));
  const revealFrac = clamp((t - 0.15) / revealDur);
  drawTextBlock(ctx, lay.prompt, qX + promptPad, panelTop + 34, lay.promptSize, FONT.sans, {
    color: '#ffffff',
    weight: 700,
    accentColor: th.accent,
    markBg: th.accent,
    markColor: '#0b1020',
    revealTo: Math.floor(visibleLength(lay.prompt) * revealFrac),
  });
  // con trỏ nhấp nháy khi đang gõ
  if (revealFrac < 1 && Math.floor(t * 4) % 2 === 0) {
    ctx.fillStyle = th.accent;
    ctx.fillRect(qX + promptPad, panelTop + promptH - 40, 16, 30);
  }

  let cursorY = panelTop + promptH + 26;
  const twoCols = !hasPassage && lay.options.length === 4 && lay.options.every((o) => o.lines.length <= 1);

  let sideBySide = false;
  if (s.kind === 'truefalse' && lay.tfItems.length) {
    // bố cục 2 cột: danh sách ý (trái) + lời giải (phải) để không bị cắt lời giải
    sideBySide = !hasPassage;
    const tfW = hasPassage ? qW : Math.round(qW * 0.5) - 14;
    cursorY = drawTrueFalse(ctx, s, t, timing, lay, qX, cursorY, tfW, th);
    if (!hasPassage) {
      const sx = qX + tfW + 28;
      const sw = qW - tfW - 28;
      const stTop = panelTop + promptH + 26;
      const bottomLimit0 = H - SAFE.bottom - 20;
      const answerH0 = Math.max(76, lay.answer.height + 34);
      const stH = bottomLimit0 - answerH0 - 16 - stTop;
      ctx.save();
      fillRound(ctx, sx, stTop, sw, stH, RADIUS.lg, 'rgba(6,10,26,0.62)');
      strokeRound(ctx, sx, stTop, sw, stH, RADIUS.lg, 'rgba(255,255,255,0.10)', 2);
      ctx.beginPath();
      ctx.rect(sx, stTop, sw, stH - 6);
      ctx.clip();
      drawSteps(ctx, lay, sx + 18, stTop + 16, sw - 36, stH - 8, t, timing, th, s);
      ctx.restore();
      // công thức + mẹo nhớ: đặt dưới danh sách ý ở cột trái (relayout theo bề rộng cột)
      if (lay.formula || lay.tip) {
        const fsz = 27;
        const footLay: Layout = {
          ...lay,
          formula: s.formula ? cachedLayout(ctx, s.formula, tfW - 44, fsz, FONT.mono, 700, 1.25) : null,
          tip: s.tip ? cachedLayout(ctx, s.tip, tfW - 44, fsz - 1, FONT.sans, 500, 1.25) : null,
        };
        drawFormulaTip(ctx, footLay, qX, cursorY + 14, tfW, t, dur, th, fsz, 0.9);
      }
      cursorY = bottomLimit0;
    }
  } else if (lay.options.length) {
    cursorY = drawOptions(ctx, lay, qX, cursorY, qW, t, 0.75, timing.answerAt, (s.answer.match(/^[A-D]/) ?? [''])[0], th, 24, twoCols);
  } else {
    // câu trả lời ngắn / tự luận: hộp đáp án
    cursorY += 8;
  }

  // khu vực dưới: lời giải + công thức/mẹo + đáp án (mỗi khối có chỗ riêng, không đè nhau)
  const bottomLimit = H - SAFE.bottom - 20;
  const answerH = Math.max(76, lay.answer.height + 34);
  const answerY = bottomLimit - answerH;
  // công thức + mẹo: nếu cột hẹp (có bài đọc) thì bố cục lại theo bề rộng cột để tính đúng chiều cao;
  // nếu không đủ chỗ (phần lời giải phải còn tối thiểu 120px) thì lần lượt bỏ mẹo rồi bỏ công thức
  let footLay: Layout | null = null;
  let footSize = 30;
  let footH = 0;
  const stepsTop = cursorY + 10;
  const availFoot = answerY - 12 - (stepsTop + 122);
  if ((lay.formula || lay.tip) && !hasPassage) {
    const narrow = qW < 1500;
    const mk = (withFormula: boolean, withTip: boolean): Layout => {
      footSize = narrow ? 27 : 30;
      if (!narrow) return {...lay, formula: withFormula ? lay.formula : null, tip: withTip ? lay.tip : null};
      return {
        ...lay,
        formula: withFormula && s.formula ? cachedLayout(ctx, s.formula, qW - 48, footSize, FONT.mono, 700, 1.25) : null,
        tip: withTip && s.tip ? cachedLayout(ctx, s.tip, qW - 48, footSize - 1, FONT.sans, 500, 1.25) : null,
      };
    };
    const hOf = (l: Layout) => (l.formula ? l.formula.height + 54 : 0) + (l.tip ? l.tip.height + 54 : 0) + (l.formula && l.tip ? 10 : 0);
    const cands: Layout[] = [];
    if (s.formula && s.tip) cands.push(mk(true, true));
    if (s.formula) cands.push(mk(true, false));
    if (s.tip && !s.formula) cands.push(mk(false, true));
    for (const c of cands) {
      if (hOf(c) <= availFoot) {
        footLay = c;
        break;
      }
    }
    // nếu vẫn không vừa: lấy phương án nhỏ nhất (chỉ công thức) và chấp nhận chật hơn
    if (!footLay) footLay = cands.length ? cands[cands.length - 1] : null;
    footH = footLay ? hOf(footLay) : 0;
  }
  const footY = answerY - footH - 12;
  const stepsH = Math.max(90, footY - stepsTop - 14);
  if (lay.steps.length && !sideBySide) {
    // hộp lời giải
    ctx.save();
    fillRound(ctx, qX, stepsTop, qW, stepsH, RADIUS.lg, 'rgba(6,10,26,0.62)');
    strokeRound(ctx, qX, stepsTop, qW, stepsH, RADIUS.lg, 'rgba(255,255,255,0.10)', 2);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.rect(qX, stepsTop, qW, stepsH);
    ctx.clip();
    drawSteps(ctx, lay, qX + 22, stepsTop + 18, qW - 44, stepsH - 20, t, timing, th, s);
    ctx.restore();
  }
  if (footLay && !sideBySide) {
    drawFormulaTip(ctx, footLay, qX, footY, Math.min(qW, 1560), t, dur, th, footSize);
  }
  drawAnswerBanner(ctx, lay, qX, answerY, qW, t, timing.answerAt, th);
  // vòng đếm ngược suy nghĩ (góc phải trên khối câu hỏi)
  drawCountdown(ctx, qX + qW - 96, panelTop + promptH + 6, 58, t, Math.max(0.8, timing.answerAt - 7.5), timing.answerAt, th);
}

function drawTrueFalse(
  ctx: Ctx,
  s: Scene,
  t: number,
  timing: SceneTiming,
  lay: Layout,
  x: number,
  y: number,
  w: number,
  th: (typeof THEME)[SubjectId],
) {
  const ans = s.tfAnswer ?? [];
  let cy = y;
  for (let i = 0; i < lay.tfItems.length; i++) {
    const t0 = 0.75 + i * 0.3;
    const p = ease(t - t0, 0, 0.55, EASE.outCubic);
    if (p <= 0) {
      cy += 76;
      continue;
    }
    const blk = cachedLayout(ctx, s.tfItems![i], w - 250, 29, FONT.sans, 600, 1.24);
    const h = Math.max(66, blk.height + 26);
    const isRight = ans[i] === 'D';
    const answered = t >= timing.answerAt + i * 0.25;
    ctx.save();
    ctx.globalAlpha = p * (answered ? 1 : 1);
    ctx.translate((1 - p) * 40, 0);
    fillRound(ctx, x, cy, w, h, RADIUS.md, answered ? (isRight ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.16)') : 'rgba(255,255,255,0.07)');
    strokeRound(ctx, x, cy, w, h, RADIUS.md, answered ? (isRight ? '#22c55e' : '#ef4444') : 'rgba(255,255,255,0.16)', answered ? 3 : 2);
    // nhãn a) b) c) d)
    ctx.fillStyle = th.accent;
    ctx.font = `800 30px ${FONT.sans}`;
    ctx.fillText(`${'abcd'[i]})`, x + 20, cy + h / 2 + 10);
    drawTextBlock(ctx, blk, x + 70, cy + (h - blk.height) / 2 + 2, 29, FONT.sans, {
      color: '#fff',
      weight: 600,
      revealTo: Math.floor(visibleLength(blk) * clamp((t - t0) / 1.3)),
    });
    // huy hiệu ĐÚNG / SAI
    if (answered) {
      const bp = ease(t - (timing.answerAt + i * 0.25), 0, 0.4, EASE.outBack);
      const bw = 124;
      const bx = x + w - bw - 22;
      ctx.save();
      ctx.globalAlpha = clamp(bp);
      ctx.translate(bx + bw / 2, cy + h / 2);
      ctx.scale(bp, bp);
      ctx.translate(-(bx + bw / 2), -(cy + h / 2));
      fillRound(ctx, bx, cy + h / 2 - 26, bw, 52, 26, isRight ? '#16a34a' : '#dc2626');
      ctx.fillStyle = '#fff';
      ctx.font = `800 28px ${FONT.sans}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isRight ? 'ĐÚNG' : 'SAI', bx + bw / 2, cy + h / 2 + 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.restore();
      if (isRight) drawCheck(ctx, bx - 34, cy + h / 2, 38, clamp((t - (timing.answerAt + i * 0.25)) / 0.4));
      else drawCross(ctx, bx - 34, cy + h / 2, 32, clamp((t - (timing.answerAt + i * 0.25)) / 0.4));
    }
    ctx.restore();
    cy += h + 10;
  }
  return cy;
}

function renderTheory(ctx: Ctx, s: Scene, t: number, dur: number, timing: SceneTiming, lay: Layout, info: GlobalInfo) {
  const th = THEME[s.subject];
  const topY = drawQuestionHeader(ctx, t, s, th);
  const x = SAFE.x;
  const w = W - SAFE.x * 2;
  // thẻ tiêu đề lớn
  const titleBlk = layoutText(ctx, s.prompt, w - 80, 58, FONT.sans, {weight: 800, lineHeightMul: 1.22});
  const th0 = titleBlk.height + 84;
  ctx.save();
  fillRound(ctx, x, topY, w, th0, RADIUS.lg, 'rgba(8,12,30,0.78)');
  strokeRound(ctx, x, topY, w, th0, RADIUS.lg, 'rgba(255,255,255,0.16)', 2);
  const g = ctx.createLinearGradient(x, topY, x + w, topY);
  g.addColorStop(0, th.primary);
  g.addColorStop(1, th.accent);
  fillRound(ctx, x, topY, 10, th0, 5, g);
  ctx.restore();
  drawTextBlock(ctx, titleBlk, x + 42, topY + 38, 58, FONT.sans, {
    color: '#fff',
    weight: 800,
    accentColor: th.accent,
    revealTo: Math.floor(visibleLength(titleBlk) * clamp((t - 0.1) / Math.min(2.4, dur * 0.2))),
  });

  let cy = topY + th0 + 26;
  // thân lý thuyết: mỗi ý là một thẻ, tự co cỡ chữ cho vừa khung
  const stepsTop = cy;
  const bottomLimit = H - SAFE.bottom - 16;
  const ansH = lay.answer.height > 0 && s.answer ? Math.max(74, lay.answer.height + 32) : 0;
  // thẻ công thức + mẹo ở chân (nếu có)
  const footItems: {label: string; blk: TextBlock; color: string}[] = [];
  if (lay.formula) footItems.push({label: 'CÔNG THỨC / GHI NHỚ', blk: lay.formula, color: th.accent});
  if (lay.tip) footItems.push({label: 'MẸO NHỚ', blk: lay.tip, color: th.primary});
  const footH = footItems.reduce((a, it) => a + it.blk.height + 54, 0) + Math.max(0, footItems.length - 1) * 10;
  const bodyBottom = bottomLimit - (ansH ? ansH + 14 : 0) - (footH ? footH + 14 : 0);
  let areaH = bodyBottom - stepsTop;
  // thử các cỡ chữ từ 31 xuống 21 để toàn bộ ý vừa khung
  let size = 31;
  let blocks = lay.steps;
  const gap = 12;
  const cardPad = 30;
  const fit = (sz: number) => {
    const blks = s.steps.map((st) => cachedLayout(ctx, st, w - 120, sz, FONT.sans, 500, 1.28));
    const total = blks.reduce((a, b) => a + b.height + cardPad + gap, 0);
    return {blks, total};
  };
  let fitRes = fit(size);
  while (fitRes.total > areaH - 62 && size > 20) {
    size -= 1;
    fitRes = fit(size);
  }
  blocks = fitRes.blks;

  ctx.save();
  fillRound(ctx, x, stepsTop, w, areaH, RADIUS.lg, 'rgba(6,10,26,0.62)');
  strokeRound(ctx, x, stepsTop, w, areaH, RADIUS.lg, 'rgba(255,255,255,0.10)', 2);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = th.primary;
  ctx.font = `800 26px ${FONT.sans}`;
  ctx.fillText('▸ KIẾN THỨC TRỌNG TÂM', x + 30, stepsTop + 34);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, stepsTop + 44, w, areaH - 44);
  ctx.clip();
  cy = stepsTop + 50;
  const activeIdx = timing.stepAt.filter((st) => t >= st).length - 1;
  for (let i = 0; i < blocks.length; i++) {
    const t0 = timing.stepAt[i] ?? timing.answerAt + i * 1.2;
    const p = ease(t - t0, 0, 0.6, EASE.outCubic);
    const blk = blocks[i];
    const cardH = blk.height + cardPad;
    if (p <= 0) {
      cy += cardH + gap;
      continue;
    }
    const isLastActive = i === activeIdx;
    ctx.save();
    ctx.globalAlpha = p;
    ctx.translate((1 - p) * -40, 0);
    fillRound(ctx, x + 24, cy, w - 48, cardH, 18, isLastActive ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.065)');
    if (isLastActive) strokeRound(ctx, x + 24, cy, w - 48, cardH, 18, th.primary, 2.5);
    ctx.beginPath();
    ctx.arc(x + 54, cy + 28, 17, 0, Math.PI * 2);
    ctx.fillStyle = isLastActive ? th.primary : 'rgba(255,255,255,0.24)';
    ctx.fill();
    ctx.fillStyle = isLastActive ? '#0b1020' : '#fff';
    ctx.font = `800 21px ${FONT.sans}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), x + 54, cy + 29);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const revealFrac = clamp((t - t0) / Math.max(0.7, Math.min(2.4, blk.height > 90 ? 2.6 : 1.3)));
    drawTextBlock(ctx, blk, x + 86, cy + 15, size, FONT.sans, {
      color: '#f1f5f9',
      weight: 500,
      accentColor: th.accent,
      revealTo: Math.floor(visibleLength(blk) * revealFrac),
    });
    ctx.restore();
    cy += cardH + gap;
  }
  ctx.restore();
  // thẻ công thức + mẹo nhớ (vẽ tại chỗ, không dịch chuyển phụ thuộc)
  let fy = bodyBottom + 14;
  const ft0 = Math.max(dur * 0.62, dur - 10);
  for (let i = 0; i < footItems.length; i++) {
    const it = footItems[i];
    const p = ease(t - (ft0 + i * 0.8), 0, 0.6, EASE.outCubic);
    const h = it.blk.height + 44;
    if (p > 0) {
      ctx.save();
      ctx.globalAlpha = p;
      fillRound(ctx, x, fy, w, h, 16, 'rgba(8,12,30,0.86)');
      strokeRound(ctx, x, fy, w, h, 16, it.color, 2);
      ctx.fillStyle = it.color;
      ctx.font = `800 19px ${FONT.sans}`;
      ctx.fillText(it.label, x + 26, fy + 24);
      drawTextBlock(ctx, it.blk, x + 26, fy + 32, 30, it.label.startsWith('CÔNG') ? FONT.mono : FONT.sans, {color: '#fff', weight: 600});
      ctx.restore();
    }
    fy += h + 10;
  }
  if (ansH) {
    drawAnswerBanner(ctx, lay, x, bottomLimit - ansH, w, t, timing.answerAt, th, 'GHI NHỚ');
    ctx.restore();
  }
}

function renderEssay(ctx: Ctx, s: Scene, t: number, dur: number, timing: SceneTiming, lay: Layout, info: GlobalInfo) {
  // dùng chung bố cục MCQ nhưng không có options
  renderMCQ(ctx, s, t, dur, timing, lay, info);
}

/* ------------------------------------------------------------------ */
/* Hàm chính                                                           */
/* ------------------------------------------------------------------ */

export function renderSceneFrame(ctx: Ctx, s: Scene, t: number, dur: number, timing: SceneTiming, info: GlobalInfo) {
  const th = THEME[s.subject];
  // nền động
  drawBackdrop(ctx, W, H, th.bgA, th.bgB, th.bgC, t, sceneSeed(s.id));
  // sao bay
  drawStarfield(ctx, t, W, H, {count: 70, seed: sceneSeed(s.id) + 7, color: '#ffffff', alpha: 0.35});
  // vòng sáng lớn xoay chậm phía sau
  ctx.save();
  const cxr = W * 0.82;
  const cyr = H * 0.16;
  const rr = 420 + 30 * Math.sin(t * 0.5);
  const rg = ctx.createRadialGradient(cxr, cyr, 20, cxr, cyr, rr);
  rg.addColorStop(0, th.glow);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  // icon môn học chìm (chuyển động)
  ctx.save();
  ctx.globalAlpha = 0.09;
  drawSubjectIcon(ctx, s.subject, W - 190, H - 200, 260, t, th.primary);
  ctx.restore();

  const lay = getLayout(ctx, s);
  if (s.kind === 'theory') renderTheory(ctx, s, t, dur, timing, lay, info);
  else if (s.kind === 'essay' || s.kind === 'writing' || s.kind === 'speaking') renderEssay(ctx, s, t, dur, timing, lay, info);
  else renderMCQ(ctx, s, t, dur, timing, lay, info);

  drawChrome(ctx, t, dur, info, s);

  // hiệu ứng chuyển cảnh: fade + trượt nhẹ đầu/cuối cảnh
  const inP = clamp(t / 0.45);
  const outP = clamp((dur - t) / 0.35);
  const fade = Math.min(inP, outP);
  if (fade < 1) {
    ctx.save();
    ctx.globalAlpha = (1 - EASE.outCubic(fade)) * 0.95;
    ctx.fillStyle = '#02040c';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

function sceneSeed(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h % 9973) + 1;
}

export function getLayout(ctx: Ctx, s: Scene): Layout {
  const hasPassage = !!s.passage;
  return ensureLayout(ctx, s, hasPassage);
}
