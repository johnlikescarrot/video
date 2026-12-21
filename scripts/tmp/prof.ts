import {createCanvas} from '@napi-rs/canvas';
import {ALL_SCENES} from '../../src/content/index.js';
import {drawChrome, getLayout, renderSceneFrame} from '../../src/engine/sceneRenderer.js';
import {drawBackdrop, drawStarfield, drawSubjectIcon} from '../../src/design/widgets.js';
import {THEME} from '../../src/design/tokens.js';
const c = createCanvas(1920,1080); const ctx = c.getContext('2d') as any;
const s = ALL_SCENES.find(x=>x.id==='V01')!;
const th = THEME[s.subject];
const timing:any = {id:s.id, subject:s.subject, startFrame:0, endFrame:1800, seconds:60, readStart:0.7, readEnd:20, answerAt:20, stepAt:[22,26,30]};
renderSceneFrame(ctx, s, 5, 60, timing, {subject:s.subject, topic:s.topic, sceneIndex:3, sceneTotal:200, globalSeconds:100, totalSeconds:9000}); // warmup+layout
const N=30;
const time = (name:string, fn:()=>void) => { const t0=performance.now(); for(let i=0;i<N;i++) fn(); console.log(name, ((performance.now()-t0)/N).toFixed(2), 'ms'); };
time('backdrop', ()=>drawBackdrop(ctx, 1920, 1080, th.bgA, th.bgB, th.bgC, 5.3, 42));
time('starfield', ()=>drawStarfield(ctx, 5.3, 1920, 1080, {count:70, seed:49, alpha:0.35}));
time('subjicon', ()=>drawSubjectIcon(ctx, s.subject, 1730, 880, 260, 5.3, th.primary));
time('chrome', ()=>drawChrome(ctx, 5.3, 60, {subject:s.subject, topic:s.topic, sceneIndex:3, sceneTotal:200, globalSeconds:100, totalSeconds:9000}, s));
time('full', ()=>renderSceneFrame(ctx, s, 5.3, 60, timing, {subject:s.subject, topic:s.topic, sceneIndex:3, sceneTotal:200, globalSeconds:100, totalSeconds:9000}));
