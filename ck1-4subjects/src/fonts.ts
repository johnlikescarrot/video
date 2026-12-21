import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GlobalFonts } from '@napi-rs/canvas';

let registered = false;

function projectRoot(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '..');
}

function registerPackageFonts(pkg: string, alias: string, weights: string[], includeItalic = false): number {
  const dir = path.join(projectRoot(), 'node_modules', '@fontsource', pkg, 'files');
  if (!fs.existsSync(dir)) return 0;
  const subsets = ['vietnamese', 'latin-ext', 'latin'];
  let count = 0;
  for (const w of weights) {
    for (const style of includeItalic ? ['normal', 'italic'] : ['normal']) {
      for (const subset of subsets) {
        const file = path.join(dir, `${pkg}-${subset}-${w}-${style}.woff2`);
        if (fs.existsSync(file)) {
          GlobalFonts.registerFromPath(file, alias);
          count++;
        }
      }
    }
  }
  return count;
}

export function ensureFontsRegistered(): void {
  if (registered) return;
  registered = true;
  // Register normal faces separately from italic so Skia never picks italic as the default upright font!
  registerPackageFonts('be-vietnam-pro', 'BeVietnamPro', ['400', '500', '600', '700', '800'], false);
  registerPackageFonts('noto-serif', 'NotoSerif', ['400', '600', '700', '800'], false);
  registerPackageFonts('jetbrains-mono', 'JetBrainsMono', ['400', '500', '700'], false);
  registerPackageFonts('space-grotesk', 'SpaceGrotesk', ['500', '600', '700'], false);
}

export const FONTS = {
  sans: '"BeVietnamPro", "Be Vietnam Pro", "DejaVu Sans", sans-serif',
  serif: '"NotoSerif", "Noto Serif", "DejaVu Serif", serif',
  display: '"SpaceGrotesk", "BeVietnamPro", sans-serif',
  mono: '"JetBrainsMono", "DejaVu Sans Mono", monospace',
};
