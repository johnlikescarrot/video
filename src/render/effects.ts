/** Các hiệu ứng hoạt hình dùng chung - luôn luôn chuyển động (animation every frame). */
import { WIDTH as W, HEIGHT as H, SubjectId } from '../config';
import { font, fillRoundRect, strokeRoundRect, PALETTE, SUBJECT_STYLE } from './theme';

/* ---------------- Phân tử nền (particle field) ---------------- */

export interface Particle {
  x: number; y: number; r: number; vx: number; vy: number; a: number; hue: string;
}

export function makeParticles(n: number, seed = 7): Particle[] {
  const ps: Particle[] = [];
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const colors = ['#ffffff', '#ffd166', '#8ecae6', '#ff8fa3', '#a78bfa'];
  for (let i = 0; i < n; i++) {
    ps.push({
      x: rnd() * W, y: rnd() * H, r: 1 + rnd() * 2.6,
      vx: (rnd() - 0.5) * 18, vy: -6 - rnd() * 16,
      a: 0.15 + rnd() * 0.5, hue: colors[i % colors.length],
    });
  }
  return ps;
}

export function drawParticles(ctx: CanvasRenderingContext2D, ps: Particle[], t: number): void {
  for (const p of ps) {
    const x = ((p.x + p.vx * t) % (W + 40) + W + 40) % (W + 40) - 20;
    const y = ((p.y + p.vy * t) % (H + 40) + H + 40) % (H + 40) - 20;
    const tw = 0.6 + 0.4 * Math.sin(t * 2 + p.x);
    ctx.globalAlpha = p.a * tw;
    ctx.fillStyle = p.hue;
    ctx.beginPath();
    ctx.arc(x, y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/* ---------------- Nền gradient động ---------------- */

export function drawBackground(ctx: CanvasRenderingContext2D, t: number, accent: string): void {
  const shift = Math.sin(t * 0.15) * 0.06;
  const g = ctx.createLinearGradient(0, 0, W, H + Math.sin(t * 0.3) * 60);
  g.addColorStop(0, PALETTE.bgTop);
  g.addColorStop(0.5 + shift, PALETTE.bgBottom);
  g.addColorStop(1, '#0a1120');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Quầng sáng chủ đề di chuyển chậm
  const gx = W * (0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.12)));
  const gy = H * (0.3 + 0.2 * Math.sin(t * 0.09 + 2));
  const rg = ctx.createRadialGradient(gx, gy, 40, gx, gy, 520);
  rg.addColorStop(0, accent + '30');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  // Lưới parallax nhẹ
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  const step = 64;
  const off = (t * 12) % step;
  ctx.beginPath();
  for (let x = -off; x < W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = -off; y < H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();
}

/* ---------------- Dạng hình trôi nổi ---------------- */

export function drawFloatingShapes(ctx: CanvasRenderingContext2D, t: number, accent: string): void {
  const shapes = [
    { x: 90, y: 620, s: 26, k: 0, sp: 1.1 },
    { x: 1180, y: 120, s: 30, k: 1, sp: 0.8 },
    { x: 1120, y: 640, s: 22, k: 2, sp: 1.4 },
    { x: 140, y: 130, s: 20, k: 1, sp: 1.7 },
  ];
  ctx.save();
  for (const sh of shapes) {
    const dy = Math.sin(t * sh.sp + sh.x) * 14;
    const rot = t * sh.sp * 0.5 + sh.x;
    ctx.save();
    ctx.translate(sh.x, sh.y + dy);
    ctx.rotate(rot);
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = accent;
    ctx.fillStyle = accent + '22';
    ctx.lineWidth = 3;
    if (sh.k === 0) { ctx.beginPath(); ctx.rect(-sh.s, -sh.s, sh.s * 2, sh.s * 2); ctx.fill(); ctx.stroke(); }
    else if (sh.k === 1) { ctx.beginPath(); ctx.arc(0, 0, sh.s, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    else {
      ctx.beginPath();
      ctx.moveTo(0, -sh.s); ctx.lineTo(sh.s, sh.s); ctx.lineTo(-sh.s, sh.s); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

/* ---------------- Biểu tượng môn học động ---------------- */

export function drawSubjectIcon(ctx: CanvasRenderingContext2D, subject: SubjectId, x: number, y: number, t: number, size = 44): void {
  const st = SUBJECT_STYLE[subject];
  ctx.save();
  ctx.translate(x, y);
  const bounce = Math.sin(t * 2.4) * 5;
  ctx.translate(0, bounce);
  ctx.strokeStyle = st.accent;
  ctx.fillStyle = st.accent + '26';
  ctx.lineWidth = 3;
  if (subject === 'toan') {
    ctx.rotate(Math.sin(t * 0.9) * 0.18);
    // thước kẻ tam giác
    ctx.beginPath();
    ctx.moveTo(-size * 0.7, size * 0.6); ctx.lineTo(size * 0.7, size * 0.6); ctx.lineTo(-size * 0.7, -size * 0.6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    for (let i = 1; i <= 3; i++) {
      const px = -size * 0.7 + (size * 1.4 * i) / 4;
      ctx.moveTo(px, size * 0.6); ctx.lineTo(px, size * 0.6 - (i % 2 ? 10 : 16));
    }
    ctx.stroke();
    ctx.font = font(size * 0.5, true);
    ctx.fillStyle = st.accent;
    ctx.fillText('π', size * 0.05, -size * 0.15 + Math.sin(t * 3) * 3);
  } else if (subject === 'vly') {
    //原子 atom orbit
    ctx.save();
    ctx.rotate(t * 0.7);
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.75, size * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = st.accent;
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    // electron
    const ea = t * 3;
    ctx.beginPath(); ctx.arc(Math.cos(ea) * size * 0.7, Math.sin(ea) * size * 0.3, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff'; ctx.fill();
  } else if (subject === 'van') {
    // cuốn sách lật trang
    const open = 0.5 + 0.5 * Math.sin(t * 1.6);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.5);
    ctx.quadraticCurveTo(-size * 0.9, -size * 0.65, -size * 0.85, size * 0.5);
    ctx.lineTo(0, size * 0.35);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.5);
    ctx.quadraticCurveTo(size * 0.9 * open, -size * 0.65, size * 0.85, size * 0.5);
    ctx.lineTo(0, size * 0.35);
    ctx.closePath();
    ctx.fillStyle = st.accent + (open > 0.7 ? '44' : '26');
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -size * 0.5); ctx.lineTo(0, size * 0.35); ctx.stroke();
  } else {
    // ABC nhảy nhót
    ctx.font = font(size * 0.72, true);
    ctx.fillStyle = st.accent;
    const letters = ['A', 'b', 'C'];
    let lx = -size * 0.55;
    for (let i = 0; i < 3; i++) {
      const by = Math.sin(t * 3.2 + i * 1.3) * 7;
      ctx.fillText(letters[i], lx, by);
      lx += ctx.measureText(letters[i]).width + 8;
    }
  }
  ctx.restore();
}

/* ---------------- Vòng đếm ngược ---------------- */

export function drawCountdown(
  ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number,
  progress: number, t: number,
): void {
  // vòng ngoài xoay
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 1.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 10]);
  ctx.beginPath(); ctx.arc(0, 0, r + 14, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // vòng tiến trình
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  const col = progress < 0.34 ? '#2dd4a7' : progress < 0.67 ? '#ffd166' : '#ff6b6b';
  ctx.strokeStyle = col;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - progress));
  ctx.stroke();
  ctx.lineCap = 'butt';

  const remain = Math.max(1, Math.ceil((1 - progress) * 10));
  const pulse = 1 + 0.06 * Math.sin(t * 8);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold ${Math.round(52 * pulse)}px "DejaVu Sans"`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(remain), cx, cy - 4);
  ctx.font = font(17, true);
  ctx.fillStyle = col;
  ctx.fillText('SUY NGHĨ', cx, cy + 34);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

/* ---------------- Pháo hoa khi lộ đáp án ---------------- */

export interface Confetti {
  x: number; y: number; vx: number; vy: number; rot: number; vr: number; color: string; life: number;
}

export function burstConfetti(cx: number, cy: number, n: number, colors: string[], seed = 3): Confetti[] {
  let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const out: Confetti[] = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const sp = 120 + rnd() * 340;
    out.push({
      x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 140,
      rot: rnd() * 6.3, vr: (rnd() - 0.5) * 10,
      color: colors[i % colors.length], life: 0,
    });
  }
  return out;
}

export function drawConfetti(ctx: CanvasRenderingContext2D, cs: Confetti[], dt: number): void {
  for (const c of cs) {
    c.life += dt;
    c.vy += 520 * dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.rot += c.vr * dt;
    const a = Math.max(0, 1 - c.life / 2.2);
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.fillStyle = c.color;
    ctx.fillRect(-5, -3, 10, 6);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/* ---------------- Header + footer chung ---------------- */

export function drawHeader(
  ctx: CanvasRenderingContext2D,
  subject: SubjectId, title: string, right: string, t: number,
): void {
  const st = SUBJECT_STYLE[subject];
  // thanh trên
  fillRoundRect(ctx, 32, 22, W - 64, 56, 18, 'rgba(0,0,0,0.42)');
  strokeRoundRect(ctx, 32, 22, W - 64, 56, 18, st.accent + '66', 2);

  drawSubjectIcon(ctx, subject, 66, 50, t, 26);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.font = font(24, true);
  ctx.fillStyle = st.accent;
  ctx.fillText(st.short, 96, 58);

  ctx.font = font(22, true);
  ctx.fillStyle = PALETTE.text;
  ctx.fillText(title, 96 + ctx.measureText(st.short).width + 40, 58);

  ctx.font = font(20, true);
  ctx.fillStyle = PALETTE.textDim;
  ctx.textAlign = 'right';
  ctx.fillText(right, W - 56, 58);
  ctx.textAlign = 'left';
}

export function drawFooterProgress(ctx: CanvasRenderingContext2D, overall: number, sub: number): void {
  const y = H - 26;
  fillRoundRect(ctx, 32, y, W - 64, 12, 6, 'rgba(255,255,255,0.10)');
  const w = (W - 64) * Math.min(1, Math.max(0, overall));
  if (w > 4) {
    const g = ctx.createLinearGradient(32, 0, W - 32, 0);
    g.addColorStop(0, '#ffd166');
    g.addColorStop(1, '#2dd4a7');
    fillRoundRect(ctx, 32, y, w, 12, 6, g);
  }
  // chấm sáng chạy
  const px = 32 + w;
  ctx.fillStyle = '#ffffffcc';
  ctx.beginPath(); ctx.arc(px, y + 6, 5, 0, Math.PI * 2); ctx.fill();
}

/* ---------------- Chuyển cảnh wipe ---------------- */

/** Chuyển cảnh wipe: dải chéo quét từ trái sang phải để lộ cảnh mới.
 *  p = 1 → đang che kín; p = 0 → đã quét xong (không vẽ gì). */
export function drawWipe(ctx: CanvasRenderingContext2D, p: number, color: string): void {
  const r = 1 - Math.max(0, Math.min(1, p)); // tiến độ quét 0→1
  if (r >= 1) return;
  const bands = 6;
  const bw = W / bands;
  const maxDelay = 0.25;
  for (let i = 0; i < bands; i++) {
    const delay = (i / (bands - 1)) * maxDelay;
    const lp = Math.max(0, Math.min(1, (r - delay) / (1 - maxDelay)));
    if (lp >= 1) continue;
    // ban đầu các dải phủ kín màn hình (x = i*bw), trôi sang phải ra khỏi khung
    const x = i * bw + (W + bw) * lp;
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = color;
    ctx.save();
    ctx.translate(x, 0);
    ctx.transform(1, 0, -0.25, 1, 0, 0);
    ctx.fillRect(0, -40, bw + 2, H + 80);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
