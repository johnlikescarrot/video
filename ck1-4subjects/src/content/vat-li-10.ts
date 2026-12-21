import type { Scene, SubjectCourse } from '../types.js';

function buildVatLiScenes(): Scene[] {
  const scenes: Scene[] = [];

  // Verified physics calculations (zero arithmetic errors!)
  const g10 = 10;
  const proj1H = 80;
  const proj1V0 = 30;
  const proj1T = Math.sqrt((2 * proj1H) / g10); // 4 s
  const proj1L = proj1V0 * proj1T; // 120 m

  const incDeg = 30;
  const incMu = 0.2;
  const incSin = Math.sin((incDeg * Math.PI) / 180); // 0.5
  const incCos = Math.cos((incDeg * Math.PI) / 180); // 0.866
  const incA = g10 * (incSin - incMu * incCos); // 3.268 m/s²

  // ==================== CHƯƠNG 0: MỞ ĐẦU & MA TRẬN ====================
  scenes.push({
    id: 'vl10-00-title',
    kind: 'title',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Vật lí 10 — Masterclass\nCuối Học kỳ I (2026–2027)',
    subtitle: 'Trọn bộ Động học (1.1–1.9) & Động lực học (2.1–2.8) · Mô phỏng quỹ đạo & lực động chuẩn Ma trận PDF',
    kicker: 'MASTERCLASS 94 PHÚT · VẬT LÍ 10 · 70% TN + 30% TL',
    badges: ['MA TRẬN PDF 5 TRANG', 'MÔ PHỎNG VECTƠ LỰC', 'QUỸ ĐẠO NÉM PARABOL', '2 ĐỀ FULL + VDC'],
    stats: [
      { value: '94+', label: 'Phút bài giảng trực quan' },
      { value: '31 ý/đề', label: '18 TN · 8 Đ/S · 2 TLN · 3 TL' },
      { value: '17 mục', label: 'Phủ đủ 1.1→1.9 & 2.1→2.8' },
      { value: '50 phút', label: 'Thời gian thi chuẩn PDF' },
    ],
    durationSec: 28,
    narrationLang: 'vi',
    narration: 'Chào mừng các em đến với khóa học video Vật lí lớp 10 cuối học kỳ một năm học 2026–2027. Toàn bộ 17 đơn vị kiến thức Động học và Động lực học trong tệp ma trận PDF được minh họa bằng mô phỏng rơi tự do, ném ngang, đồ thị độ dịch chuyển và sơ đồ lực động.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-00-matrix',
    kind: 'theory',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Giải mã Ma trận Vật lí 10 (50 phút · 70% TN / 30% TL)',
    subtitle: 'Đối chiếu chính xác cả bảng Ma trận trang 1 và Bản đặc tả trang 2–5',
    level: 'Chiến lược',
    durationSec: 120,
    points: '10,0 điểm',
    matrixRef: 'MA TRẬN VẬT LÍ 10 · PDF 2026–2027',
    sourceNote: 'Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf',
    bullets: [
      { heading: 'Phần I · 18 câu trắc nghiệm (12 Biết + 6 Hiểu)', text: 'Phủ đều 1.1→1.9 Động học (độ dịch chuyển, tốc độ, cổng quang điện, đồ thị d–t, gia tốc, CĐT BĐĐ, rơi tự do, ném) và 2.1→2.7 Động lực học.' },
      { heading: 'Phần II · 2 câu Đúng/Sai × 4 ý (5 Biết + 3 Hiểu)', text: 'Câu I (4 ý): Chuyển động ném (1.9) · Câu II (4 ý): Ba định luật Newton (I: II.1 · II: II.2–3 · III: II.4).' },
      { heading: 'Phần III · 2 câu trả lời ngắn (2 Hiểu)', text: 'III.1: Chuyển động thẳng biến đổi đều (1.6) · III.2: Một số bài toán Động lực học (2.8).' },
      { heading: 'Tự luận · 3 câu Vận dụng (30% điểm)', text: 'Tập trung đúng 3 ô trên ma trận: Tổng hợp/phân tích lực (2.1), Trọng lực & lực căng (2.5), và Bài toán Động lực học mặt phẳng ngang/nghiêng (2.8).' },
    ],
    formulas: [],
    callouts: [],
    diagram: {
      kind: 'matrix-bars',
      title: 'Phân bổ số câu/ý theo Ma trận Vật lí 10',
      items: [
        { label: 'Phần I · TN Biết', value: 12, unit: ' câu', colorKey: 'ok' },
        { label: 'Phần I · TN Hiểu', value: 6, unit: ' câu', colorKey: 'accent' },
        { label: 'Phần II · Đ/S Biết', value: 5, unit: ' ý', colorKey: 'ok' },
        { label: 'Phần II · Đ/S Hiểu', value: 3, unit: ' ý', colorKey: 'accent' },
        { label: 'Phần III · TLN Hiểu', value: 2, unit: ' câu', colorKey: 'accent' },
        { label: 'Tự luận · Vận dụng', value: 3, unit: ' câu', colorKey: 'accent2' },
      ],
    },
    narrationLang: 'vi',
    narration: 'Tệp ma trận Vật lí 10 cực kỳ rõ ràng: 18 câu trắc nghiệm nhiều lựa chọn, 2 câu đúng sai xoáy đúng vào chuyển động ném và ba định luật Newton, 2 câu trả lời ngắn và 3 bài tự luận vận dụng.',
    proTip: 'Hai mảng chắc chắn ra Đúng–Sai: Chuyển động ném (1.9) và 3 định luật Newton (2.2–2.4)!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-00-roadmap',
    kind: 'roadmap',
    chapterIndex: 0,
    chapterTitle: 'Mở đầu & Ma trận',
    title: 'Lộ trình 8 chương Vật lí 10 (> 94 phút)',
    subtitle: 'Kết hợp mô phỏng Kurzgesagt-style + 2 đề thi đầy đủ + chuyên đề thực hành & VDC',
    level: 'Chiến lược',
    durationSec: 80,
    steps: [
      { code: 'CH 01', label: 'Chuyên đề Động học', minutes: '13 phút', detail: '1.1→1.9: d–t, gia tốc, rơi tự do, ném ngang/xiên.' },
      { code: 'CH 02', label: 'Chuyên đề Động lực học', minutes: '13 phút', detail: '2.1→2.8: 3 định luật Newton, P, T, Fms, lực cản/nâng.' },
      { code: 'CH 03', label: 'Đề 1 chuẩn PDF', minutes: '22 phút', detail: '18 TN + 2 Đ/S + 2 TLN + 3 Tự luận giải từng bước.' },
      { code: 'CH 04', label: 'Đề 2 nâng tốc độ', minutes: '21 phút', detail: 'Bộ số liệu mới hoàn toàn, đủ 4 phần thi.' },
      { code: 'CH 05', label: 'Chuyên đề VDC & Thực hành', minutes: '12 phút', detail: 'Ném xiên, mp nghiêng, lực cản vmax, đo g & sai số.' },
      { code: 'CH 06', label: 'Phòng khám Bẫy Vật lí', minutes: '6 phút', detail: '6 lỗi đổi đơn vị, dấu & cặp lực – phản lực.' },
      { code: 'CH 07', label: 'Bảng công thức vàng', minutes: '5 phút', detail: 'Tổng hợp toàn bộ công thức & phản xạ nhanh.' },
      { code: 'CH 08', label: 'Checklist 50 phút', minutes: '2 phút', detail: 'Phân bổ thời gian chuẩn xác & Outro.' },
    ],
    narrationLang: 'vi',
    narration: 'Chúng ta sẽ đi trọn vẹn hai chuyên đề lý thuyết trực quan, hai đề thi thử đầy đủ cả bốn phần, chuyên đề thực hành và vận dụng cao, phòng khám bẫy sai lầm và bảng công thức vàng.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 1: ĐỘNG HỌC (1.1 – 1.9) ====================
  scenes.push({
    id: 'vl10-01-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 1,
    chapterTitle: 'Động học (1.1–1.9)',
    chapterCode: '01',
    title: 'Động học: Mô tả Chuyển động\nĐồ thị · Rơi tự do · Chuyển động ném',
    tagline: 'Nắm trọn nửa đầu chương trình với hình ảnh trực quan sinh động',
    objectives: ['Phân biệt chính xác quãng đường (s) vs độ dịch chuyển (d), tốc độ vs vận tốc', 'Đọc độ dốc đồ thị d–t & làm chủ 4 công thức CĐT biến đổi đều', 'Phân tích chuyển động ném thành 2 phương Ox (đều) và Oy (rơi tự do)'],
    durationSec: 22,
    narrationLang: 'vi',
    narration: 'Chương một: Động học, từ đơn vị 1.1 đến 1.9 chuyển động ném.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-01-d-s-v',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Động học (1.1–1.9)',
    title: '1.1–1.3 · Quãng đường, Độ dịch chuyển, Tốc độ & Cổng quang điện',
    subtitle: 'Đừng bao giờ nhầm đại lượng vô hướng và đại lượng vectơ!',
    level: 'Biết',
    durationSec: 155,
    bullets: [
      { heading: 'Quãng đường (s) vs Độ dịch chuyển (d⃗)', text: 's ≥ 0 luôn tăng theo chiều dài quỹ đạo. d⃗ là vectơ nối điểm đầu → điểm cuối (d có thể âm, dương hoặc 0). Khi đi thẳng KHÔNG đổi chiều: s = |d|.' },
      { heading: 'Tốc độ TB vs Vận tốc TB', text: 'Tốc độ TB = s / t (vô hướng). Vận tốc TB = d⃗ / t (vectơ, có hướng). Công thức cộng vận tốc: v⃗₁₃ = v⃗₁₂ + v⃗₂₃.' },
      { heading: 'Thực hành đo tốc độ (cổng quang điện)', text: '1 cổng: đo tốc độ tức thời v = d_chắn / Δt. 2 cổng: đo tốc độ trung bình v = s₁₂ / t₁₂. Ưu điểm: độ chính xác rất cao (~0,001 s), loại bỏ phản xạ người bấm.' },
      { heading: 'Đổi đơn vị sống còn', text: 'Chia 3,6 để đổi km/h → m/s (ví dụ 36 km/h = 10 m/s; 54 km/h = 15 m/s; 72 km/h = 20 m/s).' },
    ],
    formulas: ['v_tb = s/t', 'v⃗ = d⃗/t', 'v⃗₁₃ = v⃗₁₂ + v⃗₂₃', '36 km/h = 10 m/s'],
    callouts: [],
    diagram: { kind: 'dt-graph', title: 'Đồ thị d–t minh họa (độ dốc = vận tốc v)', points: [[0, 0], [20, 200], [30, 200], [50, 50]], xLabel: 't (s)', yLabel: 'd (m)', note: '0–20s: tiến (+10 m/s) · 20–30s: nghỉ · 30–50s: lùi (−7,5 m/s)' },
    narrationLang: 'vi',
    narration: 'Nhìn đồ thị độ dịch chuyển theo thời gian bên phải: đoạn đi lên có độ dốc dương là đi theo chiều dương; đoạn nằm ngang từ 20 đến 30 giây là vật đứng yên; đoạn dốc xuống từ 30 đến 50 giây là vật quay ngược chiều dương.',
    proTip: 'Hai vận tốc vuông góc (ví dụ thuyền bơi qua sông): v_13 = √(v_12² + v_23²)!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-01-bdd',
    kind: 'formula-grid',
    chapterIndex: 1,
    chapterTitle: 'Động học (1.1–1.9)',
    title: '1.5–1.6 · Gia tốc & Bộ 4 công thức CĐT biến đổi đều',
    subtitle: 'Vũ khí giải quyết câu III.1 TLN và hàng loạt câu TN',
    level: 'Hiểu',
    durationSec: 155,
    cards: [
      { tag: 'Gia tốc', title: 'Độ biến thiên vận tốc', formula: 'a = (v − v₀) / Δt', note: 'Đơn vị m/s². Nhanh dần đều: a·v > 0. Chậm dần đều: a·v < 0.' },
      { tag: 'PT Vận tốc', title: 'Liên hệ v và t', formula: 'v = v₀ + a·t', note: 'Đồ thị v–t là đường thẳng có hệ số góc bằng gia tốc a.' },
      { tag: 'PT Dịch chuyển', title: 'Liên hệ d và t', formula: 'd = v₀·t + ½·a·t²', note: 'Không đổi chiều thì quãng đường s = d.' },
      { tag: 'Độc lập thời gian', title: 'Không chứa t', formula: 'v² − v₀² = 2·a·d', note: 'Cực nhanh khi đề không cho hoặc không hỏi thời gian t!' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Hãy thuộc lòng điều kiện nhanh dần đều là tích a nhân v dương, chậm dần đều là tích a nhân v âm — không được chỉ nhìn mỗi dấu của gia tốc a! Công thức độc lập thời gian v bình trừ v không bình bằng hai a d sẽ tiết kiệm rất nhiều thời gian.',
    proTip: 'Vật dừng lại hẳn nghĩa là vận tốc cuối v = 0 — nhớ giữ đúng dấu âm của gia tốc a!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-01-roi-tu-do',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Động học (1.1–1.9)',
    title: '1.7–1.8 · Sự rơi tự do & Thực hành đo gia tốc g',
    subtitle: 'Chuyển động thẳng nhanh dần đều không vận tốc đầu dưới tác dụng duy nhất của trọng lực',
    level: 'Hiểu',
    durationSec: 155,
    bullets: [
      { heading: 'Đặc điểm rơi tự do', text: 'Phương thẳng đứng, chiều từ trên xuống, gia tốc g ≈ 9,8 m/s² (thường lấy 10 m/s² trong bài tập). Mọi vật rơi tự do cùng nơi có cùng gia tốc.' },
      { heading: '3 công thức cốt lõi', text: 'v = g·t;   s = h = ½·g·t² ⇒ t = √(2h/g);   v = √(2gh).' },
      { heading: 'Thí nghiệm đo g (bài 11 KNTT)', text: 'Dùng nam châm điện thả trụ thép (dễ chắn tia hồng ngoại hơn viên bi!), đồng hồ hiện số + cổng quang điện đo t. Tính g = 2s / t².' },
      { heading: 'Xử lí sai số', text: 'ḡ = (g₁+…+g_n)/n; Δḡ = ∑|ḡ − g_i| / n; viết kết quả: g = ḡ ± Δg (đồ thị s theo t² là đường thẳng!).' },
    ],
    formulas: ['g = 2s / t²', 't = √(2h/g)', 'v = √(2gh)'],
    callouts: [],
    diagram: { kind: 'freefall-strobe', title: 'Mô phỏng ảnh hoạt nghiệm rơi tự do', heightM: 45, g: 10 },
    narrationLang: 'vi',
    narration: 'Trên ảnh hoạt nghiệm rơi tự do từ độ cao 45 mét với g bằng 10, khoảng cách giữa các lần chớp sáng càng lúc càng giãn rộng theo t bình phương. Vật chạm đất sau đúng 3 giây với vận tốc 30 mét trên giây.',
    proTip: 'Quãng đường rơi trong giây cuối cùng: Δs = ½gt² − ½g(t−1)²!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-01-nem',
    kind: 'theory',
    chapterIndex: 1,
    chapterTitle: 'Động học (1.1–1.9)',
    title: '1.9 · Chuyển động ném ngang & Ném xiên',
    subtitle: 'Trọng tâm CHẮC CHẮN của Câu I Đúng–Sai trong ma trận PDF!',
    level: 'Vận dụng',
    durationSec: 170,
    bullets: [
      { heading: 'Phân tích thành 2 chuyển động độc lập', text: 'Trục Ox ngang (a_x = 0): thẳng đều x = v₀·t, v_x = v₀. Trục Oy đứng (a_y = g): rơi tự do y = ½g·t², v_y = g·t.' },
      { heading: 'Phương trình quỹ đạo ném ngang', text: 'y = [g / (2v₀²)] · x² (một nhánh parabol!). Thời gian rơi t = √(2h/g) CHỈ phụ thuộc độ cao h, không phụ thuộc m hay v₀!' },
      { heading: 'Tầm bay xa ném ngang', text: 'L = v₀ · t = v₀ · √(2h/g). Vận tốc chạm đất v = √(v₀² + v_y²), góc hợp phương ngang tan φ = v_y / v₀.' },
      { heading: 'Ném xiên góc α từ mặt đất', text: 'Tầm cao H = (v₀²·sin²α)/(2g) · Tầm xa L = (v₀²·sin 2α)/g (L cực đại khi α = 45°!).' },
    ],
    formulas: ['t = √(2h/g)', 'L = v₀√(2h/g)', 'H = v₀²sin²α/(2g)'],
    callouts: [],
    diagram: { kind: 'projectile', title: `Mô phỏng Ném ngang (h=${proj1H}m, v₀=${proj1V0} m/s)`, v0: proj1V0, angleDeg: 0, h0: proj1H, g: 10, mode: 'horizontal' },
    narrationLang: 'vi',
    narration: `Mô phỏng quả cầu ném ngang từ độ cao ${proj1H} mét với vận tốc ban đầu ${proj1V0} mét trên giây. Hãy để ý mũi tên xanh lá v x luôn giữ nguyên độ lớn, còn mũi tên cam v y dài dần theo trọng lực. Thời gian rơi đúng ${proj1T} giây và tầm xa ${proj1L} mét!`,
    proTip: 'Hai vật thả rơi tự do và ném ngang cùng độ cao h sẽ CHẠM ĐẤT CÙNG MỘT LÚC!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // ==================== CHƯƠNG 2: ĐỘNG LỰC HỌC (2.1 – 2.8) ====================
  scenes.push({
    id: 'vl10-02-bumper',
    kind: 'chapter-bumper',
    chapterIndex: 2,
    chapterTitle: 'Động lực học (2.1–2.8)',
    chapterCode: '02',
    title: 'Động lực học: Ba định luật Newton\nCác lực cơ học & Phương pháp giải',
    tagline: 'Chìa khóa trọn điểm Câu II Đúng–Sai, Câu III.2 và cả 3 câu Tự luận!',
    objectives: ['Tổng hợp & phân tích lực vuông góc chuẩn quy tắc hình bình hành', 'Phân biệt chính xác 3 định luật Newton và cặp lực – phản lực', 'Xử lý trơn tru bài toán lực kéo nghiêng & mặt phẳng nghiêng có ma sát'],
    durationSec: 22,
    narrationLang: 'vi',
    narration: 'Chương hai: Động lực học, toàn bộ kiến thức từ 2.1 đến 2.8.',
    diagram: { kind: 'none' },
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-02-newton',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Động lực học (2.1–2.8)',
    title: '2.1–2.4 · Tổng hợp lực & Ba định luật Newton',
    subtitle: 'Trọng tâm CHẮC CHẮN của Câu II Đúng–Sai + Tự luận 2.1',
    level: 'Biết',
    durationSec: 165,
    bullets: [
      { heading: 'Tổng hợp & Phân tích lực (2.1)', text: 'Quy tắc hình bình hành: |F₁ − F₂| ≤ F ≤ F₁ + F₂. Điều kiện cân bằng: F⃗_hl = F⃗₁ + F⃗₂ + … = 0⃗.' },
      { heading: 'Định luật I Newton (Quán tính)', text: 'Lực KHÔNG duy trì chuyển động, mà làm BIẾN ĐỔI vận tốc! Khi F⃗_hl = 0⃗, vật đứng yên tiếp tục đứng yên hoặc chuyển động thẳng đều.' },
      { heading: 'Định luật II Newton', text: 'a⃗ = F⃗_hl / m ⇔ F⃗_hl = m·a⃗. Khối lượng m là đại lượng vô hướng đặc trưng cho mức quán tính của vật.' },
      { heading: 'Định luật III Newton', text: 'F⃗_AB = −F⃗_BA. Lực và phản lực luôn: cùng giá, ngược chiều, cùng độ lớn, xuất hiện/mất đồng thời, và đặt vào HAI VẬT KHÁC NHAU (nên KHÔNG cân bằng!).' },
    ],
    formulas: ['F⃗_hl = m·a⃗', 'F⃗_AB = −F⃗_BA', '|F₁−F₂| ≤ F ≤ F₁+F₂'],
    callouts: [],
    diagram: { kind: 'force-diagram', title: 'Tổng hợp lực trên vật (F⃗_k, F⃗_ms, P⃗, N⃗)', surface: 'flat', angleDeg: 0, forces: [{ label: 'F⃗_k', dirDeg: 0, magnitude: 4, colorKey: 'accent' }, { label: 'F⃗_ms', dirDeg: 180, magnitude: 2, colorKey: 'warn' }, { label: 'N⃗', dirDeg: 90, magnitude: 3, colorKey: 'ok' }, { label: 'P⃗', dirDeg: 270, magnitude: 3, colorKey: 'accent2' }], equation: 'Ox: F_k − F_ms = m·a  |  Oy: N = P' },
    narrationLang: 'vi',
    narration: 'Câu hỏi hay lừa nhất trong phần Định luật ba Newton: tại sao lực và phản lực bằng nhau, ngược chiều mà không triệt tiêu nhau? Vì chúng tác dụng lên hai vật khác nhau, nên tuyệt đối không phải là hai lực cân bằng!',
    proTip: 'Hai lực CÂN BẰNG: đặt vào 1 vật. Lực và PHẢN LỰC: đặt vào 2 vật khác nhau!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-02-P-T-ms',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Động lực học (2.1–2.8)',
    title: '2.5–2.6 · Trọng lực, Lực căng & Lực ma sát',
    subtitle: 'Trọng tâm Câu Tự luận 2.5 & bài toán phanh xe / kéo vật',
    level: 'Hiểu',
    durationSec: 160,
    bullets: [
      { heading: 'Trọng lực P⃗ & Trọng lượng P', text: 'P = m·g (đơn vị N), phương thẳng đứng hướng xuống tâm Trái Đất. Khối lượng m không đổi, còn trọng lượng P thay đổi theo g!' },
      { heading: 'Lực căng dây T⃗', text: 'Xuất hiện khi dây bị kéo dãn; phương dọc theo dây, chiều hướng vào phần dây (chống lại lực kéo dãn).' },
      { heading: 'Ma sát nghỉ vs Ma sát trượt', text: 'F_msn cân bằng ngoại lực song song tiếp xúc (≤ F_msn,max). F_mst = μ_t · N (chú ý μ_t phụ thuộc vật liệu và tình trạng mặt tiếp xúc, KHÔNG phụ thuộc diện tích tiếp xúc!).' },
      { heading: 'Mẹo kéo nghiêng góc α hướng lên', text: 'N = mg − F·sin α (áp lực GIẢM nên ma sát giảm!) ⇒ F·cos α − μ(mg − F·sin α) = m·a.' },
    ],
    formulas: ['P = m·g', 'F_mst = μ_t · N'],
    callouts: [],
    diagram: { kind: 'force-diagram', title: 'Vật trượt trên mặt phẳng nghiêng góc 30°', surface: 'incline', angleDeg: 30, forces: [{ label: 'N⃗', dirDeg: 120, magnitude: 3, colorKey: 'ok' }, { label: 'P⃗', dirDeg: 270, magnitude: 3.8, colorKey: 'accent2' }, { label: 'F⃗_ms', dirDeg: 30, magnitude: 1.8, colorKey: 'warn' }], equation: `a = g(sin30° − μcos30°) = ${incA.toFixed(2)} m/s²` },
    narrationLang: 'vi',
    narration: `Trên mặt phẳng nghiêng góc 30 độ, trọng lực được phân tích thành hai thành phần: P sin alpha kéo vật trượt xuống, và P cos alpha ép vuông góc lên mặt dốc tạo phản lực N. Với hệ số ma sát 0,2, gia tốc trượt bằng ${incA.toFixed(2)} mét trên giây bình phương.`,
    proTip: 'Không được viết N = mg trên mặt phẳng nghiêng — phải là N = mg·cos α!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  scenes.push({
    id: 'vl10-02-can-nang',
    kind: 'theory',
    chapterIndex: 2,
    chapterTitle: 'Động lực học (2.1–2.8)',
    title: '2.7 · Lực cản chất lưu & Lực nâng (Bài 19 KNTT)',
    subtitle: 'Phân biệt rạch ròi lực nâng khí động học và lực đẩy Archimedes',
    level: 'Biết',
    durationSec: 150,
    bullets: [
      { heading: 'Lực cản chất lưu (không khí, nước)', text: 'Luôn ngược chiều chuyển động tương đối, phụ thuộc hình dạng (dạng khí động học/thuôn nhọn giảm cản!), diện tích cản và tốc độ vật.' },
      { heading: 'Vận tốc rơi cực đại (v_max)', text: 'Khi vật rơi trong không khí có cản F_c = k·S·v²: F_c tăng dần đến khi F_c = P ⇒ a = 0 ⇒ vật rơi đều với vận tốc giới hạn!' },
      { heading: 'Lực nâng khí động học (cánh máy bay)', text: 'Chỉ xuất hiện khi vật CHUYỂN ĐỘNG trong chất lưu (nhờ chênh lệch tốc độ & áp suất dòng khí trên–dưới cánh).' },
      { heading: 'Phân biệt với Lực đẩy Archimedes', text: 'Archimedes (F_A = ρ·g·V) tác dụng lên cả vật ĐỨNG YÊN trong chất lỏng/khí (khinh khí cầu, tàu thủy nổi).' },
    ],
    formulas: ['F_c = P ⇒ v = v_max (a = 0)', 'F_A = ρ·g·V'],
    callouts: [],
    diagram: { kind: 'airfoil', title: 'Dòng khí qua cánh máy bay: Lực nâng & Lực cản', dragLabel: 'F_cản', liftLabel: 'F_nâng', note: 'Khí trên cánh đi nhanh hơn → áp suất thấp → tạo lực nâng hướng lên!' },
    narrationLang: 'vi',
    narration: 'Nhìn mô phỏng dòng khí qua cánh máy bay: vận tốc khí trên mặt cánh lớn hơn khiến áp suất giảm xuống, sinh ra lực nâng hướng lên. Khác với lực đẩy Archimedes vốn tồn tại ngay cả khi vật đứng yên trong nước.',
    proTip: 'Khi rơi đạt tốc độ giới hạn, hợp lực bằng 0 nên vật chuyển động THẲNG ĐỀU chứ không dừng lại!',
    thinkSec: 0,
    revealAtFrac: 0.5,
  });

  // Helper builders for Physics exams
  const addMcq = (chIdx: number, chTitle: string, id: string, title: string, level: 'Biết' | 'Hiểu', prompt: string, options: string[], correctIndex: number, explanation: string[], dur = 32, diag: Scene['diagram'] = { kind: 'none' }) => {
    scenes.push({
      id, kind: 'mcq', chapterIndex: chIdx, chapterTitle: chTitle, title, level, points: '0,25đ',
      matrixRef: `${chTitle.toUpperCase()} · PHẦN I`, prompt, options, correctIndex, explanation,
      durationSec: dur, thinkSec: 5, revealAtFrac: 0.48, diagram: diag, narrationLang: 'vi',
      narration: `${title}. ${prompt} Đáp án đúng là ${['A', 'B', 'C', 'D'][correctIndex]}: ${options[correctIndex]}. ${explanation[0] ?? ''}`,
    });
  };
  const addTF = (chIdx: number, chTitle: string, id: string, title: string, prompt: string, statements: Array<{ label: string; text: string; answer: boolean; reason: string }>, diag: Scene['diagram'] = { kind: 'none' }, dur = 76) => {
    scenes.push({
      id, kind: 'true-false', chapterIndex: chIdx, chapterTitle: chTitle, title, level: 'Hiểu', points: '1,0đ (4 ý)',
      matrixRef: `${chTitle.toUpperCase()} · PHẦN II`, prompt, statements,
      durationSec: dur, thinkSec: 10, revealAtFrac: 0.36, diagram: diag, narrationLang: 'vi',
      narration: `${title}. Kết quả đúng sai: ${statements.map((s) => `${s.label} ${s.answer ? 'Đúng' : 'Sai'}`).join(', ')}.`,
    });
  };
  const addSA = (chIdx: number, chTitle: string, id: string, title: string, level: 'Hiểu' | 'Vận dụng' | 'Vận dụng cao', prompt: string, answer: string, steps: string[], unit?: string, diag: Scene['diagram'] = { kind: 'none' }, dur = 84) => {
    scenes.push({
      id, kind: 'short-answer', chapterIndex: chIdx, chapterTitle: chTitle, title, level, points: level === 'Hiểu' ? '0,5đ' : '1,0đ',
      matrixRef: `${chTitle.toUpperCase()} · GIẢI CHI TIẾT`, prompt, answer, unit, steps,
      durationSec: dur, thinkSec: 11, revealAtFrac: 0.36, diagram: diag, narrationLang: 'vi',
      narration: `${title}. Đáp số ${answer}${unit ? ' ' + unit : ''}. ${steps[0] ?? ''}`,
    });
  };

  // ==================== CHƯƠNG 3: ĐỀ THI THỬ SỐ 1 (18 TN + 2 Đ/S + 2 TLN + 3 TL) ====================
  scenes.push({
    id: 'vl10-03-bumper', kind: 'chapter-bumper', chapterIndex: 3, chapterTitle: 'Đề 1 · Chuẩn PDF', chapterCode: '03',
    title: 'Đề thi thử số 1 — Chuẩn 100%\nMa trận PDF Vật lí 10', tagline: 'Đủ 18 TN + 2 Đúng/Sai (8 ý) + 2 TLN + 3 Tự luận Vận dụng',
    objectives: ['Đối chiếu từng câu hỏi với đúng mã mục 1.1→2.8 trong ma trận gốc', 'Làm chủ cách trình bày Tự luận đủ phương trình chiếu & đơn vị'],
    durationSec: 20, narrationLang: 'vi', narration: 'Chương ba: Đề thi thử số một bám sát từng ô của ma trận Vật lí 10.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  // 18 MCQs Exam 1 mapped 1:1 to matrix rows!
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q1', 'Đề 1 · Câu 1/18 (1.1 · Độ dịch chuyển)', 'Hiểu', 'Một người đi bộ 400 m về phía Đông rồi quay lại đi 100 m về phía Tây. Quãng đường và độ lớn độ dịch chuyển là:', ['500 m và 500 m', '500 m và 300 m', '300 m và 500 m', '300 m và 300 m'], 1, ['Quãng đường s = 400 + 100 = 500 m; độ dịch chuyển d = 400 − 100 = 300 m về Đông.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q2', 'Đề 1 · Câu 2/18 (1.2 · Tốc độ & vận tốc)', 'Biết', 'Thuyền chạy xuôi dòng với v = 8 km/h so với nước; nước chảy 2,5 km/h so với bờ. Vận tốc thuyền so với bờ là:', ['5,5 km/h', '8,4 km/h', '10,5 km/h', '20 km/h'], 2, ['Cùng chiều: v_tb = v_tn + v_nb = 8 + 2,5 = 10,5 km/h.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q3', 'Đề 1 · Câu 3/18 (1.3 · Đo tốc độ)', 'Biết', 'Ưu điểm chính của việc dùng đồng hồ đo thời gian hiện số & cổng quang điện là gì?', ['Rẻ hơn đồng hồ cơ', 'Loại bỏ sai số do phản xạ người bấm', 'Không cần nguồn điện', 'Đo trực tiếp gia tốc'], 1, ['Tia hồng ngoại kích hoạt chính xác tới phần nghìn giây.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q4', 'Đề 1 · Câu 4/18 (1.4 · Đồ thị d–t)', 'Hiểu', 'Trên đồ thị d–t, từ t = 0 đến t = 10 s vị trí đổi từ 0 m đến 40 m theo đường thẳng. Vận tốc của vật là:', ['0,25 m/s', '4 m/s', '40 m/s', '400 m/s'], 1, ['Độ dốc v = Δd / Δt = (40 − 0) / 10 = 4 m/s.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q5', 'Đề 1 · Câu 5/18 (1.5 · Gia tốc - Biết)', 'Biết', 'Đơn vị chuẩn SI của gia tốc là:', ['m/s', 'm·s²', 'm/s²', 'N·s'], 2, ['a = Δv / Δt ⇒ (m/s) / s = m/s².']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q6', 'Đề 1 · Câu 6/18 (1.5 · Gia tốc - Hiểu)', 'Hiểu', 'Xe máy hãm phanh từ 54 km/h xuống 18 km/h trong 4 s. Gia tốc của xe là:', ['−2,5 m/s²', '−9 m/s²', '2,5 m/s²', '−1,5 m/s²'], 0, ['Đổi đơn vị: 54 km/h = 15 m/s; 18 km/h = 5 m/s ⇒ a = (5 − 15)/4 = −2,5 m/s².']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q7', 'Đề 1 · Câu 7/18 (1.6 · CĐT BĐĐ)', 'Biết', 'Phương trình nào mô tả chuyển động thẳng biến đổi đều?', ['v = 12', 'v = 3 + 2t', 'd = 5t', 'd = 10'], 1, ['v = v₀ + a·t là hàm bậc nhất theo t với a ≠ 0.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q8', 'Đề 1 · Câu 8/18 (1.7 · Sự rơi tự do)', 'Hiểu', 'Thả rơi tự do vật từ độ cao h = 20 m (g = 10 m/s²). Vận tốc ngay trước khi chạm đất là:', ['10 m/s', '14,1 m/s', '20 m/s', '40 m/s'], 2, ['v = √(2gh) = √(2·10·20) = √400 = 20 m/s.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q9', 'Đề 1 · Câu 9/18 (1.9 · Chuyển động ném)', 'Biết', 'Thời gian rơi của vật ném ngang (bỏ qua lực cản) phụ thuộc vào:', ['Khối lượng vật M', 'Vận tốc ném v₀', 'Độ cao ném h (và g)', 'Cả M, v₀ và h'], 2, ['t = √(2h/g) — độc lập với M và v₀!']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q10', 'Đề 1 · Câu 10/18 (2.1 · Tổng hợp lực)', 'Biết', 'Hai lực F₁ = 6 N và F₂ = 8 N tác dụng đồng quy. Hợp lực KHÔNG THỂ nhận giá trị nào?', ['2 N', '10 N', '14 N', '16 N'], 3, ['Điều kiện: |6−8| ≤ F ≤ 6+8 ⇔ 2 N ≤ F ≤ 14 N ⇒ 16 N không thể xảy ra!']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q11', 'Đề 1 · Câu 11/18 (2.2 · Định luật I Newton)', 'Biết', 'Vật đang chuyển động thẳng với tốc độ 5 m/s. Nếu bỗng mọi lực tác dụng lên vật mất đi thì:', ['Vật dừng lại ngay', 'Chậm dần rồi dừng', 'Tiếp tục thẳng đều 5 m/s', 'Đổi hướng'], 2, ['Theo định luật quán tính (Newton I), vật bảo toàn vận tốc cũ.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q12', 'Đề 1 · Câu 12/18 (2.3 · Newton II - Biết)', 'Biết', 'Biểu thức định luật II Newton đúng là:', ['a⃗ = m·F⃗', 'F⃗_hl = m·a⃗', 'F⃗ = v⃗/t', 'm = F⃗·a⃗'], 1, ['Gia tốc cùng hướng với hợp lực, tỉ lệ thuận với F và tỉ lệ nghịch với m.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q13', 'Đề 1 · Câu 13/18 (2.3 · Newton II - Hiểu)', 'Hiểu', 'Vật 2 kg chịu hợp lực 6 N. Nếu hợp lực tăng gấp đôi và khối lượng giảm một nửa thì gia tốc:', ['Giữ nguyên', 'Tăng 2 lần', 'Tăng 4 lần', 'Giảm 2 lần'], 2, ['a = F/m ⇒ (2F)/(m/2) = 4·(F/m) ⇒ tăng 4 lần (từ 3 lên 12 m/s²).']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q14', 'Đề 1 · Câu 14/18 (2.4 · Newton III)', 'Biết', 'Cặp lực – phản lực trong định luật III Newton có đặc điểm:', ['Tác dụng vào cùng 1 vật', 'Triệt tiêu nhau hoàn toàn', 'Tác dụng vào 2 vật khác nhau', 'Không cùng giá'], 2, ['Vì đặt vào 2 vật khác nhau nên KHÔNG cân bằng!']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q15', 'Đề 1 · Câu 15/18 (2.5 · Trọng lực & lực căng)', 'Biết', 'Phát biểu đúng về trọng lượng và khối lượng là:', ['Cả hai đều đổi khi lên Mặt Trăng', 'Trọng lượng không đổi, khối lượng đổi', 'Khối lượng không đổi, trọng lượng đổi theo g', 'Cùng đơn vị kg'], 2, ['P = m·g phụ thuộc gia tốc rơi tự do g tại nơi đặt vật.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q16', 'Đề 1 · Câu 16/18 (2.6 · Ma sát - Biết)', 'Biết', 'Công thức tính độ lớn lực ma sát trượt là:', ['F_mst = μ_t · N', 'F_mst = μ_t · v', 'F_mst = m / N', 'F_mst = μ_t · S'], 0, ['Tỉ lệ với áp lực vuông góc N, không phụ thuộc diện tích tiếp xúc S.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q17', 'Đề 1 · Câu 17/18 (2.6 · Ma sát - Hiểu)', 'Hiểu', 'Kéo vật 12 kg trượt thẳng đều trên sàn ngang bằng lực kéo 30 N (g = 10 m/s²). Hệ số ma sát trượt là:', ['0,20', '0,25', '0,40', '0,50'], 1, ['Thẳng đều ⇒ F_ms = F_k = 30 N ⇒ μ = 30 / (12·10) = 0,25.']);
  addMcq(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-q18', 'Đề 1 · Câu 18/18 (2.7 · Lực cản & lực nâng)', 'Biết', 'Đặc điểm nào của loài cá giúp giảm lực cản khi bơi?', ['Thân dẹt vuông góc hướng bơi', 'Thân thon dài, đầu thuôn nhọn', 'Bề mặt nhám sần sùi', 'Kích thước cực đại'], 1, ['Hình dạng khí động/thủy động học thuôn nhọn giảm tối đa lực cản nước.']);

  // 2 True/False sets Exam 1
  addTF(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-ds1', 'Đề 1 · Phần II Câu I (1.9 · Chuyển động ném)', `Ném ngang một vật nhỏ từ độ cao h = ${proj1H} m với v₀ = ${proj1V0} m/s (lấy g = 10 m/s², bỏ qua cản).`, [
    { label: 'a)', text: 'Thành phần chuyển động theo trục Ox là thẳng đều với v_x = 30 m/s.', answer: true, reason: 'Không có lực ngang nên a_x = 0, v_x = v₀.' },
    { label: 'b)', text: 'Quỹ đạo vật là một nhánh đường thẳng xiên xuống đất.', answer: false, reason: 'y = [g/(2v₀²)]x² là một nhánh PARABOL!' },
    { label: 'c)', text: `Thời gian rơi đến khi chạm đất là ${proj1T} s.`, answer: true, reason: 't = √(2·80/10) = √16 = 4 s.' },
    { label: 'd)', text: `Tầm bay xa trên mặt đất là ${proj1L} m.`, answer: true, reason: 'L = v₀·t = 30 · 4 = 120 m.' },
  ], { kind: 'projectile', title: 'Quỹ đạo ném ngang Đề 1', v0: 30, angleDeg: 0, h0: 80, g: 10, mode: 'horizontal' });

  addTF(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-ds2', 'Đề 1 · Phần II Câu II (2.2–2.4 · 3 định luật Newton)', 'Xét một xe đẩy hàng 20 kg đứng yên rồi được đẩy trên sàn ngang.', [
    { label: 'a)', text: 'Khi đứng yên, hợp lực tác dụng lên xe bằng 0 (ĐL I).', answer: true, reason: 'Trọng lực và phản lực sàn cân bằng nhau.' },
    { label: 'b)', text: 'Để xe tăng tốc 1,5 m/s² (bỏ qua ma sát) cần lực đẩy 30 N.', answer: true, reason: 'F = m·a = 20 · 1,5 = 30 N.' },
    { label: 'c)', text: 'Khối lượng xe càng lớn thì càng dễ thay đổi vận tốc.', answer: false, reason: 'm lớn ⇒ quán tính lớn ⇒ CÀNG KHÓ thay đổi vận tốc!' },
    { label: 'd)', text: 'Lực tay đẩy xe và lực xe đẩy lại tay là cặp lực – phản lực.', answer: true, reason: 'Cùng giá, ngược chiều, bằng độ lớn, tác dụng lên 2 vật khác nhau.' },
  ]);

  // 2 Short answer + 3 Essay Exam 1
  addSA(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-tln1', 'Đề 1 · Phần III Câu 1 (1.6 · CĐT BĐĐ)', 'Hiểu', 'Đoàn tàu đang chạy 36 km/h thì hãm phanh chậm dần đều và dừng hẳn sau 2 phút. Tính quãng đường hãm phanh (m).', '600', ['v₀ = 36 km/h = 10 m/s; t = 2 phút = 120 s; v = 0.', 'a = (0 − 10) / 120 = −1/12 m/s².', 's = v₀t + ½at² = 10(120) + ½(−1/12)(120²) = 1200 − 600 = 600 m.'], 'm');
  addSA(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-tln2', 'Đề 1 · Phần III Câu 2 (2.8 · Động lực học)', 'Hiểu', 'Vật 2 kg nghỉ trên sàn ngang (bỏ qua ma sát), đi được 1 m trong 0,5 s khi chịu lực kéo ngang F. Tính F (N).', '16', ['s = ½at² ⇒ a = 2s / t² = 2(1) / 0,25 = 8 m/s².', 'F = m·a = 2 · 8 = 16 N.'], 'N');
  addSA(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-tl1', 'Đề 1 · Tự luận 1 (2.1 · Tổng hợp lực)', 'Vận dụng', 'Hai lực F₁ = 30 N và F₂ = 40 N cùng đặt tại O hợp nhau góc 60°. Tính độ lớn hợp lực F (làm tròn 1 chữ số).', '60,8', ['F² = F₁² + F₂² + 2F₁F₂·cos 60° = 900 + 1600 + 1200 = 3700.', 'F = √3700 ≈ 60,8 N.', 'Nhận xét: nằm trong khoảng [|30−40|; 30+40] = [10; 70] N.'], 'N');
  addSA(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-tl2', 'Đề 1 · Tự luận 2 (2.5 · Trọng lực & lực căng)', 'Vận dụng', 'Treo vật nặng m = 4 kg vào trần nhà bằng hai sợi dây đối xứng hợp với phương ngang góc 30° (g = 10 m/s²). Tính lực căng T mỗi dây.', '40', ['P = mg = 40 N. Theo phương thẳng đứng: 2·T·sin 30° = P.', '2·T·0,5 = 40 ⇒ T = 40 N!', 'Kiểm chứng: khi dây càng nằm ngang (góc nhỏ), T tăng rất mạnh dễ đứt dây!'], 'N', { kind: 'force-diagram', title: 'Cân bằng vật treo 2 dây 30°', surface: 'pulley', angleDeg: 30, forces: [{ label: 'T₁=40N', dirDeg: 30, magnitude: 3.2, colorKey: 'accent' }, { label: 'T₂=40N', dirDeg: 150, magnitude: 3.2, colorKey: 'accent' }, { label: 'P=40N', dirDeg: 270, magnitude: 3.2, colorKey: 'accent2' }], equation: '2T·sin30° = P ⇒ T = P = 40 N' });
  addSA(3, 'Đề 1 · Chuẩn PDF', 'vl10-03-tl3', 'Đề 1 · Tự luận 3 (2.8 · Mp ngang có ma sát)', 'Vận dụng', 'Toa tàu m = 80 tấn chạy thẳng đều dưới lực kéo ngang F = 6·10⁴ N (g = 10 m/s²). Tìm hệ số ma sát μ.', '0,075', ['Đổi m = 80 tấn = 80 000 kg = 8·10⁴ kg ⇒ N = P = mg = 8·10⁵ N.', 'Chạy đều ⇒ a = 0 ⇒ F_ms = F = 6·10⁴ N.', 'μ = F_ms / N = (6·10⁴) / (8·10⁵) = 0,075.']);

  // ==================== CHƯƠNG 4: ĐỀ THI THỬ SỐ 2 (FULL 18 TN + 2 Đ/S + 2 TLN + 3 TL) ====================
  scenes.push({
    id: 'vl10-04-bumper', kind: 'chapter-bumper', chapterIndex: 4, chapterTitle: 'Đề 2 · Biến thể mới', chapterCode: '04',
    title: 'Đề thi thử số 2 — Bộ số liệu mới\n(Đầy đủ 4 phần theo PDF)', tagline: 'Rèn tốc độ giải nhanh 50 phút & kiểm soát đơn vị tuyệt đối',
    objectives: ['Phủ lại toàn bộ 17 đơn vị kiến thức bằng bài tập biến thể mới'],
    durationSec: 20, narrationLang: 'vi', narration: 'Chương bốn: Đề thi thử số hai với toàn bộ số liệu mới.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q1', 'Đề 2 · Câu 1/18 (1.1)', 'Hiểu', 'Vận động viên chạy tròn đúng 1 vòng sân chu vi 400 m. Quãng đường s và độ dịch chuyển d lần lượt là:', ['400 m và 400 m', '400 m và 0 m', '0 m và 400 m', '0 m và 0 m'], 1, ['Về đúng vị trí xuất phát ⇒ điểm đầu trùng điểm cuối ⇒ d = 0 m, s = 400 m.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q2', 'Đề 2 · Câu 2/18 (1.2)', 'Biết', 'Người bơi vuông góc dòng sông với v = 4 m/s, nước chảy 3 m/s. Vận tốc tổng hợp so với bờ là:', ['1 m/s', '5 m/s', '7 m/s', '3,5 m/s'], 1, ['Vuông góc: v = √(4² + 3²) = 5 m/s.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q3', 'Đề 2 · Câu 3/18 (1.3)', 'Biết', 'Để đo tốc độ TRUNG BÌNH của xe lăn trên máng nghiêng ta nên dùng:', ['1 cổng quang điện', '2 cổng quang điện cách nhau s', '1 thước kẻ không đo t', 'Cân điện tử'], 1, ['Cổng 1 kích hoạt, cổng 2 ngắt thời gian để tính v_tb = s₁₂ / t₁₂.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q4', 'Đề 2 · Câu 4/18 (1.4)', 'Hiểu', 'Đoạn nằm ngang trên đồ thị d–t biểu thị vật đang:', ['Chuyển động nhanh dần', 'Chuyển động thẳng đều', 'Đứng yên', 'Chuyển động ngược chiều'], 2, ['d không đổi theo t ⇒ độ dốc = 0 ⇒ v = 0.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q5', 'Đề 2 · Câu 5/18 (1.5)', 'Biết', 'Vật có v₀ = 2 m/s, a = −0,5 m/s². Tại t = 0 chuyển động là:', ['Nhanh dần đều', 'Chậm dần đều', 'Thẳng đều', 'Rơi tự do'], 1, ['Tích v₀·a = 2·(−0,5) = −1 < 0 ⇒ chậm dần đều.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q6', 'Đề 2 · Câu 6/18 (1.5)', 'Hiểu', 'Tàu rời ga tăng từ 0 lên 36 km/h trong 20 s. Gia tốc là:', ['0,5 m/s²', '1,8 m/s²', '2 m/s²', '5 m/s²'], 0, ['36 km/h = 10 m/s ⇒ a = 10 / 20 = 0,5 m/s².']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q7', 'Đề 2 · Câu 7/18 (1.6)', 'Biết', 'Công thức độc lập thời gian của CĐT biến đổi đều là:', ['v² − v₀² = 2ad', 'v − v₀ = ad', 'v² + v₀² = 2ad', 'd = v² / a'], 0, ['Khử t từ v = v₀+at và d = v₀t+½at².']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q8', 'Đề 2 · Câu 8/18 (1.7)', 'Hiểu', 'Vật rơi tự do từ độ cao 45 m (g = 10 m/s²). Thời gian rơi là:', ['2 s', '3 s', '4,5 s', '9 s'], 1, ['t = √(2·45/10) = √9 = 3 s.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q9', 'Đề 2 · Câu 9/18 (1.9)', 'Biết', 'Ném ngang với v₀ = 5 m/s đạt tầm xa L = 15 m. Thời gian rơi là:', ['2 s', '3 s', '4 s', '75 s'], 1, ['L = v₀·t ⇒ t = L / v₀ = 15 / 5 = 3 s.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q10', 'Đề 2 · Câu 10/18 (2.1)', 'Biết', 'Hợp lực của hai lực cùng phương ngược chiều F₁ = 15 N, F₂ = 9 N có độ lớn:', ['24 N', '12 N', '6 N', '17,5 N'], 2, ['Ngược chiều: F = |15 − 9| = 6 N theo hướng F₁.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q11', 'Đề 2 · Câu 11/18 (2.2)', 'Biết', 'Khi ô tô đang chạy thẳng mà phanh gấp, hành khách có xu hướng:', ['Ngả người ra sau', 'Chúi người về phía trước', 'Nghiêng sang trái', 'Ngồi yên tuyệt đối'], 1, ['Do quán tính, phần thân trên vẫn muốn giữ vận tốc tiến về trước.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q12', 'Đề 2 · Câu 12/18 (2.3)', 'Biết', 'Đại lượng đặc trưng cho mức quán tính của vật là:', ['Tốc độ', 'Lực tác dụng', 'Khối lượng', 'Thời gian'], 2, ['Khối lượng m càng lớn, vật càng khó tăng/giảm tốc.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q13', 'Đề 2 · Câu 13/18 (2.3)', 'Hiểu', 'Vật 5 kg chịu lực kéo 25 N và lực cản 10 N ngược chiều. Gia tốc vật là:', ['5 m/s²', '3 m/s²', '7 m/s²', '2 m/s²'], 1, ['F_hl = 25 − 10 = 15 N ⇒ a = 15 / 5 = 3 m/s².']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q14', 'Đề 2 · Câu 14/18 (2.4)', 'Biết', 'Vì sao khi chèo thuyền, người ta đẩy mái chèo về phía sau thì thuyền tiến tới?', ['Lực ma sát đẩy thuyền', 'Phản lực của nước đẩy mái chèo tới', 'Quán tính của nước', 'Trọng lực giảm đi'], 1, ['Ứng dụng trực tiếp định luật III Newton.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q15', 'Đề 2 · Câu 15/18 (2.5)', 'Biết', 'Trọng lượng của vật m = 6 kg tại nơi có g = 9,8 m/s² là:', ['6 N', '58,8 N', '60 N', '9,8 N'], 1, ['P = m·g = 6 · 9,8 = 58,8 N.']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q16', 'Đề 2 · Câu 16/18 (2.6)', 'Biết', 'Lực ma sát NGHỈ giữ vai trò có lợi nào trong đời sống?', ['Mài mòn lốp xe', 'Giúp người bước đi và xe bám đường', 'Làm nóng ổ bi', 'Cản trở máy bay'], 1, ['Không có ma sát nghỉ, bàn chân và bánh xe sẽ trượt tại chỗ!']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q17', 'Đề 2 · Câu 17/18 (2.6)', 'Hiểu', 'Vật 10 kg (μ = 0,4, g = 10) chịu lực kéo ngang F = 35 N từ trạng thái nghỉ. Trạng thái vật?', ['Chuyển động nhanh dần', 'Đứng yên (F < F_ms,max)', 'Chuyển động đều', 'Lơ lửng'], 1, ['F_ms,max ≈ μmg = 40 N > 35 N ⇒ vật chưa trượt!']);
  addMcq(4, 'Đề 2 · Biến thể mới', 'vl10-04-q18', 'Đề 2 · Câu 18/18 (2.7)', 'Biết', 'Lực đẩy Archimedes khác lực nâng cánh máy bay ở điểm:', ['Archimedes chỉ có khi vật bay nhanh', 'Archimedes tồn tại cả khi vật đứng yên', 'Lực nâng không cần chất lưu', 'Không khác nhau'], 1, ['Archimedes do áp suất thủy tĩnh; lực nâng do chuyển động tương đối với dòng chất lưu.']);

  addTF(4, 'Đề 2 · Biến thể mới', 'vl10-04-ds1', 'Đề 2 · Phần II Câu I (Ném xiên)', 'Ném xiên vật từ mặt đất với v₀ = 20 m/s, góc ném α = 30° (g = 10 m/s², bỏ qua cản).', [
    { label: 'a)', text: 'Vận tốc ngang ban đầu v_0x = 10√3 m/s.', answer: true, reason: 'v_0x = 20·cos 30° = 10√3 m/s.' },
    { label: 'b)', text: 'Tại đỉnh cao nhất, vận tốc vật bằng 0.', answer: false, reason: 'v_y = 0 nhưng v_x = 10√3 m/s ≠ 0!' },
    { label: 'c)', text: 'Độ cao cực đại H_max = 5 m.', answer: true, reason: 'H = (20²·sin²30°)/(2·10) = (400·0,25)/20 = 5 m.' },
    { label: 'd)', text: 'Để tầm xa L lớn nhất với cùng v₀ thì góc ném là 45°.', answer: true, reason: 'sin 2α cực đại = 1 ⇔ 2α = 90° ⇔ α = 45°.' },
  ], { kind: 'projectile', title: 'Ném xiên v₀=20 m/s, α=30°', v0: 20, angleDeg: 30, h0: 0, g: 10, mode: 'oblique' });

  addTF(4, 'Đề 2 · Biến thể mới', 'vl10-04-ds2', 'Đề 2 · Phần II Câu II (Newton & Quán tính)', 'Một ô tô 1 000 kg chạy thẳng đều 20 m/s trên đường ngang (F_kéo = 2 000 N).', [
    { label: 'a)', text: 'Tổng lực cản và ma sát ngược chiều bằng 2 000 N.', answer: true, reason: 'Chạy đều ⇒ hợp lực bằng 0 ⇒ F_cản = F_kéo.' },
    { label: 'b)', text: 'Nếu tăng F_kéo lên 4 000 N, gia tốc xe là 2 m/s².', answer: true, reason: 'a = (4000 − 2000) / 1000 = 2 m/s².' },
    { label: 'c)', text: 'Lực ma sát bánh xe và lực đẩy Trái Đất lên xe là cặp lực–phản lực.', answer: false, reason: 'Chúng khác loại lực và không đối ứng cùng tương tác!' },
    { label: 'd)', text: 'Đổi sang chở hàng gấp đôi khối lượng thì quán tính tăng gấp đôi.', answer: true, reason: 'Quán tính tỉ lệ thuận với khối lượng m.' },
  ]);

  addSA(4, 'Đề 2 · Biến thể mới', 'vl10-04-tln1', 'Đề 2 · Phần III Câu 1 (1.6 · CĐT BĐĐ)', 'Hiểu', 'Xe đang chạy 10 m/s tăng tốc đều với a = 2 m/s² trên quãng đường 75 m. Tìm vận tốc cuối v.', '20', ['v² − v₀² = 2as ⇒ v² = 100 + 2·2·75 = 400.', 'v = √400 = 20 m/s.'], 'm/s');
  addSA(4, 'Đề 2 · Biến thể mới', 'vl10-04-tln2', 'Đề 2 · Phần III Câu 2 (2.8 · Kéo nghiêng)', 'Hiểu', 'Kéo vật 10 kg nằm ngang bằng lực F = 50 N hợp góc 60° so với mặt sàn (bỏ qua ma sát). Tính gia tốc a.', '2,5', ['Chiếu lên Ox: F·cos 60° = m·a.', 'a = (50 · 0,5) / 10 = 2,5 m/s².'], 'm/s²');
  addSA(4, 'Đề 2 · Biến thể mới', 'vl10-04-tl1', 'Đề 2 · Tự luận 1 (2.1 · Cân bằng lực)', 'Vận dụng', 'Một đèn giao thông 15 kg được treo đối xứng bởi 2 dây hợp nhau góc 120° (g = 10 m/s²). Tính lực căng mỗi dây.', '150', ['P = 150 N. Mỗi dây hợp phương thẳng đứng góc 60°.', '2·T·cos 60° = P ⇒ T = P = 150 N!'], 'N');
  addSA(4, 'Đề 2 · Biến thể mới', 'vl10-04-tl2', 'Đề 2 · Tự luận 2 (2.5 · Thang máy tăng tốc)', 'Vận dụng', 'Vật 5 kg treo trên dây trong thang máy đi lên nhanh dần đều với a = 2 m/s² (g = 10 m/s²). Tính lực căng T.', '60', ['Chọn chiều dương hướng lên: T − P = m·a.', 'T = m(g + a) = 5(10 + 2) = 60 N (lớn hơn trọng lượng 50 N!).'], 'N');
  addSA(4, 'Đề 2 · Biến thể mới', 'vl10-04-tl3', 'Đề 2 · Tự luận 3 (2.8 · Dốc nghiêng có ma sát)', 'Vận dụng', `Vật trượt không vận tốc đầu xuống dốc dài 10 m nghiêng 30°, μ = 0,2 (g = 10 m/s²). Tìm gia tốc a (làm tròn 2 chữ số).`, `${incA.toFixed(2)}`, ['N = mg·cos 30° ⇒ F_ms = μmg·cos 30°.', 'a = g(sin 30° − μ·cos 30°) = 10(0,5 − 0,2·0,866) ≈ 3,27 m/s².'], 'm/s²', { kind: 'force-diagram', title: 'Sơ đồ dốc nghiêng Đề 2', surface: 'incline', angleDeg: 30, forces: [{ label: 'N⃗', dirDeg: 120, magnitude: 3, colorKey: 'ok' }, { label: 'P⃗', dirDeg: 270, magnitude: 3.6, colorKey: 'accent2' }, { label: 'F⃗_ms', dirDeg: 30, magnitude: 1.5, colorKey: 'warn' }], equation: 'a ≈ 3,27 m/s²' });

  // ==================== CHƯƠNG 5: CHUYÊN ĐỀ VDC & THỰC HÀNH ====================
  scenes.push({
    id: 'vl10-05-bumper', kind: 'chapter-bumper', chapterIndex: 5, chapterTitle: 'Thực hành & VDC', chapterCode: '05',
    title: '6 Bài toán Thực hành &\nVận dụng cao điểm 9 → 10', tagline: 'Rơi tự do giây cuối · Ném ngang vách đá · Lực cản v_max · Sai số đo g',
    objectives: ['Xử lý gọn các dạng toán phân loại khó trên VietJack & Loigiaihay'],
    durationSec: 18, narrationLang: 'vi', narration: 'Chương năm: Sáu bài toán thực hành và vận dụng cao chinh phục điểm mười.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  addSA(5, 'Thực hành & VDC', 'vl10-05-v1', 'VDC 1 · Quãng đường rơi trong giây cuối', 'Vận dụng cao', 'Thả rơi tự do một hòn sỏi (g = 10 m/s²). Trong giây cuối cùng vật rơi được 25 m. Tính độ cao ban đầu h.', '45', ['Δs = ½gt² − ½g(t−1)² = g(t − 0,5) = 25.', '⇒ t − 0,5 = 2,5 ⇒ t = 3 s.', 'h = ½·10·3² = 45 m!'], 'm', { kind: 'freefall-strobe', title: 'Giây thứ 3 rơi đúng 25 m!', heightM: 45, g: 10 }, 92);
  addSA(5, 'Thực hành & VDC', 'vl10-05-v2', 'VDC 2 · Góc chạm đất của vật ném ngang', 'Vận dụng cao', 'Từ h = 80 m ném ngang v₀ = 40 m/s (g = 10). Góc giữa vận tốc chạm đất và phương ngang là bao nhiêu độ?', '45', ['t = √(2·80/10) = 4 s ⇒ v_y = g·t = 40 m/s.', 'tan φ = v_y / v₀ = 40 / 40 = 1 ⇒ φ = 45°!'], '°', { kind: 'projectile', title: 'v_x = v_y = 40 m/s ⇒ φ = 45°', v0: 40, angleDeg: 0, h0: 80, g: 10, mode: 'horizontal' }, 90);
  addSA(5, 'Thực hành & VDC', 'vl10-05-v3', 'VDC 3 · Lực cản không khí khi rơi', 'Vận dụng cao', 'Vật 2,5 kg rơi từ h = 100 m không vận tốc đầu mất 20 s (g = 10 m/s²). Tính lực cản trung bình F_c.', '23,75', ['h = ½at² ⇒ a = 200 / 400 = 0,5 m/s².', 'P − F_c = ma ⇒ F_c = m(g − a) = 2,5·(10 − 0,5) = 23,75 N.'], 'N', { kind: 'none' }, 90);
  addSA(5, 'Thực hành & VDC', 'vl10-05-v4', 'VDC 4 · Vận tốc rơi cực đại (lực cản v²)', 'Vận dụng cao', 'Quả cầu m = 1 kg rơi có lực cản F_c = k·v² với k = 0,04 N·s²/m² (g = 10). Tìm vận tốc giới hạn v_max.', '15,8', ['Đạt v_max khi P = F_c ⇔ mg = k·v_max².', 'v_max = √(10 / 0,04) = √250 ≈ 15,8 m/s.'], 'm/s', { kind: 'none' }, 90);
  addSA(5, 'Thực hành & VDC', 'vl10-05-v5', 'VDC 5 · Xử lí số liệu thực hành đo g', 'Vận dụng', 'Đo rơi quãng s = 0,400 m thu được 3 lần t: 0,285 s; 0,286 s; 0,284 s. Tính ḡ (m/s², làm tròn 2 chữ số).', '9,85', ['t̄ = (0,285 + 0,286 + 0,284) / 3 = 0,285 s.', 'ḡ = 2s / t̄² = 0,8 / 0,285² ≈ 9,85 m/s².'], 'm/s²', { kind: 'none' }, 88);
  addSA(5, 'Thực hành & VDC', 'vl10-05-v6', 'VDC 6 · Phanh khẩn cấp trước chướng ngại vật', 'Vận dụng', 'Xe chạy 72 km/h thấy vật cản cách 45 m thì hãm phanh với μ = 0,5 (g = 10). Xe dừng kịp hay va chạm?', 'Dừng kịp (40 m)', ['v₀ = 72/3,6 = 20 m/s. Gia tốc hãm a = −μg = −5 m/s².', 's_hãm = v₀² / (2|a|) = 400 / 10 = 40 m < 45 m ⇒ DỪNG KỊP (cách 5 m)!'], undefined, { kind: 'none' }, 90);

  // ==================== CHƯƠNG 5B: ĐỀ 3 MINI & FLASHCARDS 17 MỤC PDF ====================
  scenes.push({
    id: 'vl10-05b-bumper', kind: 'chapter-bumper', chapterIndex: 5, chapterTitle: 'Thực hành & VDC', chapterCode: '05B',
    title: 'Mở rộng Đề 3 Mini &\nThẻ nhớ nhanh 17 mục PDF', tagline: '6 bài tập bản chất VietJack/Loigiaihay + 4 flashcard chốt hạ lý thuyết',
    objectives: ['Phản xạ tức thì mọi câu lý thuyết & bài tập tính toán phân loại'],
    durationSec: 22, narrationLang: 'vi', narration: 'Phần mở rộng đề ba mini và thẻ nhớ nhanh giúp các em phủ kín tuyệt đối 17 mục kiến thức trong ma trận PDF.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  addSA(5, 'Thực hành & VDC', 'vl10-05b-e1', 'Mở rộng 1 · Thuyền qua sông bị nước đẩy dạt', 'Vận dụng', 'Sông rộng 120 m, nước chảy 3 m/s. Người bơi vuông góc bờ với v = 4 m/s so với nước. Tính độ dạt theo dòng nước khi sang bờ kia.', '90', ['Thời gian sang sông chỉ phụ thuộc vận tốc vuông góc: t = 120 / 4 = 30 s.', 'Độ dạt theo dòng nước: d_x = v_nước · t = 3 · 30 = 90 m!'], 'm', { kind: 'none' }, 95);
  addSA(5, 'Thực hành & VDC', 'vl10-05b-e2', 'Mở rộng 2 · Hai vật nối dây qua sàn ngang', 'Vận dụng cao', 'Hai vật m₁ = 2 kg và m₂ = 3 kg nối dây không dãn trên sàn nhẵn. Kéo m₁ bằng F = 20 N theo phương ngang. Tính lực căng dây T nối giữa hai vật.', '12', ['Gia tốc cả hệ: a = F / (m₁ + m₂) = 20 / 5 = 4 m/s².', 'Xét riêng vật m₂: T = m₂ · a = 3 · 4 = 12 N!'], 'N', { kind: 'none' }, 105);
  addSA(5, 'Thực hành & VDC', 'vl10-05b-e3', 'Mở rộng 3 · Sai số tuyệt đối phép đo g', 'Vận dụng', '3 lần đo gia tốc rơi tự do cho: 9,80; 9,84; 9,88 (m/s²). Tính sai số tuyệt đối trung bình Δḡ.', '0,027', ['ḡ = (9,80 + 9,84 + 9,88) / 3 = 9,84 m/s².', 'Δḡ = (|9,80−9,84| + 0 + |9,88−9,84|) / 3 = 0,08 / 3 ≈ 0,027 m/s².'], 'm/s²', { kind: 'none' }, 95);
  addSA(5, 'Thực hành & VDC', 'vl10-05b-e4', 'Mở rộng 4 · Ném xiên chạm đất cùng độ cao', 'Vận dụng', 'Ném xiên quả bóng từ mặt đất với v₀ = 20 m/s, góc 45° (g = 10 m/s²). Tính tầm bay xa cực đại L.', '40', ['L = (v₀² · sin 2α) / g = (400 · sin 90°) / 10 = 40 m!'], 'm', { kind: 'projectile', title: 'Góc 45° đạt tầm xa cực đại L = 40 m', v0: 20, angleDeg: 45, h0: 0, g: 10, mode: 'oblique' }, 95);
  addSA(5, 'Thực hành & VDC', 'vl10-05b-e5', 'Mở rộng 5 · Thời gian phanh trên dốc xuống', 'Vận dụng cao', 'Xe đang trượt xuống dốc 30° có μ = 0,2 và g = 10 m/s². Nếu muốn xe trượt ĐỀU xuống dốc (a = 0), hệ số ma sát μ cần bằng bao nhiêu (làm tròn 2 chữ số)?', '0,58', ['a = 0 ⇔ g(sin 30° − μ·cos 30°) = 0 ⇔ μ = tan 30° = √3/3 ≈ 0,58!'], undefined, { kind: 'none' }, 95);

  scenes.push({
    id: 'vl10-05b-recap-deck', kind: 'formula-grid', chapterIndex: 5, chapterTitle: 'Thực hành & VDC',
    title: 'Bảng 4 Thẻ nhớ Lý thuyết & Thực hành PDF', subtitle: 'Quét trọn các khái niệm dễ ra câu Biết/Hiểu!',
    level: 'Biết', durationSec: 210, thinkSec: 0, revealAtFrac: 0.5,
    cards: [
      { tag: '1.3 & 1.8', title: 'Cổng quang điện', formula: 'Δt ≈ 0,001 s', note: 'Loại bỏ sai số phản xạ; 1 cổng đo v tức thời, nam châm + cổng đo g.' },
      { tag: '1.2', title: 'Tính tương đối vận tốc', formula: 'v⃗₁₃ = v⃗₁₂ + v⃗₂₃', note: 'Quỹ đạo và vận tốc phụ thuộc hệ quy chiếu (vật làm mốc).' },
      { tag: '2.5', title: 'Khối lượng vs Trọng lượng', formula: 'P = m · g', note: 'm (kg) không đổi; P (N) đổi theo vĩ độ và độ cao (Mặt Trăng ≈ 1/6).' },
      { tag: '2.7', title: 'Lực nâng khí động học', formula: 'F_nâng ≠ F_A', note: 'Chỉ có khi vật chuyển động trong chất lưu; Archimedes có cả khi nghỉ.' },
    ],
    diagram: { kind: 'none' },
    narrationLang: 'vi',
    narration: 'Bốn thẻ nhớ chốt hạ lý thuyết thực hành: cổng quang điện, tính tương đối vận tốc, phân biệt khối lượng với trọng lượng và phân biệt lực nâng khí động học với lực đẩy Archimedes.',
  });

  // ==================== CHƯƠNG 6: BẪY, CHƯƠNG 7: CÔNG THỨC & CHƯƠNG 8: OUTRO ====================
  scenes.push({
    id: 'vl10-06-bumper', kind: 'chapter-bumper', chapterIndex: 6, chapterTitle: 'Phòng khám Bẫy Vật lí', chapterCode: '06',
    title: '6 Bẫy Vật lí 10 khiến học sinh mất điểm oan', tagline: 'Chỉ cần soát 6 dòng này, điểm số tăng vọt ngay tức thì!',
    objectives: ['Không sai đơn vị km/h ↔ m/s, dấu gia tốc, góc ném và N trên dốc'],
    durationSec: 18, narrationLang: 'vi', narration: 'Chương sáu: Phòng khám sáu cái bẫy Vật lí 10.', diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  const phyTraps = [
    { id: 'vl10-06-t1', title: 'Bẫy 1 · Quên đổi km/h sang m/s', wt: 'Thay thẳng 36 hoặc 54 vào công thức', wd: 'Sai lệch kết quả gấp 3,6 lần hoặc 13 lần!', rt: 'Luôn chia 3,6 trước khi bấm máy', rd: '36→10; 54→15; 72→20; 90→25 m/s.', exp: 'Kiểm tra hệ đơn vị SI (m, s, kg, N) cho MỌI dữ kiện trước khi giải.' },
    { id: 'vl10-06-t2', title: 'Bẫy 2 · Đồng nhất "a < 0" với "chậm dần"', wt: 'Thấy a = −2 m/s² kết luận ngay chậm dần', wd: 'Nếu vật đi theo chiều âm (v < 0), a < 0 lại là NHANH dần!', rt: 'Xét tích a·v (cùng dấu nhanh, trái dấu chậm)', rd: 'a·v > 0: nhanh dần. a·v < 0: chậm dần.', exp: 'Dấu của a chỉ phụ thuộc chiều dương trục Ox ta tự chọn!' },
    { id: 'vl10-06-t3', title: 'Bẫy 3 · Vận tốc tại đỉnh ném xiên = 0', wt: 'Viết v_đỉnh = 0 m/s', wd: 'Chỉ có thành phần thẳng đứng v_y = 0 tại đỉnh!', rt: 'v_đỉnh = v_x = v₀·cos α ≠ 0', rd: 'Chuyển động ngang vẫn diễn ra đều xuyên suốt hành trình.', exp: 'Rất hay xuất hiện trong Câu I Đúng–Sai!' },
    { id: 'vl10-06-t4', title: 'Bẫy 4 · Lực & phản lực cân bằng nhau', wt: 'Trừ lực phản lực khỏi hợp lực của 1 vật', wd: 'Nhầm nghiêm trọng bản chất định luật III Newton.', rt: 'Chỉ cộng các lực tác dụng lên CÙNG 1 VẬT', rd: 'Lực & phản lực tác dụng lên 2 vật khác nhau.', exp: 'Vẽ sơ đồ vật tự do (FBD) cô lập đúng 1 vật đang xét!' },
    { id: 'vl10-06-t5', title: 'Bẫy 5 · Ghi N = mg trên dốc nghiêng', wt: 'Dùng luôn F_ms = μmg', wd: 'Bỏ quên góc nghiêng α làm sai toàn bộ câu Tự luận 2.8!', rt: 'Trên dốc nghiêng: N = mg·cos α', rd: 'Thành phần kéo dọc dốc là P_x = mg·sin α.', exp: 'Khi α → 0°: cos 0° = 1 (về mặt ngang), sin 0° = 0 (không trượt!).' },
    { id: 'vl10-06-t6', title: 'Bẫy 6 · Kéo vật nghiêng lên nhưng giữ N = mg', wt: 'Lấy F_ms = μmg dù lực kéo chếch lên', wd: 'Thiếu thành phần thẳng đứng F·sin α làm giảm áp lực.', rt: 'Kéo lên: N = mg − F·sin α', rd: 'Đẩy xuống nghiêng: N = mg + F·sin α.', exp: 'Đó là lý do kéo vali nghiêng lên nhẹ hơn đẩy chúi xuống!' },
  ];
  phyTraps.forEach((t) => {
    scenes.push({
      id: t.id, kind: 'trap-clinic', chapterIndex: 6, chapterTitle: 'Phòng khám Bẫy Vật lí', title: t.title, level: 'Chiến lược', durationSec: 58,
      wrongTitle: t.wt, wrongText: t.wd, rightTitle: t.rt, rightText: t.rd, explanation: t.exp, diagram: { kind: 'none' },
      narrationLang: 'vi', narration: `${t.title}. ${t.rt}. ${t.exp}`, thinkSec: 0, revealAtFrac: 0.5,
    });
  });

  scenes.push({
    id: 'vl10-07-formulas', kind: 'formula-grid', chapterIndex: 7, chapterTitle: 'Bảng công thức vàng',
    title: 'Bảng 6 Công thức Vàng Vật lí 10 HKI', subtitle: 'Chụp màn hình ôn lại 5 phút trước giờ thi!', level: 'Biết', durationSec: 180, thinkSec: 0, revealAtFrac: 0.5,
    cards: [
      { tag: '1.6 CĐT BĐĐ', title: 'Vận tốc & Quãng đường', formula: 'v² − v₀² = 2ad', note: 'v = v₀ + at; d = v₀t + ½at²' },
      { tag: '1.7 Rơi tự do', title: 'Độ cao & Chạm đất', formula: 't = √(2h/g)', note: 'v = √(2gh); g = 2s/t²' },
      { tag: '1.9 Ném ngang', title: 'Tầm bay xa', formula: 'L = v₀√(2h/g)', note: 'y = (g / 2v₀²)·x²' },
      { tag: '2.1 Hợp lực', title: 'Quy tắc hình bình hành', formula: 'F² = F₁²+F₂²+2F₁F₂cosα', note: '|F₁−F₂| ≤ F ≤ F₁+F₂' },
      { tag: '2.3 Newton II', title: 'Định luật cơ bản', formula: 'F⃗_hl = m·a⃗', note: 'Định luật III: F⃗_AB = −F⃗_BA' },
      { tag: '2.6 Ma sát', title: 'Trượt & Dốc nghiêng', formula: 'F_mst = μ·N', note: 'Dốc: N = mg·cos α; P_x = mg·sin α' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'vi', narration: 'Sáu công thức vàng này giải quyết hơn 90 phần trăm bài tập Vật lí 10 cuối học kỳ một. Hãy kiểm tra đơn vị SI trước mỗi phép tính.',
  });

  scenes.push({
    id: 'vl10-08-checklist', kind: 'checklist', chapterIndex: 8, chapterTitle: 'Checklist & Tổng kết',
    title: 'Checklist 50 phút phòng thi Vật lí 10', subtitle: 'Ngắn gọn, sắc bén, không thừa một giây', level: 'Chiến lược', durationSec: 80, thinkSec: 0, revealAtFrac: 0.5,
    items: [
      { tag: 'PHÚT 0–15', text: 'Hoàn thành 18 câu Phần I (TN)', detail: 'Đổi km/h → m/s, gạch chân từ "KHÔNG ĐÚNG / SAI".' },
      { tag: 'PHÚT 15–27', text: 'Giải 2 câu Đúng/Sai Phần II (8 ý)', detail: 'Chú ý parabol ném ngang, v_đỉnh ≠ 0 và cặp lực – phản lực.' },
      { tag: 'PHÚT 27–33', text: 'Giải 2 câu Trả lời ngắn Phần III', detail: 'Kiểm tra chữ số làm tròn & đơn vị đề bài yêu cầu.' },
      { tag: 'PHÚT 33–47', text: 'Trình bày 3 câu Tự luận (30%)', detail: 'Vẽ hình + chọn hệ trục Oxy + chiếu phương trình + kết luận đơn vị.' },
      { tag: 'PHÚT 47–50', text: 'Soát lại dấu & mã đề trên phiếu', detail: 'Đảm bảo tô đủ 18 + 8 + 2 ô và không bỏ trống câu nào!' },
    ],
    diagram: { kind: 'none' }, narrationLang: 'vi', narration: '50 phút Vật lí trôi rất nhanh: 15 phút trắc nghiệm, 12 phút đúng sai, 6 phút trả lời ngắn, 14 phút tự luận và 3 phút soát lại dấu và đơn vị.',
  });

  scenes.push({
    id: 'vl10-08-outro', kind: 'outro', chapterIndex: 8, chapterTitle: 'Checklist & Tổng kết', title: 'Tổng kết',
    headline: 'Tự tin bứt phá điểm 10 Vật lí 10 HK1!',
    summaryStats: [
      { value: '94+ phút', label: 'Mô phỏng lực & quỹ đạo động' },
      { value: '68 ý hỏi', label: '2 đề full + 6 VDC' },
      { value: '17 mục', label: 'Đủ bảng PDF 2026–2027' },
      { value: '6 bẫy', label: 'Đã khóa sạch lỗi sai' },
    ],
    nextSteps: [
      'Tự bấm giờ 50 phút làm lại Đề số 2 và vẽ đầy đủ sơ đồ lực.',
      'Ôn thêm 1 lượt các định nghĩa thực hành cổng quang điện (1.3, 1.8).',
      'Tiếp tục với video Tiếng Anh 10, Toán 10 và Ngữ văn 10!',
    ],
    sources: [
      'Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf',
      'vietjack.com · Vật lí 10 KNTT Bài 11, 12, 17, 19',
      'loigiaihay.com · Đề thi HK1 Vật lí 10',
      'github.com/nexu-io/open-design (HyperFrames style)',
    ],
    durationSec: 60, narrationLang: 'vi', narration: 'Chúc các em đạt kết quả rực rỡ nhất trong bài kiểm tra Vật lí 10 cuối học kỳ một năm học 2026–2027!',
    diagram: { kind: 'none' }, thinkSec: 0, revealAtFrac: 0.5,
  });

  return scenes;
}

export const VAT_LI_10_COURSE: SubjectCourse = {
  id: 'vat-li-10',
  shortName: 'Vật lí 10',
  subjectLabel: 'Vật lí 10 · HK1',
  title: 'Vật lí 10 — Ôn thi Cuối HKI 2026–2027',
  subtitle: 'Động học (1.1–1.9) & Động lực học (2.1–2.8) — Mô phỏng trực quan',
  matrixFile: 'Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf',
  examDurationMin: 50,
  schoolYear: '2026-2027',
  outputFileName: 'vat-li-10-ck1-2026-2027-masterclass.mp4',
  musicProfile: {
    bpm: 108,
    rootMidi: 64, // E4 cosmic Kurzgesagt pulse
    scale: 'minor',
    style: 'physics-pulse',
  },
  scenes: buildVatLiScenes(),
};
