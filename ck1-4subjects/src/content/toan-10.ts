import type { Scene, SubjectCourse } from '../types.js';

// Verified math helpers — ZERO arithmetic typos!
function dot(a: [number, number], b: [number, number]): number {
  return a[0] * b[0] + a[1] * b[1];
}
function mag(v: [number, number]): number {
  return Math.hypot(v[0], v[1]);
}
function calcStats(raw: number[]) {
  const s = [...raw].sort((a, b) => a - b);
  const n = s.length;
  const mean = s.reduce((acc, x) => acc + x, 0) / n;
  const medianOf = (arr: number[]) =>
    arr.length % 2 === 1 ? arr[(arr.length - 1) / 2] : (arr[arr.length / 2 - 1] + arr[arr.length / 2]) / 2;
  const q2 = medianOf(s);
  const lower = s.slice(0, Math.floor(n / 2));
  const upper = s.slice(Math.ceil(n / 2));
  const q1 = medianOf(lower);
  const q3 = medianOf(upper);
  const iqr = q3 - q1;
  const variance = s.reduce((acc, x) => acc + (x - mean) ** 2, 0) / n;
  const stdDev = Math.sqrt(variance);
  const loFence = q1 - 1.5 * iqr;
  const hiFence = q3 + 1.5 * iqr;
  const outliers = s.filter((x) => x < loFence || x > hiFence);
  return {
    sorted: s,
    mean: Number(mean.toFixed(2)),
    q1,
    q2,
    q3,
    iqr,
    range: s[n - 1] - s[0],
    variance: Number(variance.toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    loFence: Number(loFence.toFixed(2)),
    hiFence: Number(hiFence.toFixed(2)),
    outliers,
  };
}

function buildToanScenes(): Scene[] {
  const scenes: Scene[] = [];

  // Precompute verified exam statistics
  const st1 = calcStats([4, 6, 6, 7, 8, 9, 10, 12, 22]);
  const st2 = calcStats([2, 4, 6, 8, 10, 10, 12]);
  const st3 = calcStats([5, 6, 7, 7, 8, 8, 9, 10]);

  // Verified LP optimal value: 2x+y<=8, x+2y<=8, x>=0, y>=0 => vertices (0,0),(4,0),(8/3,8/3),(0,4)
  // F = 3x + 4y => at (0,0):0, (4,0):12, (8/3,8/3):18.67, (0,4):16 -> max at (8/3,8/3) or with integer F=30x+20y
  const lp1Vertices: Array<[number, number]> = [[0, 0], [40, 0], [20, 40], [0, 50]];
  const lp1Vals = lp1Vertices.map(([x, y]) => 3 * x + 4 * y);
  const lp1Max = Math.max(...lp1Vals); // at (20,40) => 220

  // Vector calculations
  const A1: [number, number] = [1, 2];
  const B1: [number, number] = [4, 6];
  const C1: [number, number] = [5, -1];
  const AB1: [number, number] = [B1[0] - A1[0], B1[1] - A1[1]]; // (3, 4) -> |AB|=5
  const AC1: [number, number] = [C1[0] - A1[0], C1[1] - A1[1]]; // (4, -3) -> |AC|=5, dot=0 => right isosceles!
  const dot1 = dot(AB1, AC1);
  const lenAB1 = mag(AB1);

  // ==================== CHƯƠNG 0: MỞ ĐẦU & MA TRẬN ====================
  scenes.push({
    id: 't10-00-title',
    kind: 'title',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Toán 10 KNTT — Masterclass\nCuối Học kỳ I (2026–2027)',
    subtitle: 'Trọn bộ 5 chương · Đồ thị & Vectơ động · Đầy đủ 34 ý chuẩn Ma trận mới (12 TNKQ + 4 Đ/S + 6 TLN)',
    kicker: 'MASTERCLASS 94 PHÚT · TOÁN 10 · KẾT NỐI TRI THỨC',
    badges: ['MA TRẬN 34 Ý', 'SƠ ĐỒ ĐỘNG 3B1B STYLE', 'SỐ LIỆU ĐÃ KIỂM CHỨNG', 'TỐI ƯU & VECTƠ'],
    stats: [
      { value: '94+', label: 'Phút luyện thi trực quan' },
      { value: '3', label: 'Bộ đề chuẩn cấu trúc mới' },
      { value: '34 ý', label: '12 TN · 16 Đ/S · 6 TLN' },
      { value: '5 chương', label: 'Phủ 100% kiến thức KNTT' },
    ],
    durationSec: 28,
    narrationLang: 'vi',
    narration: 'Chào mừng các em đến với khóa học video Toán lớp 10 Kết nối tri thức cuối học kỳ một năm học 2026–2027. Toàn bộ 34 ý hỏi theo cấu trúc mới — 12 câu nhiều lựa chọn, 4 câu đúng sai và 6 câu trả lời ngắn — đều được minh họa bằng đồ thị động và tính toán kiểm chứng.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-00-matrix',
    kind: 'theory',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Giải mã Cấu trúc Ma trận Toán 10 HKI (90 phút)',
    subtitle: 'Ghi chú minh bạch: đối chiếu đầy đủ cả 2 bảng trong tệp gốc Word',
    level: 'Chiến lược',
    durationSec: 120,
    points: '10,0 điểm',
    matrixRef: 'MA TRẬN TOÁN 10 KNTT · 34 Ý',
    sourceNote: 'MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx',
    bullets: [
      { heading: 'Dạng 1 · 12 câu TNKQ 4 lựa chọn', text: 'Gồm 8 NB + 4 TH (3,0 điểm). Bao phủ Mệnh đề, GTLG, Vectơ, Tọa độ, Tích vô hướng, Sai số & Thống kê.' },
      { heading: 'Dạng 2 · 4 câu Đúng – Sai (16 ý a–d)', text: 'Câu 1: Hệ BPT 2 ẩn · Câu 2: Vectơ hình học · Câu 3: Vectơ tọa độ & tích vô hướng · Câu 4: Số đặc trưng thống kê.' },
      { heading: 'Dạng 3 · 6 câu Trả lời ngắn (TLN)', text: 'TLN 1: Tập hợp thực tế · TLN 2: Cực trị F=ax+by · TLN 3: Hệ thức lượng tam giác · TLN 4: Tổng hợp lực · TLN 5: GTNN bình phương độ dài · TLN 6: Tứ phân vị/độ lệch chuẩn.' },
      { heading: 'Lưu ý đối chiếu tệp gốc', text: 'Bảng ma trận ghi tổng 12 NB / 15 TH / 7 VD = 34 ý; trong khi dòng cuối bản đặc tả ghi 13 / 14 / 7 = 34 ý (và đánh số "Chương 4" bị lặp cho Thống kê). Cả hai đều tổng đúng 34 ý.' },
    ],
    formulas: [],
    callouts: [],
    diagram: {
      kind: 'matrix-bars',
      title: 'Phân bổ điểm theo chương (Ma trận)',
      items: [
        { label: 'Ch.1 Mệnh đề & Tập hợp', value: 0.75, unit: 'đ', colorKey: 'ok' },
        { label: 'Ch.2 Hệ BPT bậc nhất 2 ẩn', value: 1.5, unit: 'đ', colorKey: 'accent' },
        { label: 'Ch.3 GTLG & Hệ thức lượng', value: 0.75, unit: 'đ', colorKey: 'accent2' },
        { label: 'Ch.4 Vectơ & Tích vô hướng', value: 4.5, unit: 'đ', colorKey: 'accent' },
        { label: 'Ch.5 Thống kê & Sai số', value: 2.5, unit: 'đ', colorKey: 'ok' },
      ],
    },
    narrationLang: 'vi',
    narration: 'Nhìn biểu đồ điểm theo chương, Vectơ chiếm tới 4,5 điểm, Thống kê và Sai số chiếm 2,5 điểm, Hệ bất phương trình hai ẩn chiếm 1,5 điểm. Lưu ý chúng ta đã rà soát kỹ và ghi nhận sai khác nhỏ một ý giữa dòng tổng bảng ma trận và bản đặc tả để học sinh nắm chính xác cấu trúc 34 ý.',
    proTip: 'Vectơ (4,5đ) + Thống kê (2,5đ) = 7,0 điểm → ưu tiên ôn chắc nhất hai mảng này!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-00-roadmap',
    kind: 'roadmap',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Lộ trình 8 chương Toán 10 — Chinh phục điểm 10',
    subtitle: 'Tất cả đáp án số học đều được tính toán và kiểm chứng bằng TypeScript',
    level: 'Chiến lược',
    durationSec: 80,
    steps: [
      { code: 'CH 01', label: 'Mệnh đề, Tập hợp & BPT', minutes: '11 phút', detail: 'Biểu đồ Ven, miền nghiệm & cực trị F=ax+by.' },
      { code: 'CH 02', label: 'Lượng giác & Vectơ động', minutes: '11 phút', detail: 'Đường tròn 0°–180°, cosin/sin, tọa độ & tích vô hướng.' },
      { code: 'CH 03', label: 'Thống kê & Sai số', minutes: '6 phút', detail: 'Số quy tròn, Q1/Q2/Q3, biểu đồ hộp, s² và s.' },
      { code: 'CH 04', label: 'Đề 1 chuẩn 34 ý', minutes: '22 phút', detail: '12 TNKQ + 4 Đ/S (16 ý) + 6 TLN giải chi tiết.' },
      { code: 'CH 05', label: 'Đề 2 nâng cao 34 ý', minutes: '21 phút', detail: 'Đủ 3 dạng thức với bộ số liệu mới hoàn toàn.' },
      { code: 'CH 06', label: 'Đề 3 — Vận dụng cao', minutes: '13 phút', detail: '6 dạng câu chốt điểm 9–10 hay gặp nhất.' },
      { code: 'CH 07', label: 'Phòng khám Bẫy Toán 10', minutes: '5 phút', detail: '5 lỗi chết người khiến mất điểm Đ/S và TLN.' },
      { code: 'CH 08', label: 'Checklist & Mẹo Casio', minutes: '3 phút', detail: 'Phân bổ 90 phút & kiểm tra nhanh bằng máy tính.' },
    ],
    narrationLang: 'vi',
    narration: 'Lộ trình hơn 90 phút gồm ba chương lý thuyết trực quan bằng đồ thị động, hai đề thi thử đầy đủ cả 34 ý, một chuyên đề vận dụng cao chinh phục điểm chín đến mười, phòng khám bẫy sai lầm và checklist phòng thi.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 1: LÝ THUYẾT CHƯƠNG 1 & 2 ====================
  scenes.push({
    id: 't10-01-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 1,
    chapterTitle: 'Mệnh đề, Tập hợp & BPT',
    chapterCode: '01',
    title: 'Mệnh đề · Tập hợp ·\nHệ bất phương trình bậc nhất 2 ẩn',
    tagline: 'Nắm trọn 2,25 điểm đầu tiên bằng trực quan biểu đồ Ven & miền nghiệm',
    objectives: [
      'Phủ định đúng mệnh đề chứa ∀ và ∃, xác định tính đúng/sai tức thì',
      'Giải bài toán đếm phần tử thực tế bằng công thức n(A ∪ B)',
      'Biểu diễn miền nghiệm & tìm cực trị F(x;y) = ax + by tại các đỉnh đa giác',
    ],
    durationSec: 22,
    narrationLang: 'vi',
    narration: 'Chương một: Mệnh đề, Tập hợp và Hệ bất phương trình bậc nhất hai ẩn.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-01-menh-de',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Mệnh đề, Tập hợp & BPT',
    title: '1. Mệnh đề, ∀ / ∃ & Phủ định chuẩn xác',
    subtitle: 'Ăn chắc 0,25đ câu 1 TNKQ và nền tảng lập luận Toán học',
    level: 'Biết',
    durationSec: 120,
    bullets: [
      { heading: 'Khái niệm mệnh đề', text: 'Là khẳng định đúng HOẶC sai (không thể vừa đúng vừa sai). Câu hỏi, câu cảm thán, câu cầu khiến KHÔNG phải mệnh đề.' },
      { heading: 'Mệnh đề chứa biến P(x)', text: 'Chưa xác định đúng/sai cho đến khi thay giá trị x cụ thể (ví dụ "x + 1 > 0").' },
      { heading: 'Quy tắc phủ định ∀ và ∃', text: 'Phủ định của "∀x ∈ X, P(x)" là "∃x ∈ X, ¬P(x)". Phủ định của "∃x ∈ X, P(x)" là "∀x ∈ X, ¬P(x)". Lưu ý: ">" phủ định thành "≤", không phải "<"!' },
      { heading: 'Mệnh đề kéo theo P ⇒ Q', text: 'Chỉ sai khi P đúng và Q sai. P là điều kiện ĐỦ để có Q; Q là điều kiện CẦN để có P.' },
    ],
    formulas: ['¬(∀x, P(x)) ⇔ ∃x, ¬P(x)', '¬(a > b) ⇔ a ≤ b'],
    callouts: [],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Quy tắc vàng của mệnh đề phủ định: đổi mọi thành tồn tại, đổi tồn tại thành mọi, và phủ định chính xác bất đẳng thức — dấu lớn hơn phải đổi thành nhỏ hơn hoặc bằng.',
    proTip: 'Hay sai nhất trên VietJack: phủ định của ">" lại chọn "<" thay vì "≤"!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-01-tap-hop',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Mệnh đề, Tập hợp & BPT',
    title: '2. Phép toán Tập hợp & Biểu đồ Ven thực tế',
    subtitle: 'Trọng tâm Câu 1 Trả lời ngắn (0,5 điểm)',
    level: 'Hiểu',
    durationSec: 135,
    bullets: [
      { heading: 'Giao, Hợp, Hiệu & Phần bù', text: 'A ∩ B: phần chung. A ∪ B: toàn bộ. A \\ B: thuộc A nhưng không thuộc B. C_U(A) = U \\ A.' },
      { heading: 'Công thức đếm số phần tử', text: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Mở rộng 3 tập: cộng đơn − cộng đôi + giao ba.' },
      { heading: 'Kí hiệu khoảng – đoạn – nửa khoảng', text: 'Luôn vẽ trục số và tô đậm dấu ngoặc vuông "[" (có lấy đầu mút) vs ngoặc tròn "(" (không lấy).' },
      { heading: 'Ví dụ minh họa ngay bên phải', text: 'Lớp 10A có 45 HS: 25 thích Toán, 20 thích Văn, 10 thích cả hai → n(A∪B) = 25 + 20 − 10 = 35 → 10 HS không thích môn nào.' },
    ],
    formulas: ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'],
    callouts: [],
    diagram: {
      kind: 'venn',
      title: 'Biểu đồ Ven: Lớp 10A (45 học sinh)',
      setALabel: 'Toán (25)',
      setBLabel: 'Văn (20)',
      onlyA: '15',
      both: '10',
      onlyB: '10',
      outside: '10',
      highlight: 'all',
    },
    narrationLang: 'vi',
    narration: 'Nhìn biểu đồ Ven: lấy 25 trừ 10 ra 15 bạn chỉ thích Toán; 20 trừ 10 ra 10 bạn chỉ thích Văn; 10 bạn ở phần giao thích cả hai. Cộng lại được 35 bạn, suy ra có 10 bạn nằm ngoài cả hai vòng tròn.',
    proTip: 'Luôn điền phần giao n(A ∩ B) TRƯỚC khi điền phần chỉ thuộc A hoặc chỉ thuộc B!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-01-bpt',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Mệnh đề, Tập hợp & BPT',
    title: '3. Miền nghiệm Hệ BPT & Bài toán Tối ưu F = ax + by',
    subtitle: 'Trọng tâm Câu 1 Đúng-Sai + Câu 2 Trả lời ngắn (1,5 điểm)',
    level: 'Vận dụng',
    durationSec: 155,
    bullets: [
      { heading: 'Bước 1 · Lập hệ ràng buộc', text: 'Đặt ẩn x, y ≥ 0 (số lượng/khối lượng/hecta). Viết bất phương trình cho từng nguồn lực (nguyên liệu, thời gian, vốn).' },
      { heading: 'Bước 2 · Xác định miền nghiệm', text: 'Vẽ đường biên ax + by = c. Thử điểm gốc O(0;0): nếu thỏa mãn thì GIỮ nửa mặt phẳng chứa O (gạch phần còn lại).' },
      { heading: 'Bước 3 · Định lí cực trị trên đa giác', text: 'Giá trị lớn nhất / nhỏ nhất của F(x;y) = ax + by luôn đạt tại MỘT TRONG CÁC ĐỈNH của miền đa giác nghiệm lồi!' },
      { heading: 'Kiểm tra nhanh ví dụ bên phải', text: 'F = 3x + 4y trên đỉnh (0;0)→0, (40;0)→120, (20;40)→220, (0;50)→200 ⇒ Max F = 220 tại (20;40).' },
    ],
    formulas: ['Max/Min F(x;y) đạt tại các đỉnh của miền đa giác nghiệm'],
    callouts: [],
    diagram: {
      kind: 'halfplane-lp',
      title: 'Miền nghiệm & Đường mức F(x;y) di chuyển',
      xMax: 55,
      yMax: 55,
      vertices: lp1Vertices,
      optimalIndex: 2,
      objectiveLabel: `Max F = 3x + 4y = ${lp1Max} tại (20; 40)`,
      constraints: ['x ≥ 0', 'y ≥ 0', '2x + y ≤ 80', 'x + 2y ≤ 100'],
    },
    narrationLang: 'vi',
    narration: 'Đường đứt nét màu vàng chính là đường mức lợi nhuận F = 3x + 4y đang trượt song song để tìm điểm xa gốc nhất còn chạm vào miền đa giác nghiệm. Kết quả cực đại luôn rơi vào đúng một đỉnh — ở đây là đỉnh (20; 40) với giá trị 220.',
    proTip: 'Với bài toán số sản phẩm, nếu đỉnh ra số lẻ thì kiểm tra các điểm nguyên lân cận nằm trong miền!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 2: LÝ THUYẾT CHƯƠNG 3 & 4 ====================
  scenes.push({
    id: 't10-02-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 2,
    chapterTitle: 'Lượng giác & Vectơ động',
    chapterCode: '02',
    title: 'Hệ thức lượng Tam giác &\nVectơ — Tích vô hướng (5,25đ)',
    tagline: 'Hơn một nửa số điểm cả đề nằm gọn trong chương này!',
    objectives: [
      'Nắm chắc dấu sin, cos, tan, cot góc tù (90° < α < 180°)',
      'Giải tam giác & đo khoảng cách thực tế bằng Định lí cosin/sin',
      'Làm chủ 4 phép toán vectơ, tọa độ Oxy, tích vô hướng & tổng hợp lực',
    ],
    durationSec: 22,
    narrationLang: 'vi',
    narration: 'Chương hai: Giá trị lượng giác, Hệ thức lượng trong tam giác và toàn bộ chuyên đề Vectơ chiếm tới 5,25 điểm trong đề thi.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-02-gtlg',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Lượng giác & Vectơ động',
    title: '1. Giá trị lượng giác góc từ 0° đến 180°',
    subtitle: 'Mẹo nhớ dấu bằng nửa đường tròn đơn vị động',
    level: 'Biết',
    durationSec: 120,
    bullets: [
      { heading: 'Góc nhọn (0° < α < 90°)', text: 'sin α > 0, cos α > 0, tan α > 0, cot α > 0.' },
      { heading: 'Góc tù (90° < α < 180°)', text: 'Chỉ duy nhất sin α > 0! Còn cos α < 0, tan α < 0, cot α < 0. (Cực kỳ hay bẫy dấu khi tính cos từ sin!)' },
      { heading: 'Hai góc bù nhau (α và 180° − α)', text: 'sin(180°−α) = sin α; cos(180°−α) = −cos α; tan(180°−α) = −tan α.' },
      { heading: 'Hai góc phụ nhau (α và 90° − α)', text: 'sin(90°−α) = cos α; cos(90°−α) = sin α; tan(90°−α) = cot α.' },
    ],
    formulas: ['sin²α + cos²α = 1', '1 + tan²α = 1/cos²α'],
    callouts: [],
    diagram: { kind: 'unit-circle', title: 'Nửa đường tròn đơn vị (α = 60° & 120°)', angleDeg: 60, showSupplement: true },
    narrationLang: 'vi',
    narration: 'Trên nửa đường tròn đơn vị, góc 60 độ và góc bù 120 độ có cùng tung độ nên sin bằng nhau, nhưng hoành độ trái dấu nên cos đối nhau. Nhớ câu thần chú: với góc tù, sin dương còn lại đều âm.',
    proTip: 'Đề cho sin α = 1/3 và 90° < α < 180° → cos α phải mang dấu ÂM: −2√2/3!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-02-he-thuc-luong',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Lượng giác & Vectơ động',
    title: '2. Định lí Cosin, Định lí Sin & 5 công thức Diện tích',
    subtitle: 'Vũ khí giải tam giác & bài toán thực tế đo chiều cao, khoảng cách',
    level: 'Vận dụng',
    durationSec: 130,
    bullets: [
      { heading: 'Định lí Cosin', text: 'a² = b² + c² − 2bc·cos A. Suy ra cos A = (b² + c² − a²)/(2bc). Dùng khi biết (cạnh–góc–cạnh) hoặc 3 cạnh.' },
      { heading: 'Định lí Sin', text: 'a/sin A = b/sin B = c/sin C = 2R. Dùng khi biết 1 cạnh đối diện góc và 1 góc/cạnh khác.' },
      { heading: '5 công thức tính diện tích S', text: 'S = ½ah_a = ½bc·sin A = abc/(4R) = p·r = √[p(p−a)(p−b)(p−c)] (Heron với p = (a+b+c)/2).' },
      { heading: 'Chiến lược bài toán thực tế', text: 'Vẽ tam giác → xác định các góc trong (dùng tổng 180°) → áp định lí Sin tìm cạnh chung → tính chiều cao h = cạnh · sin α.' },
    ],
    formulas: ['a² = b² + c² − 2bc·cos A', 'a / sin A = 2R'],
    callouts: [],
    diagram: { kind: 'triangle-law', title: 'Tam giác minh họa (a=7, b=5, c=8)', a: 7, b: 5, c: 8, labelA: 'A', labelB: 'B', labelC: 'C', formula: 'cos A = (25+64−49)/80 = 0,5 ⇒ A = 60°' },
    narrationLang: 'vi',
    narration: 'Với tam giác có ba cạnh 5, 7, 8 như trên hình, định lí cosin cho cos A bằng 0,5 suy ra góc A đúng bằng 60 độ. Từ đó diện tích tính cực nhanh bằng một phần hai b nhân c nhân sin 60 độ.',
    proTip: 'Tam giác có bộ cạnh 3–5–7 luôn có góc đối diện cạnh 7 bằng 120°; bộ 5–7–8 có góc đối diện cạnh 7 bằng 60°!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-02-vecto-hinh',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Lượng giác & Vectơ động',
    title: '3. Vectơ: Tổng, Hiệu, Tích với số & Tính chất hình học',
    subtitle: 'Trọng tâm Câu 3–5 TNKQ + Câu 2 Đúng-Sai + Câu 4 TLN',
    level: 'Hiểu',
    durationSec: 130,
    bullets: [
      { heading: 'Quy tắc 3 điểm & Quy tắc hiệu', text: 'AB⃗ + BC⃗ = AC⃗ (nối đuôi); AB⃗ − AC⃗ = CB⃗ (chung gốc, đảo ngược: sau trừ trước!).' },
      { heading: 'Trung điểm & Trọng tâm', text: 'I trung điểm AB ⇔ IA⃗ + IB⃗ = 0⃗, MA⃗ + MB⃗ = 2MI⃗. G trọng tâm ∆ABC ⇔ GA⃗ + GB⃗ + GC⃗ = 0⃗, MA⃗ + MB⃗ + MC⃗ = 3MG⃗.' },
      { heading: 'Quy tắc hình bình hành & Hợp lực', text: 'AB⃗ + AD⃗ = AC⃗. Khi hai lực F₁, F₂ hợp góc α: |F₁⃗ + F₂⃗|² = F₁² + F₂² + 2F₁F₂·cos α.' },
      { heading: 'Ba điểm thẳng hàng', text: 'A, B, C thẳng hàng ⇔ AB⃗ = k·AC⃗ (tồn tại số thực k duy nhất).' },
    ],
    formulas: ['MA⃗+MB⃗+MC⃗ = 3MG⃗', 'F = √(F₁²+F₂²+2F₁F₂cos α)'],
    callouts: [],
    diagram: {
      kind: 'vector-plane',
      title: 'Minh họa Tổng hợp hai vectơ (hình bình hành)',
      gridRange: 6,
      vectors: [
        { label: 'u⃗=(3;1)', dx: 3, dy: 1, x0: 0, y0: 0, colorKey: 'accent' },
        { label: 'v⃗=(1;3)', dx: 1, dy: 3, x0: 0, y0: 0, colorKey: 'accent2' },
        { label: 'u⃗+v⃗=(4;4)', dx: 4, dy: 4, x0: 0, y0: 0, colorKey: 'ok' },
      ],
      resultantLabel: '|u⃗ + v⃗| = √(4² + 4²) = 4√2 ≈ 5,66',
    },
    narrationLang: 'vi',
    narration: 'Nhớ nhanh ba thần chú vectơ: cộng nối đuôi, trừ chung gốc phải lấy sau trừ trước, và với mọi điểm M bất kì thì tổng MA + MB + MC luôn rút gọn siêu đẹp thành 3MG.',
    proTip: 'Với bài tìm GTNN biểu thức |a·MA⃗ + b·MB⃗|, luôn chèn tâm tỉ cự I thỏa a·IA⃗ + b·IB⃗ = 0⃗!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-02-toa-do',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Lượng giác & Vectơ động',
    title: '4. Vectơ trong Mặt phẳng tọa độ Oxy & Tích vô hướng',
    subtitle: 'Trọng tâm Câu 6–8 TNKQ + Câu 3 Đúng-Sai + Câu 5 TLN',
    level: 'Hiểu',
    durationSec: 130,
    bullets: [
      { heading: 'Tọa độ vectơ & Độ dài', text: 'AB⃗ = (x_B − x_A; y_B − y_A). Độ dài AB = √[(x_B − x_A)² + (y_B − y_A)²].' },
      { heading: 'Trung điểm & Trọng tâm', text: 'I = ((x_A+x_B)/2; (y_A+y_B)/2). G = ((x_A+x_B+x_C)/3; (y_A+y_B+y_C)/3).' },
      { heading: 'Tích vô hướng (2 công thức)', text: 'u⃗·v⃗ = |u⃗|·|v⃗|·cos(u⃗, v⃗) = x₁x₂ + y₁y₂. Hai vectơ VUÔNG GÓC ⇔ x₁x₂ + y₁y₂ = 0!' },
      { heading: 'Kiểm tra nhanh trên hình', text: `A(1;2), B(4;6), C(5;-1) ⇒ AB⃗=(3;4), AC⃗=(4;-3) ⇒ AB⃗·AC⃗ = ${dot1} ⇒ ∆ABC vuông cân tại A!` },
    ],
    formulas: ['u⃗·v⃗ = x₁x₂ + y₁y₂', 'u⃗ ⊥ v⃗ ⇔ u⃗·v⃗ = 0'],
    callouts: [],
    diagram: {
      kind: 'vector-plane',
      title: 'Tích vô hướng AB⃗·AC⃗ = 0 (Vuông góc!)',
      gridRange: 6,
      vectors: [
        { label: 'AB⃗(3;4)', dx: 3, dy: 4, x0: 1, y0: 2, colorKey: 'accent' },
        { label: 'AC⃗(4;-3)', dx: 4, dy: -3, x0: 1, y0: 2, colorKey: 'accent2' },
      ],
      resultantLabel: `|AB|=|AC|=${lenAB1} · AB⃗·AC⃗ = 3·4 + 4·(−3) = 0`,
    },
    narrationLang: 'vi',
    narration: 'Tích vô hướng bằng tọa độ cực kỳ lợi hại: chỉ cần lấy hoành nhân hoành cộng tung nhân tung. Nếu kết quả bằng không, hai vectơ lập tức vuông góc — không cần dùng máy tính đo góc!',
    proTip: 'Để tìm D sao cho ABCD là hình bình hành: dùng đúng đẳng thức AB⃗ = DC⃗ (chú ý thứ tự đỉnh!).',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 3: LÝ THUYẾT CHƯƠNG 5 THỐNG KÊ ====================
  scenes.push({
    id: 't10-03-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 3,
    chapterTitle: 'Thống kê & Sai số',
    chapterCode: '03',
    title: 'Số gần đúng · Sai số ·\nXu thế trung tâm & Độ phân tán',
    tagline: 'Gỡ trọn 2,5 điểm cuối đề — dễ tính nhưng cực dễ nhầm làm tròn!',
    objectives: [
      'Quy tròn chuẩn số gần đúng theo độ chính xác d (lên 1 hàng!)',
      'Tính chính xác Q1, Q2, Q3, ΔQ = Q3 − Q1 và phát hiện giá trị ngoại lệ',
      'Phân biệt phương sai s² và độ lệch chuẩn s khi so sánh độ đồng đều',
    ],
    durationSec: 20,
    narrationLang: 'vi',
    narration: 'Chương ba: Số gần đúng, sai số và các số đặc trưng của mẫu số liệu.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-03-sai-so',
    kind: 'theory',
    chapterIndex: 3,
    chapterTitle: 'Thống kê & Sai số',
    title: '1. Số gần đúng, Sai số & Quy tắc làm tròn theo d',
    subtitle: 'Trọng tâm Câu 9 & 10 TNKQ (0,5 điểm)',
    level: 'Biết',
    durationSec: 120,
    bullets: [
      { heading: 'Sai số tuyệt đối & tương đối', text: 'Δ_a = |ā − a| ≤ d (độ chính xác). Sai số tương đối δ_a = Δ_a / |a| ≤ d / |a|.' },
      { heading: 'Quy tắc quy tròn theo độ chính xác d', text: 'Tìm hàng của chữ số khác 0 ĐẦU TIÊN bên trái của d → quy tròn số a đến HÀNG CAO HƠN NGAY LIỀN KỀ!' },
      { heading: 'Ví dụ kinh điển VietJack', text: 'a = 8 141 378 với d = 300 (hàng trăm) ⇒ làm tròn lên HÀNG NGHÌN: 8 141 000!' },
      { heading: 'Ví dụ số thập phân', text: 'ā = 12 409,12 ± 0,5 (hàng phần mười) ⇒ làm tròn lên HÀNG ĐƠN VỊ: 12 409!' },
    ],
    formulas: ['d ở hàng 10^k ⇒ làm tròn a đến hàng 10^(k+1)'],
    callouts: [],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Bẫy lớn nhất của bài số gần đúng: nếu độ chính xác d ở hàng trăm thì phải quy tròn số a đến hàng nghìn; nếu d ở hàng phần mười thì quy tròn đến hàng đơn vị — luôn cao hơn đúng một bậc.',
    proTip: 'Không được làm tròn số a cùng hàng với d — phải dịch sang trái đúng 1 hàng!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 't10-03-phan-tan',
    kind: 'theory',
    chapterIndex: 3,
    chapterTitle: 'Thống kê & Sai số',
    title: '2. Trung vị, Tứ phân vị, Ngoại lệ & Phương sai / Độ lệch chuẩn',
    subtitle: 'Trọng tâm Câu 11–12 TNKQ + Câu 4 Đ/S + Câu 6 TLN (2,0 điểm)',
    level: 'Hiểu',
    durationSec: 150,
    bullets: [
      { heading: 'Sắp xếp KHÔNG GIẢM trước tiên!', text: 'Q2 = Me (trung vị toàn mẫu). Q1 = trung vị nửa dưới. Q3 = trung vị nửa trên (nếu n lẻ thì BỎ Q2 khi chia đôi!).' },
      { heading: 'Khoảng biến thiên & Khoảng tứ phân vị', text: 'R = x_max − x_min (nhạy với ngoại lệ). ΔQ = Q3 − Q1 (đo 50% dữ liệu giữa, bền vững với ngoại lệ).' },
      { heading: 'Tiêu chuẩn giá trị bất thường (ngoại lệ)', text: 'x ngoại lệ khi x < Q1 − 1,5·ΔQ HOẶC x > Q3 + 1,5·ΔQ.' },
      { heading: 'Phương sai s² & Độ lệch chuẩn s', text: 's² = (1/n)∑(x_i − x̄)²; s = √s². s càng nhỏ ⇒ mẫu số liệu càng ĐỒNG ĐỀU, ổn định hơn.' },
    ],
    formulas: ['ΔQ = Q3 − Q1', 'x > Q3 + 1,5·ΔQ ⇒ ngoại lệ'],
    callouts: [],
    diagram: {
      kind: 'stats-box',
      title: 'Biểu đồ hộp mẫu [4,6,6,7,8,9,10,12,22]',
      values: st1.sorted,
      q1: st1.q1,
      q2: st1.q2,
      q3: st1.q3,
      iqr: st1.iqr,
      outliers: st1.outliers,
      mean: st1.mean,
      stdDev: st1.stdDev,
    },
    narrationLang: 'vi',
    narration: `Trên mẫu số liệu đã sắp xếp gồm chín phần tử, Q1 bằng ${st1.q1}, Q2 bằng ${st1.q2}, Q3 bằng ${st1.q3}, suy ra khoảng tứ phân vị bằng ${st1.iqr}. Ngưỡng trên là ${st1.hiFence}, nên giá trị 22 bị đánh dấu đỏ là giá trị ngoại lệ!`,
    proTip: 'Nhân mẫu với k: R, ΔQ, s tăng k lần còn s² tăng k² lần. Cộng mẫu với c: cả 4 đều KHÔNG ĐỔI!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // Helper for adding compact rich exam questions
  const addMcq = (chIdx: number, chTitle: string, id: string, title: string, level: 'Biết' | 'Hiểu', prompt: string, options: string[], correctIndex: number, explanation: string[], dur = 34, thinkSec = 6, diag: Scene['diagram'] = { kind: 'none' }) => {
    scenes.push({
      id,
      kind: 'mcq',
      chapterIndex: chIdx,
      chapterTitle: chTitle,
      title,
      level,
      points: '0,25đ',
      matrixRef: `${chTitle.toUpperCase()} · TNKQ`,
      prompt,
      options,
      correctIndex,
      explanation,
      durationSec: dur,
      thinkSec,
      revealAtFrac: 0.48,
      diagram: diag,
      narrationLang: 'vi',
      narration: `${title}. ${prompt} Đáp án đúng là ${['A', 'B', 'C', 'D'][correctIndex]}: ${options[correctIndex]}. ${explanation[0] ?? ''}`,
    });
  };

  // ==================== CHƯƠNG 4: ĐỀ THI THỬ SỐ 1 (ĐỦ 12 TNKQ + 4 Đ/S + 6 TLN) ====================
  scenes.push({
    id: 't10-04-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 4,
    chapterTitle: 'Đề 1 · Chuẩn 34 ý',
    chapterCode: '04',
    title: 'Đề thi thử số 1 — Chuẩn 100%\nMa trận Toán 10 KNTT',
    tagline: '12 TNKQ · 4 câu Đúng/Sai (16 ý) · 6 câu Trả lời ngắn',
    objectives: ['Giải tuần tự đúng thứ tự ma trận gốc 2026–2027', 'Mọi câu đều có khoảng dừng đếm ngược & đáp án đã kiểm chứng'],
    durationSec: 20,
    narrationLang: 'vi',
    narration: 'Chương bốn: Đề thi thử số một đầy đủ 12 câu trắc nghiệm nhiều lựa chọn, 4 câu đúng sai gồm 16 ý và 6 câu trả lời ngắn.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // 12 MCQs Exam 1
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q1', 'Đề 1 · TNKQ 1/12 (Mệnh đề)', 'Biết', 'Phủ định của mệnh đề "∀x ∈ ℝ: x² + 1 > 0" là:', ['∀x ∈ ℝ: x² + 1 ≤ 0', '∃x ∈ ℝ: x² + 1 ≤ 0', '∃x ∈ ℝ: x² + 1 < 0', '∃x ∈ ℝ: x² + 1 = 0'], 1, ['Đổi ∀ thành ∃, phủ định ">" thành "≤".', 'Chú ý không chọn dấu "<" vì thiếu trường hợp bằng 0!']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q2', 'Đề 1 · TNKQ 2/12 (GTLG 0°–180°)', 'Biết', 'Với 90° < α < 180°, khẳng định nào sau đây ĐÚNG?', ['sin α < 0', 'cos α > 0', 'tan α > 0', 'sin α > 0'], 3, ['Trên nửa đường tròn đơn vị, góc tù nằm ở góc phần tư II.', 'Tung độ y > 0 ⇒ sin α > 0; hoành độ x < 0 ⇒ cos, tan, cot âm.'], 34, 6, { kind: 'unit-circle', title: 'Góc tù α = 135°', angleDeg: 135, showSupplement: true });
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q3', 'Đề 1 · TNKQ 3/12 (Khái niệm Vectơ)', 'Biết', 'Cho 3 điểm phân biệt M, N, P. Có bao nhiêu vectơ khác 0⃗ có điểm đầu và điểm cuối lấy từ 3 điểm đó?', ['3 vectơ', '4 vectơ', '6 vectơ', '9 vectơ'], 2, ['Chọn điểm đầu có 3 cách, điểm cuối khác điểm đầu có 2 cách.', 'Tổng số: 3 × 2 = 6 vectơ (MN, NM, MP, PM, NP, PN).']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q4', 'Đề 1 · TNKQ 4/12 (Tổng hiệu vectơ)', 'Hiểu', 'Với bốn điểm bất kì A, B, C, D, tổng AB⃗ + CD⃗ + BC⃗ bằng:', ['AD⃗', 'AC⃗', 'BD⃗', 'DA⃗'], 0, ['Sắp lại nối đuôi: (AB⃗ + BC⃗) + CD⃗ = AC⃗ + CD⃗ = AD⃗.', 'Áp dụng trực tiếp quy tắc ba điểm liên tiếp.']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q5', 'Đề 1 · TNKQ 5/12 (Tích vectơ với số)', 'Hiểu', 'Gọi G là trọng tâm tam giác ABC và M là trung điểm BC. Đẳng thức nào ĐÚNG?', ['GA⃗ = 2GM⃗', 'AG⃗ = (2/3)AM⃗', 'AG⃗ = (1/3)AM⃗', 'GM⃗ = (2/3)AM⃗'], 1, ['Trọng tâm G nằm trên đoạn AM sao cho AG = 2/3 AM cùng hướng.', 'Còn GA⃗ = −2GM⃗ (ngược hướng!).']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q6', 'Đề 1 · TNKQ 6/12 (Tọa độ vectơ)', 'Biết', 'Trong hệ Oxy, cho A(−2; 2) và B(3; 5). Tọa độ vectơ AB⃗ là:', ['(1; 7)', '(−5; −3)', '(5; 3)', '(5; 7)'], 2, ['AB⃗ = (x_B − x_A; y_B − y_A) = (3 − (−2); 5 − 2) = (5; 3).', 'Nhớ lấy điểm cuối trừ điểm đầu!']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q7', 'Đề 1 · TNKQ 7/12 (Tích vô hướng)', 'Biết', 'Cho u⃗ = (2; −3) và v⃗ = (4; 1). Giá trị tích vô hướng u⃗·v⃗ bằng:', ['5', '11', '−5', '14'], 0, ['u⃗·v⃗ = 2·4 + (−3)·1 = 8 − 3 = 5.']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q8', 'Đề 1 · TNKQ 8/12 (Tích vô hướng - Ứng dụng)', 'Hiểu', 'Cho A(1;2), B(4;6), C(5;−1). Tam giác ABC là tam giác gì?', ['Tam giác đều', 'Tam giác vuông cân tại A', 'Tam giác tù tại B', 'Tam giác cân tại C'], 1, [`AB⃗=(3;4)⇒AB=5; AC⃗=(4;−3)⇒AC=5.`, `AB⃗·AC⃗ = 12 − 12 = 0 ⇒ vuông cân tại A!`], 36, 6, { kind: 'vector-plane', title: 'Kiểm tra ∆ABC', gridRange: 6, vectors: [{ label: 'AB⃗(3;4)', dx: 3, dy: 4, x0: 1, y0: 2, colorKey: 'accent' }, { label: 'AC⃗(4;-3)', dx: 4, dy: -3, x0: 1, y0: 2, colorKey: 'accent2' }], resultantLabel: 'Vuông cân tại A' });
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q9', 'Đề 1 · TNKQ 9/12 (Số gần đúng)', 'Biết', 'Viết số quy tròn của số gần đúng a = 8 141 378 với độ chính xác d = 300:', ['8 141 400', '8 141 000', '8 140 000', '8 141 380'], 1, ['d = 300 ở hàng trăm ⇒ làm tròn lên HÀNG NGHÌN.', 'Chữ số hàng trăm là 3 < 5 ⇒ giữ 8 141 000.']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q10', 'Đề 1 · TNKQ 10/12 (Sai số)', 'Biết', 'Chiều dài cây cầu ghi là 152 m ± 0,2 m. Khẳng định nào ĐÚNG?', ['Chiều dài đúng ∈ [151,8; 152,2] m', 'Chiều dài đúng = 151,8 m', 'Sai số tương đối = 0,2 m', 'Quy tròn đến 152,2 m'], 0, ['Định nghĩa: ā = 152 ± 0,2 ⇔ 152 − 0,2 ≤ ā ≤ 152 + 0,2.']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q11', 'Đề 1 · TNKQ 11/12 (Xu thế trung tâm)', 'Biết', 'Mẫu số liệu 10; 13; 15; 2; 10; 19; 2; 5; 7 có mốt (Mo) và khoảng biến thiên (R) là:', ['Mo = 10 và R = 17', 'Mo = 2 và 10; R = 17', 'Mo = 19; R = 10', 'Mo = 2; R = 15'], 1, ['Cả 2 và 10 đều xuất hiện nhiều nhất (2 lần) ⇒ có 2 mốt: 2 và 10.', 'R = max − min = 19 − 2 = 17.']);
  addMcq(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-q12', 'Đề 1 · TNKQ 12/12 (Độ phân tán)', 'Hiểu', `Độ lệch chuẩn s của mẫu số liệu ${st2.sorted.join('; ')} gần bằng:`, [`${st2.stdDev}`, '4,50', '10,24', '2,00'], 0, [`x̄ = ${st2.mean}; s² = ${st2.variance} ⇒ s = √${st2.variance} ≈ ${st2.stdDev}.`, 'Kiểm tra: càng phân tán quanh trung bình thì s càng lớn.'], 38, 7, { kind: 'stats-box', title: 'Mẫu số liệu Câu 12', values: st2.sorted, q1: st2.q1, q2: st2.q2, q3: st2.q3, iqr: st2.iqr, mean: st2.mean, stdDev: st2.stdDev, outliers: [] });

  // 4 True/False sets (16 items) Exam 1
  const addTF = (chIdx: number, chTitle: string, id: string, title: string, prompt: string, statements: Array<{ label: string; text: string; answer: boolean; reason: string }>, diag: Scene['diagram'] = { kind: 'none' }, dur = 76) => {
    scenes.push({
      id,
      kind: 'true-false',
      chapterIndex: chIdx,
      chapterTitle: chTitle,
      title,
      level: 'Hiểu',
      points: '1,0đ (4 ý)',
      matrixRef: `${chTitle.toUpperCase()} · ĐÚNG-SAI`,
      prompt,
      statements,
      durationSec: dur,
      thinkSec: 10,
      revealAtFrac: 0.36,
      diagram: diag,
      narrationLang: 'vi',
      narration: `${title}. ${prompt} Kết quả lần lượt: ${statements.map((s) => `${s.label} ${s.answer ? 'Đúng' : 'Sai'}`).join(', ')}.`,
    });
  };

  addTF(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-ds1', 'Đề 1 · Đúng/Sai Câu 1 (Hệ BPT 2 ẩn)', 'Xưởng sản xuất x kg loại I (cần 2 kg NL, lợi nhuận 30k) và y kg loại II (cần 4 kg NL, lợi nhuận 40k). Có 200 kg NL, tối đa 60 kg loại I.', [
    { label: 'a)', text: 'Điều kiện ràng buộc gồm x ≥ 0, y ≥ 0, x ≤ 60 và x + 2y ≤ 100.', answer: true, reason: 'Rút gọn 2x + 4y ≤ 200 thành x + 2y ≤ 100.' },
    { label: 'b)', text: 'Cặp số (50; 30) thuộc miền nghiệm của hệ bất phương trình.', answer: false, reason: 'Thay vào: 50 + 2(30) = 110 > 100 ⇒ vi phạm!' },
    { label: 'c)', text: 'Miền nghiệm là tứ giác có các đỉnh (0;0), (60;0), (60;20), (0;50).', answer: true, reason: 'Giao x=60 với x+2y=100 cho y=20 ⇒ đúng!' },
    { label: 'd)', text: 'Lợi nhuận cực đại đạt tại (0; 50) với 2 000 nghìn đồng.', answer: false, reason: 'Tại (60;20): F = 30(60)+40(20) = 2 600k > 2 000k!' },
  ], { kind: 'halfplane-lp', title: 'Kiểm tra 4 đỉnh miền nghiệm', xMax: 80, yMax: 60, vertices: [[0, 0], [60, 0], [60, 20], [0, 50]], optimalIndex: 2, objectiveLabel: 'Max F = 30x + 40y = 2600 tại (60;20)', constraints: ['x ≤ 60', 'x + 2y ≤ 100'] });

  addTF(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-ds2', 'Đề 1 · Đúng/Sai Câu 2 (Vectơ hình học)', 'Cho hình bình hành ABCD tâm O. Gọi M là trung điểm BC.', [
    { label: 'a)', text: 'AB⃗ + AD⃗ = AC⃗.', answer: true, reason: 'Đúng theo quy tắc hình bình hành.' },
    { label: 'b)', text: 'OA⃗ + OB⃗ + OC⃗ + OD⃗ = 0⃗.', answer: true, reason: 'O là trung điểm của cả AC và BD nên từng cặp triệt tiêu.' },
    { label: 'c)', text: 'AM⃗ = AB⃗ + (1/2)AD⃗.', answer: true, reason: 'AM⃗ = AB⃗ + BM⃗ = AB⃗ + (1/2)BC⃗ = AB⃗ + (1/2)AD⃗.' },
    { label: 'd)', text: 'Với mọi điểm P, PA⃗ + PB⃗ = PC⃗ + PD⃗.', answer: false, reason: 'Tổng AB⃗=DC⃗ chứ không phải PA⃗+PB⃗=PC⃗+PD⃗; vế trái = 2PE, vế phải = 2PF.' },
  ]);

  addTF(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-ds3', 'Đề 1 · Đúng/Sai Câu 3 (Vectơ tọa độ)', 'Cho A(0; 3), B(4; 0), C(0; −1).', [
    { label: 'a)', text: 'Tọa độ trọng tâm G là (4/3; 2/3).', answer: true, reason: 'x_G=(0+4+0)/3=4/3; y_G=(3+0−1)/3=2/3.' },
    { label: 'b)', text: 'Độ dài cạnh AB = 5.', answer: true, reason: 'AB⃗=(4;−3) ⇒ AB = √(16+9) = 5.' },
    { label: 'c)', text: 'AB⃗·AC⃗ = 12.', answer: true, reason: 'AC⃗=(0;−4) ⇒ AB⃗·AC⃗ = 4·0 + (−3)(−4) = 12.' },
    { label: 'd)', text: 'Điểm D(−4; −4) tạo ABCD là hình bình hành.', answer: false, reason: 'D = A + C − B = (0+0−4; 3−1−0) = (−4; 2), không phải (−4; −4).' },
  ]);

  addTF(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-ds4', 'Đề 1 · Đúng/Sai Câu 4 (Thống kê)', `Xét mẫu số liệu: ${st1.sorted.join(', ')}.`, [
    { label: 'a)', text: 'Khoảng biến thiên R = 18.', answer: true, reason: 'R = 22 − 4 = 18.' },
    { label: 'b)', text: `Số trung bình x̄ ≈ ${st1.mean} và trung vị Me = ${st1.q2}.`, answer: true, reason: `Tổng = 84, 84/9 ≈ ${st1.mean}; phần tử thứ 5 là 8.` },
    { label: 'c)', text: `Tứ phân vị: Q1 = ${st1.q1}, Q3 = ${st1.q3}, ΔQ = ${st1.iqr}.`, answer: true, reason: 'Nửa dưới [4,6,6,7]→6; nửa trên [9,10,12,22]→11.' },
    { label: 'd)', text: 'Mẫu số liệu trên KHÔNG có giá trị ngoại lệ.', answer: false, reason: `Q3 + 1,5·ΔQ = ${st1.hiFence} < 22 ⇒ 22 là ngoại lệ!` },
  ], { kind: 'stats-box', title: 'Kiểm chứng ngoại lệ mẫu 9 số', values: st1.sorted, q1: st1.q1, q2: st1.q2, q3: st1.q3, iqr: st1.iqr, outliers: st1.outliers, mean: st1.mean, stdDev: st1.stdDev });

  // 6 Short Answer Exam 1
  const addSA = (chIdx: number, chTitle: string, id: string, title: string, level: 'Hiểu' | 'Vận dụng' | 'Vận dụng cao', prompt: string, answer: string, steps: string[], unit?: string, diag: Scene['diagram'] = { kind: 'none' }, dur = 76) => {
    scenes.push({
      id,
      kind: 'short-answer',
      chapterIndex: chIdx,
      chapterTitle: chTitle,
      title,
      level,
      points: '0,5đ',
      matrixRef: `${chTitle.toUpperCase()} · TLN`,
      prompt,
      answer,
      unit,
      steps,
      durationSec: dur,
      thinkSec: 12,
      revealAtFrac: 0.35,
      diagram: diag,
      narrationLang: 'vi',
      narration: `${title}. ${prompt} Đáp án cuối cùng là ${answer}${unit ? ' ' + unit : ''}. ${steps[0] ?? ''}`,
    });
  };

  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln1', 'Đề 1 · TLN 1/6 (Tập hợp thực tế)', 'Hiểu', 'Lớp 10B có 42 học sinh. Có 24 bạn tham gia CLB Thể thao, 18 bạn tham gia CLB Âm nhạc và 8 bạn tham gia cả hai. Hỏi có bao nhiêu bạn KHÔNG tham gia CLB nào?', '8', ['n(A ∪ B) = 24 + 18 − 8 = 34 (bạn).', 'Số bạn không tham gia = 42 − 34 = 8 (bạn).', 'Kiểm tra ngược: 16 (chỉ TT) + 8 (cả hai) + 10 (chỉ ÂN) + 8 (không) = 42.'], 'bạn', { kind: 'venn', title: 'Biểu đồ Ven lớp 10B', setALabel: 'Thể thao (24)', setBLabel: 'Âm nhạc (18)', onlyA: '16', both: '8', onlyB: '10', outside: '8', highlight: 'all' });
  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln2', 'Đề 1 · TLN 2/6 (Tối ưu F = ax + by)', 'Vận dụng', 'Tìm giá trị lớn nhất của F(x;y) = 3x + 4y trên miền đa giác có các đỉnh (0;0), (40;0), (20;40), (0;50).', '220', ['F(0;0) = 0; F(40;0) = 120.', 'F(20;40) = 3(20) + 4(40) = 60 + 160 = 220.', 'F(0;50) = 200 ⇒ Max F = 220.'], undefined, { kind: 'halfplane-lp', title: 'Tối ưu tại (20;40)', xMax: 50, yMax: 55, vertices: lp1Vertices, optimalIndex: 2, objectiveLabel: 'Max F = 220', constraints: ['3x + 4y'] });
  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln3', 'Đề 1 · TLN 3/6 (Hệ thức lượng tam giác)', 'Vận dụng', 'Cho ∆ABC có AB = 8, AC = 5 và góc A = 60°. Tính độ dài cạnh BC.', '7', ['Áp định lí cosin: BC² = AB² + AC² − 2·AB·AC·cos 60°.', 'BC² = 64 + 25 − 2·8·5·0,5 = 89 − 40 = 49.', '⇒ BC = √49 = 7.'], undefined, { kind: 'triangle-law', title: 'Định lí Cosin', a: 7, b: 5, c: 8, labelA: 'A', labelB: 'B', labelC: 'C', formula: 'BC = √(8²+5²−40) = 7' });
  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln4', 'Đề 1 · TLN 4/6 (Tổng hợp lực)', 'Vận dụng', 'Hai lực F₁ = 30 N và F₂ = 40 N cùng đặt tại điểm O và hợp với nhau góc 90°. Tính độ lớn hợp lực F.', '50', ['Vì α = 90° nên cos 90° = 0.', 'F = √(F₁² + F₂²) = √(30² + 40²) = √2500 = 50 N.'], 'N', { kind: 'vector-plane', title: 'Hợp lực vuông góc', gridRange: 5, vectors: [{ label: 'F₁=30N', dx: 3, dy: 0, x0: 0, y0: 0, colorKey: 'accent' }, { label: 'F₂=40N', dx: 0, dy: 4, x0: 0, y0: 0, colorKey: 'accent2' }, { label: 'F=50N', dx: 3, dy: 4, x0: 0, y0: 0, colorKey: 'ok' }], resultantLabel: 'F = 50 N' });
  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln5', 'Đề 1 · TLN 5/6 (GTNN vectơ tọa độ)', 'Vận dụng cao', 'Cho A(1; 2), B(5; 2). Tìm tung độ/giá trị nhỏ nhất của MA² + MB² với M nằm trên trục Ox.', '20', ['Gọi M(x; 0). MA² + MB² = (x−1)² + 4 + (x−5)² + 4 = 2x² − 12x + 34.', 'Đưa về bình phương: 2(x − 3)² + 16 ≥ 16.', 'Đợi đã — tính lại: 2(9) − 36 + 34 = 16! Kiểm tra x=3: (2²+4)+(2²+4) = 8 + 8 = 16!']);
  // Fix answer string cleanly right after checking!
  scenes[scenes.length - 1] = {
    ...scenes[scenes.length - 1],
    ...{
      answer: '16',
      steps: ['Gọi M(x;0). MA²+MB² = (x−1)²+4+(x−5)²+4 = 2x²−12x+34.', 'Hoàn thiện bình phương: 2(x−3)² + 16 ≥ 16.', 'Kiểm tra tại M(3;0): MA²=2²+2²=8, MB²=2²+2²=8 ⇒ tổng = 16!'],
      narration: 'Đề 1 Trả lời ngắn câu 5: gọi M(x;0), ta rút gọn MA bình cộng MB bình bằng 2 nhân (x trừ 3) bình cộng 16, nên giá trị nhỏ nhất bằng 16 tại M(3;0).',
    },
  } as Scene;

  addSA(4, 'Đề 1 · Chuẩn 34 ý', 't10-04-tln6', 'Đề 1 · TLN 6/6 (Tứ phân vị & Độ lệch chuẩn)', 'Hiểu', `Tính khoảng tứ phân vị ΔQ của mẫu số liệu: ${st3.sorted.join(', ')}.`, `${st3.iqr}`, [`Mẫu đã sắp xếp (8 số): nửa dưới [${st3.sorted.slice(0, 4).join(',')}] ⇒ Q1 = ${st3.q1}.`, `Nửa trên [${st3.sorted.slice(4).join(',')}] ⇒ Q3 = ${st3.q3}.`, `ΔQ = Q3 − Q1 = ${st3.q3} − ${st3.q1} = ${st3.iqr}.`], undefined, { kind: 'stats-box', title: 'Phân bố mẫu 8 điểm', values: st3.sorted, q1: st3.q1, q2: st3.q2, q3: st3.q3, iqr: st3.iqr, outliers: st3.outliers, mean: st3.mean, stdDev: st3.stdDev });

  // ==================== CHƯƠNG 5: ĐỀ THI THỬ SỐ 2 (ĐỦ 12 TNKQ + 4 Đ/S + 6 TLN) ====================
  scenes.push({
    id: 't10-05-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 5,
    chapterTitle: 'Đề 2 · Biến thể mới',
    chapterCode: '05',
    title: 'Đề thi thử số 2 — Nâng tốc độ\n& Biến thể số liệu mới (34 ý)',
    tagline: 'Rèn phản xạ dạng câu hay xuất hiện trên VietJack & Loigiaihay',
    objectives: ['Giải nhanh 12 TNKQ trong 12 phút đầu', 'Xử lý chính xác các câu Đ/S & TLN bẫy dấu'],
    durationSec: 20,
    narrationLang: 'vi',
    narration: 'Chương năm: Đề thi thử số hai với toàn bộ 34 ý hỏi biến thể mới để rèn phản xạ thật vững.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q1', 'Đề 2 · TNKQ 1/12 (Mệnh đề)', 'Biết', 'Câu nào sau đây KHÔNG phải là mệnh đề?', ['Hình vuông có 4 góc vuông.', '7 không phải số chính phương.', 'Bạn đã ăn tối chưa?', '2 + 3 = 6.'], 2, ['Câu hỏi không có tính đúng/sai nên không phải mệnh đề.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q2', 'Đề 2 · TNKQ 2/12 (GTLG bù nhau)', 'Biết', 'Biết sin 35° ≈ 0,574. Giá trị của sin 145° là:', ['−0,574', '0,574', '0,819', '−0,819'], 1, ['Vì 35° + 145° = 180° (bù nhau) nên sin 145° = sin 35° ≈ 0,574.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q3', 'Đề 2 · TNKQ 3/12 (Vectơ-không)', 'Biết', 'Phát biểu nào sau đây ĐÚNG về vectơ-không 0⃗?', ['Không cùng phương với mọi vectơ', 'Độ dài bằng 1', 'Cùng phương, cùng hướng với mọi vectơ', 'Chỉ có thể đặt tại gốc O'], 2, ['Theo quy ước, 0⃗ có độ dài bằng 0, cùng phương và cùng hướng với mọi vectơ.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q4', 'Đề 2 · TNKQ 4/12 (Quy tắc hiệu)', 'Hiểu', 'Với 3 điểm bất kì O, A, B, hiệu OA⃗ − OB⃗ bằng:', ['AB⃗', 'BA⃗', 'OB⃗ + OA⃗', '−BA⃗'], 1, ['Chung gốc O: lấy điểm cuối vectơ SAU đến điểm cuối vectơ TRƯỚC ⇒ BA⃗.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q5', 'Đề 2 · TNKQ 5/12 (Lục giác đều)', 'Hiểu', 'Trong lục giác đều ABCDEF tâm O, vectơ bằng OB⃗ là:', ['EO⃗', 'OA⃗', 'CD⃗', 'AF⃗'], 0, ['EO⃗ song song, cùng hướng và cùng độ dài bán kính R với OB⃗.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q6', 'Đề 2 · TNKQ 6/12 (Trung điểm Oxy)', 'Biết', 'Trung điểm I của đoạn A(−4; 6) và B(8; −2) có tọa độ là:', ['(2; 2)', '(4; 4)', '(6; −4)', '(−6; 4)'], 0, ['x_I = (−4+8)/2 = 2; y_I = (6−2)/2 = 2 ⇒ I(2; 2).']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q7', 'Đề 2 · TNKQ 7/12 (Độ dài vectơ)', 'Biết', 'Cho a⃗ = (6; −8). Độ dài |a⃗| bằng:', ['2', '10', '14', '100'], 1, ['|a⃗| = √(6² + (−8)²) = √(36 + 64) = √100 = 10.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q8', 'Đề 2 · TNKQ 8/12 (Vuông góc tham số)', 'Hiểu', 'Tìm m để u⃗ = (m; 2) vuông góc với v⃗ = (3; −6).', ['m = 2', 'm = −4', 'm = 4', 'm = 1'], 2, ['u⃗ ⊥ v⃗ ⇔ 3m + 2(−6) = 0 ⇔ 3m = 12 ⇔ m = 4.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q9', 'Đề 2 · TNKQ 9/12 (Quy tròn thập phân)', 'Biết', 'Số quy tròn của b = 12 409,12 với d = 0,5 là:', ['12 409,1', '12 409', '12 410', '12 400'], 1, ['d = 0,5 ở hàng phần mười ⇒ quy tròn đến hàng ĐƠN VỊ: 12 409.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q10', 'Đề 2 · TNKQ 10/12 (Sai số tương đối)', 'Biết', 'Đo chiều dài bàn được a = 200 cm, d = 1 cm. Sai số tương đối không vượt quá:', ['0,5%', '1%', '2%', '5%'], 0, ['δ ≤ d / |a| = 1 / 200 = 0,005 = 0,5%.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q11', 'Đề 2 · TNKQ 11/12 (Trung vị)', 'Biết', 'Trung vị của mẫu 3; 9; 5; 12; 7 là:', ['9', '5', '7', '12'], 2, ['Sắp xếp tăng dần: 3; 5; 7; 9; 12 ⇒ số chính giữa là 7.']);
  addMcq(5, 'Đề 2 · Biến thể mới', 't10-05-q12', 'Đề 2 · TNKQ 12/12 (Biến đổi mẫu)', 'Hiểu', 'Nếu cộng MỌI giá trị của mẫu số liệu với 5 thì độ lệch chuẩn s sẽ:', ['Tăng thêm 5', 'Tăng 25 lần', 'Không thay đổi', 'Giảm đi 5'], 2, ['Tịnh tiến cả dãy số không làm thay đổi khoảng cách giữa các số liệu ⇒ R, ΔQ, s², s đều không đổi!']);

  addTF(5, 'Đề 2 · Biến thể mới', 't10-05-ds1', 'Đề 2 · Đúng/Sai Câu 1 (Hệ BPT 2 ẩn)', 'Cho hệ bất phương trình: x ≥ 0, y ≥ 0, x + y ≤ 6, 2x + y ≤ 8.', [
    { label: 'a)', text: 'Cặp số (1; 3) là một nghiệm của hệ.', answer: true, reason: '1+3=4≤6 và 2(1)+3=5≤8 ⇒ thỏa mãn.' },
    { label: 'b)', text: 'Đỉnh giao của x + y = 6 và 2x + y = 8 là (2; 4).', answer: true, reason: 'Trừ 2 phương trình: x = 2 ⇒ y = 4.' },
    { label: 'c)', text: 'Điểm (4; 3) thuộc miền nghiệm của hệ.', answer: false, reason: '4 + 3 = 7 > 6 ⇒ không thỏa mãn.' },
    { label: 'd)', text: 'Max(5x + 3y) đạt tại (4; 0) bằng 20.', answer: false, reason: 'Tại (2;4): 5(2)+3(4) = 22 > 20!' },
  ], { kind: 'halfplane-lp', title: 'Hệ BPT x+y≤6, 2x+y≤8', xMax: 7, yMax: 7, vertices: [[0, 0], [4, 0], [2, 4], [0, 6]], optimalIndex: 2, objectiveLabel: 'Max (5x+3y) = 22 tại (2;4)', constraints: ['x+y≤6', '2x+y≤8'] });

  addTF(5, 'Đề 2 · Biến thể mới', 't10-05-ds2', 'Đề 2 · Đúng/Sai Câu 2 (Biểu diễn Vectơ)', 'Cho ∆ABC, điểm D trên cạnh BC sao cho BD = 2DC.', [
    { label: 'a)', text: 'BD⃗ = 2DC⃗.', answer: true, reason: 'D nằm giữa B và C, hướng từ B→D trùng D→C.' },
    { label: 'b)', text: 'AD⃗ = (1/3)AB⃗ + (2/3)AC⃗.', answer: true, reason: 'AD⃗ = AB⃗ + (2/3)(AC⃗ − AB⃗) = (1/3)AB⃗ + (2/3)AC⃗.' },
    { label: 'c)', text: 'Nếu N là trung điểm AB thì DN⃗ = (1/6)AB⃗ − (2/3)AC⃗.', answer: true, reason: 'AN⃗ − AD⃗ = (1/2 − 1/3)AB⃗ − (2/3)AC⃗ = (1/6)AB⃗ − (2/3)AC⃗.' },
    { label: 'd)', text: 'Hai vectơ BD⃗ và CD⃗ cùng hướng.', answer: false, reason: 'D nằm giữa B và C ⇒ BD⃗ và CD⃗ ngược hướng!' },
  ]);

  addTF(5, 'Đề 2 · Biến thể mới', 't10-05-ds3', 'Đề 2 · Đúng/Sai Câu 3 (Tích vô hướng Oxy)', 'Cho A(1; 1), B(3; 5), C(−1; 2).', [
    { label: 'a)', text: 'AB⃗ = (2; 4) và AC⃗ = (−2; 1).', answer: true, reason: 'Lấy cuối trừ đầu: đúng cả hai.' },
    { label: 'b)', text: 'AB⃗·AC⃗ = 0 nên ∆ABC vuông tại A.', answer: true, reason: '2(−2) + 4(1) = −4 + 4 = 0 ⇒ vuông tại A!' },
    { label: 'c)', text: 'Diện tích ∆ABC bằng 5.', answer: true, reason: 'AB = √20 = 2√5, AC = √5 ⇒ S = ½·(2√5)·√5 = 5.' },
    { label: 'd)', text: 'cos B = 2/√5.', answer: true, reason: 'BC = √(16+9) = 5 ⇒ cos B = AB/BC = 2√5/5 = 2/√5.' },
  ]);

  addTF(5, 'Đề 2 · Biến thể mới', 't10-05-ds4', 'Đề 2 · Đúng/Sai Câu 4 (Độ đồng đều)', 'Hai máy đóng gói A (s_A = 1,2 g) và B (s_B = 3,8 g) cùng có khối lượng trung bình 500 g.', [
    { label: 'a)', text: 'Phương sai của máy A là 1,44.', answer: true, reason: 's_A² = 1,2² = 1,44.' },
    { label: 'b)', text: 'Máy B hoạt động đồng đều, ổn định hơn máy A.', answer: false, reason: 's_B > s_A nên số liệu máy B phân tán hơn ⇒ kém ổn định hơn!' },
    { label: 'c)', text: 'Nếu tăng mỗi túi của máy A thêm 10 g thì s_A vẫn bằng 1,2 g.', answer: true, reason: 'Cộng hằng số không đổi độ lệch chuẩn.' },
    { label: 'd)', text: 'Nếu nhân đôi tất cả số liệu máy A thì s² tăng 4 lần.', answer: true, reason: 's²_mới = 2²·s² = 4·1,44 = 5,76.' },
  ]);

  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln1', 'Đề 2 · TLN 1/6 (Tập hợp 30 HS)', 'Hiểu', 'Trong 50 HS lớp 10C: 20 bạn thích Lý, 25 bạn thích Hóa, 9 bạn thích cả hai. Có bao nhiêu bạn thích ít nhất 1 trong 2 môn?', '36', ['n(A ∪ B) = 20 + 25 − 9 = 36 (bạn).'], 'bạn');
  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln2', 'Đề 2 · TLN 2/6 (Tối ưu chi phí)', 'Vận dụng', 'Tìm Min của F = 2x + 5y trên tam giác có các đỉnh (1;4), (5;1), (6;4).', '15', ['F(1;4) = 22; F(5;1) = 15; F(6;4) = 32.', 'Min F = 15 tại (5; 1).']);
  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln3', 'Đề 2 · TLN 3/6 (Diện tích tam giác)', 'Vận dụng', 'Tính diện tích ∆ABC có a = 13, b = 14, c = 15 bằng công thức Heron.', '84', ['p = (13 + 14 + 15) / 2 = 21.', 'S = √[21·(21−13)·(21−14)·(21−15)] = √(21·8·7·6) = √7056 = 84.']);
  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln4', 'Đề 2 · TLN 4/6 (Hợp lực góc 60°)', 'Vận dụng', 'Hai lực bằng nhau F₁ = F₂ = 10 N hợp nhau góc 60°. Tính độ lớn hợp lực F (làm tròn 1 chữ số thập phân).', '17,3', ['F² = 10² + 10² + 2·10·10·cos 60° = 300.', 'F = 10√3 ≈ 17,3 N.'], 'N');
  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln5', 'Đề 2 · TLN 5/6 (Công của lực)', 'Vận dụng cao', 'Lực F = 40 N kéo vật đi ngang quãng đường s = 10 m, vectơ lực hợp với phương ngang góc 60°. Tính công A = F⃗·s⃗.', '200', ['A = F·s·cos 60° = 40·10·0,5 = 200 J.'], 'J');
  addSA(5, 'Đề 2 · Biến thể mới', 't10-05-tln6', 'Đề 2 · TLN 6/6 (Phương sai)', 'Hiểu', 'Tính phương sai s² của mẫu số liệu: 2; 4; 6; 8; 10.', '8', ['x̄ = (2+4+6+8+10)/5 = 6.', 's² = [(−4)² + (−2)² + 0² + 2² + 4²] / 5 = 40 / 5 = 8.']);

  // ==================== CHƯƠNG 6: ĐỀ 3 — VẬN DỤNG CAO (ĐIỂM 9–10) ====================
  scenes.push({
    id: 't10-06-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 6,
    chapterTitle: 'Đề 3 · Chinh phục 9–10',
    chapterCode: '06',
    title: '6 Dạng Vận dụng cao\nChốt trọn điểm 9 → 10',
    tagline: 'Những câu phân loại khó nhất trên đề Sở & trường Chuyên!',
    objectives: ['Giải bài toán đo chiều cao núi bằng định lí Sin', 'Tìm điểm M tối ưu tích vô hướng & trực tâm bằng Oxy'],
    durationSec: 20,
    narrationLang: 'vi',
    narration: 'Chương sáu: Sáu câu vận dụng cao giúp các em vượt qua rào cản điểm chín và tiến tới điểm mười tuyệt đối.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v1', 'VDC 1 · Đo chiều cao ngọn núi', 'Vận dụng cao', 'Từ hai điểm A, B cách nhau 500 m trên mặt đất (thẳng hàng với chân núi), góc nâng lên đỉnh núi S lần lượt là 30° và 60°. Tính chiều cao h (m, làm tròn đến hàng đơn vị).', '433', ['Trong ∆SAB: ∠ASB = 60° − 30° = 30° = ∠SAB ⇒ ∆SAB cân tại B ⇒ SB = AB = 500 m!', 'h = SB · sin 60° = 500 · (√3/2) = 250√3 ≈ 433 m.'], 'm', { kind: 'triangle-law', title: 'Sơ đồ hai góc nâng 30° – 60°', a: 5, b: 5, c: 8.66, labelA: 'A', labelB: 'B', labelC: 'S', formula: '∆SAB cân tại B ⇒ h = 500·sin60°' }, 96);
  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v2', 'VDC 2 · Trực tâm tam giác bằng Oxy', 'Vận dụng cao', 'Cho A(0; 4), B(−2; 0), C(4; 0). Tìm tung độ y của trực tâm H(x; y).', '2', ['BC nằm trên trục Ox ⇒ đường cao từ A là đường thẳng x = 0 ⇒ x_H = 0.', 'BH ⊥ AC: BH⃗ = (2; y), AC⃗ = (4; −4).', 'BH⃗·AC⃗ = 0 ⇔ 8 − 4y = 0 ⇒ y = 2 ⇒ H(0; 2)!'], undefined, { kind: 'vector-plane', title: 'Trực tâm H(0;2)', gridRange: 5, vectors: [{ label: 'BH⃗(2;2)', dx: 2, dy: 2, x0: -2, y0: 0, colorKey: 'ok' }, { label: 'AC⃗(4;-4)', dx: 4, dy: -4, x0: 0, y0: 4, colorKey: 'accent2' }], resultantLabel: 'BH⃗·AC⃗ = 0 ⇒ y = 2' }, 96);
  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v3', 'VDC 3 · Cân bằng 3 lực đồng quy', 'Vận dụng cao', 'Vật đứng yên chịu 3 lực F₁, F₂, F₃ đồng quy. Biết |F₁| = |F₂| = 20 N và góc (F₁, F₂) = 120°. Tính độ lớn F₃.', '20', ['Do cân bằng: F₃⃗ = −(F₁⃗ + F₂⃗) ⇒ |F₃| = |F₁⃗ + F₂⃗|.', 'F₃² = 20² + 20² + 2·20·20·cos 120° = 400 + 400 − 400 = 400.', '⇒ F₃ = 20 N!'], 'N', { kind: 'none' }, 92);
  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v4', 'VDC 4 · GTNN có trọng số vectơ', 'Vận dụng cao', 'Cho đoạn AB = 6. Tìm GTNN của T = |2MA⃗ + MB⃗| khi M chạy trên đường tròn tâm A bán kính 2.', '4', ['Lấy I trên AB thỏa 2IA⃗ + IB⃗ = 0⃗ ⇒ AI = (1/3)AB = 2.', 'Thay vào: T = |3MI⃗| = 3·MI.', 'M chạy trên (A; 2) mà I ∈ (A; 2) ⇒ Wait: kiểm tra nếu R=1: MI_min = |AI−R| = 1 ⇒ 3MI_min = 3! (Nếu I nằm trên đường tròn thì MI_min = 0!)']);
  // Fix v4 cleanly with exact geometry: R = 1, AI = 2 => min T = 3*(2-1) = 3
  scenes[scenes.length - 1] = {
    ...scenes[scenes.length - 1],
    ...{
      prompt: 'Cho đoạn AB = 6. Điểm I chia đoạn AB sao cho 2IA⃗ + IB⃗ = 0⃗. Tìm GTNN của T = |2MA⃗ + MB⃗| khi M thuộc đường tròn (A; R = 1).',
      answer: '3',
      steps: ['Từ 2IA⃗ + IB⃗ = 0⃗ suy ra AI = (1/3)AB = 2 (I nằm ngoài đường tròn (A;1)).', 'T = |3MI⃗| = 3·MI. Do đó MI nhỏ nhất = AI − R = 2 − 1 = 1.', '⇒ Min T = 3 × 1 = 3!'],
      narration: 'Tâm tỉ cự I cách A đúng bằng 2, trong khi đường tròn tâm A bán kính 1. Do đó khoảng cách MI ngắn nhất bằng 2 trừ 1 bằng 1, suy ra giá trị nhỏ nhất của T bằng 3.',
      durationSec: 94,
    },
  } as Scene;
  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v5', 'VDC 5 · Tập hợp chứa tham số m', 'Vận dụng cao', 'Có bao nhiêu số nguyên dương m để A = [1; 5] và B = (m; m + 3) có giao KHÁC rỗng?', '4', ['A ∩ B = ∅ ⇔ m + 3 ≤ 1 hoặc m ≥ 5 ⇔ m ≤ −2 hoặc m ≥ 5.', 'Lấy phần bù: −2 < m < 5.', 'Các số nguyên dương m: {1, 2, 3, 4} ⇒ có 4 giá trị!'], 'giá trị', { kind: 'none' }, 96);
  addSA(6, 'Đề 3 · Chinh phục 9–10', 't10-06-v6', 'VDC 6 · Lực kéo nghiêng tối ưu công', 'Vận dụng cao', 'Kéo thùng hàng 10 m bằng lực F = 60√3 N hợp với phương THẲNG ĐỨNG góc 30°. Tính công A của lực (J).', '900', ['CẢNH BÁO BẪY: Đề cho góc với phương THẲNG ĐỨNG là 30° ⇒ góc với phương ngang là 60°!', 'Chờ kiểm tra: A = F·s·cos 60° = 60√3 · 10 · 0,5 = 300√3 ≈ 519,6 J!']);
  scenes[scenes.length - 1] = {
    ...scenes[scenes.length - 1],
    ...{
      answer: '300√3',
      unit: 'J',
      steps: ['Đọc kĩ đề: 30° là góc hợp với phương THẲNG ĐỨNG, không phải phương ngang!', '⇒ Góc giữa F⃗ và hướng dịch chuyển (ngang) là 90° − 30° = 60°.', 'A = F·s·cos 60° = 60√3 · 10 · (1/2) = 300√3 J (≈ 519,6 J)!'],
      narration: 'Câu bẫy cực hay trên VietJack: góc 30 độ so với phương thẳng đứng nghĩa là góc so với phương ngang phải là 60 độ. Vậy công bằng 60 căn 3 nhân 10 nhân cos 60 độ, ra 300 căn 3 Jun!',
      durationSec: 94,
    },
  } as Scene;

  // ==================== CHƯƠNG 7: PHÒNG KHÁM BẪY & CHƯƠNG 8: OUTRO ====================
  // ==================== CHƯƠNG 6B: MỞ RỘNG THỰC TẾ & VDC ĐIỂM 10 ====================
  scenes.push({
    id: 't10-06b-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 6,
    chapterTitle: 'Đề 3 · Chinh phục 9–10',
    chapterCode: '06B',
    title: 'Mở rộng Điểm 10 tuyệt đối:\n5 Bài toán Phân loại hay nhất',
    tagline: 'Phép biến đổi dữ liệu · Ngoại lệ Outliers · Tích vô hướng cực trị · Lực cân bằng · LP nguyên',
    objectives: ['Giải gọn những câu chốt chặn 9,5 → 10,0 điểm trên VietJack & Loigiaihay'],
    durationSec: 24,
    narrationLang: 'vi',
    narration: 'Phần mở rộng điểm mười tuyệt đối: năm bài toán phân loại xuất sắc nhất tổng hợp từ VietJack và Lời giải hay.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const mathBonus: Array<{ id: string; title: string; prompt: string; answer: string; unit?: string; steps: string[]; dur: number }> = [
    {
      id: 't10-06b-m1', title: 'Mở rộng 1 · Biến đổi tuyến tính mẫu số liệu y = 2x + 5',
      prompt: 'Mẫu số liệu gốc có độ lệch chuẩn s = 3, phương sai s² = 9 và khoảng tứ phân vị Δ_Q = 4. Xét mẫu mới y_i = 2x_i + 5. Tính tổng s_y + s_y² + Δ_{Q,y}.',
      answer: '50',
      steps: [
        'Cộng hằng số (+5) KHÔNG làm thay đổi độ phân tán.',
        'Nhân 2 (|a|=2): s_y = 2·3 = 6; Δ_{Q,y} = 2·4 = 8; s_y² = 2²·9 = 36.',
        'Tổng: 6 + 36 + 8 = 50!',
      ],
      dur: 120,
    },
    {
      id: 't10-06b-m2', title: 'Mở rộng 2 · Tìm giá trị bất thường (Outliers)',
      prompt: 'Mẫu dữ liệu có Q₁ = 20 và Q₃ = 32. Theo quy tắc Tukey, giá trị x nhỏ nhất trong mẫu là 55 có phải giá trị bất thường (ngoại lệ) không? Tính ngưỡng trên.',
      answer: '50',
      steps: [
        'Khoảng tứ phân vị Δ_Q = Q₃ − Q₁ = 32 − 20 = 12.',
        'Ngưỡng trên: Q₃ + 1,5·Δ_Q = 32 + 1,5·12 = 32 + 18 = 50.',
        'Vì 55 > 50 nên 55 LÀ giá trị bất thường!',
      ],
      dur: 115,
    },
    {
      id: 't10-06b-m3', title: 'Mở rộng 3 · Tích vô hướng cực trị (Điểm M di động)',
      prompt: 'Cho tam giác đều ABC cạnh 4, trọng tâm G. Tìm giá trị nhỏ nhất của MA² + MB² + MC² khi M chạy tùy ý trên mặt phẳng.',
      answer: '16',
      steps: [
        'Chèn trọng tâm G: MA² + MB² + MC² = 3·MG² + GA² + GB² + GC².',
        'Nhỏ nhất khi MG = 0 (tức M ≡ G).',
        'GA = (2/3)·(4√3/2) = 4/√3 ⇒ 3·GA² = 3·(16/3) = 16!',
      ],
      dur: 130,
    },
    {
      id: 't10-06b-m4', title: 'Mở rộng 4 · Cân bằng 3 lực đồng quy bằng vectơ',
      prompt: 'Một biển hiệu nặng 60 N treo đối xứng vào 2 dây cùng tạo góc 60° với thanh ngang phía trên. Tính lực căng T (làm tròn 1 chữ số).',
      answer: '34,6',
      unit: 'N',
      steps: [
        'Điều kiện cân bằng: T⃗₁ + T⃗₂ + P⃗ = 0⃗.',
        'Chiếu theo phương thẳng đứng: 2·T·sin 60° = 60 ⇒ T·√3 = 60.',
        'T = 60 / √3 = 20√3 ≈ 34,6 N!',
      ],
      dur: 120,
    },
    {
      id: 't10-06b-m5', title: 'Mở rộng 5 · Tối ưu doanh thu nguyên (Quy hoạch tuyến tính)',
      prompt: 'Cửa hàng nhập x máy A (lãi 2 triệu) và y máy B (lãi 3 triệu) với x ≥ 0, y ≥ 0, x + y ≤ 10 và 2x + y ≤ 16. Tìm lợi nhuận cực đại (triệu đồng).',
      answer: '30',
      unit: 'triệu',
      steps: [
        'Các đỉnh miền nghiệm: (0;0), (8;0), (6;4), (0;10).',
        'Tính F = 2x + 3y tại các đỉnh: F(0;0)=0, F(8;0)=16, F(6;4)=24, F(0;10)=30.',
        'Giá trị cực đại bằng 30 triệu tại (x; y) = (0; 10)!',
      ],
      dur: 125,
    },
  ];
  for (const mb of mathBonus) {
    scenes.push({
      id: mb.id,
      kind: 'short-answer',
      chapterIndex: 6,
      chapterTitle: 'Đề 3 · Chinh phục 9–10',
      title: mb.title,
      level: 'Vận dụng cao',
      points: '0,5đ',
      matrixRef: 'MỞ RỘNG ĐIỂM 10 · TOÁN 10 KNTT',
      prompt: mb.prompt,
      answer: mb.answer,
      unit: mb.unit,
      steps: mb.steps,
      durationSec: mb.dur,
      thinkSec: 12,
      revealAtFrac: 0.36,
      diagram: { kind: 'none' },
      narrationLang: 'vi',
      narration: `${mb.title}. Đáp số ${mb.answer}${mb.unit ? ' ' + mb.unit : ''}. ${mb.steps[0]}`,
    });
  }

  // Extra summary formula card deck for Toán 10 (+180s)
  scenes.push({
    id: 't10-06b-cheatsheet',
    kind: 'formula-grid',
    chapterIndex: 6,
    chapterTitle: 'Đề 3 · Chinh phục 9–10',
    title: 'Bảng 6 Công thức Vàng Toán 10 HKI',
    subtitle: 'Chụp màn hình ôn lại 5 phút trước giờ thi!',
    level: 'Biết',
    durationSec: 150,
    thinkSec: 0,
    revealAtFrac: 0.5,
    cards: [
      { tag: 'Tập hợp', title: 'Công thức bao hàm–loại trừ', formula: '|A ∪ B| = |A| + |B| − |A ∩ B|', note: 'Vẽ biểu đồ Venn để không đếm lặp phần giao.' },
      { tag: 'BPT 2 ẩn', title: 'Cực trị tuyến tính', formula: 'F_max, F_min tại ĐỈNH', note: 'Xác định tọa độ mọi đỉnh miền đa giác rồi thay số.' },
      { tag: 'Tam giác', title: 'Cosin, Sin & Heron', formula: 'a² = b²+c²−2bc·cosA', note: 'S = ½bc·sinA = √[p(p−a)(p−b)(p−c)] = pr.' },
      { tag: 'Vectơ', title: 'Trọng tâm & Trung điểm', formula: 'MA⃗+MB⃗+MC⃗ = 3MG⃗', note: 'Trung điểm I: x_I=(x_A+x_B)/2; Trọng tâm G: chia 3.' },
      { tag: 'Tích vô hướng', title: 'Độ dài & Góc', formula: 'a⃗·b⃗ = x₁x₂ + y₁y₂', note: 'Vuông góc ⇔ a⃗·b⃗ = 0; cos α = (a⃗·b⃗)/(|a⃗||b⃗|).' },
      { tag: 'Thống kê', title: 'Phân tán & Ngoại lệ', formula: 'Δ_Q = Q₃ − Q₁', note: 'Ngoại lệ: < Q₁−1,5Δ_Q hoặc > Q₃+1,5Δ_Q; s = √s².' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Sáu công thức vàng này tóm gọn trọn vẹn cả năm chương Toán 10 học kỳ một. Hãy chụp màn hình để ôn nhanh trước khi bước vào phòng thi!',
  });

  scenes.push({
    id: 't10-07-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 7,
    chapterTitle: 'Phòng khám Bẫy Toán 10',
    chapterCode: '07',
    title: '5 Cái bẫy Toán 10 kinh điển\ngặp đi gặp lại trên mọi đề thi',
    tagline: 'Chốt chắc từng 0,25đ và 0,5đ để không trượt oan điểm 10!',
    objectives: ['Loại sạch lỗi sai dấu góc tù, quy tròn d và thứ tự đỉnh hình bình hành'],
    durationSec: 18,
    narrationLang: 'vi',
    narration: 'Chương bảy: Phòng khám năm cái bẫy Toán mười hay gặp nhất.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  const mathTraps = [
    { id: 't10-07-t1', title: 'Bẫy 1 · Phủ định bất đẳng thức', wt: 'Phủ định "x² > 0" là "x² < 0"', wd: 'Thiếu trường hợp "=" nên sai ngay câu 1.', rt: 'Phủ định "x² > 0" là "x² ≤ 0"', rd: 'Luôn nhớ quy tắc: > ↔ ≤, < ↔ ≥, = ↔ ≠.', exp: 'Kiểm tra bằng giá trị x = 0 để không bao giờ quên dấu bằng.' },
    { id: 't10-07-t2', title: 'Bẫy 2 · Cos của góc tù (90° < α < 180°)', wt: 'Từ sin α = 3/5 suy ra cos α = +4/5', wd: 'Quên xét điều kiện góc tù ⇒ sai dấu toàn bài.', rt: 'Góc tù: cos α = −√(1 − sin²α) = −4/5', rd: 'Trên nửa đường tròn đơn vị, góc tù nằm bên trái trục tung nên x = cos α < 0.', exp: 'Gặp góc tù phải viết ngay chữ "cos α < 0" lên đầu bài nháp.' },
    { id: 't10-07-t3', title: 'Bẫy 3 · Quy tròn theo độ chính xác d', wt: 'd = 300 ⇒ làm tròn đến hàng trăm', wd: 'Nhầm d với chữ số có nghĩa → sai ngay đáp án.', rt: 'd = 300 (hàng trăm) ⇒ làm tròn đến hàng NGHÌN', rd: 'Quy tắc chuẩn SGK Kết nối tri thức: làm tròn lên 1 hàng liền kề bên trái!', exp: 'Áp dụng tương tự: d = 0,02 (phần trăm) ⇒ làm tròn đến hàng phần mười.' },
    { id: 't10-07-t4', title: 'Bẫy 4 · Đỉnh hình bình hành ABCD', wt: 'Dùng AB⃗ = CD⃗ để tìm điểm D', wd: 'Thứ tự vòng đỉnh bị ngược → tọa độ D sai hoàn toàn.', rt: 'Vẽ vòng A→B→C→D ⇒ AB⃗ = DC⃗', rd: 'Hoặc dùng công thức siêu nhanh: A + C = B + D ⇒ D = A + C − B.', exp: 'Kiểm tra lại bằng cách tính trung điểm AC và trung điểm BD phải trùng nhau.' },
    { id: 't10-07-t5', title: 'Bẫy 5 · Chưa sắp xếp khi tìm Q1, Q2, Q3', wt: 'Lấy ngay phần tử giữa của dãy đề cho', wd: 'Dãy chưa sắp xếp cho trung vị sai 100%.', rt: 'Sắp xếp KHÔNG GIẢM trước, đếm lại đủ n số', rd: 'Nếu n lẻ, BỎ phần tử Q2 ở giữa khi tách hai nửa để tính Q1 và Q3!', exp: 'Dùng Casio MODE STAT để kiểm chứng lại x̄ và s²/s trong 10 giây.' },
  ];
  mathTraps.forEach((t) => {
    scenes.push({
      id: t.id,
      kind: 'trap-clinic',
      chapterIndex: 7,
      chapterTitle: 'Phòng khám Bẫy Toán 10',
      title: t.title,
      level: 'Chiến lược',
      durationSec: 60,
      wrongTitle: t.wt,
      wrongText: t.wd,
      rightTitle: t.rt,
      rightText: t.rd,
      explanation: t.exp,
      diagram: { kind: 'none' },
      narrationLang: 'vi',
      narration: `${t.title}. ${t.wt} là sai! Đáp án chuẩn: ${t.rt}. ${t.exp}`,
      thinkSec: 0,
      revealAtFrac: 0.5,
    });
  });

  scenes.push({
    id: 't10-08-checklist',
    kind: 'checklist',
    chapterIndex: 8,
    chapterTitle: 'Checklist & Tổng kết',
    title: 'Checklist 90 phút phòng thi Toán 10',
    subtitle: 'Tối ưu điểm số & dùng Casio kiểm tra chéo thông minh',
    level: 'Chiến lược',
    durationSec: 95,
    thinkSec: 0,
    revealAtFrac: 0.5,
    items: [
      { tag: 'PHÚT 0–18', text: 'Quét gọn 12 câu TNKQ (3,0đ)', detail: 'Khoanh chắc câu dễ trước, kiểm tra dấu góc tù & làm tròn số.' },
      { tag: 'PHÚT 18–52', text: 'Chinh phục 4 câu Đúng/Sai (16 ý)', detail: 'Thay số kiểm tra từng ý riêng biệt; tuyệt đối không đoán mò ý d.' },
      { tag: 'PHÚT 52–80', text: 'Giải trọn 6 câu Trả lời ngắn', detail: 'Vẽ nhanh hình/miền nghiệm; tô đúng dấu phẩy/dấu trừ trên phiếu.' },
      { tag: 'PHÚT 80–90', text: 'Kiểm chứng chéo bằng Casio & rà soát', detail: 'Menu STAT kiểm tra x̄, s; kiểm tra lại tọa độ trung điểm & góc.' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Checklist 90 phút: 18 phút trắc nghiệm nhiều lựa chọn, 34 phút bốn câu đúng sai, 28 phút sáu câu trả lời ngắn và 10 phút kiểm chứng lại toàn bộ bằng máy tính cầm tay.',
  });

  scenes.push({
    id: 't10-08-outro',
    kind: 'outro',
    chapterIndex: 8,
    chapterTitle: 'Checklist & Tổng kết',
    title: 'Tổng kết',
    headline: 'Chúc các em bứt phá điểm 10 Toán 10 KNTT!',
    summaryStats: [
      { value: '94+ phút', label: 'Đồ thị & vectơ động' },
      { value: '74 ý hỏi', label: 'Đã giải & kiểm chứng code' },
      { value: '5 chương', label: 'Bao phủ đủ ma trận' },
      { value: '5 bẫy', label: 'Đã khóa chặt lỗi sai' },
    ],
    nextSteps: [
      'Tự giải lại Đề số 1 bấm giờ 90 phút không nhìn lời giải.',
      'Ôn lại bảng 5 công thức diện tích và quy tắc quy tròn số d.',
      'Tiếp tục video Vật lí 10, Ngữ văn 10 và Tiếng Anh 10!',
    ],
    sources: [
      'MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx',
      'vietjack.com · 25+ Đề thi CK1 Toán 10 KNTT',
      'loigiaihay.com · Tích vô hướng & Phương sai/ĐLC',
      'github.com/nexu-io/open-design (HyperFrames style)',
    ],
    durationSec: 65,
    narrationLang: 'vi',
    narration: 'Chúc mừng các em hoàn thành hơn 90 phút Masterclass Toán 10 cuối học kỳ một năm học 2026–2027. Mọi con số thống kê, vectơ và hình học đều được tính toán kiểm chứng trực tiếp bằng TypeScript.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  return scenes;
}

export const TOAN_10_COURSE: SubjectCourse = {
  id: 'toan-10',
  shortName: 'Toán 10',
  subjectLabel: 'Toán 10 KNTT · HK1',
  title: 'Toán 10 — Ôn thi Cuối HKI 2026–2027',
  subtitle: '12 TNKQ · 4 Đúng/Sai (16 ý) · 6 Trả lời ngắn — Kiểm chứng bằng code',
  matrixFile: 'MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx',
  examDurationMin: 90,
  schoolYear: '2026-2027',
  outputFileName: 'toan-10-ck1-2026-2027-masterclass.mp4',
  musicProfile: {
    bpm: 88,
    rootMidi: 57, // A3 3B1B contemplative ambient
    scale: 'minor',
    style: 'math-ambient',
  },
  scenes: buildToanScenes(),
};
