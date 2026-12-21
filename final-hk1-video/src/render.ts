// Engine render video bang TypeScript + @napi-rs/canvas:
// Ve tung frame 1280x720 (hoat hinh moi giay: hat bay, linh vat nhay, vong dem nguoc,
// phao giay khi chot dap an, so do tu ve) roi bom raw frame vao ffmpeg -> MP4.
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync, spawn } from 'child_process';
import { createCanvas, registerFontFromPath, Canvas } from '@napi-rs/canvas';
import { Scene, Part } from './types';
import { ALL_SCENES, chunkScenes } from './manifest';
import { writeMusicWav } from './music';

const W = 1280, H = 720;
let FPS = 30;

// ---------- Font ----------
function registerFonts() {
  const dir = path.join(__dirname, '..', 'assets', 'fonts');
  const reg = (f: string, family: string) => {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) { try { registerFontFromPath(p, family); } catch { /* bo qua */ } }
  };
  reg('BeVietnamPro-Regular.ttf', 'BeVietnam');
  reg('BeVietnamPro-Medium.ttf', 'BeVietnam');
  reg('BeVietnamPro-SemiBold.ttf', 'BeVietnam');
  reg('BeVietnamPro-Bold.ttf', 'BeVietnam');
  reg('BeVietnamPro-ExtraBold.ttf', 'BeVietnam');
  reg('NotoSansSymbols2-Regular.ttf', 'NotoSymbols2');
  // Du phong he thong (GitHub Actions se cai fonts-noto-core)
  for (const p of ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']) {
    if (fs.existsSync(p)) { try { registerFontFromPath(p, 'DejaVu Sans'); } catch { /* ignore */ } }
  }
}
const FONT_STACK = 'BeVietnam, NotoSymbols2, DejaVu Sans, sans-serif';
const F = (weight: string, size: number) => `${weight} ${size}px ${FONT_STACK}`;
type Ctx = ReturnType<Canvas['getContext']>;

// ---------- Tien ich ----------
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeOutBack = (v: number) => { const c = 1.70158, u = clamp01(v) - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
function hashSeed(s: string): number { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function mulberry(seed: number) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function rr(ctx: any, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const measureCache = new Map<string, number>();
function textW(ctx: any, text: string, font: string): number {
  const k = font + '||' + text;
  const hit = measureCache.get(k);
  if (hit !== undefined) return hit;
  ctx.font = font;
  const w = ctx.measureText(text).width;
  measureCache.set(k, w);
  return w;
}

function wrap(ctx: any, text: string, font: string, maxW: number, maxLines = 10): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  let rest: string[] = [];
  for (let wi = 0; wi < words.length; wi++) {
    const word = words[wi];
    const test = cur ? cur + ' ' + word : word;
    if (textW(ctx, test, font) <= maxW || !cur) { cur = test; continue; }
    lines.push(cur);
    cur = word;
    if (lines.length >= maxLines) { rest = words.slice(wi); break; }
  }
  if (rest.length) {
    // Gop phan con lai vao dong cuoi va cat gon bang dau cham lung neu qua rong
    let last = (lines[lines.length - 1] + ' ' + rest.join(' ')).trim();
    while (last.length > 4 && textW(ctx, last + ' …', font) > maxW) {
      const sp = last.lastIndexOf(' ');
      if (sp < 0) break;
      last = last.slice(0, sp);
    }
    lines[lines.length - 1] = last + ' …';
    return lines;
  }
  if (cur) lines.push(cur);
  return lines;
}

function fitSize(ctx: any, text: string, start: number, weight: string, maxW: number, min = 14): number {
  let s = start;
  while (s > min && textW(ctx, text, F(weight, s)) > maxW) s -= 2;
  return s;
}

function drawLines(ctx: any, lines: string[], x: number, y: number, lh: number, color: string, align: CanvasTextAlign = 'left', font?: string) {
  if (font) ctx.font = font;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'top';
  lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lh));
}

function mix(hexA: string, hexB: string, t: number): string {
  const p = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const a = p(hexA), b = p(hexB);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
}

// ---------- Nen tinh (cache theo canh) ----------
const bgCache = new Map<string, Canvas>();
function bgFor(scene: Scene): Canvas {
  const hit = bgCache.get(scene.id);
  if (hit) return hit;
  const c = createCanvas(W, H);
  const x: any = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0b1026'); g.addColorStop(0.55, '#141b38'); g.addColorStop(1, '#0a0f22');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rnd = mulberry(hashSeed(scene.id));
  // Vong tron mem mau chu dao
  for (let i = 0; i < 5; i++) {
    const cx = rnd() * W, cy = rnd() * H, r = 140 + rnd() * 300;
    const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    const col = i % 2 ? scene.accent2 : scene.accent;
    rg.addColorStop(0, col + '2e'); rg.addColorStop(1, col + '00');
    x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
  }
  // Cham trang sao
  x.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 70; i++) { x.globalAlpha = 0.12 + rnd() * 0.3; x.beginPath(); x.arc(rnd() * W, rnd() * H, rnd() * 1.8 + 0.4, 0, Math.PI * 2); x.fill(); }
  x.globalAlpha = 1;
  // Duong vien tren
  const lg = x.createLinearGradient(0, 0, W, 0);
  lg.addColorStop(0, scene.accent); lg.addColorStop(1, scene.accent2);
  x.fillStyle = lg; x.fillRect(0, 0, W, 5);
  bgCache.set(scene.id, c);
  return c;
}

// ---------- Hat bay (chuyen dong moi frame) ----------
function drawParticles(ctx: any, scene: Scene, t: number) {
  const rnd = mulberry(hashSeed(scene.id + ':p'));
  const seeds = Array.from({ length: 44 }, () => ({ x: rnd() * W, y: rnd() * H, sp: 6 + rnd() * 22, ph: rnd() * Math.PI * 2, r: 1 + rnd() * 2.6, c: rnd() > 0.5 ? scene.accent : scene.accent2 }));
  ctx.save();
  for (const s of seeds) {
    const x = ((s.x + t * s.sp) % (W + 20)) - 10;
    const y = s.y + Math.sin(t * 1.4 + s.ph) * 10;
    ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 2 + s.ph);
    ctx.fillStyle = s.c;
    ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// ---------- Phao giay ----------
function drawConfetti(ctx: any, scene: Scene, cx: number, cy: number, age: number) {
  if (age < 0 || age > 1.4) return;
  const rnd = mulberry(hashSeed(scene.id + ':cf' + Math.floor(age * 0 + cx)));
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const ang = rnd() * Math.PI * 2, spd = 90 + rnd() * 240;
    const x = cx + Math.cos(ang) * spd * age;
    const y = cy + Math.sin(ang) * spd * age - 120 * age + 260 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.4);
    ctx.fillStyle = [scene.accent, scene.accent2, '#ffffff', '#facc15'][i % 4];
    ctx.save(); ctx.translate(x, y); ctx.rotate(age * (3 + (i % 5)));
    ctx.fillRect(-5, -3, 10, 6);
    ctx.restore();
  }
  ctx.restore();
}

