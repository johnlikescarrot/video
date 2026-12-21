/**
 * TỔNG QUAN — mở đầu, lộ trình, phương pháp học, tổng kết.
 */
import type {Scene} from '../engine/types.js';
import {mcq, theory} from './helpers.js';

const Q = (id: string, topic: string, level: 'NB' | 'TH' | 'VD' | 'VDC' = 'NB') => ({id, subject: 'tongquan' as const, topic, level});

const G: Scene[] = [
  theory(Q('G00', 'Mở đầu', 'NB'), 'Chào mừng', 'ÔN THI CUỐI HKI LỚP 10 · 2026–2027 · SIÊU VIDEO 4 MÔN',
    [
      '**4 môn trong ma trận:** Toán 10 · Vật lí 10 · Ngữ văn 10 · Tiếng Anh 10.',
      '**Mỗi môn gồm:** lý thuyết trọng tâm → câu hỏi trắc nghiệm → câu đúng/sai → câu tự luận/đọc hiểu → chốt kiến thức.',
      '**Mục tiêu:** nắm chắc 100% đơn vị kiến thức trong ma trận, hiểu bản chất, làm nhanh và chính xác để đạt 10/10.',
      '**Cách học:** mỗi câu hãy tự trả lời TRƯỚC khi xem đáp án; dừng video 10 giây nếu cần.',
    ], {formula: 'Ma trận → lý thuyết → luyện tập → chốt', tip: 'Học chủ động: che đáp án, tự làm trước.'}),

  theory(Q('G01', 'Cấu trúc ma trận Toán 10', 'NB'), 'Ma trận Toán 10 HKI', 'TOÁN 10 HKI: HÀM SỐ & BIẾN CỔ ĐIỂN → VECTƠ → THỐNG KÊ',
    [
      '**Chương 3 – Hàm số bậc hai:** tính giá trị, khoảng đồng biến/nghịch biến, đỉnh parabol, tìm giá trị lớn nhất/nhỏ nhất, bài toán thực tế.',
      '**Chương 4 – Vectơ:** quy tắc ba điểm, quy tắc hình bình hành, tích vô hướng, góc giữa hai vectơ, ứng dụng.',
      '**Chương 5 – Thống kê:** số trung bình, trung vị, mốt, tứ phân vị, phương sai, độ lệch chuẩn, xử lí số liệu, phát hiện ngoại lệ.',
      '**Dạng bài:** trắc nghiệm nhiều phương án, đúng/sai, tự luận, bài toán thực tế.',
    ], {formula: 'Hàm số bậc hai · Vectơ · Thống kê', tip: 'Toán 10 HKI gọn kiến thức — học chắc công thức là làm được.'}),

  theory(Q('G02', 'Cấu trúc ma trận Vật lí 10', 'NB'), 'Ma trận Vật lí 10 HKI', 'VẬT LÍ 10 HKI: ĐỘNG HỌC & ĐỘNG LỰC HỌC (50 PHÚT)',
    [
      '**70% trắc nghiệm + 30% tự luận:** 18 câu TNKQ + 2 câu đúng/sai (4 ý) + 2 câu tự luận.',
      '**Động học (1.1–1.9):** độ dịch chuyển, tốc độ, đồ thị, gia tốc, chuyển động thẳng biến đổi đều, rơi tự do, ném ngang – xiên.',
      '**Động lực học (2.1–2.8):** tổng hợp lực, 3 định luật Newton, trọng lực, lực căng, ma sát, lực cản, bài toán động lực.',
      '**Kỹ năng:** vẽ hình, chọn hệ trục, phân tích lực, kiểm tra đơn vị.',
    ], {formula: 'v = Δd/Δt · v = v₀ + at · d = v₀t + ½at² · F = ma', tip: 'Mỗi định luật Newton đi kèm một ví dụ thực tế.'}),

  theory(Q('G03', 'Cấu trúc ma trận Ngữ văn 10', 'NB'), 'Ma trận Ngữ văn 10 HKI', 'NGỮ VĂN 10 HKI: ĐỌC HIỂU 6Đ + VIẾT THUYẾT PHỤC 4Đ',
    [
      '**Đọc hiểu (6,0 điểm):** 10 câu — 6 câu Biết × 0,5đ + 3 câu Hiểu (0,5 + 0,5 + 1,0) + 1 câu Vận dụng 1,0đ.',
      '**Bài viết (4,0 điểm):** văn bản nghị luận thuyết phục, 150–200 từ/đoạn văn, 3 phần: mở – thân – kết.',
      '**Dạng văn bản:** thơ, văn bản thông tin, truyện ngắn/Kịch hoặc dạng khác — câu hỏi về thể thơ, bố cục, hình ảnh, nhịp, biện pháp tu từ, cảm xúc, chủ đề.',
      '**Thời gian:** 90 phút.',
    ], {formula: 'Đọc hiểu: 6B + 3H + 1VD; viết: 4,0đ', tip: 'Trả lời đủ ý – đúng ý; câu hiểu, vận dụng phải viết thành câu có lí giải.'}),

  theory(Q('G04', 'Cấu trúc ma trận Tiếng Anh 10', 'NB'), 'Ma trận Tiếng Anh 10 HKI', 'TIẾNG ANH 10 HKI: 10 DẠNG BÀI × 5 CHỦ ĐỀ',
    [
      '**Dạng bài:** Nghe 1 (Đ/S) · Nghe 2 (MCQ) · Từ vựng · Ngữ pháp · Đọc điền từ · Đọc hiểu · Sắp xếp đoạn hội thoại · Viết đoạn văn 150–180 từ · Nói 1 (cá nhân) · Nói 2 (chủ đề).',
      '**Chủ đề:** Family life · Humans and Environment · Music · For a better community · Inventions.',
      '**Ngữ pháp:** tenses · passive voice · compound sentences (and, but, so, or) · to-infinitive / gerund.',
      '**Chiến lược:** nghe ghi chú từ khóa; đọc tìm ý chính; ngữ pháp loại trừ đáp án sai; viết đủ 3 phần.',
    ], {formula: 'Listening 2 · Vocabulary · Grammar · Cloze · Reading · Ordering · Writing · Speaking', tip: 'Ngữ pháp là phần dễ lấy điểm nhất — học thuộc 4 điểm ngữ pháp trong ma trận.'}),

  mcq(Q('G05', 'Phương pháp học', 'NB'), 'Hành động nhỏ mỗi ngày', 'Theo bản đồ học tập hiệu quả, mỗi ngày bạn nên chia thời gian ôn tập thành những phiên ngắn (25–30 phút) và ____ xen kẽ nghỉ ngắn. Câu nào đúng?',
    ['học liền một mạch 6–8 giờ mới hiệu quả', 'nghỉ ngắn 5 phút sau mỗi phiên (kỹ thuật Pomodoro)', 'chỉ ôn trước ngày thi 1 hôm', 'học mà không ghi chú hay tự kiểm tra'],
    'B', [
      'Phiên 25–30 phút + nghỉ ngắn 5 phút là kỹ thuật Pomodoro — giữ não tỉnh táo và ghi nhớ lâu hơn.',
      'Học liền 6–8 giờ, chỉ ôn trước 1 hôm và không tự kiểm tra đều kém hiệu quả.',
      'Answer **B — nghỉ ngắn 5 phút sau mỗi phiên (Pomodoro)**.',
    ], {formula: 'Học 25–30 phút + nghỉ 5 phút', tip: 'Tự kiểm tra (active recall) là cách nhớ lâu nhất.'}),

  mcq(Q('G06', 'Phương pháp học', 'NB'), 'Trắc nghiệm nhiều đáp án', 'Khi làm câu trắc nghiệm 4 phương án, cách nào hiệu quả nhất?',
    ['Chọn đáp án dài nhất', 'Đọc kỹ câu hỏi, tự tìm đáp án trước rồi so khớp – loại trừ phương án sai', 'Chọn ngẫu nhiên', 'Chọn phương án đầu tiên'],
    'B', [
      'Tự làm trước rồi so với 4 phương án → tránh bị dẫn dắt.',
      'Loại trừ phương án sai (sai đơn vị, sai dấu, sai điều kiện) giúp tăng độ chính xác.',
      'Answer **B**.',
    ], {formula: 'Đọc kỹ → tự tìm đáp án → loại trừ', tip: 'Cẩn thận với các bẫy: đơn vị, dấu, điều kiện (D, Δ, g…).'}),

  mcq(Q('G07', 'Phương pháp học', 'NB'), 'Đúng/Sai 4 ý', 'Với câu đúng/sai 4 ý, để tránh mất điểm oan, bạn nên làm gì?',
    ['Xem đáp án tổng thể rồi đoán cả câu', 'Kiểm tra từng ý độc lập: đọc kỹ từng ý, đối chiếu định nghĩa/công thức', 'Chỉ trả lời các ý dễ', 'Bỏ trống các ý khó'],
    'B', [
      'Mỗi ý được chấm độc lập → quyết định đúng/sai từng ý theo căn cứ.',
      'Đối chiếu từng ý với định nghĩa, công thức là cách chắc chắn nhất.',
      'Answer **B — kiểm tra từng ý độc lập**.',
    ], {formula: 'Giải thích từng ý: Đ — vì…; S — vì…', tip: 'Luôn viết lý do Đ/S ngắn gọn để không nhầm giữa các ý.'}),

  mcq(Q('G08', 'Phương pháp học', 'NB'), 'Đọc hiểu Ngữ văn', 'Khi làm câu đọc hiểu thơ, bước đầu tiên bạn nên làm là gì?',
    ['Viết ngay bài văn phân tích', 'Đọc văn bản ít nhất 2 lần, xác định thể thơ, bố cục, nhân vật trữ tình – cảm xúc', 'Đọc lướt chỉ tìm từ khó', 'Chép lại cả bài thơ'],
    'B', [
      'Xác định thể thơ, bố cục và nhân vật trữ tình giúp trả lời nhanh các câu hiểu.',
      'Đọc kỹ 2 lần rồi mới trả lời từng câu.',
      'Answer **B**.',
    ], {formula: 'Thể thơ → bố cục → nhân vật trữ tình → cảm xúc → BPTT', tip: 'Với thơ: chú ý từ láy, từ ngữ chỉ thời gian, câu hỏi tu từ, điệp từ.'}),

  mcq(Q('G09', 'Phương pháp học', 'TH'), 'Viết đoạn văn thuyết phục', 'Để đoạn văn thuyết phục (4,0 điểm) đạt điểm cao, điều nào QUAN TRỌNG NHẤT?',
    ['Đoạn văn thật dài, nhiều từ lạ', 'Đúng cấu trúc 3 phần, lập luận chặt, dẫn chứng cụ thể, không lạc đề', 'Chỉ nêu cảm xúc cá nhân', 'Dùng nhiều từ khó'],
    'B', [
      'Cấu trúc mở – thân – kết; luận điểm rõ, luận cứ cụ thể; không lạc đề.',
      'Dài dòng, từ khó hay cảm xúc chung chung không thay được lập luận.',
      'Answer **B**.',
    ], {formula: 'Mở (nêu vấn đề) → Thân (2–3 luận điểm + dẫn chứng) → Kết (khẳng định + hành động)', tip: 'Luận điểm phải rõ ràng từ câu đầu tiên.'}),

  theory(Q('G10', 'Lộ trình ôn thi', 'NB'), 'Lộ trình 5 bước trước kỳ thi', 'LỘ TRÌNH 5 BƯỚC: TỪ 0 ĐẾN 10/10',
    [
      '**Bước 1 – Nắm ma trận:** biết chính xác nội dung nào được thi, phần nào nhiều điểm.',
      '**Bước 2 – Học lý thuyết trọng tâm:** học từng chủ đề, ghi chú công thức/khái niệm.',
      '**Bước 3 – Luyện từng dạng:** mỗi dạng 5–10 câu, chú ý bẫy.',
      '**Bước 4 – Luyện đề tổng hợp:** làm đề có đồng hồ, phân bổ thời gian.',
      '**Bước 5 – Rà soát lỗi:** ghi lại lỗi sai, ôn lại đúng những chỗ hay sai.',
    ], {formula: 'Ma trận → lý thuyết → từng dạng → đề → rà soát lỗi', tip: 'Mỗi lỗi sai được ghi lại chính là một điểm được cứu.'}),

  theory(Q('G11', 'Tổng kết', 'NB'), 'Chúc mừng – Bạn đã sẵn sàng', 'TỔNG KẾT: NHỚ 4 CON SỐ VÀ 4 LỜI HỨA',
    [
      '**Toán:** 3 chương (hàm số bậc hai – vectơ – thống kê) → hãy chắc công thức trước khi rời video.',
      '**Vật lí:** 70% TN + 30% TL → công thức + đơn vị + phân tích lực.',
      '**Ngữ văn:** đọc hiểu 6đ + viết 4đ → trả lời đủ ý, viết đủ 3 phần.',
      '**Tiếng Anh:** 5 chủ đề + 4 điểm ngữ pháp → học thuộc, luyện nghe hằng ngày.',
      '**Lời hứa:** hãy ôn lại video này 2 lần, làm thêm đề có đồng hồ và tự tin bước vào phòng thi. Chúc bạn 10/10!',
    ], {formula: 'Học đều – tự kiểm tra – làm đề – rà lỗi', tip: 'Ngày thi: đọc kỹ đề, làm câu chắc trước, soát lại đáp án.'}),
];

export const TONG_QUAN: Scene[] = G;
