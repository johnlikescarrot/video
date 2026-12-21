// Kieu du lieu cho chuong trinh dung video on tap cuoi HK1 lop 10.
// Moi "scene" la mot doan video co hoat hinh noi dung theo thoi gian (tinh bang giay).

export type Subject = 'VAN' | 'TOAN' | 'LY' | 'ANH' | 'CHUNG';

export type SceneKind =
  | 'cover'      // trang bia / mo dau
  | 'concept'    // day kien thuc: bullets + cong thuc/vi du
  | 'question'   // cau hoi co dap an (trac nghiem / dung-sai / tra loi ngan)
  | 'rapid'      // luyen tap nhanh nhieu cau, chot dap an cuoi doan
  | 'poem'       // phan tich tho: cac dong tho hien dan + ghi chu
  | 'writing'    // huong dan viet: dan y + bai mau
  | 'listening'  // nghe hieu: kich ban hien theo loi thoai (karaoke) + cau hoi
  | 'diagram'    // bai toan co hinh ve minh hoa
  | 'summary';   // tong ket / bang dap an / lo trinh on thi

export interface Part {
  label: string;            // vd "Cau 1 (Nhan biet - 0,5d)"
  prompt: string;           // noi dung cau hoi
  options?: string[];       // 4 phuong an (neu co)
  answerIndex?: number;     // dap an dung (0..3) cho trac nghiem
  answerText?: string;      // dap an cho cau tra loi ngan / dung-sai
  explanation: string[];    // cac buoc giai yeu ngan, hien dan sau khi chot dap an
}

export interface DiagramSpec {
  type: 'vector' | 'triangle' | 'mien' | 'dott' | 'nem' | 'box' | 'luc' | 'vatcan' | 'cantai';
  labels?: string[];
  note?: string;
  vecA?: [number, number];
  vecB?: [number, number];
}

export interface Scene {
  id: string;
  subject: Subject;
  part: string;             // nhan phan, vd "PHẦN A — NGỮ VĂN 10"
  kind: SceneKind;
  kicker: string;           // nhan nho tren dau, vd "Nhan biet - Tho trinh tinh hien dai"
  title: string;
  duration: number;         // giay
  accent: string;           // mau chu dao (hex)
  accent2: string;
  bullets?: string[];
  formula?: string;         // o cong thuc noi bat
  example?: string;         // o vi du
  parts?: Part[];
  lines?: string[];         // dong tho / loi thoai
  passage?: string;         // doan van (doc hieu / nghe hieu)
  diagram?: DiagramSpec;
  note?: string;
  covers: string;           // don vi kien thuc trong ma tran (de doi chieu bao phu 100%)
  source?: string;          // nguon tham khao dang bai (VietJack / Loi Giai Hay / SGK)
}

type Opts = Partial<Omit<Scene, 'id' | 'subject'>>;

const SUBJECT_META: Record<Subject, { part: string; accent: string; accent2: string; name: string }> = {
  VAN:   { part: 'PHẦN A — NGỮ VĂN 10', accent: '#f43f5e', accent2: '#fb923c', name: 'Ngu Van 10' },
  TOAN:  { part: 'PHẦN B — TOÁN 10 (KNTT)', accent: '#06b6d4', accent2: '#818cf8', name: 'Toan 10' },
  LY:    { part: 'PHẦN C — VẬT LÝ 10', accent: '#a78bfa', accent2: '#f472b6', name: 'Vat Ly 10' },
  ANH:   { part: 'PHẦN D — TIẾNG ANH 10', accent: '#34d399', accent2: '#facc15', name: 'Tieng Anh 10' },
  CHUNG: { part: 'MỞ ĐẦU & TỔNG KẾT', accent: '#facc15', accent2: '#fb7185', name: 'Chung' },
};

export function subjectName(s: Subject): string { return SUBJECT_META[s].name; }

/** Tao nhanh mot scene voi meta mac dinh theo mon hoc. */
export function sc(id: string, subject: Subject, kind: SceneKind, title: string, duration: number, o: Opts & { covers: string }): Scene {
  const m = SUBJECT_META[subject];
  return {
    id, subject, kind, title, duration,
    part: m.part, accent: m.accent, accent2: m.accent2,
    kicker: o.kicker ?? m.name,
    bullets: o.bullets, formula: o.formula, example: o.example,
    parts: o.parts, lines: o.lines, passage: o.passage,
    diagram: o.diagram, note: o.note, covers: o.covers, source: o.source,
  };
}

/** Rut gon mot cau hoi trac nghiem. */
export function mcq(label: string, prompt: string, options: string[], answerIndex: number, explanation: string[]): Part {
  return { label, prompt, options, answerIndex, explanation };
}

/** Rut gon mot cau dung-sai / tra loi ngan. */
export function qa(label: string, prompt: string, answerText: string, explanation: string[]): Part {
  return { label, prompt, answerText, explanation };
}
