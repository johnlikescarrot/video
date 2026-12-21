import type { Storyboard } from "./types.js";

function ts(sec: number): string {
  const t = Math.max(0, Math.floor(sec));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},000`;
}

export function buildSrt(story: Storyboard): string {
  let start = 0;
  const blocks: string[] = [];
  story.scenes.forEach((scene, i) => {
    const end = start + scene.durationSec;
    const q = scene.question;
    const text = q
      ? `${scene.title}\n${q.prompt}\nĐáp án: ${q.answer}`
      : `${scene.title}\n${scene.subtitle}\n${scene.bullets[0] ?? ""}`;
    blocks.push(`${i + 1}\n${ts(start)} --> ${ts(end)}\n${text}\n`);
    start = end;
  });
  return blocks.join("\n");
}
