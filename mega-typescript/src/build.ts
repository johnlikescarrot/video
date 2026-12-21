import * as fs from 'node:fs';
import * as path from 'node:path';
import { Item, Slide, SUBJECT_ORDER, Subject } from './model';
import { INTRO_ITEMS } from './content-intro';
import { VAN_ITEMS } from './content-van';
import { TOAN_ITEMS } from './content-toan';
import { LY_ITEMS } from './content-ly';
import { ANH_ITEMS } from './content-anh';
import { ensureDir, renderSlidePng, slidePngPath } from './design';
import { synthMusicLoop } from './music';

const MIN_TOTAL_SECONDS = 5500; // > 90 phut co du phong (video muc tieu ~92-96 phut)

function allItems(): Item[] {
  return [...INTRO_ITEMS, ...VAN_ITEMS, ...TOAN_ITEMS, ...LY_ITEMS, ...ANH_ITEMS];
}

export function validate(items: Item[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const it of items) {
    if (seen.has(it.id)) errors.push(`Trung id: ${it.id}`);
    seen.add(it.id);
    if (!it.prompt.length) errors.push(`${it.id}: thieu prompt`);
    if (it.steps.length < 2) errors.push(`${it.id}: can it nhat 2 buoc loi giai`);
    if (!it.answer.trim()) errors.push(`${it.id}: thieu dap an`);
    if (it.duration < 30) errors.push(`${it.id}: duration qua ngan`);
    for (const line of [...it.prompt, ...it.steps]) {
      if (line.length > 320) errors.push(`${it.id}: dong qua dai (${line.length} ky tu) - hay tach nhieu buoc hon`);
    }
  }
  const total = items.reduce((s, i) => s + i.duration, 0);
  if (total < MIN_TOTAL_SECONDS) {
    errors.push(`Tong thoi luong ${total}s < ${MIN_TOTAL_SECONDS}s (yeu cau > 90 phut) - can them noi dung`);
  }
  return errors;
}

function kickerOf(item: Item): string {
  const k = item.part;
  return k.length > 38 ? k.slice(0, 37) + '…' : k;
}

export function buildSlides(items: Item[]): Slide[] {
  const slides: Slide[] = [];
  let start = 0;
  const totalDuration = items.reduce((s, i) => s + i.duration, 0);
  const totalSlides = items.reduce((n, i) => n + 1 + i.steps.length, 0);
  let index = 0;

  for (const item of items) {
    const qDur = Math.max(12, Math.round(item.duration * 0.36));
    const rest = item.duration - qDur;
    const per = Math.floor(rest / item.steps.length);

    const push = (
      kind: Slide['kind'],
      suffix: string,
      lines: string[],
      duration: number,
      extra: Partial<Slide>,
    ) => {
      const slide: Slide = {
        id: `${item.id}-${suffix}`,
        itemId: item.id,
        subject: item.subject,
        kind,
        part: item.part,
        level: item.level,
        title: item.title,
        kicker: kickerOf(item),
        lines,
        duration,
        start,
        index,
        total: totalSlides,
        progress: totalDuration ? start / totalDuration : 0,
        png: '',
        ...extra,
      };
      slides.push(slide);
      start += duration;
      index++;
    };

    push('Q', 'Q', [...item.prompt, ...(item.options ?? [])], qDur, {});

    item.steps.forEach((step, i) => {
      const last = i === item.steps.length - 1;
      const dur = last ? item.duration - qDur - per * (item.steps.length - 1) : per;
      push('S', `S${i + 1}`, [step], dur, {
        kind: last ? 'A' : 'S',
        answer: last ? item.answer : undefined,
        tip: last ? item.tip : undefined,
      });
    });
  }
  return slides;
}

function srtTime(sec: number): string {
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  const s = Math.floor(sec) % 60;
  const m = Math.floor(sec / 60) % 60;
  const h = Math.floor(sec / 3600);
  const pad = (v: number, l = 2) => String(v).padStart(l, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function writeSrt(slides: Slide[]): void {
  const cues = slides.map((s, i) => {
    const text = [s.title, ...s.lines, s.answer ? `Đáp án: ${s.answer}` : ''].filter(Boolean).join('\n');
    return `${i + 1}\n${srtTime(s.start)} --> ${srtTime(s.start + s.duration)}\n${text}\n`;
  });
  fs.writeFileSync(path.join('out', 'transcript.srt'), cues.join('\n'), 'utf8');
}

function main(): void {
  const check = process.argv.includes('--check');
  const items = allItems();
  const errors = validate(items);

  const bySubject = new Map<Subject, number>();
  for (const s of SUBJECT_ORDER) bySubject.set(s, 0);
  for (const it of items) bySubject.set(it.subject, (bySubject.get(it.subject) ?? 0) + it.duration);
  const total = items.reduce((s, i) => s + i.duration, 0);

  console.log(`Items: ${items.length}`);
  for (const s of SUBJECT_ORDER) {
    const sec = bySubject.get(s) ?? 0;
    console.log(`  ${s}: ${sec}s (${(sec / 60).toFixed(1)} phut)`);
  }
  console.log(`TOTAL_SECONDS=${total} (${(total / 60).toFixed(2)} phut)`);

  if (errors.length) {
    console.error('VALIDATION ERRORS:');
    for (const e of errors) console.error(' - ' + e);
    process.exit(1);
  }

  const slides = buildSlides(items);
  ensureDir('out');
  ensureDir(path.join('out', 'slides'));
  for (const s of slides) s.png = slidePngPath('out', s);

  fs.writeFileSync(
    path.join('out', 'manifest.json'),
    JSON.stringify({ totalSeconds: total, items: items.length, slides: slides.length, slidesData: slides }, null, 2),
    'utf8',
  );
  writeSrt(slides);
  synthMusicLoop(path.join('out', 'music-loop.wav'));
  console.log(`Slides: ${slides.length}; SRT + music-loop.wav da sinh.`);

  if (check) {
    console.log('CHECK OK - bo qua render PNG.');
    return;
  }

  let done = 0;
  for (const slide of slides) {
    fs.writeFileSync(slide.png, renderSlidePng(slide));
    done++;
    if (done % 25 === 0) console.log(`PNG ${done}/${slides.length}`);
  }
  console.log(`PNG xong: ${slides.length} slide trong out/slides/`);
}

main();
