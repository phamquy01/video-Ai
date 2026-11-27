import React from 'react';
import { Composition } from 'remotion';
import audioMeta from './audio-meta.json';
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './styles';
import { HuyKMainVideo, SignatureOutroComposition } from './HuyKVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
