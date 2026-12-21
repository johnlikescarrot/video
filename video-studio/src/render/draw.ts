import { C, W, H } from '../theme';
import { clamp, easeOutCubic, rand, seg, easeOutBack, spring } from '../anim';
import { F } from './fonts';

export type Ctx = ReturnType<import('@napi-rs/canvas').Canvas['getContext']>;

/** Vẽ hình chữ nhật bo góc */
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

// ---------- wrap text cache ----------
const wrapCache = new Map<string, string[]>();
export function wrapLines(ctx: Ctx, text: string, font: string, maxW: number): string[] {
  const key = `${font}|${Math.round(maxW)}|${text}`;
  const hit = wrapCache.get(key);
  if (hit) return hit;
  ctx.font = font;
  const out: string[] = [];
  for (const raw of text.split('\n')) {
    if (!raw) {
      out.push('');
      continue;
    }
    const words = raw.split(' ');
    let line = '';
    for (const wd of words) {
      const test = line ? line + ' ' + wd : wd;
      if (ctx.measureText(test).width > maxW && line) {
        out.push(line);
        line = wd;
      } else {
        line = test;
      }
    }
    if (line) out.push(line);
  }
  wrapCache.set(key, out);
  return out;
}

export function measureWrapped(
  ctx: Ctx,
  text: string,
  font: string,
  maxW: number,
  lineH: number
): number {
  return wrapLines(ctx, text, font, maxW).length * lineH;
}

/** Vẽ văn bản đã ngắt dòng; trả về y kết thúc */
export function drawWrapped(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  font: string,
  color: string,
  maxW: number,
  lineH: number,
  maxLines?: number
): number {
  ctx.font = font;
  ctx.fillStyle = color;
  let lines = wrapLines(ctx, text, font, maxW);
  if (maxLines && lines.length > maxLines) lines = lines.slice(0, maxLines);
  let yy = y;
  for (const ln of lines) {
    ctx.fillText(ln, x, yy);
    yy += lineH;
  }
  return yy;
}

/** Nhãn huy hiệu (badge) - trả về chiều rộng */
export function badge(
  ctx: Ctx,
  x: number,
  y: number,
  text: string,
  bg: string,
  fg: string,
  fontPx: number,
  padX = 10,
  h = 26
): number {
  ctx.font = F.bold(fontPx);
  const w = ctx.measureText(text).width + padX * 2;
  ctx.fillStyle = bg;
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  return w;
}

export function measureBadge(ctx: Ctx, text: string, fontPx: number, padX = 10): number {
  ctx.font = F.bold(fontPx);
  return ctx.measureText(text).width + padX * 2;
}

// ---------- nền ----------
export function drawBackground(ctx: Ctx, frame: number, accent: string) {
  // gradient dọc
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, C.bg0);
  g.addColorStop(0.55, C.bg1);
  g.addColorStop(1, C.bg2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 3 đám mây aurora trôi (đảm bảo chuyển động liên tục mọi frame)
  const blobs: [number, number, number, number, number][] = [
    [0.25, 0.3, 340, 0.011, 0.007],
    [0.75, 0.6, 400, -0.009, 0.013],
    [0.5, 0.85, 300, 0.014, -0.008],
  ];
  blobs.forEach((b, i) => {
    const cx = W * b[0] + Math.sin(frame * b[3] + i * 2.1) * 90;
    const cy = H * b[1] + Math.cos(frame * b[4] + i * 1.7) * 60;
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, b[2]);
    const col = i === 1 ? accent + '26' : i === 0 ? 'rgba(77,150,255,0.15)' : 'rgba(167,139,250,0.13)';
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(cx - b[2], cy - b[2], b[2] * 2, b[2] * 2);
  });

  // sao bay
  for (let i = 0; i < 70; i++) {
    const sx = (rand(i * 3.7) * W + frame * (0.1 + rand(i) * 0.25)) % W;
    const sy = rand(i * 9.1) * H;
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i));
    ctx.fillStyle = `rgba(255,255,255,${0.10 + tw * 0.35})`;
    const s = rand(i * 5.3) > 0.85 ? 2.5 : 1.5;
    ctx.fillRect(sx, sy, s, s);
  }
}

// ---------- header / footer ----------
export function drawHeader(ctx: Ctx, frame: number, progress: number, accent: string, leftLabel: string) {
  // thanh tiến trình toàn video
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 0, W, 5);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W * clamp(progress), 5);

  // chip môn học / nhãn
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.1);
  ctx.globalAlpha = pulse;
  badge(ctx, 24, 18, leftLabel, 'rgba(255,255,255,0.10)', C.text, 15);
  ctx.globalAlpha = 1;

  // tiêu đề bên phải
  ctx.font = F.bold(15);
  ctx.fillStyle = C.textDim;
  ctx.textAlign = 'right';
  ctx.fillText('ÔN THI CUỐI HKI 2026-2027 · ĐẠT 10 ĐIỂM', W - 24, 36);
  ctx.textAlign = 'left';
}

