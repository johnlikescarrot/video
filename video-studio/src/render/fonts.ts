import { GlobalFonts } from '@napi-rs/canvas';
import { FONT, FONT_BOLD, FONT_MONO, FONT_PATHS } from '../theme';

let registered = false;
export function ensureFonts() {
  if (registered) return;
  for (const [path, name] of FONT_PATHS) {
    try {
      GlobalFonts.registerFromPath(path, name);
    } catch {
      // bỏ qua - fallback sans-serif
    }
  }
  registered = true;
}

export const F = {
  bold: (size: number) => `bold ${size}px "${FONT_BOLD}"`,
  reg: (size: number) => `${size}px "${FONT}"`,
  mono: (size: number) => `${size}px "${FONT_MONO}"`,
  italicSafe: (size: number) => `${size}px "${FONT}"`,
};
