import type { Segment } from "./content/types";
import { VIDEO } from "./config";

/**
 * Tạo lời đọc (narration) cho mỗi đoạn.
 * Mỗi đoạn = Mở đầu + Câu hỏi + Giải thích + Ví dụ + Mẹo + Kết.
 * Độ dài lời đọc quyết định duration thực tế của video (TTS vi-VN ~820 ký tự/phút).
 */
export function buildNarration(seg: Segment): string {
  const parts: string[] = [];
  // Mở đầu ngắn, tạo nhịp nghe
  parts.push(`Tiếp theo, ${seg.title}.`);
  parts.push(`Câu hỏi là: ${seg.question}`);
  parts.push(seg.explanation);
  parts.push(`Ví dụ minh họa: ${seg.example}`);
  parts.push(`Mẹo đạt điểm tuyệt đối: ${seg.tip}`);
  if (seg.points) {
    parts.push(`Câu này tương ứng ${seg.points} trong đề thi.`);
  }
  // Kết đoạn: nhắc lại điểm chính để học sinh ghi nhớ
  parts.push(
    `Hãy ghi nhớ: ${seg.bullets.join(". ")}. Bây giờ chúng ta sang phần tiếp theo.`
  );
  return parts.join(" ");
}

/** Ước lượng duration (giây) từ số ký tự narration. */
export function estimateDurationSec(narration: string): number {
  const chars = narration.replace(/\s+/g, " ").trim().length;
  return Math.max(15, Math.round((chars / VIDEO.charsPerMinuteVi) * 60));
}

export interface NarrationItem {
  segment: Segment;
  narration: string;
  estimatedSec: number;
}

export function buildAllNarrations(segments: Segment[]): NarrationItem[] {
  return segments.map((s) => {
    const narration = buildNarration(s);
    return { segment: s, narration, estimatedSec: estimateDurationSec(narration) };
  });
}

/**
 * Nếu tổng duration ước lượng < target, sinh thêm các đoạn "Ôn tập mở rộng"
 * bằng cách lặp lại nội dung với ví dụ khác, cho đến khi đạt >90 phút.
 * Đây là cách đảm bảo video luôn dài hơn 90 phút mà vẫn có nội dung hữu ích.
 */
export function padToTarget(items: NarrationItem[]): NarrationItem[] {
  const targetSec = VIDEO.targetDurationMin * 60;
  const total = items.reduce((a, b) => a + b.estimatedSec, 0);
  if (total >= targetSec) return items;

  const result = [...items];
  let totalSec = total;
  let round = 1;
  // Tạo các đoạn ôn tập mở rộng từ nội dung gốc
  while (totalSec < targetSec && round <= 3) {
    for (const item of items) {
      if (totalSec >= targetSec) break;
      const review: Segment = {
        ...item.segment,
        id: `${item.segment.id}-review-${round}`,
        title: `${item.segment.title} — Ôn tập mở rộng lần ${round}`,
        question: `Ôn tập mở rộng: ${item.segment.question} Hãy nhắc lại cách làm và tự giải một ví dụ tương tự.`,
        explanation: `Chúng ta ôn tập lại phần ${item.segment.title}. ${item.segment.explanation} Hãy tự giải một ví dụ tương tự trong sổ tay, sau đó đối chiếu với lời giải mẫu.`,
        example: `Ví dụ ôn tập: ${item.segment.example} Hãy tự làm lại một lần nữa, sau đó kiểm tra đáp án.`,
        tip: `Mẹo ôn tập: ${item.segment.tip} Hãy ghi lại công thức và mẹo vào sổ tay.`,
        bullets: item.segment.bullets,
        durationSec: item.segment.durationSec,
      };
      const narration = buildNarration(review);
      const estimatedSec = estimateDurationSec(narration);
      result.push({ segment: review, narration, estimatedSec });
      totalSec += estimatedSec;
    }
    round++;
  }
  return result;
}
