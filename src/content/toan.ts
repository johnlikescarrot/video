/**
 * TOÁN 10 – KNTT – CUỐI HKI 2026–2027
 * Bám ma trận: 12 TNKQ (4 NB + 8 TH) · 4 câu Đ/S (16 ý) · 6 TLN (4 VD + 2 TH) · 34 đầu mục.
 * Chương 1: Mệnh đề, Tập hợp · Chương 2: BPT & hệ BPT bậc nhất hai ẩn
 * Chương 3: GTLG 0°–180°, Hệ thức lượng · Chương 4: Vectơ, toạ độ, tích vô hướng
 * Chương 5: Số gần đúng & sai số, Số đặc trưng mẫu số liệu.
 * 100% câu hỏi tự biên soạn bám ma trận; tham khảo cấu trúc đề VietJack/Loigiaihay.
 */
import type {Scene} from '../engine/types.js';
import {mcq, shortQ, tfScene, theory} from './helpers.js';

const S = (id: string, topic: string, level: 'NB' | 'TH' | 'VD' | 'VDC' = 'NB') => ({id, subject: 'toan' as const, topic, level});

const T: Scene[] = [
  // ============ LÝ THUYẾT MỞ ĐẦU CHƯƠNG 1 ============
  theory(S('T00', 'Tổng quan Toán 10 HKI', 'NB'), 'Lý thuyết', 'TOÁN 10 HKI: BẢN ĐỒ 5 CHƯƠNG CẦN NẮM', [
    '**Chương 1 — Mệnh đề & Tập hợp:** mệnh đề phủ định, mệnh đề kéo theo, tương đương, điều kiện cần–đủ; các phép toán hợp, giao, hiệu, phần bù.',
    '**Chương 2 — Bất phương trình bậc nhất hai ẩn:** biểu diễn miền nghiệm trên Oxy; hệ BPT và bài toán tối ưu F = ax + by.',
    '**Chương 3 — Giá trị lượng giác & Hệ thức lượng:** góc 0°–180°, định lí côsin, định lí sin, công thức diện tích.',
    '**Chương 4 — Vectơ:** tổng, hiệu, tích một số với vectơ, toạ độ, tích vô hướng.',
    '**Chương 5 — Thống kê:** số gần đúng – sai số; số trung bình, trung vị, tứ phân vị, phương sai, độ lệch chuẩn.',
  ], {formula: 'Cấu trúc đề: 12 TNKQ + 4 Đ/S (16 ý) + 6 TLN — 90 phút', tip: 'Học theo ma trận: mỗi ô lý thuyết đi kèm ít nhất một dạng bài.'}),

  // ============ CHƯƠNG 1: MỆNH ĐỀ (TNKQ 1) ============
  mcq(S('T01', 'Chương 1 · Mệnh đề', 'NB'), 'TNKQ 1 · Nhận biết',
    'Trong các câu sau, câu nào **không phải** là mệnh đề?',
    ['Số 5 là số nguyên tố.', 'π + 1 < 4.', 'Phương trình 3x^{2} − x − 4 = 0 có nghiệm nguyên.', 'Trường Kim Liên đẹp quá!'],
    'D', [
      'Mệnh đề là câu khẳng định đúng hoặc sai, không phải câu hỏi, câu cảm thán, câu cầu khiến.',
      'A, B, C đều là câu khẳng định → có tính đúng/sai.',
      'D là câu cảm thán “đẹp quá!” → không xác định được đúng/sai → **không phải mệnh đề**.',
    ], {formula: 'Mệnh đề = câu khẳng định có tính đúng/sai xác định', tip: 'Loại ngay câu hỏi (?), cảm thán (!), cầu khiến (hãy, đừng…).'}),

  mcq(S('T02', 'Chương 1 · Mệnh đề', 'NB'), 'TNKQ 1 · Phủ định',
    'Phủ định của mệnh đề “∀x ∈ ℝ, x^{2} + 1 > 0” là:',
    ['∀x ∈ ℝ, x^{2} + 1 = 0.', '∃x ∈ ℝ, x^{2} + 1 ≤ 0.', '∃x ∈ ℝ, x^{2} + 1 > 0.', '∀x ∈ ℝ, x^{2} + 1 < 0.'],
    'B', [
      'Phủ định lượng từ: **∀ → ∃** (mọi → tồn tại).',
      'Phủ định mệnh đề quan hệ: “>” đổi thành **“≤”**.',
      'Vậy phủ định là: ∃x ∈ ℝ, x^{2} + 1 ≤ 0.',
      'Lưu ý: mệnh đề gốc đúng (x² + 1 ≥ 1 > 0), phủ định sai — không mâu thuẫn về logic.',
    ], {formula: '¬(∀x, P(x)) = ∃x, ¬P(x)', tip: 'Đổi lượng từ rồi lấy phủ định của mệnh đề con, tránh quên đổi dấu “<” ↔ “≥”.'}),

  mcq(S('T03', 'Chương 1 · Mệnh đề', 'TH'), 'TNKQ · Điều kiện cần – đủ',
    'Cho hai mệnh đề P: “x là số nguyên chia hết cho 6”, Q: “x là số nguyên chia hết cho 3”. Khẳng định nào đúng?',
    ['P là điều kiện cần của Q.', 'Q là điều kiện cần của P.', 'P là điều kiện cần và đủ của Q.', 'Q là điều kiện đủ của P.'],
    'B', [
      'Số chia hết cho 6 thì chia hết cho 3 → mệnh đề P ⇒ Q **đúng**.',
      'Số chia hết cho 3 chưa chắc chia hết cho 6 (vd x = 3) → Q ⇒ P **sai**.',
      'Quy tắc: P ⇒ Q đúng thì P là điều kiện **đủ**, Q là điều kiện **cần** của nhau.',
      'Vậy Q là điều kiện cần của P → chọn **B**.',
    ], {formula: 'P ⇒ Q: P đủ — Q cần', tip: 'Nhớ: “đủ” đứng trước mũi tên, “cần” đứng sau mũi tên.'}),

  mcq(S('T04', 'Chương 1 · Mệnh đề', 'TH'), 'TNKQ · Mệnh đề tương đương',
    'Mệnh đề nào sau đây là mệnh đề tương đương với “Tam giác ABC đều”?',
    ['Tam giác ABC cân và có một góc 60°.', 'Tam giác ABC có ba góc nhọn.', 'Tam giác ABC có hai góc bằng nhau.', 'Tam giác ABC vuông cân.'],
    'A', [
      'Tam giác đều ⇔ ba cạnh bằng nhau ⇔ ba góc bằng 60°.',
      'Tam giác cân có một góc 60°: nếu góc đỉnh 60° → ba góc 60°; nếu góc đáy 60° → góc còn lại 60° → đều.',
      'Vậy “ABC đều ⇔ ABC cân và có một góc 60°” là tương đương.',
      'Các đáp án B, C, D đều không suy ra được tam giác đều.',
    ], {formula: 'ABC đều ⇔ cân + một góc 60°', tip: 'Để chứng minh tương đương, phải chứng minh cả hai chiều ⇒ và ⇐.'}),

  mcq(S('T05', 'Chương 1 · Mệnh đề', 'TH'), 'TNKQ · Mệnh đề đúng',
    'Mệnh đề nào sau đây **đúng**?',
    ['∀x ∈ ℝ, x^{2} + x + 1 > 0.', '∀x ∈ ℝ, x^{2} > x.', '∃x ∈ ℤ, 2x + 1 = 0.', '∀n ∈ ℕ, n^{2} + 1 chia hết cho 3.'],
    'A', [
      'A: x² + x + 1 = (x + ½)² + ¾ ≥ ¾ > 0 với mọi x ∈ ℝ (biệt số Δ = 1 − 4 = −3 < 0) → **đúng**.',
      'B sai: với x = ½ thì x² = ¼ < ½. C sai: 2x + 1 = 0 ⇒ x = −½ ∉ ℤ. D sai: với n = 1 thì 1 + 1 = 2 không chia hết cho 3.',
      'Vậy mệnh đề đúng duy nhất là **A**.',
    ], {formula: 'Tam thức ax² + bx + c > 0 ∀x ⇔ a > 0 và Δ < 0', tip: 'Mệnh đề ∀: tìm một phản ví dụ là đủ để bác bỏ.'}),

  // ============ CHƯƠNG 1: TẬP HỢP (TNKQ 6 + TLN 1) ============
  mcq(S('T06', 'Chương 1 · Tập hợp', 'NB'), 'TNKQ 6 · Nhận biết',
    'Cho tập hợp A = {x ∈ ℤ | −2 ≤ x < 3}. Liệt kê các phần tử của A:',
    ['A = {−2; −1; 0; 1; 2}', 'A = {−2; −1; 0; 1; 2; 3}', 'A = {−1; 0; 1; 2}', 'A = {−2; 0; 1; 2}'],
    'A', [
      'A gồm các số nguyên x thoả −2 ≤ x < 3.',
      'Dấu “≤” ở −2 → lấy −2; dấu “<” ở 3 → không lấy 3.',
      'Liệt kê: −2; −1; 0; 1; 2 → đáp án **A**.',
    ], {formula: 'x ∈ ℤ: số nguyên; x ∈ ℕ: số tự nhiên', tip: 'Chú ý khoảng nửa mở [a; b) → lấy a, không lấy b.'}),

  mcq(S('T07', 'Chương 1 · Tập hợp', 'TH'), 'TNKQ · Phép toán tập hợp',
    'Cho A = [−3; 5] và B = (1; 7). Tập hợp A ∩ B là:',
    ['(1; 5]', '[1; 5]', '(1; 5)', '[−3; 7)'],
    'A', [
      'Giao A ∩ B = phần tử vừa thuộc A vừa thuộc B.',
      'Điểm 1: thuộc A nhưng KHÔNG thuộc B (B mở tại 1) → loại 1.',
      'Điểm 5: thuộc cả A (đóng) và B → lấy 5.',
      'Vậy A ∩ B = **(1; 5]** → đáp án **A**.',
    ], {formula: 'A ∩ B: phần chung; A ∪ B: gộp tất cả', tip: 'Vẽ trục số: nét “đan chéo” phần giao, phần hợp là hợp của hai nét.'}),

  mcq(S('T08', 'Chương 1 · Tập hợp', 'TH'), 'TNKQ · Hiệu và phần bù',
    'Cho A = (−5; 4), B = (0; 5]. Tập hợp A \\ B là:',
    ['(−5; 0]', '(−5; 0)', '[0; 4)', '(4; 5]'],
    'A', [
      'A \\ B = các phần tử thuộc A nhưng không thuộc B.',
      'Cắt bỏ phần (0; 5] khỏi A = (−5; 4) → còn (−5; 0].',
      'Điểm 0 không thuộc B (B mở tại 0) → vẫn giữ 0 → đóng tại 0.',
      'Vậy A \\ B = **(−5; 0]** → đáp án **A**.',
    ], {formula: 'A \\ B = A ∩ C_{ℝ}B', tip: 'Phần bù của B trong A chính là A \\ B.'}),

  mcq(S('T09', 'Chương 1 · Tập hợp', 'TH'), 'TNKQ · Tập con',
    'Cho tập hợp X = {1; 2; 3}. Số tập con của X là:',
    ['6', '7', '8', '9'],
    'C', [
      'Tập con gồm: tập rỗng ∅ (1), các tập 1 phần tử (3), 2 phần tử (3), chính X (1).',
      'Tổng = 1 + 3 + 3 + 1 = 8.',
      'Công thức: tập n phần tử có **2^{n}** tập con → 2^{3} = 8.',
    ], {formula: 'Số tập con = 2^{n}; số tập con khác rỗng = 2^{n} − 1', tip: 'Đừng quên tập rỗng ∅ và chính tập X.'}),

  mcq(S('T10', 'Chương 1 · Tập hợp', 'TH'), 'TNKQ · Các phép toán tập hợp',
    'Cho A = {1; 2; 3; 5; 8}, B = {2; 3; 4; 5; 6; 7}. Tính số phần tử của A ∪ B.',
    ['8', '9', '10', '11'],
    'A', [
      'Phần giao: A ∩ B = {2; 3; 5} có 3 phần tử.',
      'Công thức: |A ∪ B| = |A| + |B| − |A ∩ B| = 5 + 6 − 3 = 8.',
      'Kiểm tra liệt kê: A ∪ B = {1; 2; 3; 4; 5; 6; 7; 8} → đúng 8 phần tử.',
    ], {formula: '|A ∪ B| = |A| + |B| − |A ∩ B|', tip: 'Bài đếm phần tử: luôn trừ phần giao bị đếm hai lần.'}),

  mcq(S('T11', 'Chương 1 · Tập hợp', 'VD'), 'TNKQ · Bài toán thực tế tập hợp',
    'Lớp 10A có 35 học sinh, trong đó 20 em thích Toán, 18 em thích Văn, 8 em thích cả hai môn. Hỏi có bao nhiêu em không thích môn nào trong hai môn?',
    ['3', '4', '5', '6'],
    'C', [
      'Số em thích ít nhất một môn = |T ∪ V| = 20 + 18 − 8 = 30.',
      'Số em không thích môn nào = 35 − 30 = 5.',
      'Đáp án **5** → chọn **C**.',
    ], {formula: '|T ∪ V| = |T| + |V| − |T ∩ V|', tip: '“Thích cả hai” là phần giao → bị đếm 2 lần trong 20 + 18.'}),

  // ============ CHƯƠNG 2: BPT - HỆ BPT (TNKQ 2, 3 + Đ/S 1 + TLN 2) ============
  theory(S('T12', 'Chương 2 · BPT bậc nhất hai ẩn', 'NB'), 'Lý thuyết', 'MIỀN NGHIỆM BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN', [
    'Bất phương trình bậc nhất hai ẩn có dạng **ax + by ≤ c** (hoặc <, >, ≥) với a, b không đồng thời bằng 0.',
    'Miền nghiệm là một **nửa mặt phẳng** (kể cả bờ nếu có dấu ≤, ≥; không kể bờ nếu dấu <, >).',
    'Cách biểu diễn: vẽ đường thẳng **ax + by = c**; lấy điểm thử M(x₀; y₀) không thuộc đường thẳng; nếu toạ độ M thoả BPT thì tô nửa mặt phẳng chứa M.',
    'Hệ BPT: miền nghiệm là phần **giao** các miền nghiệm — thường là đa giác; cực trị F = ax + by đạt tại một **đỉnh**.',
  ], {formula: 'Miền nghiệm: nửa mặt phẳng — Hệ BPT: đa giác lồi', tip: 'Luôn thử điểm O(0;0) nếu đường thẳng không đi qua O.'}),

  mcq(S('T13', 'Chương 2 · BPT bậc nhất hai ẩn', 'NB'), 'TNKQ 2 · Nhận biết',
    'Cặp số nào sau đây **không** là nghiệm của bất phương trình 2x − 3y ≥ 6?',
    ['(3; −2)', '(0; −2)', '(2; −3)', '(2; 3)'],
    'D', [
      'Thay lần lượt từng cặp vào 2x − 3y ≥ 6.',
      'A: 2·3 − 3·(−2) = 6 + 6 = 12 ≥ 6 (thoả). B: 0 + 6 = 6 ≥ 6 (thoả). C: 4 + 9 = 13 ≥ 6 (thoả).',
      'D: 2·2 − 3·3 = 4 − 9 = **−5 < 6** → không thoả.',
      'Vậy **(2; 3)** không phải nghiệm → chọn **D**.',
    ], {formula: 'Nghiệm của BPT hai ẩn = cặp số (x₀; y₀) làm mệnh đề đúng', tip: 'Cứ thay toạ độ nguyên vào — nhanh và không sai.'}),

  mcq(S('T14', 'Chương 2 · BPT bậc nhất hai ẩn', 'TH'), 'TNKQ · Điểm thuộc miền nghiệm',
    'Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình {x + y ≤ 4; x ≥ 0; y ≥ 0}?',
    ['(2; 3)', '(1; 2)', '(3; 2)', '(−1; 0)'],
    'B', [
      'Điều kiện x ≥ 0, y ≥ 0 loại ngay D(−1; 0).',
      'A(2; 3): x + y = 5 > 4 → loại. C(3; 2): 3 + 2 = 5 > 4 → loại.',
      'B(1; 2): 1 + 2 = 3 ≤ 4, x = 1 ≥ 0, y = 2 ≥ 0 → thoả cả ba.',
      'Đáp án **B**.',
    ], {formula: 'Hệ BPT: điểm phải thoả TẤT CẢ các BPT', tip: 'Thay điểm vào lần lượt từng bất phương trình, loại dần.'}),

  mcq(S('T15', 'Chương 2 · BPT bậc nhất hai ẩn', 'TH'), 'TNKQ · Miền nghiệm',
    'Miền nghiệm của bất phương trình x + 2y ≥ 4 (không kể bờ) chứa điểm nào sau đây?',
    ['(0; 0)', '(1; 1)', '(4; 1)', '(2; 0)'],
    'C', [
      'Thay toạ độ vào x + 2y ≥ 4 (bờ có dấu ≥ nên điểm trên đường thẳng vẫn thuộc miền).',
      'A: 0 < 4 → loại. B: 1 + 2 = 3 < 4 → loại. D: 2 + 0 = 2 < 4 → loại.',
      'C: 4 + 2·1 = 6 ≥ 4 → thuộc miền nghiệm.',
      'Đáp án **C**.',
    ], {formula: 'x + 2y = 4 đi qua (4; 0) và (0; 2)', tip: 'Vẽ nhanh đường thẳng qua hai điểm chặn trục để kiểm tra trực quan.'}),

  mcq(S('T16', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'TH'), 'TNKQ · Miền đa giác',
    'Miền nghiệm của hệ {x + y ≤ 4; x ≥ 0; y ≥ 0} là tam giác có các đỉnh:',
    ['(0; 0), (4; 0), (0; 4)', '(0; 0), (2; 0), (0; 2)', '(0; 0), (4; 0), (4; 4)', '(1; 0), (4; 0), (0; 4)'],
    'A', [
      'Giao với trục Ox (y = 0): x ≤ 4 → đỉnh (4; 0). Giao với Oy (x = 0): y ≤ 4 → đỉnh (0; 4).',
      'Hai trục toạ độ cắt nhau tại O(0; 0).',
      'Đường x + y = 4 nối (4; 0) và (0; 4) → tam giác vuông cân với ba đỉnh **(0; 0), (4; 0), (0; 4)**.',
    ], {formula: 'Diện tích tam giác vuông = ½ · 4 · 4 = 8', tip: 'Đỉnh của miền nghiệm là giao của các đường bờ.'}),

  mcq(S('T17', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'VD'), 'TNKQ · Cực trị trên miền nghiệm',
    'Cho hệ {x + y ≤ 4; x ≥ 0; y ≥ 0}. Giá trị lớn nhất của F = x + 2y trên miền nghiệm là:',
    ['4', '6', '8', '10'],
    'C', [
      'Miền nghiệm là tam giác với 3 đỉnh: O(0; 0), A(4; 0), B(0; 4).',
      'Tính F tại từng đỉnh: F(O) = 0; F(A) = 4 + 0 = 4; F(B) = 0 + 2·4 = 8.',
      'Cực trị của hàm bậc nhất trên đa giác đạt tại đỉnh → GTLN = **8** tại B(0; 4).',
    ], {formula: 'F = ax + by đạt max/min tại một đỉnh của miền đa giác', tip: 'Chỉ cần lập bảng giá trị F tại các đỉnh — không cần vẽ đẹp.'}),

  tfScene(S('T18', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'TH'), 'Đúng-Sai 1 (a) · Thiết lập BPT',
    'Một xưởng sản xuất bàn (x) và ghế (y). Mỗi bàn cần 3 giờ mộc và 1 giờ sơn; mỗi ghế cần 1 giờ mộc và 2 giờ sơn. Xưởng có tối đa 180 giờ mộc và 120 giờ sơn. Xét các khẳng định sau:',
    [
      'Điều kiện ràng buộc thời gian mộc là 3x + y ≤ 180.',
      'Điều kiện ràng buộc thời gian sơn là x + 2y ≤ 120.',
      'Hệ BPT mô tả bài toán gồm 3x + y ≤ 180; x + 2y ≤ 120; x ≥ 0; y ≥ 0.',
      'Nếu sản xuất 50 bàn và 30 ghế thì vẫn trong giới hạn cả hai khâu.',
    ],
    ['D', 'D', 'D', 'D'], [
      'Mỗi bàn 3 giờ mộc, mỗi ghế 1 giờ mộc → tổng 3x + y ≤ 180 → a) **Đúng**.',
      'Mỗi bàn 1 giờ sơn, mỗi ghế 2 giờ sơn → x + 2y ≤ 120 → b) **Đúng**.',
      'Thêm điều kiện số lượng không âm x, y ≥ 0 → c) **Đúng**.',
      'Thay x = 50, y = 30: mộc = 3·50 + 30 = 180 ≤ 180 ✓; sơn = 50 + 2·30 = 110 ≤ 120 ✓ → d) **Đúng**.',
    ], {formula: 'Ràng buộc: tổng thời gian mỗi khâu ≤ thời gian tối đa', tip: 'Đặt ẩn x, y = số lượng sản phẩm; mỗi khâu lập một bất phương trình.'}),

  tfScene(S('T19', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'TH'), 'Đúng-Sai 1 (b,c) · Kiểm tra nghiệm – miền nghiệm',
    'Cho hệ bất phương trình {x + y ≤ 4; x − y ≥ 0; x ≥ 0; y ≥ 0}. Xét các khẳng định:',
    [
      'Cặp số (2; 1) là một nghiệm của hệ.',
      'Cặp số (1; 3) là một nghiệm của hệ.',
      'Miền nghiệm của hệ là một tam giác.',
      'Điểm (0; 0) là một đỉnh của miền nghiệm.',
    ],
    ['D', 'S', 'D', 'D'], [
      'a) (2; 1): 2 + 1 = 3 ≤ 4 ✓; 2 − 1 = 1 ≥ 0 ✓; 2 ≥ 0 ✓ → **Đúng**.',
      'b) (1; 3): x − y = 1 − 3 = −2 < 0 → vi phạm → **Sai**.',
      'c) Các đường bờ: x + y = 4; y = x; x = 0; y = 0. Miền là tam giác với ba đỉnh O(0; 0), A(2; 2) (giao y = x và x + y = 4) và B(4; 0) → **Đúng**.',
      'd) O(0; 0) thoả cả ba điều kiện và là giao của hai đường bờ → là một đỉnh → **Đúng**.',
    ], {formula: 'Đỉnh miền nghiệm = giao điểm các đường bờ thoả mọi BPT', tip: 'Vẽ 3 đường bờ, tô phần giao → nhìn ra ngay hình tam giác và các đỉnh.'}),

  tfScene(S('T20', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'VD'), 'Đúng-Sai 1 (d) · Tối ưu lợi nhuận',
    'Một xưởng làm bàn (x) lãi 400 nghìn đồng/bàn, làm ghế (y) lãi 300 nghìn đồng/ghế, với ràng buộc 3x + y ≤ 180; x + 2y ≤ 120; x, y ≥ 0. Gọi F = 400x + 300y (nghìn đồng). Xét:',
    [
      'Miền nghiệm là tứ giác với 4 đỉnh: (0; 0), (60; 0), (0; 60) và (48; 36).',
      'Tại (60; 0), giá trị F = 24 000 nghìn đồng.',
      'Tại (48; 36), giá trị F = 30 000 nghìn đồng.',
      'Phương án tối ưu là làm 48 bàn và 36 ghế.',
    ],
    ['D', 'D', 'D', 'D'], [
      'Các đỉnh: O(0; 0); giao 3x + y = 180 với y = 0 → (60; 0); giao x + 2y = 120 với x = 0 → (0; 60); giao hai đường: giải 3x + y = 180 và x + 2y = 120 → x = 48, y = 36 → a) **Đúng**.',
      'b) F(60; 0) = 400·60 = 24 000 (nghìn đồng) → **Đúng**.',
      'c) F(48; 36) = 400·48 + 300·36 = 19 200 + 10 800 = 30 000 → **Đúng**.',
      'd) So sánh: F(O) = 0; F(0; 60) = 18 000; F(60; 0) = 24 000; F(48; 36) = 30 000 lớn nhất → **Đúng**.',
    ], {formula: 'F = ax + by đạt max tại một đỉnh của đa giác miền nghiệm', tip: 'Lập bảng 4 đỉnh — tính F — chọn max, trình bày kết luận theo đơn vị đề bài.'}),

  shortQ(S('T21', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'VD'), 'TLN 2 · Tối ưu (thiệp Tết)',
    'Một học sinh vẽ thiệp xuân để bán: thiệp nhỏ cần 2 giờ, giá 15 nghìn đồng; thiệp lớn cần 3 giờ, giá 25 nghìn đồng. Có tối đa 30 giờ và phải vẽ ít nhất 12 tấm. Số tiền lớn nhất thu được là bao nhiêu nghìn đồng?',
    '240 nghìn đồng (6 thiệp nhỏ + 6 thiệp lớn)',
    [
      'Gọi x = số thiệp nhỏ, y = số thiệp lớn (x, y nguyên không âm). Ràng buộc: 2x + 3y ≤ 30; x + y ≥ 12.',
      'Doanh thu F = 15x + 25y. Các đỉnh của miền (khi bỏ điều kiện nguyên): giao x + y = 12 với 2x + 3y = 30 → y = 6, x = 6; giao 2x + 3y = 30 với y = 0 → (15; 0); giao x + y = 12 với y = 0 → (12; 0).',
      'Tính F tại các đỉnh: F(6; 6) = 90 + 150 = 240; F(15; 0) = 225; F(12; 0) = 180. (Điểm (0; 12) không khả thi vì 3·12 = 36 > 30.)',
      'Giá trị lớn nhất là **240 nghìn đồng** tại x = 6, y = 6 (12 tấm, dùng đúng 30 giờ).',
    ], {formula: 'F = 15x + 25y → F_{max} = 240 (nghìn đồng)', tip: 'Nhớ kiểm tra điều kiện nguyên và ràng buộc “ít nhất 12 tấm”.'}),

  // ============ CHƯƠNG 3: GTLG & HỆ THỨC LƯỢNG (TNKQ 4, 5 + TLN 3) ============
  theory(S('T22', 'Chương 3 · Giá trị lượng giác', 'NB'), 'Lý thuyết', 'GIÁ TRỊ LƯỢNG GIÁC CỦA GÓC TỪ 0° ĐẾN 180°', [
    'Định nghĩa trên nửa đường tròn đơn vị: với góc α (0° ≤ α ≤ 180°), điểm M(x; y) trên nửa đường tròn đơn vị có **sin α = y**, **cos α = x**, tan α = y/x (x ≠ 0), cot α = x/y (y ≠ 0).',
    'Dấu: góc nhọn (0° < α < 90°): sin, cos, tan, cot đều **dương**; góc tù (90° < α < 180°): **sin dương**, cos, tan, cot **âm**; α = 90°: cos = 0, tan không xác định; α = 180°: sin = 0, cos = −1.',
    'Góc bù: sin(180° − α) = sin α; cos(180° − α) = −cos α; tan(180° − α) = −tan α; cot(180° − α) = −cot α.',
    'Góc phụ: sin(90° − α) = cos α; cos(90° − α) = sin α; tan(90° − α) = cot α.',
    'Giá trị đặc biệt: sin 30° = ½; sin 45° = √2/2; sin 60° = √3/2; cos 30° = √3/2; cos 45° = √2/2; cos 60° = ½.',
  ], {formula: 'sin(180° − α) = sin α; cos(180° − α) = −cos α', tip: 'Góc tù: chỉ sin còn dương — nhớ câu “sin bù, cos đối, phụ chéo”.'}),

  mcq(S('T23', 'Chương 3 · Giá trị lượng giác', 'NB'), 'TNKQ 4 · Nhận biết',
    'Khẳng định nào sau đây **đúng**?',
    ['cos 60° = cos 120°.', 'tan 60° = tan 120°.', 'cot 60° = cot 120°.', 'sin 60° = sin 120°.'],
    'D', [
      'Hai góc 60° và 120° **bù nhau** (60° + 120° = 180°).',
      'Theo tính chất góc bù: sin(180° − α) = sin α → sin 120° = sin 60° → **D đúng**.',
      'cos 120° = −cos 60° (khác dấu) → A sai. tan 120° = −tan 60° → B sai. cot 120° = −cot 60° → C sai.',
    ], {formula: 'sin bù = giữ nguyên; cos, tan, cot bù = đổi dấu', tip: 'Chỉ cần nhớ 60° và 120° bù nhau → sin bằng nhau.'}),

  mcq(S('T24', 'Chương 3 · Giá trị lượng giác', 'TH'), 'TNKQ · Góc tù',
    'Cho 90° < α < 180°. Phát biểu nào sau đây **đúng**?',
    ['sin α < 0.', 'cos α > 0.', 'tan α > 0.', 'cot α < 0.'],
    'D', [
      'α là góc **tù** → điểm M trên nửa đường tròn đơn vị nằm ở góc phần tư thứ II: x < 0, y > 0.',
      'Do đó sin α = y > 0; cos α = x < 0 → A, B sai.',
      'tan α = y/x < 0 → C sai. cot α = x/y < 0 → **D đúng**.',
    ], {formula: 'Góc tù: sin > 0; cos < 0; tan < 0; cot < 0', tip: 'Vẽ nửa đường tròn đơn vị, góc tù nằm bên trái trục tung.'}),

  mcq(S('T25', 'Chương 3 · Giá trị lượng giác', 'TH'), 'TNKQ · Giá trị đặc biệt',
    'Giá trị của biểu thức A = sin 30° + cos 60° + tan 45° là:',
    ['1', '2', '1,5', '2,5'],
    'B', [
      'sin 30° = ½; cos 60° = ½; tan 45° = 1.',
      'A = ½ + ½ + 1 = 2.',
      'Đáp án **2** → chọn **B**.',
    ], {formula: 'sin30° = cos60° = ½; tan45° = 1', tip: 'Học thuộc bảng giá trị đặc biệt 0°, 30°, 45°, 60°, 90°.'}),

  mcq(S('T26', 'Chương 3 · Giá trị lượng giác', 'TH'), 'TNKQ · Đẳng thức lượng giác',
    'Biết sin α = 3/5 và 90° < α < 180°. Giá trị của cos α là:',
    ['4/5', '−4/5', '−3/5', '3/4'],
    'B', [
      'Áp dụng sin^{2}α + cos^{2}α = 1 → cos^{2}α = 1 − (3/5)^{2} = 1 − 9/25 = 16/25.',
      'Suy ra |cos α| = 4/5.',
      'Vì 90° < α < 180° (góc tù) → cos α < 0 → cos α = **−4/5** → chọn **B**.',
    ], {formula: 'sin^{2}α + cos^{2}α = 1', tip: 'Tìm cos từ sin: luôn xét dấu theo phần tư (góc tù → cos âm).'}),

  theory(S('T27', 'Chương 3 · Hệ thức lượng trong tam giác', 'NB'), 'Lý thuyết', 'ĐỊNH LÍ CÔSIN – ĐỊNH LÍ SIN – DIỆN TÍCH TAM GIÁC', [
    '**Định lí côsin:** a^{2} = b^{2} + c^{2} − 2bc·cos A (tương tự cho b^{2}, c^{2}); hệ quả: cos A = (b^{2} + c^{2} − a^{2}) / (2bc).',
    '**Định lí sin:** a / sin A = b / sin B = c / sin C = 2R (R là bán kính đường tròn ngoại tiếp).',
    '**Diện tích tam giác:** S = ½·a·h_{a} = ½·ab·sin C = abc / (4R) = p·r (p là nửa chu vi, r bán kính nội tiếp) = √(p(p − a)(p − b)(p − c)) (Hê-rông).',
    '**Trung tuyến:** m_{a}^{2} = (2b^{2} + 2c^{2} − a^{2}) / 4.',
    '**Giải tam giác:** biết 3 cạnh → dùng côsin; biết 2 góc 1 cạnh → dùng sin; biết 2 cạnh kề góc xen giữa → dùng côsin.',
  ], {formula: 'a^{2} = b^{2} + c^{2} − 2bc cos A; a/sin A = 2R', tip: 'Nhớ “cạnh đối diện góc nào thì dùng góc đó”: a² đối diện góc A.'}),

  mcq(S('T28', 'Chương 3 · Hệ thức lượng trong tam giác', 'NB'), 'TNKQ 5 · Định lí côsin',
    'Cho tam giác ABC có BC = a, AC = b, AB = c. Mệnh đề nào sau đây **đúng** theo định lí côsin?',
    ['a^{2} = b^{2} + c^{2} − 2bc·cos A', 'a^{2} = b^{2} − c^{2} + 2bc·cos A', 'a^{2} = b^{2} + c^{2} + 2bc·cos A', 'a^{2} = b^{2} + c^{2} − bc·cos A'],
    'A', [
      'Định lí côsin: bình phương một cạnh = tổng bình phương hai cạnh còn lại **trừ** 2 lần tích chúng nhân cosin góc xen giữa.',
      'Cạnh a = BC đối diện góc A → a^{2} = b^{2} + c^{2} − 2bc·cos A.',
      'Vậy **A** đúng.',
    ], {formula: 'a^{2} = b^{2} + c^{2} − 2bc cos A', tip: 'Nhớ dấu “trừ” và hệ số “2” — hai lỗi hay mất điểm nhất.'}),

  mcq(S('T29', 'Chương 3 · Hệ thức lượng trong tam giác', 'TH'), 'TNKQ · Diện tích tam giác',
    'Cho tam giác ABC có AC = 4, AB = 5 và góc A = 30°. Diện tích tam giác ABC bằng:',
    ['10', '5√3', '5', '10√3'],
    'C', [
      'Công thức diện tích: S = ½·AB·AC·sin A.',
      'Thay số: S = ½·5·4·sin 30° = ½·20·½ = 5.',
      'Đáp án **5** → chọn **C**.',
    ], {formula: 'S = ½·b·c·sin A', tip: 'Hai cạnh kề góc xen giữa → dùng S = ½bc sin A.'}),

  mcq(S('T30', 'Chương 3 · Hệ thức lượng trong tam giác', 'TH'), 'TNKQ · Định lí sin',
    'Cho tam giác ABC có góc A = 30° và cạnh BC = 6. Bán kính đường tròn ngoại tiếp R của tam giác bằng:',
    ['3', '6', '12', '3√3'],
    'B', [
      'Định lí sin: a / sin A = 2R → R = a / (2 sin A).',
      'Thay a = BC = 6, sin A = sin 30° = ½: R = 6 / (2·½) = 6.',
      'Đáp án **6** → chọn **B**.',
    ], {formula: 'R = a / (2 sin A)', tip: 'Góc 30° và cạnh đối diện bằng R — nhớ bộ ba “a = 2R sin A”.'}),

  mcq(S('T31', 'Chương 3 · Hệ thức lượng trong tam giác', 'TH'), 'TNKQ · Định lí côsin tính cạnh',
    'Cho tam giác ABC có AB = 5 cm, AC = 8 cm và góc A = 60°. Độ dài cạnh BC là:',
    ['7 cm', '7√2 cm', '√129 cm', '√39 cm'],
    'A', [
      'BC^{2} = AB^{2} + AC^{2} − 2·AB·AC·cos A.',
      '= 25 + 64 − 2·5·8·cos 60° = 89 − 80·½ = 89 − 40 = 49.',
      'BC = √49 = **7 cm** → chọn **A**.',
    ], {formula: 'a^{2} = b^{2} + c^{2} − 2bc cos A', tip: 'Góc 60° cho cos = ½ → số rất đẹp, thường ra cạnh nguyên.'}),

  mcq(S('T32', 'Chương 3 · Hệ thức lượng trong tam giác', 'TH'), 'TNKQ · Hệ quả định lí côsin',
    'Cho tam giác ABC có AB = 3, BC = 5, AC = 7. Số đo góc B (làm tròn đến độ) là:',
    ['120°', '60°', '130°', '90°'],
    'A', [
      'Góc B đối diện cạnh AC = b = 7 → cos B = (a^{2} + c^{2} − b^{2}) / (2ac) với a = BC = 5, c = AB = 3.',
      'cos B = (25 + 9 − 49) / (2·5·3) = (−15)/30 = −½.',
      'cos B = −½ → B = **120°** → chọn **A**.',
    ], {formula: 'cos B = (a^{2} + c^{2} − b^{2}) / (2ac)', tip: 'cos âm → góc tù; giá trị −½ ứng với 120°.'}),

  shortQ(S('T33', 'Chương 3 · Hệ thức lượng thực tế', 'VD'), 'TLN 3 · Đo chiều cao tòa nhà',
    'Để đo chiều cao tòa nhà DH (H là chân, DH vuông góc mặt đất), người ta chọn hai điểm A, C thẳng hàng với H, AC = 12 m. Từ A và C nhìn đỉnh D dưới các góc nâng 32° và 42°. Tính chiều cao tòa nhà (làm tròn đến hàng phần chục mét).',
    'h ≈ 24,5 m',
    [
      'Đặt CH = x, DH = h. Tam giác DHC vuông tại H: tan 42° = h / x ⇒ x = h / tan 42° = h·cot 42°.',
      'Tam giác DHA vuông tại H, AH = x + 12: tan 32° = h / (x + 12) ⇒ x + 12 = h·cot 32°.',
      'Trừ hai phương trình: 12 = h(cot 32° − cot 42°) ⇒ h = 12 / (cot 32° − cot 42°).',
      'Tính: cot 32° ≈ 1,6003; cot 42° ≈ 1,1106; hiệu ≈ 0,4897 ⇒ h ≈ 12 / 0,4897 ≈ **24,5 m**.',
    ], {formula: 'h = AC / (cot α − cot β), với α là góc nhìn từ điểm xa hơn', tip: 'Dựng hai tam giác vuông chung chiều cao h, đặt ẩn khoảng cách rồi khử ẩn.'}),

  // ============ CHƯƠNG 4: VECTƠ (TNKQ 3, 6, 7, 8 + Đ/S 2, 3 + TLN 4, 5) ============
  theory(S('T34', 'Chương 4 · Vectơ', 'NB'), 'Lý thuyết', 'VECTƠ: KHÁI NIỆM – PHÉP TOÁN – TOẠ ĐỘ – TÍCH VÔ HƯỚNG', [
    '**Khái niệm:** vectơ là đoạn thẳng có hướng; kí hiệu AB→ (hoặc a→). Vectơ–không 0→ có điểm đầu = điểm cuối, cùng phương, cùng hướng với mọi vectơ.',
    '**Hai vectơ cùng phương** ⇔ giá song song hoặc trùng nhau; cùng hướng/cùng phương + cùng chiều. Hai vectơ bằng nhau ⇔ cùng hướng và cùng độ dài.',
    '**Phép toán:** quy tắc 3 điểm AB→ + BC→ = AC→; quy tắc hiệu AB→ − AC→ = CB→; quy tắc hình bình hành; I trung điểm AB → IA→ + IB→ = 0→; G trọng tâm → GA→ + GB→ + GC→ = 0→, GM→ = (GA→ + GB→ + GC→)/3.',
    '**Toạ độ:** A(x_{A}; y_{A}), B(x_{B}; y_{B}) → AB→ = (x_{B} − x_{A}; y_{B} − y_{A}); |u→| = √(x^{2} + y^{2}); u→ = (x; y), v→ = (x′; y′) same phương ⇔ xy′ − x′y = 0.',
    '**Tích vô hướng:** u→·v→ = |u→|·|v→|·cos(u→, v→) = xx′ + yy′; u→ ⊥ v→ ⇔ u→·v→ = 0.',
  ], {formula: 'AB→·AC→ = xx′ + yy′ = |AB→|·|AC→|·cos A', tip: 'Chọn hệ toạ độ khi bài có hình học phẳng — biến vectơ thành số.'}),

  mcq(S('T35', 'Chương 4 · Vectơ', 'NB'), 'TNKQ 3 · Nhận biết',
    'Khẳng định nào sau đây **đúng**?',
    ['Vectơ–không cùng phương với mọi vectơ.', 'Hai vectơ cùng độ dài thì bằng nhau.', 'Hai vectơ cùng phương thì cùng hướng.', 'Vectơ là một đoạn thẳng không định hướng.'],
    'A', [
      'Vectơ–không 0→ có điểm đầu trùng điểm cuối, cùng phương và cùng hướng với **mọi** vectơ (theo quy ước) → **A đúng**.',
      'B sai: cùng độ dài nhưng có thể ngược hướng (vd AB→ và BA→).',
      'C sai: cùng phương có thể ngược hướng. D sai: vectơ là đoạn thẳng **có hướng**.',
    ], {formula: 'a→ = b→ ⇔ cùng hướng + cùng độ dài', tip: 'Bằng nhau cần cả “hướng” lẫn “độ dài” — thiếu một là không bằng.'}),

  mcq(S('T36', 'Chương 4 · Vectơ', 'TH'), 'TNKQ · Phép cộng vectơ',
    'Cho hình bình hành ABCD. Tổng của hai vectơ DA→ + DC→ bằng:',
    ['BD→', 'CA→', 'AC→', 'DB→'],
    'D', [
      'Theo quy tắc hình bình hành: DA→ + DC→ = DB→ (vì D là đỉnh chung, A và C là hai đỉnh kề, tổng là đường chéo từ D).',
      'Kiểm tra bằng toạ độ: đặt D là gốc, DA→ = a→, DC→ = c→ → đỉnh B = A + C → DB→ = a→ + c→.',
      'Vậy DA→ + DC→ = **DB→** → chọn **D**.',
    ], {formula: 'DA→ + DC→ = DB→ (quy tắc hình bình hành)', tip: 'Hai vectơ chung gốc D, đỉnh thứ 4 của hình bình hành chính là B → tổng là DB→.'}),

  mcq(S('T37', 'Chương 4 · Vectơ', 'TH'), 'TNKQ · Quy tắc hiệu',
    'Cho 3 điểm phân biệt A, B, C. Đẳng thức nào sau đây **đúng**?',
    ['AB→ + AC→ = BC→', 'AB→ − AC→ = CB→', 'AB→ + BC→ = AB→', 'AB→ − BC→ = CA→'],
    'B', [
      'Quy tắc hiệu: AB→ − AC→ = CB→ (cùng điểm đầu A, lấy “cuối trừ cuối”: B − C = CB→).',
      'Kiểm tra: AB→ − AC→ = AB→ + CA→ = CA→ + AB→ = CB→ ✓.',
      'A sai (đúng phải là AB→ + AC→ = 2·AM→ với M trung điểm BC); C sai vì AB→ + BC→ = AC→; D sai.',
    ], {formula: 'AB→ − AC→ = CB→', tip: '“Vectơ tổng tam giác”: cộng thì nối đuôi đầu, trừ thì hai gốc trùng.'}),

  mcq(S('T38', 'Chương 4 · Vectơ', 'TH'), 'TNKQ · Tích một số với vectơ',
    'Cho tam giác ABC, M là trung điểm của BC. Khẳng định nào sau đây **đúng**?',
    ['AB→ + AC→ = 2AM→', 'AB→ + AC→ = AM→', 'AM→ = ½(AB→ + AC→) + BC→', 'AB→ + AC→ = BC→'],
    'A', [
      'M trung điểm BC → MB→ + MC→ = 0→, tức BM→ + CM→ = 0→.',
      'AM→ = AB→ + BM→ và AM→ = AC→ + CM→ → cộng hai vế: 2AM→ = AB→ + AC→ + (BM→ + CM→) = AB→ + AC→.',
      'Vậy AB→ + AC→ = **2AM→** → chọn **A**.',
    ], {formula: 'M trung điểm BC ⇒ AM→ = ½(AB→ + AC→)', tip: 'Trung điểm là trung bình cộng vectơ — nhớ hệ số 2.'}),

  mcq(S('T39', 'Chương 4 · Vectơ toạ độ', 'NB'), 'TNKQ 6 · Nhận biết toạ độ',
    'Trong mặt phẳng Oxy, cho A(1; −2), B(4; 2). Toạ độ của vectơ AB→ là:',
    ['(5; 0)', '(3; 4)', '(−3; −4)', '(5; −4)'],
    'B', [
      'AB→ = (x_{B} − x_{A}; y_{B} − y_{A}).',
      '= (4 − 1; 2 − (−2)) = (3; 4).',
      'Đáp án **(3; 4)** → chọn **B**.',
    ], {formula: 'AB→ = (x_{B} − x_{A}; y_{B} − y_{A})', tip: 'Toạ độ vectơ = “cuối trừ đầu”, đúng thứ tự x rồi y.'}),

  mcq(S('T40', 'Chương 4 · Vectơ toạ độ', 'NB'), 'TNKQ 7 · Nhận biết tích vô hướng',
    'Cho hai vectơ a→ = (2; −1) và b→ = (3; 4). Tích vô hướng a→·b→ bằng:',
    ['2', '10', '−2', '6'],
    'A', [
      'Biểu thức toạ độ: a→·b→ = x_{1}x_{2} + y_{1}y_{2}.',
      '= 2·3 + (−1)·4 = 6 − 4 = 2.',
      'Đáp án **2** → chọn **A**.',
    ], {formula: 'a→·b→ = x_{1}x_{2} + y_{1}y_{2}', tip: 'Tích vô hướng ra một SỐ, không phải vectơ.'}),

  mcq(S('T41', 'Chương 4 · Vectơ toạ độ', 'TH'), 'TNKQ 8 · Hiểu tích vô hướng',
    'Cho hai vectơ u→ = (1; 2) và v→ = (2; −1). Góc giữa hai vectơ u→ và v→ là:',
    ['45°', '60°', '90°', '120°'],
    'C', [
      'Tích vô hướng: u→·v→ = 1·2 + 2·(−1) = 2 − 2 = 0.',
      'u→·v→ = 0 (với u→, v→ ≠ 0→) ⇔ u→ ⊥ v→.',
      'Vậy góc giữa hai vectơ bằng **90°** → chọn **C**.',
    ], {formula: 'u→ ⊥ v→ ⇔ x₁x₂ + y₁y₂ = 0', tip: 'Thấy tích vô hướng bằng 0 là kết luận ngay vuông góc — không cần tính độ dài.'}),

  mcq(S('T42', 'Chương 4 · Vectơ toạ độ', 'TH'), 'TNKQ · Độ dài vectơ',
    'Cho vectơ u→ = (3; −4). Độ dài của u→ bằng:',
    ['7', '25', '5', '1'],
    'C', [
      '|u→| = √(x^{2} + y^{2}) = √(3^{2} + (−4)^{2}).',
      '= √(9 + 16) = √25 = 5.',
      'Đáp án **5** → chọn **C** — bộ ba Pi-ta-go (3; 4; 5).',
    ], {formula: '|u→| = √(x^{2} + y^{2})', tip: 'Nhớ các bộ Pi-ta-go: (3;4;5), (5;12;13), (6;8;10), (8;15;17).'}),

  mcq(S('T43', 'Chương 4 · Vectơ toạ độ', 'TH'), 'TNKQ · Trung điểm, trọng tâm',
    'Cho A(−1; 3), B(5; −1). Toạ độ trung điểm I của đoạn thẳng AB là:',
    ['(2; 1)', '(3; 2)', '(2; 2)', '(1; 2)'],
    'A', [
      'Trung điểm I: x_{I} = (x_{A} + x_{B})/2; y_{I} = (y_{A} + y_{B})/2.',
      'x_{I} = (−1 + 5)/2 = 2; y_{I} = (3 + (−1))/2 = 1.',
      'I(2; 1) → chọn **A**.',
    ], {formula: 'I((x_{A}+x_{B})/2; (y_{A}+y_{B})/2)', tip: 'Trọng tâm G = trung bình cộng toạ độ 3 đỉnh.'}),

  mcq(S('T44', 'Chương 4 · Vectơ toạ độ', 'TH'), 'TNKQ · Tích vô hướng & góc',
    'Cho tam giác ABC với A(1; 1), B(2; 3), C(4; 5). Tích vô hướng AB→·AC→ bằng:',
    ['11', '−11', '7', '5'],
    'A', [
      'AB→ = (2 − 1; 3 − 1) = (1; 2); AC→ = (4 − 1; 5 − 1) = (3; 4).',
      'AB→·AC→ = 1·3 + 2·4 = 3 + 8 = 11.',
      'Đáp án **11** → chọn **A**.',
    ], {formula: 'AB→·AC→ = x₁x₂ + y₁y₂', tip: 'Bước 1 luôn viết toạ độ hai vectơ, bước 2 mới nhân và cộng.'}),

  mcq(S('T45', 'Chương 4 · Vectơ', 'VD'), 'TNKQ · Vận dụng toạ độ',
    'Trong mặt phẳng Oxy, cho A(1; 2), B(3; 4), C(m; −1). Giá trị m để ba điểm A, B, C thẳng hàng là:',
    ['m = −2', 'm = 2', 'm = −4', 'm = 4'],
    'A', [
      'AB→ = (2; 2); AC→ = (m − 1; −3).',
      'Ba điểm thẳng hàng ⇔ AB→ cùng phương AC→ ⇔ 2·(−3) − 2·(m − 1) = 0.',
      '−6 − 2m + 2 = 0 → −2m = 4 → m = **−2** → chọn **A**.',
    ], {formula: 'A, B, C thẳng hàng ⇔ AB→ = k·AC→ ⇔ x₁y₂ − x₂y₁ = 0', tip: 'Cùng phương = định thức toạ độ bằng 0.'}),

  tfScene(S('T46', 'Chương 4 · Vectơ', 'TH'), 'Đúng-Sai 2 (a,b) · Đẳng thức vectơ',
    'Cho hình bình hành ABCD tâm O. Xét các khẳng định:',
    [
      'AB→ + AD→ = AC→.',
      'OB→ − OA→ = AB→.',
      'OA→ + OB→ + OC→ + OD→ = 0→.',
      'Nếu M là trung điểm AB thì OM→ = ½(OA→ + OB→).',
    ],
    ['D', 'D', 'D', 'D'], [
      'a) Quy tắc hình bình hành: AB→ + AD→ = AC→ → **Đúng**.',
      'b) OB→ − OA→ = AB→ (hiệu hai vectơ chung gốc O: cuối trừ cuối B − A) → **Đúng**.',
      'c) O là trung điểm AC và BD → OA→ + OC→ = 0→ và OB→ + OD→ = 0→ → tổng bằng 0→ → **Đúng**.',
      'd) O, M lần lượt là trung điểm… M trung điểm AB ⇒ OM→ = ½(OA→ + OB→) (hệ thức trung điểm) → **Đúng**.',
    ], {formula: 'AB→ + AD→ = AC→; OB→ − OA→ = AB→', tip: 'Với hai vectơ chung gốc: tổng → hình bình hành; hiệu → “cuối trừ cuối”.'}),

  tfScene(S('T47', 'Chương 4 · Vectơ', 'VD'), 'Đúng-Sai 2 (c,d) · Biểu diễn vectơ',
    'Cho tam giác ABC, M là trung điểm BC, G là trọng tâm. Xét các khẳng định:',
    [
      'AG→ = (2/3)AM→.',
      'GM→ = −(1/3)AM→.',
      'AB→ + AC→ = 3AG→.',
      'BC→ = 2·(MC→ − MB→).',
    ],
    ['D', 'D', 'D', 'S'], [
      'a) G thuộc AM và AG/AM = 2/3 → AG→ = (2/3)AM→ → **Đúng**.',
      'b) GM→ cùng phương, ngược chiều AM→ và GM = ⅓AM → GM→ = −(1/3)AM→ → **Đúng**.',
      'c) AB→ + AC→ = 2AM→ = 2·(3/2 AG→) = 3AG→ → **Đúng**.',
      'd) MC→ = −MB→ (M trung điểm) → MC→ − MB→ = 2MC→ = BC→ ≠ 2BC→ → **Sai**.',
    ], {formula: 'AG→ = (2/3)AM→; AB→ + AC→ = 3AG→', tip: 'Trọng tâm chia trung tuyến theo tỉ lệ 2:1 tính từ đỉnh.'}),

  tfScene(S('T48', 'Chương 4 · Vectơ toạ độ', 'TH'), 'Đúng-Sai 3 (a,b) · Toạ độ & tích vô hướng',
    'Trong Oxy, cho tam giác ABC với A(1; 1), B(3; 2), C(0; 4). Xét:',
    [
      'Toạ độ của AB→ là (2; 1).',
      'Tích vô hướng AB→·AC→ bằng 1.',
      'Độ dài AB = √5.',
      'Tam giác ABC vuông tại A.',
    ],
    ['D', 'D', 'D', 'S'], [
      'a) AB→ = (3 − 1; 2 − 1) = (2; 1) → **Đúng**.',
      'b) AC→ = (0 − 1; 4 − 1) = (−1; 3) → AB→·AC→ = 2·(−1) + 1·3 = −2 + 3 = 1 → **Đúng**.',
      'c) |AB→| = √(2² + 1²) = √5 → **Đúng**.',
      'd) AB→·AC→ = 1 ≠ 0 → không vuông tại A → **Sai**.',
    ], {formula: 'AB→·AC→ = 0 ⇔ AB ⊥ AC', tip: 'Kiểm tra vuông góc bằng tích vô hướng — nhanh hơn định lí Py-ta-go.'}),

  tfScene(S('T49', 'Chương 4 · Vectơ toạ độ', 'VD'), 'Đúng-Sai 3 (c,d) · Góc – hình bình hành',
    'Trong Oxy, cho A(1; 1), B(3; 2), C(2; 5). Xét các khẳng định:',
    [
      'AB→·AC→ = 6.',
      'cos A ≈ 0,65.',
      'Tồn tại điểm D(0; 4) để ABCD là hình bình hành.',
      'Tam giác ABC cân tại A.',
    ],
    ['D', 'D', 'D', 'S'], [
      'a) AB→ = (2; 1); AC→ = (1; 4) → AB→·AC→ = 2·1 + 1·4 = 6 → **Đúng**.',
      'b) |AB→| = √5; |AC→| = √17 → cos A = 6/(√5·√17) = 6/√85 ≈ 6/9,22 ≈ 0,65 → **Đúng**.',
      'c) ABCD là hình bình hành ⇔ AB→ = DC→ ⇒ D = C − AB→ = (2 − 2; 5 − 1) = (0; 4) → **Đúng**.',
      'd) AB = √5 ≈ 2,24; AC = √17 ≈ 4,12; BC→ = (−1; 3) ⇒ BC = √10 ≈ 3,16 — ba cạnh khác nhau → **Sai**.',
    ], {formula: 'cos A = (AB→·AC→)/(|AB→|·|AC→|); ABCD hbh ⇔ AB→ = DC→', tip: 'Tìm đỉnh thứ tư của hình bình hành bằng toạ độ: D = C − AB→.'}),

  shortQ(S('T50', 'Chương 4 · Vectơ thực tế', 'VD'), 'TLN 4 · Tổng hợp lực',
    'Cho ba lực F₁→ = MA→, F₂→ = MB→, F₃→ = MC→ cùng tác động vào một vật tại M làm vật đứng yên. Biết |F₁→| = |F₂→| = 25 N và góc AMB = 60°. Tính cường độ lực F₃→ (làm tròn đến hàng phần chục).',
    '|F₃→| ≈ 43,3 N',
    [
      'Vật đứng yên ⇔ tổng ba lực bằng 0→ ⇒ F₃→ = −(F₁→ + F₂→) ⇒ |F₃→| = |F₁→ + F₂→|.',
      '|F₁→ + F₂→|^{2} = F₁^{2} + F₂^{2} + 2F₁F₂·cos 60° = 625 + 625 + 2·25·25·½ = 1875.',
      '|F₁→ + F₂→| = √1875 = 25√3 ≈ 43,3 (N).',
      'Vậy |F₃→| ≈ **43,3 N** (hợp lực của hai lực 25 N lệch 60° là 25√3).',
    ], {formula: '|F₁→ + F₂→| = √(F₁² + F₂² + 2F₁F₂ cos α)', tip: 'Vật cân bằng = tổng vectơ lực bằng 0; lực thứ ba ngược hợp lực hai lực kia.'}),

  shortQ(S('T51', 'Chương 4 · Hình học toạ độ', 'VDC'), 'TLN 5 · GTNN biểu thức vectơ',
    'Trong Oxy, cho A(1; −2), B(3; 4). Tìm điểm M thuộc trục Ox sao cho T = MA^{2} + MB^{2} nhỏ nhất. Giá trị nhỏ nhất của T bằng bao nhiêu?',
    'M(2; 0); T_{min} = 22',
    [
      'Gọi I là trung điểm AB → I(2; 1); AB² = (3 − 1)² + (4 + 2)² = 4 + 36 = 40.',
      'Hệ thức trung điểm: MA² + MB² = 2MI² + AB²/2 = 2MI² + 20.',
      'M(x; 0) ∈ Ox: MI² = (x − 2)² + (1 − 0)² = (x − 2)² + 1 → T = 2(x − 2)² + 2 + 20 = 2(x − 2)² + 22.',
      'T nhỏ nhất khi x = 2 → M(2; 0) và T_{min} = **22**.',
    ], {formula: 'MA² + MB² = 2MI² + AB²/2 (I là trung điểm AB)', tip: 'Dùng hệ thức trung điểm để tránh khai triển dài — ra ngay bình phương.'}),

  // ============ CHƯƠNG 5: THỐNG KÊ (TNKQ 9,10,11,12 + Đ/S 4 + TLN 6) ============
  theory(S('T52', 'Chương 5 · Số gần đúng – sai số', 'NB'), 'Lý thuyết', 'SỐ GẦN ĐÚNG & SAI SỐ', [
    '**Số gần đúng:** giá trị xấp xỉ của số thực; sai số tuyệt đối Δ_{a} = |a − ā| (ā là giá trị đúng).',
    '**Độ chính xác d:** nếu Δ_{a} ≤ d thì ā = a ± d; quy tròn đến hàng nào thì độ chính xác d ≤ ½ đơn vị hàng đó.',
    '**Quy tắc làm tròn:** xét chữ số ngay sau hàng quy tròn; ≥ 5 thì cộng 1 vào hàng quy tròn, < 5 thì giữ nguyên.',
    '**Sai số tương đối:** δ_{a} = Δ_{a} / |a| ≤ d / |a| — thường viết dạng phần trăm; sai số tương đối càng nhỏ thì phép đo càng chính xác.',
  ], {formula: 'Δ_{a} = |a − ā| ≤ d; δ_{a} = Δ_{a}/|a|', tip: 'Quy tròn số 12,76 đến hàng phần chục: 12,8; đến hàng đơn vị: 13.'}),

  mcq(S('T53', 'Chương 5 · Số gần đúng – sai số', 'NB'), 'TNKQ 9 · Nhận biết quy tròn',
    'Số quy tròn của số a = 3 197 542 với độ chính xác d = 150 là:',
    ['3 198 000', '3 197 500', '3 200 000', '3 197 000'],
    'A', [
      'Độ chính xác d = 150: ½·100 = 50 < 150 ≤ 500 = ½·1000 → phải quy tròn đến **hàng nghìn**.',
      'Chữ số hàng nghìn là 7; chữ số ngay sau (hàng trăm) là 5 ≥ 5 → cộng thêm 1 vào hàng nghìn: 7 → 8.',
      'Vậy số quy tròn là **3 198 000** → chọn **A**.',
    ], {formula: 'd = 150 ⇒ quy tròn đến hàng nghìn (½·10³ = 500 ≥ d)', tip: 'Ở đúng chữ số 5 thì làm tròn lên: 7 thành 8.'}),

  mcq(S('T54', 'Chương 5 · Số gần đúng – sai số', 'NB'), 'TNKQ 10 · Nhận biết',
    'Cho số gần đúng a = 12,34 với độ chính xác d = 0,02. Sai số tuyệt đối của a không vượt quá:',
    ['0,01', '0,02', '0,03', '0,2'],
    'B', [
      'Theo định nghĩa, độ chính xác d chính là cận trên của sai số tuyệt đối.',
      'Δ_{a} ≤ d = 0,02.',
      'Đáp án **0,02** → chọn **B**.',
    ], {formula: 'Δ_{a} ≤ d', tip: 'Độ chính xác d luôn là “sai số tuyệt đối không vượt quá”.'}),

  mcq(S('T55', 'Chương 5 · Số gần đúng – sai số', 'TH'), 'TNKQ · Sai số tương đối',
    'Một hình vuông có cạnh đo được a = 10 cm với sai số tuyệt đối không quá 0,1 cm. Sai số tương đối của phép đo cạnh không vượt quá:',
    ['1%', '0,1%', '10%', '0,01%'],
    'A', [
      'δ_{a} = Δ_{a} / |a| ≤ 0,1 / 10 = 0,01.',
      'Đổi sang phần trăm: 0,01 = 1%.',
      'Đáp án **1%** → chọn **A**.',
    ], {formula: 'δ_{a} = Δ_{a}/|a| = d/|a|', tip: 'Sai số tương đối = sai số tuyệt đối chia giá trị đo, rồi × 100%.'}),

  theory(S('T56', 'Chương 5 · Số đặc trưng mẫu số liệu', 'NB'), 'Lý thuyết', 'SỐ TRUNG BÌNH – TRUNG VỊ – TỨ PHÂN VỊ – MỐT', [
    '**Số trung bình:** x̄ = (n₁x₁ + n₂x₂ + … + n_{k}x_{k}) / N — nhạy cảm với giá trị bất thường.',
    '**Số trung vị M_{e}:** sắp xếp mẫu tăng dần; N lẻ → giá trị chính giữa (vị trí (N+1)/2); N chẵn → trung bình cộng 2 giá trị giữa.',
    '**Tứ phân vị:** Q₁, Q₂ (= trung vị), Q₃ chia mẫu thành 4 phần bằng nhau; khoảng tứ phân vị Δ_{Q} = Q₃ − Q₁.',
    '**Mốt M_{o}:** giá trị xuất hiện nhiều nhất (có thể có nhiều mốt).',
    '**Ngoại lệ (bất thường):** x < Q₁ − 1,5·Δ_{Q} hoặc x > Q₃ + 1,5·Δ_{Q}.',
  ], {formula: 'Δ_{Q} = Q₃ − Q₁; ngoại lệ: ngoài [Q₁ − 1,5Δ_{Q}; Q₃ + 1,5Δ_{Q}]', tip: 'Luôn SẮP XẾP mẫu trước khi tìm trung vị và tứ phân vị.'}),

  mcq(S('T57', 'Chương 5 · Số đặc trưng mẫu số liệu', 'NB'), 'TNKQ 11 · Nhận biết',
    'Mẫu số liệu: 2; 3; 5; 7; 11; 13. Số trung vị của mẫu là:',
    ['5', '6', '7', '8'],
    'B', [
      'Mẫu đã sắp xếp tăng dần, N = 6 (chẵn).',
      'Hai giá trị chính giữa là vị trí thứ 3 và 4: 5 và 7.',
      'M_{e} = (5 + 7)/2 = **6** → chọn **B**.',
    ], {formula: 'N chẵn: M_{e} = trung bình cộng hai giá trị giữa', tip: 'Đếm N trước: lẻ → 1 giá trị; chẵn → 2 giá trị lai.'}),

  mcq(S('T58', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'TNKQ · Số trung bình',
    'Có 100 học sinh dự thi với bảng tần số: điểm 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 với tần số lần lượt 1, 1, 3, 5, 8, 13, 19, 24, 14, 10, 2. Điểm trung bình là:',
    ['15,21', '15,22', '15,23', '15,25'],
    'C', [
      'Tổng điểm = 9·1 + 10·1 + 11·3 + 12·5 + 13·8 + 14·13 + 15·19 + 16·24 + 17·14 + 18·10 + 19·2.',
      '= 9 + 10 + 33 + 60 + 104 + 182 + 285 + 384 + 238 + 180 + 38 = 1523.',
      'x̄ = 1523 / 100 = **15,23** → chọn **C**.',
    ], {formula: 'x̄ = (Σ n_{i}x_{i}) / N', tip: 'Bảng tần số: nhân điểm × tần số rồi cộng dồn, đừng quên chia N.'}),

  mcq(S('T59', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'TNKQ · Tứ phân vị',
    'Mẫu số liệu: 3; 4; 6; 7; 8; 9; 11; 12. Tứ phân vị Q₁ và Q₃ là:',
    ['Q₁ = 5; Q₃ = 10', 'Q₁ = 4; Q₃ = 11', 'Q₁ = 6; Q₃ = 9', 'Q₁ = 4,5; Q₃ = 10,5'],
    'A', [
      'N = 8 (chẵn). Q₂ = (7 + 8)/2 = 7,5. Nửa dưới: 3; 4; 6; 7 → Q₁ = (4 + 6)/2 = 5.',
      'Nửa trên: 8; 9; 11; 12 → Q₃ = (9 + 11)/2 = 10.',
      'Vậy Q₁ = **5**, Q₃ = **10** → chọn **A**.',
    ], {formula: 'Δ_{Q} = Q₃ − Q₁ = 10 − 5 = 5', tip: 'Với N chẵn, bỏ nửa giữa rồi lấy trung vị từng nửa.'}),

  mcq(S('T60', 'Chương 5 · Số đặc trưng đo độ phân tán', 'NB'), 'TNKQ 12 · Nhận biết',
    'Phát biểu nào sau đây **đúng** về phương sai và độ lệch chuẩn?',
    ['Độ lệch chuẩn là bình phương của phương sai.', 'Phương sai càng lớn thì mẫu số liệu càng phân tán.', 'Phương sai có cùng đơn vị với số liệu gốc.', 'Độ lệch chuẩn luôn âm.'],
    'B', [
      'Phương sai s^{2} = trung bình bình phương độ lệch so với số trung bình.',
      's^{2} càng lớn → các giá trị càng xa x̄ → mức phân tán càng lớn → **B đúng**.',
      'A sai (ngược lại: s = √s^{2}); C sai (đơn vị phương sai là bình phương đơn vị gốc); D sai (s ≥ 0).',
    ], {formula: 's^{2} = (1/N)Σ(x_{i} − x̄)^{2}; s = √s^{2}', tip: 'Phương sai = “độ lệch bình phương”; độ lệch chuẩn = căn của phương sai.'}),

  mcq(S('T61', 'Chương 5 · Số đặc trưng đo độ phân tán', 'TH'), 'TNKQ · Độ lệch chuẩn',
    'Mẫu số liệu: 2; 4; 6; 8; 10. Phương sai (mẫu) của số liệu là:',
    ['6', '8', '10', '4'],
    'B', [
      'x̄ = (2 + 4 + 6 + 8 + 10)/5 = 6.',
      'Độ lệch: −4; −2; 0; 2; 4 → bình phương: 16; 4; 0; 4; 16 → tổng = 40.',
      's^{2} = 40 / 5 = **8** → chọn **B**.',
    ], {formula: 's² = Σ(xᵢ − x̄)² / N', tip: 'Mẫu đối xứng quanh x̄ → cặp độ lệch ±a, bình phương 2a².'}),

  mcq(S('T62', 'Chương 5 · Số đặc trưng đo độ phân tán', 'TH'), 'TNKQ · Phương sai mẫu',
    'Cho mẫu: 2; 9; 9; 8; 10; 9; 9; 11; 9. Phương sai của mẫu số liệu bằng (làm tròn 2 chữ số thập phân):',
    ['5,80', '1,56', '6,53', '4,82'],
    'A', [
      'N = 9; tổng = 2 + 9 + 9 + 8 + 10 + 9 + 9 + 11 + 9 = 76 → x̄ = 76/9 ≈ 8,444.',
      'Σxᵢ² = 4 + 81 + 81 + 64 + 100 + 81 + 81 + 121 + 81 = 694.',
      's² = (Σxᵢ²)/N − x̄² = 694/9 − (76/9)² ≈ 77,111 − 71,309 ≈ **5,80** → chọn **A**.',
    ], {formula: 's² = (Σxᵢ²)/N − x̄²', tip: 'Công thức “trung bình bình phương trừ bình phương trung bình” nhanh hơn tính từng độ lệch.'}),

  tfScene(S('T63', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'Đúng-Sai 4 (a,b) · Khoảng biến thiên – trung vị',
    'Cho mẫu số liệu: 12; 15; 18; 20; 22; 25; 30; 45. Xét các khẳng định:',
    [
      'Khoảng biến thiên R = 33.',
      'Mốt của mẫu là 20.',
      'Số trung vị M_{e} = 21.',
      'Số trung bình x̄ = 23,375.',
    ],
    ['D', 'S', 'D', 'D'], [
      'a) R = giá trị lớn nhất − nhỏ nhất = 45 − 12 = 33 → **Đúng**.',
      'b) Không có giá trị nào lặp lại (tần số đều bằng 1) → mẫu không có mốt → **Sai**.',
      'c) N = 8 chẵn → M_{e} = (20 + 22)/2 = 21 → **Đúng**.',
      'd) Tổng = 12 + 15 + 18 + 20 + 22 + 25 + 30 + 45 = 187 → x̄ = 187/8 = 23,375 → **Đúng**.',
    ], {formula: 'R = x_{max} − x_{min}', tip: 'Mốt chỉ tồn tại khi có giá trị lặp lại nhiều nhất.'}),

  tfScene(S('T64', 'Chương 5 · Số đặc trưng đo độ phân tán', 'VD'), 'Đúng-Sai 4 (c,d) · Tứ phân vị & ngoại lệ',
    'Cho mẫu: 5; 7; 8; 9; 10; 11; 12; 13; 14; 15; 16; 40. Xét:',
    [
      'Q₁ = 8,5 và Q₃ = 14,5.',
      'Khoảng tứ phân vị Δ_{Q} = 6.',
      'Giá trị 40 là giá trị bất thường (ngoại lệ).',
      'Có ngoại lệ nên dùng số trung vị mô tả mẫu thay cho số trung bình.',
    ],
    ['D', 'D', 'D', 'D'], [
      'N = 12. Nửa dưới: 5; 7; 8; 9; 10; 11 → Q₁ = (8 + 9)/2 = 8,5. Nửa trên: 12; 13; 14; 15; 16; 40 → Q₃ = (14 + 15)/2 = 14,5 → a) **Đúng**.',
      'Δ_{Q} = Q₃ − Q₁ = 14,5 − 8,5 = 6 → b) **Đúng**.',
      'Q₃ + 1,5Δ_{Q} = 14,5 + 9 = 23,5 < 40 → 40 nằm ngoài ngưỡng → ngoại lệ → c) **Đúng**.',
      'Số trung bình bị kéo lệch bởi 40 (x̄ ≈ 13,7 trong khi trung vị = 11,5) → dùng trung vị chính xác hơn → d) **Đúng**.',
    ], {formula: 'Ngoại lệ: x > Q₃ + 1,5Δ_{Q} hoặc x < Q₁ − 1,5Δ_{Q}', tip: 'Quy tắc 1,5·Δ_{Q} là chuẩn để phát hiện giá trị bất thường.'}),

  mcq(S('T65', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'TNKQ · Khoảng biến thiên',
    'Cho mẫu số liệu: 4; 6; 7; 9; 12; 15; 18. Khoảng biến thiên R của mẫu là:',
    ['14', '15', '11', '12'],
    'A', [
      'R = giá trị lớn nhất − giá trị nhỏ nhất.',
      '= 18 − 4 = 14.',
      'Đáp án **14** → chọn **A**.',
    ], {formula: 'R = x_{max} − x_{min}', tip: 'Khoảng biến thiên nhạy với ngoại lệ — chỉ dùng khi mẫu “sạch”.'}),

  mcq(S('T66', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'TNKQ · Mốt',
    'Mẫu số liệu: 3; 4; 4; 5; 5; 5; 6; 7; 7. Mốt của mẫu là:',
    ['4 và 7', '5', '6', '5 và 7'],
    'B', [
      'Đếm tần số: 3 (1 lần); 4 (2 lần); 5 (3 lần); 6 (1 lần); 7 (2 lần).',
      'Giá trị xuất hiện nhiều nhất là 5 (3 lần).',
      'Mốt M_{o} = **5** → chọn **B**.',
    ], {formula: 'Mốt = giá trị có tần số lớn nhất', tip: 'Mốt là GIÁ TRỊ, không phải tần số.'}),

  mcq(S('T67', 'Chương 5 · Số đặc trưng mẫu số liệu', 'TH'), 'TNKQ · Số trung bình có tần số',
    'Mẫu số liệu ghép tần số: giá trị 2, 3, 4, 5 với tần số 3, 5, 7, 5. Số trung bình của mẫu là:',
    ['3,65', '3,7', '3,75', '4,0'],
    'B', [
      'Tổng tần số N = 3 + 5 + 7 + 5 = 20.',
      'Tổng có tần số: 2·3 + 3·5 + 4·7 + 5·5 = 6 + 15 + 28 + 25 = 74.',
      'x̄ = 74 / 20 = **3,7** → chọn **B**.',
    ], {formula: 'x̄ = (Σnᵢxᵢ)/N', tip: 'N = tổng tần số, không phải số giá trị khác nhau.'}),

  // ============ CÂU VẬN DỤNG THỰC TẾ BỔ SUNG ============
  mcq(S('T68', 'Chương 1 · Tập hợp', 'VD'), 'TNKQ · Biểu đồ Ven thực tế',
    'Một lớp có 40 học sinh, trong đó 25 em dùng mạng xã hội A, 20 em dùng mạng B, 10 em dùng cả hai. Số em không dùng mạng nào là:',
    ['5', '10', '15', '20'],
    'A', [
      'Số em dùng ít nhất một mạng = 25 + 20 − 10 = 35.',
      'Số em không dùng mạng nào = 40 − 35 = 5.',
      'Đáp án **5** → chọn **A**.',
    ], {formula: '|A ∪ B| = |A| + |B| − |A ∩ B|', tip: '“Dùng cả hai” là phần giao — luôn trừ '.trim() + ' đi một lần.'}),

  mcq(S('T69', 'Chương 2 · Hệ BPT bậc nhất hai ẩn', 'VD'), 'TNKQ · Miền nghiệm và diện tích',
    'Cho hệ {x + y ≤ 4; x ≥ 0; y ≥ 0}. Diện tích miền nghiệm của hệ là:',
    ['4', '8', '16', '6'],
    'B', [
      'Miền nghiệm là tam giác vuông với hai cạnh góc vuông dài 4 và 4 (đỉnh (0;0), (4;0), (0;4)).',
      'S = ½ · 4 · 4 = 8.',
      'Đáp án **8** → chọn **B**.',
    ], {formula: 'S = ½·a·b (tam giác vuông)', tip: 'Đỉnh nằm trên các trục là giao điểm với Ox, Oy.'}),

  mcq(S('T70', 'Chương 3 · Hệ thức lượng trong tam giác', 'TH'), 'TNKQ · Định lí sin tính cạnh',
    'Cho tam giác ABC có góc B = 45°, góc C = 60° và cạnh b = AC = 8. Cạnh c = AB bằng:',
    ['4√6', '8√6/3', '4√3', '16/√3'],
    'A', [
      'Định lí sin: c / sin C = b / sin B → c = b·sin C / sin B.',
      'c = 8·sin 60° / sin 45° = 8·(√3/2) / (√2/2) = 8√3/√2 = 4√6.',
      'Vậy c = **4√6** → chọn **A**.',
    ], {formula: 'c = b·sin C / sin B', tip: 'Cặp cạnh–góc đối diện: lập tỉ số sin trước, nhân chéo sau.'}),

  mcq(S('T71', 'Chương 4 · Vectơ', 'TH'), 'TNKQ · Phân tích vectơ',
    'Cho tam giác ABC, M là trung điểm BC. Biết AB→ = u→, AC→ = v→. Vectơ AM→ theo u→, v→ là:',
    ['u→ + v→', '½u→ + ½v→', '½u→ + v→', '2u→ + 2v→'],
    'B', [
      'M trung điểm BC → AM→ = ½(AB→ + AC→).',
      '= ½u→ + ½v→.',
      'Đáp án **B** → chọn **B**.',
    ], {formula: 'AM→ = ½(AB→ + AC→)', tip: 'Trung điểm → hệ số ½; trọng tâm → hệ số ⅓ (GM→ = ⅓(GA→ + GB→ + GC→)).'}),

  shortQ(S('T72', 'Chương 1 · Tập hợp', 'VD'), 'TLN 1 · Đếm phần tử tập hợp (bài toán thực tế)',
    'Tại một trạm y tế, trong một ngày có 120 bệnh nhân đến khám: 65 người bị sốt, 50 người bị ho, 28 người vừa sốt vừa ho. Hỏi có bao nhiêu bệnh nhân không mắc bất kỳ triệu chứng nào trong hai triệu chứng trên?',
    '33 bệnh nhân',
    [
      'Gọi S = tập bệnh nhân sốt (|S| = 65), H = tập bệnh nhân ho (|H| = 50), S ∩ H = 28.',
      'Số bệnh nhân có ít nhất một triệu chứng: |S ∪ H| = 65 + 50 − 28 = 87.',
      'Số bệnh nhân không mắc triệu chứng nào = 120 − 87 = **33**.',
      'Đáp số: **33 bệnh nhân**.',
    ], {formula: '|S ∪ H| = |S| + |H| − |S ∩ H|; còn lại = Tổng − |S ∪ H|', tip: 'Vẽ biểu đồ Ven 2 vòng tròn là cách chắc chắn nhất.'}),

  mcq(S('T73', 'Chương 3 · Giá trị lượng giác', 'VD'), 'TNKQ · Vận dụng tỉ số lượng giác',
    'Biết tan α = 2 (0° < α < 90°). Giá trị của biểu thức P = (sin α + cos α) / (sin α − cos α) là:',
    ['3', '−3', '1/3', '−1/3'],
    'A', [
      'Chia cả tử và mẫu cho cos α ≠ 0: P = (tan α + 1) / (tan α − 1).',
      'Thay tan α = 2: P = (2 + 1)/(2 − 1) = 3.',
      'Đáp án **3** → chọn **A**.',
    ], {formula: 'Biểu thức đẳng cấp bậc nhất theo sin, cos → chia cho cos α để dùng tan', tip: 'Thấy tan/cot xen vào sin–cos: chia cả tử mẫu cho cos (hoặc sin).'}),

  tfScene(S('T74', 'Chương 3 · Hệ thức lượng trong tam giác', 'VD'), 'Đúng-Sai · Tam giác & hệ thức lượng',
    'Cho tam giác ABC có AB = 4√2, AC = 6 và góc BAC = 45°. D là trung điểm BC, E thuộc AC sao cho AE = (5/6)AC. Xét:',
    [
      'AB→·AC→ = 24.',
      'AD→ = ½AB→ + ½AC→.',
      'BE→ = −AB→ + (5/6)AC→.',
      'AD ⊥ BE.',
    ],
    ['D', 'D', 'D', 'S'], [
      'a) AB→·AC→ = 4√2·6·cos 45° = 24√2·(√2/2) = 24·(2/2)= 24 → **Đúng**.',
      'b) D trung điểm BC → AD→ = ½(AB→ + AC→) → **Đúng**.',
      'c) BE→ = AE→ − AB→ = (5/6)AC→ − AB→ → **Đúng**.',
      'd) AD→·BE→ = ½(AB→ + AC→)·(−AB→ + (5/6)AC→) = ½[−AB² + (5/6)AB→·AC→ − AB→·AC→ + (5/6)AC²] = ½[−32 + 20 − 24 + 30] = −3 ≠ 0 → AD không vuông góc BE → **Sai**.',
    ], {formula: 'AD→·BE→ = 0 ⇔ AD ⊥ BE', tip: 'Kiểm tra vuông góc bằng tích vô hướng sau khi biểu diễn cả hai theo AB→, AC→.'}),
];

export const TOAN: Scene[] = T;
