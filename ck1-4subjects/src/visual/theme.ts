import type { SKRSContext2D } from '@napi-rs/canvas';
import type { SubjectPalette } from '../config.js';
import { FONTS } from '../fonts.js';

export const clamp = (v: number, lo = 0, hi = 1): number => (v < lo ? lo : v > hi ? hi : v);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);

export const easeOutExpo = (t: number): number => {
  const x = clamp(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
};

export const easeInOutSine = (t: number): number => -(Math.cos(Math.PI * clamp(t)) - 1) / 2;

export const easeOutBack = (t: number): number => {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export const springProgress = (localT: number, delay = 0, duration = 0.65): number =>
  easeOutExpo(clamp((localT - delay) / Math.max(0.05, duration)));

export const popProgress = (localT: number, delay = 0, duration = 0.55): number =>
  easeOutBack(clamp((localT - delay) / Math.max(0.05, duration)));

export function roundRectPath(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

export function drawGlassCard(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: {
    radius?: number;
    fill?: string;
    stroke?: string;
    lineWidth?: number;
    glowColor?: string;
    glowBlur?: number;
    accentTopBar?: string;
  } = {},
): void {
  const {
    radius = 20,
    fill = 'rgba(255,255,255,0.06)',
    stroke = 'rgba(255,255,255,0.16)',
    lineWidth = 1.5,
    glowColor,
    glowBlur = 24,
    accentTopBar,
  } = opts;
  ctx.save();
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = glowBlur;
  }
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  if (accentTopBar) {
    ctx.clip();
    ctx.fillStyle = accentTopBar;
    ctx.fillRect(x, y, w, 4);
  }
  ctx.restore();
}

export function drawPill(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  text: string,
  opts: {
    bg: string;
    border?: string;
    fg: string;
    fontSize?: number;
    padX?: number;
    height?: number;
    mono?: boolean;
    weight?: number;
  },
): number {
  const fontSize = opts.fontSize ?? 18;
  const height = opts.height ?? fontSize + 18;
  const padX = opts.padX ?? 16;
  const weight = opts.weight ?? 700;
  ctx.save();
  ctx.font = `${weight} ${fontSize}px ${opts.mono ? FONTS.mono : FONTS.sans}`;
  const tw = ctx.measureText(text).width;
  const w = Math.ceil(tw + padX * 2);
  roundRectPath(ctx, x, y, w, height, height / 2);
  ctx.fillStyle = opts.bg;
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.fillStyle = opts.fg;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, x + padX, y + height / 2 + 1);
  ctx.restore();
  return w;
}

export function wrapText(
  ctx: SKRSContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];
  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = words[0] ?? '';
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

export function drawWrappedText(
  ctx: SKRSContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  opts: {
    maxLines?: number;
    align?: 'left' | 'center' | 'right';
    baseline?: 'top' | 'middle' | 'alphabetic';
    color?: string;
    font?: string;
  } = {},
): number {
  ctx.save();
  if (opts.font) ctx.font = opts.font;
  if (opts.color) ctx.fillStyle = opts.color;
  ctx.textAlign = opts.align ?? 'left';
  ctx.textBaseline = opts.baseline ?? 'top';
  let lines = wrapText(ctx, text, maxWidth);
  if (opts.maxLines && lines.length > opts.maxLines) {
    lines = lines.slice(0, opts.maxLines);
    const last = lines[lines.length - 1];
    lines[lines.length - 1] = last.length > 3 ? `${last.slice(0, Math.max(1, last.length - 2))}…` : `${last}…`;
  }
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]) ctx.fillText(lines[i], x, y + i * lineHeight);
  }
  ctx.restore();
  return lines.length * lineHeight;
}

export function fitFontSize(
  ctx: SKRSContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
  startSize: number,
  minSize: number,
  family: string,
  weight = 700,
): { size: number; lines: string[] } {
  for (let size = startSize; size >= minSize; size -= 2) {
    ctx.font = `${weight} ${size}px ${family}`;
    const lines = wrapText(ctx, text, maxWidth);
    if (lines.length <= maxLines) {
      return { size, lines };
    }
  }
  ctx.font = `${weight} ${minSize}px ${family}`;
  return { size: minSize, lines: wrapText(ctx, text, maxWidth).slice(0, maxLines) };
}

export function levelColor(level: string | undefined, palette: SubjectPalette): string {
  switch (level) {
    case 'Biết':
      return palette.ok;
    case 'Hiểu':
      return palette.accent;
    case 'Vận dụng':
      return palette.warn;
    case 'Vận dụng cao':
      return palette.accent2;
    default:
      return palette.accent;
  }
}

export function formatTimeMMSS(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