/** Thanh equalizer phản ứng nhạc dưới đáy màn hình */
export function drawEqualizer(ctx: Ctx, frame: number, accent: string) {
  const beat = (frame / 30) * (96 / 60); // 96 BPM
  const baseY = H - 8;
  const n = 48;
  for (let i = 0; i < n; i++) {
    const phase = beat - i * 0.035;
    const hit = Math.max(0, 1 - (phase - Math.floor(phase)) * 3.2);
    const idle = 0.35 + 0.3 * Math.sin(frame * 0.09 + i * 0.7);
    const hgt = 3 + 15 * hit * (0.5 + rand(i * 2.3) * 0.5) + 5 * idle;
    const x = 24 + i * ((W - 48) / n);
    ctx.fillStyle = i % 4 === 0 ? accent : 'rgba(255,255,255,0.30)';
    ctx.globalAlpha = 0.75;
    rr(ctx, x, baseY - hgt, (W - 48) / n - 4, hgt, 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export function drawFooter(ctx: Ctx, frame: number, label: string) {
  ctx.font = F.reg(13);
  ctx.fillStyle = 'rgba(154,166,208,0.75)';
  ctx.textAlign = 'left';
  ctx.fillText(label, 24, H - 58);
  ctx.textAlign = 'right';
  const dots = '.'.repeat(1 + (Math.floor(frame / 15) % 3));
  ctx.fillText(`đang học${dots}`, W - 24, H - 58);
  ctx.textAlign = 'left';
}

// ---------- hiệu ứng ----------
/** Bong bóng bay / mảnh giấy vụn rơi - dùng cho intro, outro, lúc lộ đáp án */
export function confetti(
  ctx: Ctx,
  frame: number,
  startFrame: number,
  count: number,
  x0: number,
  y0: number,
  spreadW: number,
  spreadH: number,
  colors: string[]
) {
  const t = (frame - startFrame) / 30;
  if (t < 0) return;
  for (let i = 0; i < count; i++) {
    const r1 = rand(i * 1.7 + 0.3);
    const r2 = rand(i * 4.1 + 1.9);
    const r3 = rand(i * 7.7 + 3.3);
    const delay = r3 * 0.5;
    const tt = t - delay;
    if (tt < 0) continue;
    const px = x0 + r1 * spreadW + Math.sin(tt * 3 + i) * 26;
    const py = y0 + r2 * spreadH * 0.25 + tt * (70 + r3 * 160);
    const rot = tt * (2 + r2 * 5);
    const size = 5 + r2 * 7;
    const alpha = clamp(1.6 - tt * 0.35, 0, 1);
    if (alpha <= 0) continue;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(px, py % (H + 80));
    ctx.rotate(rot);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(-size / 2, -size / 2, size, size * 0.62);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/** Vòng đếm ngược suy nghĩ */
export function countdownRing(ctx: Ctx, cx: number, cy: number, r: number, p: number, accent: string) {
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - clamp(p)));
  ctx.stroke();
  ctx.lineWidth = 1;
  const s = Math.ceil((1 - clamp(p)) * 10);
  ctx.font = F.bold(26);
  ctx.fillStyle = C.text;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(Math.max(0, s)), cx, cy + 2);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

/** Dấu tick xanh lá "pop" khi lộ đáp án */
export function answerStamp(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  p: number,
  answer: string
) {
  const sc = spring(clamp(p) * 1.15);
  const alpha = clamp(p * 3);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(0.6 + 0.4 * sc, 0.6 + 0.4 * sc);
  ctx.fillStyle = 'rgba(47,217,143,0.16)';
  rr(ctx, -w / 2, -h / 2, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = C.green;
  ctx.lineWidth = 2.5;
  rr(ctx, -w / 2, -h / 2, w, h, 14);
  ctx.stroke();
  // tick
  ctx.strokeStyle = C.green;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 20, 0);
  ctx.lineTo(-w / 2 + 32, 13);
  ctx.lineTo(-w / 2 + 54, -15);
  ctx.stroke();
  ctx.lineCap = 'butt';
  ctx.font = F.bold(Math.min(21, h - 18));
  ctx.fillStyle = C.green;
  ctx.fillText(answer, -w / 2 + 70, 8);
  ctx.restore();
  ctx.globalAlpha = 1;
}

/** Tia sáng xoay cho đại diện "10 điểm" */
export function rays(ctx: Ctx, cx: number, cy: number, r: number, frame: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(frame * 0.006);
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r, -9);
    ctx.lineTo(r * 1.55, 0);
    ctx.lineTo(r, 9);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

export { easeOutCubic, easeOutBack, seg, clamp, rand };
