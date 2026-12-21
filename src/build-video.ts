import { mkdir, rm, writeFile } from "node:fs/promises";
import { cards, type StudyCard, type Subject } from "./course.js";

export const CARD_SECONDS = 116;
export const OPENING_SECONDS = 60;
export const CLOSING_SECONDS = 60;
export const TOTAL_SECONDS = OPENING_SECONDS + cards.length * CARD_SECONDS + CLOSING_SECONDS;
const OUT = new URL("../dist-video/", import.meta.url);
const OUT_DIR = new URL(OUT).pathname;

const themes: Record<Subject, { accent: string; hue: string; label: string }> = {
  "NGỮ VĂN": { accent: "#ffb86b", hue: "32", label: "01 · THƠ TRỮ TÌNH & NGHỊ LUẬN" },
  TOÁN: { accent: "#82e7ff", hue: "190", label: "02 · ĐẠI SỐ, HÌNH HỌC & THỐNG KÊ" },
  "TIẾNG ANH": { accent: "#b6a2ff", hue: "255", label: "03 · LISTENING, LANGUAGE & SKILLS" },
  "VẬT LÍ": { accent: "#9ef2c0", hue: "145", label: "04 · ĐỘNG HỌC & ĐỘNG LỰC HỌC" },
};

const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const seconds = (n: number) => Number(n.toFixed(3));

function chapterScene(id: string, start: number, duration: number, eyebrow: string, title: string, copy: string, accent: string, isOutro = false): string {
  return `<section id="${id}" class="scene chapter" data-start="${start}" data-duration="${duration}" data-track-index="0" style="--accent:${accent}">
    <div class="halo"></div><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div>
    <div class="chapter-copy">
      <p class="eyebrow">${esc(eyebrow)}</p><h1 class="chapter-title">${esc(title)}</h1>
      <p class="chapter-copyline">${esc(copy)}</p>
      <div class="chapter-disclaimer">Ôn tập theo ma trận được cung cấp · câu luyện tập tự biên soạn · không phải đề thi chính thức</div>
    </div><div class="chapter-mark">${isOutro ? "HỌC HIỂU · LÀM CHỦ" : "LỚP 10 / HỌC KÌ I"}</div>
  </section>`;
}

function cardScene(card: StudyCard, index: number, start: number): string {
  const id = `study-${String(index + 1).padStart(2, "0")}`;
  const theme = themes[card.subject];
  const revealQuestion = seconds(start + 38);
  const revealAnswer = seconds(start + 78);
  const revealTakeaway = seconds(start + 101);
  return `<section id="${id}" class="scene study-card" data-start="${seconds(start)}" data-duration="${CARD_SECONDS}" data-track-index="0" style="--accent:${theme.accent};--hue:${theme.hue}">
    <div class="grid"></div><div class="halo"></div><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div>
    <div class="card-top"><span class="subject-tag">${card.subject}</span><span class="topic-tag">${theme.label}</span><span class="counter">${String(index + 1).padStart(2, "0")} / ${cards.length}</span></div>
    <div class="card-body">
      <h2 class="title">${esc(card.title)}</h2>
      <div class="idea block"><span class="block-label">Ý CHÍNH</span><p>${esc(card.idea)}</p></div>
      <div class="question block"><span class="block-label">TỰ THỬ · DỪNG VIDEO ĐỂ LÀM</span><p>${esc(card.prompt)}</p></div>
      <div class="answer block"><span class="block-label">LỜI GIẢI GỢI Ý</span><p>${esc(card.answer)}</p></div>
      <div class="takeaway"><span>GHI NHỚ</span><strong>${esc(card.takeaway)}</strong></div>
    </div>
    <div class="card-footer"><span>Ôn theo ma trận · ví dụ gốc</span><span class="minute-pulse"><i></i> MỖI GIÂY · MỘT NHỊP CHUYỂN ĐỘNG</span></div>
    <div class="card-progress"><i></i></div>
    <span class="timing" data-reveal-question="${revealQuestion}" data-reveal-answer="${revealAnswer}" data-reveal-takeaway="${revealTakeaway}"></span>
  </section>`;
}

