import type { SKRSContext2D } from '@napi-rs/canvas';
import type { SubjectPalette } from '../config.js';
import type { ChapterMeta, Scene, SubjectId } from '../types.js';
import { FONTS } from '../fonts.js';
import { drawLivingBackground } from './backgrounds.js';
import { drawDiagram } from './diagrams.js';
import { drawBottomHUD, drawCountdownWidget, drawSubtitleStrip, drawTopHUD } from './hud.js';
import {
  clamp,
  drawGlassCard,
  drawPill,
  drawWrappedText,
  easeOutBack,
  easeOutCubic,
  easeOutExpo,
  fitFontSize,
  hexToRgba,
  popProgress,
  springProgress,
} from './theme.js';

export interface RenderContext {
  subjectId: SubjectId;
  subjectLabel: string;
  palette: SubjectPalette;
  chapters: ChapterMeta[];
  totalDurationSec: number;
  sceneCount: number;
  width: number;
  height: number;
}

function activeCaptionChunk(narration: string, localT: number, durationSec: number): string {
  const clean = narration.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const sentences = clean.split(/(?<=[^0-9][.!?;:])\s+(?!\d\.)/).filter(Boolean);
  const chunks: string[] = [];
  for (const s of sentences) {
    if (s.length <= 105) {
      chunks.push(s);
    } else {
      const words = s.split(' ');
      let cur = '';
      for (const w of words) {
        if ((cur + ' ' + w).trim().length <= 100) {
          cur = (cur + ' ' + w).trim();
        } else {
          if (cur) chunks.push(cur);
          cur = w;
        }
      }
      if (cur) chunks.push(cur);
    }
  }
  if (chunks.length === 0) return '';
  const frac = clamp(localT / Math.max(0.1, durationSec), 0, 0.9999);
  const idx = Math.floor(frac * chunks.length);
  return chunks[idx] ?? '';
}

function drawSceneHeading(
  ctx: SKRSContext2D,
  scene: Scene,
  palette: SubjectPalette,
  x: number,
  y: number,
  maxW: number,
  localT: number,
  isPoemOrLiterature = false,
): number {
  const p = springProgress(localT, 0, 0.65);
  const offY = (1 - p) * 22;
  ctx.save();
  ctx.globalAlpha = clamp(p * 1.3);

  const family = isPoemOrLiterature ? FONTS.serif : FONTS.display;
  const fitted = fitFontSize(ctx, scene.title, maxW, 2, 46, 30, family, 700);
  ctx.font = `700 ${fitted.size}px ${family}`;
  ctx.fillStyle = palette.fg;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  let curY = y + offY;
  for (const line of fitted.lines) {
    ctx.fillText(line, x, curY);
    curY += Math.round(fitted.size * 1.18);
  }

  // Animated underline sweep
  const ulW = Math.min(240, maxW * 0.35) * easeOutExpo(clamp((localT - 0.1) / 0.7));
  ctx.fillStyle = palette.accent;
  ctx.fillRect(x, curY + 4, ulW, 4);
  curY += 18;

  if (scene.subtitle) {
    curY += drawWrappedText(ctx, scene.subtitle, x, curY, maxW, 28, {
      font: `500 22px ${FONTS.sans}`,
      color: palette.fgMuted,
      maxLines: 2,
    }) + 8;
  }
  ctx.restore();
  return curY;
}

