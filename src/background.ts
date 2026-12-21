// Nền sân khấu hoạt hình: gradient đổi màu, quả cầu ánh sáng trôi, lưới nhịp,
// particle lấp lánh – đảm bảo MỌI GIÂY đều có chuyển động.
import { clamp01, easeOutCubic } from './anim';
import { rr, type Ctx } from './draw';
import { theme } from './theme';

type Particle = {
  x: number; y: number; r: number; vx: number; vy: number;
  phase: number; kind: 0 | 1 | 2; hue: string;
};

const N = 110;
const parts: Particle[] = [];
let seeded = false;

function seed(color: string) {
  if (seeded) return;
  seeded = true;
  let s = 42;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < N; i++) {
    parts.push({
      x: rnd() * 1920,
      y: rnd() * 1080,
      r: 1.5 + rnd() * 4,
      vx: (rnd() - 0.5) * 14,
      vy: -6 - rnd() * 16,
      phase: rnd() * Math.PI * 2,
      kind: (i % 3) as 0 | 1 | 2,
      hue: color,
    });
  }
}

export function drawBackground(ctx: Ctx, t: number, accent: string, w = 1920, h = 1080) {
  seed(accent);

  // 1) NGradient dọc đổi nhẹ theo thời gian
  const g = ctx.createLinearGradient(0, 0, 0, h);
  const shift = 0.5 + 0.5 * Math.sin(t * 0.05);
  g.addColorStop(0, mix(theme.stageTop, accent, 0.05 + 0.05 * shift));
  g.addColorStop(0.55, theme.stageTop);
  g.addColorStop(1, mix(theme.stageBottom, accent, 0.08 * (1 - shift)));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // 2) 3 quả cầu ánh sáng trôi theo quỹ đạo Lissajous
  const orbs: [number, number, number][] = [
    [0.25, 0.3, 460],
    [0.75, 0.65, 520],
    [0.5, 0.85, 380],
  ];
  orbs.forEach(([ox, oy, rad], i) => {
    const px = w * ox + Math.sin(t * (0.11 + i * 0.03) + i * 2.1) * 260;
    const py = h * oy + Math.cos(t * (0.09 + i * 0.04) + i * 1.4) * 170;
    const rg = ctx.createRadialGradient(px, py, 0, px, py, rad);
    const a = 0.16 + 0.07 * Math.sin(t * 0.4 + i);
    rg.addColorStop(0, rgba(accent, a));
    rg.addColorStop(1, rgba(accent, 0));
    ctx.fillStyle = rg;
    ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  });

  // 3) Lưới chéo trượt chậm
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  const step = 72;
  const off = (t * 9) % step;
  ctx.beginPath();
  for (let x = -h + off; x < w + h; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x - h, h);
  }
  ctx.stroke();
  ctx.restore();

  // 4) Particle trôi & lấp lánh
  for (const p of parts) {
    const x = ((p.x + p.vx * t) % (w + 80) + w + 80) % (w + 80) - 40;
    const y = ((p.y + p.vy * t) % (h + 80) + h + 80) % (h + 80) - 40;
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
    ctx.globalAlpha = tw * 0.7;
    if (p.kind === 0) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 1) {
      ctx.strokeStyle = p.hue;
      ctx.lineWidth = 2.5;
      const s = p.r * 2.6;
      ctx.beginPath();
      ctx.moveTo(x - s, y); ctx.lineTo(x + s, y);
      ctx.moveTo(x, y - s); ctx.lineTo(x, y + s);
      ctx.stroke();
    } else {
      ctx.fillStyle = theme.warn;
      drawStar(ctx, x, y, p.r * 2.2, 4);
    }
  }
  ctx.globalAlpha = 1;

  // 5) Vignette
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
}

function drawStar(ctx: Ctx, x: number, y: number, r: number, points: number) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.4;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/** Vệt sáng (shine) quét qua card – hiệu ứng "mỗi giây có hoạt hình". */
export function shineSweep(ctx: Ctx, x: number, y: number, w: number, h: number, t: number, phase = 0) {
  const cyc = (t * 0.35 + phase) % 3;
  if (cyc > 1) return;
  const p = easeOutCubic(cyc);
  ctx.save();
  rr(ctx, x, y, w, h, theme.radius.lg);
  ctx.clip();
  const sx = x - 260 + p * (w + 520);
  const g = ctx.createLinearGradient(sx, y, sx + 220, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

export function hexToRgb(hex: string): [number, number, number] {
  const m = hex.replace('#', '');
  const v = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}

export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const k = clamp01(t);
  return `rgb(${Math.round(r1 + (r2 - r1) * k)},${Math.round(g1 + (g2 - g1) * k)},${Math.round(b1 + (b2 - b1) * k)})`;
}

export function rgba(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${clamp01(a)})`;
}
