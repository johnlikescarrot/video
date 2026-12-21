import type { SKRSContext2D } from '@napi-rs/canvas';
import type { DiagramSpec } from '../types.js';
import { clamp, easeInOutCubic, easeOutBack, easeOutExpo, lerp } from '../utils/easing.js';
import { drawRoundRect, truncateToWidth } from '../utils/text.js';
import { FONT_MONO, FONT_SANS, FONT_SERIF, hexToRgba, type SubjectTheme } from './theme.js';

function drawArrow(
  ctx: SKRSContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 3.5,
  headLen = 12
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(ang - 0.42), y2 - headLen * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - headLen * Math.cos(ang + 0.42), y2 - headLen * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawDiagram(
  ctx: SKRSContext2D,
  spec: DiagramSpec | undefined,
  x: number,
  y: number,
  w: number,
  h: number,
  localT: number,
  globalT: number,
  theme: SubjectTheme,
  beatPulse: number
): void {
  if (!spec || spec.type === 'none') return;

  const enter = easeOutExpo(localT / 0.65);
  ctx.save();
  ctx.globalAlpha = clamp(enter * 1.15);

  // Clean glass card container
  drawRoundRect(ctx, x, y + (1 - enter) * 18, w, h, 24);
  ctx.fillStyle = 'rgba(6, 10, 22, 0.56)';
  ctx.fill();
  ctx.strokeStyle = hexToRgba(theme.primary, 0.32 + beatPulse * 0.14);
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.translate(0, (1 - enter) * 18);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const pad = 28;
  const innerW = w - pad * 2;
  const innerH = h - pad * 2;

  switch (spec.type) {
    case 'orbit-subjects': {
      const subjects = [
        { name: 'NGỮ VĂN 10', sub: '60% Đọc · 40% Viết', color: '#F5C678', r: Math.min(w, h) * 0.34, speed: 0.38, a0: 0.2 },
        { name: 'TOÁN 10', sub: '34 câu/ý · 90p', color: '#38BDF8', r: Math.min(w, h) * 0.34, speed: 0.38, a0: 0.2 + Math.PI * 0.5 },
        { name: 'VẬT LÝ 10', sub: '70% TN · 30% TL', color: '#FB923C', r: Math.min(w, h) * 0.34, speed: 0.38, a0: 0.2 + Math.PI },
        { name: 'TIẾNG ANH 10', sub: '5 kĩ năng · 100%', color: '#34D399', r: Math.min(w, h) * 0.34, speed: 0.38, a0: 0.2 + Math.PI * 1.5 },
      ];
      // Concentric glowing rings
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(w, h) * (0.14 + i * 0.1), 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(theme.primary, 0.14 + i * 0.04);
        ctx.lineWidth = i === 2 ? 2 : 1;
        ctx.setLineDash(i === 3 ? [8, 8] : []);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Orbiting satellites
      for (const s of subjects) {
        const ang = s.a0 + globalT * s.speed;
        const sx = cx + Math.cos(ang) * s.r;
        const sy = cy + Math.sin(ang) * s.r * 0.82;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = hexToRgba(s.color, 0.35);
        ctx.lineWidth = 2;
        ctx.stroke();

        const pr = 64 + beatPulse * 4;
        const glow = ctx.createRadialGradient(sx, sy, 8, sx, sy, pr * 1.45);
        glow.addColorStop(0, hexToRgba(s.color, 0.42));
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, pr * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, pr, 0, Math.PI * 2);
        ctx.fillStyle = '#0B1224';
        ctx.fill();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 13px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.name, sx, sy - 8);
        ctx.fillStyle = s.color;
        ctx.font = `500 11px ${FONT_SANS}`;
        ctx.fillText(s.sub, sx, sy + 10);
      }

      // Central 10/10 core
      const coreR = 66 + beatPulse * 6;
      const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, coreR * 1.5);
      cg.addColorStop(0, 'rgba(251, 191, 36, 0.65)');
      cg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fillStyle = '#1E1505';
      ctx.fill();
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#FDE68A';
      ctx.font = `800 38px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.fillText('10/10', cx, cy - 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 13px ${FONT_SANS}`;
      ctx.fillText('MỤC TIÊU HKI', cx, cy + 22);
      ctx.textAlign = 'left';
      break;
    }

    case 'matrix-bars': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.fillText(truncateToWidth(ctx, spec.title, innerW), x + pad, y + pad + 18);
      const count = spec.bars.length;
      const top = y + pad + 56;
      const availH = h - pad * 2 - 64;
      const rowH = Math.min(72, availH / Math.max(1, count));
      spec.bars.forEach((b, i) => {
        const p = easeOutExpo((localT - i * 0.1) / 0.8);
        const by = top + i * rowH;
        const barColor = b.color ?? (i % 2 === 0 ? theme.primary : theme.secondary);
        ctx.fillStyle = theme.text;
        ctx.font = `600 18px ${FONT_SANS}`;
        ctx.fillText(truncateToWidth(ctx, b.label, innerW * 0.62), x + pad, by + 18);
        ctx.fillStyle = barColor;
        ctx.font = `700 18px ${FONT_MONO}`;
        ctx.textAlign = 'right';
        ctx.fillText(b.note ?? `${b.value}`, x + w - pad, by + 18);
        ctx.textAlign = 'left';

        const trackY = by + 28;
        const trackH = Math.max(14, Math.min(22, rowH * 0.32));
        drawRoundRect(ctx, x + pad, trackY, innerW, trackH, trackH / 2);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fill();

        const ratio = clamp((b.value / Math.max(0.001, b.max)) * p);
        if (ratio > 0.01) {
          const bw = Math.max(trackH, innerW * ratio);
          drawRoundRect(ctx, x + pad, trackY, bw, trackH, trackH / 2);
          const g = ctx.createLinearGradient(x + pad, 0, x + pad + bw, 0);
          g.addColorStop(0, barColor);
          g.addColorStop(1, '#FFFFFF');
          ctx.fillStyle = barColor;
          ctx.fill();
          // Shimmer dot traveling gently inside active bar
          const sx = x + pad + ((globalT * 90 + i * 70) % bw);
          ctx.fillStyle = 'rgba(255,255,255,0.32)';
          ctx.beginPath();
          ctx.arc(sx, trackY + trackH / 2, trackH * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      break;
    }

    case 'matrix-donut': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.fillText(truncateToWidth(ctx, spec.title, innerW), cx, y + pad + 18);
      const r = Math.min(innerW, innerH - 120) * 0.36;
      const dcy = cy - 16;
      const sweep = easeOutExpo(localT / 1.1);
      let ang = -Math.PI / 2 + Math.sin(globalT * 0.5) * 0.04;
      for (const seg of spec.segments) {
        const span = (seg.pct / 100) * Math.PI * 2 * sweep;
        ctx.beginPath();
        ctx.arc(cx, dcy, r, ang, ang + span);
        ctx.strokeStyle = seg.color;
        ctx.lineWidth = 34 + beatPulse * 3;
        ctx.lineCap = 'butt';
        ctx.stroke();
        ang += span;
      }
      ctx.fillStyle = theme.text;
      ctx.font = `800 32px ${FONT_SANS}`;
      ctx.fillText('100%', cx, dcy + 4);
      ctx.fillStyle = theme.muted;
      ctx.font = `600 15px ${FONT_SANS}`;
      ctx.fillText('10,0 điểm', cx, dcy + 30);

      // Legend
      const legY = y + h - pad - spec.segments.length * 28 + 8;
      ctx.textAlign = 'left';
      spec.segments.forEach((seg, i) => {
        const ly = legY + i * 28;
        ctx.fillStyle = seg.color;
        ctx.fillRect(x + pad + 10, ly - 10, 18, 14);
        ctx.fillStyle = theme.text;
        ctx.font = `600 17px ${FONT_SANS}`;
        ctx.fillText(`${seg.label}`, x + pad + 38, ly + 2);
        ctx.fillStyle = seg.color;
        ctx.textAlign = 'right';
        ctx.font = `700 17px ${FONT_MONO}`;
        ctx.fillText(`${seg.pct}%`, x + w - pad - 10, ly + 2);
        ctx.textAlign = 'left';
      });
      break;
    }

    case 'venn': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      // Outer universe box
      const bx = x + pad;
      const by = y + pad + 44;
      const bw = innerW;
      const bh = innerH - 96;
      drawRoundRect(ctx, bx, by, bw, bh, 18);
      ctx.strokeStyle = hexToRgba(theme.muted, 0.5);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = theme.muted;
      ctx.font = `600 16px ${FONT_MONO}`;
      ctx.fillText(`Ω (Tổng = ${spec.nTotal})`, bx + 16, by + 26);

      const sep = lerp(0, Math.min(bw * 0.145, 76), easeOutBack(clamp(localT / 0.9)));
      const vcy = by + bh * 0.52;
      const r = Math.min(bw * 0.25, bh * 0.37);
      const ax = cx - sep;
      const bxC = cx + sep;

      ctx.beginPath();
      ctx.arc(ax, vcy, r + beatPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(theme.primary, 0.25);
      ctx.fill();
      ctx.strokeStyle = theme.primary;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bxC, vcy, r + beatPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(theme.secondary, 0.25);
      ctx.fill();
      ctx.strokeStyle = theme.secondary;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Labels
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.primary;
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.fillText(spec.labelA, ax - r * 0.36, vcy - r - 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 32px ${FONT_MONO}`;
      ctx.fillText(`${spec.nA - spec.nBoth}`, ax - sep * 0.58, vcy + 8);

      ctx.fillStyle = theme.secondary;
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.fillText(spec.labelB, bxC + r * 0.36, vcy - r - 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 32px ${FONT_MONO}`;
      ctx.fillText(`${spec.nB - spec.nBoth}`, bxC + sep * 0.58, vcy + 8);

      // Both
      ctx.fillStyle = '#FDE68A';
      ctx.font = `800 28px ${FONT_MONO}`;
      ctx.fillText(`${spec.nBoth}`, cx, vcy + 6);
      ctx.font = `600 13px ${FONT_SANS}`;
      ctx.fillText('A ∩ B', cx, vcy + 28);

      const outside = spec.nTotal - (spec.nA + spec.nB - spec.nBoth);
      ctx.fillStyle = theme.accent;
      ctx.font = `700 19px ${FONT_MONO}`;
      ctx.fillText(spec.note ?? `Ngoài A∪B: ${outside}`, cx, by + bh - 18);
      ctx.textAlign = 'left';
      break;
    }

    case 'lp-polygon': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(truncateToWidth(ctx, spec.title, innerW), x + pad, y + pad + 18);
      const ox = x + pad + 42;
      const oy = y + h - pad - 42;
      const pw = innerW - 64;
      const ph = innerH - 110;
      const sx = (vx: number) => ox + (vx / spec.maxX) * pw;
      const sy = (vy: number) => oy - (vy / spec.maxY) * ph;

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 5; i++) {
        const gx = ox + (pw * i) / 5;
        const gy = oy - (ph * i) / 5;
        ctx.beginPath(); ctx.moveTo(gx, oy); ctx.lineTo(gx, oy - ph); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, gy); ctx.lineTo(ox + pw, gy); ctx.stroke();
      }
      // Axes
      drawArrow(ctx, ox - 8, oy, ox + pw + 18, oy, theme.muted, 2.5, 10);
      drawArrow(ctx, ox, oy + 8, ox, oy - ph - 18, theme.muted, 2.5, 10);
      ctx.fillStyle = theme.muted;
      ctx.font = `600 16px ${FONT_MONO}`;
      ctx.fillText('x', ox + pw + 22, oy + 6);
      ctx.fillText('y', ox - 20, oy - ph - 10);

      // Feasible polygon
      const pFill = easeOutExpo(localT / 1.0);
      if (spec.vertices.length >= 3) {
        ctx.beginPath();
        spec.vertices.forEach(([vx, vy], i) => {
          const px = lerp(ox, sx(vx), pFill);
          const py = lerp(oy, sy(vy), pFill);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fillStyle = hexToRgba(theme.primary, 0.24 + beatPulse * 0.08);
        ctx.fill();
        ctx.strokeStyle = theme.primary;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Vertex dots
        for (const [vx, vy] of spec.vertices) {
          ctx.beginPath();
          ctx.arc(sx(vx), sy(vy), 6, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.fillStyle = theme.muted;
          ctx.font = `600 14px ${FONT_MONO}`;
          ctx.fillText(`(${vx};${vy})`, sx(vx) + 8, sy(vy) - 6);
        }
      }

      // Animated sweeping iso-profit line
      const optX = sx(spec.optPoint[0]);
      const optY = sy(spec.optPoint[1]);
      const sweep = 0.5 + 0.5 * Math.sin(globalT * 1.1);
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = hexToRgba(theme.secondary, 0.78);
      ctx.lineWidth = 2.5;
      const lineShift = lerp(-65, 0, sweep);
      ctx.beginPath();
      ctx.moveTo(optX - 110 + lineShift, optY - 75);
      ctx.lineTo(optX + 110 + lineShift, optY + 75);
      ctx.stroke();
      ctx.restore();

      // Optimal point highlight
      const pulseR = 11 + Math.sin(globalT * 5) * 4;
      ctx.beginPath();
      ctx.arc(optX, optY, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = theme.secondary;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(optX, optY, 6, 0, Math.PI * 2);
      ctx.fillStyle = theme.secondary;
      ctx.fill();

      ctx.fillStyle = theme.secondary;
      ctx.font = `700 16px ${FONT_SANS}`;
      ctx.fillText(spec.optLabel, Math.max(ox + 8, Math.min(x + w - 210, optX - 50)), Math.max(y + 72, optY - 22));
      break;
    }

    case 'unit-circle': {
      const r = Math.min(innerW, innerH) * 0.34;
      const ucy = cy + 8;
      // Axes
      drawArrow(ctx, cx - r - 38, ucy + r * 0.35, cx + r + 38, ucy + r * 0.35, theme.muted, 2, 9);
      drawArrow(ctx, cx, ucy + r * 0.35 + 16, cx, ucy - r - 22, theme.muted, 2, 9);

      // Upper semicircle (0°..180°)
      ctx.beginPath();
      ctx.arc(cx, ucy + r * 0.35, r, Math.PI, 0, false);
      ctx.strokeStyle = hexToRgba(theme.primary, 0.55);
      ctx.lineWidth = 3;
      ctx.stroke();

      const osc = spec.angleDeg + Math.sin(globalT * 0.8) * 1.8;
      const rad = (osc * Math.PI) / 180;
      const px = cx + r * Math.cos(rad);
      const py = ucy + r * 0.35 - r * Math.sin(rad);

      // Angle arc
      ctx.beginPath();
      ctx.arc(cx, ucy + r * 0.35, 36, 0, -rad, true);
      ctx.strokeStyle = theme.secondary;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Supplementary mirror angle (180° - α)
      if (spec.showSupp) {
        const srad = Math.PI - rad;
        const spx = cx + r * Math.cos(srad);
        const spy = ucy + r * 0.35 - r * Math.sin(srad);
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(cx, ucy + r * 0.35);
        ctx.lineTo(spx, spy);
        ctx.strokeStyle = hexToRgba(theme.accent, 0.8);
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(spx, spy);
        ctx.strokeStyle = hexToRgba(theme.secondary, 0.6);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(spx, spy, 7, 0, Math.PI * 2);
        ctx.fillStyle = theme.accent;
        ctx.fill();
        ctx.fillStyle = theme.accent;
        ctx.font = `700 15px ${FONT_MONO}`;
        ctx.textAlign = 'right';
        ctx.fillText(`180°−α = ${Math.round(180 - spec.angleDeg)}°`, spx - 14, spy - 14);
        ctx.textAlign = 'left';
      }

      // Projections
      ctx.beginPath();
      ctx.moveTo(cx, ucy + r * 0.35);
      ctx.lineTo(px, ucy + r * 0.35);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px, ucy + r * 0.35);
      ctx.lineTo(px, py);
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 5;
      ctx.stroke();

      drawArrow(ctx, cx, ucy + r * 0.35, px, py, theme.secondary, 4, 12);
      ctx.beginPath();
      ctx.arc(px, py, 8 + beatPulse * 2, 0, Math.PI * 2);
      ctx.fillStyle = theme.secondary;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.text;
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.fillText(spec.label ?? `Đường tròn lượng giác (α = ${spec.angleDeg}°)`, cx, y + pad + 20);
      ctx.font = `600 17px ${FONT_MONO}`;
      ctx.fillStyle = '#34D399';
      ctx.fillText(`sin(${spec.angleDeg}°) = ${Math.sin((spec.angleDeg * Math.PI) / 180).toFixed(3)}`, cx - 105, y + h - 34);
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(`cos(${spec.angleDeg}°) = ${Math.cos((spec.angleDeg * Math.PI) / 180).toFixed(3)}`, cx + 105, y + h - 34);
      ctx.textAlign = 'left';
      break;
    }

    case 'triangle-survey': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const baseY = y + h - 78;
      const p = easeOutExpo(localT / 0.8);
      if (spec.mode === 'height' || spec.mode === 'firefighter') {
        const bx = x + w * 0.72;
        const topY = lerp(baseY, y + 105, p);
        // Building rectangle
        ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
        ctx.fillRect(bx, topY, 64, baseY - topY);
        ctx.strokeStyle = theme.muted;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, topY, 64, baseY - topY);
        // Ground
        ctx.strokeStyle = theme.muted;
        ctx.beginPath(); ctx.moveTo(x + 36, baseY); ctx.lineTo(x + w - 36, baseY); ctx.stroke();

        const ax = x + w * 0.16;
        const cxP = x + w * 0.42;
        // Animated sight rays
        const pulse = 0.65 + 0.35 * Math.sin(globalT * 4);
        ctx.strokeStyle = hexToRgba(theme.secondary, pulse);
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ax, baseY); ctx.lineTo(bx, topY); ctx.stroke();
        ctx.strokeStyle = hexToRgba(theme.accent, pulse);
        ctx.beginPath(); ctx.moveTo(cxP, baseY); ctx.lineTo(bx, topY); ctx.stroke();

        ctx.fillStyle = theme.text;
        ctx.font = `700 17px ${FONT_MONO}`;
        spec.labels.forEach((lbl, i) => {
          ctx.fillText(lbl, x + pad + (i % 2) * (innerW * 0.48), y + h - 22 - Math.floor(i / 2) * 24);
        });
      } else {
        // Generic glowing triangle ABC
        const Ax = cx - innerW * 0.3;
        const Ay = baseY - 22;
        const Bx = cx + innerW * 0.32;
        const By = baseY - 22;
        const Cx = cx - innerW * 0.04 + Math.sin(globalT * 0.7) * 4;
        const Cy = y + 115;
        ctx.beginPath();
        ctx.moveTo(Ax, Ay);
        ctx.lineTo(Bx, By);
        ctx.lineTo(Cx, Cy);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(theme.primary, 0.18 + beatPulse * 0.06);
        ctx.fill();
        ctx.strokeStyle = theme.primary;
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.fillStyle = theme.secondary;
        ctx.font = `700 20px ${FONT_SANS}`;
        ctx.fillText('A', Ax - 22, Ay + 6);
        ctx.fillText('B', Bx + 10, By + 6);
        ctx.fillText('C', Cx - 6, Cy - 14);
        ctx.fillStyle = theme.text;
        ctx.font = `600 16px ${FONT_MONO}`;
        spec.labels.forEach((lbl, i) => {
          ctx.fillText(lbl, x + pad, y + h - 22 - (spec.labels.length - 1 - i) * 24);
        });
      }
      break;
    }

    case 'vectors': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const ox = cx - 40;
      const oy = cy + 60;
      const p = easeOutExpo(localT / 0.85);
      const wob = Math.sin(globalT * 1.4) * 5;
      if (spec.vectors && spec.vectors.length > 0) {
        const scale = Math.min(innerW, innerH - 80) * 0.36;
        for (const v of spec.vectors) {
          drawArrow(
            ctx,
            cx + v.x1 * scale,
            cy + 14 - v.y1 * scale,
            lerp(cx + v.x1 * scale, cx + v.x2 * scale, p),
            lerp(cy + 14 - v.y1 * scale, cy + 14 - v.y2 * scale, p),
            v.color ?? theme.primary,
            4.5,
            13
          );
          ctx.fillStyle = v.color ?? theme.text;
          ctx.font = `700 16px ${FONT_MONO}`;
          ctx.fillText(v.label, cx + v.x2 * scale + 8, cy + 14 - v.y2 * scale - 6);
        }
      } else if (spec.mode === 'forces') {
        const len = 120 * p;
        const a1 = -Math.PI / 6;
        const a2 = Math.PI / 6;
        const f1x = ox + len * Math.cos(a1);
        const f1y = oy + len * Math.sin(a1);
        const f2x = ox + len * Math.cos(a2);
        const f2y = oy + len * Math.sin(a2);
        const rx = ox + (f1x - ox) + (f2x - ox);
        const ry = oy + (f1y - oy) + (f2y - oy);
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.moveTo(f1x, f1y); ctx.lineTo(rx, ry); ctx.lineTo(f2x, f2y); ctx.stroke();
        ctx.setLineDash([]);
        drawArrow(ctx, ox, oy, f1x, f1y, theme.primary, 4, 12);
        drawArrow(ctx, ox, oy, f2x, f2y, theme.accent, 4, 12);
        drawArrow(ctx, ox, oy, rx, ry, theme.secondary, 5, 14);
        drawArrow(ctx, ox, oy, ox - (rx - ox), oy - (ry - oy), '#F43F5E', 4, 12);
        ctx.fillStyle = theme.secondary;
        ctx.font = `700 18px ${FONT_MONO}`;
        ctx.fillText('F₁+F₂', rx + 8, ry + 6);
        ctx.fillStyle = '#F43F5E';
        ctx.fillText('F₃ cân bằng', ox - (rx - ox) - 18, oy - 22);
      } else {
        // Parallelogram law animated
        const ax = ox + 150 * p;
        const ay = oy + 10;
        const bx = ox + 55 * p;
        const by = oy - 125 * p + wob * 0.4;
        const dx = ax + (bx - ox);
        const dy = ay + (by - oy);
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(dx, dy); ctx.lineTo(bx, by); ctx.stroke();
        ctx.setLineDash([]);
        drawArrow(ctx, ox, oy, ax, ay, theme.primary, 4.5, 13);
        drawArrow(ctx, ox, oy, bx, by, theme.accent, 4.5, 13);
        drawArrow(ctx, ox, oy, dx, dy, theme.secondary, 5.5, 14);
        ctx.fillStyle = theme.primary;
        ctx.font = `700 19px ${FONT_MONO}`;
        ctx.fillText('u⃗', ax + 8, ay + 6);
        ctx.fillStyle = theme.accent;
        ctx.fillText('v⃗', bx - 22, by - 8);
        ctx.fillStyle = theme.secondary;
        ctx.fillText('u⃗ + v⃗', dx + 10, dy - 6);
      }
      break;
    }

    case 'boxplot': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const bx = x + pad + 26;
      const bw = innerW - 52;
      const bcy = cy + 8;
      const p = easeOutExpo(localT / 0.9);
      const span = Math.max(1e-6, spec.max - spec.min);
      const px = (v: number) => bx + ((v - spec.min) / span) * bw;

      // Axis line
      ctx.strokeStyle = theme.muted;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, bcy + 78); ctx.lineTo(bx + bw, bcy + 78); ctx.stroke();

      // Whiskers
      ctx.strokeStyle = theme.text;
      ctx.lineWidth = 3;
      const midX = px(spec.med);
      ctx.beginPath();
      ctx.moveTo(lerp(midX, px(spec.min), p), bcy);
      ctx.lineTo(lerp(midX, px(spec.max), p), bcy);
      ctx.stroke();

      // Box Q1..Q3
      const x1 = lerp(midX, px(spec.q1), p);
      const x3 = lerp(midX, px(spec.q3), p);
      drawRoundRect(ctx, x1, bcy - 44, Math.max(6, x3 - x1), 88, 10);
      ctx.fillStyle = hexToRgba(theme.primary, 0.34 + beatPulse * 0.08);
      ctx.fill();
      ctx.strokeStyle = theme.primary;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Median bar glowing
      ctx.strokeStyle = theme.secondary;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(midX, bcy - 50); ctx.lineTo(midX, bcy + 50); ctx.stroke();

      // Labels
      const marks = [
        { v: spec.min, l: 'Min', yOff: 104, c: theme.muted },
        { v: spec.q1, l: 'Q₁', yOff: -62, c: theme.primary },
        { v: spec.med, l: 'Me', yOff: 104, c: theme.secondary },
        { v: spec.q3, l: 'Q₃', yOff: -62, c: theme.primary },
        { v: spec.max, l: 'Max', yOff: 104, c: theme.muted },
      ];
      ctx.textAlign = 'center';
      for (const m of marks) {
        const mx = px(m.v);
        ctx.fillStyle = m.c;
        ctx.font = `700 16px ${FONT_MONO}`;
        ctx.fillText(`${m.l}=${m.v}`, mx, bcy + m.yOff);
      }
      if (spec.extra) {
        ctx.fillStyle = theme.accent;
        ctx.font = `700 18px ${FONT_SANS}`;
        ctx.fillText(spec.extra, cx, y + h - 26);
      }
      ctx.textAlign = 'left';
      break;
    }

    case 'histogram': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const maxV = Math.max(...spec.bars.map((b) => b.value), 1);
      const bx = x + pad + 16;
      const by = y + h - pad - 48;
      const bw = innerW - 32;
      const bh = innerH - 120;
      const gap = 8;
      const colW = (bw - gap * (spec.bars.length - 1)) / Math.max(1, spec.bars.length);

      spec.bars.forEach((b, i) => {
        const p = easeOutExpo((localT - i * 0.05) / 0.7);
        const barH = (b.value / maxV) * bh * p;
        const cxB = bx + i * (colW + gap);
        const isHi = i === spec.highlightIdx;
        drawRoundRect(ctx, cxB, by - barH, colW, Math.max(4, barH), 6);
        ctx.fillStyle = isHi ? theme.secondary : theme.primary;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = theme.muted;
        ctx.font = `600 14px ${FONT_MONO}`;
        ctx.fillText(b.label, cxB + colW / 2, by + 22);
        ctx.fillStyle = theme.text;
        ctx.font = `700 14px ${FONT_MONO}`;
        if (barH > 18) ctx.fillText(`${b.value}`, cxB + colW / 2, by - barH - 8);
      });
      ctx.textAlign = 'left';
      break;
    }

    case 'dt-graph':
    case 'vt-graph': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const ox = x + pad + 48;
      const oy = y + h - pad - 52;
      const pw = innerW - 76;
      const ph = innerH - 128;
      const maxX = Math.max(...spec.points.map((p) => p[0]), 1);
      const maxY = Math.max(...spec.points.map((p) => p[1]), 1);
      const sx = (vx: number) => ox + (vx / maxX) * pw;
      const sy = (vy: number) => oy - (vy / maxY) * ph;

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(ox, oy - (ph * i) / 4); ctx.lineTo(ox + pw, oy - (ph * i) / 4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox + (pw * i) / 4, oy); ctx.lineTo(ox + (pw * i) / 4, oy - ph); ctx.stroke();
      }
      drawArrow(ctx, ox, oy, ox + pw + 18, oy, theme.muted, 2.5, 10);
      drawArrow(ctx, ox, oy, ox, oy - ph - 18, theme.muted, 2.5, 10);
      ctx.fillStyle = theme.muted;
      ctx.font = `600 15px ${FONT_MONO}`;
      ctx.fillText(spec.xLabel, ox + pw - 20, oy + 26);
      ctx.fillText(spec.yLabel, ox - 36, oy - ph - 14);

      // Shaded area for v-t graph
      if (spec.type === 'vt-graph' && spec.points.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(sx(spec.points[0][0]), oy);
        for (const [px, py] of spec.points) ctx.lineTo(sx(px), sy(py));
        ctx.lineTo(sx(spec.points[spec.points.length - 1][0]), oy);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(theme.secondary, 0.18);
        ctx.fill();
      }

      // Curve
      ctx.beginPath();
      spec.points.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(sx(px), sy(py));
        else ctx.lineTo(sx(px), sy(py));
      });
      ctx.strokeStyle = theme.primary;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Animated tracer dot moving along curve continuously
      const u = (globalT * 0.25) % 1;
      const segF = u * Math.max(1, spec.points.length - 1);
      const idx = Math.min(spec.points.length - 2, Math.floor(segF));
      const frac = segF - idx;
      const p0 = spec.points[Math.max(0, idx)];
      const p1 = spec.points[Math.max(0, idx + 1)] ?? p0;
      const tx = sx(lerp(p0[0], p1[0], frac));
      const ty = sy(lerp(p0[1], p1[1], frac));

      ctx.beginPath();
      ctx.arc(tx, ty, 12 + beatPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(theme.secondary, 0.35);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.fillStyle = theme.secondary;
      ctx.fill();

      const note = spec.type === 'dt-graph' ? spec.slopeNote : spec.areaNote;
      if (note) {
        ctx.fillStyle = theme.secondary;
        ctx.font = `700 17px ${FONT_MONO}`;
        ctx.fillText(note, x + pad, y + h - 22);
      }
      break;
    }

    case 'projectile': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const ox = x + pad + 32;
      const groundY = y + h - pad - 44;
      const pw = innerW - 64;
      const ph = innerH - 120;
      const rad = (spec.angleDeg * Math.PI) / 180;
      const vx0 = spec.v0 * Math.cos(rad);
      const vy0 = spec.v0 * Math.sin(rad);
      const disc = vy0 * vy0 + 2 * spec.g * spec.h;
      const tFlight = (vy0 + Math.sqrt(Math.max(0, disc))) / spec.g;
      const maxRange = Math.max(1, vx0 * tFlight);
      const hPeak = spec.h + (vy0 * vy0) / (2 * spec.g);
      const maxH = Math.max(1, hPeak * 1.15);

      const sx = (m: number) => ox + (m / maxRange) * pw;
      const sy = (m: number) => groundY - (m / maxH) * ph;

      // Ground
      ctx.strokeStyle = theme.muted;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox - 10, groundY); ctx.lineTo(ox + pw + 18, groundY); ctx.stroke();

      // Dotted trajectory curve
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * tFlight;
        const px = sx(vx0 * t);
        const py = sy(Math.max(0, spec.h + vy0 * t - 0.5 * spec.g * t * t));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = hexToRgba(theme.primary, 0.72);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Optional volleyball net
      if (spec.netX !== undefined && spec.netH !== undefined) {
        const nx = sx(spec.netX);
        ctx.strokeStyle = '#F43F5E';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(nx, groundY); ctx.lineTo(nx, sy(spec.netH)); ctx.stroke();
        const netLbl = `Lưới ${spec.netH}m`;
        ctx.font = `700 13px ${FONT_MONO}`;
        const nw = ctx.measureText(netLbl).width + 14;
        drawRoundRect(ctx, nx - nw - 8, sy(spec.netH) + 8, nw, 24, 6);
        ctx.fillStyle = 'rgba(10, 10, 20, 0.88)';
        ctx.fill();
        ctx.strokeStyle = '#F43F5E';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#FDA4AF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(netLbl, nx - nw / 2 - 8, sy(spec.netH) + 20);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }

      // Live flying ball looping smoothly!
      const tCur = ((globalT * 0.48) % 1) * tFlight;
      const bx = sx(vx0 * tCur);
      const by = sy(Math.max(0, spec.h + vy0 * tCur - 0.5 * spec.g * tCur * tCur));
      const vyCur = vy0 - spec.g * tCur;

      // Velocity component arrows (vx constant, vy changes!)
      drawArrow(ctx, bx, by, bx + 46, by, '#34D399', 3.5, 10);
      drawArrow(ctx, bx, by, bx, by - clamp(vyCur, -30, 30) * 1.4, '#F43F5E', 3.5, 10);

      ctx.beginPath();
      ctx.arc(bx, by, 10 + beatPulse * 2, 0, Math.PI * 2);
      ctx.fillStyle = theme.secondary;
      ctx.fill();

      ctx.fillStyle = theme.text;
      ctx.font = `600 16px ${FONT_MONO}`;
      ctx.fillText(`t_bay = ${tFlight.toFixed(2)}s  ·  L = ${maxRange.toFixed(1)}m  ·  H_max = ${hPeak.toFixed(1)}m`, x + pad, y + h - 18);
      break;
    }

    case 'free-body': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const wob = Math.sin(globalT * 2.2) * 3;
      const bcy = cy + 6 + wob;
      if (spec.mode === 'inclined') {
        const ang = ((spec.angleDeg ?? 30) * Math.PI) / 180;
        const bx1 = x + pad + 20;
        const by1 = y + h - pad - 54;
        const len = innerW - 60;
        const tx = bx1 + len * Math.cos(ang * 0.6);
        const ty = by1 - len * Math.sin(ang * 0.6);
        ctx.beginPath(); ctx.moveTo(bx1, by1); ctx.lineTo(tx, by1); ctx.lineTo(tx, ty); ctx.closePath();
        ctx.fillStyle = 'rgba(148,163,184,0.16)'; ctx.fill();
        ctx.strokeStyle = theme.muted; ctx.lineWidth = 3; ctx.stroke();

        const mx = lerp(bx1, tx, 0.55);
        const my = lerp(by1, ty, 0.55);
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(-ang * 0.6);
        drawRoundRect(ctx, -28, -42, 56, 42, 6);
        ctx.fillStyle = hexToRgba(theme.primary, 0.4); ctx.fill();
        ctx.strokeStyle = theme.primary; ctx.lineWidth = 2.5; ctx.stroke();
        drawArrow(ctx, 0, -21, 0, -90, '#34D399', 4, 11); // N
        drawArrow(ctx, 0, -21, -72, -21, '#F43F5E', 3.5, 10); // Px/Fms
        ctx.restore();
        drawArrow(ctx, mx, my - 18, mx, my + 82, '#FBBF24', 4.5, 12); // P
      } else if (spec.mode === 'falling-oil') {
        // Container of oil
        drawRoundRect(ctx, cx - 90, y + 76, 180, innerH - 120, 14);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.14)'; ctx.fill();
        ctx.strokeStyle = theme.muted; ctx.lineWidth = 3; ctx.stroke();
        const sy = y + 115 + ((globalT * 52) % (innerH - 200));
        ctx.beginPath(); ctx.arc(cx, sy, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#94A3B8'; ctx.fill();
        drawArrow(ctx, cx, sy, cx, sy + 68, '#F43F5E', 4, 11); // P
        drawArrow(ctx, cx, sy, cx, sy - 50, '#2DD4BF', 4, 11); // FA + Fc
      } else {
        // Horizontal block
        const groundY = cy + 60;
        ctx.strokeStyle = theme.muted; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x + pad, groundY); ctx.lineTo(x + w - pad, groundY); ctx.stroke();
        const bx = cx - 48 + Math.sin(globalT * 1.4) * 14;
        drawRoundRect(ctx, bx, groundY - 68, 96, 68, 10);
        ctx.fillStyle = hexToRgba(theme.primary, 0.32); ctx.fill();
        ctx.strokeStyle = theme.primary; ctx.lineWidth = 3; ctx.stroke();
        drawArrow(ctx, bx + 48, groundY - 34, bx + 148, groundY - 34, theme.secondary, 4.5, 12); // Fk
        drawArrow(ctx, bx + 48, groundY - 34, bx - 44, groundY - 34, '#F43F5E', 4, 11); // Fms
        drawArrow(ctx, bx + 48, groundY - 34, bx + 48, groundY - 122, '#34D399', 4, 11); // N
        drawArrow(ctx, bx + 48, groundY - 34, bx + 48, groundY + 46, '#FBBF24', 4, 11); // P
      }
      ctx.fillStyle = theme.text;
      ctx.font = `600 16px ${FONT_MONO}`;
      spec.labels.forEach((lbl, i) => {
        ctx.fillText(lbl, x + pad, y + h - 18 - (spec.labels.length - 1 - i) * 22);
      });
      void bcy;
      break;
    }

    case 'photogate': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      // Vertical free-fall stand
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx - 10, y + 72, 12, innerH - 110);
      ctx.fillRect(cx - 70, y + h - 68, 140, 14);
      // Two photogates
      const g1Y = y + 135;
      const g2Y = y + h - 135;
      for (const [gy, lbl] of [[g1Y, 'Cổng quang (1)'], [g2Y, 'Cổng quang (2)']] as const) {
        ctx.fillStyle = theme.secondary;
        ctx.fillRect(cx - 45, gy, 72, 12);
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 45, gy + 6); ctx.lineTo(cx + 27, gy + 6); ctx.stroke();
        ctx.fillStyle = theme.text;
        ctx.font = `600 15px ${FONT_SANS}`;
        ctx.fillText(lbl, cx + 40, gy + 10);
      }
      // Falling steel ball
      const phase = (globalT * 0.65) % 1;
      const fallY = y + 92 + phase * phase * (y + h - 180 - y);
      ctx.beginPath(); ctx.arc(cx - 32, Math.min(g2Y + 35, fallY), 12, 0, Math.PI * 2);
      ctx.fillStyle = '#E2E8F0'; ctx.fill();
      // Digital timer readout
      drawRoundRect(ctx, x + pad, y + h - 118, 170, 56, 10);
      ctx.fillStyle = '#0F172A'; ctx.fill();
      ctx.strokeStyle = '#2DD4BF'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#2DD4BF';
      ctx.font = `700 26px ${FONT_MONO}`;
      ctx.fillText(`t=${(phase * 0.45).toFixed(3)}s`, x + pad + 18, y + h - 81);
      break;
    }

    case 'poetry-scene': {
      // Painterly animated Vietnamese literary backdrop!
      const sky = ctx.createLinearGradient(x, y, x, y + h);
      if (spec.mood === 'summer-noon') {
        sky.addColorStop(0, '#5B2333');
        sky.addColorStop(0.55, '#B45309');
        sky.addColorStop(1, '#422006');
      } else if (spec.mood === 'epic') {
        sky.addColorStop(0, '#1E1B4B');
        sky.addColorStop(0.6, '#7C2D12');
        sky.addColorStop(1, '#1C1917');
      } else {
        sky.addColorStop(0, '#1F2937');
        sky.addColorStop(0.6, '#4A1D2B');
        sky.addColorStop(1, '#1A0D12');
      }
      ctx.save();
      drawRoundRect(ctx, x + 6, y + 6, w - 12, h - 12, 20);
      ctx.clip();
      ctx.fillStyle = sky;
      ctx.fillRect(x, y, w, h);

      // Glowing Sun / Moon orb
      const orbY = y + h * 0.3;
      const orbG = ctx.createRadialGradient(cx, orbY, 12, cx, orbY, 140 + beatPulse * 14);
      orbG.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
      orbG.addColorStop(0.4, 'rgba(245, 198, 120, 0.32)');
      orbG.addColorStop(1, 'rgba(245, 198, 120, 0)');
      ctx.fillStyle = orbG;
      ctx.beginPath(); ctx.arc(cx, orbY, 150, 0, Math.PI * 2); ctx.fill();

      // Floating kite in summer-noon mood
      if (spec.mood === 'summer-noon') {
        const kx = cx + 95 + Math.sin(globalT * 0.9) * 26;
        const ky = y + h * 0.28 + Math.cos(globalT * 1.1) * 14;
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx - 80, y + h); ctx.quadraticCurveTo(cx + 10, y + h * 0.6, kx, ky); ctx.stroke();
        ctx.fillStyle = '#FEF3C7';
        ctx.beginPath(); ctx.moveTo(kx, ky - 18); ctx.lineTo(kx + 16, ky); ctx.lineTo(kx, ky + 18); ctx.lineTo(kx - 16, ky); ctx.closePath(); ctx.fill();
      }

      // Rolling golden rice waves / hills
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const base = y + h * (0.64 + layer * 0.11);
        ctx.moveTo(x, y + h);
        for (let px = 0; px <= w; px += 20) {
          const wave = Math.sin(px * 0.012 + globalT * (0.7 + layer * 0.3) + layer * 1.7) * (14 - layer * 2);
          ctx.lineTo(x + px, base + wave);
        }
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(layer === 0 ? '#D97706' : layer === 1 ? '#92400E' : '#451A03', 0.62 + layer * 0.12);
        ctx.fill();
      }

      // Golden fireflies / petals drifting upward
      for (let i = 0; i < 16; i++) {
        const fx = x + ((i * 83 + Math.sin(globalT * 0.7 + i) * 35) % w);
        const fy = y + h - (((globalT * (18 + (i % 5) * 6) + i * 61) % (h + 20)));
        ctx.fillStyle = hexToRgba('#FEF08A', 0.35 + 0.35 * Math.sin(globalT * 3 + i));
        ctx.beginPath(); ctx.arc(fx, fy, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = '#FFFBEB';
      ctx.font = `italic 700 22px ${FONT_SERIF}`;
      ctx.textAlign = 'center';
      ctx.fillText(spec.title, cx, y + h - 32);
      ctx.restore();
      ctx.textAlign = 'left';
      break;
    }

    case 'rhyme-meter': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(`VẦN & NHỊP · ${spec.device}`, x + pad, y + pad + 18);
      spec.lines.forEach((ln, i) => {
        const ly = y + 125 + i * 74;
        const p = easeOutExpo((localT - i * 0.18) / 0.6);
        ctx.globalAlpha = clamp(p);
        ctx.fillStyle = theme.text;
        ctx.font = `italic 600 21px ${FONT_SERIF}`;
        ctx.fillText(truncateToWidth(ctx, ln, innerW - 36), x + pad + (1 - p) * 20, ly);
        // Rhythm bar underneath
        ctx.fillStyle = hexToRgba(theme.primary, 0.3 + beatPulse * 0.25);
        ctx.fillRect(x + pad, ly + 12, innerW * p, 3);
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = theme.secondary;
      ctx.font = `700 18px ${FONT_MONO}`;
      ctx.fillText(`Gieo vần: ${spec.rhymeWord}`, x + pad, y + h - 30);
      break;
    }

    case 'essay-pillars': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const colW = (innerW - 24 * (spec.pillars.length - 1)) / Math.max(1, spec.pillars.length);
      spec.pillars.forEach((pl, i) => {
        const p = easeOutExpo((localT - i * 0.16) / 0.75);
        const px = x + pad + i * (colW + 24);
        const ph = (innerH - 96) * (0.65 + (i === 1 ? 0.3 : 0.15)) * p;
        const py = y + h - pad - ph;
        drawRoundRect(ctx, px, py, colW, ph, 14);
        ctx.fillStyle = hexToRgba(i === 1 ? theme.secondary : theme.primary, 0.22);
        ctx.fill();
        ctx.strokeStyle = i === 1 ? theme.secondary : theme.primary;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 18px ${FONT_SANS}`;
        ctx.fillText(truncateToWidth(ctx, pl.head, colW - 18), px + 10, py + 32);
        ctx.fillStyle = theme.muted;
        ctx.font = `500 14px ${FONT_SANS}`;
        ctx.fillText(truncateToWidth(ctx, pl.body, colW - 18), px + 10, py + 60);
      });
      break;
    }

    case 'audio-wave': {
      // Drawn vector waveform badge instead of emoji (safe on DejaVu/Noto)
      ctx.fillStyle = theme.primary;
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.textBaseline = 'middle';
      ctx.fillText(`♪  LISTENING: ${spec.speakerA} ↔ ${spec.speakerB}`, x + pad, y + pad + 14);
      ctx.textBaseline = 'top';
      // Animated equalizer bars
      const bars = 26;
      const bw = (innerW - 12) / bars;
      const wy = y + 128;
      for (let i = 0; i < bars; i++) {
        const amp = 14 + Math.abs(Math.sin(globalT * 6 + i * 0.65)) * 42 * (0.65 + beatPulse * 0.45);
        drawRoundRect(ctx, x + pad + i * bw, wy - amp / 2, Math.max(4, bw - 5), amp, 4);
        ctx.fillStyle = i % 2 === 0 ? theme.primary : theme.secondary;
        ctx.fill();
      }
      spec.lines.slice(0, 4).forEach((ln, i) => {
        ctx.fillStyle = i % 2 === 0 ? theme.text : theme.secondary;
        ctx.font = `500 16px ${FONT_SANS}`;
        ctx.fillText(truncateToWidth(ctx, ln, innerW), x + pad, y + 205 + i * 44);
      });
      break;
    }

    case 'grammar-timeline': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const ty = cy + 8;
      drawArrow(ctx, x + pad, ty, x + w - pad, ty, theme.muted, 4, 14);
      const marks = [
        { x: x + pad + innerW * 0.2, lbl: 'PAST' },
        { x: x + pad + innerW * 0.55, lbl: 'NOW' },
        { x: x + pad + innerW * 0.85, lbl: 'FUTURE' },
      ];
      ctx.textAlign = 'center';
      for (const m of marks) {
        ctx.beginPath(); ctx.arc(m.x, ty, 7, 0, Math.PI * 2);
        ctx.fillStyle = theme.text; ctx.fill();
        ctx.fillStyle = theme.muted; ctx.font = `700 15px ${FONT_MONO}`;
        ctx.fillText(m.lbl, m.x, ty + 32);
      }
      // Highlight bar depending on tense
      const sweep = 0.5 + 0.5 * Math.sin(globalT * 2.2);
      let sx1 = marks[0].x;
      let sx2 = marks[1].x;
      if (spec.active === 'future') { sx1 = marks[1].x; sx2 = marks[2].x; }
      else if (spec.active === 'past-cont') { sx1 = marks[0].x - 50; sx2 = marks[0].x + 90; }
      drawRoundRect(ctx, sx1, ty - 28, sx2 - sx1, 14, 7);
      ctx.fillStyle = hexToRgba(theme.secondary, 0.72);
      ctx.fill();
      const curX = lerp(sx1, sx2, sweep);
      ctx.beginPath(); ctx.arc(curX, ty - 21, 9 + beatPulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = theme.primary; ctx.fill();
      ctx.textAlign = 'left';
      break;
    }

    case 'arrange-blocks': {
      ctx.fillStyle = theme.primary;
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.fillText(spec.title, x + pad, y + pad + 18);
      const tOrder = easeInOutCubic(clamp((localT - 1.5) / 1.5));
      spec.ordered.slice(0, 6).forEach((lbl, i) => {
        const sIdx = Math.max(0, spec.scrambled.indexOf(lbl));
        const yFrom = y + 84 + sIdx * 52;
        const yTo = y + 84 + i * 52;
        const cyB = lerp(yFrom, yTo, tOrder);
        drawRoundRect(ctx, x + pad, cyB, innerW, 42, 10);
        ctx.fillStyle = tOrder > 0.8 ? hexToRgba(theme.primary, 0.3) : 'rgba(255,255,255,0.08)';
        ctx.fill();
        ctx.strokeStyle = tOrder > 0.8 ? theme.primary : theme.muted;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = theme.text;
        ctx.font = `700 16px ${FONT_MONO}`;
        ctx.textBaseline = 'middle';
        ctx.fillText(truncateToWidth(ctx, `${i + 1}. ${lbl}`, innerW - 28), x + pad + 14, cyB + 21);
        ctx.textBaseline = 'top';
      });
      break;
    }

    case 'scoreboard': {
      const r = Math.min(w, h) * 0.34;
      const p = easeOutExpo(localT / 1.2);
      const shown = (spec.score * p).toFixed(1);
      ctx.beginPath();
      ctx.arc(cx, cy - 12, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 20;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 12, r, -Math.PI / 2, -Math.PI / 2 + (spec.score / Math.max(1, spec.total)) * Math.PI * 2 * p);
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 20 + beatPulse * 4;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FDE68A';
      ctx.font = `800 68px ${FONT_SANS}`;
      ctx.fillText(shown, cx, cy + 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.fillText(`/ ${spec.total}.0  ·  ${spec.label}`, cx, cy + 52);
      ctx.textAlign = 'left';
      break;
    }
  }

  ctx.restore();
}
