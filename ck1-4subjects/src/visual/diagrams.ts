import type { SKRSContext2D } from '@napi-rs/canvas';
import type { SubjectPalette } from '../config.js';
import type { DiagramSpec } from '../types.js';
import { FONTS } from '../fonts.js';
import {
  clamp,
  drawGlassCard,
  drawWrappedText,
  easeOutCubic,
  easeOutExpo,
  hexToRgba,
  lerp,
} from './theme.js';

function drawArrow(
  ctx: SKRSContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 3.2,
  headSize = 13,
): void {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headSize * Math.cos(ang - 0.42), y2 - headSize * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - headSize * Math.cos(ang + 0.42), y2 - headSize * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawDiagram(
  ctx: SKRSContext2D,
  spec: DiagramSpec,
  x: number,
  y: number,
  w: number,
  h: number,
  palette: SubjectPalette,
  localT: number,
  sceneDur: number,
  globalT: number,
): void {
  if (spec.kind === 'none') return;

  const p = easeOutExpo(clamp(localT / 1.2));
  const reveal = easeOutCubic(clamp((localT - 0.25) / 1.6));

  drawGlassCard(ctx, x, y, w, h, {
    radius: 22,
    fill: 'rgba(10, 14, 26, 0.42)',
    stroke: palette.border,
    lineWidth: 1.5,
    accentTopBar: palette.accent,
  });

  // Diagram title header (clamped cleanly inside box width)
  ctx.save();
  ctx.font = `700 22px ${FONTS.sans}`;
  ctx.fillStyle = palette.accent;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText(spec.title, x + 28, y + 20, Math.max(80, w - 56));
  ctx.restore();

  const ix = x + 26;
  const iy = y + 60;
  const iw = w - 52;
  const ih = h - 82;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 8, y + 52, w - 16, h - 60);
  ctx.clip();

  switch (spec.kind) {
    case 'matrix-bars': {
      const maxVal = Math.max(1, ...spec.items.map((i) => i.value));
      const rowH = Math.min(64, Math.max(38, ih / Math.max(1, spec.items.length)));
      spec.items.forEach((item, idx) => {
        const bp = easeOutExpo(clamp((localT - 0.15 - idx * 0.12) / 0.9));
        const ry = iy + idx * rowH + 8;
        const barMaxW = iw - 190;
        const barW = barMaxW * (item.value / maxVal) * bp;
        const color =
          item.colorKey === 'accent2'
            ? palette.accent2
            : item.colorKey === 'ok'
              ? palette.ok
              : item.colorKey === 'muted'
                ? palette.fgSoft
                : palette.accent;
        ctx.font = `600 20px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label, ix + 4, ry + rowH * 0.34);

        const trackY = ry + rowH * 0.54;
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(ix + 4, trackY, barMaxW, 14);
        const pulse = 0.92 + 0.08 * Math.sin(globalT * 2.5 + idx);
        ctx.fillStyle = color;
        ctx.fillRect(ix + 4, trackY, Math.max(4, barW * pulse), 14);

        ctx.font = `700 21px ${FONTS.mono}`;
        ctx.fillStyle = color;
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.round(item.value * bp * 10) / 10}${item.unit ?? ''}`, ix + iw - 4, trackY + 6);
      });
      break;
    }

    case 'venn': {
      const cx = ix + iw / 2;
      const cy = iy + ih / 2 - 4;
      const r = Math.min(iw * 0.27, ih * 0.36);
      const offset = r * 0.62 * lerp(1.35, 1, p);
      const ax = cx - offset;
      const bx = cx + offset;
      const pulse = 0.16 + 0.08 * Math.sin(globalT * 2.2);

      // Bounding box U
      ctx.strokeStyle = hexToRgba(palette.fgMuted, 0.35);
      ctx.lineWidth = 1.6;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(ix + 16, iy + 14, iw - 32, ih - 28);
      ctx.setLineDash([]);

      // Circles
      ctx.beginPath();
      ctx.arc(ax, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(palette.accent, spec.highlight === 'diffA' ? 0.34 : 0.18 + (spec.highlight === 'union' ? pulse : 0));
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(bx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(palette.accent2, 0.18 + (spec.highlight === 'union' ? pulse : 0));
      ctx.fill();
      ctx.strokeStyle = palette.accent2;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Intersection glow
      if (spec.highlight === 'intersection' || spec.highlight === 'all') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(ax, cy, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.beginPath();
        ctx.arc(bx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(palette.ok, 0.22 + pulse);
        ctx.fill();
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 22px ${FONTS.sans}`;
      ctx.fillStyle = palette.accent;
      ctx.fillText(spec.setALabel, ax - r * 0.2, cy - r - 24);
      ctx.fillStyle = palette.accent2;
      ctx.fillText(spec.setBLabel, bx + r * 0.2, cy - r - 24);

      ctx.font = `700 28px ${FONTS.mono}`;
      ctx.fillStyle = palette.fg;
      ctx.fillText(spec.onlyA, ax - r * 0.42, cy);
      ctx.fillText(spec.onlyB, bx + r * 0.42, cy);
      ctx.fillStyle = palette.ok;
      ctx.fillText(spec.both, cx, cy);

      if (spec.outside) {
        ctx.font = `600 18px ${FONTS.mono}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.textAlign = 'right';
        ctx.fillText(`Ngoài: ${spec.outside}`, ix + iw - 30, iy + ih - 32);
      }
      break;
    }

    case 'halfplane-lp': {
      const gx0 = ix + 64;
      const gy0 = iy + ih - 62;
      const gw = iw - 96;
      const gh = ih - 122;
      const sx = (vx: number) => gx0 + (vx / spec.xMax) * gw;
      const sy = (vy: number) => gy0 - (vy / spec.yMax) * gh;

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let k = 0; k <= 5; k++) {
        const px = gx0 + (gw * k) / 5;
        ctx.beginPath();
        ctx.moveTo(px, gy0 - gh);
        ctx.lineTo(px, gy0);
        ctx.stroke();
        const py = gy0 - (gh * k) / 5;
        ctx.beginPath();
        ctx.moveTo(gx0, py);
        ctx.lineTo(gx0 + gw, py);
        ctx.stroke();
      }
      // Axes
      drawArrow(ctx, gx0, gy0, gx0 + gw + 18, gy0, palette.fgMuted, 2, 10);
      drawArrow(ctx, gx0, gy0, gx0, gy0 - gh - 18, palette.fgMuted, 2, 10);
      ctx.font = `600 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.fgMuted;
      ctx.fillText('x', gx0 + gw + 22, gy0 + 4);
      ctx.fillText('y', gx0 - 20, gy0 - gh - 14);

      // Feasible polygon
      if (spec.vertices.length >= 3) {
        ctx.save();
        ctx.beginPath();
        spec.vertices.forEach(([vx, vy], idx) => {
          if (idx === 0) ctx.moveTo(sx(vx), sy(vy));
          else ctx.lineTo(sx(vx), sy(vy));
        });
        ctx.closePath();
        ctx.fillStyle = hexToRgba(palette.accent, 0.24 * reveal);
        ctx.fill();
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();

        // Moving objective line sweeping toward optimal vertex
        const sweep = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(globalT * 0.9 - 1.2));
        const opt = spec.vertices[Math.min(spec.optimalIndex, spec.vertices.length - 1)];
        const lx = opt[0] * sweep;
        const ly = opt[1] * sweep;
        ctx.save();
        ctx.strokeStyle = palette.accent2;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([10, 7]);
        ctx.beginPath();
        ctx.moveTo(sx(Math.max(0, lx - spec.xMax * 0.5)), sy(Math.min(spec.yMax, ly + spec.yMax * 0.35)));
        ctx.lineTo(sx(Math.min(spec.xMax, lx + spec.xMax * 0.5)), sy(Math.max(0, ly - spec.yMax * 0.35)));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Vertices dots
        spec.vertices.forEach(([vx, vy], idx) => {
          const isOpt = idx === spec.optimalIndex;
          const pr = isOpt ? 9 + 3 * Math.sin(globalT * 4) : 6;
          ctx.beginPath();
          ctx.arc(sx(vx), sy(vy), pr, 0, Math.PI * 2);
          ctx.fillStyle = isOpt ? palette.accent2 : palette.accent;
          ctx.fill();
          ctx.font = `700 17px ${FONTS.mono}`;
          ctx.fillStyle = isOpt ? palette.accent2 : palette.fg;
          ctx.textAlign = 'left';
          ctx.fillText(`(${vx};${vy})`, sx(vx) + 10, sy(vy) - 10);
        });
      }

      // Objective & constraints footer
      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent2;
      ctx.textAlign = 'left';
      ctx.fillText(spec.objectiveLabel, ix + 16, iy + 14);
      ctx.font = `500 16px ${FONTS.mono}`;
      ctx.fillStyle = palette.fgMuted;
      ctx.fillText(spec.constraints.join('  •  '), ix + 16, iy + ih - 24);
      break;
    }

    case 'unit-circle': {
      const cx = ix + iw / 2;
      const cy = iy + ih * 0.72;
      const r = Math.min(iw * 0.36, ih * 0.55);
      // Axes
      drawArrow(ctx, cx - r - 40, cy, cx + r + 40, cy, palette.fgMuted, 2, 9);
      drawArrow(ctx, cx, cy + 28, cx, cy - r - 42, palette.fgMuted, 2, 9);

      // Semicircle 0°–180°
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0, false);
      ctx.strokeStyle = hexToRgba(palette.accent, 0.7);
      ctx.lineWidth = 3;
      ctx.stroke();

      // Animated sweeping angle toward target
      const sweepDeg = spec.angleDeg * p + Math.sin(globalT * 1.4) * 2.2;
      const rad = (sweepDeg * Math.PI) / 180;
      const px = cx + Math.cos(rad) * r;
      const py = cy - Math.sin(rad) * r;

      // Dashed projections
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = palette.ok;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, cy);
      ctx.moveTo(px, py);
      ctx.lineTo(cx, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle arc
      ctx.beginPath();
      ctx.arc(cx, cy, 42, -rad, 0, false);
      ctx.strokeStyle = palette.accent2;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Radius vector
      drawArrow(ctx, cx, cy, px, py, palette.accent2, 4, 12);

      // Supplementary angle mirror
      if (spec.showSupplement) {
        const supRad = Math.PI - rad;
        const sx2 = cx + Math.cos(supRad) * r;
        const sy2 = cy - Math.sin(supRad) * r;
        drawArrow(ctx, cx, cy, sx2, sy2, hexToRgba(palette.accent, 0.75), 2.5, 10);
        ctx.beginPath();
        ctx.arc(sx2, sy2, 6, 0, Math.PI * 2);
        ctx.fillStyle = palette.accent;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent2;
      ctx.fill();

      ctx.font = `700 20px ${FONTS.mono}`;
      ctx.fillStyle = palette.fg;
      ctx.textAlign = 'left';
      ctx.fillText(`α = ${spec.angleDeg}°`, ix + 16, iy + 22);
      ctx.fillStyle = palette.ok;
      ctx.fillText(`sin α = ${Math.sin((spec.angleDeg * Math.PI) / 180).toFixed(3)}`, ix + 16, iy + 54);
      ctx.fillStyle = palette.accent;
      ctx.fillText(`cos α = ${Math.cos((spec.angleDeg * Math.PI) / 180).toFixed(3)}`, ix + 16, iy + 86);
      ctx.font = `500 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.fgMuted;
      ctx.textAlign = 'center';
      ctx.fillText('sin(180°−α) = sin α   |   cos(180°−α) = −cos α', cx, iy + ih - 14);
      break;
    }

    case 'triangle-law': {
      // Position triangle nicely using law of cosines
      const cosA = clamp((spec.b * spec.b + spec.c * spec.c - spec.a * spec.a) / (2 * spec.b * spec.c), -0.95, 0.95);
      const sinA = Math.sqrt(Math.max(0.05, 1 - cosA * cosA));
      const scale = Math.min((iw * 0.62) / Math.max(1, spec.c), (ih * 0.52) / Math.max(1, spec.b * sinA));
      const ox = ix + iw * 0.18;
      const oy = iy + ih * 0.72;
      const Ax = ox;
      const Ay = oy;
      const Bx = ox + spec.c * scale;
      const By = oy;
      const Cx = ox + spec.b * cosA * scale;
      const Cy = oy - spec.b * sinA * scale;

      const drawP = easeOutCubic(clamp(localT / 1.1));
      ctx.beginPath();
      ctx.moveTo(Ax, Ay);
      ctx.lineTo(lerp(Ax, Bx, drawP), lerp(Ay, By, drawP));
      ctx.lineTo(lerp(Ax, Cx, drawP), lerp(Ay, Cy, drawP));
      ctx.closePath();
      ctx.fillStyle = hexToRgba(palette.accent, 0.16);
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Animated pulse dots on vertices
      const rDot = 6 + 2 * Math.sin(globalT * 3);
      for (const [vx, vy, lbl] of [
        [Ax, Ay, spec.labelA],
        [Bx, By, spec.labelB],
        [Cx, Cy, spec.labelC],
      ] as Array<[number, number, string]>) {
        ctx.beginPath();
        ctx.arc(vx, vy, rDot, 0, Math.PI * 2);
        ctx.fillStyle = palette.accent2;
        ctx.fill();
        ctx.font = `700 24px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.textAlign = 'center';
        ctx.fillText(lbl, vx + (vy < Ay ? 0 : vx < Bx ? -22 : 22), vy + (vy < Ay ? -20 : 20));
      }

      // Side labels
      ctx.font = `700 20px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent;
      ctx.fillText(`c = ${spec.c}`, (Ax + Bx) / 2, Ay + 28);
      ctx.fillText(`b = ${spec.b}`, (Ax + Cx) / 2 - 36, (Ay + Cy) / 2);
      ctx.fillText(`a = ${spec.a}`, (Bx + Cx) / 2 + 38, (By + Cy) / 2);

      // Formula box
      ctx.fillStyle = palette.accent2;
      ctx.font = `700 21px ${FONTS.mono}`;
      ctx.textAlign = 'center';
      ctx.fillText(spec.formula, ix + iw / 2, iy + ih - 18);
      break;
    }

    case 'vector-plane': {
      const cx = ix + iw * 0.48;
      const cy = iy + ih * 0.56;
      const range = Math.max(2, spec.gridRange);
      const unit = Math.min((iw * 0.4) / range, (ih * 0.42) / range);

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      for (let k = -range; k <= range; k++) {
        ctx.beginPath();
        ctx.moveTo(cx + k * unit, cy - range * unit);
        ctx.lineTo(cx + k * unit, cy + range * unit);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - range * unit, cy - k * unit);
        ctx.lineTo(cx + range * unit, cy - k * unit);
        ctx.stroke();
      }
      drawArrow(ctx, cx - range * unit - 16, cy, cx + range * unit + 18, cy, palette.fgMuted, 2, 9);
      drawArrow(ctx, cx, cy + range * unit + 16, cx, cy - range * unit - 18, palette.fgMuted, 2, 9);

      spec.vectors.forEach((v, idx) => {
        const vp = easeOutExpo(clamp((localT - 0.15 - idx * 0.25) / 0.85));
        const x1 = cx + v.x0 * unit;
        const y1 = cy - v.y0 * unit;
        const x2 = x1 + v.dx * unit * vp;
        const y2 = y1 - v.dy * unit * vp;
        const col =
          v.colorKey === 'accent2'
            ? palette.accent2
            : v.colorKey === 'ok'
              ? palette.ok
              : v.colorKey === 'warn'
                ? palette.warn
                : palette.accent;
        drawArrow(ctx, x1, y1, x2, y2, col, 4, 13);
        ctx.font = `700 20px ${FONTS.sans}`;
        ctx.fillStyle = col;
        ctx.textAlign = x2 > ix + iw - 125 ? 'right' : 'left';
        ctx.fillText(v.label, x2 + (x2 > ix + iw - 125 ? -10 : 10), y2 - 12);
      });

      if (spec.resultantLabel) {
        ctx.font = `700 20px ${FONTS.sans}`;
        ctx.fillStyle = palette.ok;
        ctx.textAlign = 'center';
        ctx.fillText(spec.resultantLabel, cx, iy + ih - 14);
      }
      break;
    }

    case 'stats-box': {
      const vals = [...spec.values].sort((a, b) => a - b);
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const span = Math.max(1, maxV - minV);
      const pad = span * 0.12;
      const lo = minV - pad;
      const hi = maxV + pad;
      const px = (v: number) => ix + 36 + ((v - lo) / (hi - lo)) * (iw - 72);
      const axisY = iy + ih * 0.62;

      // Axis
      ctx.strokeStyle = palette.fgMuted;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ix + 24, axisY);
      ctx.lineTo(ix + iw - 24, axisY);
      ctx.stroke();

      // Scatter dots
      vals.forEach((v, idx) => {
        const dp = easeOutCubic(clamp((localT - idx * 0.06) / 0.5));
        const isOut = spec.outliers.includes(v);
        ctx.beginPath();
        ctx.arc(px(v), axisY - 12 * dp, isOut ? 9 : 6, 0, Math.PI * 2);
        ctx.fillStyle = isOut ? palette.bad : hexToRgba(palette.accent, 0.85);
        ctx.fill();
      });

      // Box plot
      const boxY = iy + ih * 0.3;
      const boxH = 58;
      const x1 = px(spec.q1);
      const x2 = px(spec.q2);
      const x3 = px(spec.q3);
      const wMin = px(Math.min(...vals.filter((v) => !spec.outliers.includes(v))));
      const wMax = px(Math.max(...vals.filter((v) => !spec.outliers.includes(v))));

      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wMin, boxY + boxH / 2);
      ctx.lineTo(x1, boxY + boxH / 2);
      ctx.moveTo(x3, boxY + boxH / 2);
      ctx.lineTo(wMax, boxY + boxH / 2);
      ctx.moveTo(wMin, boxY + 12);
      ctx.lineTo(wMin, boxY + boxH - 12);
      ctx.moveTo(wMax, boxY + 12);
      ctx.lineTo(wMax, boxY + boxH - 12);
      ctx.stroke();

      ctx.fillStyle = hexToRgba(palette.accent, 0.25 * p);
      ctx.fillRect(x1, boxY, Math.max(4, (x3 - x1) * p), boxH);
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 3;
      ctx.strokeRect(x1, boxY, Math.max(4, (x3 - x1) * p), boxH);

      // Median line
      ctx.strokeStyle = palette.accent2;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x2, boxY - 6);
      ctx.lineTo(x2, boxY + boxH + 6);
      ctx.stroke();

      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = palette.accent;
      ctx.fillText(`Q1=${spec.q1}`, x1, boxY - 14);
      ctx.fillStyle = palette.accent2;
      ctx.fillText(`Q2=${spec.q2}`, x2, boxY + boxH + 26);
      ctx.fillStyle = palette.accent;
      ctx.fillText(`Q3=${spec.q3}`, x3, boxY - 14);

      ctx.fillStyle = palette.fg;
      ctx.font = `600 19px ${FONTS.mono}`;
      const statsStr = `ΔQ = ${spec.iqr}` + (spec.mean !== undefined ? `  |  x̄ = ${spec.mean}` : '') + (spec.stdDev !== undefined ? `  |  s = ${spec.stdDev}` : '');
      ctx.fillText(statsStr, ix + iw / 2, iy + ih - 24);
      break;
    }

    case 'dt-graph': {
      const gx0 = ix + 64;
      const gy0 = iy + ih - 54;
      const gw = iw - 96;
      const gh = ih - 102;
      const maxX = Math.max(1, ...spec.points.map((pt) => pt[0]));
      const minY = Math.min(0, ...spec.points.map((pt) => pt[1]));
      const maxY = Math.max(10, ...spec.points.map((pt) => pt[1]));
      const sx = (tx: number) => gx0 + (tx / maxX) * gw;
      const sy = (dy: number) => gy0 - ((dy - minY) / (maxY - minY)) * gh;

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const py = gy0 - (gh * i) / 4;
        ctx.beginPath();
        ctx.moveTo(gx0, py);
        ctx.lineTo(gx0 + gw, py);
        ctx.stroke();
      }
      drawArrow(ctx, gx0, gy0, gx0 + gw + 18, gy0, palette.fgMuted, 2, 10);
      drawArrow(ctx, gx0, gy0, gx0, gy0 - gh - 18, palette.fgMuted, 2, 10);
      ctx.font = `600 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.fgMuted;
      ctx.fillText(spec.xLabel, gx0 + gw - 16, gy0 + 28);
      ctx.fillText(spec.yLabel, gx0 - 52, gy0 - gh - 12);

      // Graph polyline
      ctx.beginPath();
      spec.points.forEach(([tx, dy], idx) => {
        if (idx === 0) ctx.moveTo(sx(tx), sy(dy));
        else ctx.lineTo(sx(tx), sy(dy));
      });
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Highlight moving tracer particle looping smoothly along the curve
      const prog = ((globalT * 0.16) % 1) * (spec.points.length - 1);
      const seg = Math.min(spec.points.length - 2, Math.floor(prog));
      const frac = prog - seg;
      const [x1, y1] = spec.points[seg];
      const [x2, y2] = spec.points[seg + 1];
      const tx = lerp(x1, x2, frac);
      const ty = lerp(y1, y2, frac);
      ctx.beginPath();
      ctx.arc(sx(tx), sy(ty), 9, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent2;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx(tx), sy(ty), 16 + 4 * Math.sin(globalT * 5), 0, Math.PI * 2);
      ctx.strokeStyle = hexToRgba(palette.accent2, 0.5);
      ctx.lineWidth = 2;
      ctx.stroke();

      if (spec.note) {
        ctx.font = `600 18px ${FONTS.sans}`;
        ctx.fillStyle = palette.accent2;
        ctx.textAlign = 'left';
        ctx.fillText(spec.note, gx0 + 10, iy + 18);
      }
      break;
    }

    case 'projectile': {
      const gx0 = ix + 52;
      const gy0 = iy + ih - 58;
      const gw = iw - 96;
      const gh = ih - 122;
      const rad = (spec.angleDeg * Math.PI) / 180;
      const vx = spec.v0 * Math.cos(rad);
      const vy0 = spec.mode === 'horizontal' ? 0 : spec.v0 * Math.sin(rad);
      const h0 = Math.max(0.01, spec.h0);
      const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * spec.g * h0)) / spec.g;
      const maxRange = Math.max(1, vx * tFlight);
      const maxH = Math.max(h0, h0 + (vy0 * vy0) / (2 * spec.g));

      const sx = (px: number) => gx0 + (px / maxRange) * gw * 0.92;
      const sy = (py: number) => gy0 - (py / maxH) * gh * 0.88;

      // Ground
      ctx.strokeStyle = palette.fgMuted;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(gx0 - 16, gy0);
      ctx.lineTo(gx0 + gw + 16, gy0);
      ctx.stroke();

      // Cliff if horizontal
      if (spec.h0 > 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(gx0 - 30, sy(spec.h0), 30, gy0 - sy(spec.h0));
      }

      // Trajectory parabola
      ctx.beginPath();
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * tFlight;
        const px = vx * t;
        const py = Math.max(0, h0 + vy0 * t - 0.5 * spec.g * t * t);
        if (i === 0) ctx.moveTo(sx(px), sy(py));
        else ctx.lineTo(sx(px), sy(py));
      }
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = hexToRgba(palette.accent, 0.72);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);

      // Live looping ball with decomposed vx & vy vectors!
      const tNow = ((globalT * 0.35) % 1) * tFlight;
      const bx = vx * tNow;
      const by = Math.max(0, h0 + vy0 * tNow - 0.5 * spec.g * tNow * tNow);
      const vyNow = vy0 - spec.g * tNow;
      drawArrow(ctx, sx(bx), sy(by), sx(bx) + 58, sy(by), palette.ok, 3, 10);
      drawArrow(ctx, sx(bx), sy(by), sx(bx), sy(by) - vyNow * 2.1, palette.accent2, 3, 10);
      ctx.beginPath();
      ctx.arc(sx(bx), sy(by), 10, 0, Math.PI * 2);
      ctx.fillStyle = palette.fg;
      ctx.fill();

      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.ok;
      ctx.textAlign = 'left';
      ctx.fillText(`vₓ = ${vx.toFixed(1)} m/s`, sx(bx) + 18, sy(by) - 18);
      ctx.fillStyle = palette.accent;
      ctx.fillText(`t = ${tFlight.toFixed(2)} s  |  L = ${maxRange.toFixed(1)} m  |  Hmax = ${maxH.toFixed(1)} m`, ix + 16, iy + ih - 18);
      break;
    }

    case 'force-diagram': {
      const cx = ix + iw * 0.5;
      const cy = iy + ih * 0.54;
      if (spec.surface === 'incline') {
        const ang = (-spec.angleDeg * Math.PI) / 180;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.strokeStyle = palette.fgMuted;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-iw * 0.36, 36);
        ctx.lineTo(iw * 0.36, 36);
        ctx.stroke();
        ctx.fillStyle = hexToRgba(palette.accent, 0.2);
        ctx.fillRect(-44, -22, 88, 56);
        ctx.strokeStyle = palette.accent;
        ctx.strokeRect(-44, -22, 88, 56);
        ctx.restore();
      } else if (spec.surface === 'flat') {
        ctx.strokeStyle = palette.fgMuted;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - iw * 0.36, cy + 36);
        ctx.lineTo(cx + iw * 0.36, cy + 36);
        ctx.stroke();
        ctx.fillStyle = hexToRgba(palette.accent, 0.2);
        ctx.fillRect(cx - 48, cy - 28, 96, 64);
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(cx - 48, cy - 28, 96, 64);
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(palette.accent, 0.2);
        ctx.fill();
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      spec.forces.forEach((f, idx) => {
        const fp = easeOutExpo(clamp((localT - idx * 0.18) / 0.8));
        const pulse = 1 + 0.04 * Math.sin(globalT * 3 + idx);
        const rad = (f.dirDeg * Math.PI) / 180;
        const len = Math.min(130, 52 + f.magnitude * 18) * fp * pulse;
        const x2 = cx + Math.cos(rad) * len;
        const y2 = cy - Math.sin(rad) * len;
        const col =
          f.colorKey === 'accent2'
            ? palette.accent2
            : f.colorKey === 'ok'
              ? palette.ok
              : f.colorKey === 'warn'
                ? palette.warn
                : palette.accent;
        drawArrow(ctx, cx, cy, x2, y2, col, 4.5, 13);
        ctx.font = `700 21px ${FONTS.sans}`;
        ctx.fillStyle = col;
        ctx.textAlign = Math.cos(rad) >= 0 ? 'left' : 'right';
        ctx.fillText(f.label, x2 + Math.cos(rad) * 14, y2 - Math.sin(rad) * 14);
      });

      if (spec.equation) {
        ctx.font = `700 21px ${FONTS.sans}`;
        ctx.fillStyle = palette.accent2;
        ctx.textAlign = 'center';
        ctx.fillText(spec.equation, cx, iy + ih - 22, iw - 24);
      }
      break;
    }

    case 'airfoil': {
      const cx = ix + iw * 0.48;
      const cy = iy + ih * 0.52;
      // Flowing animated streamlines
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        for (let t = 0; t <= 40; t++) {
          const px = ix + 16 + (t / 40) * (iw - 32);
          const dist = (px - cx) / 150;
          const bump = Math.exp(-dist * dist) * (i <= 0 ? -36 : 16);
          const py = cy + i * 30 + bump + Math.sin(t * 0.45 - globalT * 4 + i) * 3;
          if (t === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = hexToRgba(i <= 0 ? palette.accent : palette.accent2, 0.35);
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      // Airfoil silhouette
      ctx.beginPath();
      ctx.moveTo(cx - 110, cy + 8);
      ctx.bezierCurveTo(cx - 65, cy - 42, cx + 45, cy - 22, cx + 120, cy + 8);
      ctx.bezierCurveTo(cx + 40, cy + 16, cx - 55, cy + 20, cx - 110, cy + 8);
      ctx.fillStyle = hexToRgba(palette.fg, 0.85);
      ctx.fill();
      drawArrow(ctx, cx, cy - 16, cx, cy - 116, palette.ok, 4.5, 13);
      drawArrow(ctx, cx + 20, cy + 4, cx - 95, cy + 4, palette.bad, 4.5, 13);
      ctx.font = `700 20px ${FONTS.mono}`;
      ctx.fillStyle = palette.ok;
      ctx.textAlign = 'left';
      ctx.fillText(spec.liftLabel, cx + 16, cy - 102);
      ctx.fillStyle = palette.bad;
      ctx.fillText(spec.dragLabel, cx - 155, cy - 18);
      if (spec.note) {
        ctx.font = `600 18px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.textAlign = 'center';
        ctx.fillText(spec.note, ix + iw / 2, iy + ih - 20, iw - 24);
      }
      break;
    }

    case 'freefall-strobe': {
      const cx = ix + iw * 0.42;
      const topY = iy + 24;
      const botY = iy + ih - 52;
      const dropH = botY - topY;
      // Scale ticks
      ctx.strokeStyle = palette.fgMuted;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 56, topY);
      ctx.lineTo(cx - 56, botY);
      ctx.stroke();
      const totalT = Math.sqrt((2 * spec.heightM) / spec.g);
      // Strobe snapshots s = 0.5*g*t^2
      for (let i = 0; i <= 5; i++) {
        const frac = i / 5;
        const t = frac * totalT;
        const sy = topY + (0.5 * spec.g * t * t * dropH) / spec.heightM;
        ctx.beginPath();
        ctx.arc(cx, sy, 13, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(palette.accent, 0.25 + frac * 0.65);
        ctx.fill();
        ctx.font = `600 17px ${FONTS.mono}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.textAlign = 'left';
        ctx.fillText(`t=${t.toFixed(2)}s  s=${(0.5 * spec.g * t * t).toFixed(1)}m`, cx + 30, sy + 5);
      }
      // Animated falling ball
      const curT = ((globalT * 0.55) % 1) * totalT;
      const curY = topY + (0.5 * spec.g * curT * curT * dropH) / spec.heightM;
      ctx.beginPath();
      ctx.arc(cx, curY, 15, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent2;
      ctx.fill();
      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent2;
      ctx.textAlign = 'center';
      ctx.fillText(`h = ${spec.heightM}m  |  g = ${spec.g} m/s²  |  v_chạm = ${(spec.g * totalT).toFixed(1)} m/s`, ix + iw / 2, iy + ih - 14);
      break;
    }

    case 'essay-tree': {
      // Root box
      const rootW = iw * 0.72;
      const rx = ix + (iw - rootW) / 2;
      drawGlassCard(ctx, rx, iy + 8, rootW, 56, {
        radius: 14,
        fill: hexToRgba(palette.accent, 0.2),
        stroke: palette.accent,
        lineWidth: 2,
      });
      ctx.font = `700 20px ${FONTS.sans}`;
      ctx.fillStyle = palette.fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.root, ix + iw / 2, iy + 36);

      const n = Math.max(1, spec.branches.length);
      const colGap = 14;
      const bw = (iw - colGap * (n - 1)) / n;
      spec.branches.forEach((b, idx) => {
        const bp = easeOutExpo(clamp((localT - 0.2 - idx * 0.16) / 0.8));
        const bx = ix + idx * (bw + colGap);
        const by = iy + 104 + (1 - bp) * 24;
        // Connector line
        ctx.strokeStyle = palette.border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ix + iw / 2, iy + 64);
        ctx.lineTo(bx + bw / 2, by);
        ctx.stroke();

        drawGlassCard(ctx, bx, by, bw, ih - 122, {
          radius: 14,
          fill: palette.surface,
          stroke: palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `700 18px ${FONTS.sans}`;
        ctx.fillStyle = idx % 2 === 0 ? palette.accent : palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(b.heading, bx + 14, by + 16);
        if (b.score) {
          ctx.font = `700 15px ${FONTS.mono}`;
          ctx.fillStyle = palette.ok;
          ctx.fillText(b.score, bx + 14, by + 42);
        }
        let py = by + (b.score ? 72 : 50);
        b.points.forEach((pt) => {
          py += drawWrappedText(ctx, `• ${pt}`, bx + 14, py, bw - 28, 23, {
            font: `500 16px ${FONTS.sans}`,
            color: palette.fgMuted,
            maxLines: 3,
          }) + 10;
        });
      });
      break;
    }

    case 'poem-map': {
      const chips = [
        { k: 'THỂ THƠ', v: spec.form },
        { k: 'GIEO VẦN', v: spec.rhyme },
        { k: 'NHỊP THƠ', v: spec.rhythm },
      ];
      let cy = iy + 14;
      chips.forEach((c, idx) => {
        const cp = easeOutCubic(clamp((localT - idx * 0.12) / 0.6));
        drawGlassCard(ctx, ix + 10, cy, iw - 20, 56, {
          radius: 12,
          fill: hexToRgba(idx === 1 ? palette.accent2 : palette.accent, 0.12 * cp),
          stroke: palette.border,
        });
        ctx.font = `700 15px ${FONTS.mono}`;
        ctx.fillStyle = idx === 1 ? palette.accent2 : palette.accent;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.k, ix + 26, cy + 28);
        ctx.font = `600 19px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.fillText(c.v, ix + 145, cy + 28);
        cy += 68;
      });
      cy += 10;
      ctx.font = `700 17px ${FONTS.mono}`;
      ctx.fillStyle = palette.ok;
      ctx.textBaseline = 'top';
      ctx.fillText('BIỆN PHÁP TU TỪ & TÁC DỤNG', ix + 12, cy);
      cy += 30;
      spec.devices.forEach((d, idx) => {
        ctx.font = `700 18px ${FONTS.sans}`;
        ctx.fillStyle = palette.accent;
        ctx.fillText(`✦ ${d.name}`, ix + 14, cy);
        cy += 24;
        cy += drawWrappedText(ctx, d.effect, ix + 30, cy, iw - 48, 23, {
          font: `400 16px ${FONTS.sans}`,
          color: palette.fgMuted,
          maxLines: 2,
        }) + 12;
      });
      break;
    }

    case 'tense-timeline': {
      const ly = iy + ih * 0.42;
      drawArrow(ctx, ix + 24, ly, ix + iw - 24, ly, palette.accent, 4, 14);
      ctx.font = `700 17px ${FONTS.mono}`;
      ctx.fillStyle = palette.fgSoft;
      ctx.textAlign = 'left';
      ctx.fillText(spec.leftLabel, ix + 24, ly + 22);
      ctx.textAlign = 'center';
      ctx.fillText(spec.centerLabel, ix + iw / 2, ly + 22);
      ctx.textAlign = 'right';
      ctx.fillText(spec.rightLabel, ix + iw - 24, ly + 22);

      // Moving "NOW" indicator pulse
      const pulseX = ix + iw / 2;
      ctx.beginPath();
      ctx.arc(pulseX, ly, 10 + 4 * Math.sin(globalT * 3.2), 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(palette.accent2, 0.35);
      ctx.fill();

      spec.markers.forEach((m, idx) => {
        const mx = ix + 78 + clamp(m.pos, 0, 1) * (iw - 156);
        const mp = easeOutExpo(clamp((localT - 0.15 - idx * 0.18) / 0.7));
        const col = idx % 2 === 0 ? palette.accent : palette.accent2;
        const above = idx % 2 === 0;
        const stemY = above ? ly - 54 : ly + 56;
        ctx.strokeStyle = hexToRgba(col, 0.55);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mx, ly);
        ctx.lineTo(mx, stemY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mx, ly, 9 * mp, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.font = `700 18px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.fillText(m.label, mx, above ? ly - 102 : ly + 66, 170);
        ctx.font = `600 15px ${FONTS.mono}`;
        ctx.fillStyle = col;
        ctx.fillText(m.formula, mx, above ? ly - 78 : ly + 92, 185);
      });

      if (spec.passiveExample) {
        drawGlassCard(ctx, ix + 18, iy + ih - 120, iw - 36, 96, {
          radius: 14,
          fill: hexToRgba(palette.accent2, 0.12),
          stroke: palette.border,
        });
        ctx.textAlign = 'left';
        ctx.font = `600 18px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.fillText(`Active:  ${spec.passiveExample.active}`, ix + 34, iy + ih - 98);
        ctx.fillStyle = palette.ok;
        ctx.fillText(`Passive: ${spec.passiveExample.passive}`, ix + 34, iy + ih - 58);
      }
      break;
    }

    case 'audio-wave': {
      const cy = iy + ih * 0.45;
      const bars = 38;
      const gap = 5;
      const bw = Math.max(4, (iw - 48 - gap * (bars - 1)) / bars);
      for (let i = 0; i < bars; i++) {
        const amp =
          0.18 +
          0.78 *
            Math.abs(
              Math.sin(globalT * 5.2 + i * 0.42) *
                Math.cos(globalT * 2.1 - i * 0.17),
            );
        const bh = Math.max(10, amp * ih * 0.48);
        const bx = ix + 24 + i * (bw + gap);
        ctx.fillStyle = i % 2 === 0 ? palette.accent : palette.accent2;
        ctx.fillRect(bx, cy - bh / 2, bw, bh);
      }
      ctx.textAlign = 'center';
      ctx.font = `700 20px ${FONTS.sans}`;
      ctx.fillStyle = palette.fg;
      ctx.fillText(`Topic: ${spec.topic}`, ix + iw / 2, iy + ih - 76);
      ctx.font = `600 17px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent;
      ctx.fillText(`${spec.speakers.join('  ×  ')}  •  ~${spec.wordCount} words`, ix + iw / 2, iy + ih - 42);
      break;
    }
  }

  ctx.restore();
  void sceneDur;
}
