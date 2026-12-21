/**
 * Thư viện vẽ vector dùng chung (canvas 2D): icon môn học, hạt bay, sao lấp lánh,
 * mũi tên lò xo, dấu tick, con dấu "Đúng/Sai", thước đo, đồng hồ.
 */
import {createCanvas, type SKRSContext2D} from '@napi-rs/canvas';

type CanvasGradient = ReturnType<SKRSContext2D['createLinearGradient']>;
type CanvasTextAlign = 'left' | 'right' | 'center' | 'start' | 'end';
type CanvasTextAlign = 'left' | 'right' | 'center' | 'start' | 'end';
import {COLORS, EASE, clamp, ease, lerp, prog, type SubjectId, THEME} from './tokens.js';

export type Ctx = SKRSContext2D;

export function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRound(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRound(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, stroke: string, lw = 2) {
  roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

/** Vẽ icon môn học (vector, kích thước size px, tâm cx,cy) */
export function drawSubjectIcon(ctx: Ctx, id: SubjectId, cx: number, cy: number, size: number, t: number, color?: string) {
  const th = THEME[id];
  const c = color ?? th.primary;
  const s = size / 100;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = c;
  ctx.fillStyle = c;
  ctx.lineWidth = 7;
  switch (th.icon) {
    case 'sigma': {
      // khối Sigma vẽ nét (stroke) + dấu ∫ phụ trợ
      const pts: [number, number][] = [[-38, -34], [38, -34], [0, 2], [38, 38], [-38, 38]];
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(0, 0, 46, t * 2, t * 2 + 1.2);
      ctx.stroke();
      break;
    }
    case 'atom': {
      for (let k = 0; k < 3; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI) / 3 + t * 0.6);
        ctx.beginPath();
        ctx.ellipse(0, 0, 44, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'feather': {
      // ngòi bút + nét chữ
      ctx.beginPath();
      ctx.moveTo(-36, 36);
      ctx.quadraticCurveTo(-10, -30, 36, -36);
      ctx.quadraticCurveTo(26, 16, -36, 36);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-36, 36);
      ctx.lineTo(18, -18);
      ctx.stroke();
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(-44, 44);
      ctx.quadraticCurveTo(0, 36, 44, 42);
      ctx.stroke();
      break;
    }
    case 'globe': {
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-42, 0);
      ctx.lineTo(42, 0);
      ctx.stroke();
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.ellipse(0, -20, 38, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 20, 38, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'star': {
      ctx.beginPath();
      for (let k = 0; k <= 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5 + t * 0.3;
        const rr = k % 2 === 0 ? 44 : 19;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

/** Hạt sao bay chậm (nền sống động mỗi giây) */
export function drawStarfield(
  ctx: Ctx,
  t: number,
  w: number,
  h: number,
  opts: {count?: number; seed?: number; color?: string; speed?: number; alpha?: number} = {},
) {
  const {count = 90, seed = 1, color = '#cfe8ff', speed = 1, alpha = 0.6} = opts;
  ctx.save();
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < count; i++) {
    let x = rnd() * w;
    let y = rnd() * h;
    const r = 0.8 + rnd() * 2.6;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + rnd() * 1.8) + i));
    x = (x + t * (6 + rnd() * 26) * speed) % (w + 40);
    y = (y + Math.sin(t * 0.5 + i) * 8) % (h + 40);
    ctx.globalAlpha = alpha * tw;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x - 20, y - 20, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Vẽ dòng chữ (tự xuống dòng theo width), có thể highlight 1 đoạn. Trả về chiều cao đã dùng. */
export function drawWrapped(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 99,
): {height: number; lines: string[]} {
  const paragraphs = text.split('\n');
  const lines: string[] = [];
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = '';
    for (const wdt of words) {
      const test = line ? line + ' ' + wdt : wdt;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = wdt;
      } else line = test;
    }
    lines.push(line);
  }
  const used = lines.slice(0, maxLines);
  let yy = y;
  for (const l of used) {
    ctx.fillText(l, x, yy);
    yy += lineHeight;
  }
  return {height: used.length * lineHeight, lines: used};
}

/** Chia text thành các từ có vị trí để hiện dần từng chữ (typewriter / word reveal) */
export function layoutWords(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 99,
): {word: string; x: number; y: number; w: number; line: number}[] {
  const out: {word: string; x: number; y: number; w: number; line: number}[] = [];
  const paragraphs = text.split('\n');
  let yy = y;
  let lineIdx = 0;
  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    let line: string[] = [];
    let lineW = 0;
    const flush = () => {
      if (!line.length) return;
      let cx = x;
      for (const wdt of line) {
        const w = ctx.measureText(wdt).width;
        out.push({word: wdt, x: cx, y: yy, w, line: lineIdx});
        cx += w + ctx.measureText(' ').width;
      }
      line = [];
      lineW = 0;
      yy += lineHeight;
      lineIdx++;
    };
    for (const wdt of words) {
      const w = ctx.measureText(wdt).width;
      const sp = line.length ? ctx.measureText(' ').width : 0;
      if (lineW + sp + w > maxWidth && line.length) flush();
      if (lineIdx >= maxLines) break;
      line.push(wdt);
      lineW += sp + w;
    }
    flush();
    if (lineIdx >= maxLines) break;
  }
  return out.slice(0, 100000);
}

/** Vòng tròn tiến độ */
export function drawRing(ctx: Ctx, cx: number, cy: number, r: number, lw: number, p: number, color: string, track = 'rgba(255,255,255,0.14)') {
  ctx.save();
  ctx.lineWidth = lw;
  ctx.strokeStyle = track;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  if (p > 0.001) {
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(p));
    ctx.stroke();
  }
  ctx.restore();
}

/** Dấu tick vẽ nét */
export function drawCheck(ctx: Ctx, cx: number, cy: number, size: number, p: number, color = COLORS.success) {
  const k = ease(p, 0, 1, EASE.outCubic);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.16;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const x0 = cx - size * 0.5;
  const y0 = cy + size * 0.02;
  const x1 = cx - size * 0.12;
  const y1 = cy + size * 0.38;
  const x2 = cx + size * 0.55;
  const y2 = cy - size * 0.4;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  const p1 = clamp(k * 2.2);
  ctx.lineTo(lerp(x0, x1, p1), lerp(y0, y1, p1));
  if (k > 0.45) {
    const p2 = clamp((k - 0.45) / 0.55);
    ctx.lineTo(lerp(x1, x2, p2), lerp(y1, y2, p2));
  }
  ctx.stroke();
  ctx.restore();
}

/** Dấu X */
export function drawCross(ctx: Ctx, cx: number, cy: number, size: number, p: number, color = COLORS.danger) {
  const k = ease(p, 0, 1, EASE.outCubic);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.16;
  ctx.lineCap = 'round';
  const h = size * 0.4;
  ctx.beginPath();
  ctx.moveTo(cx - h, cy - h);
  ctx.lineTo(lerp(cx - h, cx + h, clamp(k * 2)), lerp(cy - h, cy + h, clamp(k * 2)));
  if (k > 0.5) {
    const k2 = (k - 0.5) * 2;
    ctx.moveTo(cx + h, cy - h);
    ctx.lineTo(lerp(cx + h, cx - h, k2), lerp(cy - h, cy + h, k2));
  }
  ctx.stroke();
  ctx.restore();
}

/** Pháo giấy bắn khi công bố đáp án */
export function drawConfetti(ctx: Ctx, cx: number, cy: number, t: number, t0: number, seed = 1) {
  const dt = t - t0;
  if (dt < 0 || dt > 2.4) return;
  ctx.save();
  let s = seed * 7919 + 17;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cols = ['#fbbf24', '#38bdf8', '#22c55e', '#f472b6', '#a78bfa', '#fb923c'];
  for (let i = 0; i < 70; i++) {
    const ang = rnd() * Math.PI * 2;
    const sp = 160 + rnd() * 520;
    const x = cx + Math.cos(ang) * sp * dt;
    const y = cy + Math.sin(ang) * sp * dt + 420 * dt * dt;
    const sz = 6 + rnd() * 10;
    const rot = rnd() * 6.28 + dt * (4 + rnd() * 8);
    ctx.globalAlpha = clamp(1 - dt / 2.4) * 0.95;
    ctx.fillStyle = cols[i % cols.length];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(dt * 6 + i)));
    ctx.fillRect(-sz / 2, -sz / 2, sz, sz * 0.7);
    ctx.restore();
  }
  ctx.restore();
}

