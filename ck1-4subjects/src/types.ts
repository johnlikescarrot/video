import { z } from 'zod';

export const SubjectIdSchema = z.enum([
  'ngu-van-10',
  'toan-10',
  'vat-li-10',
  'tieng-anh-10',
]);
export type SubjectId = z.infer<typeof SubjectIdSchema>;

export const CognitiveLevelSchema = z.enum(['Biết', 'Hiểu', 'Vận dụng', 'Vận dụng cao', 'Chiến lược']);
export type CognitiveLevel = z.infer<typeof CognitiveLevelSchema>;

export const DiagramSpecSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('none') }),
  z.object({
    kind: z.literal('matrix-bars'),
    title: z.string(),
    items: z.array(z.object({ label: z.string(), value: z.number(), unit: z.string().optional(), colorKey: z.enum(['accent', 'accent2', 'ok', 'muted']).optional() })),
  }),
  z.object({
    kind: z.literal('venn'),
    title: z.string(),
    setALabel: z.string(),
    setBLabel: z.string(),
    onlyA: z.string(),
    both: z.string(),
    onlyB: z.string(),
    outside: z.string().optional(),
    highlight: z.enum(['union', 'intersection', 'diffA', 'all']).default('all'),
  }),
  z.object({
    kind: z.literal('halfplane-lp'),
    title: z.string(),
    xMax: z.number(),
    yMax: z.number(),
    vertices: z.array(z.tuple([z.number(), z.number()])),
    optimalIndex: z.number(),
    objectiveLabel: z.string(),
    constraints: z.array(z.string()),
  }),
  z.object({
    kind: z.literal('unit-circle'),
    title: z.string(),
    angleDeg: z.number(),
    showSupplement: z.boolean().default(true),
  }),
  z.object({
    kind: z.literal('triangle-law'),
    title: z.string(),
    a: z.number(),
    b: z.number(),
    c: z.number(),
    labelA: z.string().default('A'),
    labelB: z.string().default('B'),
    labelC: z.string().default('C'),
    formula: z.string(),
  }),
  z.object({
    kind: z.literal('vector-plane'),
    title: z.string(),
    vectors: z.array(
      z.object({
        label: z.string(),
        dx: z.number(),
        dy: z.number(),
        x0: z.number().default(0),
        y0: z.number().default(0),
        colorKey: z.enum(['accent', 'accent2', 'ok', 'warn']).default('accent'),
      }),
    ),
    resultantLabel: z.string().optional(),
    gridRange: z.number().default(6),
  }),
  z.object({
    kind: z.literal('stats-box'),
    title: z.string(),
    values: z.array(z.number()),
    q1: z.number(),
    q2: z.number(),
    q3: z.number(),
    iqr: z.number(),
    outliers: z.array(z.number()).default([]),
    mean: z.number().optional(),
    stdDev: z.number().optional(),
  }),
  z.object({
    kind: z.literal('dt-graph'),
    title: z.string(),
    points: z.array(z.tuple([z.number(), z.number()])),
    xLabel: z.string().default('t (s)'),
    yLabel: z.string().default('d (m)'),
    highlightSlopeSeg: z.number().optional(),
    note: z.string().optional(),
  }),
  z.object({
    kind: z.literal('projectile'),
    title: z.string(),
    v0: z.number(),
    angleDeg: z.number(),
    h0: z.number().default(0),
    g: z.number().default(10),
    mode: z.enum(['horizontal', 'oblique']).default('horizontal'),
  }),
  z.object({
    kind: z.literal('force-diagram'),
    title: z.string(),
    surface: z.enum(['flat', 'incline', 'free-fall', 'pulley']).default('flat'),
    angleDeg: z.number().default(30),
    forces: z.array(
      z.object({
        label: z.string(),
        dirDeg: z.number(),
        magnitude: z.number(),
        colorKey: z.enum(['accent', 'accent2', 'ok', 'warn']).default('accent'),
      }),
    ),
    equation: z.string().optional(),
  }),
  z.object({
    kind: z.literal('airfoil'),
    title: z.string(),
    dragLabel: z.string().default('F_cản'),
    liftLabel: z.string().default('F_nâng'),
    note: z.string().optional(),
  }),
  z.object({
    kind: z.literal('essay-tree'),
    title: z.string(),
    root: z.string(),
    branches: z.array(
      z.object({
        heading: z.string(),
        points: z.array(z.string()),
        score: z.string().optional(),
      }),
    ),
  }),
  z.object({
    kind: z.literal('poem-map'),
    title: z.string(),
    form: z.string(),
    rhyme: z.string(),
    rhythm: z.string(),
    devices: z.array(z.object({ name: z.string(), effect: z.string() })),
  }),
  z.object({
    kind: z.literal('tense-timeline'),
    title: z.string(),
    leftLabel: z.string(),
    centerLabel: z.string(),
    rightLabel: z.string(),
    markers: z.array(z.object({ pos: z.number(), label: z.string(), formula: z.string() })),
    passiveExample: z.object({ active: z.string(), passive: z.string() }).optional(),
  }),
  z.object({
    kind: z.literal('audio-wave'),
    title: z.string(),
    speakers: z.array(z.string()),
    wordCount: z.number(),
    topic: z.string(),
  }),
  z.object({
    kind: z.literal('freefall-strobe'),
    title: z.string(),
    heightM: z.number(),
    g: z.number().default(9.8),
  }),
]);
export type DiagramSpec = z.infer<typeof DiagramSpecSchema>;

