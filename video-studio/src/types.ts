// Mô hình dữ liệu cho video ôn thi cuối kỳ I 2026-2027

export type SubjectId = 'ngu-van' | 'toan' | 'vat-li' | 'tieng-anh';

/** Dạng câu hỏi */
export type QuestionKind = 'mcq' | 'tf' | 'short' | 'essay' | 'listen';

/** Mức độ nhận thức */
export type Level = 'NB' | 'TH' | 'VD';

export interface Question {
  /** Mã câu hỏi duy nhất, ví dụ: NV1-C1 */
  id: string;
  kind: QuestionKind;
  /** Nhãn hiển thị, ví dụ: "Câu 1" */
  label: string;
  /** Điểm, ví dụ: "0,25 điểm" */
  points?: string;
  /** Mức độ nhận thức (theo ma trận) */
  level?: Level;
  /** Chủ đề / đơn vị kiến thức (theo ma trận) */
  topic?: string;
  /** Câu hỏi */
  stem: string;
  /** Ngữ liệu: đoạn trích, kịch bản nghe, bảng số liệu... */
  passage?: string;
  passageTitle?: string;
  passageSource?: string;
  /** Các phương án lựa chọn (mcq) */
  options?: string[];
  /** Đáp án: "B", "ĐÚNG"/"SAI", hoặc đáp số */
  answer: string;
  /** Các bước lời giải */
  solution: string[];
  /** Mẹo nhớ / bí quyết đạt điểm 10 */
  tip?: string;
}

export interface Section {
  subject: SubjectId;
  title: string;
  subtitle: string;
  /** Các dòng thông tin khi mở đầu phần (cấu trúc ma trận...) */
  info: string[];
  questions: Question[];
}

export type SceneKind = 'intro' | 'section' | 'question' | 'outro' | 'commit';

export interface Scene {
  kind: SceneKind;
  /** Thời lượng thô (giây) - sẽ được chuẩn hóa sau */
  duration: number;
  subject?: SubjectId;
  section?: Section;
  question?: Question;
  /** Vị trí câu hỏi trong toàn bộ video */
  qIndex?: number;
  qTotal?: number;
  title?: string;
  subtitle?: string;
  lines?: string[];
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  short: string;
  color: string;
  colorSoft: string;
  glyph: string;
  source: string;
}

export const SUBJECTS: Record<SubjectId, SubjectMeta> = {
  'ngu-van': {
    id: 'ngu-van',
    name: 'Ngữ Văn 10',
    short: 'Văn',
    color: '#FF6B8B',
    colorSoft: 'rgba(255,107,139,0.16)',
    glyph: '✎',
    source: 'MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx',
  },
  toan: {
    id: 'toan',
    name: 'Toán 10',
    short: 'Toán',
    color: '#4D96FF',
    colorSoft: 'rgba(77,150,255,0.16)',
    glyph: '∑',
    source: 'MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx',
  },
  'vat-li': {
    id: 'vat-li',
    name: 'Vật Lí 10',
    short: 'Vật Lí',
    color: '#FF9F45',
    colorSoft: 'rgba(255,159,69,0.16)',
    glyph: 'Ω',
    source: 'Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf',
  },
  'tieng-anh': {
    id: 'tieng-anh',
    name: 'Tiếng Anh 10',
    short: 'Anh',
    color: '#2FD98F',
    colorSoft: 'rgba(47,217,143,0.16)',
    glyph: '★',
    source: '_K10_MA TRẬN CK1.docx',
  },
};
