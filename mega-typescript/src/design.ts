// Sinh slide dang SVG roi raster hoa bang resvg (font Noto Sans ho tro tieng Viet).
// Moi slide co: nhan mon, ten chuong, tieu de, noi dung, banner dap an (slide cuoi),
// thanh tien do va so thu tu - tao cam giac chuyen dong lien tuc cung zoompan cua ffmpeg.

import * as fs from 'node:fs';
import * as path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { SUBJECT_COLOR, SUBJECT_LABEL, Slide } from './model';

export const W = 1280;
export const H = 720;

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function charFactor(ch: string): number {
  if (ch === ' ') return 0.3;
  if ("ilj.,:;!'|".includes(ch)) return 0.32;
  if ('mwMW'.includes(ch)) return 0.92;
  const up = ch === ch.toUpperCase() && ch !== ch.toLowerCase();
  if (up) return 0.68;
  if (/[0-9]/.test(ch)) return 0.58;
  return 0.54;
}

function textWidth(s: string, fontSize: number, bold: boolean): number {
  let w = 0;
  for (const ch of s) w += charFactor(ch);
  return w * fontSize * (bold ? 1.07 : 1.0) * 1.16;
}

export function wrapText(text: string, maxW: number, fontSize: number, bold: boolean): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const word of words) {
    const trial = cur ? cur + ' ' + word : word;
    if (textWidth(trial, fontSize, bold) <= maxW || !cur) {
      cur = trial;
    } else {
      lines.push(cur);
      cur = word;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

interface Fitted {
  fontSize: number;
  lines: string[];
}

function fitBody(paragraphs: string[], maxW: number, maxH: number): Fitted {
  for (let fs = 33; fs >= 22; fs--) {
    const lines: string[] = [];
    for (const p of paragraphs) lines.push(...wrapText(p, maxW, fs, false));
    if (lines.length * fs * 1.42 <= maxH) return { fontSize: fs, lines };
  }
  const lines: string[] = [];
  for (const p of paragraphs) lines.push(...wrapText(p, maxW, 22, false));
  return { fontSize: 22, lines };
}

function loadFontFiles(): string[] {
  const files: string[] = [];
  for (const weight of [400, 700]) {
    for (const subset of ['vietnamese', 'latin']) {
      const rel = `@fontsource/noto-sans/files/noto-sans-${subset}-${weight}-normal.woff`;
      try {
        files.push(require.resolve(rel));
      } catch {
        /* bo qua neu subset khong ton tai; loadSystemFonts se du phong */
      }
    }
  }
  return files;
}

let cachedFontFiles: string[] | undefined;
export function renderSlidePng(slide: Slide): Buffer {
  if (!cachedFontFiles) cachedFontFiles = loadFontFiles();
  const accent = SUBJECT_COLOR[slide.subject];
  const subjectLabel = SUBJECT_LABEL[slide.subject];
  const kindText =
    slide.kind === 'Q' ? 'CÂU HỎI - HÃY DỪNG VIDEO LÀM BÀI TRƯỚC' : slide.kind === 'A' ? 'ĐÁP ÁN CUỐI CÙNG' : 'LỜI GIẢI TỪNG BƯỚC';
  const levelText = `Mức ${slide.level}`;

  const titleFit = fitBody([slide.title], 1080, 110);
  const titleFs = Math.min(40, titleFit.fontSize + 8);
  const titleLines = wrapText(slide.title, 1080, titleFs, true).slice(0, 3);

  const bodyTop = 276;
  const body = fitBody(slide.lines, 1080, slide.kind === 'A' ? 290 : 350);
  const lh = body.fontSize * 1.42;

  let bodySvg = '';
  body.lines.forEach((line, i) => {
    const y = bodyTop + i * lh;
    bodySvg += `<text x="80" y="${y}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="${body.fontSize}" fill="#E2E8F0">${esc(line)}</text>`;
  });

  let titleSvg = '';
  titleLines.forEach((line, i) => {
    titleSvg += `<text x="80" y="${174 + i * titleFs * 1.22}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-weight="700" font-size="${titleFs}" fill="#F8FAFC">${esc(line)}</text>`;
  });

  const ansText = slide.answer ? 'ĐÁP ÁN: ' + slide.answer : '';
  const ansFs = ansText.length > 68 ? 22 : ansText.length > 54 ? 24 : 27;
  const banner = slide.answer
    ? `<g><rect x="80" y="588" width="1120" height="58" rx="14" fill="#052E22" stroke="#34D399" stroke-width="2"/>` +
      `<text x="104" y="626" font-family="Noto Sans, DejaVu Sans, sans-serif" font-weight="700" font-size="${ansFs}" fill="#6EE7B7">${esc(ansText)}</text></g>`
    : '';

  const tip = slide.tip
    ? `<text x="80" y="576" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="23" fill="#FACC15">Mẹo: ${esc(slide.tip)}</text>`
    : '';

  const progressW = Math.round(1120 * slide.progress);
  const ghost = String(slide.index + 1).padStart(2, '0');

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#0B1220"/><stop offset="1" stop-color="#131C30"/></linearGradient>` +
    `<linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">` +
    `<stop offset="0" stop-color="${accent}"/><stop offset="1" stop-color="#F8FAFC"/></linearGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#bg)"/>` +
    `<circle cx="1180" cy="40" r="260" fill="${accent}" fill-opacity="0.10"/>` +
    `<circle cx="60" cy="700" r="200" fill="${accent}" fill-opacity="0.07"/>` +
    `<text x="1130" y="560" text-anchor="middle" font-family="Noto Sans, DejaVu Sans, sans-serif" font-weight="700" font-size="240" fill="#FFFFFF" fill-opacity="0.045">${ghost}</text>` +
    `<rect x="80" y="44" width="10" height="34" rx="5" fill="${accent}"/>` +
    `<text x="106" y="70" font-family="Noto Sans, DejaVu Sans, sans-serif" font-weight="700" font-size="25" fill="${accent}">${esc(subjectLabel)}  •  ${esc(slide.part)}</text>` +
    `<text x="1200" y="70" text-anchor="end" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="22" fill="#94A3B8">Cuối HKI lớp 10 • 2026-2027</text>` +
    `<text x="80" y="116" font-family="Noto Sans, DejaVu Sans, sans-serif" font-weight="700" font-size="21" fill="#FACC15">${esc(kindText)}  •  ${esc(levelText)}  •  ${esc(slide.kicker)}</text>` +
    titleSvg +
    `<rect x="80" y="238" width="1120" height="2" fill="#334155"/>` +
    bodySvg +
    tip +
    banner +
    `<text x="80" y="682" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="21" fill="#94A3B8">Slide ${slide.index + 1}/${slide.total}  •  ${esc(slide.itemId)}</text>` +
    `<rect x="80" y="694" width="1120" height="8" rx="4" fill="#1E293B"/>` +
    `<rect x="80" y="694" width="${Math.max(progressW, 6)}" height="8" rx="4" fill="url(#bar)"/>` +
    `</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'original' },
    font: { loadSystemFonts: true, fontFiles: cachedFontFiles },
  });
  return Buffer.from(resvg.render().asPng());
}

export function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
}

export function slidePngPath(outDir: string, slide: Slide): string {
  return path.join(outDir, 'slides', `${String(slide.index + 1).padStart(3, '0')}-${slide.id}.png`);
}
