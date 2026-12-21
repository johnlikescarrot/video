/**
 * VẬT LÍ 10 – CUỐI HKI 2026–2027 (theo ma trận PDF: 70% TN + 30% TL, 50 phút)
 * Phần I: 18 câu TNKQ · Phần II: 2 câu Đ/S (mỗi câu 4 ý) · Phần III: 2 câu tự luận.
 * Động học 1.1–1.9 · Động lực học 2.1–2.8.
 * 100% câu hỏi tự biên soạn bám sát từng đơn vị kiến thức của ma trận.
 */
import type {Scene} from '../engine/types.js';
import {mcq, shortQ, tfScene, theory} from './helpers.js';

const S = (id: string, topic: string, level: 'NB' | 'TH' | 'VD' | 'VDC' = 'NB') => ({id, subject: 'vatli' as const, topic, level});

const L: Scene[] = [
  theory(S('L00', 'Tổng quan Vật lí 10 HKI', 'NB'), 'Lý thuyết', 'VẬT LÍ 10 HKI: ĐỘNG HỌC & ĐỘNG LỰC HỌC', [
    '**Động học (1.1–1.9):** độ dịch chuyển – quãng đường; tốc độ – vận tốc; đo tốc độ; đồ thị d–t; gia tốc; chuyển động thẳng biến đổi đều; rơi tự do; chuyển động ném.',
    '**Động lực học (2.1–2.8):** tổng hợp – phân tích lực; ba định luật Newton; trọng lực – lực căng; lực ma sát; lực cản – lực nâng; bài toán động lực học.',
    '**Cấu trúc đề:** 18 TNKQ (0,25đ/câu) + 2 câu Đ/S (4 ý/câu) + 2 câu tự luận = 70% TN + 30% TL, 50 phút.',
    '**Chiến lược:** nắm chắc công thức + dấu vectơ; với bài toán động lực học luôn vẽ hình, chọn trục toạ độ, phân tích lực.',
  ], {formula: 'v = Δd/Δt; a = Δv/Δt; F = ma; F_{ms} = μN', tip: 'Học công thức đi kèm đơn vị — sai đơn vị là mất điểm oan.'}),

  // ===== 1.1 Độ dịch chuyển và quãng đường =====
  mcq(S('L01', '1.1 · Độ dịch chuyển & quãng đường', 'NB'), 'Phần I · TNKQ 1',
    'Đại lượng nào sau đây là đại lượng **vectơ**?',
    ['Quãng đường đi được.', 'Độ dịch chuyển.', 'Thời gian chuyển động.', 'Tốc độ trung bình.'],
    'B', [
      'Độ dịch chuyển là vectơ nối vị trí đầu và vị trí cuối → có điểm đặt, phương, chiều, độ lớn.',
      'Quãng đường, thời gian, tốc độ trung bình đều là đại lượng vô hướng.',
      'Đáp án **B**.',
    ], {formula: 'Độ dịch chuyển: vectơ Δd→ = vị trí cuối − vị trí đầu', tip: 'Nhớ: “dịch chuyển” có hướng, “quãng đường” chỉ có độ lớn.'}),

  mcq(S('L02', '1.1 · Độ dịch chuyển & quãng đường', 'TH'), 'Phần I · TNKQ 2',
    'Một người đi bộ quanh sân hình vuông cạnh 50 m rồi quay về đúng điểm xuất phát. Độ dịch chuyển và quãng đường đi được là:',
    ['200 m và 200 m', '0 m và 200 m', '200 m và 0 m', '0 m và 0 m'],
    'B', [
      'Quãng đường = tổng độ dài đường đi thực tế = 4 · 50 = 200 m.',
      'Độ dịch chuyển = vectơ nối điểm đầu và điểm cuối; hai điểm trùng nhau → độ lớn bằng 0.',
      'Đáp án **B**: 0 m và 200 m.',
    ], {formula: 'Δd→ = r_{cuối} − r_{đầu}; s = tổng chiều dài đường đi', tip: 'Đi vòng về chỗ cũ: độ dịch chuyển = 0, quãng đường > 0.'}),

  mcq(S('L03', '1.1 · Độ dịch chuyển & quãng đường', 'TH'), 'Phần I · TNKQ 3',
    'Một vật đi từ A đến B theo đường thẳng dài 100 m rồi quay ngược lại 40 m đến C. Độ lớn độ dịch chuyển của vật là:',
    ['140 m', '60 m', '100 m', '40 m'],
    'B', [
      'Vị trí đầu A, vị trí cuối C cách A một đoạn 100 − 40 = 60 m theo hướng A → B.',
      'Độ dịch chuyển = |AC| = 60 m (quãng đường là 140 m).',
      'Đáp án **B**.',
    ], {formula: 'Độ dịch chuyển = khoảng cách có hướng từ điểm đầu đến điểm cuối', tip: 'Vẽ đường đi ra giấy — độ dịch chuyển là đoạn thẳng nối đầu–cuối.'}),

  // ===== 1.2 Tốc độ và vận tốc =====
  mcq(S('L04', '1.2 · Tốc độ và vận tốc', 'NB'), 'Phần I · TNKQ 4',
    'Công thức tính tốc độ trung bình của một vật chuyển động là:',
    ['v_{tb} = Δd/Δt', 'v_{tb} = s/Δt', 'v_{tb} = Δv/Δt', 'v_{tb} = F/m'],
    'B', [
      'Tốc độ trung bình = quãng đường đi được chia thời gian: v_{tb} = s / Δt (vô hướng).',
      'Vận tốc trung bình = độ dịch chuyển chia thời gian: v→_{tb} = Δd→/Δt (vectơ) → A là vận tốc trung bình.',
      'C là gia tốc, D là định luật II Newton.',
      'Đáp án **B**.',
    ], {formula: 'Tốc độ TB = s/Δt; vận tốc TB = Δd→/Δt', tip: 'Tốc độ dùng quãng đường s, vận tốc dùng độ dịch chuyển Δd→.'}),

  mcq(S('L05', '1.2 · Tốc độ và vận tốc', 'TH'), 'Phần I · TNKQ 5',
    'Một ô tô đi từ A đến B dài 120 km trong 2 giờ, rồi quay về A trong 3 giờ. Tốc độ trung bình cả hành trình là:',
    ['48 km/h', '40 km/h', '0 km/h', '60 km/h'],
    'A', [
      'Tổng quãng đường s = 120 + 120 = 240 km; tổng thời gian = 2 + 3 = 5 h.',
      'Tốc độ trung bình = 240/5 = 48 km/h.',
      'Đáp án **A**.',
    ], {formula: 'v_{tb} = tổng s / tổng Δt', tip: 'Tốc độ trung bình ≠ trung bình cộng các tốc độ.'}),

  mcq(S('L06', '1.2 · Tốc độ và vận tốc', 'TH'), 'Phần I · TNKQ 6',
    'Ô tô ở câu trên (đi 120 km mất 2 giờ rồi về A mất 3 giờ) có vận tốc trung bình cả hành trình là:',
    ['48 km/h', '0 km/h', '24 km/h', '−24 km/h'],
    'B', [
      'Độ dịch chuyển tổng = 0 vì vật về đúng điểm xuất phát.',
      'Vận tốc trung bình = Δd/Δt = 0/5 = 0 km/h.',
      'Đáp án **B**.',
    ], {formula: 'vận tốc TB = Δd/Δt', tip: 'Về chỗ cũ → vận tốc trung bình bằng 0.'}),

  mcq(S('L07', '1.2 · Tốc độ và vận tốc', 'VD'), 'Phần I · TNKQ 7',
    'Một thuyền máy đi ngang sông rộng 200 m với tốc độ 4 m/s so với nước, nước chảy dọc theo bờ với tốc độ 3 m/s. Thuyền luôn hướng vuông góc với bờ. Tốc độ của thuyền so với bờ là:',
    ['7 m/s', '5 m/s', '1 m/s', '3,5 m/s'],
    'B', [
      'Hai vectơ vận tốc vuông góc nhau: v_{thuyền/nước} ⊥ v_{nước/bờ}.',
      'Áp dụng cộng vận tốc: v = √(4² + 3²) = √25 = 5 m/s.',
      'Đáp án **B** — bộ ba Pi-ta-go (3; 4; 5).',
    ], {formula: 'v_{13} = √(v_{12}² + v_{23}²) khi hai vận tốc vuông góc', tip: 'Cùng phương thì cộng/trừ; vuông góc thì dùng Pi-ta-go.'}),

  // ===== 1.3 Thực hành đo tốc độ =====
  mcq(S('L08', '1.3 · Thực hành đo tốc độ', 'NB'), 'Phần I · TNKQ 8',
    'Trong thí nghiệm đo tốc độ bằng cổng quang điện, mục đích của việc đặt hai cổng quang cách nhau một khoảng đã biết là:',
    ['Đo trực tiếp vận tốc tức thời', 'Đo thời gian vật đi qua quãng đường đã biết để tính tốc độ', 'Đo gia tốc của vật', 'Tự động dừng vật chuyển động'],
    'B', [
      'Đồng hồ hiện số đo thời gian Δt giữa hai lần vật cắt hai cổng quang.',
      'Khoảng cách Δs giữa hai cổng đo trước bằng thước → v = Δs/Δt.',
      'Đáp án **B**.',
    ], {formula: 'v = Δs/Δt (Δs đo bằng thước, Δt đo bằng đồng hồ hiện số)', tip: 'Ưu: chính xác, tự động; nhược: chỉ đo trung bình trên đoạn đặt cổng.'}),

  // ===== 1.4 Đồ thị độ dịch chuyển – thời gian =====
  mcq(S('L09', '1.4 · Đồ thị d – t', 'NB'), 'Phần I · TNKQ 9',
    'Trên đồ thị độ dịch chuyển – thời gian, một đoạn thẳng nằm ngang song song với trục thời gian biểu diễn:',
    ['Vật chuyển động thẳng đều', 'Vật đứng yên', 'Vật chuyển động nhanh dần', 'Vật chuyển động ngược chiều dương'],
    'B', [
      'Đoạn nằm ngang: độ dịch chuyển không đổi theo thời gian → vị trí vật không đổi.',
      'Vật đứng yên (v = 0).',
      'Đáp án **B**.',
    ], {formula: 'Độ dốc đồ thị d–t = vận tốc', tip: 'Dốc lên → v > 0; dốc xuống → v < 0; nằm ngang → v = 0.'}),

  mcq(S('L10', '1.4 · Đồ thị d – t', 'TH'), 'Phần I · TNKQ 10',
    'Đồ thị độ dịch chuyển – thời gian của một vật là đường thẳng đi lên với độ dốc 5 m/s. Kết luận đúng là:',
    ['Vật đứng yên', 'Vật chuyển động thẳng đều với vận tốc 5 m/s', 'Vật chuyển động nhanh dần đều', 'Vật chuyển động ngược chiều dương với vận tốc 5 m/s'],
    'B', [
      'Đường thẳng → vận tốc không đổi → chuyển động thẳng đều.',
      'Độ dốc = vận tốc: v = Δd/Δt = 5 m/s > 0 → đi theo chiều dương.',
      'Đáp án **B**.',
    ], {formula: 'v = độ dốc = Δd/Δt', tip: 'Đồ thị d–t là đường thẳng ⇔ chuyển động thẳng đều.'}),

  mcq(S('L11', '1.4 · Đồ thị d – t', 'TH'), 'Phần I · TNKQ 11',
    'Một vật chuyển động có đồ thị d–t là đường thẳng qua gốc toạ độ và điểm (4 s; 20 m). Vận tốc của vật là:',
    ['4 m/s', '5 m/s', '80 m/s', '0,2 m/s'],
    'B', [
      'Vận tốc = độ dốc = Δd/Δt = (20 − 0)/(4 − 0) = 5 m/s.',
      'Đáp án **B**.',
    ], {formula: 'v = Δd/Δt', tip: 'Chọn hai điểm rõ ràng trên đồ thị để tính độ dốc.'}),

  // ===== 1.5 Chuyển động biến đổi. Gia tốc =====
  mcq(S('L12', '1.5 · Chuyển động biến đổi – Gia tốc', 'NB'), 'Phần I · TNKQ 12',
    'Gia tốc của một vật chuyển động biến đổi được xác định bởi công thức:',
    ['a = Δv/Δt', 'a = v·t', 'a = Δd/Δt', 'a = F·m'],
    'A', [
      'Gia tốc = độ biến thiên vận tốc chia khoảng thời gian: a = Δv/Δt = (v − v₀)/t.',
      'Đơn vị: m/s².',
      'Đáp án **A**.',
    ], {formula: 'a = Δv/Δt (m/s²)', tip: 'a là đại lượng vectơ: a cùng chiều v → nhanh dần; ngược chiều → chậm dần.'}),

  mcq(S('L13', '1.5 · Chuyển động biến đổi – Gia tốc', 'TH'), 'Phần I · TNKQ 13',
    'Một xe máy đang chạy với vận tốc 10 m/s thì hãm phanh, sau 5 s vận tốc còn 2 m/s. Gia tốc của xe là:',
    ['1,6 m/s²', '−1,6 m/s²', '2,4 m/s²', '−2,4 m/s²'],
    'B', [
      'a = Δv/Δt = (v − v₀)/t = (2 − 10)/5 = −8/5 = −1,6 m/s².',
      'a âm → xe chậm dần đều.',
      'Đáp án **B**.',
    ], {formula: 'a = (v − v₀)/t', tip: 'Hãm phanh → a ngược dấu v₀ → a âm nếu chọn chiều dương theo chuyển động.'}),

  mcq(S('L14', '1.5 · Chuyển động biến đổi – Gia tốc', 'TH'), 'Phần I · TNKQ 14',
    'Trong chuyển động thẳng, vật chuyển động **nhanh dần** khi:',
    ['a và v cùng dấu', 'a và v trái dấu', 'a = 0', 'a và v luôn vuông góc'],
    'A', [
      'Nhanh dần ⇔ vận tốc tăng ⇔ gia tốc cùng hướng với vận tốc ⇔ a·v > 0 (cùng dấu).',
      'Trái dấu → chậm dần. a = 0 → chuyển động thẳng đều.',
      'Đáp án **A**.',
    ], {formula: 'Nhanh dần: a·v > 0; chậm dần: a·v < 0', tip: 'Chỉ cần xét dấu của a so với v.'}),

  // ===== 1.6 Chuyển động thẳng biến đổi đều =====
  theory(S('L15', '1.6 · Chuyển động thẳng biến đổi đều', 'NB'), 'Lý thuyết', 'CÔNG THỨC CHUYỂN ĐỘNG THẲNG BIẾN ĐỔI ĐỀU', [
    '**Vận tốc:** v = v₀ + at (v₀: vận tốc ban đầu, a: gia tốc).',
    '**Độ dịch chuyển:** d = v₀t + ½at².',
    '**Hệ thức độc lập thời gian:** v² − v₀² = 2ad.',
    '**Quãng đường** (khi không đổi chiều): s = |d| = v₀t + ½at².',
    'Nhanh dần đều: a cùng dấu v₀; chậm dần đều: a trái dấu v₀. Rơi tự do là trường hợp riêng với v₀ = 0, a = g.',
  ], {formula: 'v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad', tip: 'Đề không cho thời gian → dùng hệ thức v² − v₀² = 2ad.'}),

  mcq(S('L16', '1.6 · Chuyển động thẳng biến đổi đều', 'TH'), 'Phần I · TNKQ 15',
    'Một ô tô bắt đầu chuyển động nhanh dần đều từ trạng thái nghỉ với gia tốc 2 m/s². Sau 5 s, vận tốc của ô tô là:',
    ['5 m/s', '10 m/s', '2,5 m/s', '20 m/s'],
    'B', [
      'v = v₀ + at; v₀ = 0, a = 2 m/s², t = 5 s.',
      'v = 0 + 2·5 = 10 m/s.',
      'Đáp án **B**.',
    ], {formula: 'v = v₀ + at', tip: '“Từ trạng thái nghỉ” ⇔ v₀ = 0.'}),

  mcq(S('L17', '1.6 · Chuyển động thẳng biến đổi đều', 'TH'), 'Phần I · TNKQ 16',
    'Một vật chuyển động thẳng nhanh dần đều từ trạng thái nghỉ với gia tốc 2 m/s². Quãng đường vật đi được trong 4 s đầu là:',
    ['8 m', '16 m', '32 m', '4 m'],
    'B', [
      'd = v₀t + ½at² = 0 + ½·2·4².',
      '= 16 m.',
      'Đáp án **B**.',
    ], {formula: 'd = v₀t + ½at²', tip: 'Với v₀ = 0: quãng đường tỉ lệ với bình phương thời gian.'}),

  mcq(S('L18', '1.6 · Chuyển động thẳng biến đổi đều', 'VD'), 'Phần I · TNKQ 17',
    'Một ô tô đang chạy với vận tốc 20 m/s thì hãm phanh chuyển động chậm dần đều với gia tốc có độ lớn 4 m/s². Quãng đường ô tô đi được kể từ lúc hãm phanh đến khi dừng hẳn là:',
    ['25 m', '50 m', '100 m', '10 m'],
    'B', [
      'Dùng hệ thức v² − v₀² = 2ad với v = 0, v₀ = 20, a = −4 m/s².',
      '0 − 400 = 2·(−4)·d → d = 400/8 = 50 m.',
      'Đáp án **B**.',
    ], {formula: 'v² − v₀² = 2ad', tip: 'Đề không cho thời gian → hệ thức v² − v₀² = 2ad là nhanh nhất.'}),

  // ===== 1.7 Sự rơi tự do =====
  mcq(S('L19', '1.7 · Sự rơi tự do', 'NB'), 'Phần I · TNKQ 18',
    'Chuyển động rơi tự do có đặc điểm nào sau đây?',
    ['Gia tốc khác nhau cho mọi vật', 'Vật nặng rơi nhanh hơn vật nhẹ trong cùng điều kiện', 'Chuyển động thẳng nhanh dần đều với v₀ = 0', 'Vận tốc không đổi theo thời gian'],
    'C', [
      'Rơi tự do là chuyển động của vật chỉ chịu tác dụng của trọng lực.',
      'Đặc điểm: phương thẳng đứng, chiều từ trên xuống, chuyển động thẳng nhanh dần đều, v₀ = 0, gia tốc g như nhau ở cùng một nơi.',
      'Đáp án **C**.',
    ], {formula: 'v = gt; s = ½gt²', tip: 'Bỏ qua sức cản không khí, mọi vật rơi cùng gia tốc g.'}),

  mcq(S('L20', '1.7 · Sự rơi tự do', 'TH'), 'Phần I · TNKQ 19',
    'Một vật rơi tự do từ độ cao 80 m. Lấy g = 10 m/s². Thời gian vật chạm đất là:',
    ['2 s', '4 s', '8 s', '16 s'],
    'B', [
      's = ½gt² ⇒ t = √(2s/g).',
      't = √(2·80/10) = √16 = 4 s.',
      'Đáp án **B**.',
    ], {formula: 't = √(2s/g)', tip: 'Nhớ thứ tự đảo: cho s → t = √(2s/g); cho t → s = ½gt².'}),

  mcq(S('L21', '1.7 · Sự rơi tự do', 'TH'), 'Phần I · TNKQ 20',
    'Một vật rơi tự do từ độ cao 45 m. Lấy g = 10 m/s². Vận tốc của vật khi chạm đất là:',
    ['15 m/s', '30 m/s', '45 m/s', '10 m/s'],
    'B', [
      'v = √(2gs) = √(2·10·45) = √900 = 30 m/s.',
      'Hoặc tính t = √(2·45/10) = 3 s → v = g·t = 30 m/s.',
      'Đáp án **B**.',
    ], {formula: 'v = √(2gs)', tip: 'Đầu–cuối: v = √(2gs) — không cần thời gian.'}),

  // ===== 1.9 Chuyển động ném =====
  theory(S('L22', '1.9 · Chuyển động ném', 'NB'), 'Lý thuyết', 'CHUYỂN ĐỘNG NÉM NGANG – NÉM XIÊN', [
    '**Phân tích:** chuyển động ném = chuyển động thẳng đều theo phương ngang (Ox) + rơi tự do theo phương thẳng đứng (Oy).',
    '**Ném ngang từ độ cao h:** t = √(2h/g); tầm xa L = v₀·t = v₀√(2h/g); v = √(v₀² + (gt)²).',
    '**Ném xiên góc α:** v_{x} = v₀cos α (không đổi); v_{y} = v₀sin α − gt; tầm bay cao H = v₀²sin²α/(2g); tầm xa L = v₀²sin 2α/g.',
    'Thời gian chạm đất của ném ngang **không phụ thuộc** v₀ — chỉ phụ thuộc độ cao h.',
  ], {formula: 'Ném ngang: t = √(2h/g), L = v₀√(2h/g)', tip: 'Tách chuyển động thành 2 thành phần vuông góc rồi ghép lại.'}),

  mcq(S('L23', '1.9 · Chuyển động ném', 'TH'), 'Phần I · TNKQ 21',
    'Một quả bóng được ném ngang từ độ cao 20 m với vận tốc 15 m/s. Lấy g = 10 m/s². Tầm bay xa của bóng là:',
    ['15 m', '30 m', '45 m', '20 m'],
    'B', [
      'Thời gian rơi: t = √(2h/g) = √(2·20/10) = √4 = 2 s.',
      'Tầm xa: L = v₀·t = 15·2 = 30 m.',
      'Đáp án **B**.',
    ], {formula: 'L = v₀√(2h/g)', tip: 'Ném ngang: thời gian rơi = thời gian rơi tự do.'}),

  mcq(S('L24', '1.9 · Chuyển động ném', 'TH'), 'Phần I · TNKQ 22',
    'Hai vật được ném ngang từ cùng độ cao với vận tốc v₁ > v₂. Kết luận nào đúng?',
    ['Vật 1 chạm đất trước', 'Vật 2 chạm đất trước', 'Hai vật chạm đất cùng lúc', 'Không xác định được'],
    'C', [
      'Thời gian chạm đất t = √(2h/g) chỉ phụ thuộc độ cao h, không phụ thuộc v₀.',
      'Hai vật cùng độ cao → cùng thời gian rơi → chạm đất cùng lúc.',
      'Đáp án **C**.',
    ], {formula: 't = √(2h/g)', tip: 'Ném ngang mạnh hay yếu — vẫn chạm đất cùng thời điểm.'}),

  mcq(S('L25', '1.9 · Chuyển động ném', 'VD'), 'Phần I · TNKQ 23',
    'Một vật được ném xiên với vận tốc đầu 20 m/s theo phương hợp với phương ngang góc 30°. Lấy g = 10 m/s². Độ cao cực đại vật đạt được là:',
    ['5 m', '10 m', '15 m', '20 m'],
    'A', [
      'Thành phần thẳng đứng: v_{0y} = v₀sin 30° = 20·½ = 10 m/s.',
      'Độ cao cực đại: H = v₀y²/(2g) = 10²/20 = 5 m.',
      'Đáp án **A**.',
    ], {formula: 'H = v₀²sin²α/(2g)', tip: 'Tại điểm cao nhất, vận tốc theo phương đứng bằng 0.'}),

  // ===== 2.1 Tổng hợp và phân tích lực =====
  theory(S('L26', '2.1 · Tổng hợp – phân tích lực', 'NB'), 'Lý thuyết', 'TỔNG HỢP & PHÂN TÍCH LỰC – ĐIỀU KIỆN CÂN BẰNG', [
    '**Lực:** đại lượng vectơ, đặc trưng bởi điểm đặt, phương, chiều, độ lớn; đơn vị Newton (N).',
    '**Tổng hợp lực:** thay nhiều lực bằng một lực có tác dụng tương đương. Quy tắc hình bình hành: F→ = F₁→ + F₂→; độ lớn F = √(F₁² + F₂² + 2F₁F₂cos α).',
    '**Phân tích lực:** thay một lực bằng hai lực thành phần vuông góc theo hai trục.',
    '**Cân bằng lực:** hợp lực của tất cả các lực bằng 0→ (vật đứng yên hoặc chuyển động thẳng đều).',
  ], {formula: 'F² = F₁² + F₂² + 2F₁F₂cos α; cân bằng: ΣF→ = 0→', tip: 'Hai lực cùng phương cùng chiều → cộng; ngược chiều → trừ; vuông góc → Pi-ta-go.'}),

  mcq(S('L27', '2.1 · Tổng hợp – phân tích lực', 'NB'), 'Phần I · TNKQ 24',
    'Hai lực đồng quy có độ lớn F₁ = 6 N và F₂ = 8 N, vuông góc với nhau. Độ lớn hợp lực là:',
    ['2 N', '10 N', '14 N', '48 N'],
    'B', [
      'Hai lực vuông góc: F = √(F₁² + F₂²) = √(36 + 64) = √100 = 10 N.',
      'Đáp án **B**.',
    ], {formula: 'F = √(F₁² + F₂² + 2F₁F₂cos α); α = 90° → cos = 0', tip: 'Bộ ba (6; 8; 10) — Pi-ta-go quen thuộc.'}),

  mcq(S('L28', '2.1 · Tổng hợp – phân tích lực', 'TH'), 'Phần I · TNKQ 25',
    'Hai lực đồng quy có cùng độ lớn 10 N, hợp với nhau góc 120°. Độ lớn hợp lực là:',
    ['20 N', '10 N', '10√3 N', '0 N'],
    'B', [
      'F² = F₁² + F₂² + 2F₁F₂cos 120° = 100 + 100 + 2·10·10·(−½) = 200 − 100 = 100.',
      'F = 10 N.',
      'Đáp án **B** — hợp lực của hai lực bằng nhau góc 120° bằng chính độ lớn mỗi lực.',
    ], {formula: 'F = 2F₁cos(α/2) khi hai lực bằng nhau', tip: 'Hai lực bằng nhau góc 120° → hợp lực = F₁ (hình thoi đặc biệt).'}),

  // ===== 2.2 Định luật I Newton =====
  mcq(S('L29', '2.2 · Định luật I Newton', 'NB'), 'Phần I · TNKQ 26',
    'Phát biểu nào sau đây đúng với **định luật I Newton**?',
    ['Vật chuyển động thì phải có lực tác dụng lên vật.', 'Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều.', 'Gia tốc của vật tỉ lệ thuận với lực tác dụng.', 'Trong mọi trường hợp, vật luôn chuyển động chậm dần nếu không có lực.'],
    'B', [
      'Định luật I Newton (quán tính): F→ = 0→ ⇒ vật đứng yên mãi hoặc chuyển động thẳng đều mãi.',
      'A sai: lực không phải nguyên nhân duy trì chuyển động; C là định luật II; D sai.',
      'Đáp án **B**.',
    ], {formula: 'ΣF→ = 0→ ⇒ v→ = hằng số (gồm cả v = 0)', tip: 'Lực thay đổi trạng thái chuyển động, không duy trì chuyển động.'}),

  mcq(S('L30', '2.2 · Định luật I Newton', 'TH'), 'Phần I · TNKQ 27',
    'Khi xe buýt đang chạy bỗng phanh gấp, hành khách bị ngả người về phía trước. Giải thích là do:',
    ['Lực đẩy của xe', 'Quán tính của hành khách', 'Trọng lực tăng lên', 'Lực ma sát giảm'],
    'B', [
      'Khi phanh, xe giảm tốc nhưng thân người hành khách do quán tính vẫn muốn giữ vận tốc cũ.',
      'Do đó hành khách bị ngả về phía trước.',
      'Đáp án **B**.',
    ], {formula: 'Quán tính: vật có xu hướng bảo toàn vận tốc', tip: 'Xe tăng tốc → ngả ra sau; phanh → ngả về trước.'}),

  // ===== 2.3 Định luật II Newton =====
  mcq(S('L31', '2.3 · Định luật II Newton', 'TH'), 'Phần I · TNKQ 28',
    'Biểu thức của định luật II Newton là:',
    ['F→ = m·a→', 'a→ = m·F→', 'F→ = m/a→', 'F→ = a→/m'],
    'A', [
      'Định luật II: vectơ gia tốc tỉ lệ thuận với hợp lực và tỉ lệ nghịch với khối lượng: a→ = F→/m ⇔ F→ = m·a→.',
      'Đáp án **A**.',
    ], {formula: 'F→ = m·a→ (F: N; m: kg; a: m/s²)', tip: 'F là HỢP lực tác dụng lên vật.'}),

  mcq(S('L32', '2.3 · Định luật II Newton', 'TH'), 'Phần I · TNKQ 29',
    'Một lực không đổi 20 N tác dụng vào vật khối lượng 5 kg đang đứng yên trên mặt phẳng nhẵn. Gia tốc của vật là:',
    ['100 m/s²', '4 m/s²', '0,25 m/s²', '25 m/s²'],
    'B', [
      'a = F/m = 20/5 = 4 m/s².',
      'Đáp án **B**.',
    ], {formula: 'a = F/m', tip: 'F và m phải đổi về đơn vị chuẩn N và kg.'}),

  mcq(S('L33', '2.3 · Định luật II Newton', 'VD'), 'Phần I · TNKQ 30',
    'Một vật khối lượng 2 kg chịu hai lực cùng phương, ngược chiều: F₁ = 10 N và F₂ = 4 N. Gia tốc của vật là:',
    ['7 m/s²', '3 m/s²', '5 m/s²', '6 m/s²'],
    'B', [
      'Hợp lực F = F₁ − F₂ = 10 − 4 = 6 N (cùng chiều F₁).',
      'a = F/m = 6/2 = 3 m/s².',
      'Đáp án **B**.',
    ], {formula: 'F = |F₁ − F₂| khi ngược chiều; a = F/m', tip: 'Luôn tính HỢP lực trước, rồi chia khối lượng.'}),

  // ===== 2.4 Định luật III Newton =====
  mcq(S('L34', '2.4 · Định luật III Newton', 'NB'), 'Phần I · TNKQ 31',
    'Trong định luật III Newton, lực và phản lực có đặc điểm:',
    ['Cùng phương, cùng chiều, cùng độ lớn', 'Cùng phương, ngược chiều, cùng độ lớn, đặt vào hai vật khác nhau', 'Cùng phương, ngược chiều, khác độ lớn', 'Cân bằng nhau vì cùng đặt vào một vật'],
    'B', [
      'Định luật III: F_{AB}→ = −F_{BA}→.',
      'Hai lực cùng phương, ngược chiều, cùng độ lớn; điểm đặt ở hai vật khác nhau nên KHÔNG cân bằng nhau.',
      'Đáp án **B**.',
    ], {formula: 'F_{AB}→ = −F_{BA}→', tip: 'Lực–phản lực xuất hiện đồng thời, cùng loại, không cân bằng.'}),

  mcq(S('L35', '2.4 · Định luật III Newton', 'TH'), 'Phần I · TNKQ 32',
    'Khi bạn dùng tay đẩy tường, tường cũng đẩy lại tay bạn một lực. Lực này là:',
    ['Trọng lực', 'Phản lực của tường (theo định luật III Newton)', 'Lực đàn hồi của tay', 'Lực ma sát'],
    'B', [
      'Tay tác dụng lực vào tường thì tường tác dụng phản lực cùng độ lớn, ngược chiều vào tay.',
      'Đó là nội dung định luật III Newton.',
      'Đáp án **B**.',
    ], {formula: 'Mọi lực tác dụng đều có phản lực', tip: 'Lực và phản lực luôn đi thành cặp giữa hai vật.'}),

  // ===== 2.5 Trọng lực và lực căng =====
  mcq(S('L36', '2.5 · Trọng lực & lực căng', 'NB'), 'Phần I · TNKQ 33',
    'Trọng lực tác dụng lên một vật có:',
    ['Phương nằm ngang, chiều hướng sang phải', 'Phương thẳng đứng, chiều từ trên xuống, độ lớn P = mg', 'Phương thẳng đứng, chiều từ dưới lên, độ lớn P = mg', 'Phương cùng chiều chuyển động'],
    'B', [
      'Trọng lực là lực hấp dẫn của Trái Đất tác dụng lên vật.',
      'Đặc điểm: điểm đặt tại trọng tâm, phương thẳng đứng, chiều hướng xuống, độ lớn P = mg.',
      'Đáp án **B**.',
    ], {formula: 'P = mg (g ≈ 9,8 hoặc 10 m/s²)', tip: 'Trọng lực khác trọng lượng: trọng lực là lực, trọng lượng là độ lớn của trọng lực.'}),

  mcq(S('L37', '2.5 · Trọng lực & lực căng', 'TH'), 'Phần I · TNKQ 34',
    'Một vật có khối lượng 5 kg được treo cân bằng bằng một sợi dây. Lấy g = 10 m/s². Lực căng của dây là:',
    ['5 N', '50 N', '0,5 N', '500 N'],
    'B', [
      'Vật cân bằng: T→ + P→ = 0→ ⇒ T = P = mg.',
      'T = 5·10 = 50 N.',
      'Đáp án **B**.',
    ], {formula: 'Cân bằng: T = P = mg', tip: 'Treo cân bằng: lực căng dây bằng trọng lượng.'}),

  mcq(S('L38', '2.5 · Trọng lực & lực căng', 'TH'), 'Phần I · TNKQ 35',
    'Một vật khối lượng 4 kg đặt trên mặt bàn nằm ngang. Lấy g = 10 m/s². Áp lực của vật tác dụng lên mặt bàn là:',
    ['4 N', '40 N', '0,4 N', '20 N'],
    'B', [
      'Trên mặt ngang: áp lực N = trọng lượng P = mg.',
      'N = 4·10 = 40 N.',
      'Đáp án **B**.',
    ], {formula: 'N = mg (mặt phẳng ngang, không có lực khác theo phương đứng)', tip: 'Trên mặt phẳng nghiêng: N = mg·cos α.'}),

  // ===== 2.6 Lực ma sát =====
  mcq(S('L39', '2.6 · Lực ma sát', 'NB'), 'Phần I · TNKQ 36',
    'Công thức tính lực ma sát trượt là:',
    ['F_{ms} = μ·N', 'F_{ms} = μ/m', 'F_{ms} = m·N', 'F_{ms} = μ·N²'],
    'A', [
      'Lực ma sát trượt: F_{ms} = μ·N (μ: hệ số ma sát trượt, N: áp lực).',
      'Đáp án **A**.',
    ], {formula: 'F_{ms} = μ·N', tip: 'μ phụ thuộc bản chất và tình trạng hai mặt tiếp xúc, không phụ thuộc diện tích tiếp xúc.'}),

  mcq(S('L40', '2.6 · Lực ma sát', 'TH'), 'Phần I · TNKQ 37',
    'Một vật 10 kg trượt trên mặt phẳng ngang với hệ số ma sát trượt μ = 0,2. Lấy g = 10 m/s². Lực ma sát trượt tác dụng lên vật là:',
    ['2 N', '20 N', '200 N', '0,2 N'],
    'B', [
      'Trên mặt ngang: N = mg = 10·10 = 100 N.',
      'F_{ms} = μ·N = 0,2·100 = 20 N.',
      'Đáp án **B**.',
    ], {formula: 'F_{ms} = μ·N = μmg (mặt ngang)', tip: 'Tính N trước, rồi nhân μ.'}),

  mcq(S('L41', '2.6 · Lực ma sát', 'TH'), 'Phần I · TNKQ 38',
    'Khi kéo một vật trên mặt phẳng ngang, người ta cần một lực kéo tối thiểu 15 N để vật bắt đầu chuyển động, sau đó chỉ cần 10 N để vật chuyển động thẳng đều. Hệ số ma sát nghỉ và ma sát trượt liên hệ thế nào?',
    ['μ_{nghỉ} > μ_{trượt}', 'μ_{nghỉ} < μ_{trượt}', 'μ_{nghỉ} = μ_{trượt}', 'Không so sánh được'],
    'A', [
      'Lực ma sát nghỉ cực đại = lực kéo tối thiểu để vật bắt đầu trượt = 15 N.',
      'Lực ma sát trượt = lực kéo để chuyển động thẳng đều = 10 N.',
      'Do cùng áp lực N, ta có μ_{nghỉ} = 15/N > μ_{trượt} = 10/N → **A**.',
    ], {formula: 'F_{msn,max} > F_{mst} ⇒ μ_{nghỉ} > μ_{trượt}', tip: 'Ma sát nghỉ cực đại luôn lớn hơn ma sát trượt.'}),

  // ===== 2.7 Lực cản và lực nâng =====
  mcq(S('L42', '2.7 · Lực cản & lực nâng', 'NB'), 'Phần I · TNKQ 39',
    'Lực cản của chất lưu (không khí, nước) tác dụng lên vật chuyển động có đặc điểm:',
    ['Cùng chiều chuyển động, tăng khi vận tốc giảm', 'Ngược chiều chuyển động, tăng khi vận tốc tăng', 'Ngược chiều chuyển động, không phụ thuộc vận tốc', 'Vuông góc với chuyển động'],
    'B', [
      'Lực cản luôn ngược chiều chuyển động, làm cản trở chuyển động.',
      'Độ lớn phụ thuộc vận tốc: vận tốc càng lớn, lực cản càng lớn (và phụ thuộc hình dạng, mật độ chất lưu).',
      'Đáp án **B**.',
    ], {formula: 'F_{cản} ngược chiều v→', tip: 'Đi càng nhanh cản càng lớn → đó là lí do “dòng khí động học”.'}),

  mcq(S('L43', '2.7 · Lực cản & lực nâng', 'TH'), 'Phần I · TNKQ 40',
    'Một vật rơi trong chất lỏng, lực nâng của chất lưu (lực đẩy Acsimet) tác dụng lên vật có:',
    ['Phương thẳng đứng, chiều từ trên xuống', 'Phương thẳng đứng, chiều từ dưới lên, bằng trọng lượng chất lưu bị vật chiếm chỗ', 'Phương ngang', 'Ngược chiều chuyển động'],
    'B', [
      'Lực nâng của chất lưu (lực đẩy Acsimet) hướng thẳng đứng từ dưới lên.',
      'Độ lớn F_{A} = ρ·V·g (ρ: khối lượng riêng chất lưu; V: thể tích phần vật chiếm chỗ).',
      'Đáp án **B**.',
    ], {formula: 'F_{A} = ρ·V·g — hướng thẳng đứng lên trên', tip: 'Lực cản ngược chiều v; lực nâng hướng lên (Acsimet).'}),

  mcq(S('L44', '2.7 · Lực cản & lực nâng', 'TH'), 'Phần I · TNKQ 41',
    'Vì sao khi mở dù, người nhảy dù lại rơi chậm hơn?',
    ['Trọng lực giảm đi', 'Lực cản không khí tăng mạnh khi diện tích tiếp xúc tăng', 'Khối lượng người giảm', 'Lực nâng không còn'],
    'B', [
      'Mở dù làm diện tích bề mặt tiếp xúc với không khí tăng vọt.',
      'Lực cản không khí tăng mạnh → gần cân bằng với trọng lực → rơi chậm, đều.',
      'Đáp án **B**.',
    ], {formula: 'Lực cản ↑ khi diện tích & vận tốc ↑', tip: 'Dù là ứng dụng tăng lực cản không khí.'}),

  // ===== PHẦN II — ĐÚNG/SAI =====
  tfScene(S('L45', '1.6–1.9 · Động học', 'TH'), 'Phần II · Câu 1 (Đ/S 4 ý)',
    'Một vật chuyển động thẳng biến đổi đều với phương trình vận tốc v = 4 + 2t (v: m/s; t: s). Xét các khẳng định:',
    [
      'Vận tốc ban đầu v₀ = 4 m/s.',
      'Gia tốc của vật a = 2 m/s².',
      'Vật chuyển động nhanh dần đều.',
      'Quãng đường vật đi được trong 3 s đầu là 21 m.',
    ],
    ['D', 'D', 'D', 'D'], [
      'So sánh với v = v₀ + at → v₀ = 4 m/s → a) **Đúng**.',
      'Hệ số của t là a = 2 m/s² → b) **Đúng**.',
      'a = 2 > 0 cùng dấu v₀ = 4 > 0 → nhanh dần đều → c) **Đúng**.',
      'd = v₀t + ½at² = 4·3 + ½·2·9 = 12 + 9 = 21 m → d) **Đúng**.',
    ], {formula: 'v = v₀ + at; d = v₀t + ½at²', tip: 'Đọc phương trình v(t): hệ số tự do là v₀, hệ số t là a.'}),

  tfScene(S('L46', '2.1–2.4 · Động lực học', 'VD'), 'Phần II · Câu 2 (Đ/S 4 ý)',
    'Một vật khối lượng m = 4 kg được kéo trên mặt phẳng ngang bởi lực F = 20 N theo phương ngang. Hệ số ma sát trượt μ = 0,25. Lấy g = 10 m/s². Xét:',
    [
      'Áp lực của vật lên mặt phẳng ngang bằng 40 N.',
      'Lực ma sát trượt tác dụng lên vật có độ lớn 10 N.',
      'Gia tốc của vật là 2,5 m/s².',
      'Nếu lực kéo tăng gấp đôi (40 N), gia tốc của vật cũng tăng gấp đôi.',
    ],
    ['D', 'D', 'D', 'S'], [
      'a) Trên mặt ngang: N = mg = 4·10 = 40 N → **Đúng**.',
      'b) F_{ms} = μN = 0,25·40 = 10 N → **Đúng**.',
      'c) Hợp lực F_{hl} = F − F_{ms} = 20 − 10 = 10 N → a = 10/4 = 2,5 m/s² → **Đúng**.',
      'd) Với F = 40 N: F_{hl} = 40 − 10 = 30 N → a = 30/4 = 7,5 m/s² ≠ 2·2,5 = 5 → **Sai** (vì ma sát không đổi, không tỉ lệ kép).',
    ], {formula: 'a = (F − μmg)/m', tip: 'Gia tốc tỉ lệ với HỢP lực, không phải lực kéo — trừ ma sát trước.'}),

  // ===== PHẦN III — TỰ LUẬN / TRẢ LỜI NGẮN =====
  shortQ(S('L47', '1.6 · Chuyển động thẳng biến đổi đều', 'VD'), 'Phần III · Câu 1 (Tự luận)',
    'Một ô tô đang chạy với vận tốc 15 m/s thì hãm phanh chuyển động chậm dần đều, sau 3 s vận tốc còn 6 m/s. Tính (a) gia tốc của xe; (b) quãng đường xe đi được trong 3 s đó; (c) thời gian từ lúc hãm đến khi dừng hẳn.',
    '(a) a = −3 m/s²; (b) s = 31,5 m; (c) t = 5 s',
    [
      '(a) a = (v − v₀)/t = (6 − 15)/3 = −3 m/s² (chậm dần đều).',
      '(b) s = v₀t + ½at² = 15·3 + ½·(−3)·9 = 45 − 13,5 = 31,5 m.',
      '(c) Từ v = v₀ + at với v = 0: 0 = 15 − 3t ⇒ t = 5 s.',
      'Kiểm tra: quãng đường đến khi dừng s = v₀²/(2|a|) = 225/6 = 37,5 m ✓ (lớn hơn 31,5 m trong 3 s đầu).',
    ], {formula: 'a = (v − v₀)/t; s = v₀t + ½at²; t_{dừng} = v₀/|a|', tip: 'Chậm dần đều: a âm nếu chọn chiều dương theo chuyển động.'}),

  shortQ(S('L48', '2.6 · Lực ma sát', 'VD'), 'Phần III · Câu 2 (Tự luận)',
    'Một vật khối lượng 5 kg được kéo trượt trên mặt phẳng ngang bởi lực kéo F = 30 N theo phương ngang. Hệ số ma sát trượt giữa vật và mặt phẳng là μ = 0,2. Lấy g = 10 m/s². Tính (a) lực ma sát trượt; (b) gia tốc của vật; (c) vận tốc của vật sau 4 s kể từ lúc bắt đầu kéo (v₀ = 0).',
    '(a) F_{ms} = 10 N; (b) a = 4 m/s²; (c) v = 16 m/s',
    [
      '(a) N = mg = 5·10 = 50 N → F_{ms} = μN = 0,2·50 = 10 N.',
      '(b) Hợp lực theo phương chuyển động: F_{hl} = F − F_{ms} = 30 − 10 = 20 N → a = F_{hl}/m = 20/5 = 4 m/s².',
      '(c) v = v₀ + at = 0 + 4·4 = 16 m/s.',
      'Kiểm tra: quãng đường trong 4 s: s = ½·4·16 = 32 m.',
    ], {formula: 'F_{ms} = μmg; a = (F − μmg)/m; v = at', tip: 'Bài động lực học: vẽ hình → chọn trục Ox theo chuyển động → viết định luật II theo trục.'}),

  mcq(S('L49', '1.2 · Tốc độ và vận tốc', 'VD'), 'Phần I · TNKQ 42',
    'Một ca nô đi xuôi dòng từ A đến B mất 2 giờ, khi đi ngược dòng từ B về A mất 3 giờ. Biết vận tốc của ca nô so với nước không đổi. Tỉ số giữa vận tốc ca nô so với nước và vận tốc dòng nước là:',
    ['2 : 1', '5 : 1', '3 : 1', '4 : 1'],
    'B', [
      'Gọi v là vận tốc ca nô so với nước, u là vận tốc nước; quãng đường AB = S.',
      'Xuôi: S = (v + u)·2; ngược: S = (v − u)·3 ⇒ 2(v + u) = 3(v − u) ⇒ 2v + 2u = 3v − 3u ⇒ v = 5u.',
      'Vậy v : u = **5 : 1** → chọn **B**.',
    ], {formula: 'Xuôi: v+u; ngược: v−u; cùng quãng đường S', tip: 'Lập phương trình quãng đường cho hai chiều rồi khử S.'}),

  mcq(S('L50', '2.8 · Bài toán động lực học', 'VD'), 'Phần I · TNKQ 43',
    'Một vật trượt không ma sát trên mặt phẳng nghiêng góc 30° so với phương ngang. Lấy g = 10 m/s². Gia tốc của vật là:',
    ['10 m/s²', '5 m/s²', '8,66 m/s²', '2,5 m/s²'],
    'B', [
      'Thành phần trọng lực theo phương mặt phẳng nghiêng: P_{x} = mg·sin α.',
      'Không ma sát: a = g·sin α = 10·sin 30° = 5 m/s².',
      'Đáp án **B**.',
    ], {formula: 'Mặt phẳng nghiêng không ma sát: a = g·sin α', tip: 'Chọn trục Ox dọc theo mặt phẳng nghiêng, Oy vuông góc.'}),

  mcq(S('L51', '2.1 · Tổng hợp lực', 'VD'), 'Phần I · TNKQ 44',
    'Ba lực đồng phẳng cùng tác dụng lên một vật và vật cân bằng. Biết hai lực đầu có độ lớn 6 N và 8 N, vuông góc với nhau. Độ lớn của lực thứ ba là:',
    ['2 N', '10 N', '14 N', '48 N'],
    'B', [
      'Vật cân bằng ⇒ tổng ba lực bằng 0 → F₃→ = −(F₁→ + F₂→).',
      'Hợp lực của F₁, F₂: F₁₂ = √(6² + 8²) = 10 N.',
      'Vậy |F₃| = |F₁₂| = **10 N** → chọn **B**.',
    ], {formula: 'Cân bằng: F₁→ + F₂→ + F₃→ = 0→', tip: 'Ba lực cân bằng khép thành tam giác lực.'}),

  mcq(S('L52', '1.4 · Đồ thị d – t', 'VD'), 'Phần I · TNKQ 45',
    'Một vật chuyển động có đồ thị độ dịch chuyển – thời gian là một đường gấp khúc: từ (0; 0) đến (2 s; 10 m), rồi nằm ngang đến 4 s. Tốc độ trung bình của vật trong 4 s là:',
    ['5 m/s', '2,5 m/s', '10 m/s', '0 m/s'],
    'B', [
      'Từ 0 đến 2 s: vật đi được 10 m. Từ 2 s đến 4 s: đồ thị nằm ngang → vật đứng yên.',
      'Tổng quãng đường = 10 m trong 4 s → tốc độ trung bình = 10/4 = 2,5 m/s.',
      'Đáp án **B**.',
    ], {formula: 'Tốc độ TB = tổng quãng đường / tổng thời gian', tip: 'Đoạn ngang không cộng thêm quãng đường nhưng vẫn tính vào thời gian.'}),

  mcq(S('L53', '1.5 · Gia tốc', 'VD'), 'Phần I · TNKQ 46',
    'Một vật đang chuyển động với vận tốc 5 m/s thì tăng tốc đều lên 15 m/s trong 4 s. Quãng đường vật đi được trong 4 s là:',
    ['20 m', '40 m', '60 m', '80 m'],
    'B', [
      'a = (15 − 5)/4 = 2,5 m/s².',
      's = v₀t + ½at² = 5·4 + ½·2,5·16 = 20 + 20 = 40 m.',
      'Hoặc dùng v_{tb} = (v₀ + v)/2 = 10 m/s → s = 10·4 = 40 m.',
      'Đáp án **B**.',
    ], {formula: 'Biến đổi đều: s = ((v₀ + v)/2)·t', tip: 'Vận tốc trung bình của chuyển động biến đổi đều = trung bình cộng v₀ và v.'}),

  mcq(S('L54', '1.7 · Sự rơi tự do', 'VD'), 'Phần I · TNKQ 47',
    'Một vật rơi tự do trong giây cuối cùng đi được quãng đường 25 m. Lấy g = 10 m/s². Thời gian rơi của vật là:',
    ['2 s', '3 s', '4 s', '5 s'],
    'B', [
      'Quãng đường giây cuối: Δs = s(t) − s(t − 1) = ½g[t² − (t − 1)²] = ½g(2t − 1) = 5(2t − 1).',
      'Cho Δs = 25: 5(2t − 1) = 25 ⇒ 2t − 1 = 5 ⇒ t = 3 s.',
      'Đáp án **B**.',
    ], {formula: 'Δs_{giây cuối} = ½g(2t − 1)', tip: 'Quãng đường giây thứ n trong rơi tự do = ½g(2n − 1).'}),

  mcq(S('L55', '2.3 · Định luật II Newton', 'VD'), 'Phần I · TNKQ 48',
    'Một thang máy có khối lượng 500 kg đi lên nhanh dần đều với gia tốc 1 m/s². Lấy g = 10 m/s². Lực căng của cáp treo thang máy là:',
    ['5 000 N', '5 500 N', '4 500 N', '500 N'],
    'B', [
      'Chọn chiều dương hướng lên. Lực tác dụng: T→ hướng lên, P→ hướng xuống.',
      'Định luật II: T − mg = ma ⇒ T = m(g + a) = 500·(10 + 1) = 5 500 N.',
      'Đáp án **B**.',
    ], {formula: 'Thang đi lên nhanh dần: T = m(g + a); chậm dần: T = m(g − a)', tip: 'Gia tốc hướng lên → lực căng lớn hơn trọng lượng (cảm giác nặng hơn).'}),
];

export const VATLI: Scene[] = L;
