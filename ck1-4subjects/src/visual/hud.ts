import type { SKRSContext2D } from '@napi-rs/canvas';
import type { SubjectPalette } from '../config.js';
import type { ChapterMeta, Scene } from '../types.js';
import { FONTS } from '../fonts.js';
import {
  clamp,
  drawGlassCard,
  drawPill,
  formatTimeMMSS,
  hexToRgba,
  levelColor,
} from './theme.js';

export function drawTopHUD(
  ctx: SKRSContext2D,
  w: number,
  palette: SubjectPalette,
  subjectLabel: string,
  scene: Scene,
  globalT: number,
  totalDurationSec: number,
  sceneIdx: number,
  sceneCount: number,
): void {
  const y = 30;
  // Left subject & chapter pill
  let lx = 56;
  const sw = drawPill(ctx, lx, y, subjectLabel.toUpperCase(), {
    bg: palette.accent,
    fg: palette.bg0,
    fontSize: 16,
    height: 36,
    padX: 16,
    weight: 800,
  });
  lx += sw + 12;

  const cw = drawPill(ctx, lx, y, `CHƯƠNG ${scene.chapterIndex + 1} · ${scene.chapterTitle}`, {
    bg: 'rgba(255,255,255,0.08)',
    border: palette.border,
    fg: palette.fg,
    fontSize: 16,
    height: 36,
    padX: 16,
    weight: 600,
  });
  lx += cw + 12;

  if (scene.level) {
    const col = levelColor(scene.level, palette);
    const label = scene.points ? `${scene.level} · ${scene.points}` : scene.level;
    drawPill(ctx, lx, y, label, {
      bg: hexToRgba(col, 0.16),
      border: hexToRgba(col, 0.55),
      fg: col,
      fontSize: 15,
      height: 36,
      padX: 14,
      weight: 700,
    });
  }

  // Right status: time + slide counter + live dot
  const rx = w - 56;
  ctx.save();
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.font = `700 17px ${FONTS.mono}`;
  ctx.fillStyle = palette.fgMuted;
  const timeStr = `${formatTimeMMSS(globalT)} / ${formatTimeMMSS(totalDurationSec)}`;
  ctx.fillText(timeStr, rx, y + 18);

  const timeW = ctx.measureText(timeStr).width;
  ctx.font = `600 15px ${FONTS.mono}`;
  ctx.fillStyle = palette.fgSoft;
  ctx.fillText(`#${sceneIdx + 1}/${sceneCount}`, rx - timeW - 22, y + 18);

  // Subtle pulsing live indicator
  const pulse = 0.55 + 0.45 * Math.sin(globalT * 4);
  ctx.beginPath();
  ctx.arc(rx - timeW - 115, y + 18, 5, 0, Math.PI * 2);
  ctx.fillStyle = hexToRgba(palette.accent, pulse);
  ctx.fill();
  ctx.restore();
}

export function drawCountdownWidget(
  ctx: SKRSContext2D,
  x: number,
  y: number,
  radius: number,
  palette: SubjectPalette,
  remainingSec: number,
  totalSec: number,
  globalT: number,
): void {
  const frac = clamp(remainingSec / Math.max(0.01, totalSec));
  const urgent = remainingSec <= 3;
  const col = urgent ? palette.bad : palette.accent2;
  const pulse = urgent ? 1 + 0.06 * Math.sin(globalT * 10) : 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  ctx.beginPath();
  ctx.arc(0, 0, radius + 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(10,14,26,0.72)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
  ctx.strokeStyle = col;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.font = `800 ${Math.round(radius * 0.68)}px ${FONTS.mono}`;
  ctx.fillStyle = palette.fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${Math.ceil(remainingSec)}`, 0, 2);
  ctx.restore();
}

export function drawBottomHUD(
  ctx: SKRSContext2D,
  w: number,
  h: number,
  palette: SubjectPalette,
  chapters: ChapterMeta[],
  globalT: number,
  totalDurationSec: number,
  matrixRef?: string,
  sourceNote?: string,
): void {
  const barY = h - 46;
  const barX = 56;
  const barW = w - 112;

  // Footer micro-meta + mini beat-reactive spectrum
  const eqX = barX;
  const eqY = barY - 22;
  for (let i = 0; i < 16; i++) {
    const amp = 0.25 + 0.75 * Math.abs(Math.sin(globalT * 6.5 + i * 0.65) * Math.cos(globalT * 2.4 - i * 0.3));
    const bh = 4 + amp * 15;
    ctx.fillStyle = i % 3 === 0 ? palette.accent2 : palette.accent;
    ctx.fillRect(eqX + i * 6, eqY + (19 - bh), 4, bh);
  }

  ctx.save();
  ctx.font = `500 14px ${FONTS.mono}`;
  ctx.fillStyle = palette.fgSoft;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const metaParts = [matrixRef, sourceNote].filter(Boolean).join('  ·  ');
  ctx.fillText(metaParts || 'Lớp 10 · Cuối HKI · Năm học 2026–2027', barX + 114, eqY + 10);

  ctx.textAlign = 'right';
  ctx.fillText('GRADE 10 MASTERCLASS · OPEN DESIGN / HYPERFRAMES', barX + barW, eqY + 10);
  ctx.restore();

  // Timeline bar with chapter segments
  const prog = clamp(globalT / Math.max(1, totalDurationSec));
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(barX, barY, barW, 6);

  const fillGrad = ctx.createLinearGradient(barX, barY, barX + barW * prog, barY);
  fillGrad.addColorStop(0, palette.accent);
  fillGrad.addColorStop(1, palette.accent2);
  ctx.fillStyle = fillGrad;
  ctx.fillRect(barX, barY, barW * prog, 6);

  // Chapter tick markers
  for (const ch of chapters) {
    if (ch.startSec <= 0) continue;
    const tx = barX + (ch.startSec / totalDurationSec) * barW;
    ctx.fillStyle = palette.bg0;
    ctx.fillRect(tx - 1, barY - 2, 2.5, 10);
  }

  // Playhead orb
  const px = barX + barW * prog;
  ctx.beginPath();
  ctx.arc(px, barY + 3, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = palette.fg;
  ctx.fill();
}

export function drawSubtitleStrip(
  ctx: SKRSContext2D,
  w: number,
  h: number,
  palette: SubjectPalette,
  text: string,
): void {
  if (!text) return;
  drawGlassCard(ctx, 180, h - 134, w - 360, 56, {
    radius: 14,
    fill: 'rgba(8, 10, 18, 0.72)',
    stroke: 'rgba(255,255,255,0.12)',
    lineWidth: 1,
  });
  ctx.save();
  ctx.font = `500 22px ${FONTS.sans}`;
  ctx.fillStyle = palette.fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const maxW = w - 410;
  let display = text;
  if (ctx.measureText(display).width > maxW) {
    while (display.length > 10 && ctx.measureText(`${display}…`).width > maxW) {
      display = display.slice(0, -1);
    }
    display = `${display.trim()}…`;
  }
  ctx.fillText(display, w / 2, h - 105);
  ctx.restore();
}
