/** In thời lượng thật (+ số frame) của file video. Dùng: tsx scripts/dur.ts file.mp4 */
import {spawnSync} from 'node:child_process';
const FF = process.env.FFPROBE_BIN || 'ffprobe';
for (const f of process.argv.slice(2)) {
  const r = spawnSync(FF, ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,duration,bit_rate:format=duration,size', '-of', 'json', f], {encoding: 'utf8'});
  try {
    const j = JSON.parse(r.stdout);
    const v = j.streams.find((x: any) => x.codec_type === 'video');
    const a = j.streams.find((x: any) => x.codec_type === 'audio');
    console.log(f, '| video:', v?.codec_name, `${v?.width}x${v?.height}`, v?.r_frame_rate, 'frames', v?.nb_frames, '| audio:', a ? a.codec_name : 'none', '| dur', Number(j.format.duration).toFixed(2), 's | size', (Number(j.format.size) / 1e6).toFixed(1), 'MB');
  } catch (e) {
    console.log(f, 'ERR', r.stderr?.slice(0, 200));
  }
}
