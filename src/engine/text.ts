/**
 * Text engine: markup nhẹ + word-wrap + đo kích thước, vẽ được chữ tiếng Việt & ký hiệu toán.
 * Markup: **đậm**, ^{trên}, _{dưới}, ~~màu nhấn~~, [[nền nhấn]]
 */
import type {SKRSContext2D} from '@napi-rs/canvas';

export type Ctx = SKRSContext2D;

export interface Run {
  text: string;
  bold: boolean;
  script: 'normal' | 'sup' | 'sub';
  accent: boolean;
  mark: boolean;
}

/** Phân tích markup thành các run định dạng */
export function parseMarkup(input: string): Run[] {
  const runs: Run[] = [];
  let bold = false;
  let accent = false;
  let mark = false;
  let script: Run['script'] = 'normal';
  let buf = '';
  const flush = () => {
    if (buf) runs.push({text: buf, bold, script, accent, mark});
    buf = '';
  };
  let i = 0;
  const s = input;
  while (i < s.length) {
    if (s.startsWith('**', i)) {
      flush();
      bold = !bold;
      i += 2;
      continue;
    }
    if (s.startsWith('~~', i)) {
      flush();
      accent = !accent;
      i += 2;
      continue;
    }
    if (s.startsWith('[[', i)) {
      flush();
      mark = true;
      i += 2;
      continue;
    }
    if (s.startsWith(']]', i)) {
      flush();
      mark = false;
      i += 2;
      continue;
    }
    if ((s.startsWith('^{', i) || s.startsWith('_{', i)) && i + 2 < s.length) {
      const end = s.indexOf('}', i + 2);
      if (end > 0) {
        flush();
        const inner = s.slice(i + 2, end);
        runs.push({text: inner, bold, script: s[i] === '^' ? 'sup' : 'sub', accent, mark});
        i = end + 1;
        continue;
      }
    }
    buf += s[i];
    i++;
  }
  flush();
  return runs;
}

export interface Glyph {
  ch: string;
  w: number;
  run: Run;
  /** vị trí trong chuỗi gốc (để reveal dần) */
  index: number;
}

export interface Line {
  glyphs: Glyph[];
  width: number;
  /** baseline y tương đối so với đầu block */
  height: number;
}

export interface TextBlock {
  lines: Line[];
  height: number;
  lineHeight: number;
}

function fontFor(run: Run, size: number, family: string, weight: number): string {
  const w = run.bold ? 700 : weight;
  const sz = run.script === 'normal' ? size : Math.round(size * 0.66);
  return `${w} ${sz}px ${family}`;
}

/** Bố cục đoạn văn thành dòng (theo từ), trả về glyph để vẽ/reveal từng chữ. */
export function layoutText(
  ctx: Ctx,
  input: string,
  maxWidth: number,
  size: number,
  family: string,
  opts: {weight?: number; lineHeightMul?: number; letterSpacing?: number} = {},
): TextBlock {
  const weight = opts.weight ?? 400;
  const lines: Line[] = [];
  const paragraphs = input.split('\n');
  const lh = Math.round(size * (opts.lineHeightMul ?? 1.36));

  // Tách thành token: mỗi từ + khoảng trắng, giữ nguyên sup/sub/bold của run
  for (const para of paragraphs) {
    const runs = parseMarkup(para);
    // tạo danh sách "từ" gồm chuỗi glyph
    const words: {glyphs: Glyph[]; w: number}[] = [];
    let curGlyphs: Glyph[] = [];
    let curW = 0;
    const pushWord = () => {
      if (curGlyphs.length) words.push({glyphs: curGlyphs, w: curW});
      curGlyphs = [];
      curW = 0;
    };
    let idx = 0;
    for (const run of runs) {
      const chunks = run.text.split(' ');
      chunks.forEach((chunk, ci) => {
        if (ci > 0) pushWord();
        for (const ch of chunk) {
          ctx.font = fontFor(run, size, family, weight);
          const w = ctx.measureText(ch).width;
          curGlyphs.push({ch, w, run, index: idx++});
          curW += w;
        }
      });
    }
    pushWord();

    let line: Glyph[] = [];
    let lineW = 0;
    const flush = () => {
      lines.push({glyphs: line, width: lineW, height: lh});
      line = [];
      lineW = 0;
    };
    const spaceW = size * 0.30;
    for (const word of words) {
      const need = line.length ? spaceW + word.w : word.w;
      if (lineW + need > maxWidth && line.length) flush();
      if (line.length) {
        // thêm khoảng trắng ảo giữa các từ
        line.push({ch: ' ', w: spaceW, run: word.glyphs[0]?.run ?? {text: '', bold: false, script: 'normal', accent: false, mark: false}, index: -1});
        lineW += spaceW;
      }
      for (const g of word.glyphs) line.push(g);
      lineW += word.w;
    }
    flush();
  }
  return {lines, height: lines.length * lh, lineHeight: lh};
}

