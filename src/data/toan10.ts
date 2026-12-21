/** Toán 10 - Kết nối tri thức với cuộc sống.
 * Ma trận đề kiểm tra cuối HKI 2026-2027: 12 câu TN 4 lựa chọn + 2 câu Đ-S (mỗi câu 4 ý) + 6 câu trả lời ngắn.
 * Nguồn tham khảo: vietjack.com, loigiaihay.com, ma trận trong MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx
 */
import type { Question } from '../types';

const P1 = 'PHẦN I - TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 câu, 0,25đ/câu)';
const P2 = 'PHẦN II - TRẮC NGHIỆM ĐÚNG/SAI (2 câu, mỗi câu 4 ý)';
const P3 = 'PHẦN III - TRẢ LỜI NGẮN (6 câu, 2,0 điểm tổng)';

export const TOAN10: Question[] = [
  {
    id: 'toan-mcq-1', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 1: Mệnh đề', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Viết lại mệnh đề "Mọi số thực cộng với số đối của nó đều bằng 0" bằng kí hiệu ∀ hoặc ∃.',
    ],
    choices: [
      '∀x ∈ ℝ, x + (−x) = 0',
      '∀x ∈ ℝ, x + x = 0',
      '∃x ∈ ℝ, x + x = 0',
      '∃x ∈ ℝ, x + (−x) = 0',
    ],
    answer: 0,
    solution: [
      '"Mọi số thực" → quantifier ∀, biến x ∈ ℝ.',
      '"Cộng với số đối của nó đều bằng 0" → x + (−x) = 0 với mọi x.',
      'Vậy mệnh đề viết lại là: ∀x ∈ ℝ, x + (−x) = 0.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-2', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 3: GTLG góc 0°–180°', level: 'Nhận biết', points: '0,25 điểm',
    prompt: ['Khẳng định nào sau đây ĐÚNG?'],
    choices: [
      'cos 60° = cos 120°',
      'tan 60° = tan 120°',
      'cot 60° = cot 120°',
      'sin 60° = sin 120°',
    ],
    answer: 3,
    solution: [
      'Hai góc bù nhau: sin(180° − α) = sin α; cos(180° − α) = −cos α.',
      'sin 120° = sin(180° − 60°) = sin 60° → ĐÚNG.',
      'cos 120° = −cos 60° (sai); tan 120° = −tan 60° (sai); cot 120° = −cot 60° (sai).',
      'Đáp án: D.',
    ],
  },
  {
    id: 'toan-mcq-3', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Vectơ - hai vectơ cùng hướng', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Cho vectơ a = (2; −4) và vectơ b = (−1; 2). Nhận xét về a và b.',
    ],
    choices: [
      'a cùng hướng với b',
      'a ngược hướng với b',
      'a và b không cùng phương',
      'a = b',
    ],
    answer: 1,
    solution: [
      'Hai vectơ cùng phương khi tồn tại λ ≠ 0: a = λb.',
      'Ta có (2; −4) = (−2)·(−1; 2) ⇒ λ = −2 < 0.',
      'λ âm ⇒ a và b ngược hướng với nhau.',
      'Đáp án: B.',
    ],
  },
  {
    id: 'toan-mcq-4', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Cộng và trừ vectơ', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Cho 4 điểm phân biệt A, B, C, D. Vectơ tổng AB⃗ + CD⃗ + BC⃗ + DA⃗ bằng bao nhiêu?',
    ],
    choices: ['BA⃗', 'BD⃗', 'vectơ 0', 'AC⃗'],
    answer: 2,
    solution: [
      'Đổi thứ tự cộng (điều giao): AB⃗ + BC⃗ + CD⃗ + DA⃗.',
      'AB⃗ + BC⃗ = AC⃗ (tính chất ba điểm); AC⃗ + CD⃗ = AD⃗.',
      'AD⃗ + DA⃗ = AD⃗ − AD⃗ = vectơ 0.',
      'Đáp án: C.',
    ],
  },
  {
    id: 'toan-mcq-5', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Tích của vectơ với một số', level: 'Thông hiểu', points: '0,25 điểm',
    prompt: [
      'Cho vectơ a = (3; −1). Tích 2a − 5b với b = (1; 1) bằng vectơ nào?',
    ],
    choices: ['(1; −7)', '(1; 3)', '(7; −7)', '(−1; −7)'],
    answer: 0,
    solution: [
      '2a = (6; −2); 5b = (5; 5).',
      '2a − 5b = (6 − 5; −2 − 5) = (1; −7).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-6', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Vectơ trong mặt phẳng tọa độ', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Cho A(1; 3), B(5; 7). Tọa độ vectơ AB⃗ là:',
    ],
    choices: ['(4; 4)', '(6; 10)', '(−4; −4)', '(5; 7)'],
    answer: 0,
    solution: [
      'AB⃗ = (x_B − x_A; y_B − y_A) = (5 − 1; 7 − 3) = (4; 4).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-7', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Tích vô hướng', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Cho a = (1; 2), b = (3; −1). Giá trị tích vô hướng a · b bằng:',
    ],
    choices: ['1', '5', '−1', '7'],
    answer: 0,
    solution: [
      'a · b = x_a·x_b + y_a·y_b = 1×3 + 2×(−1) = 3 − 2 = 1.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-8', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 4: Tích vô hướng', level: 'Thông hiểu', points: '0,25 điểm',
    prompt: [
      'Cho tam giác ABC với AB⃗ · AC⃗ = 6 và |AB⃗| = 4, |AC⃗| = 3. Cosin góc A bằng?',
    ],
    choices: ['1/2', '1/3', '2/3', '1/6'],
    answer: 0,
    solution: [
      'AB⃗ · AC⃗ = |AB⃗|·|AC⃗|·cos A.',
      '6 = 4×3×cos A ⇒ cos A = 6/12 = 1/2.',
      'Đáp án: A (A = 60°).',
    ],
  },
  {
    id: 'toan-mcq-9', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 5: Số gần đúng và sai số', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Số gần đúng của 12,4585 làm tròn đến hàng phần trăm đơn vị là:',
    ],
    choices: ['12,45', '12,46', '12,5', '12,459'],
    answer: 1,
    solution: [
      'Làm tròn đến hàng phần trăm (hàng thứ 2 sau dấu phẩy): xem số thứ 3.',
      'Số thứ 3 là 8 ≥ 5 nên làm tròn lên: 12,4585 ≈ 12,46.',
      'Đáp án: B.',
    ],
  },
  {
    id: 'toan-mcq-10', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 5: Số gần đúng và sai số', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Số a = 3,14 làm tròn đến 2 chữ số có nghĩa. Sai số tuyệt đối của a không lớn hơn:',
    ],
    choices: ['0,005', '0,05', '0,5', '0,01'],
    answer: 0,
    solution: [
      'Sai số tuyệt đối của số làm tròn tới hàng nhất định ≤ một nửa số quy tròn.',
      'a = 3,14 là số làm tròn tới hàng phần trăm → số quy tròn = 0,01.',
      'Nửa số quy tròn = 0,005 ⇒ |Δ| ≤ 0,005.',
      'Cận trên chặt nhất trong các phương án là 0,005.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-11', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 5: Số đặc trưng xu thế trung tâm', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Mẫu số liệu: 4; 6; 8; 10; 12. Số trung bình của mẫu số liệu trên bằng:',
    ],
    choices: ['8', '9', '7', '10'],
    answer: 0,
    solution: [
      'Số trung bình = (4 + 6 + 8 + 10 + 12) : 5 = 40 : 5 = 8.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'toan-mcq-12', subject: 'toan', kind: 'mcq', part: P1,
    topic: 'Chương 5: Số đặc trưng độ phân tán', level: 'Nhận biết', points: '0,25 điểm',
    prompt: [
      'Mẫu số liệu: 2; 4; 6; 8; 10 (trung bình = 6). Độ lệch chuẩn của mẫu bằng?',
      'Gợi ý: S² = (Σ(xᵢ − x̄)²)/n.',
    ],
    choices: ['√8 ≈ 2,83', '4', '√10 ≈ 3,16', '2'],
    answer: 0,
    solution: [
      'Các sai số: −4; −2; 0; 2; 4 → bình phương: 16; 4; 0; 4; 16 (tổng = 40).',
      'Phương sai S² = 40/5 = 8.',
      'Độ lệch chuẩn S = √8 ≈ 2,83.',
      'Đáp án: A.',
    ],
  },

  /* ---------- PHẦN II - ĐÚNG / SAI ---------- */
  {
    id: 'toan-tf-1', subject: 'toan', kind: 'tf', part: P2,
    topic: 'Chương 2: Hệ bất phương trình bậc nhất 2 ẩn', level: 'Vận dụng', points: '1,0 điểm (4 ý)',
    prompt: [
      'Câu 1. Bài toán thực tế: Một xưởng sản xuất 2 loại hàng A, B. Mỗi ngày dùng ≤ 60 m vải và ≤ 40 giờ máy.',
      'Mỗi sản phẩm A: 2 m vải, 1 giờ máy, lời 30 nghìn. Mỗi sản phẩm B: 1 m vải, 2 giờ máy, lời 40 nghìn.',
      'a) Hệ BPT mô tả bài toán là: 2x + y ≤ 60; x + 2y ≤ 40; x ≥ 0; y ≥ 0.',
      'b) Điểm (10; 20) là nghiệm của hệ BPT trên.',
      'c) Miền nghiệm trên mặt phẳng tọa độ là hình tứ giác.',
      'd) Lợi nhuận lớn nhất đạt được là 3200/3 ≈ 1066,7 nghìn đồng.',
    ],
    answer: 'a) Đúng; b) Sai; c) Đúng; d) Đúng',
    solution: [
      'a) ĐÚNG: mỗi sản phẩm A cần 2m vải + 1h máy, B cần 1m vải + 2h máy,',
      '   nên 2x + y ≤ 60 (vải), x + 2y ≤ 40 (giờ máy), x, y ≥ 0.',
      'b) SAI: thay (10; 20): 2·10 + 20 = 40 ≤ 60 ✓ nhưng 10 + 2·20 = 50 > 40 ✗.',
      '   Vậy (10; 20) KHÔNG phải nghiệm của hệ.',
      'c) ĐÚNG: miền nghiệm là tứ giác đỉnh O(0;0), P(30;0), Q(80/3; 20/3), R(0;20).',
      '   (Q là giao tuyến 2x+y=60 và x+2y=40 → x = 80/3, y = 20/3.)',
      'd) ĐÚNG: F = 30x + 40y kiểm tra tại 4 đỉnh:',
      '   F(O)=0; F(P)=900; F(Q)=30·(80/3)+40·(20/3)=3200/3≈1066,7; F(R)=800.',
      '   GTLN = 3200/3 ≈ 1066,7 (nghìn) tại Q(80/3; 20/3) → ý d ĐÚNG.',
    ],
  },
  {
    id: 'toan-tf-2', subject: 'toan', kind: 'tf', part: P2,
    topic: 'Chương 4: Vectơ và tọa độ', level: 'Thông hiểu', points: '1,0 điểm (4 ý)',
    prompt: [
      'Câu 2. Cho A(1; 2), B(5; 6), C(2; 5).',
      'a) Tọa độ vectơ AB⃗ là (4; 4).',
      'b) |AB⃗| = 4√2.',
      'c) Vectơ AC⃗ · AB⃗ = 20.',
      'd) Góc BAC là góc vuông.',
    ],
    answer: 'a) Đúng; b) Đúng; c) Sai; d) Sai',
    solution: [
      'a) AB⃗ = (5−1; 6−2) = (4; 4) → ĐÚNG.',
      'b) |AB⃗| = √(16+16) = √32 = 4√2 → ĐÚNG.',
      'c) AC⃗ = (2−1; 5−2) = (1; 3); AC⃗·AB⃗ = 1·4 + 3·4 = 16 ≠ 20 → SAI.',
      'd) AC⃗·AB⃗ = 16 ≠ 0 nên góc BAC ≠ 90° → SAI.',
      'Đáp án: ĐÚNG – ĐÚNG – SAI – SAI.',
    ],
  },
  {
    id: 'toan-tf-3', subject: 'toan', kind: 'tf', part: P2,
    topic: 'Chương 4: Tọa độ & tích vô hướng', level: 'Vận dụng', points: '1,0 điểm (4 ý)',
    prompt: [
      'Câu 3. Cho tam giác ABC với A(0; 0), B(6; 0), C(3; 5).',
      'a) Tọa độ trung điểm đoạn BC là (4,5; 2,5).',
      'b) Tọa độ trọng tâm G là (3; 5/3).',
      'c) AB⃗ · AC⃗ = 9.',
      'd) |BC| = √34.',
    ],
    answer: 'a) Đúng; b) Đúng; c) Sai; d) Đúng',
    solution: [
      'a) M là trung điểm BC: ((6+3)/2; (0+5)/2) = (4,5; 2,5) → ĐÚNG.',
      'b) G = ((0+6+3)/3; (0+0+5)/3) = (3; 5/3) → ĐÚNG.',
      'c) AB⃗ = (6; 0), AC⃗ = (3; 5) → tích = 18 + 0 = 18 ≠ 9 → SAI.',
      'd) BC⃗ = (−3; 5) → |BC| = √(9+25) = √34 → ĐÚNG.',
      'Đáp án: ĐÚNG – ĐÚNG – SAI – ĐÚNG.',
    ],
  },
  {
    id: 'toan-tf-4', subject: 'toan', kind: 'tf', part: P2,
    topic: 'Chương 5: Thống kê', level: 'Thông hiểu', points: '1,0 điểm (4 ý)',
    prompt: [
      'Câu 4. Mẫu số liệu: 5; 7; 7; 8; 10; 12; 14 (n = 7).',
      'a) Số trung bình của mẫu là 9.',
      'b) Trung vị của mẫu là 8.',
      'c) Khoảng tứ phân vị Q3 − Q1 = 5.',
      'd) Mẫu có giá trị ngoại lệ.',
    ],
    answer: 'a) Đúng; b) Sai; c) Đúng; d) Sai',
    solution: [
      'a) Tổng = 5+7+7+8+10+12+14 = 63; x̄ = 63/7 = 9 → ĐÚNG.',
      'b) Sắp xếp: 5, 7, 7, 8, 10, 12, 14. n = 7 lẻ → Me = phần tử thứ 4 = 8.',
      '   Đề ra "trung vị là 7" → SAI (đúng phải là 8).',
      'c) Q1 = trung vị nhóm dưới (5, 7, 7) = 7; Q3 = trung vị nhóm trên (10, 12, 14) = 12.',
      '   Q3 − Q1 = 12 − 7 = 5 → ĐÚNG.',
      'd) IQR = 5; ranh giới ngoại lệ: [7 − 7,5; 12 + 7,5] = [−0,5; 19,5].',
      '   Cả 7 số đều nằm trong khoảng → KHÔNG có ngoại lệ → "Mẫu có ngoại lệ" là SAI.',
      'Đáp án: ĐÚNG – SAI – ĐÚNG – SAI.',
    ],
  },

  /* ---------- PHẦN III - TRẢ LỜI NGẮN ---------- */
  {
    id: 'toan-short-1', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 1: Phép toán trên tập hợp (đếm bằng biểu đồ Ven)', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Lớp 10A có 30 học sinh: 18 em học Toán, 15 em học Vật lí, 6 em học cả hai môn.',
      'Hỏi có bao nhiêu em không học môn nào trong hai môn trên?',
    ],
    answer: '3 em',
    solution: [
      'Gọi A = {học Toán}, B = {học Vật lí}.',
      'n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 18 + 15 − 6 = 27.',
      'Số em không học môn nào = 30 − 27 = 3 (em).',
      'Đáp số: 3 em.',
    ],
  },
  {
    id: 'toan-short-2', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 2: Tìm GTLN F = ax + by trên miền đa giác', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Tìm GTLN của F = 3x + 2y trên miền nghiệm hệ:',
      'x + y ≤ 4; x ≥ 0; y ≥ 0.',
    ],
    answer: 'GTLN = 12 tại (4; 0)',
    solution: [
      'Miền nghiệm là tam giác đỉnh O(0;0), A(4;0), B(0;4).',
      'F(O) = 0; F(A) = 3·4 + 0 = 12; F(B) = 0 + 2·4 = 8.',
      'So sánh: GTLN = 12 tại điểm A(4; 0).',
      'Đáp số: 12.',
    ],
  },
  {
    id: 'toan-short-3', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 3: Giải tam giác - bài toán đo đạc', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Đo khoảng cách hai điểm A, B bị ngăn bởi vật cản. Chọn điểm C sao cho:',
      'AC = 120 m, BC = 150 m, góc ACB = 60°. Tính AB.',
    ],
    answer: 'AB = 30√21 ≈ 137,5 m',
    solution: [
      'Áp dụng định lí côsin: AB² = AC² + BC² − 2·AC·BC·cos C.',
      'AB² = 120² + 150² − 2·120·150·cos 60°.',
      'AB² = 14400 + 22500 − 36000·½ = 36900 − 18000 = 18900.',
      'AB = √18900 = √(900 × 21) = 30√21 ≈ 137,5 m.',
      'Đáp số: AB = 30√21 ≈ 137,5 m.',
    ],
  },
  {
    id: 'toan-short-4', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 4: Vectơ - tổng hợp lực', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Hai lực cùng phương ngược chiều: F₁ = 6 N (hướng đông), F₂ = 4 N (hướng tây).',
      'Cùng thêm lực F₃ = 3 N hướng bắc. Tính độ lớn hợp lực R.',
    ],
    answer: 'R = √13 ≈ 3,6 N',
    solution: [
      'Hợp lực phương đông – tây: R₁ = 6 − 4 = 2 N (hướng đông).',
      'R₁ vuông góc với F₃ = 3 N (hướng bắc).',
      'R = √(R₁² + F₃²) = √(2² + 3²) = √13 ≈ 3,6 N.',
      'Đáp số: R = √13 N ≈ 3,6 N.',
    ],
  },
  {
    id: 'toan-short-5', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 4: Tìm GTNN của biểu thức chứa bình phương độ dài', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Cho A(0; 0), B(6; 0). Tìm điểm M thuộc đường thẳng y = 4 sao cho',
      'MA² + MB² đạt GTNN.',
    ],
    answer: 'M(3; 4), GTNN = 50',
    solution: [
      'Gọi M(x; 4) với x ∈ ℝ. Ta có:',
      'MA² = x² + 4² = x² + 16; MB² = (x − 6)² + 16.',
      'S(x) = x² + 16 + (x − 6)² + 16 = 2x² − 12x + 68.',
      'S(x) = 2(x − 3)² + 50 ≥ 50 (vì 2(x−3)² ≥ 0).',
      'GTNN = 50 đạt tại x = 3, tức M(3; 4).',
      'Đáp số: M(3; 4) với GTNN = 50.',
    ],
  },
  {
    id: 'toan-short-6', subject: 'toan', kind: 'short', part: P3,
    topic: 'Chương 5: Tứ phân vị & giá trị ngoại lệ', level: 'Vận dụng', points: '0,5 điểm',
    prompt: [
      'Số liệu thời gian học (phút/ngày): 30; 45; 50; 60; 75; 90; 120.',
      'Tính Q1, Q3 và nhận xét có giá trị bất thường không.',
    ],
    answer: 'Q1 = 45; Q3 = 90; không có ngoại lệ',
    solution: [
      'n = 7; trung vị (Q2) = phần tử thứ 4 = 60.',
      'Nhóm dưới: 30, 45, 50 → Q1 = 45. Nhóm trên: 75, 90, 120 → Q3 = 90.',
      'IQR = Q3 − Q1 = 45; Ranh giới: [45 − 67,5; 90 + 67,5] = [−22,5; 157,5].',
      'Cả 7 số đều nằm trong khoảng → không có giá trị ngoại lệ.',
      'Đáp số: Q1 = 45, Q3 = 90, không có ngoại lệ.',
    ],
  },
];
