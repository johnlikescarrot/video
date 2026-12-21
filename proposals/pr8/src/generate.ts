import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { curriculum, sceneBlueprint, type Module } from "./curriculum.js";

const execFileAsync = promisify(execFile);
const outputDir = resolve(process.env.OUTPUT_DIR ?? "build/video");
const minutes = Number(process.env.VIDEO_MINUTES ?? 100);
const fps = Number(process.env.VIDEO_FPS ?? 24);
const width = Number(process.env.VIDEO_WIDTH ?? 1280);
const height = Number(process.env.VIDEO_HEIGHT ?? 720);
const totalSeconds = Math.round(minutes * 60);

if (!Number.isFinite(minutes) || minutes <= 90) throw new Error("VIDEO_MINUTES must be greater than 90.");
if (!Number.isInteger(fps) || fps < 12 || fps > 60) throw new Error("VIDEO_FPS must be an integer from 12 to 60.");
if (curriculum.length === 0) throw new Error("Curriculum is empty.");

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function formatTime(seconds: number): string {
  const rounded = Math.round(seconds);
  const h = Math.floor(rounded / 3600);
  const m = Math.floor((rounded % 3600) / 60);
  const s = rounded % 60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}
function phases(module: Module, moduleIndex: number): string {
  return sceneBlueprint.map((phase, index) => `
    <article class="phase ${index === 0 ? "active" : ""}" id="phase-${moduleIndex}-${index}">
      <div class="phase-kicker">${escapeHtml(phase.label)}</div>
      <div class="phase-copy">${escapeHtml(module[phase.field])}</div>
      <div class="phase-cue">${escapeHtml(phase.cue)}</div>
    </article>`).join("\n");
}

const moduleSeconds = totalSeconds / curriculum.length;
const phaseSeconds = moduleSeconds / sceneBlueprint.length;
const sections = curriculum.map((module, index) => {
  const start = index * moduleSeconds;
  const end = (index + 1) * moduleSeconds;
  return `<section class="lesson" id="lesson-${index}" data-subject="${escapeHtml(module.subject)}">
    <div class="lesson-top"><span class="subject">${escapeHtml(module.subject)}</span><span class="strand">${escapeHtml(module.strand)}</span></div>
    <div class="lesson-index">${String(index + 1).padStart(2,"0")} <span>/ ${String(curriculum.length).padStart(2,"0")}</span></div>
    <h1 class="lesson-title">${escapeHtml(module.title)}</h1>
    <div class="phases">${phases(module, index)}</div>
    <div class="lesson-bottom"><span>ÔN THI CUỐI HỌC KÌ I · LỚP 10</span><span>${formatTime(start)} — ${formatTime(end)}</span></div>
  </section>`;
}).join("\n");

const phaseSchedule = curriculum.map((_, moduleIndex) => sceneBlueprint.map((__, phaseIndex) => {
  const at = moduleIndex * moduleSeconds + phaseIndex * phaseSeconds;
  return { moduleIndex, phaseIndex, at };
})).flat();

