import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import pacedMeta from './paced-meta.json';
import timelineDataV3 from './timeline-v3.json';
import { KenBurnsMedia, type KenBurnsDirection } from './components/KenBurnsMedia';
import { CoachCover3DCutaway, ArtDecoRail3DCutaway } from './components/Cutaway3D';
import { type CalloutSpec, VisualCalloutOverlay } from './components/Templates';
import {
  HookSplitBookend,
  LiveFullscreenHost,
  LiveHostPipBadge,
  MinimalKeywordTag,
  RealSignatureOutro,
  VideoBrollLayer,
  VideoWithFloatingPip,
} from './components/VideoTemplatesV2';

export interface TimelineShotV3 {
  id: string;
  chapter: string;
  startSec: number;
  endSec: number;
  template:
    | 'hook-split-bookend'
    | 'fullscreen-video'
    | 'video-with-pip'
    | 'live-fullscreen-host'
    | 'fullscreen-broll'
    | 'coach-3d-cutaway'
    | 'art-deco-3d-cutaway'
    | 'real-signature-outro';
  bgSrc?: string;
  playbackRate?: number;
  pipSrc?: string;
  pipDelaySec?: number;
  direction?: KenBurnsDirection;
  titleCard?: { line1: string; line2: string; position?: 'center' | 'top' };
  keyword?: { text: string; tone?: 'gold' | 'red' | 'white' };
  callout?: CalloutSpec;
  showLiveHostPip?: boolean;
  sparkleBurst?: boolean;
}

const DiamondSparkleOverlayV3: React.FC = () => {
  const frame = useCurrentFrame();
  const stars = [
    { x: 435, y: 540, delay: 0, size: 1.1 },
    { x: 650, y: 590, delay: 5, size: 0.9 },
    { x: 495, y: 785, delay: 9, size: 1.2 },
    { x: 620, y: 840, delay: 14, size: 0.85 },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 24 }}>
      {stars.map((s, idx) => {
        const local = Math.max(0, (frame + s.delay) % 24);
        const op = interpolate(local, [0, 8, 24], [0.15, 1, 0.15]);
        const sc = s.size * interpolate(local, [0, 8, 24], [0.6, 1.25, 0.65]);
        return (
          <g key={idx} transform={`translate(${s.x}, ${s.y}) scale(${sc})`} opacity={op}>
            <path d="M 0 -28 L 5 -5 L 28 0 L 5 5 L 0 28 L -5 5 L -28 0 L -5 -5 Z" fill="#FFFFFF" />
          </g>
        );
      })}
    </svg>
  );
};

const ShotRendererV3: React.FC<{
  shot: TimelineShotV3;
  globalFrom: number;
  durationInFrames: number;
}> = ({ shot, globalFrom, durationInFrames }) => {
  const renderCore = () => {
    switch (shot.template) {
      case 'hook-split-bookend':
        return (
          <HookSplitBookend
            bgSrc={shot.bgSrc || 'b-roll/vid_01_hook_gold_ring.mp4'}
            playbackRate={shot.playbackRate ?? 1}
            globalFrom={globalFrom}
            durationInFrames={durationInFrames}
            line1={shot.titleCard?.line1 || 'NHẪN QUÝ TỘC'}
            line2={shot.titleCard?.line2 || 'BÍ MẬT GÌ?'}
          />
        );
      case 'fullscreen-video':
        return (
          <VideoBrollLayer
            src={shot.bgSrc || 'b-roll/vid_02_diamond_ring_dark.mp4'}
            durationInFrames={durationInFrames}
            playbackRate={shot.playbackRate ?? 1}
          />
        );
      case 'video-with-pip':
        return (
          <VideoWithFloatingPip
            bgSrc={shot.bgSrc || 'b-roll/vid_02_diamond_ring_dark.mp4'}
            pipSrc={shot.pipSrc || 'b-roll/04_roman_poison_ring_open_macro.png'}
            pipDelaySec={shot.pipDelaySec ?? 0.4}
            playbackRate={shot.playbackRate ?? 1}
            durationInFrames={durationInFrames}
          />
        );
      case 'live-fullscreen-host':
        return <LiveFullscreenHost globalFrom={globalFrom} durationInFrames={durationInFrames} />;
      case 'coach-3d-cutaway':
        return <CoachCover3DCutaway durationInFrames={durationInFrames} />;
      case 'art-deco-3d-cutaway':
        return <ArtDecoRail3DCutaway durationInFrames={durationInFrames} />;
      case 'real-signature-outro':
        return <RealSignatureOutro />;
      case 'fullscreen-broll':
      default:
        return (
          <KenBurnsMedia
            src={shot.bgSrc || 'b-roll/02_hook_ring_opened_secret.png'}
            durationInFrames={durationInFrames}
            direction={shot.direction || 'in'}
          />
        );
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {renderCore()}
      {shot.sparkleBurst && <DiamondSparkleOverlayV3 />}
      {shot.callout && <VisualCalloutOverlay callout={shot.callout} />}
      {shot.keyword && (
        <MinimalKeywordTag text={shot.keyword.text} tone={shot.keyword.tone} />
      )}
      {shot.showLiveHostPip && (
        <LiveHostPipBadge globalFrom={globalFrom} durationInFrames={durationInFrames} />
      )}
    </div>
  );
};

export const HuyKVideoV3: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const shots = timelineDataV3.shots as TimelineShotV3[];
  const outroStartFrame = pacedMeta.voiceFrames;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#050507' }}>
      <Audio src={staticFile('audio/audio_mix_v3.wav')} />

      {shots.map((shot, idx) => {
        const isLast = idx === shots.length - 1;
        const from = isLast ? outroStartFrame : Math.round(shot.startSec * fps);
        const nextFrom = isLast
          ? durationInFrames
          : idx === shots.length - 2
          ? outroStartFrame
          : Math.round(shots[idx + 1].startSec * fps);
        const shotDuration = Math.max(1, nextFrom - from);

        return (
          <Sequence key={shot.id} from={from} durationInFrames={shotDuration}>
            <ShotRendererV3 shot={shot} globalFrom={from} durationInFrames={shotDuration} />
          </Sequence>
        );
      })}
    </div>
  );
};
