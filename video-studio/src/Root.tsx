import React from 'react';
import { Composition } from 'remotion';
import audioMeta from './audio-meta.json';
import pacedMeta from './paced-meta.json';
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './styles';
import { HuyKMainVideo, SignatureOutroComposition } from './HuyKVideo';
import { HuyKVideoV2 } from './HuyKVideoV2';
import { HuyKVideoV3 } from './HuyKVideoV3';
import { HuyKVideoV4 } from './HuyKVideoV4';
import { HuyKDiamondVideo } from './diamond-truth/HuyKDiamondVideo';
import { TOTAL_FRAMES } from './diamond-truth/diamondData';
import { HuyKJadeVideo } from './jade-stars/HuyKJadeVideo';
import { JADE_TOTAL_FRAMES } from './jade-stars/jadeData';
import { HuyKJadeMultiSkillVideo } from './jade-a2/HuyKJadeMultiSkillVideo';
import { JADE_A2_FPS, JADE_A2_TOTAL_FRAMES } from './jade-a2/jadeA2Data';
import { HuyKCartierA2Video } from './cartier-a2/HuyKCartierA2Video';
import { CARTIER_A2_FPS, CARTIER_A2_TOTAL_FRAMES } from './cartier-a2/cartierA2Data';
import { HuyKRubyA2Video } from './ruby-a2/HuyKRubyA2Video';
import { RUBY_A2_FPS, RUBY_A2_TOTAL_FRAMES } from './ruby-a2/rubyA2Data';
import { HuyKSwarovskiA2Video } from './swarovski-a2/HuyKSwarovskiA2Video';
import { SWAROVSKI_A2_FPS, SWAROVSKI_A2_TOTAL_FRAMES } from './swarovski-a2/swarovskiA2Data';
import {
  HuyKVangMuoiV1,
  HuyKVangMuoiV1Thumb,
  VM_FPS,
  VM_TOTAL_FRAMES,
} from './vang-muoi-v1/HuyKVangMuoiV1';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HuyKVangMuoiV1"
        component={HuyKVangMuoiV1}
        durationInFrames={VM_TOTAL_FRAMES}
        fps={VM_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKVangMuoiV1Thumb"
        component={HuyKVangMuoiV1Thumb}
        durationInFrames={1}
        fps={VM_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKSwarovskiA2"
        component={HuyKSwarovskiA2Video}
        durationInFrames={SWAROVSKI_A2_TOTAL_FRAMES}
        fps={SWAROVSKI_A2_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKRubyA2"
        component={HuyKRubyA2Video}
        durationInFrames={RUBY_A2_TOTAL_FRAMES}
        fps={RUBY_A2_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKCartierA2"
        component={HuyKCartierA2Video}
        durationInFrames={CARTIER_A2_TOTAL_FRAMES}
        fps={CARTIER_A2_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKJadeMultiSkill"
        component={HuyKJadeMultiSkillVideo}
        durationInFrames={JADE_A2_TOTAL_FRAMES}
        fps={JADE_A2_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKJadeStars"
        component={HuyKJadeVideo}
        durationInFrames={JADE_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HuyKDiamondTruth"
        component={HuyKDiamondVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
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