// ---------- Linh vat cu (owl) ----------
function drawMascot(ctx: any, scene: Scene, t: number, grow = 1) {
  const bob = Math.sin(t * 2 * Math.PI * 0.9) * 5;
  const blink = (t % 3.2) < 0.12;
  ctx.save();
  ctx.translate(W - 92, H - 88 + bob);
  ctx.scale(grow, grow);
  // Than
  ctx.fillStyle = scene.accent;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 40, 0, 0, Math.PI * 2); ctx.fill();
  // Canh vay
  const flap = Math.sin(t * 5) * 0.18;
  ctx.save(); ctx.rotate(-0.5 + flap);
  ctx.fillStyle = scene.accent2;
  ctx.beginPath(); ctx.ellipse(-36, 6, 12, 24, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(0.5 - flap);
  ctx.beginPath(); ctx.ellipse(36, 6, 12, 24, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Bung
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.ellipse(0, 14, 20, 24, 0, 0, Math.PI * 2); ctx.fill();
  // Mat
  const lookX = Math.sin(t * 0.7) * 3, lookY = Math.cos(t * 0.9) * 2;
  for (const sx of [-13, 13]) {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(sx, -12, 11, 0, Math.PI * 2); ctx.fill();
    if (blink) {
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx - 8, -12); ctx.lineTo(sx + 8, -12); ctx.stroke();
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.arc(sx + lookX, -12 + lookY, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(sx + lookX + 1.6, -14 + lookY, 1.7, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Mo
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(6, -3); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
  // Tai cu
  ctx.fillStyle = scene.accent2;
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sx * 20, -32); ctx.lineTo(sx * 34, -48); ctx.lineTo(sx * 8, -44);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ---------- So do ----------
function arrow(ctx: any, x1: number, y1: number, x2: number, y2: number, color: string, lw = 4) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const hs = 12;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - hs * Math.cos(a - 0.42), y2 - hs * Math.sin(a - 0.42));
  ctx.lineTo(x2 - hs * Math.cos(a + 0.42), y2 - hs * Math.sin(a + 0.42));
  ctx.closePath(); ctx.fill();
}

function drawDiagram(ctx: any, scene: Scene, bx: number, by: number, bw: number, bh: number, t: number, p: number) {
  const d = scene.diagram!;
  const type = d.type;
  const cx = bx + bw / 2, cy = by + bh / 2;
  ctx.save();
  rr(ctx, bx, by, bw, bh, 18);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.rect(bx + 8, by + 8, bw - 16, bh - 16); ctx.clip();
  const pulse = 1 + 0.05 * Math.sin(t * 2 * Math.PI);
  const labels = d.labels ?? [];

  if (type === 'vector') {
    const ox = bx + bw * 0.28, oy = by + bh * 0.62;
    // Luoi toa do
    ctx.strokeStyle = 'rgba(148,163,184,0.25)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(bx + (bw / 8) * i, by + 10); ctx.lineTo(bx + (bw / 8) * i, by + bh - 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx + 10, by + (bh / 8) * i); ctx.lineTo(bx + bw - 10, by + (bh / 8) * i); ctx.stroke(); }
    arrow(ctx, bx + 16, oy, bx + bw - 24, oy, 'rgba(226,232,240,0.7)', 2);
    arrow(ctx, ox, by + bh - 16, ox, by + 20, 'rgba(226,232,240,0.7)', 2);
    const grow = easeOut(clamp01(p / 0.4));
    const wob = Math.sin(t * 1.3) * 0.015;
    const sc = (Math.min(bw, bh) * 0.46) / 6;
    const va = d.vecA ?? [3, 3], vb = d.vecB ?? [5, 4];
    const aEnd = [ox + va[0] * sc * grow, oy - va[1] * sc * grow + Math.sin(wob) * 20 * grow];
    const bEnd = [ox + vb[0] * sc * grow, oy - vb[1] * sc * grow];
    arrow(ctx, ox, oy, aEnd[0], aEnd[1], scene.accent2, 5);
    arrow(ctx, ox, oy, bEnd[0], bEnd[1], scene.accent, 5);
    // Tong hai vecto (net dut)
    ctx.save(); ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 24;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(aEnd[0] + (bEnd[0] - ox), aEnd[1] + (bEnd[1] - oy)); ctx.stroke(); ctx.restore();
    ctx.font = F('700', 21);
    ctx.fillStyle = scene.accent2; ctx.fillText(labels[0] ?? 'a', aEnd[0] + 10, aEnd[1] + (va[1] < 0 ? 30 : -14));
    ctx.fillStyle = scene.accent; ctx.fillText(labels[1] ?? 'b', bEnd[0] + 10, bEnd[1] - 14);
    ctx.fillStyle = '#e2e8f0'; ctx.font = F('600', 19);
    ctx.fillText(labels[2] ?? '', bx + 24, by + 34);
  } else if (type === 'triangle') {
    const A = [cx, by + 44], B = [bx + 60, by + bh - 56], C = [bx + bw - 60, by + bh - 56];
    const drawSeg = (P: number[], Q: number[], frac: number, color: string, lw = 5) => {
      ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(P[0] + (Q[0] - P[0]) * frac, P[1] + (Q[1] - P[1]) * frac); ctx.stroke();
    };
    const f1 = clamp01(p / 0.3), f2 = clamp01((p - 0.15) / 0.3), f3 = clamp01((p - 0.3) / 0.3);
    // Nen dien tam giac
    ctx.fillStyle = scene.accent + '26';
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath(); ctx.fill();
    drawSeg(A, B, f1, scene.accent); drawSeg(B, C, f2, scene.accent); drawSeg(C, A, f3, scene.accent);
    // Cung goc A nhap nhay
    if (f3 >= 1) {
      ctx.strokeStyle = scene.accent2; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(A[0], A[1], 44 * pulse, Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - A[1], C[0] - A[0])); ctx.stroke();
    }
    ctx.font = F('800', 30); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText(labels[0] ?? 'A', A[0], A[1] - 22);
    ctx.fillText(labels[1] ?? 'B', B[0] - 8, B[1] + 34);
    ctx.fillText(labels[2] ?? 'C', C[0] + 8, C[1] + 34);
    ctx.font = F('600', 20); ctx.fillStyle = '#cbd5e1';
    ctx.fillText(labels[5] ?? '', (A[0] + B[0]) / 2 - 20, (A[1] + B[1]) / 2);
    ctx.fillText(labels[3] ?? '', (B[0] + C[0]) / 2, (B[1] + C[1]) / 2 + 30);
    ctx.fillText(labels[4] ?? '', (C[0] + A[0]) / 2 + 20, (C[1] + A[1]) / 2);
    ctx.textAlign = 'left';
  } else if (type === 'mien') {
    const ox = bx + 54, oy = by + bh - 54, gw = bw - 110, gh = bh - 110;
    const P = (x: number, y: number): [number, number] => [ox + x * gw, oy - y * gh];
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) { const [gx] = P(i / 5, 0); ctx.beginPath(); ctx.moveTo(gx, oy); ctx.lineTo(gx, oy - gh); ctx.stroke(); const [, gy] = P(0, i / 5); ctx.beginPath(); ctx.moveTo(ox, gy); ctx.lineTo(ox + gw, gy); ctx.stroke(); }
    arrow(ctx, ox - 8, oy, ox + gw + 16, oy, 'rgba(226,232,240,0.7)', 2);
    arrow(ctx, ox, oy + 8, ox, oy - gh - 16, 'rgba(226,232,240,0.7)', 2);
    // Mien hop le (seemingly) 0<=x,0<=y,x+y<=1
    const poly: [number, number][] = [P(0, 0), P(1, 0), P(0, 1)];
    ctx.fillStyle = scene.accent + '45';
    ctx.beginPath(); poly.forEach((pt, i) => i ? ctx.lineTo(pt[0], pt[1]) : ctx.moveTo(pt[0], pt[1])); ctx.closePath(); ctx.fill();
    // Duong bien duoi thanh phan
    ctx.strokeStyle = scene.accent2; ctx.lineWidth = 3.5;
    ctx.beginPath(); const [x1, y1] = P(1, 0), [x2, y2] = P(0, 1); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    // Dinh nhap nhay lan luot
    poly.forEach((pt, i) => {
      const active = Math.floor(t) % 3 === i;
      ctx.fillStyle = active ? '#facc15' : '#fff';
      ctx.beginPath(); ctx.arc(pt[0], pt[1], active ? 10 * pulse : 7, 0, Math.PI * 2); ctx.fill();
    });
    ctx.font = F('600', 18); ctx.fillStyle = '#e2e8f0';
    ctx.fillText('x', ox + gw + 20, oy + 6); ctx.fillText('y', ox - 6, oy - gh - 22);
    ctx.fillStyle = scene.accent2;
    ctx.fillText('x + y = 5', P(0.62, 0.42)[0], P(0.62, 0.42)[1]);
  } else if (type === 'dott') {
    const ox = bx + 64, oy = by + bh - 60, gw = bw - 130, gh = bh - 120;
    arrow(ctx, ox - 10, oy, ox + gw + 26, oy, 'rgba(226,232,240,0.8)', 2.5);
    arrow(ctx, ox, oy + 10, ox, oy - gh - 26, 'rgba(226,232,240,0.8)', 2.5);
    const path: [number, number][] = [[0, 0], [0.38, 0.34], [0.38, 0.34], [0.62, 0.36], [1, 0.92]].map(([u, v]) => [ox + u * gw, oy - v * gh]);
    const prog = clamp01(p / 0.65);
    ctx.strokeStyle = scene.accent; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]);
    const segs = path.length - 1;
    for (let i = 0; i < segs; i++) {
      const f = clamp01(prog * segs - i);
      ctx.lineTo(path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f);
    }
    ctx.stroke();
    // Chom tao do (chay theo t sau khi ve xong)
    const tt = p < 0.65 ? prog * segs : segs * (0.15 + 0.85 * ((t % 3.2) / 3.2));
    const si = Math.min(segs - 1, Math.floor(tt));
    const sf = tt - si;
    const dx = path[si][0] + (path[si + 1][0] - path[si][0]) * sf;
    const dy = path[si][1] + (path[si + 1][1] - path[si][1]) * sf;
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(dx, dy, 9 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = F('700', 22); ctx.fillStyle = '#e2e8f0';
    ctx.fillText(labels[0] ?? 'd (m)', ox - 52, oy - gh + 6);
    ctx.fillText(labels[1] ?? 't (s)', ox + gw + 18, oy + 8);
    if (prog >= 1) { ctx.fillStyle = scene.accent2; ctx.fillText(labels[2] ?? '', ox + 20, oy - gh + 30); }
  } else if (type === 'nem') {
    const ox = bx + bw * 0.12, oy = by + bh - 56;
    arrow(ctx, ox - 12, oy, bx + bw - 30, oy, 'rgba(226,232,240,0.8)', 2.5);
    arrow(ctx, ox, oy + 12, ox, by + 26, 'rgba(226,232,240,0.8)', 2.5);
    const gw = bw * 0.78, gh = bh * 0.66;
    ctx.strokeStyle = scene.accent; ctx.lineWidth = 4; ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 18;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40; const x = ox + u * gw, y = oy - 4 * u * (1 - u) * gh; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.setLineDash([]);
    const u = (t % 3.6) / 3.6;
    const px = ox + u * gw, py = oy - 4 * u * (1 - u) * gh;
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(px, py, 10 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = scene.accent2; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(px - 26, py + 26, 18, 0, Math.PI * 2); ctx.stroke();
    // Mui ten van toc ban dau xoay nhe
    const va = -0.9 + Math.sin(t * 2) * 0.08;
    arrow(ctx, ox, oy, ox + Math.cos(va) * 110, oy + Math.sin(va) * 110, scene.accent2, 5);
    ctx.font = F('700', 21); ctx.fillStyle = '#e2e8f0';
    ctx.fillText('v0', ox + Math.cos(va) * 126, oy + Math.sin(va) * 126 - 8);
    ctx.fillText(labels[1] ?? '', ox + gw * 0.42, oy - gh - 16);
    ctx.fillText(labels[2] ?? '', bx + bw - 240, oy + 34);
  } else if (type === 'box') {
    const y = cy + 10;
    const x0 = bx + 50, x1 = bx + bw - 50;
    const vMin = 4, vMax = 50;
    const X = (v: number) => x0 + ((v - vMin) / (vMax - vMin)) * (x1 - x0);
    arrow(ctx, x0 - 12, y, x1 + 16, y, 'rgba(226,232,240,0.8)', 2.5);
    const grow = easeOut(clamp01(p / 0.45));
    const q1 = X(11), q3 = X(13), med = X(12);
    ctx.fillStyle = scene.accent + '55';
    rr(ctx, q1, y - 46, Math.max(6, (q3 - q1) * grow), 92, 8); ctx.fill();
    ctx.strokeStyle = scene.accent; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(med, y - 46); ctx.lineTo(med, y + 46); ctx.stroke();
    ctx.strokeStyle = scene.accent2; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(X(10.2) * 1, y); ctx.lineTo(q1, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(q3, y); ctx.lineTo(X(13) , y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(10.2), y - 18); ctx.lineTo(X(10.2), y + 18); ctx.stroke();
    // Ngoai le nhap nhay
    const oxp = X(45);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(oxp, y, 9 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.font = F('700', 19); ctx.textAlign = 'center';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(labels[0] ?? '', q1, y + 66);
    ctx.fillText(labels[1] ?? '', med, y - 60);
    ctx.fillText(labels[2] ?? '', q3, y + 66);
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(labels[3] ?? '', oxp, y - 58);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(226,232,240,0.75)'; ctx.font = F('600', 17);
    ctx.fillText('Hang rao: [Q1 − 1,5ΔQ;  Q3 + 1,5ΔQ]', x0, by + 34);
  } else if (type === 'luc') {
    const ox = bx + bw * 0.2, oy = cy + 10;
    const cycle = (t % 6) / 6;
    const assemble = cycle < 0.5 ? easeOut(cycle / 0.35) : 1 - easeOut((cycle - 0.6) / 0.35);
    const L1 = bw * 0.3 * assemble, L2 = bw * 0.24 * assemble;
    const a1 = -0.5, a2 = 0.42;
    const e1 = [ox + Math.cos(a1) * L1, oy + Math.sin(a1) * L1];
    const e2 = [ox + Math.cos(a2) * L2, oy + Math.sin(a2) * L2];
    arrow(ctx, ox, oy, e1[0], e1[1], scene.accent, 5);
    arrow(ctx, ox, oy, e2[0], e2[1], scene.accent2, 5);
    arrow(ctx, ox, oy, e1[0] + e2[0] - ox, e1[1] + e2[1] - oy, '#ffffff', 6);
    ctx.font = F('700', 20); ctx.fillStyle = '#e2e8f0';
    ctx.fillText(labels[0] ?? 'F1', e1[0] + 10, e1[1] - 12);
    ctx.fillText(labels[1] ?? 'F2', e2[0] + 10, e2[1] + 24);
    ctx.fillStyle = '#fff';
    ctx.fillText(labels[2] ?? 'F = F1 + F2', e1[0] + e2[0] - ox + 14, e1[1] + e2[1] - oy - 10);
    if (labels[3]) { ctx.fillStyle = scene.accent2; ctx.font = F('600', 18); ctx.fillText(labels[3], bx + 24, by + bh - 28); }
  } else if (type === 'vatcan') {
    const A = [bx + 70, by + 60], B = [bx + bw - 70, by + 60], C = [cx, by + bh - 70];
    // Vat can (hinh trang khuyet)
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.arc(C[0], C[1], 34 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#64748b';
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + t * 0.4; ctx.beginPath(); ctx.arc(C[0] + Math.cos(a) * 18, C[1] + Math.sin(a) * 18, 6, 0, Math.PI * 2); ctx.fill(); }
    arrow(ctx, A[0], A[1], C[0] - 24, C[1] - 24, scene.accent, 4);
    arrow(ctx, B[0], B[1], C[0] + 24, C[1] - 24, scene.accent, 4);
    ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30;
    ctx.strokeStyle = '#f87171'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore();
    ctx.font = F('800', 26); ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText(labels[0] ?? 'A', A[0], A[1] - 16);
    ctx.fillText(labels[1] ?? 'B', B[0], B[1] - 16);
    ctx.fillText(labels[2] ?? 'C', C[0], C[1] + 62);
    ctx.font = F('600', 19); ctx.fillStyle = '#cbd5e1';
    ctx.fillText(labels[3] ?? '', (A[0] + C[0]) / 2 - 40, (A[1] + C[1]) / 2);
    ctx.fillText(labels[4] ?? '', (B[0] + C[0]) / 2 + 44, (B[1] + C[1]) / 2);
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(labels[5] ?? '', cx, by + 40);
    ctx.textAlign = 'left';
  } else if (type === 'cantai') {
    const l = [cx - bw * 0.18, cy], r = [cx + bw * 0.18, cy], rad = Math.min(bw, bh) * 0.34;
    const circ = (c: number[], grad: string) => {
      ctx.strokeStyle = grad; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(c[0], c[1], rad, 0, Math.PI * 2); ctx.stroke();
    };
    circ(l, scene.accent); circ(r, scene.accent2);
    // To mau phan giao
    ctx.save();
    ctx.beginPath(); ctx.arc(l[0], l[1], rad, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#facc15' + '38';
    ctx.beginPath(); ctx.arc(r[0], r[1], rad, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = scene.accent + '30';
    ctx.beginPath(); ctx.arc(l[0], l[1], rad, 0, Math.PI * 2); ctx.fill();
    const nums: [string, number, number, number][] = [
      ['15', l[0] - rad * 0.45, l[1], 0.15], ['10', cx, cy, 0.3], ['8', r[0] + rad * 0.45, r[1], 0.45], ['7', bx + bw - 70, by + bh - 44, 0.6],
    ];
    ctx.textAlign = 'center';
    for (const [s, x, y, at] of nums) {
      const pr = easeOutBack(clamp01((p - at) / 0.25));
      if (pr <= 0) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(pr, pr);
      ctx.font = F('800', 34); ctx.fillStyle = '#fff';
      ctx.fillText(s, 0, -10);
      ctx.font = F('600', 15); ctx.fillStyle = '#cbd5e1';
      ctx.fillText(s === '10' ? 'ca hai' : s === '7' ? 'khong thich' : '', 0, 14);
      ctx.restore();
    }
    ctx.textAlign = 'left';
    ctx.font = F('700', 19); ctx.fillStyle = scene.accent;
    ctx.fillText('THICH TOAN', l[0] - 70, l[1] - rad - 18);
    ctx.fillStyle = scene.accent2;
    ctx.fillText('THICH VAN', r[0] - 60, r[1] - rad - 18);
  }
  ctx.restore();
  if (d.note) {
    ctx.font = F('600', 17); ctx.fillStyle = 'rgba(226,232,240,0.85)';
    const nl = wrap(ctx, d.note, F('600', 17), bw - 16, 2);
    drawLines(ctx, nl, bx + 8, by + bh + 8, 21, 'rgba(226,232,240,0.85)', 'left', F('600', 17));
  }
}

// ---------- Ve theo loai canh ----------
function header(ctx: any, scene: Scene, sceneIdx: number, totalScenes: number) {
  // Pill kicker
  const kf = F('700', 17);
  const kw = Math.min(880, textW(ctx, scene.kicker.toUpperCase(), kf) + 36);
  ctx.fillStyle = scene.accent;
  rr(ctx, 40, 22, kw, 34, 17); ctx.fill();
  ctx.font = kf; ctx.fillStyle = '#0b1026'; ctx.textBaseline = 'middle';
  ctx.fillText(scene.kicker.toUpperCase(), 58, 40);
  // Chip mon o phai
  const chip = scene.part;
  const cf = F('700', 16);
  const cw = textW(ctx, chip, cf) + 32;
  ctx.fillStyle = 'rgba(255,255,255,0.09)';
  rr(ctx, W - 40 - cw, 22, cw, 34, 17); ctx.fill();
  ctx.strokeStyle = scene.accent; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.font = cf; ctx.fillStyle = '#e2e8f0';
  ctx.fillText(chip, W - 40 - cw + 16, 40);
  // Tieu de
  const tSizeH = fitSize(ctx, scene.title, 46, '800', 1150);
  const tf = F('800', tSizeH);
  const tl = wrap(ctx, scene.title, tf, 1150, 2);
  drawLines(ctx, tl, 40, 68, tSizeH * 1.12, '#f8fafc', 'left', tf);
  ctx.textBaseline = 'alphabetic';
  void sceneIdx; void totalScenes;
}

function bulletsBlock(ctx: any, scene: Scene, x: number, y: number, w: number, maxY: number, t: number, p: number, fontSize = 20) {
  const bullets = scene.bullets ?? [];
  const bf = F('500', fontSize);
  const lh = fontSize + 7;
  let cy = y;
  bullets.forEach((b, i) => {
    const start = 0.06 + i * 0.085;
    const pr = clamp01((p - start) / 0.12);
    if (pr <= 0) return;
    const e = easeOut(pr);
    const lines = wrap(ctx, b, bf, w - 44, 4);
    const hh = lines.length * lh + 14;
    if (cy + hh > maxY && bullets.length > 4) { /* van ve, panel se cat bang clip o ngoai */ }
    ctx.save();
    ctx.globalAlpha = e;
    ctx.translate((1 - e) * -36 + easeOutBack(pr) * 0, 0);
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    rr(ctx, x, cy, w, hh, 12); ctx.fill();
    ctx.fillStyle = scene.accent;
    ctx.fillRect(x + 10, cy + 10, 5, hh - 20);
    drawLines(ctx, lines, x + 28, cy + 8, lh, '#e2e8f0', 'left', bf);
    ctx.restore();
    cy += hh + 10;
  });
  return cy;
}

function noteStrip(ctx: any, scene: Scene, t: number, p: number) {
  if (!scene.note) return;
  const pr = clamp01((p - 0.72) / 0.18);
  if (pr <= 0) return;
  const w = 1060, x = 40, y = H - 96;
  ctx.save(); ctx.globalAlpha = easeOut(pr);
  ctx.fillStyle = 'rgba(250,204,21,0.12)';
  rr(ctx, x, y, w, 58, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(250,204,21,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  // Nhap nhay cham than
  ctx.fillStyle = '#facc15';
  ctx.beginPath(); ctx.arc(x + 22, y + 29, 7 + Math.sin(t * 4) * 1.6, 0, Math.PI * 2); ctx.fill();
  const nf = F('600', 17);
  const nl = wrap(ctx, scene.note, nf, w - 60, 3);
  drawLines(ctx, nl, x + 40, y + 9, 21, '#fde68a', 'left', nf);
  ctx.restore();
}

function drawQuestionPart(ctx: any, scene: Scene, part: Part, partIdx: number, partCount: number, tp: number, dur: number, tGlobal: number) {
  // tp: thoi gian trong phan (giay); dur: thoi luong phan
  const thinkEnd = dur * 0.34;
  const revealed = tp >= thinkEnd;
  const revealAge = tp - thinkEnd;
  const CONTENT_Y = 160;
  // Nhan cau + dong dem nguoc
  const lf = F('800', 20);
  const lw = textW(ctx, part.label.toUpperCase(), lf) + 30;
  ctx.fillStyle = scene.accent;
  rr(ctx, 40, CONTENT_Y, lw, 36, 10); ctx.fill();
  ctx.font = lf; ctx.fillStyle = '#0b1026'; ctx.textBaseline = 'middle';
  ctx.fillText(part.label.toUpperCase(), 55, CONTENT_Y + 19);
  // Vong dem nguoc (logo cua phan suy nghi)
  const ringR = 27, rcx = W - 110, rcy = CONTENT_Y + 46;
  const remain = clamp01(1 - tp / thinkEnd);
  const secLeft = Math.max(0, Math.ceil((thinkEnd - Math.min(tp, thinkEnd))));
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(rcx, rcy, ringR, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = revealed ? '#4ade80' : scene.accent2; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(rcx, rcy, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * remain); ctx.stroke();
  ctx.font = F('800', 24); ctx.fillStyle = revealed ? '#4ade80' : '#fff'; ctx.textAlign = 'center';
  ctx.fillText(revealed ? '✓' : String(secLeft), rcx, rcy + 8);
  ctx.restore();
  ctx.font = F('600', 15); ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
  ctx.fillText(revealed ? 'ĐÃ CHỐT ĐÁP ÁN' : 'HÃY TỰ LÀM TRƯỚC', rcx, rcy + ringR + 20);
  ctx.textAlign = 'left';

  // Prompt
  const pfSize = fitSize(ctx, part.prompt, 30, '700', 950, 19);
  const pf = F('700', pfSize);
  const pLines = wrap(ctx, part.prompt, pf, 950, 3);
  const promptH = pLines.length * (pfSize + 8);
  drawLines(ctx, pLines, 40, CONTENT_Y + 48, pfSize + 8, '#f1f5f9', 'left', pf);
  if (partCount > 1) {
    ctx.font = F('600', 16); ctx.fillStyle = '#94a3b8'; ctx.textBaseline = 'middle';
    ctx.fillText(`Phần ${partIdx + 1}/${partCount} của cảnh này`, 40 + lw + 18, CONTENT_Y + 19);
    ctx.textBaseline = 'alphabetic';
  }

  let optsBottom = CONTENT_Y + 48 + promptH + 16;

  if (part.options) {
    const cols = 2, cw = 586, chh = 88, gap = 16;
    const x0 = 40, y0 = optsBottom;
    part.options.forEach((opt, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      const locked = revealed;
      const isCorrect = locked && part.answerIndex === i;
      const isWrong = locked && part.answerIndex !== i;
      const sway = locked ? 0 : Math.sin(tGlobal * 2.1 + i * 1.3) * 2.5;
      const shake = isWrong && revealAge < 0.8 ? Math.sin(revealAge * 34) * 4 * (1 - revealAge / 0.8) : 0;
      const pop = isCorrect ? 1 + 0.035 * Math.sin(Math.min(revealAge, 1) * 7) * Math.exp(-revealAge * 1.6) : 1;
      const ox = x0 + col * (cw + gap) + shake;
      const oy = y0 + row * (chh + gap) + sway;
      const w2 = cw * pop, h2 = chh * pop;
      const cxp = ox + cw / 2, cyp = oy + chh / 2;
      ctx.save();
      if (isWrong) ctx.globalAlpha = 0.42;
      ctx.translate(cxp, cyp); ctx.scale(pop, pop); ctx.translate(-cxp, -cyp);
      ctx.fillStyle = isCorrect ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.06)';
      rr(ctx, ox, oy, w2 - (cw - cw) , h2, 14); ctx.fill();
      ctx.strokeStyle = isCorrect ? '#4ade80' : (isWrong ? 'rgba(148,163,184,0.4)' : scene.accent);
      ctx.lineWidth = isCorrect ? 3.5 : 2;
      if (isCorrect) { ctx.shadowColor = '#4ade80'; ctx.shadowBlur = 22 + Math.sin(tGlobal * 6) * 6; }
      rr(ctx, ox, oy, w2, h2, 14); ctx.stroke();
      ctx.shadowBlur = 0;
      // Nha phuong an
      ctx.fillStyle = isCorrect ? '#4ade80' : scene.accent2;
      ctx.beginPath(); ctx.arc(ox + 30, oy + 44, 19, 0, Math.PI * 2); ctx.fill();
      ctx.font = F('800', 22); ctx.fillStyle = '#0b1026'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('ABCD'[i], ox + 30, oy + 45);
      ctx.textAlign = 'left';
      const of = F('600', 20);
      const ol = wrap(ctx, opt, of, cw - 110, 3);
      drawLines(ctx, ol, ox + 64, oy + (chh - ol.length * 26) / 2, 26, isCorrect ? '#dcfce7' : '#e2e8f0', 'left', of);
      if (isCorrect) {
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(ox + cw - 26, oy + 26, 15, 0, Math.PI * 2); ctx.fill();
        ctx.font = F('800', 19); ctx.fillStyle = '#052e16'; ctx.textAlign = 'center';
        ctx.fillText('✓', ox + cw - 26, oy + 27);
        ctx.textAlign = 'left';
        if (revealAge < 1.4) drawConfetti(ctx, scene, ox + cw / 2, oy + chh / 2, revealAge);
      }
      ctx.restore();
    });
    optsBottom = y0 + 2 * (chh + gap);
  } else {
    // Hop dap an ngan
    const bw2 = 760, bh2 = 96;
    const bx = 40, by = optsBottom + 8;
    ctx.save();
    if (!revealed) {
      ctx.strokeStyle = scene.accent2; ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 8]); ctx.lineDashOffset = -tGlobal * 22;
      rr(ctx, bx, by, bw2, bh2, 16); ctx.stroke(); ctx.setLineDash([]);
      const pu = 1 + Math.sin(tGlobal * 3) * 0.06;
      ctx.font = F('800', Math.round(38 * pu)); ctx.fillStyle = 'rgba(226,232,240,0.75)'; ctx.textAlign = 'center';
      ctx.fillText('?  ?  ?', bx + bw2 / 2, by + bh2 / 2 + 14);
      ctx.textAlign = 'left';
    } else {
      const pr = easeOutBack(clamp01(revealAge / 0.45));
      ctx.translate(bx + bw2 / 2, by + bh2 / 2); ctx.scale(pr, pr); ctx.translate(-bw2 / 2, -bh2 / 2);
      ctx.fillStyle = 'rgba(34,197,94,0.2)';
      rr(ctx, 0, 0, bw2, bh2, 16); ctx.fill();
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 3.5;
      rr(ctx, 0, 0, bw2, bh2, 16); ctx.stroke();
      const at = part.answerText ?? '';
      const af = F('800', fitSize(ctx, at, 34, '800', bw2 - 60, 17));
      ctx.font = af; ctx.fillStyle = '#dcfce7'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const al = wrap(ctx, at, af, bw2 - 60, 2);
      drawLines(ctx, al, bw2 / 2, bh2 / 2 - (al.length * 40) / 2 + 4, 40, '#dcfce7', 'center', af);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      if (revealAge < 1.4) drawConfetti(ctx, scene, bx + bw2 / 2, by + bh2 / 2, revealAge);
    }
    ctx.restore();
    optsBottom = by + bh2;
  }

  // Loi giai
  const exY = Math.max(optsBottom + 18, 470);
  const exH = H - 108 - exY;
  if (revealed && exH > 40) {
    ctx.save();
    ctx.fillStyle = 'rgba(15,23,42,0.75)';
    rr(ctx, 40, exY, W - 80, Math.min(exH, 150), 14); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.font = F('800', 16); ctx.fillStyle = scene.accent2;
    ctx.fillText('LỜI GIẢI', 60, exY + 23);
    ctx.beginPath(); ctx.rect(52, exY + 30, W - 104, Math.min(exH, 150) - 34); ctx.clip();
    let ey = exY + 38;
    const ef = F('500', 19);
    part.explanation.forEach((step, i) => {
      const spr = clamp01((revealAge - 0.25 - i * 0.85) / 0.5);
      if (spr <= 0) return;
      const lines = wrap(ctx, step, ef, W - 170, 3);
      ctx.save(); ctx.globalAlpha = easeOut(spr); ctx.translate((1 - easeOut(spr)) * -24, 0);
      // So thu tu
      ctx.fillStyle = scene.accent;
      ctx.beginPath(); ctx.arc(72, ey + 13, 11, 0, Math.PI * 2); ctx.fill();
      ctx.font = F('800', 14); ctx.fillStyle = '#0b1026'; ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), 72, ey + 18);
      ctx.textAlign = 'left';
      drawLines(ctx, lines, 96, ey, 24, '#e2e8f0', 'left', ef);
      ctx.restore();
      ey += lines.length * 24 + 8;
    });
    ctx.restore();
  }
}

function drawRapid(ctx: any, scene: Scene, t: number, p: number) {
  const parts = scene.parts ?? [];
  const twoCol = parts.length > 6;
  const cols = twoCol ? 2 : 1;
  const rows = Math.ceil(parts.length / cols);
  const top = 168, bottom = H - 120;
  const rh = (bottom - top) / rows;
  const gap = 10;
  const cw = (W - 80 - (cols - 1) * 14) / cols;
  parts.forEach((part, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const bx = 40 + col * (cw + 14);
    const by = top + row * rh;
    const revealAt = 0.55 + (row * cols + col) / Math.max(1, parts.length) * 0.35;
    const revealed = p >= revealAt;
    const age = (p - revealAt) * scene.duration;
    const enterP = easeOutBack(clamp01((p - i * 0.03) / 0.2));
    ctx.save();
    ctx.translate(bx + cw / 2, by + rh / 2); ctx.scale(Math.max(0.01, enterP), Math.max(0.01, enterP)); ctx.translate(-cw / 2, -rh / 2);
    ctx.fillStyle = revealed ? 'rgba(34,197,94,0.14)' : 'rgba(255,255,255,0.05)';
    rr(ctx, 0, 0, cw, rh - gap, 12); ctx.fill();
    ctx.strokeStyle = revealed ? '#4ade80' : 'rgba(255,255,255,0.13)'; ctx.lineWidth = revealed ? 2.5 : 1.5; ctx.stroke();
    // Nhan
    ctx.font = F('800', 15); ctx.fillStyle = scene.accent2;
    ctx.fillText(part.label.toUpperCase(), 14, 22);
    const pSizeR = parts.length > 6 ? 16 : 19;
    const pf = F('600', pSizeR);
    const pl = wrap(ctx, part.prompt, pf, cw - 150, 2);
    drawLines(ctx, pl, 14, 30, pSizeR * 1.25 || 24, '#e2e8f0', 'left', pf);
    // Chip dap an
    const ans = part.answerIndex !== undefined ? `${'ABCD'[part.answerIndex]}` : (part.answerText ?? '');
    const chipW = revealed ? Math.min(cw - 170, textW(ctx, ans, F('800', 18)) + 30) : Math.min(150, cw - 170);
    const chipX = cw - chipW - 12, chipY = (rh - gap) / 2 - 19;
    if (!revealed) {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      rr(ctx, chipX, chipY, chipW, 38, 19); ctx.fill();
      ctx.font = F('800', 18); ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
      const dots = '.'.repeat(1 + Math.floor(t * 2) % 3);
      ctx.fillText(dots, chipX + chipW / 2, chipY + 26);
      ctx.textAlign = 'left';
    } else {
      const pr = easeOutBack(clamp01(age / 0.4));
      ctx.save(); ctx.translate(chipX + chipW / 2, chipY + 19); ctx.scale(pr, pr); ctx.translate(-chipW / 2, -19);
      ctx.fillStyle = '#22c55e';
      rr(ctx, 0, 0, chipW, 38, 19); ctx.fill();
      ctx.font = F('800', 17); ctx.fillStyle = '#052e16'; ctx.textAlign = 'center';
      const al = wrap(ctx, ans, F('800', 17), chipW - 14, 2);
      drawLines(ctx, al, chipW / 2, 11, 19, '#052e16', 'center', F('800', 17));
      ctx.restore(); ctx.textAlign = 'left';
      if (age < 1.1) drawConfetti(ctx, scene, chipX + chipW / 2, chipY + 19, age);
    }
    ctx.restore();
  });
}

function drawScene(ctx: any, scene: Scene, t: number, p: number, tGlobal: number, totalGlobal: number, sceneIdx: number) {
  const dur = scene.duration;
  ctx.save();
  // Chuyen canh: truot + mo dan 0.45s dau
  const enter = easeOut(clamp01(t / 0.45));
  ctx.translate((1 - enter) * 60, 0);
  ctx.drawImage(bgFor(scene) as any, 0, 0);
  ctx.globalAlpha = 1 - enter;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  drawParticles(ctx, scene, tGlobal);

  if (scene.kind === 'cover') {
    // Vong xoay
    ctx.save(); ctx.translate(W / 2, 210);
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.rotate(t * (0.25 + i * 0.12) * (i % 2 ? -1 : 1));
      ctx.strokeStyle = i === 1 ? scene.accent2 : scene.accent;
      ctx.lineWidth = 2.5; ctx.globalAlpha = 0.55 - i * 0.12;
      ctx.setLineDash([26, 18]);
      ctx.beginPath(); ctx.arc(0, 0, 120 + i * 34, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    // Pill tren cung
    const kf = F('700', 18);
    const kw = textW(ctx, scene.kicker.toUpperCase(), kf) + 40;
    ctx.fillStyle = scene.accent;
    const kp = easeOutBack(clamp01(p / 0.15));
    ctx.save(); ctx.translate(W / 2, 44); ctx.scale(kp, kp);
    rr(ctx, -kw / 2, 0, kw, 38, 19); ctx.fill();
    ctx.font = kf; ctx.fillStyle = '#0b1026'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(scene.kicker.toUpperCase(), 0, 20);
    ctx.restore(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // Tieu de lon
    const tSize = fitSize(ctx, scene.title, 58, '800', 1060, 30);
    const tf = F('800', tSize);
    const tLines = wrap(ctx, scene.title, tf, 1060, 3);
    ctx.textAlign = 'center';
    tLines.forEach((ln, i) => {
      const pr = easeOutBack(clamp01((p - 0.08 - i * 0.1) / 0.18));
      if (pr <= 0) return;
      ctx.save(); ctx.globalAlpha = easeOut(pr); ctx.translate(0, (1 - pr) * 26);
      ctx.font = tf; ctx.fillStyle = i === 0 ? '#f8fafc' : scene.accent2;
      ctx.fillText(ln, W / 2, 300 + i * (tSize + 10));
      ctx.restore();
    });
    ctx.textAlign = 'left';
    // Cac dong noi dung hien dan
    (scene.lines ?? []).forEach((ln, i) => {
      const pr = clamp01((p - 0.22 - i * 0.09) / 0.15);
      if (pr <= 0) return;
      const lf = F('600', 23);
      const ls = fitSize(ctx, ln, 23, '600', 1020, 15);
      ctx.font = F('600', ls);
      ctx.globalAlpha = easeOut(pr);
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(ln, W / 2, 300 + tLines.length * (tSize + 10) + 20 + i * 36);
      ctx.textAlign = 'left'; ctx.globalAlpha = 1;
      void lf;
    });
    // Chips duoi cung
    const chips = scene.bullets ?? [];
    const chipY = H - 150;
    const totalW = chips.reduce((a, c) => a + textW(ctx, c, F('700', 18)) + 36 + 14, 0) - 14;
    let chx = (W - totalW) / 2;
    chips.forEach((c, i) => {
      const pr = easeOutBack(clamp01((p - 0.62 - i * 0.08) / 0.15));
      if (pr > 0) {
        const cwid = textW(ctx, c, F('700', 18)) + 36;
        ctx.save(); ctx.translate(chx + cwid / 2, chipY + 21); ctx.scale(pr, pr); ctx.translate(-cwid / 2, -21);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        rr(ctx, 0, 0, cwid, 42, 21); ctx.fill();
        ctx.strokeStyle = scene.accent; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = F('700', 18); ctx.fillStyle = '#f1f5f9'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(c, cwid / 2, 22);
        ctx.restore(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      }
      chx += textW(ctx, c, F('700', 18)) + 36 + 14;
    });
  } else if (scene.kind === 'question' && scene.parts && scene.parts.length) {
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    const parts = scene.parts;
    const slice = dur / parts.length;
    const idx = Math.min(parts.length - 1, Math.floor(t / slice));
    const tp = t - idx * slice;
    ctx.save();
    const sliceEnter = clamp01(tp / 0.35);
    ctx.globalAlpha = easeOut(sliceEnter);
    ctx.translate((1 - eraseInto(sliceEnter)) * 40, 0);
    drawQuestionPart(ctx, scene, parts[idx], idx, parts.length, tp, slice, tGlobal);
    ctx.restore();
  } else if (scene.kind === 'rapid') {
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    drawRapid(ctx, scene, tGlobal, p);
  } else if (scene.kind === 'poem' || scene.kind === 'listening') {
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    const lines = scene.lines ?? [];
    const isListen = scene.kind === 'listening';
    const panelW = isListen ? 800 : 700;
    const top = 168;
    // Panel trai: cac dong
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    rr(ctx, 40, top, panelW, 400, 16); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5; ctx.stroke();
    const lineH = Math.min(58, 380 / Math.max(1, lines.length));
    const activeIdx = Math.min(lines.length - 1, isListen ? Math.floor(clamp01(p / 0.62) * lines.length) : Math.floor(p * lines.length));
    const linesTopOff = isListen ? 22 : Math.max(22, (400 - lines.length * lineH) / 2);
    lines.forEach((ln, i) => {
      const pr = clamp01((p - 0.04 - i * (isListen ? 0.62 / Math.max(1, lines.length) : 0.5 / Math.max(1, lines.length))) / 0.1);
      if (pr <= 0) return;
      const y = top + linesTopOff + i * lineH;
      const isActive = i === activeIdx;
      if (isActive && (isListen || pr >= 1)) {
        const sweep = 0.5 + 0.5 * Math.sin(tGlobal * 2.4);
        ctx.fillStyle = scene.accent + '30';
        const sw = (panelW - 48) * (0.55 + 0.45 * sweep);
        rr(ctx, 64, y - 6, sw, lineH - 12, 10); ctx.fill();
      }
      ctx.save(); ctx.globalAlpha = easeOut(pr);
      ctx.translate((1 - easeOut(pr)) * -26, 0);
      const lsize = fitSize(ctx, ln, isListen ? 20 : 27, isListen ? '600' : '700', panelW - 70, 14);
      ctx.font = F(isListen ? '600' : '700', lsize);
      ctx.fillStyle = isActive ? '#fff' : '#cbd5e1';
      ctx.fillText(ln, 64, y + lineH / 2 + lsize * 0.34);
      ctx.restore();
    });
    // Panel phai
    const rx = 40 + panelW + 24, rw = W - rx - 40;
    if (isListen) {
      // Cau hoi nghe hien o nua sau
      const parts = scene.parts ?? [];
      ctx.font = F('800', 18); ctx.fillStyle = scene.accent2;
      ctx.fillText('CÂU HỎI KIỂM CHỨNG', rx, top + 26);
      let ry = top + 44;
      parts.forEach((part, i) => {
        const pr = clamp01((p - 0.64 - i * 0.09) / 0.12);
        if (pr <= 0) return;
        ctx.save(); ctx.globalAlpha = easeOut(pr);
        const hh = 118;
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        rr(ctx, rx, ry, rw, hh, 12); ctx.fill();
        ctx.font = F('800', 15); ctx.fillStyle = scene.accent2;
        ctx.fillText(part.label.toUpperCase(), rx + 14, ry + 24);
        const pl = wrap(ctx, part.prompt, F('600', 18), rw - 28, 2);
        drawLines(ctx, pl, rx + 14, ry + 32, 23, '#e2e8f0', 'left', F('600', 18));
        const ans = part.answerIndex !== undefined ? `${'ABCD'[part.answerIndex]}. ${part.options![part.answerIndex]}` : (part.answerText ?? '');
        const aSize = fitSize(ctx, ans, 20, '800', rw - 28, 14);
        ctx.font = F('800', aSize); ctx.fillStyle = '#4ade80';
        ctx.fillText(ans, rx + 14, ry + hh - 14);
        ctx.restore();
        ry += hh + 12;
      });
    } else {
      bulletsBlock(ctx, scene, rx, top, rw, top + 400, tGlobal, p, 19);
    }
  } else if (scene.kind === 'diagram') {
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    const top = 166;
    drawDiagram(ctx, scene, 40, top, 760, 372, tGlobal, p);
    bulletsBlock(ctx, scene, 824, top, 416, top + 380, tGlobal, p, 19);
    // Phan dap an ngan o duoi neu co
    if (scene.parts && scene.parts.length) {
      let bx2 = 40;
      const by2 = H - 168;
      scene.parts.forEach((part, i) => {
        const pr = clamp01((p - 0.62 - i * 0.1) / 0.15);
        if (pr <= 0) return;
        const ans = part.answerIndex !== undefined ? `${'ABCD'[part.answerIndex]}. ${part.options![part.answerIndex]}` : (part.answerText ?? '');
        const af = F('700', 19);
        const aw = Math.min(760, textW(ctx, `${part.label}: ${ans}`, af) + 36);
        ctx.save(); ctx.globalAlpha = easeOut(pr);
        ctx.fillStyle = 'rgba(34,197,94,0.16)';
        rr(ctx, bx2, by2, aw, 44, 12); ctx.fill();
        ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = af; ctx.fillStyle = '#dcfce7';
        ctx.fillText(`${part.label}: ${ans}`, bx2 + 18, by2 + 29);
        ctx.restore();
        bx2 += aw + 14;
      });
    }
  } else if (scene.kind === 'writing') {
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    const top = 166;
    bulletsBlock(ctx, scene, 40, top, 560, top + 400, tGlobal, p, 19);
    // Panel bai mau ben phai (hien dan tung dong)
    const px = 624, pw = W - px - 40;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    rr(ctx, px, top, pw, 392, 16); ctx.fill();
    ctx.strokeStyle = scene.accent; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = F('800', 17); ctx.fillStyle = scene.accent2;
    ctx.fillText('BÀI MẪU / ĐOẠN VĂN', px + 20, top + 30);
    if (scene.passage) {
      const pf2 = F('500', 19);
      const allLines = wrap(ctx, scene.passage, pf2, pw - 44, 30);
      const revealCount = Math.max(1, Math.floor(clamp01((p - 0.15) / 0.6) * allLines.length));
      drawLines(ctx, allLines.slice(0, revealCount), px + 22, top + 48, 27, '#f1f5f9', 'left', pf2);
    }
    if (scene.formula) {
      ctx.font = F('700', 18);
      const fl = wrap(ctx, scene.formula, F('700', 18), pw - 44, 3);
      ctx.fillStyle = scene.accent + '33';
      rr(ctx, px + 16, top + 392 - fl.length * 25 - 26, pw - 32, fl.length * 25 + 18, 12); ctx.fill();
      drawLines(ctx, fl, px + 32, top + 392 - fl.length * 25 - 16, 25, '#fde68a', 'left', F('700', 18));
    }
  } else {
    // concept / summary
    header(ctx, scene, sceneIdx, ALL_SCENES.length);
    const top = 166;
    const hasRight = scene.formula || scene.example || scene.diagram;
    if (scene.diagram && !scene.formula) {
      drawDiagram(ctx, scene, 40, top, 640, 340, tGlobal, p);
      bulletsBlock(ctx, scene, 704, top, 536, top + 340, tGlobal, p, 19);
    } else if (hasRight) {
      bulletsBlock(ctx, scene, 40, top, 740, top + 400, tGlobal, p, 20);
      const rx = 804, rw = W - rx - 40;
      let ry = top;
      if (scene.formula) {
        const pr = easeOutBack(clamp01((p - 0.3) / 0.2));
        if (pr > 0) {
          ctx.save(); ctx.translate(rx + rw / 2, ry + 80); ctx.scale(pr, pr); ctx.translate(-rw / 2, -80);
          ctx.fillStyle = scene.accent + '2e';
          rr(ctx, 0, 0, rw, 160, 16); ctx.fill();
          ctx.strokeStyle = scene.accent; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.font = F('800', 16); ctx.fillStyle = scene.accent2;
          ctx.fillText('CÔNG THỨC / LƯU Ý', 18, 30);
          const ff = F('700', fitSize(ctx, scene.formula, 24, '700', rw - 36, 15));
          drawLines(ctx, wrap(ctx, scene.formula, ff, rw - 36, 4), 18, 42, 31, '#fff', 'left', ff);
          ctx.restore();
        }
        ry += 176;
      }
      if (scene.example) {
        const pr = clamp01((p - 0.5) / 0.18);
        if (pr > 0) {
          ctx.save(); ctx.globalAlpha = easeOut(pr);
          ctx.fillStyle = 'rgba(255,255,255,0.05)';
          rr(ctx, rx, ry, rw, 200, 16); ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.font = F('800', 16); ctx.fillStyle = scene.accent2;
          ctx.fillText('VÍ DỤ', rx + 18, ry + 30);
          const ef = F('500', fitSize(ctx, scene.example, 20, '500', rw - 36, 14));
          drawLines(ctx, wrap(ctx, scene.example, ef, rw - 36, 6), rx + 18, ry + 44, 27, '#e2e8f0', 'left', ef);
          ctx.restore();
        }
      }
    } else {
      bulletsBlock(ctx, scene, 40, top, W - 80, H - 130, tGlobal, p, 21);
      if (scene.formula) {
        const fl = wrap(ctx, scene.formula, F('700', 20), 1000, 2);
        ctx.fillStyle = scene.accent + '2e';
        rr(ctx, 40, H - 150, 1060, fl.length * 26 + 18, 12); ctx.fill();
        drawLines(ctx, fl, 58, H - 140, 26, '#fde68a', 'left', F('700', 20));
      }
    }
  }

  if (scene.kind !== 'cover') {
    noteStrip(ctx, scene, tGlobal, p);
    const grow = easeOutBack(clamp01(t / 0.6));
    if (grow > 0) drawMascot(ctx, scene, tGlobal, Math.max(0.01, grow));
  } else {
    drawMascot(ctx, scene, tGlobal, 1.15);
  }

  // Footer: tien trinh toan video
  const fx0 = 40, fx1 = W - 40, fy = H - 30;
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  rr(ctx, fx0, fy, fx1 - fx0, 7, 4); ctx.fill();
  const frac = totalGlobal > 0 ? clamp01(tGlobal / totalGlobal) : 0;
  const grad = ctx.createLinearGradient(fx0, 0, fx1, 0);
  grad.addColorStop(0, scene.accent); grad.addColorStop(1, scene.accent2);
  ctx.fillStyle = grad;
  rr(ctx, fx0, fy, Math.max(8, (fx1 - fx0) * frac), 7, 4); ctx.fill();
  // Vet sang chay tren thanh tien trinh
  const sheenX = fx0 + ((tGlobal * 60) % (fx1 - fx0));
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath(); ctx.arc(sheenX, fy + 3.5, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.font = F('600', 15); ctx.fillStyle = 'rgba(226,232,240,0.75)';
  ctx.fillText(`Cảnh ${sceneIdx} / ${ALL_SCENES.length}  ·  ${scene.part}`, fx0, fy - 10);

  ctx.restore();
}

function eraseInto(v: number): number { return clamp01(v); }

// ---------- CLI ----------
function arg(name: string): string | undefined {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  registerFonts();
  FPS = parseInt(arg('fps') ?? '30', 10);
  const out = arg('out') ?? 'out/video.mp4';
  const maxSeconds = arg('max-seconds') ? parseFloat(arg('max-seconds')!) : undefined;

  let scenes: Scene[] = ALL_SCENES;
  if (arg('chunk') !== undefined) {
    const chunks = chunkScenes(ALL_SCENES, 8);
    scenes = chunks[parseInt(arg('chunk')!, 10)] ?? [];
  } else if (arg('scenes')) {
    const ids = arg('scenes')!.split(',').map(s => s.trim());
    scenes = ALL_SCENES.filter(s => ids.includes(s.id));
  }

  // Offset toan video de thanh tien trinh dung voi toan bo film
  const firstIdx = ALL_SCENES.findIndex(s => scenes[0] && s.id === scenes[0].id);
  const offset = firstIdx > 0 ? ALL_SCENES.slice(0, firstIdx).reduce((a, s) => a + s.duration, 0) : 0;
  const fullTotal = ALL_SCENES.reduce((a, s) => a + s.duration, 0);

  // Nhac nen (sinh neu chua co)
  const musicPath = path.join(os.tmpdir(), `hk1-music-${process.pid}.wav`);
  if (!fs.existsSync(musicPath)) writeMusicWav(musicPath, 48);
  const ffmpegPath = process.env.FFMPEG_PATH
    ?? (() => { try { return execSync('which ffmpeg').toString().trim(); } catch { return require('@ffmpeg-installer/ffmpeg').path as string; } })();

  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const crf = arg('crf') ?? '20';
  const preset = arg('preset') ?? 'medium';
  const ff = spawn(ffmpegPath, [
    '-y',
    // Dung PNG pipe thay raw frame: getImageData cua @napi-rs/canvas ro ri ~4MB/frame (da kiem chung),
    // con encoder PNG khong ro ri. ffmpeg giai ma image2pipe o phia nhan.
    '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-s', `${W}x${H}`, '-i', '-',
    '-stream_loop', '-1', '-i', musicPath,
    '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-filter:a', 'volume=0.32',
    '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart',
    out,
  ], { stdio: ['pipe', 'pipe', 'pipe'] });
  let ffErr = '';
  ff.stderr.on('data', d => { ffErr += d.toString(); if (ffErr.length > 8000) ffErr = ffErr.slice(-8000); });
  const done = new Promise<number>((res) => ff.on('close', code => res(code ?? 1)));

  const canvas = createCanvas(W, H);
  const ctx: any = canvas.getContext('2d');
  let tGlobal = offset;
  let frames = 0;
  const started = Date.now();

  outer: for (let si = 0; si < scenes.length; si++) {
    const scene = scenes[si];
    const sceneIdx = ALL_SCENES.findIndex(s => s.id === scene.id) + 1;
    console.log(`[render] Canh ${sceneIdx}/${ALL_SCENES.length} ${scene.id} "${scene.title}" (${scene.duration}s)`);
    const sceneFrames = Math.round(scene.duration * FPS);
    for (let f = 0; f < sceneFrames; f++) {
      const t = f / FPS;
      if (maxSeconds !== undefined && tGlobal - offset >= maxSeconds) break outer;
      const p = t / scene.duration;
      drawScene(ctx, scene, t, p, tGlobal, fullTotal, sceneIdx);
      const buf = (canvas as any).toBuffer('image/png') as Buffer;
      ff.stdin.write(buf);
      // Chan luu luong: neu ffmpeg encode cham hon render, cho hang doi xoa bot thay vi phinh RAM toi OOM
      if (ff.stdin.writableLength > 6 * 1024 * 1024) {
        await new Promise<void>(r => ff.stdin.once('drain', () => r()));
      }
      tGlobal += 1 / FPS;
      frames++;
      if (frames % 900 === 0) {
        const el = (Date.now() - started) / 1000;
        console.log(`  ... ${frames} frames, ${Math.round(frames / Math.max(1, el))} fps xu ly, da qua ${el.toFixed(0)}s`);
      }
    }
  }
  ff.stdin.end();
  const code = await done;
  try { fs.unlinkSync(musicPath); } catch { /* ignore */ }
  if (code !== 0) { console.error('ffmpeg that bai, ma', code); console.error(ffErr.slice(-3000)); process.exit(1); }
  console.log(`[render] XONG: ${out} (${frames} frames, ${((Date.now() - started) / 1000).toFixed(1)}s)`);
}

main().catch(e => { console.error(e); process.exit(1); });
