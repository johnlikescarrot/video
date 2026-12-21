/** Vật lí 10 - Ma trận đề kiểm tra cuối HKI 2026-2027 (Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf)
 * Hình thức: 70% trắc nghiệm (18 câu) + 30% tự luận (2 câu × 4 ý + 2 câu).
 * Chương trình: Động học (1.1–1.9) và Động lực học (2.1–2.8).
 * Nguồn tham khảo: vietjack.com, loigiaihay.com.
 */
import type { Question } from '../types';

const P1 = 'PHẦN I - TRẮC NGHIỆM (18 câu)';
const P2 = 'PHẦN II - TỰ LUẬN MỖI CÂU 4 Ý (2 câu)';
const P3 = 'PHẦN III - TỰ LUẬN VẬN DỤNG (2 câu)';

export const VLY10: Question[] = [
  /* ---- ĐỘNG HỌC ---- */
  {
    id: 'vly-mcq-1', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.1 Độ dịch chuyển và quãng đường', level: 'Nhận biết', points: 'Câu 1',
    prompt: ['Vật đi từ A đến B rồi quay lại A. Nhận xét nào ĐÚNG?'],
    choices: [
      'Độ dịch chuyển bằng 0, quãng đường ≠ 0',
      'Độ dịch chuyển ≠ 0, quãng đường = 0',
      'Cả hai đều bằng 0',
      'Cả hai đều khác 0 và bằng nhau',
    ],
    answer: 0,
    solution: [
      'Đ độ dịch chuyển là vectơ nối điểm đầu đến điểm cuối: điểm cuối = điểm đầu → độ dịch chuyển = 0.',
      'Quãng đường là tổng chiều dài đường đi đã qua: AB + BA = 2·|AB| ≠ 0.',
      'Vậy: độ dịch chuyển = 0, quãng đường ≠ 0. Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-2', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.2 Tốc độ và vận tốc', level: 'Nhận biết', points: 'Câu 2',
    prompt: [
      'Xe chạy 120 km trong 2 giờ. Tốc độ trung bình của xe bằng:',
    ],
    choices: ['60 km/h', '240 km/h', '24 km/h', '60 m/s'],
    answer: 0,
    solution: [
      'v = s/t = 120 km / 2 h = 60 km/h.',
      'Lưu ý: 60 km/h = 60/3,6 ≈ 16,7 m/s (không phải 60 m/s).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-3', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.2 Tốc độ và vận tốc', level: 'Thông hiểu', points: 'Câu 3',
    prompt: [
      'Vật chuyển động tròn đều bán kính 2 m, chu kỳ 4 s (π ≈ 3,14).',
      'Độ lớn vận tốc của vật bằng:',
    ],
    choices: ['3,14 m/s', '1,57 m/s', '6,28 m/s', '8 m/s'],
    answer: 0,
    solution: [
      'V = 2πR/T = 2 × 3,14 × 2 / 4 = 12,56/4 = 3,14 m/s.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-4', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.4 Đồ thị độ dịch chuyển – thời gian', level: 'Thông hiểu', points: 'Câu 4',
    prompt: [
      'Đồ thị (s; t) của vật là đường thẳng thẳng đứng (song song trục s).',
      'Vật đang chuyển động như thế nào?',
    ],
    choices: [
      'Đứng yên tại một vị trí',
      'Chuyển động đều',
      'Chuyển động nhanh dần',
      'Chuyển động ngược chiều trục s',
    ],
    answer: 0,
    solution: [
      'Đường thẳng đứng: s không đổi theo t → vị trí của vật không thay đổi.',
      'Vật đứng yên (v = 0).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-5', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.5 Chuyển động biến đổi - gia tốc', level: 'Nhận biết', points: 'Câu 5',
    prompt: ['Vật có vận tốc tăng từ 4 m/s lên 16 m/s trong 3 s. Gia tốc trung bình bằng:'],
    choices: ['4 m/s²', '12 m/s²', '20 m/s²', '0,75 m/s²'],
    answer: 0,
    solution: [
      'a = (v − v₀)/t = (16 − 4)/3 = 12/3 = 4 m/s².',
      'a > 0 cùng chiều v₀ → vật nhanh dần.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-6', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.5 Chuyển động biến đổi - gia tốc', level: 'Thông hiểu', points: 'Câu 6',
    prompt: [
      'Vật chuyển động thẳng biến đổi: v₀ = 20 m/s, a = −2 m/s².',
      'Nhận xét nào ĐÚNG?',
    ],
    choices: [
      'Vật chậm dần đều, sau 10 s vật dừng',
      'Vật nhanh dần đều',
      'Vật đứng yên ngay lập tức',
      'Vật chuyển động ngược chiều với a',
    ],
    answer: 0,
    solution: [
      'a và v₀ ngược chiều (a âm, v₀ dương) → vật chậm dần đều.',
      'Thời gian dừng: t = (0 − v₀)/a = (0 − 20)/(−2) = 10 s.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-7', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.6 Chuyển động thẳng biến đổi đều', level: 'Nhận biết', points: 'Câu 7',
    prompt: ['Công thức nào viết ĐÚNG cho chuyển động thẳng biến đổi đều?'],
    choices: [
      'v = v₀ + at; s = v₀t + at²/2',
      'v = v₀ + as',
      's = v₀t − at²',
      'v² = v₀² + 2as với a âm luôn',
    ],
    answer: 0,
    solution: [
      'Hai công thức cơ bản: v = v₀ + at và s = v₀t + at²/2 (hoặc v² = v₀² + 2as).',
      'Đáp án: A. Lưu ý v² = v₀² + 2as đúng với mọi a (không chỉ a âm).',
    ],
  },
  {
    id: 'vly-mcq-8', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.6 Chuyển động thẳng biến đổi đều', level: 'Thông hiểu', points: 'Câu 8',
    prompt: [
      'Xe ô tô từ v₀ = 36 km/h chuyển thành chuyển động đều tăng dần với a = 2 m/s².',
      'Sau 5 s vận tốc của xe bằng bao nhiêu? (36 km/h = 10 m/s)',
    ],
    choices: ['20 m/s', '10 m/s', '46 m/s', '25 m/s'],
    answer: 0,
    solution: [
      'v = v₀ + at = 10 + 2×5 = 20 m/s.',
      'Đáp án: A (tương đương 72 km/h).',
    ],
  },
  {
    id: 'vly-mcq-9', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.7 Sự rơi tự do', level: 'Nhận biết', points: 'Câu 9',
    prompt: [
      'Vật rơi tự do từ yên (g = 10 m/s²). Vận tốc sau 3 s bằng:',
    ],
    choices: ['30 m/s', '10 m/s', '45 m/s', '3 m/s'],
    answer: 0,
    solution: [
      'Rơi tự do: v = gt = 10 × 3 = 30 m/s.',
      'Quãng đường h = gt²/2 = 10×9/2 = 45 m (không phải đáp án câu này).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-10', subject: 'vly', kind: 'mcq', part: P1,
    topic: '1.9 Chuyển động ném', level: 'Thông hiểu', points: 'Câu 10',
    prompt: [
      'Vật ném ngang với v₀ = 8 m/s từ độ cao 20 m (g = 10 m/s²).',
      'Thời gian vật rơi xuống đất bằng:',
    ],
    choices: ['2 s', '1,6 s', '2,5 s', '4 s'],
    answer: 0,
    solution: [
      'Phân tích: chuyển động theo phương thẳng đứng là rơi tự do từ yên.',
      'h = gt²/2 → 20 = 10·t²/2 → t² = 4 → t = 2 s.',
      'Vận tốc ngang không ảnh hưởng thời gian rơi.',
      'Đáp án: A.',
    ],
  },

  /* ---- ĐỘNG LỰC HỌC ---- */
  {
    id: 'vly-mcq-11', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.1 Tổng hợp lực - quy tắc hình bình hành', level: 'Nhận biết', points: 'Câu 11',
    prompt: ['Pháp hình bình hành lực dùng để làm gì?'],
    choices: [
      'Tìm một lực thay thế có cùng tác dụng với hệ lực',
      'Tính công của lực',
      'Đo trọng lượng vật',
      'Tìm quán tính của vật',
    ],
    answer: 0,
    solution: [
      'Quy tắc hình bình hành: hai lực F₁, F₂ thay thế được bằng hợp lực R (đỉnh hình bình hành).',
      'R có cùng tác dụng với hệ F₁, F₂ lên vật.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-12', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.2 Định luật I Newton', level: 'Nhận biết', points: 'Câu 12',
    prompt: ['Hiện tượng nào minh họa định luật I Newton (quán tính)?'],
    choices: [
      'Hành khách ngã về phía trước khi xe ô tô phanh đột ngột',
      'Quả táo rơi từ cây xuống',
      'Đèn pha xe máy sáng khi xe tắt máy',
      'Vật nặng kéo đứt sợi dây',
    ],
    answer: 0,
    solution: [
      'Định luật I: vật giữ nguyên trạng thái chuyển động nếu tổng lực = 0.',
      'Khi xe phanh, thân người giữ vận tốc cũ (quán tính) nên ngã về phía trước.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-13', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.3 Định luật II Newton', level: 'Thông hiểu', points: 'Câu 13',
    prompt: [
      'Lực F = 6 N tác dụng lên vật có khối lượng 3 kg. Gia tốc của vật bằng:',
    ],
    choices: ['2 m/s²', '18 m/s²', '9 m/s²', '0,5 m/s²'],
    answer: 0,
    solution: [
      'Định luật II: F = ma ⇒ a = F/m = 6/3 = 2 m/s².',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-14', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.4 Định luật III Newton', level: 'Nhận biết', points: 'Câu 14',
    prompt: ['Về cặp lực – phản lực, nhận xét nào ĐÚNG?'],
    choices: [
      'Cùng lớn, cùng phương, ngược chiều, cùng tác dụng lên 2 vật khác nhau',
      'Cùng lớn, cùng chiều, tác dụng lên cùng một vật',
      'Lực lớn hơn phản lực',
      'Chỉ xuất hiện khi vật đứng yên',
    ],
    answer: 0,
    solution: [
      'Định luật III: lực F₁₂ (của vật 1 lên vật 2) và phản lực F₂₁ (của vật 2 lên vật 1)',
      'bằng nhau về độ lớn, cùng phương, ngược chiều nhau.',
      'Mỗi lực tác dụng lên một vật khác nhau nên không triệt tiêu nhau.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-15', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.5 Trọng lực và lực căng', level: 'Thông hiểu', points: 'Câu 15',
    prompt: [
      'Vật có khối lượng 5 kg ở nơi có g = 9,8 m/s². Trọng lượng của vật bằng:',
    ],
    choices: ['49 N', '5 N', '49 kg', '0,5 N'],
    answer: 0,
    solution: [
      'G = mg = 5 × 9,8 = 49 N.',
      'Trọng lượng có đơn vị N (không phải kg).',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-16', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.6 Lực ma sát', level: 'Thông hiểu', points: 'Câu 16',
    prompt: [
      'Hộp nặng 20 N nằm trên mặt phẳng ngang, hệ số ma sát trượt μ = 0,3.',
      'Độ lớn lực ma sát trượt lớn nhất có thể bằng bao nhiêu?',
    ],
    choices: ['6 N', '20 N', '0,3 N', '60 N'],
    answer: 0,
    solution: [
      'N = G = 20 N (mặt phẳng ngang).',
      'f = μN = 0,3 × 20 = 6 N.',
      'Đáp án: A. (Lực ma sát trượt có độ lớn cố định 6 N; lực ma sát nghỉ ≤ 6 N.)',
    ],
  },
  {
    id: 'vly-mcq-17', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.7 Lực cản và lực nâng', level: 'Nhận biết', points: 'Câu 17',
    prompt: ['Về lực đẩy Acsimet, nhận xét nào ĐÚNG?'],
    choices: [
      'Hướng từ dưới lên, do chênh lệch áp suất chất lưu tác dụng lên vật',
      'Hướng từ trên xuống, do trọng lượng chất lưu',
      'Chỉ xuất hiện trong chất lỏng tĩnh',
      'Luôn bằng trọng lượng của vật',
    ],
    answer: 0,
    solution: [
      'Lực đẩy Acsimet: do áp suất lớn hơn ở tầng dưới của vật → hợp lực hướng lên.',
      'F_A = ρ·g·V (khối lượng chất lưu bị đẩy đi) — chất lưu động hay tĩnh đều có.',
      'Đáp án: A.',
    ],
  },
  {
    id: 'vly-mcq-18', subject: 'vly', kind: 'mcq', part: P1,
    topic: '2.8 Bài toán động lực học', level: 'Thông hiểu', points: 'Câu 18',
    prompt: [
      'Vật 4 kg nằm trên mặt phẳng ngang, kéo bởi lực F = 20 N, μ = 0,2 (g = 10).',
      'Gia tốc của vật bằng:',
    ],
    choices: ['3 m/s²', '5 m/s²', '2 m/s²', '1 m/s²'],
    answer: 0,
    solution: [
      'N = mg = 40 N; f = μN = 0,2 × 40 = 8 N.',
      'ma = F − f = 20 − 8 = 12 N ⇒ a = 12/4 = 3 m/s².',
      'Đáp án: A.',
    ],
  },

  /* ---- PHẦN II - TỰ LUẬN 4 Ý ---- */
  {
    id: 'vly-tf-1', subject: 'vly', kind: 'tf', part: P2,
    topic: 'Động học: nhận định về chuyển động', level: 'Thông hiểu', points: '4 ý',
    prompt: [
      'Câu 1. Cho nhận định về chuyển động của một vật:',
      'a) Độ dịch chuyển có thể bằng không trong khi quãng đường khác không.',
      'b) Đồ thị (s; t) là đường thẳng đi xuống thì vật chuyển động ngược chiều trục thời gian.',
      'c) Vật rơi tự do có gia tốc không đổi, chiều thẳng đứng xuống dưới.',
      'd) Trong chuyển động ném xiên, chuyển động theo phương ngang là chuyển động thẳng biến đổi đều giảm dần.',
    ],
    answer: 'a) Đúng; b) Đúng; c) Đúng; d) Sai',
    solution: [
      'a) ĐÚNG: vật đi vòng về điểm đầu (ví dụ MCQ 1) → độ dịch chuyển = 0, quãng đường > 0.',
      'b) ĐÚNG: s giảm khi t tăng → vật đi ngược chiều trục t (vận tốc âm).',
      'c) ĐÚNG: rơi tự do: a = g = const, hướng thẳng đứng xuống dưới.',
      'd) SAI: phương ngang của chuyển động ném là chuyển động THƯỜNG (vₓ = const, aₓ = 0);',
      '   chỉ phương thẳng đứng là chuyển động biến đổi đều (aᵧ = g).',
      'Đáp án: ĐÚNG – ĐÚNG – ĐÚNG – SAI.',
    ],
  },
  {
    id: 'vly-tf-2', subject: 'vly', kind: 'tf', part: P2,
    topic: 'Động lực học: nhận định về lực', level: 'Thông hiểu', points: '4 ý',
    prompt: [
      'Câu 2. Cho nhận định về lực:',
      'a) Lực không cần thiết để duy trì chuyển động của vật (định luật I).',
      'b) Khi khối lượng tăng 2 lần với lực không đổi thì gia tăng gấp đôi.',
      'c) Lực ma sát trượt phụ thuộc hệ số ma sát và áp suất của vật lên bề mặt.',
      'd) Trọng lượng của vật lớn hơn ở nơi có g lớn hơn nếu khối lượng không đổi.',
    ],
    answer: 'a) Đúng; b) Sai; c) Đúng; d) Đúng',
    solution: [
      'a) ĐÚNG: vật chuyển động thẳng đều không cần lực (tổng lực = 0) — phát biểu định luật I.',
      'b) SAI: a = F/m — m gấp đôi thì a GIẢM CẮN ĐỘI (không tăng).',
      'c) ĐÚNG: f = μN; N = áp suất phản lực lên bề mặt (trên mặt phẳng ngang N = G).',
      'd) ĐÚNG: G = mg — g lớn hơn thì G lớn hơn (ví dụ g ở đỉnh Everest nhỏ hơn ở đồng bằng).',
      'Đáp án: ĐÚNG – SAI – ĐÚNG – ĐÚNG.',
    ],
  },

  /* ---- PHẦN III - TỰ LUẬN VẬN DỤNG ---- */
  {
    id: 'vly-essay-1', subject: 'vly', kind: 'essay', part: P3,
    topic: 'Động học: chuyển động thẳng biến đổi đều', level: 'Vận dụng', points: '1,5 điểm',
    prompt: [
      'Câu III.1. Ô tô từ yên chuyển động thẳng biến đổi đều trên quãng đường 200 m',
      'trong 20 s. Tính: (a) gia tốc a; (b) vận tốc cuối cùng v; (c) quãng đường đi được trong 10 s đầu.',
    ],
    answer: '(a) 1 m/s²; (b) 20 m/s; (c) 50 m',
    solution: [
      'a) Từ yên: s = at²/2 ⇒ 200 = a·400/2 = 200a ⇒ a = 1 m/s².',
      'b) v = at = 1 × 20 = 20 m/s.',
      'c) s₁₀ = a·10²/2 = 1·100/2 = 50 m.',
      'Kiểm tra: nửa đầu thời gian đi được 1/4 quãng đường (50 m = 200/4) ✓ (đặc điểm CTCTDBD từ yên).',
      'Đáp số: a = 1 m/s²; v = 20 m/s; s₁₀ = 50 m.',
    ],
  },
  {
    id: 'vly-essay-2', subject: 'vly', kind: 'essay', part: P3,
    topic: 'Động lực học: vật trên mặt phẳng nghiêng', level: 'Vận dụng', points: '1,5 điểm',
    prompt: [
      'Câu III.2. Hộp có khối lượng 2 kg trượt xuống mặt phẳng nghiêng 30° với hệ số',
      'ma sát μ = 0,2 (g = 10 m/s², sin30° = 0,5, cos30° ≈ 0,87).',
      'Tính gia tốc a của hộp.',
    ],
    answer: 'a = 5 − 0,2·10·0,87 ≈ 3,26 m/s²',
    solution: [
      'Hệ tọa độ: trục x song song mặt phẳng đi xuống, trục y vuông góc mặt phẳng.',
      'Trọng lượng: Gₓ = mg·sin30° = 2·10·0,5 = 10 N (kéo xuống dốc).',
      '   Gᵧ = mg·cos30° = 2·10·0,87 = 17,4 N.',
      'Phản lực: N = Gᵧ = 17,4 N; ma sát: f = μN = 0,2·17,4 = 3,48 N (ngược chiều chuyển động).',
      'Định luật II theo trục x: ma = Gₓ − f ⇒ 2a = 10 − 3,48 = 6,52.',
      'a = 6,52/2 = 3,26 m/s² (hướng xuống dốc).',
      'Đáp số: a ≈ 3,26 m/s².',
    ],
  },
];
