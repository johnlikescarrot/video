import React from 'react';
import {Composition} from 'remotion';
import {MegaAll, Preview60, TiengAnhVideo, ToanVideo, VatLiVideo, NguVanVideo} from './Main';
import {CANVAS} from './design/tokens';
import {megaSeconds, subjectSeconds} from './data';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Preview60"
        component={Preview60}
        durationInFrames={60 * CANVAS.fps}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="Toan10"
        component={ToanVideo}
        durationInFrames={Math.round(subjectSeconds('toan') * CANVAS.fps)}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="VatLi10"
        component={VatLiVideo}
        durationInFrames={Math.round(subjectSeconds('vatli') * CANVAS.fps)}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="NguVan10"
        component={NguVanVideo}
        durationInFrames={Math.round(subjectSeconds('nguvan') * CANVAS.fps)}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="TiengAnh10"
        component={TiengAnhVideo}
        durationInFrames={Math.round(subjectSeconds('tienganh') * CANVAS.fps)}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
      <Composition
        id="MegaAll"
        component={MegaAll}
        durationInFrames={Math.round(megaSeconds() * CANVAS.fps)}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
      />
    </>
  );
};
