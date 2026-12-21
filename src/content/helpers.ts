import type {Kind, Level, Scene} from '../engine/types.js';
import type {SubjectId} from '../design/tokens.js';

interface Base {
  id: string;
  subject: SubjectId;
  topic: string;
  level?: Level;
  source?: string;
  origin?: string;
  seconds?: number;
  narration?: string;
  lang?: 'vi' | 'en';
}

export function mcq(
  b: Base,
  kindLabel: string,
  prompt: string,
  options: [string, string, string, string],
  answer: 'A' | 'B' | 'C' | 'D',
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'mcq', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    prompt, options, answer, steps, ...extra,
  };
}

export function tfScene(
  b: Base,
  kindLabel: string,
  prompt: string,
  items: [string, string, string, string],
  ans: ['D' | 'S', 'D' | 'S', 'D' | 'S', 'D' | 'S'],
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  const answer = items
    .map((_, i) => `${'abcd'[i]}) ${ans[i] === 'D' ? 'Đúng' : 'Sai'}`)
    .join(' · ');
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'truefalse', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    prompt, tfItems: items, tfAnswer: ans, answer, steps, ...extra,
  };
}

export function shortQ(
  b: Base,
  kindLabel: string,
  prompt: string,
  answer: string,
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'short', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    prompt, answer, steps, ...extra,
  } as Scene;
}

export function theory(
  b: Base,
  kindLabel: string,
  title: string,
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'theory', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    prompt: title, answer: extra.answer ?? '', steps, ...extra,
  } as Scene;
}

export function essay(
  b: Base,
  kindLabel: string,
  prompt: string,
  answer: string,
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'essay', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    prompt, answer, steps, ...extra,
  } as Scene;
}

export function reading(
  b: Base,
  kindLabel: string,
  passage: string,
  prompt: string,
  answer: string,
  steps: string[],
  extra: Partial<Scene> = {},
): Scene {
  return {
    id: b.id, subject: b.subject, topic: b.topic, kindLabel, kind: 'reading', level: b.level, lang: b.lang,
    source: b.source ?? 'Biên soạn theo ma trận 2026–2027', origin: b.origin ?? b.topic,
    passage, prompt, answer, steps, ...extra,
  } as Scene;
}
