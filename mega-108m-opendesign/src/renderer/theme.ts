import tokens from '../../open-design/design-tokens.json' with { type: 'json' };
import type { SubjectId } from '../types.js';

export interface SubjectTheme {
  label: string;
  bgTop: string;
  bgBottom: string;
  surface: string;
  border: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
  bpm: number;
  musicalKey: string;
}

export const W = tokens.canvas.width;
export const H = tokens.canvas.height;
export const FPS = tokens.canvas.fps;
export const MARGIN_X = tokens.canvas.safeMarginX;
export const FONT_SANS = tokens.typography.sans;
export const FONT_SERIF = tokens.typography.serif;
export const FONT_MONO = tokens.typography.mono;

export function getTheme(subject: SubjectId): SubjectTheme {
  return tokens.subjects[subject] as SubjectTheme;
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}