export interface DrawTextOpts {
  color?: string;
  accentColor?: string;
  markColor?: string;
  markBg?: string;
  weight?: number;
  align?: 'left' | 'center' | 'right';
  /** số ký tự hiển thị (typewriter). Bỏ qua nếu undefined. */
  revealTo?: number;
  /** alpha tổng */
  alpha?: number;
  shadow?: string;
}

/** Vẽ block chữ; trả về chiều cao đã dùng. */
export function drawTextBlock(
  ctx: Ctx,
  block: TextBlock,
  x: number,
  y: number,
  size: number,
  family: string,
  opts: DrawTextOpts = {},
): number {
  const {
    color = '#ffffff',
    accentColor = '#fbbf24',
    markColor = '#0b1020',
    markBg = '#fbbf24',
    weight = 400,
    align = 'left',
    revealTo = Number.POSITIVE_INFINITY,
    alpha = 1,
    shadow,
  } = opts;
  let shown = 0;
  const prevAlpha = ctx.globalAlpha;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.save();
  ctx.globalAlpha = prevAlpha * alpha;
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = 14;
  }
  let yy = y + block.lineHeight * 0.82;
  for (const line of block.lines) {
    let xx = align === 'center' ? x - line.width / 2 : align === 'right' ? x - line.width : x;
    for (const g of line.glyphs) {
      if (g.index >= 0) {
        if (shown >= revealTo) break;
        shown++;
      }
      const run = g.run;
      const sz = run.script === 'normal' ? size : Math.round(size * 0.66);
      ctx.font = fontFor(run, size, family, weight);
      const dy = run.script === 'sup' ? -size * 0.42 : run.script === 'sub' ? size * 0.24 : 0;
      if (run.mark) {
        ctx.save();
        ctx.shadowBlur = 0;
        ctx.fillStyle = markBg;
        const pad = size * 0.1;
        roundRectPath(ctx, xx - pad, yy - sz * 0.86 + dy - pad * 0.4, g.w + pad * 2, sz * 1.06 + pad * 0.8, size * 0.16);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = markColor;
      } else {
        ctx.fillStyle = run.accent ? accentColor : color;
      }
      ctx.fillText(g.ch, xx, yy + dy);
      xx += g.w;
    }
    yy += block.lineHeight;
  }
  ctx.restore();
  return block.height;
}

export function roundRectPath(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** Tổng số ký tự hiển thị của block (để tính typewriter) */
export function visibleLength(block: TextBlock): number {
  let n = 0;
  for (const l of block.lines) for (const g of l.glyphs) if (g.index >= 0) n++;
  return n;
}

/** Cắt block theo số dòng tối đa (để tránh tràn khung) */
export function truncateBlock(block: TextBlock, maxLines: number): TextBlock {
  const lines = block.lines.slice(0, maxLines);
  return {lines, height: lines.length * block.lineHeight, lineHeight: block.lineHeight};
}

/** Ước lượng thời lượng đọc (giây) theo số ký tự (tiếng Việt ~ 13-15 ký tự/giây với TTS) */
export function estReadSeconds(text: string): number {
  const clean = text.replace(/\*\*|~~|\[\[|\]\]|\^\{|\}|\_\{/g, '');
  return clean.length / 13.5;
}
