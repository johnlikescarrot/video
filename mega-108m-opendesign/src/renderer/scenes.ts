import type { SKRSContext2D } from '@napi-rs/canvas';
import type { Scene, ShardSpec } from '../types.js';
import { clamp, easeOutBack, easeOutCubic, easeOutExpo, stagger } from '../utils/easing.js';
import { drawFittedText, drawRoundRect, truncateToWidth, wrapText } from '../utils/text.js';
import { drawDiagram } from './diagrams.js';
import { FONT_MONO, FONT_SANS, FONT_SERIF, getTheme, H, hexToRgba, MARGIN_X, W } from './theme.js';

export interface FrameContext {
  shard: ShardSpec;
  scene: Scene;
  sceneIndex: number;
  localT: number;
  shardT: number;
  globalT: number;
  totalGlobalSec: number;
  audioEnergy: number; // [0..1]
}

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

// Deterministic ambient particles so every shard looks alive every single frame!
const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  xSeed: ((i * 7919) % 1000) / 1000,
  ySeed: ((i * 6271) % 1000) / 1000,
  speedX: ((i % 7) - 3) * 7.5 + (i % 2 === 0 ? 5 : -5),
  speedY: -10 - (i % 5) * 6,
  r: 2 + (i % 4) * 1.8,
  phase: i * 1.13,
}));

