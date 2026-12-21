// Đăng ký phông chữ: Be Vietnam Pro (tiếng Việt, từ npm @expo-google-fonts)
// + DejaVu Sans làm fallback cho ký hiệu toán/tổng quát.
import { GlobalFonts } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BVP = (w: string) =>
  path.join(ROOT, 'node_modules/@expo-google-fonts/be-vietnam-pro', w);

const registered = new Set(GlobalFonts.families.map((f) => f.family));

function reg(file: string, family: string) {
  if (registered.has(family)) return;
  GlobalFonts.registerFromPath(file, family);
  registered.add(family);
}

reg(BVP('400Regular/BeVietnamPro_400Regular.ttf'), 'BVP400');
reg(BVP('500Medium/BeVietnamPro_500Medium.ttf'), 'BVP500');
reg(BVP('600SemiBold/BeVietnamPro_600SemiBold.ttf'), 'BVP600');
reg(BVP('700Bold/BeVietnamPro_700Bold.ttf'), 'BVP700');
reg(BVP('800ExtraBold/BeVietnamPro_800ExtraBold.ttf'), 'BVP800');
reg('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'DJV');
reg('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 'DJVB');

export type Weight = 400 | 500 | 600 | 700 | 800;

export function font(weight: Weight, size: number): string {
  return `${size}px BVP${weight}`;
}
export function fontDJV(bold: boolean, size: number): string {
  return `${size}px ${bold ? 'DJVB' : 'DJV'}`;
}

// Ký hiệu hay gặp không có trong Be Vietnam Pro → chuyển sang DejaVu
const SYM_RE =
  /[∀∃∈∉⊂⊃∪∩∫∑∏∞√±×÷≤≥≠≈≡→⇒⇔←↔°′″⟨⟩ℂℚℕℤℝ∅∧∨¬⊢⋅∝∘]/;

type Run = { text: string; sym: boolean };

/** Chuẩn hoá ký hiệu toán dạng LaTeX phổ biến về dạng hiển thị thuần văn bản. */
export function prettify(s: string): string {
  return s
    .replace(/\$([^$]*)\$/g, '$1') // $...$ → bên trong
    .replace(/\\+vec\s*\{([^}]*)\}/g, '$1') // \vec{AB} → AB
    .replace(/\\+frac\s*\{([^}]*)\}\s*\{([^}]*)\}/g, '$1/$2')
    .replace(/\\+sqrt\s*\{([^}]*)\}/g, '√$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '');
}

export function splitRuns(text: string): Run[] {
  const runs: Run[] = [];
  let cur = '';
  let curSym = false;
  for (const ch of text) {
    const s = SYM_RE.test(ch);
    if (cur && s !== curSym) {
      runs.push({ text: cur, sym: curSym });
      cur = '';
    }
    curSym = s;
    cur += ch;
  }
  if (cur) runs.push({ text: cur, sym: curSym });
  return runs;
}

type Ctx = {
  font: string;
  measureText(t: string): { width: number };
  fillText(t: string, x: number, y: number): void;
};

export function setRunFont(ctx: Ctx, weight: Weight, size: number, sym: boolean, bold = false) {
  ctx.font = sym ? fontDJV(bold || weight >= 700, size) : font(weight, size);
}

export function measureRuns(ctx: Ctx, text: string, weight: Weight, size: number): number {
  let w = 0;
  for (const r of splitRuns(prettify(text))) {
    setRunFont(ctx, weight, size, r.sym);
    w += ctx.measureText(r.text).width;
  }
  return w;
}

export function fillRuns(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  weight: Weight,
  size: number,
): number {
  let cx = x;
  for (const r of splitRuns(prettify(text))) {
    setRunFont(ctx, weight, size, r.sym);
    ctx.fillText(r.text, cx, y);
    cx += ctx.measureText(r.text).width;
  }
  return cx - x;
}

/** Bọc text theo bề rộng – hỗ trợ \n, ưu tiên ngắt theo khoảng trắng. */
export function wrapLines(
  ctx: Ctx,
  text: string,
  maxWidth: number,
  weight: Weight,
  size: number,
): string[] {
  const out: string[] = [];
  for (const para of prettify(text).split('\n')) {
    if (!para.trim()) {
      out.push('');
      continue;
    }
    const words = para.split(/(\s+)/);
    let line = '';
    for (const w of words) {
      const test = line + w;
      if (measureRuns(ctx, test.trimEnd(), weight, size) > maxWidth && line.trim()) {
        out.push(line.trimEnd());
        line = w.trimStart();
        // từ quá dài → cắt theo ký tự
        while (measureRuns(ctx, line, weight, size) > maxWidth && line.length > 1) {
          let cut = line.length - 1;
          while (cut > 1 && measureRuns(ctx, line.slice(0, cut) + '…', weight, size) > maxWidth)
            cut--;
          out.push(line.slice(0, cut));
          line = '…' + line.slice(cut);
        }
      } else {
        line = test;
      }
    }
    if (line.trim()) out.push(line.trimEnd());
  }
  return out;
}
