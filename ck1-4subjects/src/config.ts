import type { SubjectId } from './types.js';

export interface SubjectPalette {
  id: SubjectId;
  name: string;
  bg0: string;
  bg1: string;
  bg2: string;
  surface: string;
  surfaceStrong: string;
  border: string;
  fg: string;
  fgMuted: string;
  fgSoft: string;
  accent: string;
  accentGlow: string;
  accent2: string;
  accent2Glow: string;
  ok: string;
  warn: string;
  bad: string;
  chipBg: string;
}

// Intentional, non-generic palettes inspired by OpenDesign house-style.md
// Each uses a tinted dark canvas (never pure #000), tinted off-white text (never pure #fff),
// WCAG AA+ contrast (> 7:1 for body text), and 1 primary + 1 secondary thematic accent.
export const PALETTES: Record<SubjectId, SubjectPalette> = {
  'ngu-van-10': {
    id: 'ngu-van-10',
    name: 'Sơn Mài Hổ Phách (Editorial Literary)',
    bg0: '#140c10',
    bg1: '#21131a',
    bg2: '#2d1a21',
    surface: 'rgba(255, 244, 232, 0.065)',
    surfaceStrong: 'rgba(255, 244, 232, 0.115)',
    border: 'rgba(242, 184, 75, 0.28)',
    fg: '#faf2e6',
    fgMuted: '#d9c6b6',
    fgSoft: '#a99182',
    accent: '#f2b84b',
    accentGlow: 'rgba(242, 184, 75, 0.22)',
    accent2: '#e26d6d',
    accent2Glow: 'rgba(226, 109, 109, 0.20)',
    ok: '#5bd39d',
    warn: '#f7b955',
    bad: '#f16c78',
    chipBg: 'rgba(242, 184, 75, 0.14)',
  },
  'toan-10': {
    id: 'toan-10',
    name: 'Đêm Toán Học (3Blue1Brown Inspired)',
    bg0: '#07111f',
    bg1: '#0d1d34',
    bg2: '#132846',
    surface: 'rgba(226, 238, 255, 0.062)',
    surfaceStrong: 'rgba(226, 238, 255, 0.11)',
    border: 'rgba(84, 200, 242, 0.28)',
    fg: '#f1f6fc',
    fgMuted: '#c1d3e8',
    fgSoft: '#88a1be',
    accent: '#54c8f2',
    accentGlow: 'rgba(84, 200, 242, 0.22)',
    accent2: '#f7c548',
    accent2Glow: 'rgba(247, 197, 72, 0.20)',
    ok: '#4ade80',
    warn: '#fbbf24',
    bad: '#fb7185',
    chipBg: 'rgba(84, 200, 242, 0.14)',
  },
  'vat-li-10': {
    id: 'vat-li-10',
    name: 'Quỹ Đạo Vũ Trụ (Kurzgesagt Inspired)',
    bg0: '#080e1f',
    bg1: '#101a38',
    bg2: '#16244b',
    surface: 'rgba(225, 245, 252, 0.06)',
    surfaceStrong: 'rgba(225, 245, 252, 0.11)',
    border: 'rgba(45, 225, 194, 0.28)',
    fg: '#f2f7fc',
    fgMuted: '#bdd0e6',
    fgSoft: '#849db8',
    accent: '#2de1c2',
    accentGlow: 'rgba(45, 225, 194, 0.22)',
    accent2: '#ff8a5b',
    accent2Glow: 'rgba(255, 138, 91, 0.22)',
    ok: '#52e08e',
    warn: '#facc15',
    bad: '#f87171',
    chipBg: 'rgba(45, 225, 194, 0.14)',
  },
  'tieng-anh-10': {
    id: 'tieng-anh-10',
    name: 'Studio Sóng Âm (Global Success Modern)',
    bg0: '#0e0f22',
    bg1: '#191b3b',
    bg2: '#232550',
    surface: 'rgba(240, 236, 255, 0.065)',
    surfaceStrong: 'rgba(240, 236, 255, 0.115)',
    border: 'rgba(255, 169, 77, 0.28)',
    fg: '#f6f4fc',
    fgMuted: '#cec8e5',
    fgSoft: '#968fb5',
    accent: '#ffa94d',
    accentGlow: 'rgba(255, 169, 77, 0.22)',
    accent2: '#74a0ff',
    accent2Glow: 'rgba(116, 160, 255, 0.22)',
    ok: '#59db9c',
    warn: '#ffd43b',
    bad: '#ff708d',
    chipBg: 'rgba(255, 169, 77, 0.15)',
  },
};

export const VIDEO_DEFAULTS = {
  width: 1920,
  height: 1080,
  fps: 24,
  crf: 22,
  preset: 'veryfast',
  maxRateKbps: 2400,
  minDurationSec: 92 * 60, // 5520 seconds (> 90 minutes guaranteed!)
  sampleRate: 48000,
  releaseTag: 'ck1-2026-2027-videos',
};

export const SUBJECT_ORDER: SubjectId[] = [
  'ngu-van-10',
  'toan-10',
  'vat-li-10',
  'tieng-anh-10',
];
