/** Bảng màu, font và các helper vẽ cơ bản. */
import { FONT, SubjectId, WIDTH } from '../config';

export const PALETTE = {
  bgTop: '#0b1324',
  bgBottom: '#16213e',
  card: 'rgba(13, 27, 42, 0.86)',
  cardLight: 'rgba(255,255,255,0.06)',
  text: '#f1faee',
  textDim: '#a8b2d1',
  accent: '#ffd166',
  good: '#2dd4a7',
  bad: '#ff6b6b',
  warn: '#ffb703',
} as const;

export const SUBJECT_STYLE: Record<SubjectId, {
  name: string; short: string; accent: string; accent2: string; glow: string; emoji: string;
}> = {
  van: { name: 'Ngữ Văn 10', short: 'VĂN', accent: '#ff4d6d', accent2: '#ff8fa3', glow: '#ff4d6d33', emoji: '📖' },
  toan: { name: 'Toán 10 - KNTT', short: 'TOÁN', accent: '#ffb703', accent2: '#ffd166', glow: '#ffb70333', emoji: '📐' },
  vly: { name: 'Vật lí 10', short: 'VẬT LÍ', accent: '#22d3ee', accent2: '#67e8f9', glow: '#22d3ee33', emoji: '⚛️' },
  anh: { name: 'Tiếng Anh 10', short: 'ANH', accent: '#a78bfa', accent2: '#c4b5fd', glow: '#a78bfa33', emoji: '🇬🇧' },
};

export const LEVEL_COLOR: Record<string, string> = {
  'Nhận biết': '#2dd4a7',
  'Thông hiểu': '#ffd166',
  'Vận dụng': '#ff8c42',
  'Vận dụng cao': '#ff4d6d',
};

export function font(size: number, bold = false): string {
  return `${bold ? 'bold ' : ''}${size}px "${FONT}"`;
}

/** Bọc text theo chiều rộng, trả về mảng dòng. */
export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const trial = cur ? cur + ' ' + w : w;
    if (ctx.measureText(trial).width <= maxWidth || !cur) {
      cur = trial;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number,
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient,
): void {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number, stroke: string, lw = 2,
): void {
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

/** Hiển thị một phần chuỗi theo tiến độ (typewriter). Dùng code unit an toàn cho tiếng Việt NFC. */
export function revealText(text: string, progress: number): string {
  if (progress >= 1) return text;
  if (progress <= 0) return '';
  const n = Math.floor(text.length * progress);
  return text.slice(0, n);
}

/** Vẽ mũi tên_vectơ phía trên chữ (AB⃗). */
export function drawOverArrow(
  ctx: CanvasRenderingContext2D,
  text: string, x: number, y: number, size: number, color: string,
): number {
  ctx.font = font(size, true);
  const w = ctx.measureText(text).width;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  const ay = y - size * 0.92;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.07);
  ctx.beginPath();
  ctx.moveTo(x, ay);
  ctx.lineTo(x + w, ay);
  ctx.lineTo(x + w - size * 0.22, ay - size * 0.14);
  ctx.moveTo(x + w, ay);
  ctx.lineTo(x + w - size * 0.22, ay + size * 0.14);
  ctx.stroke();
  return w;
}

export function chip(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, text: string, bg: string, fg: string, size = 20, padX = 14, h = 34,
): number {
  ctx.font = font(size, true);
  const w = ctx.measureText(text).width + padX * 2;
  fillRoundRect(ctx, x, y, w, h, h / 2, bg);
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  return w;
}

export const W = WIDTH;
