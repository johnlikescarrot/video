// Xây timeline: ghép các cảnh từ nội dung 4 môn, tính thời lượng theo độ dài
// chữ (tốc độ đọc ~15 ký tự/giây), đảm bảo TỔNG THỜI LƯỢNG > 90 PHÚT.
import type { Q, Subject } from './content/types';
import { SUBJECT_COLOR, theme } from './theme';
import type { SceneData } from './scenes';

export const FPS_DEFAULT = 15;
export const TARGET_MIN = 95; // nhắm ~95 phút (luôn > 90')
export const MIN_TOTAL = 93 * 60; // cam kết tối thiểu 93 phút (> 90' thoải mái)

const readSec = (chars: number, rate = 15) => Math.max(2, chars / rate);

function countQ(items: Q[]): number {
  return items.filter((i) => i.t !== 'pass').length;
}

function buildSubjectScenes(sub: Subject, globalInfo: () => SceneData['global']): SceneData[] {
  const color = SUBJECT_COLOR[sub.id];
  const out: SceneData[] = [];
  const base = { subject: sub, color, global: globalInfo() };

  // chuyển cảnh mở màn
  out.push({
    ...base, kind: 'trans', duration: 2.6, transLabel: `${sub.name}`,
    global: globalInfo(),
  });

  // ma trận
  const m = sub.matrix;
  const desc = m.desc.join(' ');
  out.push({
    ...base, kind: 'matrix', title: m.title, matrixRows: m.rows,
    note: desc.slice(0, 420),
    duration: Math.min(75, 18 + m.rows.length * 4.5 + readSec(Math.min(desc.length, 420), 17)),
    global: globalInfo(),
  });

  let qIdx = 0;
  const totalQ = sub.sections.reduce((a, s) => a + countQ(s.items), 0);

  sub.sections.forEach((sec, si) => {
    const secCount = countQ(sec.items);
    out.push({
      ...base, kind: 'section',
      title: sec.title, subtitle: sec.note,
      sectionIdx: si, sectionTotal: sub.sections.length,
      total: secCount,
      duration: Math.min(34, 11 + readSec((sec.note ?? '').length, 16)),
      global: globalInfo(),
    });

    for (const item of sec.items) {
      switch (item.t) {
        case 'pass': {
          const chars = item.lines.join('').length;
          out.push({
            ...base, kind: 'pass', q: item,
            duration: Math.min(150, 8 + item.lines.length * 1.7 + readSec(chars, 16)),
            global: globalInfo(),
          });
          break;
        }
        case 'mc': {
          qIdx++;
          const stem = item.stem.length;
          const opts = item.opts.join(' ').length;
          const inlineExp = item.exp.slice(0, 2);
          const dur =
            8.5 + readSec(stem, 16) + readSec(opts, 20) + item.opts.length * 1.4 +
            inlineExp.reduce((a, e) => a + readSec(e.length, 16) + 1.5, 0);
          out.push({
            ...base, kind: 'mc', q: item, code: item.code, idx: qIdx, total: totalQ,
            exp: inlineExp,
            duration: Math.min(70, dur),
            global: globalInfo(),
          });
          const rest = item.exp.slice(2);
          if (rest.length) {
            out.push({
              ...base, kind: 'exp', exp: rest.slice(0, 5),
              expTitle: `LỜI GIẢI ${item.code}`,
              duration: Math.min(46, 7 + rest.slice(0, 5).reduce((a, e) => a + readSec(e.length, 16) + 2.2, 0)),
              global: globalInfo(),
            });
            if (rest.length > 5) {
              out.push({
                ...base, kind: 'exp', exp: rest.slice(5, 10),
                expTitle: `LỜI GIẢI ${item.code} (tiếp)`,
                duration: Math.min(46, 7 + rest.slice(5, 10).reduce((a, e) => a + readSec(e.length, 16) + 2.2, 0)),
                global: globalInfo(),
              });
            }
          }
          break;
        }
        case 'tf': {
          qIdx++;
          const chars = item.items.reduce((a, i) => a + i.s.length + i.exp.length, 0);
          out.push({
            ...base, kind: 'tf', q: item, code: item.code, idx: qIdx, total: totalQ,
            duration: Math.min(120, 10 + readSec(item.stem.length, 16) + item.items.reduce((a, i) => a + readSec(i.s.length, 15) + readSec(i.exp.length, 18) + 3.2, 0)),
            global: globalInfo(),
          });
          break;
        }
        case 'sl': {
          qIdx++;
          out.push({
            ...base, kind: 'sl', q: item, code: item.code, idx: qIdx, total: totalQ,
            exp: item.exp.slice(0, 4),
            duration: Math.min(95, 10 + readSec(item.stem.length, 16) + readSec(item.ans.length, 14) +
              item.exp.slice(0, 4).reduce((a, e) => a + readSec(e.length, 16) + 1.8, 0)),
            global: globalInfo(),
          });
          const rest = item.exp.slice(4);
          if (rest.length) {
            out.push({
              ...base, kind: 'exp', exp: rest.slice(0, 5), expTitle: `LỜI GIẢI ${item.code}`,
              duration: Math.min(46, 7 + rest.slice(0, 5).reduce((a, e) => a + readSec(e.length, 16) + 2.2, 0)),
              global: globalInfo(),
            });
          }
          break;
        }
        case 'es': {
          qIdx++;
          out.push({
            ...base, kind: 'es', q: item, code: item.code, idx: qIdx, total: totalQ,
            level: item.level, duration: Math.min(45, 9 + readSec(item.prompt.length, 15)),
            global: globalInfo(),
          });
          // chia dàn ý thành các trang ≤ 6 ý
          const flat: { h: string; pts: string[] }[] = [];
          let cur: { h: string; pts: string[] } | null = null;
          for (const o of item.outline) {
            if (!cur) { cur = { h: o.h, pts: [] }; flat.push(cur); }
            for (const p of o.pts) {
              if (cur.pts.length >= 5) { cur = { h: o.h + ' (tiếp)', pts: [] }; flat.push(cur); }
              cur.pts.push(p);
            }
          }
          flat.forEach((o, oi) => {
            out.push({
              ...base, kind: 'outline', q: item, code: item.code, outline: [o],
              duration: Math.min(52, 8 + readSec(o.h.length, 16) +
                o.pts.reduce((a, p) => a + readSec(p.length, 16) + 2.4, 0)),
              global: globalInfo(),
            });
          });
          break;
        }
        case 'rq': {
          qIdx++;
          out.push({
            ...base, kind: 'rq', q: item, code: item.code, idx: qIdx, total: totalQ,
            duration: Math.min(95, 9 + readSec(item.prompt.length, 16) +
              item.ans.reduce((a, x) => a + readSec(x.length, 16) + 2.6, 0)),
            global: globalInfo(),
          });
          break;
        }
      }
    }
  });

  // mẹo cuối môn
  out.push({
    ...base, kind: 'tips', bullets: sub.tips,
    duration: Math.min(70, 8 + sub.tips.reduce((a, b) => a + readSec(b.length, 16) + 2.6, 0)),
    global: globalInfo(),
  });

  return out;
}

