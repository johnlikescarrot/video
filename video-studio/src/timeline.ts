import { Scene, Section, SUBJECTS, SubjectId, Question } from './types';
import { nguVanSections } from './content/ngu-van';
import { toanSections } from './content/toan';
import { vatLiSections } from './content/vat-li';
import { tiengAnhSections } from './content/tieng-anh';
import { TARGET_SECONDS, FPS } from './theme';

export const ALL_SECTIONS: Section[] = [
  ...nguVanSections,
  ...toanSections,
  ...vatLiSections,
  ...tiengAnhSections,
];

export const ALL_QUESTIONS: Question[] = ALL_SECTIONS.flatMap((s) => s.questions);

/** Thời lượng thô (giây) của một câu hỏi - tỉ lệ với lượng nội dung */
function questionDuration(q: Question): number {
  const chars = (s: string | undefined) => (s ? s.length : 0);
  const stem = chars(q.stem);
  const passage = chars(q.passage);
  const solution = q.solution.reduce((a, l) => a + chars(l), 0);
  const options = (q.options ?? []).reduce((a, o) => a + chars(o), 0);
  const tip = chars(q.tip);

  let base: number;
  switch (q.kind) {
    case 'mcq':
      base = 26;
      break;
    case 'tf':
      base = 30;
      break;
    case 'listen':
      base = 34;
      break;
    case 'short':
      base = 30;
      break;
    case 'essay':
      base = 46;
      break;
    default:
      base = 30;
  }

  // Các thành phần: đọc đề, phương án, lời giải, mẹo
  return (
    base +
    stem / 14 +
    passage / 55 +
    options / 16 +
    solution / 15 +
    tip / 30 +
    (q.options?.length ?? 0) * 2.2 +
    (q.solution?.length ?? 0) * 1.4
  );
}

function buildRawScenes(): Scene[] {
  const scenes: Scene[] = [];
  const qTotal = ALL_QUESTIONS.length;
  let qIndex = 0;

  // 1. MỞ ĐẦU
  scenes.push({
    kind: 'intro',
    duration: 42,
    title: 'ÔN THI CUỐI HỌC KỲ I',
    subtitle: 'NĂM HỌC 2026 - 2027',
    lines: [
      'Ngữ Văn 10 · Toán 10 · Vật Lí 10 · Tiếng Anh 10',
      'Toàn bộ câu hỏi bám sát MA TRẬN đề kiểm tra cuối HKI 2026-2027',
      'Nguồn: vietjack.com · loigiaihay.com · 4 ma trận chính thức trong repo',
    ],
  });

  // 2. Từng môn
  for (const section of ALL_SECTIONS) {
    scenes.push({
      kind: 'section',
      duration: 24,
      subject: section.subject,
      section,
      title: section.title,
      subtitle: section.subtitle,
      lines: section.info,
    });
    for (const q of section.questions) {
      qIndex += 1;
      scenes.push({
        kind: 'question',
        duration: questionDuration(q),
        subject: section.subject,
        section,
        question: q,
        qIndex,
        qTotal,
      });
    }
  }

  // 3. CAM KẾT
  scenes.push({
    kind: 'commit',
    duration: 34,
    title: 'CAM KẾT 10 ĐIỂM TUYỆT ĐỐI',
    lines: [
      '100% câu hỏi bám đúng 4 ma trận đề kiểm tra cuối HKI 2026-2027',
      'Đáp án ĐÚNG + lời giải từng BƯỚC cho mọi câu hỏi',
      'Mẹo nhớ (tip) riêng cho từng câu - làm theo là không mất điểm oan',
      'Hoạt hình MỌI GIÂY giúp ghi nhớ bằng hình ảnh, não không bị nhàm chán',
      'Nhạc nền chế tác riêng - tập trung tối đa, không quảng cáo',
      'Xem hết video + làm lại bài kiểm tra → 10/10 trong tay bạn!',
    ],
  });

  // 4. KẾT THÚC
  scenes.push({
    kind: 'outro',
    duration: 36,
    title: 'CHÚC CÁC EM THI TỐT!',
    subtitle: 'Đạt 10 điểm tuyệt đối - Tự tin vào phòng thi',
    lines: [
      'Tổng hợp nguồn: vietjack.com · loigiaihay.com · MA TRẬN NGỮ VĂN 10 · MA TRẬN TOÁN 10 ·',
      'Ma_tran_cuoi_HK1_L10 (Vật Lí) · _K10_MA TRẬN CK1 (Tiếng Anh) - năm học 2026-2027',
      'Video được xây dựng bằng TypeScript + GitHub Actions (open-design pipeline)',
    ],
  });

  return scenes;
}

/** Timeline hoàn chỉnh: duration đã chuẩn hóa để video > 90 phút */
export function buildTimeline(): Scene[] {
  const scenes = buildRawScenes();
  const rawTotal = scenes.reduce((a, s) => a + s.duration, 0);
  const scale = TARGET_SECONDS / rawTotal;
  for (const s of scenes) {
    s.duration = Math.max(14, s.duration * scale);
  }
  // tinh chỉnh nhỏ để tổng đạt chính xác TARGET_SECONDS
  const total = scenes.reduce((a, s) => a + s.duration, 0);
  const drift = TARGET_SECONDS - total;
  // dồn phần chênh lệch vào scene lớn nhất (intro)
  scenes[0].duration += drift;
  if (scenes[0].duration < 20) scenes[0].duration = 20;
  return scenes;
}

export interface Timeline {
  scenes: Scene[];
  cum: number[]; // cum[i] = thời điểm bắt đầu scene i
  total: number; // tổng giây
  totalFrames: number;
  bySubject: Record<SubjectId, { sections: number; questions: number; seconds: number }>;
}

export function buildTimelineFull(): Timeline {
  const scenes = buildTimeline();
  const cum: number[] = [];
  let t = 0;
  for (const s of scenes) {
    cum.push(t);
    t += s.duration;
  }
  const bySubject = {} as Timeline['bySubject'];
  (Object.keys(SUBJECTS) as SubjectId[]).forEach((id) => {
    bySubject[id] = { sections: 0, questions: 0, seconds: 0 };
  });
  scenes.forEach((s, i) => {
    if (s.subject) {
      const end = i + 1 < cum.length ? cum[i + 1] : t;
      bySubject[s.subject].seconds += end - cum[i];
      if (s.kind === 'section') bySubject[s.subject].sections += 1;
      if (s.kind === 'question') bySubject[s.subject].questions += 1;
    }
  });
  return { scenes, cum, total: t, totalFrames: Math.round(t * FPS), bySubject };
}
