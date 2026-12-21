import {createCanvas} from '@napi-rs/canvas';
import {ALL_SCENES} from '../../src/content/index.js';
import {renderSceneFrame} from '../../src/engine/sceneRenderer.js';
const c = createCanvas(1920,1080); const ctx = c.getContext('2d');
const ids = ['T05','T48','V01','E23','G00'];
const N = 60;
for (const id of ids) {
  const s = ALL_SCENES.find(x=>x.id===id)!;
  const timing:any = {id:s.id, subject:s.subject, startFrame:0, endFrame:1800, seconds:60, readStart:0.7, readEnd:20, answerAt:20, stepAt:[22,26,30]};
  const t0=Date.now();
  for (let i=0;i<N;i++){
    renderSceneFrame(ctx as any, s, i*0.5, 60, timing, {subject:s.subject, topic:s.topic, sceneIndex:3, sceneTotal:200, globalSeconds:100+i, totalSeconds:9000});
    c.data();
  }
  console.log(id, ((Date.now()-t0)/N).toFixed(1),'ms/frame');
}
