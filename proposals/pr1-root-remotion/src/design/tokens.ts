/**
 * DESIGN TOKENS — tinh thần OpenDesign (github.com/nexu-io/open-design):
 * token tập trung một chỗ (màu · chữ · bo góc · chuyển động), mọi cảnh dùng chung
 * một ngôn ngữ thị giác, không hard-code rải rác.
 */

export const W = 1920;
export const H = 1080;
export const FPS = 30;

export type SubjectId = 'toan' | 'vatli' | 'nguvan' | 'tienganh' | 'tongquan';

export interface SubjectTheme {
  id: SubjectId;
  name: string;
  short: string;
  /** màu chủ đạo */
  primary: string;
  primaryDeep: string;
  accent: string;
  accentSoft: string;
  /** nền tối đặc trưng của môn */
  bgA: string;
  bgB: string;
  bgC: string;
  glow: string;
  /** biểu tượng vector vẽ bằng path (0..1 trong hệ 100x100) */
  icon: 'sigma' | 'atom' | 'feather' | 'globe' | 'star';
}

export const THEME: Record<SubjectId, SubjectTheme> = {
  toan: {
    id: 'toan', name: 'TOÁN 10', short: 'TOÁN',
    primary: '#38bdf8', primaryDeep: '#1d4ed8', accent: '#fbbf24', accentSoft: '#fde68a',
    bgA: '#050a1f', bgB: '#0b1f52', bgC: '#122e88', glow: 'rgba(56,189,248,0.35)', icon: 'sigma',
  },
  vatli: {
    id: 'vatli', name: 'VẬT LÍ 10', short: 'LÍ',
    primary: '#fb923c', primaryDeep: '#c2410c', accent: '#fde047', accentSoft: '#fef08a',
    bgA: '#1a0703', bgB: '#4a1506', bgC: '#7c2d12', glow: 'rgba(251,146,60,0.35)', icon: 'atom',
  },
  nguvan: {
    id: 'nguvan', name: 'NGỮ VĂN 10', short: 'VĂN',
    primary: '#e879f9', primaryDeep: '#86198f', accent: '#fda4af', accentSoft: '#fecdd3',
    bgA: '#16041c', bgB: '#3b0a4f', bgC: '#641d82', glow: 'rgba(232,121,249,0.33)', icon: 'feather',
  },
  tienganh: {
    id: 'tienganh', name: 'TIẾNG ANH 10', short: 'ANH',
    primary: '#34d399', primaryDeep: '#047857', accent: '#38bdf8', accentSoft: '#bae6fd',
    bgA: '#02140f', bgB: '#053a2c', bgC: '#065f46', glow: 'rgba(52,211,153,0.33)', icon: 'globe',
  },
  tongquan: {
    id: 'tongquan', name: 'ÔN THI CUỐI HKI LỚP 10', short: 'TỔNG',
    primary: '#a78bfa', primaryDeep: '#4f46e5', accent: '#fbbf24', accentSoft: '#fde68a',
    bgA: '#08051a', bgB: '#1e1147', bgC: '#3730a3', glow: 'rgba(167,139,250,0.35)', icon: 'star',
  },
};

export const COLORS = {
  white: '#ffffff',
  ink: '#0b1020',
  text: '#f8fafc',
  textDim: 'rgba(248,250,252,0.78)',
  textMute: 'rgba(248,250,252,0.55)',
  panel: 'rgba(9,14,32,0.82)',
  panelSoft: 'rgba(255,255,255,0.07)',
  stroke: 'rgba(255,255,255,0.18)',
  strokeSoft: 'rgba(255,255,255,0.10)',
  success: '#22c55e',
  danger: '#ef4444',
  warn: '#f59e0b',
  gold: '#fbbf24',
} as const;

export const FONT = {
  /** DejaVu Sans có đủ dấu tiếng Việt + ký hiệu toán (∀ ∃ ∈ ℝ ⇔ ⇒ ≤ ≥ ≠ ± √ π °) */
  sans: "'DejaVu Sans', 'Noto Sans', 'Liberation Sans', Arial, sans-serif",
  mono: "'DejaVu Sans Mono', 'Noto Sans Mono', monospace",
  serif: "'DejaVu Serif', 'Noto Serif', Georgia, serif",
} as const;

/** Thang chữ 1080p */
export const TYPE = {
  hero: 124,
  h1: 76,
  h2: 56,
  h3: 44,
  body: 36,
  small: 28,
  tiny: 22,
  countdown: 220,
} as const;

export const RADIUS = {sm: 14, md: 22, lg: 34, pill: 999} as const;
export const SAFE = {x: 96, top: 74, bottom: 70} as const;

/** Easing — bảng chuẩn (ease-out cho vào, ease-in-out cho di chuyển, back-out cho pop) */
export const EASE = {
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  outQuint: (t: number) => 1 - Math.pow(1 - t, 5),
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t: number, c = 1.7) => 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2),
  outElastic: (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
  },
  linear: (t: number) => t,
} as const;

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Tiến độ 0..1 của t trong khoảng [a, b] */
export const prog = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1e-6, b - a));
export const ease = (t: number, a: number, b: number, fn = EASE.outCubic) => fn(prog(t, a, b));
