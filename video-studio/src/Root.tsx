import React from 'react';
import { Composition } from 'remotion';
import audioMeta from './audio-meta.json';
import pacedMeta from './paced-meta.json';
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './styles';
import { HuyKMainVideo, SignatureOutroComposition } from './HuyKVideo';
import { HuyKVideoV2 } from './HuyKVideoV2';
import { HuyKVideoV3 } from './HuyKVideoV3';
import { HuyKVideoV4 } from './HuyKVideoV4';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HuyKVideoV4"
        component={HuyKVideoV4}
        durationInFrames={pacedMeta.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKVideoV3"
        component={HuyKVideoV3}
        durationInFrames={pacedMeta.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKVideoV2"
        component={HuyKVideoV2}
        durationInFrames={pacedMeta.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKMainVideo"
        component={HuyKMainVideo}
        durationInFrames={audioMeta.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SignatureOutro"
        component={SignatureOutroComposition}
        durationInFrames={audioMeta.outroFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
