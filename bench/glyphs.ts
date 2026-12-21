import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'fs';
const canvas = createCanvas(1240, 560);
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#fff'; ctx.fillRect(0,0,1240,560);
ctx.fillStyle = '#000';
const rows = [
  'Stars/checks: ★ ★★★★★ ✔ ✓ ✗ ✕ ▸ • ◆ ● ▲',
  'Emoji1: 💡 ⭐ 🎯 👍 🎓 🎬 📐 ⚛ 📖 🇬🇧',
  'Math: ∠ ₁ ₂ ₃ₙ ² ³ ½ √ ∞ ∀ ∃ ∈ ℤ ℝ ≈ ≠ ± ≤ ≥ → ⇒',
  'Music/misc: ♪ ♫ ☀ ✿ ❀ ✨ ⚡ 🕐 ← ↑ ↓ ↔ ★☆',
  'More: ⏱ ⏳ ❓ ❗ ✔ ➜ ➜ ✓ ✔ ✅ ❌ ⭐️ 📌 📝 🏆 🥇',
];
let y = 60;
for (const r of rows) { ctx.font = '40px "DejaVu Sans"'; ctx.fillText(r, 24, y); y += 100; }
writeFileSync('/tmp/glyphs.png', canvas.toBuffer('image/png'));
console.log('ok');