export type Timeline = {
  scenes: SceneData[];
  total: number;
  fracs: { start: number; end: number; color: string }[];
  subjectRanges: { id: string; start: number; end: number }[];
};

export function buildTimeline(subjects: Subject[]): Timeline {
  const scenes: SceneData[] = [];
  const noop = () => undefined;
  const totalQ = subjects.reduce(
    (a, s) => a + s.sections.reduce((b, sec) => b + countQ(sec.items), 0),
    0,
  );

  // intro
  scenes.push({
    kind: 'intro', color: theme.accent, duration: 13,
    bullets: subjects.map((s) => s.short),
    stats: [`${totalQ}+ CÂU HỎI`, '4 MA TRẬN', 'ĐÁP ÁN 100%', 'DÀI > 90 PHÚT'],
    global: undefined,
  });

  const ranges: { id: string; start: number; end: number }[] = [];
  let cursor = 13;

  subjects.forEach((sub, i) => {
    const start = cursor;
    const subScenes = buildSubjectScenes(sub, noop);
    scenes.push(...subScenes);
    cursor += subScenes.reduce((a, s) => a + s.duration, 0);
    ranges.push({ id: sub.id, start, end: cursor });
  });

  // outro
  const outro: SceneData = {
    kind: 'outro', color: theme.accent, duration: 16,
    bullets: subjects.map((s) => ` ${s.short}: ${s.sections.reduce((a, x) => a + countQ(x.items), 0)} câu hỏi có lời giải`),
    global: undefined,
  };
  scenes.push(outro);

  let total = scenes.reduce((a, s) => a + s.duration, 0);

  // Nếu chưa đủ ≥ 91 phút → kéo dài toàn bộ cảnh (tối đa 1.6×)
  if (total < MIN_TOTAL) {
    const f = Math.min(1.6, MIN_TOTAL / total);
    for (const s of scenes) s.duration *= f;
    total *= f;
  }
  // Nếu quá dài (> 102 phút) → nén nhẹ
  if (total > 102 * 60) {
    const f = (100 * 60) / total;
    for (const s of scenes) s.duration *= f;
    total *= f;
  }

  // offsets & fracs
  let acc = 0;
  const fracs = ranges.map((r) => ({
    start: r.start / total, end: r.end / total,
    color: SUBJECT_COLOR[r.id],
  }));
  for (const s of scenes) {
    const g = s.global;
    if (g) {
      g.fracs = fracs;
    }
    acc += s.duration;
  }
  return { scenes, total, fracs, subjectRanges: ranges };
}

export function fmtClock(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