const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=${width},height=${height}">
<title>Ôn tập cuối học kì I · Lớp 10</title>
<style>
*{box-sizing:border-box}html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden;background:#08111e;color:#f8f7f2;font-family:Arial,sans-serif}
#stage{position:relative;width:${width}px;height:${height}px;background:radial-gradient(ellipse at 78% 22%,#172b46 0,#0b1728 37%,#07101b 78%);overflow:hidden}
#grain{position:absolute;inset:0;opacity:.12;background-image:radial-gradient(#fff 0.55px,transparent .7px);background-size:5px 5px;pointer-events:none}
.orbit{position:absolute;width:250px;height:250px;border:1px solid rgba(97,218,251,.15);border-radius:50%;right:92px;top:160px;transform:translate3d(0,0,0)}.orb{position:absolute;width:13px;height:13px;border-radius:50%;background:#6ee7d2;box-shadow:0 0 28px #6ee7d2;left:50%;top:-7px}
.glow{position:absolute;width:360px;height:360px;right:2%;bottom:-200px;background:#1f80a2;opacity:.1;filter:blur(85px);border-radius:50%}
.lesson{position:absolute;inset:0;padding:52px 76px 40px;opacity:0;visibility:hidden;display:flex;flex-direction:column;background:linear-gradient(125deg,rgba(8,17,30,.28),rgba(8,17,30,.03))}
.lesson-top,.lesson-bottom{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2}.subject{font-size:17px;letter-spacing:.25em;font-weight:800;color:#6ee7d2}.strand{font-size:14px;letter-spacing:.15em;color:#9fb0c4;text-align:right}.lesson-index{position:absolute;top:94px;right:78px;font-size:19px;letter-spacing:.12em;color:#6ee7d2;font-weight:700}.lesson-index span{color:#718096}
.lesson-title{font-size:48px;line-height:1.08;max-width:980px;letter-spacing:-.035em;margin:57px 0 18px;font-weight:780;position:relative;z-index:2}.phases{position:relative;flex:1;display:flex;align-items:center;z-index:2}.phase{position:absolute;left:0;right:0;opacity:0;visibility:hidden;transform:translateY(18px)}.phase-kicker{font-size:15px;text-transform:uppercase;letter-spacing:.22em;color:#f5b95f;font-weight:800;margin-bottom:22px}.phase-copy{font-size:28px;line-height:1.42;max-width:1060px;font-weight:520;color:#f3f5f8}.phase-cue{font-size:17px;color:#9dafc3;margin-top:25px;letter-spacing:.03em}.lesson-bottom{font-size:12px;letter-spacing:.13em;color:#8c9aab;margin-top:18px}
#progress-track{position:absolute;height:4px;bottom:0;left:0;right:0;background:rgba(255,255,255,.12);z-index:9}#progress{height:100%;width:0;background:linear-gradient(90deg,#6ee7d2,#f5b95f);transform-origin:left}
#clock{position:absolute;right:76px;bottom:67px;color:#91a5b8;font:14px monospace;z-index:6}.accent-line{position:absolute;height:1px;width:72%;left:0;top:47%;background:linear-gradient(90deg,transparent,rgba(110,231,210,.2),transparent)}
</style></head><body><main id="stage" data-composition-id="main" data-start="0" data-width="${width}" data-height="${height}" data-duration="${totalSeconds}" data-fps="${fps}">
<div class="orbit"><div class="orb"></div></div><div class="glow"></div><div class="accent-line"></div><div id="grain"></div>
${sections}<div id="clock">00:00:00 / ${formatTime(totalSeconds)}</div><div id="progress-track"><div id="progress"></div></div>
</main>
<script src="./assets/gsap.min.js"></script>
<script>
window.__timelines=window.__timelines||{};
const tl=gsap.timeline({paused:true});
window.__timelines.main=tl;
const duration=${totalSeconds};
const moduleSeconds=${moduleSeconds};
const phaseSeconds=${phaseSeconds};
const fps=${fps};
const lessons=[...document.querySelectorAll('.lesson')];
const phasesPerLesson=${sceneBlueprint.length};
lessons.forEach((lesson,i)=>{
 const start=i*moduleSeconds;
 tl.set(lesson,{autoAlpha:1},start);
 tl.fromTo(lesson.querySelector('.lesson-title'),{y:26,opacity:0},{y:0,opacity:1,duration:.7,ease:'power3.out'},start+.15);
 lesson.querySelectorAll('.phase').forEach((phase,j)=>{
   const at=start+j*phaseSeconds;
   tl.set(phase,{autoAlpha:1,y:0},at);
   tl.fromTo(phase,{y:16,opacity:0},{y:0,opacity:1,duration:.48,ease:'power2.out'},at);
   if(j>0) tl.set(lesson.querySelectorAll('.phase')[j-1],{autoAlpha:0},at);
 });
 tl.set(lesson,{autoAlpha:0},start+moduleSeconds-.02);
});
tl.to('#progress',{width:'100%',duration:duration,ease:'none'},0);
tl.to('.orb',{x:115,rotation:360,duration:1,yoyo:true,repeat:duration-1,ease:'sine.inOut'},0);
tl.to('.orbit',{rotation:360,duration:duration,ease:'none'},0);
tl.eventCallback('onUpdate',()=>{
 const seconds=Math.min(duration,Math.floor(tl.time()));
 const h=String(Math.floor(seconds/3600)).padStart(2,'0');
 const m=String(Math.floor((seconds%3600)/60)).padStart(2,'0');
 const s=String(seconds%60).padStart(2,'0');
 document.getElementById('clock').textContent=h+':'+m+':'+s+' / ${formatTime(totalSeconds)}';
});
window.__timelines.main=tl;
</script></body></html>`;

await mkdir(resolve(outputDir, "assets"), { recursive: true });
await writeFile(resolve(outputDir, "index.html"), html.replace(/\n\s*/g, ""), "utf8");
const gsapSource = resolve("node_modules/gsap/dist/gsap.min.js");
await copyFile(gsapSource, resolve(outputDir, "assets/gsap.min.js"));
const manifest = {
  title: "Ôn tập cuối học kì I · Lớp 10",
  language: "vi",
  subjects: [...new Set(curriculum.map((item) => item.subject))],
  durationSeconds: totalSeconds,
  durationMinutes: totalSeconds / 60,
  fps,
  resolution: `${width}x${height}`,
  modules: curriculum.length,
  animatedTeachingBeats: phaseSchedule.length,
  originalPracticeItems: curriculum.length * 2,
  scenes: curriculum.map((item, index) => ({ index: index + 1, subject: item.subject, strand: item.strand, title: item.title, startSeconds: Math.round(index * moduleSeconds), endSeconds: Math.round((index + 1) * moduleSeconds) })),
  note: "Practice prompts and explanations are original and matrix-aligned; this is not a reproduction of third-party exam banks or a guarantee of a particular score."
};
await writeFile(resolve(outputDir,"video-manifest.json"), JSON.stringify(manifest,null,2),"utf8");

// A quiet, original synthesized ambient score: no borrowed recording or copyrighted song.
// Kept intentionally low under study content. Set GENERATE_MUSIC=false to omit it.
if (process.env.GENERATE_MUSIC !== "false") {
  const musicPath = resolve(outputDir,"assets/soundtrack.m4a");
  const expr = "0.10*sin(2*PI*110*t)+0.07*sin(2*PI*164.81*t)+0.055*sin(2*PI*220*t)+0.035*sin(2*PI*261.63*t)+0.025*sin(2*PI*329.63*t)";
  await execFileAsync("ffmpeg", ["-hide_banner","-loglevel","error","-y","-f","lavfi","-i",`aevalsrc=${expr}:s=44100:d=${totalSeconds}`,"-af","lowpass=f=1200,afade=t=in:st=0:d=4,afade=t=out:st="+Math.max(0,totalSeconds-8)+":d=8","-c:a","aac","-b:a","96k",musicPath], { maxBuffer: 1024 * 1024 });
  const sourceHtml = await readFile(resolve(outputDir,"index.html"),"utf8");
  const withAudio = sourceHtml.replace("<div id=\"progress-track\">", `<audio class="clip" src="./assets/soundtrack.m4a" data-volume="0.18" data-start="0" data-duration="${totalSeconds}" data-track-index="2"></audio><div id="progress-track">`);
  await writeFile(resolve(outputDir,"index.html"),withAudio,"utf8");
}

console.log(JSON.stringify({ outputDir, durationMinutes: totalSeconds/60, modules: curriculum.length, beats: phaseSchedule.length, fps, resolution: `${width}x${height}` }, null, 2));
