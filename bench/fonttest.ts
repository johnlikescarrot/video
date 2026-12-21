import { createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'fs';
const canvas = createCanvas(1200, 700);
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#fff'; ctx.fillRect(0,0,1200,700);
ctx.fillStyle = '#000';
const samples = [
  'Tiếng Việt có dấu: ẫ ỡ ự ế ộ Đ ư ơ ă â ê ô',
  'Chữ hoa: ƯỚC MƠ THÀNH CÔNG — ĐỀ THI CUỐI KỲ I',
  'Toán: ∀x∈ℝ, ∃y∈ℤ, x²+2x+1≥0, √25=5, sin30°=½',
  'Vectơ: AB⃗ + CD⃗ = 0⃗ ; a⃗ · b⃗ = |a||b|cos(AB̂C)',
  'Sub/sup: x₁² + x₂² ≤ Sₙ = n(n+1)/2 → ∞ ≈ ≠ ±',
  'Vật lý: v = v₀ + at; F = ma; A(4;1) B(−2;5)',
];
let y = 70;
for (const s of samples) {
  ctx.font = '36px "DejaVu Sans"';
  ctx.fillText(s, 30, y);
  const w = ctx.measureText(s).width;
  ctx.font = '18px monospace';
  ctx.fillStyle = '#888';
  ctx.fillText(`w=${Math.round(w)}`, 30, y + 26);
  ctx.fillStyle = '#000';
  y += 100;
}
writeFileSync('/tmp/fonttest.png', canvas.toBuffer('image/png'));
console.log('ok');
