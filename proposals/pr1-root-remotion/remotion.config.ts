import {Config} from '@remotion/cli/config';

// Render 720p30 H.264 — cân bằng chất lượng / dung lượng cho video >90 phút
// trên GitHub Actions (giới hạn asset của GitHub Release là 2 GiB/file).
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle');
