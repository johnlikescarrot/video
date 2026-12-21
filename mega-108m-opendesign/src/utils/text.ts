import type { SKRSContext2D } from '@napi-rs/canvas';

export function wrapText(
  ctx: SKRSContext2D,
  text: string,
  maxWidth: number,
  maxLines = 8
): string[] {
  const paragraphs = text.split('\n');
  const out: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      out.push('');
      continue;
    }
    let line = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = line + ' ' + words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate;
      } else {
        out.push(line);
        line = words[i];
        if (out.length >= maxLines) break;
      }
    }
    if (out.length < maxLines) out.push(line);
    if (out.length >= maxLines) break;
  }

  if (out.length === maxLines && paragraphs.join(' ').length > out.join(' ').length + 8) {
    let last = out[maxLines - 1];
    while (last.length > 3 && ctx.measureText(last + '…').width > maxWidth) {
      last = last.slice(0, -1);
    }
    out[maxLines - 1] = last.trimEnd() + '…';
  }

  return out;
}

export function drawFittedText(
  ctx: SKRSContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  maxHeight: number,
  startSize: number,
  minSize: number,
  fontFamily: string,
  weight: string | number = 600,
  lineHeightRatio = 1.32,
  maxLines = 6
): { lines: string[]; fontSize: number; endY: number } {
  let size = startSize;
  let lines: string[] = [];
  while (size >= minSize) {
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    lines = wrapText(ctx, text, maxWidth, maxLines);
    const totalH = lines.length * size * lineHeightRatio;
    const fitsWidth = lines.every((l) => ctx.measureText(l).width <= maxWidth + 2);
    if (totalH <= maxHeight && fitsWidth) break;
    size -= 2;
  }
  ctx.font = `${weight} ${Math.max(size, minSize)}px ${fontFamily}`;
  const finalSize = Math.max(size, minSize);
  const step = finalSize * lineHeightRatio;
  let curY = y;
  for (const line of lines) {
    ctx.fillText(line, x, curY);
    curY += step;
  }
  return { lines, fontSize: finalSize, endY: curY };
}

export function drawRoundRect(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function truncateToWidth(ctx: SKRSContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let s = text;
  while (s.length > 2 && ctx.measureText(s + '…').width > maxWidth) {
    s = s.slice(0, -1);
  }
  return s.trimEnd() + '…';
}
