// Theme – đọc trực tiếp design tokens của OpenDesign (nexu-io/open-design)
// design-systems/duolingo: https://github.com/nexu-io/open-design
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TOKENS_CSS = path.resolve(HERE, '../assets/open-design/duolingo/tokens.css');

function loadTokens(): Record<string, string> {
  const raw = fs.readFileSync(TOKENS_CSS, 'utf8');
  const out: Record<string, string> = {};
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) out[m[1]] = m[2].trim();
  // resolve var() (1 cấp)
  for (const k of Object.keys(out)) {
    const v = out[k];
    const vm = /^var\((--[a-z0-9-]+)\)$/.exec(v);
    if (vm && out[vm[1]]) out[k] = out[vm[1]];
  }
  return out;
}

const T = loadTokens();

export const token = (name: string, fallback = ''): string => T[`--${name}`] ?? fallback;

// Bảng màu mở rộng theo tinh thần hệ thống Duolingo trong OpenDesign
export const theme = {
  bg: token('bg', '#ffffff'),
  surface: token('surface', '#f7f7f7'),
  fg: token('fg', '#3c3c3c'),
  muted: token('muted', '#777777'),
  meta: token('meta', '#afafaf'),
  border: token('border', '#e5e5e5'),
  accent: token('accent', '#58cc02'),
  accentHover: token('accent-hover', '#89e219'),
  accentActive: token('accent-active', '#58a700'),
  warn: token('warn', '#ffc800'),
  danger: token('danger', '#ff4b4b'),
  radius: {
    sm: parseInt(token('radius-sm', '12'), 10),
    md: parseInt(token('radius-md', '16'), 10),
    lg: parseInt(token('radius-lg', '20'), 10),
    pill: 9999,
  },
  // màu phụ trợ cho 4 môn (lấy từ bảng màu Duolingo/OpenDesign)
  blue: '#1cb0f6',
  violet: '#ce82ff',
  teal: '#2dd4bf',
  // nền tối cho video (dễ đọc, ít mỏi mắt khi xem 90 phút)
  stageTop: '#101828',
  stageBottom: '#1c2b4a',
};

export const SUBJECT_COLOR: Record<string, string> = {
  van: theme.danger,
  toan: theme.blue,
  vatly: theme.warn,
  anh: theme.accent,
};

// Đúng --ease-standard: cubic-bezier(0.34, 1.56, 0.64, 1) – độ nảy đặc trưng Duolingo
export function bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const fx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const dfx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = fx(t) - x;
      if (Math.abs(e) < 1e-6) break;
      const d = dfx(t);
      if (Math.abs(d) < 1e-7) break;
      t -= e / d;
    }
    return ((ay * t + by) * t + cy) * t;
  };
}

export const springEase = bezier(0.34, 1.56, 0.64, 1); // --ease-standard
