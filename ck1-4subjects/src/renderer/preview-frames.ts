import fs from 'node:fs';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { PALETTES } from '../config.js';
import { ALL_COURSES, computeChapters } from '../content/index.js';
import { ensureFontsRegistered } from '../fonts.js';
import { renderFrame, type RenderContext } from '../visual/scene-renderer.js';

export function renderPreviewGallery(outDir: string): string[] {
  ensureFontsRegistered();
  fs.mkdirSync(outDir, { recursive: true });
  const written: string[] = [];

  // Select diverse showcase frames covering all 4 subjects + all key diagrams!
  const picks: Array<{ subject: string; sceneId: string; localFrac: number; label: string }> = [
    { subject: 'ngu-van-10', sceneId: 'nv-00-title', localFrac: 0.35, label: '01-nguvan-title' },
    { subject: 'ngu-van-10', sceneId: 'nv-03-poem', localFrac: 0.45, label: '02-nguvan-poem' },
    { subject: 'ngu-van-10', sceneId: 'nv-03-essay', localFrac: 0.5, label: '03-nguvan-essay-tree' },
    { subject: 'toan-10', sceneId: 't10-00-title', localFrac: 0.35, label: '04-toan-title' },
    { subject: 'toan-10', sceneId: 't10-01-he-bpt', localFrac: 0.5, label: '05-toan-feasible-lp' },
    { subject: 'toan-10', sceneId: 't10-02-he-thuc-luong', localFrac: 0.5, label: '06-toan-triangle' },
    { subject: 'toan-10', sceneId: 't10-03-phan-tan', localFrac: 0.5, label: '07-toan-boxplot' },
    { subject: 'toan-10', sceneId: 't10-04-q8', localFrac: 0.72, label: '08-toan-mcq-revealed' },
    { subject: 'vat-li-10', sceneId: 'vl10-00-matrix', localFrac: 0.5, label: '09-vatli-matrix' },
    { subject: 'vat-li-10', sceneId: 'vl10-01-nem', localFrac: 0.42, label: '10-vatli-projectile' },
    { subject: 'vat-li-10', sceneId: 'vl10-02-P-T-ms', localFrac: 0.55, label: '11-vatli-incline-forces' },
    { subject: 'vat-li-10', sceneId: 'vl10-02-can-nang', localFrac: 0.5, label: '12-vatli-airfoil' },
    { subject: 'tieng-anh-10', sceneId: 'en10-02-tenses', localFrac: 0.5, label: '13-english-tenses' },
    { subject: 'tieng-anh-10', sceneId: 'en10-03-l1-audio', localFrac: 0.45, label: '14-english-dialogue-wave' },
    { subject: 'tieng-anh-10', sceneId: 'en10-03-l1-q', localFrac: 0.65, label: '15-english-tf-revealed' },
    { subject: 'tieng-anh-10', sceneId: 'en10-06-t1', localFrac: 0.5, label: '16-english-trap-clinic' },
  ];

  const width = 1920;
  const height = 1080;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  for (const pick of picks) {
    const course = ALL_COURSES.find((c) => c.id === pick.subject);
    if (!course) continue;
    const { chapters, totalDurationSec } = computeChapters(course);
    let cursor = 0;
    const idx = course.scenes.findIndex((s) => s.id === pick.sceneId);
    if (idx < 0) continue;
    for (let i = 0; i < idx; i++) cursor += course.scenes[i].durationSec;
    const sc = course.scenes[idx];
    const localSec = sc.durationSec * pick.localFrac;

    const rc: RenderContext = {
      subjectId: course.id,
      subjectLabel: course.subjectLabel,
      palette: PALETTES[course.id],
      chapters,
      totalDurationSec,
      sceneCount: course.scenes.length,
      width,
      height,
    };

    renderFrame(ctx, rc, sc, idx, cursor, localSec);

    const outPath = path.join(outDir, `${pick.label}.png`);
    fs.writeFileSync(outPath, canvas.toBuffer('image/png'));
    written.push(outPath);
  }

  console.log(`Generated ${written.length} preview frames in ${outDir}`);
  return written;
}
