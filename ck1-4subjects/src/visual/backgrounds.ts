import type { SKRSContext2D } from '@napi-rs/canvas';
import type { SubjectPalette } from '../config.js';
import type { SubjectId } from '../types.js';
import { FONTS } from '../fonts.js';
import { hexToRgba } from './theme.js';

const GHOST_WORDS: Record<SubjectId, string[]> = {
  'ngu-van-10': ['THƠ CA', 'TRỮ TÌNH', 'BIỂU ĐẠT', 'NGHỊ LUẬN', 'TÂM HỒN'],
  'toan-10': ['VECTƠ', 'SIN COS', 'MỆNH ĐỀ', 'TỌA ĐỘ', 'PHƯƠNG SAI'],
  'vat-li-10': ['NEWTON', 'GIA TỐC', 'NÉM XIÊN', 'MA SÁT', 'ĐỘNG LỰC'],
  'tieng-anh-10': ['LISTENING', 'GRAMMAR', 'READING', 'SPEAKING', 'GLOBAL'],
};

function pseudo(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function drawLivingBackground(
  ctx: SKRSContext2D,
  w: number,
  h: number,
  subjectId: SubjectId,
  palette: SubjectPalette,
  globalT: number,
  chapterIdx: number,
  intensity = 1,
): void {
  // 1. Multi-stop diagonal cinematic base gradient (shifts gently with chapter & time)
  const shift = Math.sin(globalT * 0.14 + chapterIdx * 0.7) * 0.08;
  const baseGrad = ctx.createLinearGradient(0, 0, w * (1 + shift), h);
  baseGrad.addColorStop(0, palette.bg0);
  baseGrad.addColorStop(0.55, palette.bg1);
  baseGrad.addColorStop(1, palette.bg2);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Breathing accent radial glows (OpenDesign house-style ambient depth)
  const gx1 = w * (0.18 + 0.08 * Math.sin(globalT * 0.21 + chapterIdx));
  const gy1 = h * (0.22 + 0.07 * Math.cos(globalT * 0.17 + chapterIdx * 0.5));
  const gr1 = ctx.createRadialGradient(gx1, gy1, 10, gx1, gy1, w * 0.42);
  gr1.addColorStop(0, hexToRgba(palette.accent, 0.14 * intensity));
  gr1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr1;
  ctx.fillRect(0, 0, w, h);

  const gx2 = w * (0.82 + 0.06 * Math.cos(globalT * 0.19 + chapterIdx * 1.1));
  const gy2 = h * (0.76 + 0.07 * Math.sin(globalT * 0.15));
  const gr2 = ctx.createRadialGradient(gx2, gy2, 10, gx2, gy2, w * 0.38);
  gr2.addColorStop(0, hexToRgba(palette.accent2, 0.12 * intensity));
  gr2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr2;
  ctx.fillRect(0, 0, w, h);

  // 3. Subject-specific kinetic geometry layer (moves EVERY frame!)
  ctx.save();
  if (subjectId === 'toan-10') {
    // Drifting coordinate grid + glowing sine ribbon + lattice nodes
    const step = 80;
    const ox = (globalT * 12) % step;
    const oy = (globalT * 7) % step;
    ctx.strokeStyle = hexToRgba(palette.accent, 0.055);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -step + ox; x < w + step; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = -step + oy; y < h + step; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Animated sine wave ribbons
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      ctx.strokeStyle = hexToRgba(k === 0 ? palette.accent : palette.accent2, 0.09);
      ctx.lineWidth = k === 0 ? 2.2 : 1.5;
      for (let x = 0; x <= w; x += 24) {
        const y =
          h * (k === 0 ? 0.84 : 0.78) +
          Math.sin(x * 0.0045 + globalT * (0.6 + k * 0.25) + k * 1.4) * (32 + k * 14) +
          Math.cos(x * 0.002 - globalT * 0.35) * 16;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Floating geometric triangles & hexagons
    for (let i = 0; i < 8; i++) {
      const cx = (pseudo(i * 13 + 1) * w + globalT * (8 + i * 2.5)) % (w + 160) - 80;
      const cy = pseudo(i * 17 + 2) * h + Math.sin(globalT * 0.5 + i) * 24;
      const r = 18 + pseudo(i * 7) * 34;
      const sides = i % 2 === 0 ? 3 : 6;
      const rot = globalT * (0.22 + (i % 3) * 0.1) * (i % 2 === 0 ? 1 : -1);
      ctx.beginPath();
      for (let s = 0; s < sides; s++) {
        const ang = rot + (s / sides) * Math.PI * 2;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = hexToRgba(i % 3 === 0 ? palette.accent2 : palette.accent, 0.11);
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  } else if (subjectId === 'vat-li-10') {
    // Cosmic orbital rings + moving satellites + parabolic star arcs
    const ocx = w * 0.82;
    const ocy = h * 0.28;
    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const rr = 140 + rIdx * 105 + Math.sin(globalT * 0.35 + rIdx) * 8;
      ctx.beginPath();
      ctx.ellipse(ocx, ocy, rr * 1.15, rr * 0.62, -0.22, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(rIdx % 2 === 0 ? palette.accent : palette.accent2, 0.08);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      const ang = globalT * (0.28 - rIdx * 0.04) * (rIdx % 2 === 0 ? 1 : -1) + rIdx * 1.6;
      const sx = ocx + Math.cos(ang) * rr * 1.15 * Math.cos(-0.22) - Math.sin(ang) * rr * 0.62 * Math.sin(-0.22);
      const sy = ocy + Math.cos(ang) * rr * 1.15 * Math.sin(-0.22) + Math.sin(ang) * rr * 0.62 * Math.cos(-0.22);
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(rIdx % 2 === 0 ? palette.accent : palette.accent2, 0.35);
      ctx.fill();
    }
    // Subtle vector field ticks
    for (let gx = 100; gx < w; gx += 180) {
      for (let gy = 140; gy < h - 80; gy += 160) {
        const ang = Math.sin(gx * 0.003 + globalT * 0.5) * Math.cos(gy * 0.004 - globalT * 0.3) * 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + Math.cos(ang) * 20, gy + Math.sin(ang) * 20);
        ctx.strokeStyle = hexToRgba(palette.accent, 0.065);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  } else if (subjectId === 'ngu-van-10') {
    // Flowing ink-wash mountain/silk horizon waves + floating warm golden motes
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 32) {
        const y =
          h -
          95 -
          layer * 62 -
          Math.sin(x * 0.0028 + globalT * (0.18 + layer * 0.06) + layer * 2.1) * 34 -
          Math.cos(x * 0.006 - globalT * 0.12 + layer) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(layer === 0 ? palette.accent : palette.accent2, 0.032 + layer * 0.01);
      ctx.fill();
    }
    // Stylized drifting calligraphic petals / sparks
    for (let i = 0; i < 20; i++) {
      const px = (pseudo(i * 19 + 5) * w + globalT * (10 + (i % 5) * 3) + Math.sin(globalT * 0.7 + i) * 28) % (w + 60) - 30;
      const py = (pseudo(i * 23 + 9) * h + globalT * (6 + (i % 4) * 2.5)) % (h + 60) - 30;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(globalT * 0.4 + i);
      ctx.beginPath();
      ctx.ellipse(0, 0, 7 + (i % 4) * 2, 2.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(i % 3 === 0 ? palette.accent2 : palette.accent, 0.14);
      ctx.fill();
      ctx.restore();
    }
  } else {
    // Tiếng Anh 10: concentric studio soundwave rings + global constellation arcs
    const rcx = w * 0.14;
    const rcy = h * 0.85;
    for (let i = 0; i < 6; i++) {
      const phase = ((globalT * 0.25 + i / 6) % 1);
      const rad = 60 + phase * 620;
      ctx.beginPath();
      ctx.arc(rcx, rcy, rad, 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(i % 2 === 0 ? palette.accent : palette.accent2, (1 - phase) * 0.11);
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    // Subtle connected dots (global communication network)
    const nodes: Array<[number, number]> = [];
    for (let i = 0; i < 16; i++) {
      nodes.push([
        pseudo(i * 11 + 3) * w + Math.sin(globalT * 0.28 + i * 1.3) * 38,
        pseudo(i * 29 + 7) * h + Math.cos(globalT * 0.24 + i * 0.9) * 28,
      ]);
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dist = Math.hypot(dx, dy);
        if (dist < 280) {
          ctx.beginPath();
          ctx.moveTo(nodes[i][0], nodes[i][1]);
          ctx.lineTo(nodes[j][0], nodes[j][1]);
          ctx.strokeStyle = hexToRgba(palette.accent2, (1 - dist / 280) * 0.085);
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(nodes[i][0], nodes[i][1], 3.2, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(i % 2 === 0 ? palette.accent : palette.accent2, 0.22);
      ctx.fill();
    }
  }

  // 4. Slow-drifting floating star/dust particles (universal ambient polish)
  for (let i = 0; i < 28; i++) {
    const px = (pseudo(i * 37 + 11) * w + globalT * (7 + (i % 5) * 2.2)) % w;
    const py = (pseudo(i * 41 + 13) * h - globalT * (4 + (i % 4) * 1.5) + h * 10) % h;
    const rad = 1.4 + pseudo(i * 53) * 2.6;
    const alpha = 0.09 + 0.14 * (0.5 + 0.5 * Math.sin(globalT * (1.2 + (i % 4) * 0.35) + i * 1.7));
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(i % 3 === 0 ? palette.accent2 : palette.fg, alpha);
    ctx.fill();
  }

  // 5. Large ghost watermark word slowly drifting (OpenDesign signature depth)
  const words = GHOST_WORDS[subjectId];
  const ghost = words[chapterIdx % words.length];
  ctx.font = `800 220px ${FONTS.display}`;
  ctx.fillStyle = hexToRgba(palette.fg, 0.028);
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  const driftX = Math.sin(globalT * 0.12) * 34;
  ctx.fillText(ghost, w - 40 + driftX, h - 72);

  // 6. Subtle top hairline accent sheen moving continuously across the screen
  const scanX = ((globalT * 110) % (w + 400)) - 200;
  const sheen = ctx.createLinearGradient(scanX - 180, 0, scanX + 180, 0);
  sheen.addColorStop(0, 'rgba(0,0,0,0)');
  sheen.addColorStop(0.5, hexToRgba(palette.accent, 0.55));
  sheen.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, 3);

  ctx.restore();
}