export function renderFrame(
  ctx: SKRSContext2D,
  rc: RenderContext,
  scene: Scene,
  sceneIdx: number,
  sceneStartSec: number,
  localT: number,
): void {
  const needsScale = rc.width !== 1920 || rc.height !== 1080;
  if (needsScale) {
    ctx.save();
    ctx.scale(rc.width / 1920, rc.height / 1080);
  }
  const w = 1920;
  const h = 1080;
  const { palette } = rc;
  const globalT = sceneStartSec + localT;
  const sceneDur = scene.durationSec;

  // 1. Living animated background
  drawLivingBackground(ctx, w, h, rc.subjectId, palette, globalT, scene.chapterIndex, scene.kind === 'title' || scene.kind === 'chapter-bumper' ? 1.35 : 0.95);

  // Content safe area
  const padX = 56;
  const topY = 92;
  const contentW = w - padX * 2;
  const bottomLimit = h - 148;
  const contentH = bottomLimit - topY;
  const hasDiagram = scene.diagram.kind !== 'none';
  const mainW = hasDiagram ? Math.floor(contentW * 0.56) : contentW;
  const diagX = padX + mainW + 28;
  const diagW = contentW - mainW - 28;

  // Determine reveal & countdown state
  const revealTime = sceneDur * scene.revealAtFrac;
  const isRevealed = localT >= revealTime;
  const thinkStart = Math.max(2.2, revealTime - scene.thinkSec);
  const inCountdown = scene.thinkSec > 0 && localT >= thinkStart && localT < revealTime;
  const countdownRem = inCountdown ? revealTime - localT : 0;

  // Scene entrance/exit micro fade
  const enterAlpha = clamp(localT / 0.35);
  const exitAlpha = clamp((sceneDur - localT) / 0.25);
  ctx.save();
  ctx.globalAlpha = Math.min(enterAlpha, exitAlpha);

  switch (scene.kind) {
    case 'title': {
      const p0 = springProgress(localT, 0, 0.8);
      // Hero kicker
      drawPill(ctx, padX, topY + 34, scene.kicker, {
        bg: hexToRgba(palette.accent, 0.16),
        border: palette.accent,
        fg: palette.accent,
        fontSize: 20,
        height: 44,
        padX: 22,
        weight: 800,
      });

      // Massive kinetic title
      const tFam = rc.subjectId === 'ngu-van-10' ? FONTS.serif : FONTS.display;
      const fitted = fitFontSize(ctx, scene.title, contentW * 0.86, 3, 92, 54, tFam, 800);
      let cy = topY + 114 + (1 - p0) * 38;
      ctx.font = `800 ${fitted.size}px ${tFam}`;
      ctx.fillStyle = palette.fg;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      for (const ln of fitted.lines) {
        ctx.fillText(ln, padX, cy);
        cy += Math.round(fitted.size * 1.12);
      }

      if (scene.subtitle) {
        cy += 14;
        cy += drawWrappedText(ctx, scene.subtitle, padX, cy, contentW * 0.78, 40, {
          font: `500 30px ${FONTS.sans}`,
          color: palette.fgMuted,
          maxLines: 2,
        });
      }

      // Badges row
      let bx = padX;
      const by = cy + 28;
      scene.badges.forEach((b, i) => {
        const bp = popProgress(localT, 0.25 + i * 0.1, 0.5);
        ctx.save();
        ctx.globalAlpha = clamp(bp);
        const bw = drawPill(ctx, bx, by + (1 - bp) * 10, b, {
          bg: palette.surfaceStrong,
          border: palette.border,
          fg: palette.fg,
          fontSize: 19,
          height: 42,
          padX: 18,
          weight: 600,
        });
        bx += bw + 14;
        ctx.restore();
      });

      // Hero stats strip
      const cardY = bottomLimit - 180;
      const n = Math.max(1, scene.stats.length);
      const gap = 22;
      const cw = (contentW - gap * (n - 1)) / n;
      scene.stats.forEach((st, idx) => {
        const sp = springProgress(localT, 0.35 + idx * 0.12, 0.7);
        const cx = padX + idx * (cw + gap);
        drawGlassCard(ctx, cx, cardY + (1 - sp) * 28, cw, 134, {
          radius: 20,
          fill: palette.surfaceStrong,
          stroke: palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `800 46px ${FONTS.display}`;
        ctx.fillStyle = idx % 2 === 0 ? palette.accent : palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(st.value, cx + 26, cardY + 26 + (1 - sp) * 28);
        ctx.font = `600 20px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.fillText(st.label, cx + 26, cardY + 86 + (1 - sp) * 28);
      });
      break;
    }

    case 'chapter-bumper': {
      const p = springProgress(localT, 0, 0.75);
      // Giant floating chapter code watermark
      ctx.save();
      ctx.font = `800 280px ${FONTS.display}`;
      ctx.fillStyle = hexToRgba(palette.accent, 0.09);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(scene.chapterCode, w - 80, topY + contentH * 0.45 + Math.sin(globalT * 1.1) * 14);
      ctx.restore();

      drawPill(ctx, padX, topY + 62, `PHẦN ${scene.chapterCode}`, {
        bg: palette.accent,
        fg: palette.bg0,
        fontSize: 22,
        height: 46,
        padX: 24,
        weight: 800,
      });

      const fitted = fitFontSize(ctx, scene.title, contentW * 0.76, 2, 76, 48, FONTS.display, 800);
      let cy = topY + 138 + (1 - p) * 28;
      ctx.font = `800 ${fitted.size}px ${FONTS.display}`;
      ctx.fillStyle = palette.fg;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      for (const ln of fitted.lines) {
        ctx.fillText(ln, padX, cy);
        cy += Math.round(fitted.size * 1.14);
      }

      cy += 18;
      cy += drawWrappedText(ctx, scene.tagline, padX, cy, contentW * 0.72, 38, {
        font: `500 28px ${FONTS.sans}`,
        color: palette.accent2,
        maxLines: 2,
      });

      // Objectives cards
      cy += 42;
      scene.objectives.forEach((obj, i) => {
        const op = springProgress(localT, 0.25 + i * 0.14, 0.65);
        drawGlassCard(ctx, padX + (1 - op) * 32, cy, contentW * 0.68, 66, {
          radius: 16,
          fill: palette.surface,
          stroke: palette.border,
          accentTopBar: i % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `700 20px ${FONTS.mono}`;
        ctx.fillStyle = palette.accent;
        ctx.textBaseline = 'middle';
        ctx.fillText(`0${i + 1}`, padX + 24 + (1 - op) * 32, cy + 33);
        ctx.font = `500 22px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.fillText(obj, padX + 74 + (1 - op) * 32, cy + 33);
        cy += 80;
      });
      break;
    }

    case 'roadmap': {
      const cyStart = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const cols = Math.min(5, Math.max(2, Math.ceil(scene.steps.length / 2)));
      const rows = Math.ceil(scene.steps.length / cols);
      const gap = 16;
      const cw = (contentW - gap * (cols - 1)) / cols;
      const availH = bottomLimit - cyStart - 16;
      const ch = Math.min(240, (availH - gap * (rows - 1)) / rows);

      scene.steps.forEach((st, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const sp = springProgress(localT, 0.15 + idx * 0.08, 0.6);
        const sx = padX + c * (cw + gap);
        const sy = cyStart + 8 + r * (ch + gap) + (1 - sp) * 24;
        drawGlassCard(ctx, sx, sy, cw, ch, {
          radius: 18,
          fill: palette.surface,
          stroke: palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `800 18px ${FONTS.mono}`;
        ctx.fillStyle = idx % 2 === 0 ? palette.accent : palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${st.code}  ·  ${st.minutes}`, sx + 18, sy + 18);
        drawWrappedText(ctx, st.label, sx + 18, sy + 50, cw - 36, 28, {
          font: `700 22px ${FONTS.sans}`,
          color: palette.fg,
          maxLines: 2,
        });
        drawWrappedText(ctx, st.detail, sx + 18, sy + 112, cw - 36, 24, {
          font: `400 17px ${FONTS.sans}`,
          color: palette.fgMuted,
          maxLines: 3,
        });
      });
      break;
    }

    case 'theory': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT, rc.subjectId === 'ngu-van-10');
      cy += 8;
      // Bullet cards
      const maxCardArea = bottomLimit - cy - (scene.formulas.length ? 110 : 12);
      const bCount = Math.max(1, scene.bullets.length);
      const gap = 14;
      const bH = Math.min(130, Math.max(78, (maxCardArea - gap * (bCount - 1)) / bCount));

      scene.bullets.forEach((b, idx) => {
        const bp = springProgress(localT, 0.14 + idx * 0.14, 0.6);
        const bx = padX + (1 - bp) * 24;
        ctx.save();
        ctx.globalAlpha = clamp(bp * 1.4);
        drawGlassCard(ctx, bx, cy, mainW, bH, {
          radius: 16,
          fill: palette.surface,
          stroke: idx === 0 ? palette.accent : palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `700 23px ${FONTS.sans}`;
        ctx.fillStyle = idx % 2 === 0 ? palette.accent : palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(b.heading, bx + 24, cy + 16);
        drawWrappedText(ctx, b.text, bx + 24, cy + 48, mainW - 48, 27, {
          font: `400 20px ${FONTS.sans}`,
          color: palette.fg,
          maxLines: Math.max(1, Math.floor((bH - 54) / 26)),
        });
        ctx.restore();
        cy += bH + gap;
      });

      if (scene.formulas.length > 0) {
        drawGlassCard(ctx, padX, bottomLimit - 98, mainW, 82, {
          radius: 16,
          fill: hexToRgba(palette.accent, 0.13),
          stroke: palette.accent,
          lineWidth: 2,
        });
        ctx.font = `700 23px ${FONTS.mono}`;
        ctx.fillStyle = palette.fg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(scene.formulas.join('   |   '), padX + mainW / 2, bottomLimit - 57);
      }
      break;
    }

    case 'formula-grid': {
      const cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const cols = Math.min(3, Math.max(2, scene.cards.length <= 4 ? 2 : 3));
      const rows = Math.ceil(scene.cards.length / cols);
      const gap = 18;
      const cw = (mainW - gap * (cols - 1)) / cols;
      const ch = Math.min(240, (bottomLimit - cy - 16 - gap * (rows - 1)) / rows);
      scene.cards.forEach((card, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const cp = springProgress(localT, 0.12 + idx * 0.09, 0.6);
        const cx = padX + c * (cw + gap);
        const cardY = cy + 6 + r * (ch + gap) + (1 - cp) * 20;
        drawGlassCard(ctx, cx, cardY, cw, ch, {
          radius: 18,
          fill: palette.surface,
          stroke: palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `700 15px ${FONTS.mono}`;
        ctx.fillStyle = palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(card.tag.toUpperCase(), cx + 20, cardY + 18);
        ctx.font = `700 22px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.fillText(card.title, cx + 20, cardY + 42);
        drawGlassCard(ctx, cx + 16, cardY + 80, cw - 32, 62, {
          radius: 12,
          fill: hexToRgba(palette.accent, 0.12),
          stroke: hexToRgba(palette.accent, 0.4),
        });
        const fitF = fitFontSize(ctx, card.formula, cw - 52, 2, 24, 16, FONTS.mono, 700);
        ctx.font = `700 ${fitF.size}px ${FONTS.mono}`;
        ctx.fillStyle = palette.accent;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fitF.lines[0] ?? card.formula, cx + cw / 2, cardY + 111);
        drawWrappedText(ctx, card.note, cx + 20, cardY + 154, cw - 40, 24, {
          font: `400 17px ${FONTS.sans}`,
          color: palette.fgMuted,
          maxLines: 3,
        });
      });
      break;
    }

    case 'poem': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT, true);
      const poemH = bottomLimit - cy - 16;
      drawGlassCard(ctx, padX, cy, mainW, poemH, {
        radius: 22,
        fill: 'rgba(26, 15, 20, 0.62)',
        stroke: palette.border,
        accentTopBar: palette.accent,
      });
      ctx.font = `700 28px ${FONTS.serif}`;
      ctx.fillStyle = palette.accent;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(scene.poemTitle, padX + 36, cy + 24);
      ctx.font = `italic 500 20px ${FONTS.serif}`;
      ctx.fillStyle = palette.fgMuted;
      ctx.fillText(`— ${scene.author}`, padX + 36, cy + 62);

      const lineStart = cy + 106;
      const lineStep = Math.min(48, (poemH - 130) / Math.max(1, scene.lines.length));
      const activeIdx = Math.floor((localT / Math.max(0.1, sceneDur)) * scene.lines.length);
      scene.lines.forEach((line, idx) => {
        const ly = lineStart + idx * lineStep;
        const isActive = idx === activeIdx;
        if (isActive && line.trim()) {
          ctx.fillStyle = hexToRgba(palette.accent, 0.14);
          ctx.fillRect(padX + 22, ly - 5, mainW - 44, lineStep - 4);
        }
        ctx.font = `${isActive ? 'italic 700' : 'italic 400'} 25px ${FONTS.serif}`;
        ctx.fillStyle = isActive ? palette.fg : hexToRgba(palette.fgMuted, 0.85);
        ctx.fillText(line, padX + 36, ly + 2);
      });

      if (!hasDiagram && scene.highlights.length > 0) {
        // Right highlight card
        const hx = padX + mainW * 0.56;
        void hx;
      }
      break;
    }

    case 'reading': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const boxH = bottomLimit - cy - (scene.keyTerms.length ? 116 : 16);
      drawGlassCard(ctx, padX, cy, mainW, boxH, {
        radius: 18,
        fill: palette.surface,
        stroke: palette.border,
        accentTopBar: palette.accent2,
      });
      ctx.font = `700 22px ${FONTS.sans}`;
      ctx.fillStyle = palette.accent2;
      ctx.fillText(scene.passageTitle, padX + 28, cy + 20);
      drawWrappedText(ctx, scene.passage, padX + 28, cy + 56, mainW - 56, 31, {
        font: `400 21px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: Math.max(4, Math.floor((boxH - 72) / 31)),
      });

      if (scene.keyTerms.length > 0) {
        const ky = bottomLimit - 98;
        const n = scene.keyTerms.length;
        const kw = (mainW - 14 * (n - 1)) / n;
        scene.keyTerms.forEach((kt, i) => {
          const kx = padX + i * (kw + 14);
          drawGlassCard(ctx, kx, ky, kw, 84, {
            radius: 14,
            fill: hexToRgba(palette.accent, 0.11),
            stroke: palette.border,
          });
          ctx.font = `700 18px ${FONTS.mono}`;
          ctx.fillStyle = palette.accent;
          ctx.fillText(kt.term, kx + 16, ky + 14);
          drawWrappedText(ctx, kt.gloss, kx + 16, ky + 42, kw - 32, 20, {
            font: `400 16px ${FONTS.sans}`,
            color: palette.fgMuted,
            maxLines: 2,
          });
        });
      }
      break;
    }

    case 'dialogue': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const activeTurn = Math.floor((localT / Math.max(0.1, sceneDur)) * scene.turns.length);
      const maxH = bottomLimit - cy - 16;
      const gap = 12;
      const tH = Math.min(118, Math.max(72, (maxH - gap * (scene.turns.length - 1)) / Math.max(1, scene.turns.length)));
      scene.turns.forEach((turn, idx) => {
        const isA = turn.role === 'A';
        const isNow = idx === activeTurn;
        const bx = isA ? padX : padX + 36;
        const bw = mainW - 36;
        drawGlassCard(ctx, bx, cy, bw, tH, {
          radius: 16,
          fill: isNow ? hexToRgba(isA ? palette.accent : palette.accent2, 0.18) : palette.surface,
          stroke: isNow ? (isA ? palette.accent : palette.accent2) : palette.border,
          lineWidth: isNow ? 2.5 : 1.2,
        });
        ctx.font = `800 16px ${FONTS.mono}`;
        ctx.fillStyle = isA ? palette.accent : palette.accent2;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${turn.speaker}${isNow ? '  ● SPEAKING' : ''}`, bx + 20, cy + 14);
        drawWrappedText(ctx, turn.text, bx + 20, cy + 38, bw - 40, 24, {
          font: `400 19px ${FONTS.sans}`,
          color: isNow ? palette.fg : palette.fgMuted,
          maxLines: Math.max(1, Math.floor((tH - 42) / 24)),
        });
        cy += tH + gap;
      });
      break;
    }

    case 'mcq': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      if (scene.context) {
        drawGlassCard(ctx, padX, cy, mainW, 92, {
          radius: 14,
          fill: 'rgba(255,255,255,0.045)',
          stroke: palette.border,
        });
        drawWrappedText(ctx, scene.context, padX + 20, cy + 14, mainW - 40, 25, {
          font: `italic 400 19px ${FONTS.serif}`,
          color: palette.fgMuted,
          maxLines: 3,
        });
        cy += 104;
      }

      // Question card
      const qFit = fitFontSize(ctx, scene.prompt, mainW - 48, 3, 28, 21, FONTS.sans, 700);
      const qBoxH = Math.max(96, qFit.lines.length * (qFit.size * 1.32) + 34);
      drawGlassCard(ctx, padX, cy, mainW, qBoxH, {
        radius: 18,
        fill: palette.surfaceStrong,
        stroke: palette.accent,
        lineWidth: 1.8,
      });
      drawWrappedText(ctx, scene.prompt, padX + 24, cy + 18, mainW - 48, Math.round(qFit.size * 1.3), {
        font: `700 ${qFit.size}px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 3,
      });
      cy += qBoxH + 18;

      // 4 Options grid (2x2 if wide, 1x4 if narrow)
      const twoCol = !hasDiagram;
      const optGap = 14;
      const optW = twoCol ? (mainW - optGap) / 2 : mainW;
      const optH = twoCol ? 82 : 66;
      const letters = ['A', 'B', 'C', 'D'];
      scene.options.forEach((opt, idx) => {
        const r = twoCol ? Math.floor(idx / 2) : idx;
        const c = twoCol ? idx % 2 : 0;
        const ox = padX + c * (optW + optGap);
        const oy = cy + r * (optH + optGap);
        const isCorrect = idx === scene.correctIndex;
        const revealBoost = isRevealed && isCorrect;
        const dimWrong = isRevealed && !isCorrect;
        const op = springProgress(localT, 0.1 + idx * 0.08, 0.55);

        ctx.save();
        ctx.globalAlpha = dimWrong ? 0.5 : clamp(op * 1.3);
        drawGlassCard(ctx, ox + (1 - op) * 18, oy, optW, optH, {
          radius: 16,
          fill: revealBoost ? hexToRgba(palette.ok, 0.24) : palette.surface,
          stroke: revealBoost ? palette.ok : palette.border,
          lineWidth: revealBoost ? 3 : 1.3,
          glowColor: revealBoost ? hexToRgba(palette.ok, 0.45) : undefined,
          glowBlur: 24,
        });
        drawPill(ctx, ox + 16 + (1 - op) * 18, oy + optH / 2 - 20, revealBoost ? `✓ ${letters[idx]}` : letters[idx], {
          bg: revealBoost ? palette.ok : palette.chipBg,
          fg: revealBoost ? palette.bg0 : palette.accent,
          fontSize: 19,
          height: 40,
          padX: 14,
          mono: true,
          weight: 800,
        });
        drawWrappedText(ctx, opt, ox + 96 + (1 - op) * 18, oy + 14, optW - 114, 24, {
          font: `${revealBoost ? 700 : 500} 20px ${FONTS.sans}`,
          color: revealBoost ? palette.fg : palette.fgMuted,
          maxLines: 2,
        });
        ctx.restore();
      });

      const afterOptY = cy + (twoCol ? 2 : 4) * (optH + optGap) + 8;

      // Explanation card on reveal
      if (isRevealed && scene.explanation.length > 0 && afterOptY < bottomLimit - 60) {
        const expP = easeOutCubic(clamp((localT - revealTime) / 0.6));
        const expH = Math.min(200, bottomLimit - afterOptY - 10);
        ctx.save();
        ctx.globalAlpha = expP;
        drawGlassCard(ctx, padX, afterOptY + (1 - expP) * 16, mainW, expH, {
          radius: 16,
          fill: hexToRgba(palette.ok, 0.1),
          stroke: hexToRgba(palette.ok, 0.55),
          accentTopBar: palette.ok,
        });
        ctx.font = `800 17px ${FONTS.mono}`;
        ctx.fillStyle = palette.ok;
        ctx.fillText(`GIẢI THÍCH ĐÁP ÁN ${letters[scene.correctIndex]}`, padX + 24, afterOptY + 18);
        let ey = afterOptY + 46;
        for (const step of scene.explanation) {
          if (ey > afterOptY + expH - 22) break;
          ey += drawWrappedText(ctx, `→ ${step}`, padX + 24, ey, mainW - 48, 25, {
            font: `500 19px ${FONTS.sans}`,
            color: palette.fg,
            maxLines: 2,
          }) + 6;
        }
        ctx.restore();
      } else if (inCountdown) {
        drawCountdownWidget(ctx, padX + mainW - 62, bottomLimit - 74, 42, palette, countdownRem, scene.thinkSec, globalT);
      }
      break;
    }

    case 'true-false': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const qFit = fitFontSize(ctx, scene.prompt, mainW - 40, 2, 24, 19, FONTS.sans, 700);
      drawGlassCard(ctx, padX, cy, mainW, 82, {
        radius: 16,
        fill: palette.surfaceStrong,
        stroke: palette.border,
      });
      drawWrappedText(ctx, scene.prompt, padX + 20, cy + 14, mainW - 40, 27, {
        font: `700 ${qFit.size}px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 2,
      });
      cy += 98;
      const gap = 12;
      const sH = Math.min(130, Math.max(82, (bottomLimit - cy - 12 - gap * (scene.statements.length - 1)) / Math.max(1, scene.statements.length)));
      scene.statements.forEach((st, idx) => {
        const sp = springProgress(localT, 0.1 + idx * 0.12, 0.55);
        const col = st.answer ? palette.ok : palette.bad;
        drawGlassCard(ctx, padX + (1 - sp) * 20, cy, mainW, sH, {
          radius: 14,
          fill: isRevealed ? hexToRgba(col, 0.1) : palette.surface,
          stroke: isRevealed ? hexToRgba(col, 0.65) : palette.border,
        });
        drawPill(ctx, padX + 16, cy + 14, st.label, {
          bg: palette.chipBg,
          fg: palette.accent,
          fontSize: 16,
          height: 32,
          padX: 12,
          mono: true,
        });
        drawWrappedText(ctx, st.text, padX + 86, cy + 14, mainW - 220, 24, {
          font: `600 19px ${FONTS.sans}`,
          color: palette.fg,
          maxLines: 2,
        });
        if (isRevealed) {
          drawPill(ctx, padX + mainW - 122, cy + 14, st.answer ? 'ĐÚNG' : 'SAI', {
            bg: col,
            fg: palette.bg0,
            fontSize: 16,
            height: 34,
            padX: 16,
            weight: 800,
          });
          drawWrappedText(ctx, `→ ${st.reason}`, padX + 86, cy + 62, mainW - 110, 22, {
            font: `400 17px ${FONTS.sans}`,
            color: palette.fgMuted,
            maxLines: 2,
          });
        }
        cy += sH + gap;
      });
      if (inCountdown) {
        drawCountdownWidget(ctx, padX + mainW - 58, bottomLimit - 66, 38, palette, countdownRem, scene.thinkSec, globalT);
      }
      break;
    }

    case 'short-answer': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const qFit = fitFontSize(ctx, scene.prompt, mainW - 48, 4, 28, 20, FONTS.sans, 700);
      const qH = Math.max(120, qFit.lines.length * (qFit.size * 1.32) + 36);
      drawGlassCard(ctx, padX, cy, mainW, qH, {
        radius: 18,
        fill: palette.surfaceStrong,
        stroke: palette.accent,
      });
      drawWrappedText(ctx, scene.prompt, padX + 24, cy + 18, mainW - 48, Math.round(qFit.size * 1.32), {
        font: `700 ${qFit.size}px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 4,
      });
      cy += qH + 20;

      if (isRevealed) {
        // Animated step-by-step reveal
        const stepDur = (sceneDur - revealTime) / Math.max(1, scene.steps.length + 1);
        const stepAvailH = bottomLimit - cy - 118;
        const stepH = Math.min(72, Math.max(46, stepAvailH / Math.max(1, scene.steps.length)));
        scene.steps.forEach((step, idx) => {
          const sp = easeOutExpo(clamp((localT - revealTime - idx * stepDur * 0.65) / 0.6));
          if (sp <= 0.01) return;
          ctx.save();
          ctx.globalAlpha = sp;
          drawGlassCard(ctx, padX + (1 - sp) * 24, cy, mainW, stepH - 8, {
            radius: 12,
            fill: palette.surface,
            stroke: palette.border,
          });
          ctx.font = `700 17px ${FONTS.mono}`;
          ctx.fillStyle = palette.accent;
          ctx.fillText(`B${idx + 1}`, padX + 20, cy + 16);
          drawWrappedText(ctx, step, padX + 64, cy + 12, mainW - 88, 24, {
            font: `500 19px ${FONTS.sans}`,
            color: palette.fg,
            maxLines: 2,
          });
          ctx.restore();
          cy += stepH;
        });

        // Final answer spotlight badge
        const ap = easeOutBack(clamp((localT - revealTime - scene.steps.length * stepDur * 0.55) / 0.55));
        drawGlassCard(ctx, padX, bottomLimit - 96, mainW, 82, {
          radius: 18,
          fill: hexToRgba(palette.ok, 0.2),
          stroke: palette.ok,
          lineWidth: 2.5,
          glowColor: hexToRgba(palette.ok, 0.35),
        });
        ctx.font = `700 18px ${FONTS.mono}`;
        ctx.fillStyle = palette.ok;
        ctx.fillText('ĐÁP ÁN CUỐI CÙNG', padX + 28, bottomLimit - 68);
        ctx.font = `800 ${Math.round(32 * clamp(ap, 0.6, 1.05))}px ${FONTS.mono}`;
        ctx.fillStyle = palette.fg;
        ctx.textAlign = 'right';
        ctx.fillText(`${scene.answer}${scene.unit ? ' ' + scene.unit : ''}`, padX + mainW - 28, bottomLimit - 66);
        ctx.textAlign = 'left';
      } else if (inCountdown) {
        drawGlassCard(ctx, padX, cy, mainW, 180, {
          radius: 18,
          fill: hexToRgba(palette.accent2, 0.1),
          stroke: palette.accent2,
        });
        ctx.font = `700 26px ${FONTS.sans}`;
        ctx.fillStyle = palette.accent2;
        ctx.fillText('Tạm dừng suy nghĩ — tự giải vào nháp trước khi xem đáp án!', padX + 28, cy + 48);
        ctx.font = `500 20px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.fillText('Mẹo: Viết công thức gốc trước, sau đó kiểm tra đơn vị & điều kiện xác định.', padX + 28, cy + 100);
        drawCountdownWidget(ctx, padX + mainW - 76, cy + 90, 48, palette, countdownRem, scene.thinkSec, globalT);
      }
      break;
    }

    case 'essay': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT, rc.subjectId === 'ngu-van-10');
      drawGlassCard(ctx, padX, cy, mainW, 92, {
        radius: 16,
        fill: palette.surfaceStrong,
        stroke: palette.accent,
      });
      drawWrappedText(ctx, scene.prompt, padX + 22, cy + 14, mainW - 44, 26, {
        font: `700 20px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 3,
      });
      cy += 108;

      // Rubric bars
      const rubH = Math.min(240, scene.rubric.length * 64);
      scene.rubric.forEach((rb, idx) => {
        const ry = cy + idx * 60;
        drawGlassCard(ctx, padX, ry, mainW, 50, {
          radius: 12,
          fill: palette.surface,
          stroke: palette.border,
        });
        ctx.font = `700 17px ${FONTS.sans}`;
        ctx.fillStyle = palette.accent;
        ctx.textBaseline = 'middle';
        ctx.fillText(rb.part, padX + 18, ry + 25);
        ctx.font = `500 17px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.fillText(rb.detail.slice(0, 74), padX + 175, ry + 25);
        ctx.font = `800 17px ${FONTS.mono}`;
        ctx.fillStyle = palette.ok;
        ctx.textAlign = 'right';
        ctx.fillText(rb.score, padX + mainW - 18, ry + 25);
        ctx.textAlign = 'left';
      });
      cy += rubH + 14;

      // Sample lines / model response
      const remH = bottomLimit - cy - 12;
      if (remH > 80) {
        drawGlassCard(ctx, padX, cy, mainW, remH, {
          radius: 16,
          fill: hexToRgba(palette.accent2, 0.08),
          stroke: palette.border,
          accentTopBar: palette.accent2,
        });
        ctx.font = `700 16px ${FONTS.mono}`;
        ctx.fillStyle = palette.accent2;
        ctx.textBaseline = 'top';
        ctx.fillText('GỢI Ý / ĐOẠN MẪU CHẤT LƯỢNG CAO', padX + 20, cy + 14);
        let sy = cy + 40;
        scene.sampleLines.forEach((ln) => {
          if (sy > cy + remH - 24) return;
          sy += drawWrappedText(ctx, ln, padX + 20, sy, mainW - 40, 24, {
            font: `400 18px ${rc.subjectId === 'ngu-van-10' ? FONTS.serif : FONTS.sans}`,
            color: palette.fg,
            maxLines: 3,
          }) + 8;
        });
      }
      break;
    }

    case 'speaking': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      drawGlassCard(ctx, padX, cy, mainW, 92, {
        radius: 16,
        fill: palette.surfaceStrong,
        stroke: palette.accent,
      });
      drawWrappedText(ctx, scene.prompt, padX + 22, cy + 16, mainW - 44, 27, {
        font: `700 22px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 3,
      });
      cy += 110;
      scene.cuePoints.forEach((cp, idx) => {
        drawPill(ctx, padX, cy, `${idx + 1}. ${cp}`, {
          bg: palette.surface,
          border: palette.border,
          fg: palette.accent2,
          fontSize: 18,
          height: 40,
          padX: 16,
        });
        cy += 50;
      });
      cy += 8;
      const mH = Math.max(120, bottomLimit - cy - 76);
      drawGlassCard(ctx, padX, cy, mainW, mH, {
        radius: 16,
        fill: hexToRgba(palette.ok, 0.1),
        stroke: hexToRgba(palette.ok, 0.5),
      });
      ctx.font = `700 16px ${FONTS.mono}`;
      ctx.fillStyle = palette.ok;
      ctx.fillText('MODEL SPEAKING RESPONSE', padX + 20, cy + 14);
      let my = cy + 40;
      scene.modelAnswer.forEach((ln) => {
        if (my > cy + mH - 22) return;
        my += drawWrappedText(ctx, ln, padX + 20, my, mainW - 40, 26, {
          font: `400 20px ${FONTS.sans}`,
          color: palette.fg,
          maxLines: 3,
        }) + 8;
      });

      let vx = padX;
      scene.vocabBoost.slice(0, 4).forEach((vb) => {
        const vw = drawPill(ctx, vx, bottomLimit - 58, vb, {
          bg: palette.chipBg,
          border: palette.border,
          fg: palette.accent,
          fontSize: 16,
          height: 36,
          padX: 14,
          mono: true,
        });
        vx += vw + 10;
      });
      break;
    }

    case 'trap-clinic': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, contentW, localT);
      const colW = (contentW - 32) / 2;
      const boxH = 290;
      // Wrong card
      drawGlassCard(ctx, padX, cy + 12, colW, boxH, {
        radius: 20,
        fill: hexToRgba(palette.bad, 0.11),
        stroke: palette.bad,
        lineWidth: 2,
        accentTopBar: palette.bad,
      });
      ctx.font = `800 22px ${FONTS.sans}`;
      ctx.fillStyle = palette.bad;
      ctx.fillText(`✗ ${scene.wrongTitle}`, padX + 28, cy + 38);
      drawWrappedText(ctx, scene.wrongText, padX + 28, cy + 84, colW - 56, 32, {
        font: `500 22px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 6,
      });

      // Right card
      const rx = padX + colW + 32;
      drawGlassCard(ctx, rx, cy + 12, colW, boxH, {
        radius: 20,
        fill: hexToRgba(palette.ok, 0.11),
        stroke: palette.ok,
        lineWidth: 2,
        accentTopBar: palette.ok,
      });
      ctx.font = `800 22px ${FONTS.sans}`;
      ctx.fillStyle = palette.ok;
      ctx.fillText(`✓ ${scene.rightTitle}`, rx + 28, cy + 38);
      drawWrappedText(ctx, scene.rightText, rx + 28, cy + 84, colW - 56, 32, {
        font: `500 22px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 6,
      });

      cy += boxH + 34;
      drawGlassCard(ctx, padX, cy, contentW, Math.max(120, bottomLimit - cy - 16), {
        radius: 18,
        fill: palette.surfaceStrong,
        stroke: palette.accent,
      });
      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent;
      ctx.fillText('VÌ SAO & CÁCH TRÁNH TUYỆT ĐỐI', padX + 28, cy + 20);
      drawWrappedText(ctx, scene.explanation, padX + 28, cy + 54, contentW - 56, 32, {
        font: `500 22px ${FONTS.sans}`,
        color: palette.fg,
        maxLines: 4,
      });
      break;
    }

    case 'checklist': {
      let cy = drawSceneHeading(ctx, scene, palette, padX, topY, mainW, localT);
      const gap = 14;
      const cH = Math.min(110, (bottomLimit - cy - 12 - gap * (scene.items.length - 1)) / Math.max(1, scene.items.length));
      scene.items.forEach((it, idx) => {
        const ip = springProgress(localT, 0.1 + idx * 0.12, 0.55);
        const checked = localT > 0.4 + idx * 0.55;
        drawGlassCard(ctx, padX + (1 - ip) * 24, cy, mainW, cH, {
          radius: 16,
          fill: checked ? hexToRgba(palette.ok, 0.12) : palette.surface,
          stroke: checked ? palette.ok : palette.border,
        });
        drawPill(ctx, padX + 20, cy + cH / 2 - 19, checked ? `✓ ${it.tag}` : it.tag, {
          bg: checked ? palette.ok : palette.chipBg,
          fg: checked ? palette.bg0 : palette.accent,
          fontSize: 16,
          height: 38,
          padX: 14,
          mono: true,
        });
        ctx.font = `700 22px ${FONTS.sans}`;
        ctx.fillStyle = palette.fg;
        ctx.fillText(it.text, padX + 165, cy + 16);
        drawWrappedText(ctx, it.detail, padX + 165, cy + 48, mainW - 190, 24, {
          font: `400 18px ${FONTS.sans}`,
          color: palette.fgMuted,
          maxLines: 2,
        });
        cy += cH + gap;
      });
      break;
    }

    case 'outro': {
      const p = springProgress(localT, 0, 0.75);
      drawPill(ctx, padX, topY + 28, 'HOÀN THÀNH MASTERCLASS', {
        bg: palette.ok,
        fg: palette.bg0,
        fontSize: 19,
        height: 42,
        padX: 20,
        weight: 800,
      });
      const fitted = fitFontSize(ctx, scene.headline, contentW * 0.9, 2, 70, 42, FONTS.display, 800);
      let cy = topY + 96 + (1 - p) * 28;
      ctx.font = `800 ${fitted.size}px ${FONTS.display}`;
      ctx.fillStyle = palette.fg;
      for (const ln of fitted.lines) {
        ctx.fillText(ln, padX, cy);
        cy += Math.round(fitted.size * 1.15);
      }

      cy += 22;
      const n = Math.max(1, scene.summaryStats.length);
      const sw = (contentW - 20 * (n - 1)) / n;
      scene.summaryStats.forEach((st, idx) => {
        const sx = padX + idx * (sw + 20);
        drawGlassCard(ctx, sx, cy, sw, 122, {
          radius: 18,
          fill: palette.surfaceStrong,
          stroke: palette.border,
          accentTopBar: idx % 2 === 0 ? palette.accent : palette.accent2,
        });
        ctx.font = `800 42px ${FONTS.display}`;
        ctx.fillStyle = idx % 2 === 0 ? palette.accent : palette.accent2;
        ctx.fillText(st.value, sx + 22, cy + 20);
        ctx.font = `500 19px ${FONTS.sans}`;
        ctx.fillStyle = palette.fgMuted;
        ctx.fillText(st.label, sx + 22, cy + 78);
      });
      cy += 156;

      drawGlassCard(ctx, padX, cy, contentW * 0.56, bottomLimit - cy - 18, {
        radius: 18,
        fill: palette.surface,
        stroke: palette.border,
      });
      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent;
      ctx.fillText('BƯỚC TIẾP THEO ĐỂ ĐẠT ĐIỂM TỐI ĐA', padX + 24, cy + 20);
      let ny = cy + 56;
      scene.nextSteps.forEach((ns) => {
        ny += drawWrappedText(ctx, `→ ${ns}`, padX + 24, ny, contentW * 0.52 - 48, 28, {
          font: `500 20px ${FONTS.sans}`,
          color: palette.fg,
          maxLines: 2,
        }) + 10;
      });

      const rx = padX + contentW * 0.58;
      const rw = contentW * 0.42;
      drawGlassCard(ctx, rx, cy, rw, bottomLimit - cy - 18, {
        radius: 18,
        fill: palette.surface,
        stroke: palette.border,
      });
      ctx.font = `700 18px ${FONTS.mono}`;
      ctx.fillStyle = palette.accent2;
      ctx.fillText('NGUỒN NGHIÊN CỨU & MA TRẬN', rx + 24, cy + 20);
      let sy = cy + 56;
      scene.sources.forEach((s) => {
        sy += drawWrappedText(ctx, `• ${s}`, rx + 24, sy, rw - 48, 24, {
          font: `400 17px ${FONTS.mono}`,
          color: palette.fgMuted,
          maxLines: 2,
        }) + 8;
      });
      break;
    }
  }

  // Right-side animated diagram panel
  if (hasDiagram) {
    drawDiagram(ctx, scene.diagram, diagX, topY + 6, diagW, contentH - 22, palette, localT, sceneDur, globalT);
  }

  // Optional subtle floating Pro Tip badge (appears briefly on content slides)
  if (scene.proTip && scene.kind !== 'title' && scene.kind !== 'outro' && scene.kind !== 'chapter-bumper' && !hasDiagram && localT > 1.2) {
    const tp = easeOutCubic(clamp((localT - 1.2) / 0.5));
    ctx.save();
    ctx.globalAlpha = tp * 0.94;
    const tipY = bottomLimit - 66;
    drawPill(ctx, padX, tipY, `💡 MẸO: ${scene.proTip.slice(0, 88)}`, {
      bg: hexToRgba(palette.accent2, 0.16),
      border: hexToRgba(palette.accent2, 0.5),
      fg: palette.fg,
      fontSize: 17,
      height: 40,
      padX: 18,
      weight: 600,
    });
    ctx.restore();
  }

  ctx.restore(); // end scene fade

  // Live persistent HUD + synced caption bar
  drawTopHUD(ctx, w, palette, rc.subjectLabel, scene, globalT, rc.totalDurationSec, sceneIdx, rc.sceneCount);
  if (scene.kind !== 'title' && scene.kind !== 'chapter-bumper' && scene.kind !== 'outro') {
    const cap = activeCaptionChunk(scene.narration, localT, sceneDur);
    drawSubtitleStrip(ctx, w, h, palette, cap);
  }
  drawBottomHUD(ctx, w, h, palette, rc.chapters, globalT, rc.totalDurationSec, scene.matrixRef, scene.sourceNote);
  if (needsScale) {
    ctx.restore();
  }
}
