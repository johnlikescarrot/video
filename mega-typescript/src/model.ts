// Model du lieu cho video on tap cuoi HKI lop 10 (2026-2027).
// Moi Item la mot cau hoi/bai luyen tu bien, duoc bien soan theo ma tran de
// trong repo (Van / Toan KNTT / Ly / Anh). Khong sao chep nguyen van de cua
// VietJack hay Loi Giai Hay (chua xac dinh duoc quyen tai ban).

export type Subject = 'Intro' | 'Van' | 'Toan' | 'Ly' | 'Anh';

export type Level = 'Biết' | 'Hiểu' | 'Vận dụng';

export interface Item {
  id: string;
  subject: Subject;
  part: string; // Vi du: "Phần I - Trac nghiem nhieu lua chon"
  level: Level;
  title: string;
  /** Cac doan cau hoi hien tren slide cau hoi (moi phan tu la mot doan). */
  prompt: string[];
  /** Phuong an lua chon (neu la cau trac nghiem). Hien thi sau prompt. */
  options?: string[];
  /** Loi giai tung buoc ngan gon, moi buoc la mot slide. */
  steps: string[];
  /** Dap an cuoi cung, lam noi bat o slide cuoi. */
  answer: string;
  /** Tong thoi luong cua item tinh bang giay. */
  duration: number;
  /** Meo lam bai ngan (hien o slide dap an neu co). */
  tip?: string;
}

export type SlideKind = 'Q' | 'S' | 'A';

export interface Slide {
  id: string;
  itemId: string;
  subject: Subject;
  kind: SlideKind;
  part: string;
  level: Level;
  title: string;
  kicker: string;
  lines: string[];
  answer?: string;
  tip?: string;
  duration: number;
  start: number;
  index: number;
  total: number;
  progress: number; // 0..1 tai thoi diem bat dau slide
  png: string;
}

export const SUBJECT_ORDER: Subject[] = ['Intro', 'Van', 'Toan', 'Ly', 'Anh'];

export const SUBJECT_LABEL: Record<Subject, string> = {
  Intro: 'MỞ ĐẦU',
  Van: 'NGỮ VĂN',
  Toan: 'TOÁN',
  Ly: 'VẬT LÍ',
  Anh: 'TIẾNG ANH',
};

// Design tokens (cam hung tu he thong thiet ke dang DESIGN.md cua OpenDesign:
// nen toi, mot mau nhan chinh cho tung mon, chu ro rang tren man hinh TV).
export const SUBJECT_COLOR: Record<Subject, string> = {
  Intro: '#38BDF8',
  Van: '#F472B6',
  Toan: '#60A5FA',
  Ly: '#34D399',
  Anh: '#FB923C',
};
