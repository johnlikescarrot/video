import path from 'node:path';
import { SUBJECT_ORDER } from './config.js';
import { ALL_COURSES } from './content/index.js';
import { generateHyperFramesComposition } from './hyperframes/generator.js';
import { renderSubjectVideo } from './renderer/encode.js';
import { renderPreviewGallery } from './renderer/preview-frames.js';
import type { SubjectId } from './types.js';

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 ? process.argv[idx + 1] : undefined;
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

async function main(): Promise<void> {
  const cmd = process.argv[2] ?? 'help';

  if (cmd === 'hyperframes') {
    const outDir = path.resolve(getArg('--out') ?? 'out/hyperframes');
    const sub = getArg('--subject') as SubjectId | undefined;
    const targets = sub ? ALL_COURSES.filter((c) => c.id === sub) : ALL_COURSES;
    for (const c of targets) {
      const res = generateHyperFramesComposition(c, outDir);
      console.log(`Generated HyperFrames: ${res.htmlPath} (full ${(res.totalDurationSec / 60).toFixed(1)} min)`);
    }
    return;
  }

  if (cmd === 'preview-frames') {
    const outDir = path.resolve(getArg('--out') ?? 'out/preview-frames');
    renderPreviewGallery(outDir);
    return;
  }

  if (cmd === 'render') {
    const sub = getArg('--subject') as SubjectId | undefined;
    if (!sub || !SUBJECT_ORDER.includes(sub)) {
      throw new Error(`Please pass --subject <${SUBJECT_ORDER.join('|')}>`);
    }
    const outDir = path.resolve(getArg('--out') ?? 'out/videos');
    const workDir = path.resolve(getArg('--work') ?? 'tmp/render');
    const previewSec = getArg('--preview-sec') ? Number(getArg('--preview-sec')) : undefined;
    const fps = getArg('--fps') ? Number(getArg('--fps')) : undefined;
    const width = getArg('--width') ? Number(getArg('--width')) : undefined;
    const height = getArg('--height') ? Number(getArg('--height')) : undefined;
    const crf = getArg('--crf') ? Number(getArg('--crf')) : undefined;
    const preset = getArg('--preset');
    const maxRateKbps = getArg('--maxrate') ? Number(getArg('--maxrate')) : undefined;
    const workers = getArg('--workers') ? Number(getArg('--workers')) : undefined;
    const enableTts = hasFlag('--tts');

    await renderSubjectVideo({
      subject: sub,
      outDir,
      workDir,
      previewSec,
      fps,
      width,
      height,
      crf,
      preset,
      maxRateKbps,
      workers,
      enableTts,
    });
    return;
  }

  console.log(`Usage:
  npx tsx src/cli.ts hyperframes [--subject <id>] [--out out/hyperframes]
  npx tsx src/cli.ts preview-frames [--out out/preview-frames]
  npx tsx src/cli.ts render --subject <${SUBJECT_ORDER.join('|')}> [--out out/videos] [--work tmp/render] [--tts] [--preview-sec 45] [--fps 24] [--crf 22] [--workers 4]`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
