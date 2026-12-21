import fs from 'node:fs';
import path from 'node:path';
import tokens from '../open-design/design-tokens.json' with { type: 'json' };
import { ALL_SHARDS, TOTAL_DURATION_SEC } from './data/index.js';

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const meta: Array<{ frame: number; shard: string; subject: string; duration: number; transition: string; sceneSummary: string }> = [];
const sections: string[] = [];
let frameNo = 1;

for (const shard of ALL_SHARDS) {
  const th = tokens.subjects[shard.subject];
  for (const scene of shard.scenes) {
    meta.push({
      frame: frameNo,
      shard: shard.id,
      subject: shard.subject,
      duration: scene.durationSec * 1000,
      transition: 'fade',
      sceneSummary: `${scene.tag}: ${scene.title}`,
    });
    sections.push(`  <section class="frame" data-subject="${shard.subject}" style="--primary:${th.primary};--secondary:${th.secondary};--bg1:${th.bgTop};--bg2:${th.bgBottom};">
    <div class="pill">${esc(th.label)} · Shard ${shard.id}</div>
    <h1>${esc(scene.title)}</h1>
    <p class="sub">${esc(scene.kind === 'hero' ? scene.subtitle : scene.kind === 'mcq' ? scene.prompt : scene.kind === 'concept' ? scene.bullets.slice(0, 2).join(' · ') : scene.tag)}</p>
    <div class="meta">${esc(scene.tag)} · ${scene.durationSec}s ${scene.level ? '· ' + esc(scene.level) : ''}</div>
  </section>
  <!-- frame:${frameNo} duration:${scene.durationSec * 1000} transition:fade -->`);
    frameNo++;
  }
}

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>OpenDesign Hyperframes Preview — Ôn thi Cuối HKI Lớp 10 (2026-2027) · ${Math.round(TOTAL_DURATION_SEC / 60)} phút</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#050814;color:#f8fafc;font-family:"Noto Sans","DejaVu Sans",system-ui,sans-serif;overflow:hidden;height:100vh}
  .frame{position:absolute;inset:0;display:none;flex-direction:column;justify-content:center;padding:88px 110px;background:linear-gradient(135deg,var(--bg1),var(--bg2));animation:in .5s ease}
  .frame.active{display:flex}
  @keyframes in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  .pill{display:inline-flex;align-self:flex-start;padding:10px 22px;border-radius:999px;border:1.5px solid var(--primary);color:var(--primary);font-weight:800;font-size:15px;margin-bottom:28px;letter-spacing:.04em}
  h1{font-size:clamp(38px,5.2vw,76px);line-height:1.12;font-weight:800;max-width:1400px;margin-bottom:24px}
  .sub{font-size:clamp(20px,2.2vw,30px);line-height:1.45;color:#cbd5e1;max-width:1280px;margin-bottom:32px}
  .meta{font-family:monospace;color:var(--secondary);font-size:18px;font-weight:700}
  .hud{position:fixed;bottom:24px;left:48px;right:48px;display:flex;align-items:center;gap:16px;z-index:10}
  .bar{flex:1;height:6px;background:rgba(255,255,255,.15);border-radius:999px;overflow:hidden}
  .bar>i{display:block;height:100%;background:#38bdf8;width:0;transition:width .25s}
  button{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);color:#fff;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:700}
</style>
</head>
<body>
${sections.join('\n')}
<div class="hud">
  <button id="prev">←</button>
  <button id="toggle">Pause</button>
  <button id="next">→</button>
  <div class="bar"><i id="fill"></i></div>
  <span id="cnt" style="font-family:monospace;font-size:14px">1 / ${meta.length}</span>
</div>
<script>
  const frames=[...document.querySelectorAll('.frame')];
  let idx=0, playing=true;
  function show(i){
    idx=(i+frames.length)%frames.length;
    frames.forEach((f,k)=>f.classList.toggle('active',k===idx));
    document.getElementById('cnt').textContent=(idx+1)+' / '+frames.length;
    document.getElementById('fill').style.width=((idx+1)/frames.length*100)+'%';
  }
  show(0);
  let timer=setInterval(()=>{if(playing)show(idx+1)},3000);
  document.getElementById('prev').onclick=()=>show(idx-1);
  document.getElementById('next').onclick=()=>show(idx+1);
  document.getElementById('toggle').onclick=(e)=>{playing=!playing;e.target.textContent=playing?'Pause':'Play'};
  addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1);if(e.key===' '){playing=!playing}});
</script>
<!-- HYPERFRAMES_META: ${JSON.stringify({ source: 'https://github.com/nexu-io/open-design', totalDurationSec: TOTAL_DURATION_SEC, totalScenes: meta.length, shards: ALL_SHARDS.length, frames: meta }).replace(/--/g, '&#45;&#45;')} -->
</body>
</html>
`;

const outPath = path.join('open-design', 'index.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Generated ${outPath} with ${meta.length} Hyperframes (${(TOTAL_DURATION_SEC / 60).toFixed(1)} min total).`);