export function buildComposition(): string {
  const title = chapterScene("opening", 0, OPENING_SECONDS, "CHƯƠNG TRÌNH ÔN TẬP · 2026–2027", "BỐN MÔN. MỘT KẾ HOẠCH.", "Ngữ văn · Toán · Tiếng Anh · Vật lí | 48 chủ điểm, câu hỏi tự luyện và lời giải gợi ý.", "#ffb86b");
  let cursor = OPENING_SECONDS;
  const scenes = cards.map((card, index) => {
    const result = cardScene(card, index, cursor);
    cursor += CARD_SECONDS;
    return result;
  }).join("\n");
  const outro = chapterScene("closing", cursor, CLOSING_SECONDS, "BẠN ĐÃ ĐI QUA 48 CHỦ ĐIỂM", "BÂY GIỜ, TỰ LÀM LẠI.", "Che phần đáp án · trình bày bằng lời của mình · đối chiếu đề và hướng dẫn chính thức của trường.", "#ffb86b", true);
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080">
<title>Ôn tập HKI lớp 10 · 2026–2027</title>
<script src="../node_modules/gsap/dist/gsap.min.js"></script>
<style>
:root{color-scheme:dark;--bg:#07111c;--ink:#f6f8fb;--muted:#a7b6c8;--panel:#0d1a28;--line:rgba(220,238,255,.12);font-family:Inter,"Segoe UI",Arial,sans-serif}
*{box-sizing:border-box}html,body{width:1920px;height:1080px;margin:0;overflow:hidden;background:var(--bg);color:var(--ink)}
#root{position:relative;width:1920px;height:1080px;overflow:hidden;background:radial-gradient(ellipse at 76% 20%,rgba(36,94,130,.23),transparent 40%),linear-gradient(135deg,#07111c,#0a1420 57%,#08121b)}
.scene{position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden;background:transparent;opacity:1}.grid{position:absolute;inset:-20%;opacity:.12;background-image:linear-gradient(rgba(164,211,243,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(164,211,243,.12) 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(90deg,transparent,#000 35%,#000 90%,transparent)}
.halo{position:absolute;width:640px;height:640px;right:-120px;top:-190px;border-radius:50%;background:radial-gradient(circle,hsla(var(--hue,32),95%,67%,.18),transparent 68%);filter:blur(16px)}
.orbit{position:absolute;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);border-radius:50%;pointer-events:none}.orbit-a{width:580px;height:580px;right:120px;top:220px;opacity:.28}.orbit-b{width:430px;height:430px;right:195px;top:295px;opacity:.22;border-style:dashed}
.card-top{position:absolute;left:116px;right:116px;top:62px;display:flex;align-items:center;gap:24px;color:var(--muted);font-size:21px;letter-spacing:.16em}.subject-tag{font-weight:800;color:var(--accent);letter-spacing:.2em}.topic-tag{font-size:17px}.counter{margin-left:auto;font-variant-numeric:tabular-nums}
.card-body{position:absolute;left:116px;right:116px;top:145px;bottom:92px;display:flex;flex-direction:column;gap:18px}.title{font-size:52px;line-height:1.1;letter-spacing:-.035em;margin:0 0 2px;max-width:1450px}.block{position:relative;border:1px solid var(--line);background:linear-gradient(112deg,rgba(16,34,50,.94),rgba(12,25,38,.84));border-radius:18px;padding:18px 26px 20px 31px;max-width:1510px;box-shadow:0 14px 40px rgba(0,0,0,.12)}.block:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:4px;border-radius:4px;background:var(--accent)}.block-label,.takeaway span{display:block;color:var(--accent);font-size:15px;font-weight:800;letter-spacing:.16em;margin-bottom:8px}.block p{margin:0;color:#ecf2f7;font-size:27px;line-height:1.35;max-width:1410px}.question,.answer,.takeaway{opacity:0;visibility:hidden}.answer{background:linear-gradient(112deg,rgba(16,47,43,.94),rgba(12,31,36,.84))}.answer:before{background:#9ef2c0}.answer .block-label{color:#9ef2c0}.takeaway{margin-top:auto;display:flex;align-items:center;gap:24px;border-top:1px solid var(--line);padding:19px 8px 0;color:#fff}.takeaway span{margin:0;white-space:nowrap}.takeaway strong{font-size:24px;line-height:1.3;font-weight:650}.card-footer{position:absolute;left:116px;right:116px;bottom:34px;display:flex;justify-content:space-between;color:#8294a8;font-size:16px;letter-spacing:.04em}.minute-pulse{display:flex;align-items:center;gap:10px;color:#b7c6d5}.minute-pulse i{display:block;width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 16px var(--accent)}.card-progress{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.08)}.card-progress i{display:block;width:100%;height:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,var(--accent),#fff)}
.chapter{display:flex;align-items:center;padding:0 150px}.chapter-copy{position:relative;z-index:2;max-width:1270px}.eyebrow{font-size:20px;letter-spacing:.24em;font-weight:800;color:var(--accent);margin:0 0 35px}.chapter-title{font-size:104px;line-height:1.01;letter-spacing:-.055em;max-width:1240px;margin:0 0 28px}.chapter-copyline{font-size:32px;line-height:1.45;color:#c9d6e3;max-width:1130px;margin:0}.chapter-disclaimer{font-size:19px;color:#899aae;letter-spacing:.03em;margin-top:54px}.chapter-mark{position:absolute;right:100px;bottom:60px;color:#71869b;font-size:16px;letter-spacing:.2em}.chapter .orbit-a{right:120px;top:250px;width:720px;height:720px}.chapter .orbit-b{right:265px;top:395px;width:430px;height:430px}
audio{display:none}
</style></head><body><main id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL_SECONDS}" data-width="1920" data-height="1080" data-fps="12">
${title}\n${scenes}\n${outro}
<audio id="study-bed" src="assets/study-bed.wav" data-start="0" data-duration="${TOTAL_SECONDS}" data-track-index="9" data-volume="0.18" data-media-start="0" loop></audio>
</main><script>
window.__timelines=window.__timelines||{};
const tl=gsap.timeline({paused:true});
const total=${TOTAL_SECONDS};
// A slow, continuous sweep plus a one-second, low-intensity pulse: motion is present throughout without strobing.
tl.to(".orbit-a",{rotation:360,duration:total,ease:"none"},0);
for(const scene of document.querySelectorAll(".study-card")){
  const start=Number(scene.dataset.start), duration=Number(scene.dataset.duration);
  tl.fromTo(scene.querySelector(".title"),{y:26,opacity:0},{y:0,opacity:1,duration:0.9,ease:"power3.out"},start+0.25);
  tl.fromTo(scene.querySelector(".idea"),{y:18,opacity:0},{y:0,opacity:1,duration:0.75,ease:"power2.out"},start+0.8);
  tl.fromTo(scene.querySelector(".question"),{y:20,opacity:0,visibility:"hidden"},{y:0,opacity:1,visibility:"visible",duration:0.7,ease:"power2.out"},start+38);
  tl.fromTo(scene.querySelector(".answer"),{y:18,opacity:0,visibility:"hidden"},{y:0,opacity:1,visibility:"visible",duration:0.7,ease:"power2.out"},start+78);
  tl.fromTo(scene.querySelector(".takeaway"),{y:14,opacity:0,visibility:"hidden"},{y:0,opacity:1,visibility:"visible",duration:0.6,ease:"power2.out"},start+101);
  tl.fromTo(scene.querySelector(".card-progress i"),{scaleX:0},{scaleX:1,duration:duration,ease:"none"},start);
  tl.to(scene.querySelector(".minute-pulse i"),{scale:1.55,opacity:.55,duration:.5,yoyo:true,repeat:115,ease:"sine.inOut"},start);
}
for(const id of ["opening","closing"]){const scene=document.getElementById(id);tl.fromTo(scene.querySelector(".chapter-copy"),{y:32,opacity:0},{y:0,opacity:1,duration:1.2,ease:"power3.out"},Number(scene.dataset.start)+.2);}
window.__timelines.main=tl;
tl.seek(0);
</script></body></html>`;
}

function makeWave(secondsLong = 72): Buffer {
  const sampleRate = 22050;
  const frames = sampleRate * secondsLong;
  const channels = 2;
  const pcm = Buffer.alloc(frames * channels * 2);
  const chordSets = [
    [130.81, 164.81, 196.0], // C
    [110.0, 130.81, 164.81], // Am
    [87.31, 110.0, 130.81], // F
    [98.0, 123.47, 146.83], // G
  ];
  const melody = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23, 261.63, 329.63, 392, 493.88, 293.66, 369.99, 440, 369.99];
  const beat = 60 / 72;
  for (let i = 0; i < frames; i++) {
    const t = i / sampleRate;
    const bar = Math.floor(t / 12) % chordSets.length;
    const chord = chordSets[bar];
    let sample = 0;
    // Warm, restrained pad: a slow triad with gentle upper harmonics.
    for (const [n, freq] of chord.entries()) {
      const phase = 2 * Math.PI * freq * t;
      sample += (Math.sin(phase) + 0.22 * Math.sin(phase * 2)) * (n === 0 ? 0.15 : 0.10);
    }
    // Soft plucked notes on a pentatonic-ish arpeggio; short exponential decay.
    const step = Math.floor(t / beat) % melody.length;
    const local = t % beat;
    const decay = Math.exp(-local * 3.8);
    const freq = melody[step];
    sample += decay * (Math.sin(2 * Math.PI * freq * local) * 0.12 + Math.sin(2 * Math.PI * freq * 2 * local) * 0.022);
    // A seamless loop: fade only the first/last second and keep the level deliberately low.
    const edge = Math.min(1, t / 1.2, (secondsLong - t) / 1.2);
    sample *= Math.max(0, edge) * 0.72;
    const value = Math.max(-1, Math.min(1, sample));
    const pcmValue = Math.round(value * 32767);
    const offset = i * channels * 2;
    pcm.writeInt16LE(pcmValue, offset);
    pcm.writeInt16LE(pcmValue, offset + 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0); header.writeUInt32LE(36 + pcm.length, 4); header.write("WAVE", 8);
  header.write("fmt ", 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22); header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * channels * 2, 28); header.writeUInt16LE(channels * 2, 32);
  header.writeUInt16LE(16, 34); header.write("data", 36); header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

async function main() {
  if (cards.length !== 48) throw new Error(`Expected 48 original study cards, got ${cards.length}`);
  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(new URL("assets/", OUT), { recursive: true });
  await writeFile(new URL("index.html", OUT), buildComposition(), "utf8");
  await writeFile(new URL("hyperframes.json", OUT), JSON.stringify({ "$schema": "https://hyperframes.heygen.com/schema/hyperframes.json", media: { autoProxy: true } }, null, 2));
  await writeFile(new URL("assets/study-bed.wav", OUT), makeWave());
  const minutes = (TOTAL_SECONDS / 60).toFixed(1);
  const summary = { title: "Ôn tập cuối học kì I · Lớp 10 · 2026–2027", subjects: Object.keys(themes), originalStudyCards: cards.length, seconds: TOTAL_SECONDS, duration: `${Math.floor(TOTAL_SECONDS / 60)}:${String(TOTAL_SECONDS % 60).padStart(2, "0")}`, fps: 12, resolution: "1920x1080", notes: "Original practice prompts aligned to supplied matrices; not official exam questions. Procedural original instrumental bed; no narration." };
  await writeFile(new URL("meta.json", OUT), JSON.stringify(summary, null, 2));
  console.log(`Built ${cards.length} original study cards · ${minutes} minutes (${TOTAL_SECONDS}s).`);
}

if (process.argv[1]?.endsWith("build-video.ts") || process.argv[1]?.endsWith("build-video.js")) await main();
