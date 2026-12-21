import type {SubjectId} from '../design/tokens';

export type Level = 'Biết' | 'Hiểu' | 'Vận dụng';
export type Kind =
  | 'Trắc nghiệm'
  | 'Đúng-Sai'
  | 'Trả lời ngắn'
  | 'Tự luận'
  | 'Đọc hiểu'
  | 'Nghe hiểu'
  | 'Viết';

export interface SceneItem {
  id: string;
  subject: SubjectId;
  chapter: string;
  title: string;
  level: Level;
  kind: Kind;
  /** Độ dài dự kiến của cảnh (giây) — tổng các cảnh > 90 phút. */
  seconds: number;
  prompt: string;
  passage?: string;
  options?: string[];
  answer: string;
  /** Các bước lời giải hiện lần lượt trên màn hình. */
  steps: string[];
  formula?: string;
  tip?: string;
  /** Lời thuyết minh. Bỏ trống → tự sinh từ prompt + steps (xem index.ts). */
  narration?: string;
  lang?: 'vi' | 'en';
}

/** Lời thuyết minh mặc định: đọc đề → gợi ý suy nghĩ → từng bước giải → chốt đáp án. */
export function narrationOf(item: SceneItem): string {
  if (item.narration) return item.narration;
  const optText = item.options
    ? ' Các lựa chọn: ' + item.options.map((o, i) => `${'ABCD'[i]}. ${o}`).join(' ')
    : '';
  const stepsText = item.steps.join(' ');
  return (
    `Câu ${item.id}. ${item.chapter}. Đề bài: ${item.prompt}${optText} ` +
    `Hãy tạm dừng suy nghĩ trong vài giây. ${stepsText} ` +
    `Đáp án: ${item.answer}.` +
    (item.tip ? ` Ghi nhớ: ${item.tip}` : '')
  );
}

export const fmtDuration = (totalSeconds: number): string => {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.round(totalSeconds % 60);
  return `${m} phút ${String(s).padStart(2, '0')} giây`;
};
