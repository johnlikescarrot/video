import { Scene, sc } from '../types';

// Cảnh mở đầu và tổng kết dùng chung cho cả 4 môn.
export const CHUNG_INTRO: Scene[] = [
  sc('C1', 'CHUNG', 'cover', 'ÔN THI CUỐI HỌC KÌ I LỚP 10 — Năm học 2026–2027', 60, {
    kicker: 'Video tổng ôn dài nhất từ trước đến nay',
    covers: 'CHUNG-Cover: giới thiệu bộ 4 môn theo đúng 4 ma trận trong repo',
    lines: [
      'NGỮ VĂN 10 — Thơ trữ tình hiện đại + Nghị luận thuyết phục',
      'TOÁN 10 KNTT — Mệnh đề–Tập hợp · BPT · Hệ thức lượng · Vectơ · Thống kê',
      'VẬT LÝ 10 — Động học + Động lực học (70% TN + 30% TL)',
      'TIẾNG ANH 10 — Nghe · Ngôn ngữ · Đọc · Viết · Nói',
    ],
    bullets: ['Hơn 90 phút', 'Mỗi giây một chuyển động', 'Đáp án + lời giải hiện dần', 'Bao phủ 100% đơn vị kiến thức trong 4 ma trận'],
    note: 'Cách dùng video hiệu quả nhất: bấm DỪNG ở mỗi câu hỏi, tự làm ra giấy trước khi đáp án hiện — xem thụ động chỉ đạt 30% hiệu quả.',
  }),
  sc('C2', 'CHUNG', 'summary', 'Lộ trình 4 môn bám sát 100% ma trận đề thi', 85, {
    kicker: 'Bản đồ ma trận — biết đề ra gì trước khi học',
    covers: 'CHUNG-Map: đối chiếu từng đơn vị kiến thức của 4 file ma trận trong repo',
    bullets: [
      'NGỮ VĂN (tự luận 100%, 90 phút): Đọc hiểu thơ trữ tình hiện đại 6đ (6 NB + 3 TH + 1 VD) + Viết thuyết phục 4đ.',
      'TOÁN KNTT (90 phút): TNKQ nhiều lựa chọn + Đúng–Sai + Trả lời ngắn; 5 chương từ Mệnh đề đến Thống kê.',
      'VẬT LÝ (50 phút): Phần I 18 câu TNKQ, Phần II 2 câu Đúng–Sai (4 ý/câu), Phần III 2 câu tự luận; Động học + Động lực học.',
      'TIẾNG ANH: mỗi mục Nghe/Nói/Đọc/Viết/Ngôn ngữ đều 10–20% theo thang 10 phần mục tiêu; 5 chủ đề Unit 1–5.',
      'Mỗi cảnh trong video đều gắn nhãn đơn vị ma trận (ví dụ TOAN-C4, LY-1.9) để bạn tự kiểm tra đã học đủ chưa.',
    ],
    note: 'Tài liệu gốc trong repo: MA TRẬN CUỐI HKI NGỮ VĂN 10…, MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10…, _K10_MA TRẬN CK1.docx (Tiếng Anh), Ma_tran_cuoi_HK1_L10…pdf (Vật lý).',
  }),
  sc('C3', 'CHUNG', 'concept', 'Chiến lược làm bài: tỉ lệ 40–30–30 và cách “ăn điểm” từng mức', 80, {
    kicker: 'Phương pháp — Nhận biết 40% · Hiểu 30% · Vận dụng 30%',
    covers: 'CHUNG-Strategy: phân bổ thời gian theo mức độ tư duy trong mọi ma trận',
    bullets: [
      'MỨC NHẬN BIẾT (40% điểm): câu dễ, làm nhanh và chính xác — sai câu này là mất nền điểm 4 trọn vẹn.',
      'MỨC HIỂU (30%): câu trung bình — cần 1–2 bước suy luận; dành thời gian gấp đôi mức Nhận biết.',
      'MỨC VẬN DỤNG (30%): câu khó tại các ý cuối (a→d, Phần III) — làm sau cùng, không bỏ trắng.',
      'Nguyên tắc giờ thi: dễ trước, khó sau; đánh dấu câu khó rồi quay lại; soát đơn vị và dấu cuối bài.',
      'Nguyên tắc học video: mỗi câu hỏi có thời gian đếm ngược để tự làm — đừng nhìn đáp án trước khi hết giờ.',
    ],
    formula: '40% Nhận biết (nhanh) + 30% Hiểu (chắc) + 30% Vận dụng (điểm 9–10)',
    note: 'Để đạt điểm tuyệt đối cần đúng cả 3 mức — video này luyện cả 3, với tỉ trọng câu Nhận biết nhiều nhất đúng như đề thật.',
  }),
];

export const CHUNG_OUTRO: Scene[] = [
  sc('C9', 'CHUNG', 'summary', 'Lộ trình 7 ngày trước thi — học theo video này như thế nào', 85, {
    kicker: 'Kế hoạch ôn cấp tốc 1 tuần cuối',
    covers: 'CHUNG-Plan: lịch ôn 7 ngày bao phủ 4 môn theo trọng số ma trận',
    bullets: [
      'Ngày 1–2: TOÁN (Chương 1–3) + VẬT LÝ Động học — hai môn nhiều công thức nhất, học sớm nhất.',
      'Ngày 3–4: TOÁN (Chương 4–5) + NGỮ VĂN thơ trữ tình — luyện viết đoạn phân tích bằng tay.',
      'Ngày 5: TIẾNG ANH đủ 6 mục (Nghe 2 lượt/ngày với kịch bản trong video + nói tủ 5 chủ đề).',
      'Ngày 6: Làm trọn 1 đề mô phỏng mỗi môn (các cảnh Mock trong video) bấm giờ thật.',
      'Ngày 7: Chỉ đọc bảng công thức tổng kết cuối mỗi môn (cheat sheet) + bài mẫu viết — không học dạng mới.',
    ],
    note: 'Mỗi ngày học video đúng 1–2 phần, luôn dừng lại tự làm trước khi xem đáp án. Học thụ động 4 giờ kém hơn học chủ động 1 giờ.',
  }),
  sc('C10', 'CHUNG', 'cover', 'Đạt điểm 10 bắt đầu từ việc làm đúng câu dễ nhất', 60, {
    kicker: 'Tổng kết — Hẹn gặp lại ở ngày thi',
    covers: 'CHUNG-Outro: thông điệp cuối và lời chúc thi tốt',
    lines: [
      'Làm đúng 100% câu Nhận biết — bảo toàn nền 4 điểm.',
      'Chắc tay câu Hiểu — chạm mốc 7 điểm.',
      'Dám làm câu Vận dụng — mới chạm được 9–10 điểm.',
      'Chúc các bạn thi tốt kỳ thi cuối học kì I 2026–2027!',
    ],
    bullets: ['Hơn 90 phút ôn tập', '4 môn · 75+ cảnh hoạt hình', 'Ngân hàng câu hỏi kèm trong cùng bản phát hành'],
    note: 'Toàn bộ câu hỏi và đáp án của video được xuất thành file ngân hàng câu hỏi đi kèm bản phát hành để bạn tự luyện trên giấy.',
  }),
];
