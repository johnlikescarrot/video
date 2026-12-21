// Các helper vẽ: card phong cách Duolingo, chip, thanh tiến trình, tiêu đề…
import { springEase, theme } from './theme';
import { clamp01, easeOutCubic, seg } from './anim';
import { fillRuns, measureRuns, wrapLines, type Weight } from './fonts';

export type Ctx = ReturnType<ReturnType<typeof import('@napi-rs/canvas').createCanvas>['getContext']>;

export function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** Card "nổi" kiểu Duolingo: khối màu dịch chuyển phía sau + viền dưới đậm. */
export function card(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    fill?: string;
    shadow?: string | null;
    shadowDy?: number;
    radius?: number;
    border?: string | null;
    float?: number;
  } = {},
) {
  const dy = opts.float ?? 0;
  const r = opts.radius ?? theme.radius.lg;
  const shadow = opts.shadow === undefined ? 'rgba(0,0,0,0.35)' : opts.shadow;
  if (shadow) {
    ctx.fillStyle = shadow;
    rr(ctx, x, y + (opts.shadowDy ?? 6) + dy, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = opts.fill ?? theme.bg;
  rr(ctx, x, y + dy, w, h, r);
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 3;
    rr(ctx, x + 1.5, y + dy + 1.5, w - 3, h - 3, r - 2);
    ctx.stroke();
  }
}

/** Chip nhãn bo tròn; trả về bề rộng. */
export function chip(
  ctx: Ctx,
  x: number,
  y: number,
  text: string,
  opts: { bg: string; fg: string; size?: number; weight?: Weight; padX?: number; h?: number; alpha?: number; scale?: number } ,
): number {
  const size = opts.size ?? 26;
  const weight = opts.weight ?? 700;
  const h = opts.h ?? Math.round(size * 1.7);
  const padX = opts.padX ?? 20;
  const scale = opts.scale ?? 1;
  ctx.save();
  if (opts.alpha !== undefined) ctx.globalAlpha = clamp01(opts.alpha);
  if (scale !== 1) {
    const tw = measureRuns(ctx, text, weight, size);
    const w0 = tw + padX * 2;
    ctx.translate(x + w0 / 2, y + h / 2);
    ctx.scale(scale, scale);
    ctx.translate(-(x + w0 / 2), -(y + h / 2));
  }
  const tw = measureRuns(ctx, text, weight, size);
  const w = tw + padX * 2;
  ctx.fillStyle = opts.bg;
  rr(ctx, x, y, w, h, theme.radius.pill);
  ctx.fill();
  ctx.fillStyle = opts.fg;
  fillRuns(ctx, text, x + padX, y + h / 2 + size * 0.36, weight, size);
  ctx.restore();
  return w;
}

export function text(
  ctx: Ctx,
  s: string,
  x: number,
  y: number,
  size: number,
  color: string,
  weight: Weight = 400,
  align: 'left' | 'center' | 'right' = 'left',
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = color;
  const w = measureRuns(ctx, s, weight, size);
  let sx = x;
  if (align === 'center') sx = x - w / 2;
  else if (align === 'right') sx = x - w;
  fillRuns(ctx, s, sx, y, weight, size);
  ctx.restore();
  return w;
}

export function paragraph(
  ctx: Ctx,
  s: string,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  color: string,
  weight: Weight = 400,
  lineHeight = 1.45,
  alpha = 1,
): number {
  const lines = wrapLines(ctx, s, maxWidth, weight, size);
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = color;
  let cy = y;
  for (const ln of lines) {
    fillRuns(ctx, ln, x, cy, weight, size);
    cy += size * lineHeight;
  }
  ctx.restore();
  return cy - y;
}

/** Bullet có dấu chấm tròn – xuất hiện theo stagger. */
export function bullet(
  ctx: Ctx,
  s: string,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  color: string,
  accent: string,
  alpha: number,
  slide: number,
): number {
  const bx = x + slide * -30;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(bx + 8, y - size * 0.32, 7, 0, Math.PI * 2);
  ctx.fill();
  const h = paragraph(ctx, s, bx + 32, y, maxWidth - 32, size, color, 500, 1.4, 1);
  ctx.restore();
  return Math.max(h, size * 1.4);
}

/** Thanh tiến trình tổng (dưới cùng video). */
export function progressBar(
  ctx: Ctx,
  w: number,
  h: number,
  progress: number, // 0..1 toàn video
  subjectFrac: { start: number; end: number; color: string }[],
  y: number,
) {
  const x = 48;
  const bw = w - 96;
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  rr(ctx, x, y, bw, h, h / 2);
  ctx.fill();
  const p = clamp01(progress);
  // các đoạn màu theo môn
  for (const segm of subjectFrac) {
    const sx = x + bw * segm.start;
    const sw = bw * (segm.end - segm.start);
    const visible = clamp01((p - segm.start) / Math.max(1e-6, segm.end - segm.start));
    if (visible <= 0) continue;
    ctx.save();
    rr(ctx, sx, y, sw, h, h / 2);
    ctx.clip();
    ctx.fillStyle = segm.color;
    rr(ctx, sx, y, sw * visible, h, h / 2);
    ctx.fill();
    ctx.restore();
  }
  // chấm sáng chạy theo tiến trình
  const hx = x + bw * p;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(hx, y + h / 2, h * 0.75, 0, Math.PI * 2);
  ctx.fill();
}

/** Đánh số tiến trình dạng "Câu 3 / 12". */
export function stepDots(ctx: Ctx, x: number, y: number, total: number, idx: number, color: string) {
  const r = 7;
  const gap = 26;
  for (let i = 0; i < total; i++) {
    const cur = i === idx;
    ctx.fillStyle = i < idx ? color : cur ? color : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(x + i * gap, y, cur ? r + 3 : r, 0, Math.PI * 2);
    ctx.fill();
    if (cur) {
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + i * gap, y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

/** Gạch chân vẽ dần dưới tiêu đề. */
export function underlineSweep(ctx: Ctx, x: number, y: number, w: number, p: number, color: string, h = 8) {
  ctx.fillStyle = color;
  rr(ctx, x, y, Math.max(4, w * clamp01(p)), h, h / 2);
  ctx.fill();
}

export { springEase, seg, easeOutCubic };
