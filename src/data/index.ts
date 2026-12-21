/** Tập hợp dữ liệu 4 môn + phần mở đầu, bảng điểm, mẹo ôn tập. */
import type { Question, SectionIntro } from '../types';
import { SubjectId } from '../config';
import { VAN10 } from './van10';
import { TOAN10 } from './toan10';
import { VLY10 } from './vly10';
import { ANH10 } from './anh10';

export const QUESTIONS: Record<SubjectId, Question[]> = {
  van: VAN10,
  toan: TOAN10,
  vly: VLY10,
  anh: ANH10,
};

export const ALL_QUESTIONS: Question[] = [...VAN10, ...TOAN10, ...VLY10, ...ANH10];

export const SECTION_INTROS: Record<SubjectId, SectionIntro> = {
  van: {
    kind: 'section', subject: 'van',
    title: 'NGỮ VĂN 10',
    subtitle: 'Đọc hiểu + Nghị luận · 10,0 điểm · 90 phút',
    bullets: [
      'Đọc hiểu: 6,0 điểm (60%) – Thơ trữ tình hiện đại',
      'Viết: 4,0 điểm (40%) – Thuyết phục từ bỏ thói quen',
      'Tự luận 100% · Thí sinh làm toàn bộ bài trên 2 tờ giấy thi',
      'Tỉ lệ nhận thức: Biết 40% – Hiểu 30% – Vận dụng 30%',
      'Văn bản đọc hiểu: "Tây Tiến" – Quang Dũng (1948)',
    ],
    duration: 24,
  },
  toan: {
    kind: 'section', subject: 'toan',
    title: 'TOÁN 10 (KNTT)',
    subtitle: '34 câu hỏi · 90 phút · 10,0 điểm',
    bullets: [
      'Phần I: 12 câu trắc nghiệm nhiều lựa chọn (0,25đ/câu)',
      'Phần II: 2 câu Đúng/Sai – mỗi câu 4 ý (2,0 điểm)',
      'Phần III: 6 câu trả lời ngắn (2,0 điểm)',
      '5 chủ đề: Mệnh đề, BPT bậc nhất 2 ẩn, Lượng giác, Vectơ, Thống kê',
      'Nhận thức: Biết 13 câu – Hiểu 14 câu – Vận dụng 7 câu',
    ],
    duration: 24,
  },
  vly: {
    kind: 'section', subject: 'vly',
    title: 'VẬT LÍ 10',
    subtitle: '18 câu TN + Tự luận · 50 phút · 10,0 điểm',
    bullets: [
      'Hình thức: 70% trắc nghiệm + 30% tự luận',
      'Phần I: 18 câu trắc nghiệm (Biết 12 – Hiểu 6)',
      'Phần II: 2 câu tự luận, mỗi câu 4 ý (5 Biết – 3 Hiểu)',
      'Phần III: 2 câu vận dụng (chuyển động, động lực học)',
      'Chương: Động học (1.1–1.9) và Động lực học (2.1–2.8)',
    ],
    duration: 24,
  },
  anh: {
    kind: 'section', subject: 'anh',
    title: 'TIẾNG ANH 10',
    subtitle: 'Nghe – Đọc – Viết – Nói · 10,0 điểm',
    bullets: [
      'Nghe hiểu (2 dạng) · Từ vựng · Ngữ pháp · Đọc hiểu (2 dạng)',
      'Viết: sắp xếp hội thoại/đoạn văn + viết đoạn văn 150–180 từ',
      'Nói: trả lời câu hỏi cá nhân + trình bày theo chủ đề',
      '5 chủ đề: Family life · Humans & Environment · Music ·',
      'For a better community · Inventions',
      'Ngữ pháp: Tenses · Passive Voice · Compound · To-inf/Gerund',
    ],
    duration: 26,
  },
};

export const SCOREBOARDS: Record<SubjectId, { rows: string[] }> = {
  van: {
    rows: [
      'Đọc hiểu "Tây Tiến" (6,0 điểm): 10/10 câu trả lời đúng',
      'Nghị luận thuyết phục (4,0 điểm): đạt tối đa',
      'TỔNG ĐIỂM: 10,0 / 10,0  ★',
    ],
  },
  toan: {
    rows: [
      'Phần I – 12 câu TN: 12/12 câu đúng (3,0 điểm)',
      'Phần II – 2 câu Đúng/Sai: 8/8 ý đúng (2,0 điểm)',
      'Phần III – 6 câu TLN: 6/6 đáp số đúng (2,0 điểm)',
      'TỔNG ĐIỂM: 10,0 / 10,0  ★',
    ],
  },
  vly: {
    rows: [
      'Phần I – 18 câu TN: 18/18 câu đúng (7,0 điểm)',
      'Phần II – 2 câu × 4 ý: 8/8 ý đúng (1,5 điểm)',
      'Phần III – 2 câu vận dụng: đạt tối đa (1,5 điểm)',
      'TỔNG ĐIỂM: 10,0 / 10,0  ★',
    ],
  },
  anh: {
    rows: [
      'Nghe hiểu + Từ vựng + Ngữ pháp: 15/15 câu đúng',
      'Đọc hiểu 2 dạng: 10/10 câu đúng',
      'Viết + Nói: đạt theo rubric 10/10',
      'TỔNG ĐIỂM: 10,0 / 10,0  ★',
    ],
  },
};

export const TIPS: { title: string; lines: string[] }[] = [
  {
    title: 'MẸO LÀM BÀI TRẮC NGHIỆM',
    lines: [
      '① Đọc kỹ yêu cầu, khoanh từ khóa: "KHÔNG", "LUÔN", "TRỪ"...',
      '② Loại phương án sai trước – tăng xác suất đúng lên 50%',
      '③ Làm câu dễ trước, đánh dấu câu khó để quay lại',
      '④ Không để trống bài – phỏng đoán có cơ sở vẫn tốt hơn',
    ],
  },
  {
    title: 'MẸO VIẾT BÀI 10 ĐIỂM',
    lines: [
      '① Đúng cấu trúc 3 phần: Mở – Thân – Kết, mỗi phần 1 đoạn',
      '② Mỗi luận điểm: LÍ LẾ + DẪN CHỨNG cụ thể, đời thường',
      '③ Giọng điệu thuyết phục: cảm thông, không áp đặt',
      '④ Kiểm tra chính tả, liên từ, số từ sau khi viết xong',
    ],
  },
  {
    title: 'MẸO QUẢN LÝ THỜI GIAN THI',
    lines: [
      '① 90 phút ≈ 60 phút làm bài + 20 phút kiểm tra + 10 phút dự phòng',
      '② Bài tự luận: 5 phút lập dàn ý – 40 phút viết – 10 phút soát',
      '③ Mỗi câu trắc nghiệm tối đa 1,5 phút – đừng sa đà',
      '④ Đi thi: bình tĩnh, tin vào công sức ôn tập của mình!',
    ],
  },
];
