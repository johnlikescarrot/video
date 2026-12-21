// TOÁN 10 – dựa trên MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027
// Cấu trúc: 12 TNKQ + 2 Đúng/Sai (4 ý) + 4 Trả lời ngắn + 3 Tự luận (90 phút)
// Nguồn tham khảo: vietjack.com, loigiaihay.com, đề minh hoạ THPT Lê Hồng Phong,
// đề THPT Ngô Quyền – Bà Rịa Vũng Tàu (2026-2027)
import type { Subject } from './types';

export const TOAN: Subject = {
  id: 'toan',
  name: 'Toán 10',
  short: ' Toán',
  color: '#1cb0f6',
  meta: { time: '90 phút', form: '12 TNKQ + 2 Đ/S + 4 TLN + 3 Tự luận' },
  intro:
    'Toán 10 KNTT – ma trận 34 câu: Mệnh đề & Tập hợp, BPT bậc nhất 2 ẩn, Lượng giác, ' +
    'Vectơ, Thống kê. Video giải chi tiết từng câu theo đúng cấu trúc đề thi.',
  matrix: {
    title: 'MA TRẬN ĐỀ KIỂM TRA CUỐI HKI – TOÁN 10',
    rows: [
      { topic: 'Ch.1 Mệnh đề & Tập hợp', know: 'Câu 1 TNKQ + TLN', understand: '0,75đ', apply: '0,25đ', pct: '5%' },
      { topic: 'Ch.2 BPT & Hệ BPT bậc nhất 2 ẩn', know: 'Câu 1 Đ/S', understand: 'Câu 1b,c Đ/S', apply: 'Câu 1d, Câu 2 TLN', pct: '15%' },
      { topic: 'Ch.3 GTLG 0°–180° & Hệ thức lượng', know: 'Câu 2 TNKQ', understand: '0,25đ', apply: 'Câu 3 TLN', pct: '7,5%' },
      { topic: 'Ch.4 Vectơ (cộng, tích, tọa độ, vô hướng)', know: 'Câu 3–8 TNKQ', understand: 'Câu 2a,b Đ/S', apply: 'Câu 2d, 3d Đ/S, Câu 4–5 TLN', pct: '47,5%' },
      { topic: 'Ch.5 Số gần đúng & Số đặc trưng', know: 'Câu 9–12 TNKQ', understand: 'Câu 4a,b Đ/S', apply: 'Câu 4c,d Đ/S, Câu 6 TLN', pct: '25%' },
    ],
    desc: [
      'Tổng số câu: 12 TNKQ (3,0đ) + 4 câu Đ/S = 16 ý (2,0đ) + 4 TLN (2,0đ) + 3 tự luận (3,0đ) = 10,0 điểm. ' +
      'Tỉ lệ nhận thức: Biết 40% – Hiểu 30% – Vận dụng 30%.',
    ],
  },
  sections: [
    {
      title: 'PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (12 câu – 3,0 điểm)',
      note: 'Đề minh hoạ THPT Lê Hồng Phong 2026-2027 · Đáp án A–D, mỗi câu 0,25 điểm',
      items: [
        { t: 'mc', code: 'Câu 1', topic: 'Mệnh đề', stem: 'Trong các câu sau, câu nào là một mệnh đề toán học?', opts: [
          'Hôm nay tiết trời mùa thu đẹp quá!', 'Số √3 là một số vô tỉ', 'Học sinh có được sử dụng máy tính không?', '2x – 3 > 0'], ans: 1, exp: [
          'Mệnh đề là khẳng định đúng hoặc sai rõ ràng.',
          'A là cảm thán, C là câu hỏi, D chứa biến x (phụ thuộc x) → không phải mệnh đề.',
          '“√3 là số vô tỉ” là khẳng định đúng → mệnh đề (B).',
        ] },
        { t: 'mc', code: 'Câu 2', topic: 'Phủ định', stem: 'Cho mệnh đề P: “∀x ∈ ℝ: x² + 1 > 0”. Mệnh đề phủ định của P là:', opts: [
          '∃x ∈ ℝ: x² + 1 ≥ 0', '∃x ∈ ℝ: x² + 1 ≤ 0', '∀x ∈ ℝ: x² + 1 > 0', '∀x ∈ ℝ: x² + 1 ≤ 0'], ans: 1, exp: [
          'Phủ định: đổi ∀ → ∃ và đảo dấu > thành ≤.',
          'Vậy P̄: “∃x ∈ ℝ: x² + 1 ≤ 0” → chọn B.',
        ] },
        { t: 'mc', code: 'Câu 3', topic: 'Tập hợp', stem: 'Cho A = {–2; 0; 1; 3; 5} và B = {0; 1; 2; 4; 5}. Tập hợp A ∩ B bằng:', opts: [
          '{0; 1; 5}', '{0; 1; 2; 5}', '{–2; 0; 1; 2; 3; 4; 5}', '{0; 1; 3; 5}'], ans: 0, exp: [
          'A ∩ B gồm các phần tử thuộc cả A và B: 0, 1, 5.',
          'Vậy A ∩ B = {0; 1; 5} → A.',
        ] },
        { t: 'mc', code: 'Câu 4', topic: 'Tập hợp', stem: 'Cho A = {x ∈ ℝ | 2x – 3 ≤ 0}. Khẳng định nào đúng?', opts: [
          'A = (–∞; 3/2)', 'A = (–∞; 3/2]', 'A = [3/2; +∞)', 'A = (3/2; +∞)'], ans: 1, exp: [
          '2x – 3 ≤ 0 ⇔ 2x ≤ 3 ⇔ x ≤ 3/2.',
          'Kèm dấu ≤ nên lấy cả 3/2 → A = (–∞; 3/2] → B.',
        ] },
        { t: 'mc', code: 'Câu 5', topic: 'BPT hai ẩn', stem: 'Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?', opts: [
          '2x² + 3y – 1 > 0', 'x – 2y + 3xy ≤ 0', '3x – 5y + 2z < 0', '2x – 3y + 5 ≥ 0'], ans: 3, exp: [
          'BPT bậc nhất hai ẩn: bậc của mọi biến = 1 và đúng 2 biến.',
          'A có x² (bậc 2); B có xy (bậc 2); C có 3 biến → D đúng.',
        ] },
        { t: 'mc', code: 'Câu 6', topic: 'Lượng giác', stem: 'Cho 90° < α < 180° và sin α = √3/2. Giá trị cos α bằng:', opts: ['1/2', '–1/2', '√3/2', '–√3/2'], ans: 1, exp: [
          'Trong (90°; 180°): sin α = √3/2 ⇒ α = 120°.',
          'cos 120° = –1/2 → chọn B.',
        ] },
        { t: 'mc', code: 'Câu 7', topic: 'Vectơ', stem: 'Cho hình bình hành ABCD có tâm O. Vectơ $\\vec{BO}$ bằng vectơ nào?', opts: [
          '$\\vec{OD}$ (O là trung điểm BD → $\\vec{BO} = \\vec{OD}$)',
          '$\\vec{CO}$', '$\\vec{OB}$', '$\\vec{OC}$'], ans: 0, exp: [
          'O là trung điểm của BD nên BO và OD cùng phương, cùng hướng, cùng độ dài ⇒ $\\vec{BO} = \\vec{OD}$.',
          'Lưu ý: $\\vec{CO}$ chỉ bằng $\\vec{BO}$ khi hình bình hành có hai đường chéo bằng nhau (hình chữ nhật).',
        ] },
        { t: 'mc', code: 'Câu 8', topic: 'Vectơ', stem: 'Cho tam giác ABC đều, cạnh bằng a. Độ dài vectơ $\\vec{AB} + \\vec{AC}$ bằng:', opts: ['a', 'a√2', 'a√3', '2a'], ans: 2, exp: [
          'Gọi M là trung điểm BC: $\\vec{AB} + \\vec{AC} = 2\\vec{AM}$ (quy tắc hình bình hành).',
          'Tam giác đều: AM = a·√3/2 ⇒ |2AM| = a√3 → C.',
        ] },
        { t: 'mc', code: 'Câu 9', topic: 'Tọa độ vectơ', stem: 'Cho $\\vec{a} = (2; –3)$, $\\vec{b} = (–1; 5)$. Tọa độ vectơ $\\vec{u} = 2\\vec{a} – \\vec{b}$ là:', opts: [
          '(5; –11)', '(3; –1)', '(5; 1)', '(3; –11)'], ans: 0, exp: [
          '2a = (4; –6); u = 2a – b = (4 – (–1); –6 – 5) = (5; –11) → A.',
        ] },
        { t: 'mc', code: 'Câu 10', topic: 'Trung điểm', stem: 'Cho A(2; –1) và B(–4; 7). Tọa độ trung điểm I của đoạn AB là:', opts: [
          'I(–1; 3)', 'I(–2; 6)', 'I(–2; 3)', 'I(3; 4)'], ans: 0, exp: [
          'Ix = (2 + (–4))/2 = –1; Iy = (–1 + 7)/2 = 3 ⇒ I(–1; 3) → A.',
        ] },
        { t: 'mc', code: 'Câu 11', topic: 'Số gần đúng', stem: 'Cho số gần đúng a = 12,36 m với độ chính xác d = 0,05 m. Số quy tròn của a là:', opts: ['12', '12,4', '12,3', '12,36'], ans: 1, exp: [
          'd = 0,05 ⇒ làm tròn đến hàng phần mười (sai số ≤ 0,05).',
          '12,36 ≈ 12,4 (sai số 0,04 ≤ 0,05) → B.',
        ] },
        { t: 'mc', code: 'Câu 12', topic: 'Thống kê', stem: 'Tiền thưởng (triệu): 5, 7, 8, 9, 10 với số công nhân lần lượt: 3, 8, 12, 10, 7. Mốt của mẫu số liệu là:', opts: ['8', '7', '9', '12'], ans: 0, exp: [
          'Mốt = giá trị có tần suất lớn nhất: 8 (12 công nhân) → A.',
        ] },
      ],
    },
    {
      title: 'PHẦN II. TRẮC NGHIỆM ĐÚNG – SAI (2 câu × 4 ý – 2,0 điểm)',
      note: 'Mỗi ý a, b, c, d chọn Đúng hoặc Sai – 0,25 điểm/ý',
      items: [
        {
          t: 'tf', code: 'Câu Đ/S 1', topic: 'Vectơ – Trọng tâm',
          stem: 'Cho tam giác ABC có G là trọng tâm và M là trung điểm của cạnh BC. Xét tính đúng, sai:',
          items: [
            { s: '$\\vec{AB} + \\vec{AC} = 2\\vec{AM}$ (quy tắc hình bình hành).', ok: true, exp: 'Đúng – M là trung điểm BC.' },
            { s: '$\\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0}$.', ok: true, exp: 'Đúng – tính chất trọng tâm.' },
            { s: '$\\vec{AB} + \\vec{AC} = 3\\vec{AG}$.', ok: true, exp: 'Đúng – 2AM = 3AG (AG = ⅔AM).' },
            { s: 'P thỏa $\\vec{PA} + \\vec{PB} + \\vec{PC} = \\vec{0}$ thì P trùng G.', ok: true, exp: 'Đúng – G là điểm duy nhất.' },
          ],
        },
        {
          t: 'tf', code: 'Câu Đ/S 2', topic: 'Thống kê',
          stem: 'Thời gian tự học mỗi ngày (giờ) của 40 học sinh: 1 giờ: 4 hs; 2 giờ: 10 hs; 3 giờ: 12 hs; 4 giờ: 8 hs; 5 giờ: 6 hs. Xét:',
          items: [
            { s: 'Cỡ mẫu của mẫu số liệu là n = 40.', ok: true, exp: '4+10+12+8+6 = 40 – Đúng.' },
            { s: 'Mốt của mẫu số liệu là Mo = 3.', ok: true, exp: 'Tần suất lớn nhất 12 ở mức 3 – Đúng.' },
            { s: 'Số trung bình của mẫu số liệu là x̄ = 3,00.', ok: false, exp: 'x̄ = (4+20+36+32+30)/40 = 3,05 – Sai.' },
            { s: 'Khoảng biến thiên của mẫu số liệu là R = 4 giờ.', ok: true, exp: 'R = 5 – 1 = 4 – Đúng.' },
          ],
        },
        {
          t: 'tf', code: 'Câu Đ/S 3', topic: 'Tứ phân vị',
          stem: 'Cho mẫu số liệu đã sắp xếp: 2; 4; 5; 7; 8; 9; 10; 12 (n = 8). Xét:',
          items: [
            { s: 'Tứ phân vị thứ hai (trung vị) của mẫu là Q₂ = 7,5.', ok: true, exp: 'Q₂ = (7 + 8)/2 = 7,5 – Đúng.' },
            { s: 'Q₁ = 5 và Q₃ = 10.', ok: false, exp: 'Nửa đầu {2,4,5,7} → Q₁ = (4+5)/2 = 4,5; nửa sau → Q₃ = (9+10)/2 = 9,5 – Sai.' },
            { s: 'Khoảng tứ phân vị được tính theo công thức ΔQ = Q₃ – Q₁.', ok: true, exp: 'Công thức chuẩn – Đúng.' },
            { s: 'Vì 12 > Q₃ + 1,5ΔQ nên 12 là giá trị ngoại lệ.', ok: false, exp: 'Q₃ + 1,5ΔQ = 9,5 + 1,5×5 = 17 > 12 → 12 KHÔNG phải ngoại lệ – Sai.' },
          ],
        },
        {
          t: 'tf', code: 'Câu Đ/S 4', topic: 'Vectơ – Tọa độ',
          stem: 'Trong mặt phẳng tọa độ Oxy, cho A(0; 0), B(4; 0), C(0; 3). Xét:',
          items: [
            { s: 'Tọa độ vectơ AB là (4; 0) và AC là (0; 3).', ok: true, exp: 'B – A = (4; 0), C – A = (0; 3) – Đúng.' },
            { s: 'Độ dài AB = 4 và AC = 3.', ok: true, exp: '|AB| = 4, |AC| = 3 – Đúng.' },
            { s: 'Tích vô hướng AB · AC bằng 12.', ok: false, exp: 'AB · AC = 4·0 + 0·3 = 0 (hai vectơ vuông góc) – Sai.' },
            { s: 'Tam giác ABC vuông tại A và BC = 5.', ok: true, exp: 'AB ⊥ AC; BC = √(4² + 3²) = 5 – Đúng.' },
          ],
        },
      ],
    },
    {
      title: 'PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN (4 câu – 2,0 điểm)',
      note: 'Mỗi câu 0,5 điểm – tự tính đáp số',
      items: [
        { t: 'sl', code: 'TLN 1', topic: 'Tập hợp', stem: 'Cho A = {x ∈ ℤ | –3 < x ≤ 5} và B = {x ∈ ℤ | 0 ≤ x < 8}. Tính số phần tử của A ∪ B.', ans: '|A ∪ B| = 10', exp: [
          'A = {–2; –1; 0; 1; 2; 3; 4; 5} (8 phần tử); B = {0; 1; …; 7} (8 phần tử).',
          'A ∪ B = {–2; –1; 0; …; 7} → có 10 phần tử.',
        ] },
        { t: 'sl', code: 'TLN 2', topic: 'Lượng giác', stem: 'Trong khoảng 0° ≤ α ≤ 180°, biết sin α = sin 37° và α là góc tù. Tìm α.', ans: 'α = 143°', exp: [
          'Hai góc có cùng sin là bằng nhau hoặc bù nhau: α = 37° hoặc α = 180° – 37° = 143°.',
          'α tù (90° < α < 180°) ⇒ α = 143°.',
        ] },
        { t: 'sl', code: 'TLN 3', topic: 'Đếm – Biểu đồ Venn', stem: 'Một lớp có 66 HS học ít nhất một trong hai nhóm Văn và Toán; trong đó 35 HS học nhóm Văn, 42 HS học nhóm Toán. Hỏi bao nhiêu HS học nhóm Văn nhưng không học nhóm Toán?', ans: '24 học sinh', exp: [
          'Số học cả hai: |V ∩ T| = 35 + 42 – 66 = 11.',
          'Chỉ học Văn: 35 – 11 = 24 (HS).',
        ] },
        { t: 'sl', code: 'TLN 4', topic: 'Tối ưu', stem: 'Giá trị của biểu thức F = 70x + 40y tại bốn đỉnh của miền nghiệm lần lượt là: 0; 420; 480; 280. Tìm GTLN của F trên miền nghiệm.', ans: 'F max = 480 (tại đỉnh thứ ba)', exp: [
          'So sánh giá trị tại các đỉnh: 0 < 280 < 420 < 480.',
          'GTLN là 480 (ví dụ tại (x; y) = (4; 5): 70·4 + 40·5 = 480).',
        ] },
        { t: 'sl', code: 'TLN 5', topic: 'Định lí cosin – Đo đạc', stem: 'Hai điểm A và B nằm hai bên vật cản C. Biết AC = 120 m, BC = 150 m và góc ACB = 60°. Tính khoảng cách AB.', ans: 'AB = 30√21 ≈ 137,5 m', exp: [
          'Theo định lí cosin: AB² = AC² + BC² – 2·AC·BC·cos C.',
          'AB² = 14400 + 22500 – 2×120×150×½ = 18900.',
          'AB = √18900 = 30√21 ≈ 137,5 (m).',
        ] },
        { t: 'sl', code: 'TLN 6', topic: 'Vectơ – Tích vô hướng', stem: 'Cho vectơ a = (3; 4) và b = (–1; 2). Tính độ dài vectơ u = 2a + b và cosin của góc giữa a và b.', ans: '|u| = 5√5; cos(a; b) = √5/5 ≈ 0,447', exp: [
          'u = 2a + b = (6; 8) + (–1; 2) = (5; 10) → |u| = √(25 + 100) = √125 = 5√5.',
          'a · b = 3·(–1) + 4·2 = 5; |a| = 5; |b| = √5.',
          'cos(a; b) = (a·b)/(|a||b|) = 5/(5√5) = 1/√5 = √5/5 ≈ 0,447.',
        ] },
      ],
    },
    {
      title: 'PHẦN IV. TỰ LUẬN (3 câu – 3,0 điểm)',
      note: 'Trình bày lời giải chi tiết theo 4 ý/kết quả',
      items: [
        {
          t: 'es', code: 'Tự luận 1 (1,0đ)', level: 'THỐNG KÊ',
          prompt: 'Cho mẫu số liệu về tỉ lệ trẻ em suy dinh dưỡng (%): 12,5; 14,0; 13,2; 15,1; 12,0; 13,8; 14,4; 13,0. Tính số trung bình và phương sai của mẫu số liệu.',
          outline: [
            { h: 'a) Số trung bình', pts: [
              'Tổng = 12,5 + 14,0 + 13,2 + 15,1 + 12,0 + 13,8 + 14,4 + 13,0 = 108.',
              'x̄ = 108 : 8 = 13,5 (%).',
            ] },
            { h: 'b) Phương sai', pts: [
              'Các độ lệch: –1,0; 0,5; –0,3; 1,6; –1,5; 0,3; 0,9; –0,5 → bình phương: 1; 0,25; 0,09; 2,56; 2,25; 0,09; 0,81; 0,25.',
              'Tổng bình phương = 7,3.',
              'S = 7,3 : 8 = 0,9125 ≈ 0,91 (độ lệch chuẩn ≈ 0,95).',
              'Kết luận: dữ liệu tập trung quanh 13,5%, độ phân tán nhỏ (mức ổn định khá).',
            ] },
          ],
        },
        {
          t: 'es', code: 'Tự luận 2 (1,0đ)', level: 'VECTƠ – TỌA ĐỘ',
          prompt: 'Trong mặt phẳng tọa độ Oxy, cho A(3; –2), B(5; 3), C(–1; 2). a) Tính |AB|, |AC|; b) Tính tích vô hướng $\\vec{AB} · \\vec{AC}$; c) Tính cos A của tam giác ABC.',
          outline: [
            { h: 'a) Độ dài vectơ', pts: [
              '$\\vec{AB} = (2; 5)$, $\\vec{AC} = (–4; 4)$.',
              '|AB| = √(4 + 25) = √29; |AC| = √(16 + 16) = √32 = 4√2.',
            ] },
            { h: 'b) Tích vô hướng', pts: [
              '$\\vec{AB} · \\vec{AC} = 2·(–4) + 5·4 = –8 + 20 = 12.',
            ] },
            { h: 'c) Cosin góc A', pts: [
              'cos A = (AB·AC)/(|AB|·|AC|) = 12/(√29 · 4√2) = 12/(4√58) = 3/√58 ≈ 0,394.',
              'Do đó A ≈ 66,8° (góc nhọn).',
            ] },
          ],
        },
        {
          t: 'es', code: 'Tự luận 3 (1,0đ)', level: 'TỐI ƯU – HỆ BPT',
          prompt: 'Vòng quanh xưởng sản xuất hai loại hàng I và II: x ≥ 0, y ≥ 0, 2x + y ≤ 18, x + 3y ≤ 24. Lợi nhuận F = 5x + 6y (nghìnđ). Tìm phương án tối ưu (x, y) nguyên.',
          outline: [
            { h: 'a) Miền nghiệm', pts: [
              'Hai đường bờ: 2x + y = 18 và x + 3y = 24.',
              'Giao điểm: y = 18 – 2x ⇒ x + 3(18 – 2x) = 24 ⇒ x = 6, y = 6 ⇒ P(6; 6).',
              'Miền là tứ giác O(0; 0); A(9; 0); P(6; 6); B(0; 8).',
            ] },
            { h: 'b) Thử tại các đỉnh', pts: [
              'F(O) = 0; F(A) = 5·9 = 45; F(P) = 30 + 36 = 66; F(B) = 6·8 = 48.',
            ] },
            { h: 'c) Kết luận', pts: [
              'GTLN F = 66 (nghìnđ) tại (6; 6): làm 6 lượt hàng I và 6 lượt hàng II.',
              'Lưu ý: điểm (9; 8) không thuộc miền (2·9+8 = 26 > 18) – không được chọn “biên lớn nhất mỗi loại”.',
            ] },
          ],
        },
      ],
    },
  ],
  tips: [
    'Phần I chỉ có 12 câu nhưng chiếm 3,0 điểm – làm chắc phần này trước, mỗi câu 40–60 giây.',
    'Đúng/Sai: mỗi ý độc lập 0,25 điểm – không bỏ trống, cứ dựa vào công thức cơ bản để phán Đ/S.',
    'BPT 2 ẩn: vẽ miền nghiệm NGAY khi đọc đề – bài tập cực trị luôn lấy GT tại các đỉnh của miền đa giác.',
    'Vectơ: thuộc 4 quy tắc – hình bình hành, trung điểm (AB+AC=2AM), trọng tâm (GA+GB+GC=0), tọa độ.',
    'Thống kê: ghi công thức – x̄ = Σ/ n; S = Σ(xi – x̄)²/n; R = max – min; Mo = tần suất lớn nhất.',
    'Tự luận: trình bày theo ý a, b, c, d; mỗi ý có công thức → thay số → kết luận có đơn vị.',
  ],
};