/** Vẽ nền gradient động có blob + lưới chấm */
export function drawBackdrop(ctx: Ctx, w: number, h: number, a: string, b: string, c: string, t: number, tSeed = 0) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, a);
  g.addColorStop(0.55, b);
  g.addColorStop(1, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // blob sáng di chuyển
  const blobs = 3;
  for (let i = 0; i < blobs; i++) {
    const bx = w * (0.25 + 0.25 * i) + Math.sin(t * 0.22 + i * 2.1 + tSeed) * w * 0.12;
    const by = h * (0.3 + 0.2 * i) + Math.cos(t * 0.18 + i * 1.3 + tSeed) * h * 0.18;
    const rr = 520 + 120 * Math.sin(t * 0.3 + i);
    const rg = ctx.createRadialGradient(bx, by, 10, bx, by, rr);
    rg.addColorStop(0, i === 0 ? 'rgba(255,255,255,0.10)' : i === 1 ? 'rgba(120,200,255,0.12)' : 'rgba(255,190,120,0.10)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }
  // lưới chấm nhạt
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = '#ffffff';
  const step = 64;
  const off = (t * 6) % step;
  for (let x = -step + off; x < w + step; x += step) {
    for (let y = -step + (off * 0.5) % step; y < h + step; y += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Vẽ gradient text */
export function gradientText(ctx: Ctx, text: string, x: number, y: number, c1: string, c2: string, align: CanvasTextAlign = 'left') {
  const g = ctx.createLinearGradient(x - (align === 'center' ? 400 : 0), y - 80, x + (align === 'center' ? 400 : 600), y + 20);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.textAlign = 'left';
}

/** Tạo canvas phụ (để cache ảnh tĩnh) */
export function makeCanvas(w: number, h: number) {
  const c = createCanvas(w, h);
  return {canvas: c, ctx: c.getContext('2d')};
}

/** Glow text (vẽ nhiều lớp mờ) */
export function glowText(ctx: Ctx, text: string, x: number, y: number, color: string, blur = 18) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  ctx.fillText(text, x, y);
  ctx.restore();
}

/** Vẽ chấm lượng giác trên đường tròn đơn vị (minh hoạ góc) */
export function drawUnitCircle(ctx: Ctx, cx: number, cy: number, r: number, deg: number, t: number, color: string) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - r * 1.25, cy);
  ctx.lineTo(cx + r * 1.25, cy);
  ctx.moveTo(cx, cy - r * 1.25);
  ctx.lineTo(cx, cy + r * 1.25);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.stroke();
  const rad = (-deg * Math.PI) / 180;
  const px = cx + Math.cos(rad) * r;
  const py = cy + Math.sin(rad) * r;
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.32, 0, -rad, true);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(px, py, 10 + Math.sin(t * 5) * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.lineTo(px, cy);
  ctx.stroke();
  ctx.restore();
  return {cos: Math.cos(rad), sin: Math.sin(rad)};
}

export {prog, ease, lerp, clamp};