export function renderFrame(ctx: SKRSContext2D, fc: FrameContext): void {
  const { shard, scene, localT, globalT, totalGlobalSec, audioEnergy } = fc;
  const theme = getTheme(shard.subject);
  const beatPeriod = 60 / theme.bpm;
  const beatPhase = (globalT % beatPeriod) / beatPeriod;
  const beatPulse = Math.exp(-beatPhase * 4.5) * 0.5 + audioEnergy * 0.5;

  // 1) Rich animated background gradient
  const bg = ctx.createLinearGradient(0, 0, W * 0.45, H);
  bg.addColorStop(0, theme.bgTop);
  bg.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle moving radial aura orbs
  const orb1X = W * (0.2 + 0.08 * Math.sin(globalT * 0.21));
  const orb1Y = H * (0.28 + 0.07 * Math.cos(globalT * 0.17));
  const rg1 = ctx.createRadialGradient(orb1X, orb1Y, 20, orb1X, orb1Y, 560 + beatPulse * 90);
  rg1.addColorStop(0, hexToRgba(theme.primary, 0.22));
  rg1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg1;
  ctx.fillRect(0, 0, W, H);

  const orb2X = W * (0.82 + 0.06 * Math.cos(globalT * 0.19));
  const orb2Y = H * (0.76 + 0.08 * Math.sin(globalT * 0.24));
  const rg2 = ctx.createRadialGradient(orb2X, orb2Y, 20, orb2X, orb2Y, 520 + beatPulse * 70);
  rg2.addColorStop(0, hexToRgba(theme.secondary, 0.16));
  rg2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg2;
  ctx.fillRect(0, 0, W, H);

  // 2) Subject-specific subtle moving geometric backdrop
  ctx.save();
  if (shard.subject === 'toan' || shard.subject === 'ly' || shard.subject === 'intro') {
    const step = 96;
    const ox = (globalT * 14) % step;
    const oy = (globalT * 9) % step;
    ctx.strokeStyle = hexToRgba(theme.primary, 0.055);
    ctx.lineWidth = 1;
    for (let x = ox - step; x < W + step; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = oy - step; y < H + step; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  } else if (shard.subject === 'van') {
    // Flowing calligraphic golden sine ribbons
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 40) {
        const y = H * (0.25 + r * 0.28) + Math.sin(x * 0.004 + globalT * (0.35 + r * 0.12) + r) * 52;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = hexToRgba(theme.primary, 0.065);
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  } else {
    // Floating rotating diagonal arcs for English / Finale
    for (let i = 0; i < 6; i++) {
      const ang = globalT * 0.08 + i * 1.05;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 240 + i * 125, ang, ang + 0.8);
      ctx.strokeStyle = hexToRgba(i % 2 === 0 ? theme.primary : theme.secondary, 0.065);
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }

  // Drifting luminescent particles every frame
  for (const pt of PARTICLES) {
    const px = (((pt.xSeed * W + globalT * pt.speedX) % W) + W) % W;
    const py = (((pt.ySeed * H + globalT * pt.speedY) % H) + H) % H;
    const alpha = 0.16 + 0.22 * (0.5 + 0.5 * Math.sin(globalT * 2.4 + pt.phase));
    ctx.fillStyle = hexToRgba(pt.phase > 18 ? theme.secondary : theme.primary, alpha);
    ctx.beginPath();
    ctx.arc(px, py, pt.r * (1 + beatPulse * 0.18), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3) Smooth Scene Entrance / Exit Envelope
  const enterP = easeOutExpo(localT / 0.48);
  const exitRem = scene.durationSec - localT;
  const exitP = exitRem < 0.35 ? clamp(exitRem / 0.35) : 1;
  const vis = clamp(enterP * exitP);

  // 4) Persistent Top HUD Chrome (Subject pill, chapter title, live EQ spectrum!)
  ctx.save();
  // Subject pill
  drawRoundRect(ctx, MARGIN_X, 26, 360, 42, 21);
  ctx.fillStyle = hexToRgba(theme.primary, 0.16);
  ctx.fill();
  ctx.strokeStyle = hexToRgba(theme.primary, 0.55);
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = theme.primary;
  ctx.font = `800 15px ${FONT_SANS}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(truncateToWidth(ctx, theme.label, 326), MARGIN_X + 18, 47);

  // Chapter breadcrumb center
  ctx.fillStyle = hexToRgba(theme.text, 0.8);
  ctx.font = `600 15px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.fillText(truncateToWidth(ctx, `${shard.chapterTitle}  ·  ${scene.tag}`, 820), W / 2 - 40, 47);
  ctx.textAlign = 'left';

  // Live audio-reactive mini equalizer + Level pill top-right
  const eqRight = W - MARGIN_X;
  const eqBars = 12;
  for (let i = 0; i < eqBars; i++) {
    const hBar = 6 + (0.28 + audioEnergy * 0.72) * (10 + 18 * Math.abs(Math.sin(globalT * 8 + i * 0.9)));
    ctx.fillStyle = i % 3 === 0 ? theme.secondary : theme.primary;
    drawRoundRect(ctx, eqRight - eqBars * 8 + i * 8, 47 - hBar / 2, 5, hBar, 2.5);
    ctx.fill();
  }
  if (scene.level) {
    const lvW = 148;
    const lvX = eqRight - eqBars * 8 - lvW - 18;
    const lvColor =
      scene.level === 'Biết' ? '#34D399' :
      scene.level === 'Hiểu' ? '#38BDF8' :
      scene.level === 'Vận dụng' ? '#F59E0B' : '#A78BFA';
    drawRoundRect(ctx, lvX, 30, lvW, 34, 17);
    ctx.fillStyle = hexToRgba(lvColor, 0.2);
    ctx.fill();
    ctx.strokeStyle = lvColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = lvColor;
    ctx.font = `700 14px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText(scene.level.toUpperCase(), lvX + lvW / 2, 47);
    ctx.textAlign = 'left';
  }
  ctx.restore();

  // 5) Main Content Area (safe margins, split layout when diagram present)
  const contentTop = 94;
  const contentBottom = H - 72;
  const contentH = contentBottom - contentTop;
  const contentW = W - MARGIN_X * 2;
  const hasDiagram = Boolean(scene.diagram && scene.diagram.type !== 'none');
  const mainW = hasDiagram ? Math.round(contentW * 0.565) : contentW;
  const diagX = MARGIN_X + mainW + 32;
  const diagW = contentW - mainW - 32;

  ctx.save();
  ctx.globalAlpha = vis;
  ctx.translate(0, (1 - enterP) * 20);
  ctx.textBaseline = 'top';

  if (scene.kind === 'hero') {
    const kW = hasDiagram ? mainW : contentW * 0.86;
    const sx = MARGIN_X;
    // Giant glowing title
    ctx.fillStyle = theme.secondary;
    ctx.font = `800 20px ${FONT_MONO}`;
    ctx.fillText(scene.tag, sx, contentTop + 34);

    ctx.fillStyle = theme.text;
    const { endY } = drawFittedText(
      ctx,
      scene.title,
      sx,
      contentTop + 74,
      kW,
      250,
      70,
      40,
      FONT_SANS,
      800,
      1.15,
      3
    );

    ctx.fillStyle = hexToRgba(theme.text, 0.82);
    drawFittedText(ctx, scene.subtitle, sx, endY + 20, kW, 130, 29, 20, FONT_SANS, 500, 1.38, 3);

    // Animated badges row
    let bx = sx;
    const by = endY + 150;
    for (let i = 0; i < scene.badges.length; i++) {
      const p = stagger(localT, i, 0.12, 0.5);
      ctx.save();
      ctx.globalAlpha = clamp(p * vis);
      ctx.font = `700 18px ${FONT_SANS}`;
      const label = scene.badges[i];
      const bw = Math.min(kW, ctx.measureText(label).width + 38);
      if (bx + bw > sx + kW) { bx = sx; }
      drawRoundRect(ctx, bx, by + (i >= 3 ? 58 : 0) + (1 - p) * 14, bw, 46, 23);
      ctx.fillStyle = hexToRgba(i % 2 === 0 ? theme.primary : theme.secondary, 0.2);
      ctx.fill();
      ctx.strokeStyle = i % 2 === 0 ? theme.primary : theme.secondary;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(label, bx + 19, by + (i >= 3 ? 58 : 0) + 13 + (1 - p) * 14);
      bx += bw + 14;
      ctx.restore();
    }

    // Stat cards
    if (scene.statCards && scene.statCards.length > 0) {
      const cY = contentBottom - 165;
      const gap = 20;
      const cw = (kW - gap * (scene.statCards.length - 1)) / scene.statCards.length;
      scene.statCards.forEach((sc, i) => {
        const p = stagger(localT, i + 2, 0.12, 0.55);
        const cxS = sx + i * (cw + gap);
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        drawRoundRect(ctx, cxS, cY + (1 - p) * 18, cw, 128, 20);
        ctx.fillStyle = theme.surface;
        ctx.fill();
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = i % 2 === 0 ? theme.primary : theme.secondary;
        ctx.font = `800 38px ${FONT_MONO}`;
        ctx.fillText(sc.value, cxS + 20, cY + 24 + (1 - p) * 18);
        ctx.fillStyle = theme.muted;
        drawFittedText(ctx, sc.label, cxS + 18, cY + 78 + (1 - p) * 18, cw - 34, 40, 17, 13, FONT_SANS, 600, 1.2, 2);
        ctx.restore();
      });
    }
  } else {
    // Standard Scene Header (Title + optional source)
    ctx.fillStyle = theme.text;
    const header = drawFittedText(ctx, scene.title, MARGIN_X, contentTop + 8, mainW, 110, 42, 26, FONT_SANS, 800, 1.18, 2);
    let yCur = header.endY + 10;
    if (scene.source) {
      ctx.fillStyle = theme.muted;
      ctx.font = `600 15px ${FONT_SANS}`;
      ctx.fillText(truncateToWidth(ctx, `Nguồn: ${scene.source}`, mainW), MARGIN_X, yCur);
      yCur += 28;
    }
    // Glowing animated accent divider
    ctx.fillStyle = hexToRgba(theme.primary, 0.8);
    ctx.fillRect(MARGIN_X, yCur, Math.min(mainW, 180 + Math.sin(globalT * 2.5) * 35), 4);
    yCur += 22;

    if (scene.kind === 'concept') {
      if (scene.formula) {
        drawRoundRect(ctx, MARGIN_X, yCur, mainW, 88, 18);
        ctx.fillStyle = hexToRgba(theme.secondary, 0.14);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(theme.secondary, 0.65);
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#FEF3C7';
        ctx.textBaseline = 'top';
        drawFittedText(ctx, scene.formula, MARGIN_X + 22, yCur + 28, mainW - 44, 58, 25, 14, FONT_MONO, 700, 1.25, 2);
        yCur += 108;
      }

      const maxBullH = scene.highlightBox ? contentBottom - yCur - 135 : contentBottom - yCur - 18;
      const perItem = Math.min(115, maxBullH / Math.max(1, scene.bullets.length));
      scene.bullets.forEach((b, i) => {
        const p = stagger(localT, i, 0.14, 0.55);
        const by = yCur + i * perItem;
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        drawRoundRect(ctx, MARGIN_X + (1 - p) * 20, by, mainW, Math.max(54, perItem - 14), 16);
        ctx.fillStyle = theme.surface;
        ctx.fill();
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = theme.primary;
        ctx.beginPath();
        ctx.arc(MARGIN_X + 26 + (1 - p) * 20, by + Math.max(54, perItem - 14) / 2, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = theme.text;
        drawFittedText(
          ctx,
          b,
          MARGIN_X + 48 + (1 - p) * 20,
          by + 16,
          mainW - 70,
          Math.max(40, perItem - 34),
          24,
          17,
          FONT_SANS,
          600,
          1.32,
          2
        );
        ctx.restore();
      });

      if (scene.highlightBox) {
        const hy = contentBottom - 118;
        drawRoundRect(ctx, MARGIN_X, hy, mainW, 102, 18);
        ctx.fillStyle = hexToRgba(theme.accent, 0.18);
        ctx.fill();
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = theme.accent;
        ctx.font = `800 16px ${FONT_MONO}`;
        ctx.fillText(scene.highlightBox.label.toUpperCase(), MARGIN_X + 22, hy + 16);
        ctx.fillStyle = theme.text;
        drawFittedText(ctx, scene.highlightBox.content, MARGIN_X + 22, hy + 42, mainW - 44, 52, 22, 16, FONT_SANS, 600, 1.3, 2);
      }
    } else if (scene.kind === 'passage') {
      // Beautiful literary reading card
      const poemH = Math.min(430, (contentBottom - yCur) * 0.56);
      drawRoundRect(ctx, MARGIN_X, yCur, mainW, poemH, 22);
      ctx.fillStyle = 'rgba(255, 248, 230, 0.08)';
      ctx.fill();
      ctx.strokeStyle = hexToRgba(theme.primary, 0.55);
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.fillStyle = theme.primary;
      ctx.font = `800 18px ${FONT_SANS}`;
      ctx.fillText(scene.passageTitle, MARGIN_X + 26, yCur + 18);
      if (scene.author) {
        ctx.fillStyle = theme.muted;
        ctx.textAlign = 'right';
        ctx.font = `italic 600 16px ${FONT_SERIF}`;
        ctx.fillText(scene.author, MARGIN_X + mainW - 26, yCur + 18);
        ctx.textAlign = 'left';
      }
      ctx.fillStyle = '#FFFBEB';
      const step = Math.min(44, (poemH - 72) / Math.max(1, scene.lines.length));
      scene.lines.forEach((ln, i) => {
        const p = stagger(localT, i, 0.22, 0.6);
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        ctx.font = `italic 500 ${Math.min(25, Math.max(17, Math.floor(step * 0.58)))}px ${FONT_SERIF}`;
        ctx.fillText(truncateToWidth(ctx, ln, mainW - 56), MARGIN_X + 28 + (1 - p) * 16, yCur + 56 + i * step);
        ctx.restore();
      });

      yCur += poemH + 22;
      ctx.fillStyle = theme.secondary;
      ctx.font = `800 17px ${FONT_SANS}`;
      ctx.fillText('PHÂN TÍCH TRỌNG TÂM ĐẠT ĐIỂM TỐI ĐA:', MARGIN_X, yCur);
      yCur += 30;
      const noteStep = (contentBottom - yCur - 10) / Math.max(1, scene.analysisNotes.length);
      scene.analysisNotes.forEach((n, i) => {
        const p = stagger(localT, i + 2, 0.16, 0.5);
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        ctx.fillStyle = theme.text;
        drawFittedText(ctx, `▸ ${n}`, MARGIN_X, yCur + i * noteStep, mainW, noteStep - 6, 22, 16, FONT_SANS, 600, 1.32, 2);
        ctx.restore();
      });
    } else if (scene.kind === 'mcq') {
      const thinkDur = Math.min(scene.thinkSec ?? 4.5, Math.max(2, scene.durationSec * 0.35));
      const revealed = localT >= thinkDur;
      const qBox = drawFittedText(ctx, scene.prompt, MARGIN_X, yCur, mainW, 138, 28, 19, FONT_SANS, 700, 1.32, 4);
      yCur = qBox.endY + 18;

      // Countdown bar before reveal
      if (!revealed) {
        const pct = clamp(1 - localT / thinkDur);
        drawRoundRect(ctx, MARGIN_X, yCur, mainW, 12, 6);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fill();
        drawRoundRect(ctx, MARGIN_X, yCur, mainW * pct, 12, 6);
        ctx.fillStyle = theme.secondary;
        ctx.fill();
        ctx.fillStyle = theme.secondary;
        ctx.font = `700 14px ${FONT_MONO}`;
        ctx.fillText(`SUY NGHĨ NHANH: ${Math.ceil(thinkDur - localT)}s`, MARGIN_X, yCur + 16);
      } else {
        ctx.fillStyle = '#34D399';
        ctx.font = `800 16px ${FONT_MONO}`;
        ctx.fillText(`✓ ĐÁP ÁN ĐÚNG: ${['A', 'B', 'C', 'D'][scene.correctIndex]}`, MARGIN_X, yCur + 2);
      }
      yCur += 40;

      // 4 Options (2x2 if wide, or stacked 4 clean cards)
      const optH = 74;
      const letters = ['A', 'B', 'C', 'D'];
      scene.options.forEach((opt, i) => {
        const oy = yCur + i * (optH + 12);
        const isCorrect = i === scene.correctIndex;
        const p = stagger(localT, i, 0.08, 0.45);
        const pop = revealed && isCorrect ? 1 + 0.015 * Math.sin(globalT * 6) : 1;
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        if (revealed && !isCorrect) ctx.globalAlpha *= 0.48;
        ctx.translate(MARGIN_X + mainW / 2, oy + optH / 2);
        ctx.scale(pop, pop);
        drawRoundRect(ctx, -mainW / 2, -optH / 2, mainW, optH, 16);
        ctx.fillStyle = revealed && isCorrect ? 'rgba(16, 185, 129, 0.25)' : theme.surface;
        ctx.fill();
        ctx.strokeStyle = revealed && isCorrect ? '#34D399' : theme.border;
        ctx.lineWidth = revealed && isCorrect ? 3.5 : 1.8;
        ctx.stroke();

        // Letter badge
        drawRoundRect(ctx, -mainW / 2 + 14, -22, 44, 44, 12);
        ctx.fillStyle = revealed && isCorrect ? '#10B981' : hexToRgba(theme.primary, 0.25);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 22px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(letters[i], -mainW / 2 + 36, 0);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#FFFFFF';
        ctx.textBaseline = 'top';
        drawFittedText(ctx, opt, -mainW / 2 + 76, -15, mainW - 96, 56, 22, 15, FONT_SANS, 600, 1.25, 2);
        ctx.restore();
      });

      yCur += 4 * (optH + 12) + 8;
      if (revealed && scene.explanation.length > 0) {
        const expP = easeOutCubic((localT - thinkDur) / 0.45);
        const eh = Math.max(92, contentBottom - yCur - 8);
        ctx.save();
        ctx.globalAlpha = clamp(expP * vis);
        drawRoundRect(ctx, MARGIN_X, yCur, mainW, eh, 18);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#A7F3D0';
        ctx.font = `800 15px ${FONT_MONO}`;
        ctx.fillText('LỜI GIẢI CHI TIẾT:', MARGIN_X + 20, yCur + 12);
        ctx.fillStyle = theme.text;
        drawFittedText(ctx, scene.explanation.join('  •  '), MARGIN_X + 20, yCur + 38, mainW - 40, eh - 46, 21, 15, FONT_SANS, 600, 1.32, 4);
        ctx.restore();
      }
    } else if (scene.kind === 'truefalse') {
      const thinkDur = Math.min(scene.thinkSec ?? 5.0, Math.max(2, scene.durationSec * 0.3));
      const revealed = localT >= thinkDur;
      const qBox = drawFittedText(ctx, scene.prompt, MARGIN_X, yCur, mainW, 118, 26, 18, FONT_SANS, 700, 1.3, 3);
      yCur = qBox.endY + 18;
      const rowH = Math.min(138, (contentBottom - yCur - 16) / Math.max(1, scene.items.length));
      scene.items.forEach((it, i) => {
        const ry = yCur + i * rowH;
        const p = stagger(localT, i, 0.1, 0.45);
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        drawRoundRect(ctx, MARGIN_X, ry, mainW, rowH - 12, 16);
        const col = it.isTrue ? '#34D399' : '#F43F5E';
        ctx.fillStyle = revealed ? hexToRgba(col, 0.14) : theme.surface;
        ctx.fill();
        ctx.strokeStyle = revealed ? col : theme.border;
        ctx.lineWidth = revealed ? 2.5 : 1.6;
        ctx.stroke();

        ctx.fillStyle = theme.primary;
        ctx.font = `800 22px ${FONT_MONO}`;
        ctx.fillText(it.label, MARGIN_X + 18, ry + 14);
        ctx.fillStyle = theme.text;
        const stmtRes = drawFittedText(
          ctx,
          it.statement,
          MARGIN_X + 60,
          ry + 14,
          mainW - 210,
          revealed ? rowH * 0.48 : rowH - 32,
          22,
          15,
          FONT_SANS,
          600,
          1.26,
          2
        );
        if (revealed) {
          drawRoundRect(ctx, MARGIN_X + mainW - 132, ry + 14, 114, 40, 12);
          ctx.fillStyle = col;
          ctx.fill();
          ctx.fillStyle = '#07111A';
          ctx.font = `800 18px ${FONT_SANS}`;
          ctx.textAlign = 'center';
          ctx.fillText(it.isTrue ? 'ĐÚNG' : 'SAI', MARGIN_X + mainW - 75, ry + 24);
          ctx.textAlign = 'left';

          ctx.fillStyle = theme.muted;
          drawFittedText(ctx, `→ ${it.reason}`, MARGIN_X + 60, Math.max(stmtRes.endY + 2, ry + rowH * 0.5), mainW - 80, rowH * 0.42, 17, 13, FONT_SANS, 500, 1.24, 2);
        }
        ctx.restore();
      });
    } else if (scene.kind === 'shortanswer') {
      const thinkDur = Math.min(scene.thinkSec ?? 4.0, Math.max(2, scene.durationSec * 0.25));
      const revealed = localT >= thinkDur;
      const qBox = drawFittedText(ctx, scene.prompt, MARGIN_X, yCur, mainW, 140, 27, 19, FONT_SANS, 700, 1.32, 4);
      yCur = qBox.endY + 20;

      const stepAreaH = contentBottom - yCur - 118;
      const perStep = Math.min(82, stepAreaH / Math.max(1, scene.steps.length));
      scene.steps.forEach((st, i) => {
        const sp = revealed ? easeOutExpo((localT - thinkDur - i * 0.55) / 0.55) : 0;
        const sy = yCur + i * perStep;
        ctx.save();
        ctx.globalAlpha = clamp(sp * vis);
        drawRoundRect(ctx, MARGIN_X, sy, mainW, Math.max(46, perStep - 10), 14);
        ctx.fillStyle = theme.surface;
        ctx.fill();
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = theme.primary;
        ctx.font = `800 18px ${FONT_MONO}`;
        ctx.fillText(`B${i + 1}`, MARGIN_X + 18, sy + 14);
        ctx.fillStyle = theme.text;
        drawFittedText(ctx, st, MARGIN_X + 64, sy + 14, mainW - 84, Math.max(32, perStep - 24), 22, 15, FONT_SANS, 600, 1.28, 2);
        ctx.restore();
      });

      const ansDelay = thinkDur + scene.steps.length * 0.5;
      const ansP = localT >= ansDelay ? easeOutBack(clamp((localT - ansDelay) / 0.5)) : 0;
      const ay = contentBottom - 98;
      if (ansP > 0.01) {
        ctx.save();
        ctx.globalAlpha = clamp(ansP * vis);
        drawRoundRect(ctx, MARGIN_X, ay, mainW, 84, 18);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
        ctx.fill();
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#FDE68A';
        ctx.font = `800 16px ${FONT_MONO}`;
        ctx.fillText('ĐÁP SỐ CUỐI CÙNG:', MARGIN_X + 24, ay + 14);
        ctx.fillStyle = '#FFFFFF';
        drawFittedText(ctx, scene.answer, MARGIN_X + 24, ay + 40, mainW - 48, 36, 28, 18, FONT_MONO, 800, 1.15, 1);
        ctx.restore();
      } else {
        ctx.fillStyle = theme.secondary;
        ctx.font = `700 18px ${FONT_MONO}`;
        ctx.fillText(revealed ? 'Đang giải từng bước…' : `Tự giải nhanh: ${Math.ceil(thinkDur - localT)}s`, MARGIN_X, ay + 24);
      }
    } else if (scene.kind === 'essay') {
      const qBox = drawFittedText(ctx, scene.prompt, MARGIN_X, yCur, mainW, 108, 24, 17, FONT_SANS, 700, 1.3, 3);
      yCur = qBox.endY + 14;
      const secH = (contentBottom - yCur - 64) / Math.max(1, scene.sections.length);
      scene.sections.forEach((sec, i) => {
        const p = stagger(localT, i, 0.22, 0.55);
        const sy = yCur + i * secH;
        ctx.save();
        ctx.globalAlpha = clamp(p * vis);
        drawRoundRect(ctx, MARGIN_X, sy, mainW, secH - 12, 16);
        ctx.fillStyle = theme.surface;
        ctx.fill();
        ctx.strokeStyle = hexToRgba(i === 1 ? theme.secondary : theme.primary, 0.5);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = i === 1 ? theme.secondary : theme.primary;
        ctx.font = `800 20px ${FONT_SANS}`;
        ctx.fillText(sec.heading, MARGIN_X + 20, sy + 12);
        ctx.fillStyle = theme.text;
        ctx.font = `500 18px ${FONT_SANS}`;
        const wrapped = wrapText(ctx, sec.points.map((pt) => `• ${pt}`).join('\n'), mainW - 40, Math.max(2, Math.floor((secH - 56) / 26)));
        wrapped.forEach((ln, k) => ctx.fillText(ln, MARGIN_X + 20, sy + 42 + k * 25));
        ctx.restore();
      });
      ctx.fillStyle = theme.accent;
      ctx.font = `700 16px ${FONT_MONO}`;
      ctx.fillText(truncateToWidth(ctx, `BIỂU ĐIỂM: ${scene.rubric}`, mainW), MARGIN_X, contentBottom - 36);
    } else if (scene.kind === 'credits') {
      const cols = Math.min(2, scene.groups.length);
      const cw = (contentW - 28 * (cols - 1)) / cols;
      scene.groups.forEach((grp, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const gx = MARGIN_X + col * (cw + 28);
        const gy = yCur + row * 240;
        drawRoundRect(ctx, gx, gy, cw, 218, 20);
        ctx.fillStyle = theme.surface;
        ctx.fill();
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = theme.secondary;
        ctx.font = `800 22px ${FONT_SANS}`;
        ctx.fillText(grp.title, gx + 24, gy + 20);
        grp.items.forEach((it, k) => {
          ctx.fillStyle = theme.text;
          ctx.font = `500 18px ${FONT_SANS}`;
          ctx.fillText(truncateToWidth(ctx, `✓ ${it}`, cw - 48), gx + 24, gy + 64 + k * 34);
        });
      });
    }
  }

  // Right-side Live Animated Diagram Panel
  if (hasDiagram) {
    drawDiagram(ctx, scene.diagram, diagX, contentTop + 14, diagW, contentH - 28, localT, globalT, theme, beatPulse);
  }
  ctx.restore();

  // 6) Persistent Bottom Progress Bar + Timecode + Tip Ticker
  ctx.save();
  const barY = H - 52;
  drawRoundRect(ctx, MARGIN_X, barY, contentW, 8, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  const totalPct = clamp(globalT / Math.max(1, totalGlobalSec));
  drawRoundRect(ctx, MARGIN_X, barY, Math.max(8, contentW * totalPct), 8, 4);
  ctx.fillStyle = theme.primary;
  ctx.fill();

  ctx.textBaseline = 'top';
  ctx.fillStyle = theme.muted;
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillText(`${fmtTime(globalT)} / ${fmtTime(totalGlobalSec)}  (${(totalPct * 100).toFixed(1)}%)`, MARGIN_X, barY + 14);
  if (scene.tip) {
    ctx.textAlign = 'right';
    ctx.fillStyle = hexToRgba(theme.secondary, 0.9);
    ctx.font = `600 15px ${FONT_SANS}`;
    ctx.fillText(truncateToWidth(ctx, `MẸO 10/10: ${scene.tip}`, 980), W - MARGIN_X, barY + 14);
    ctx.textAlign = 'left';
  }
  ctx.restore();
}
