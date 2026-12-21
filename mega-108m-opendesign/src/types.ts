export type SubjectId = 'intro' | 'van' | 'toan' | 'ly' | 'anh' | 'finale';

export type DiagramSpec =
  | { type: 'none' }
  | { type: 'orbit-subjects' }
  | { type: 'matrix-bars'; title: string; bars: Array<{ label: string; value: number; max: number; color?: string; note?: string }> }
  | { type: 'matrix-donut'; title: string; segments: Array<{ label: string; pct: number; color: string }> }
  | { type: 'venn'; title: string; labelA: string; labelB: string; nTotal: number; nA: number; nB: number; nBoth: number; note?: string }
  | { type: 'lp-polygon'; title: string; vertices: Array<[number, number]>; optPoint: [number, number]; optLabel: string; maxX: number; maxY: number; lines?: Array<{ a: number; b: number; c: number; label: string }> }
  | { type: 'unit-circle'; angleDeg: number; showSupp?: boolean; label?: string }
  | { type: 'triangle-survey'; title: string; mode: 'height' | 'cosine' | 'sine' | 'firefighter' | 'boats'; labels: string[] }
  | { type: 'vectors'; title: string; mode: 'parallelogram' | 'midpoint' | 'forces' | 'dot-perp' | 'coordinate'; vectors?: Array<{ x1: number; y1: number; x2: number; y2: number; label: string; color?: string }> }
  | { type: 'boxplot'; title: string; min: number; q1: number; med: number; q3: number; max: number; unit: string; extra?: string }
  | { type: 'histogram'; title: string; bars: Array<{ label: string; value: number }>; mean?: number; highlightIdx?: number }
  | { type: 'dt-graph'; title: string; points: Array<[number, number]>; xLabel: string; yLabel: string; slopeNote?: string }
  | { type: 'vt-graph'; title: string; points: Array<[number, number]>; xLabel: string; yLabel: string; areaNote?: string }
  | { type: 'projectile'; title: string; v0: number; h: number; angleDeg: number; g: number; netX?: number; netH?: number }
  | { type: 'free-body'; title: string; mode: 'horizontal' | 'inclined' | 'falling-oil' | 'tension' | 'inertia'; angleDeg?: number; labels: string[] }
  | { type: 'photogate'; title: string }
  | { type: 'poetry-scene'; title: string; mood: 'summer-noon' | 'epic' | 'country-road' | 'lantern' }
  | { type: 'rhyme-meter'; lines: string[]; rhymeWord: string; device: string }
  | { type: 'essay-pillars'; title: string; pillars: Array<{ head: string; body: string }> }
  | { type: 'audio-wave'; speakerA: string; speakerB: string; lines: string[] }
  | { type: 'grammar-timeline'; title: string; active: 'past-cont' | 'present-perf' | 'future' | 'passive' | 'inf-gerund' }
  | { type: 'arrange-blocks'; title: string; scrambled: string[]; ordered: string[] }
  | { type: 'scoreboard'; score: number; total: number; label: string };

export interface BaseScene {
  id: string;
  durationSec: number;
  tag: string;
  title: string;
  source?: string;
  level?: 'Biết' | 'Hiểu' | 'Vận dụng' | 'Chiến lược' | 'Tổng hợp';
  diagram?: DiagramSpec;
  tip?: string;
}

export interface HeroScene extends BaseScene {
  kind: 'hero';
  subtitle: string;
  badges: string[];
  statCards?: Array<{ value: string; label: string }>;
}

export interface ConceptScene extends BaseScene {
  kind: 'concept';
  bullets: string[];
  formula?: string;
  highlightBox?: { label: string; content: string };
}

export interface PassageScene extends BaseScene {
  kind: 'passage';
  passageTitle: string;
  lines: string[];
  author?: string;
  analysisNotes: string[];
}

export interface McqScene extends BaseScene {
  kind: 'mcq';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string[];
  thinkSec?: number;
}

export interface TrueFalseScene extends BaseScene {
  kind: 'truefalse';
  prompt: string;
  items: Array<{ label: string; statement: string; isTrue: boolean; reason: string }>;
  thinkSec?: number;
}

export interface ShortAnswerScene extends BaseScene {
  kind: 'shortanswer';
  prompt: string;
  steps: string[];
  answer: string;
  thinkSec?: number;
}

export interface EssayScene extends BaseScene {
  kind: 'essay';
  prompt: string;
  sections: Array<{ heading: string; points: string[] }>;
  rubric: string;
}

export interface CreditsScene extends BaseScene {
  kind: 'credits';
  groups: Array<{ title: string; items: string[] }>;
}

export type Scene =
  | HeroScene
  | ConceptScene
  | PassageScene
  | McqScene
  | TrueFalseScene
  | ShortAnswerScene
  | EssayScene
  | CreditsScene;

export interface ShardSpec {
  id: string; // e.g., "00" .. "17"
  index: number;
  subject: SubjectId;
  chapterTitle: string;
  subtitle: string;
  targetDurationSec: number;
  scenes: Scene[];
}