export const BaseSceneFields = z.object({
  id: z.string().min(1),
  chapterIndex: z.number().int().min(0),
  chapterTitle: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  durationSec: z.number().positive(),
  level: CognitiveLevelSchema.optional(),
  points: z.string().optional(),
  matrixRef: z.string().optional(),
  narration: z.string(),
  narrationLang: z.enum(['vi', 'en']).default('vi'),
  sourceNote: z.string().optional(),
  diagram: DiagramSpecSchema.default({ kind: 'none' }),
  proTip: z.string().optional(),
  thinkSec: z.number().min(0).default(0),
  revealAtFrac: z.number().min(0.1).max(0.9).default(0.56),
});

export const SceneSchema = z.discriminatedUnion('kind', [
  BaseSceneFields.extend({
    kind: z.literal('title'),
    kicker: z.string(),
    badges: z.array(z.string()),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
  }),
  BaseSceneFields.extend({
    kind: z.literal('chapter-bumper'),
    chapterCode: z.string(),
    tagline: z.string(),
    objectives: z.array(z.string()),
  }),
  BaseSceneFields.extend({
    kind: z.literal('roadmap'),
    steps: z.array(z.object({ code: z.string(), label: z.string(), minutes: z.string(), detail: z.string() })),
  }),
  BaseSceneFields.extend({
    kind: z.literal('theory'),
    bullets: z.array(z.object({ heading: z.string(), text: z.string() })),
    formulas: z.array(z.string()).default([]),
    callouts: z.array(z.string()).default([]),
  }),
  BaseSceneFields.extend({
    kind: z.literal('formula-grid'),
    cards: z.array(z.object({ tag: z.string(), title: z.string(), formula: z.string(), note: z.string() })),
  }),
  BaseSceneFields.extend({
    kind: z.literal('poem'),
    poemTitle: z.string(),
    author: z.string(),
    lines: z.array(z.string()),
    highlights: z.array(z.object({ lineIdx: z.number(), tag: z.string(), note: z.string() })),
  }),
  BaseSceneFields.extend({
    kind: z.literal('reading'),
    passageTitle: z.string(),
    passage: z.string(),
    keyTerms: z.array(z.object({ term: z.string(), gloss: z.string() })).default([]),
  }),
  BaseSceneFields.extend({
    kind: z.literal('dialogue'),
    dialogueTitle: z.string(),
    turns: z.array(z.object({ speaker: z.string(), role: z.enum(['A', 'B']), text: z.string() })),
    taskHint: z.string().optional(),
  }),
  BaseSceneFields.extend({
    kind: z.literal('mcq'),
    prompt: z.string(),
    context: z.string().optional(),
    options: z.array(z.string()).length(4),
    correctIndex: z.number().int().min(0).max(3),
    explanation: z.array(z.string()),
  }),
  BaseSceneFields.extend({
    kind: z.literal('true-false'),
    prompt: z.string(),
    context: z.string().optional(),
    statements: z.array(
      z.object({
        label: z.string(),
        text: z.string(),
        answer: z.boolean(),
        reason: z.string(),
      }),
    ),
  }),
  BaseSceneFields.extend({
    kind: z.literal('short-answer'),
    prompt: z.string(),
    context: z.string().optional(),
    answer: z.string(),
    steps: z.array(z.string()),
    unit: z.string().optional(),
  }),
  BaseSceneFields.extend({
    kind: z.literal('essay'),
    prompt: z.string(),
    rubric: z.array(z.object({ part: z.string(), score: z.string(), detail: z.string() })),
    sampleLines: z.array(z.string()),
  }),
  BaseSceneFields.extend({
    kind: z.literal('speaking'),
    prompt: z.string(),
    cuePoints: z.array(z.string()),
    modelAnswer: z.array(z.string()),
    vocabBoost: z.array(z.string()),
  }),
  BaseSceneFields.extend({
    kind: z.literal('trap-clinic'),
    wrongTitle: z.string(),
    wrongText: z.string(),
    rightTitle: z.string(),
    rightText: z.string(),
    explanation: z.string(),
  }),
  BaseSceneFields.extend({
    kind: z.literal('checklist'),
    items: z.array(z.object({ tag: z.string(), text: z.string(), detail: z.string() })),
  }),
  BaseSceneFields.extend({
    kind: z.literal('outro'),
    headline: z.string(),
    summaryStats: z.array(z.object({ value: z.string(), label: z.string() })),
    nextSteps: z.array(z.string()),
    sources: z.array(z.string()),
  }),
]);
export type Scene = z.infer<typeof SceneSchema>;

export interface ChapterMeta {
  index: number;
  title: string;
  startSec: number;
  durationSec: number;
  sceneCount: number;
}

export interface SubjectCourse {
  id: SubjectId;
  shortName: string;
  subjectLabel: string;
  title: string;
  subtitle: string;
  matrixFile: string;
  examDurationMin: number;
  schoolYear: string;
  outputFileName: string;
  musicProfile: {
    bpm: number;
    rootMidi: number;
    scale: 'major' | 'minor' | 'dorian' | 'lydian' | 'pentatonic';
    style: 'editorial-piano' | 'math-ambient' | 'physics-pulse' | 'english-lofi';
  };
  scenes: Scene[];
}
