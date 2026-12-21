/** Xây dựng timeline: danh sách cảnh + thời lượng, đảm bảo video > 90 phút. */
import { FPS, MIN_SECONDS, SubjectId, SUBJECTS, TARGET_SECONDS } from './config';
import type { Question, Scene, Timeline } from './types';
import { ALL_QUESTIONS, QUESTIONS, SCOREBOARDS, SECTION_INTROS, TIPS } from './data/index';

/** Thời lượng một câu hỏi: phụ thuộc độ dài đề + lời giải + lựa chọn. */
export function questionDuration(q: Question): number {
  const promptChars = q.prompt.reduce((a, l) => a + l.length, 0);
  const solChars = q.solution.reduce((a, l) => a + l.length, 0);
  const choiceBonus = q.choices ? 6 + q.choices.length * 1.5 : 0;
  // prompt reveal ~13 ký tự/giây (31% thời lượng), solution ~9 ký tự/giây (32% thời lượng)
  const d = promptChars / 13 + solChars / 9 + choiceBonus + 14;
  return Math.max(34, Math.min(96, d));
}

export function buildTimeline(): Timeline {
  const scenes: Scene[] = [];
  let t = 0;

  const push = (scene: Omit<Scene, 'start'> & { duration: number }): void => {
    scenes.push({ ...scene, start: t } as Scene);
    t += scene.duration;
  };

  // 1. Mở đầu
  push({ kind: 'intro', duration: 32 } as const);

  const order: SubjectId[] = [...SUBJECTS];
  order.forEach((subject, si) => {
    // 2. Giới thiệu môn
    push({ kind: 'section', data: SECTION_INTROS[subject], duration: SECTION_INTROS[subject].duration } as any);

    // 3. Các câu hỏi
    const qs = QUESTIONS[subject];
    qs.forEach((q, i) => {
      push({ kind: 'question', q, index: i + 1, total: qs.length, duration: questionDuration(q) } as any);
    });

    // 4. Bảng điểm
    push({ kind: 'scoreboard', subject, rows: SCOREBOARDS[subject].rows, duration: 22 } as any);

    // 5. Mẹo ôn tập ( xen kẽ )
    if (si < TIPS.length) {
      const tip = TIPS[si];
      push({ kind: 'tip', title: tip.title, lines: tip.lines, duration: 24 } as any);
    }

    // 6. Chuyển tiếp sang môn sau
    if (si < order.length - 1) {
      push({ kind: 'transition', from: subject, to: order[si + 1], duration: 7 } as any);
    }
  });

  // 7. Kết thúc
  push({ kind: 'outro', duration: 40 } as const);

  let totalSeconds = t;
  let scale = 1;

  if (totalSeconds < TARGET_SECONDS) {
    // Nới thời lượng các câu hỏi để đạt mục tiêu dài hơn 90 phút
    scale = TARGET_SECONDS / totalSeconds;
    let t2 = 0;
    for (const s of scenes) {
      const nd = s.kind === 'question' || s.kind === 'section' || s.kind === 'tip' || s.kind === 'scoreboard'
        ? s.duration * scale : s.duration;
      (s as any).duration = nd;
      (s as any).start = t2;
      t2 += nd;
    }
    totalSeconds = t2;
  }

  if (totalSeconds < MIN_SECONDS) {
    throw new Error(`Timeline chỉ có ${totalSeconds}s, cần >= ${MIN_SECONDS}s`);
  }

  const totalFrames = Math.ceil(totalSeconds * FPS);
  return { scenes, totalFrames, totalSeconds };
}

/** Tìm cảnh tại frame f (binary search). */
export function sceneAt(tl: Timeline, f: number): { scene: Scene; lt: number } {
  const t = f / FPS;
  let lo = 0, hi = tl.scenes.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (tl.scenes[mid].start <= t) lo = mid; else hi = mid - 1;
  }
  const scene = tl.scenes[lo];
  return { scene, lt: t - scene.start };
}

export function stats(): string {
  const bySubject = SUBJECTS.map(s => `${s}=${QUESTIONS[s].length}`).join(', ');
  return `questions: ${ALL_QUESTIONS.length} (${bySubject})`;
}
