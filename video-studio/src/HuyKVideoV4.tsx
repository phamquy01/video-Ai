import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import pacedMeta from './paced-meta.json';
import timelineDataV4 from './timeline-v4.json';
import { FONT_CONDENSED, SAFE_ZONES } from './styles';
import { type CalloutSpec, VisualCalloutOverlay } from './components/Templates';
import { LiveFullscreenHost, LiveHostPipBadge, RealSignatureOutro } from './components/VideoTemplatesV2';
import {
  BRIGHT_PALETTE,
  Bright3DCutawayStage,
  BrightBeforeAfterReveal,
  type BrightCardSpec,
  BrightExplainerWithHost,
  BrightFullArtifactShowcase,
  BrightHookSplit,
  BrightKnowledgeRecap,
  BrightThreeKeepsakesBoard,
  BrightVideoContext,
  type KeepsakeRowSpec,
} from './components/BrightEditorialTemplates';

export interface TimelineShotV4 {
  id: string;
  chapter: string;
  startSec: number;
  endSec: number;
  template:
    | 'bright-hook-split'
    | 'bright-explainer-host'
    | 'bright-before-after'
    | 'bright-three-keepsakes'
    | 'bright-full-artifact'
    | 'bright-video-context'
    | 'bright-3d-cutaway'
    | 'bright-knowledge-recap'
    | 'live-fullscreen-host'
    | 'real-signature-outro';
  eraTag?: string;
  headline?: string;
  tone?: 'charcoal' | 'burgundy' | 'emerald' | 'gold';
  videoSrc?: string;
  caption?: string;
  primarySrc?: string;
  primaryCaption?: string;
  secondarySrc?: string;
  secondaryCaption?: string;
  switchSec?: number;
  layout?: 'morph' | 'stacked';
  revealDelaySec?: number;
  before?: BrightCardSpec;
  after?: BrightCardSpec;
  dismissNote?: string;
  rows?: [KeepsakeRowSpec, KeepsakeRowSpec, KeepsakeRowSpec];
  chips?: string[];
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  cutawayType?: 'coach' | 'art-deco';
  pills?: Array<{ text: string; tone: 'burgundy' | 'emerald' | 'charcoal' }>;
  hostPill?: { eraTag: string; text: string };
  calloutDelaySec?: number;
  callout?: CalloutSpec;
  showLiveHostPip?: boolean;
  sparkleBurst?: boolean;
}

const DiamondSparkleOverlayV4: React.FC = () => {
  const frame = useCurrentFrame();
  const stars = [
    { x: 350, y: 610, delay: 0, size: 1.05 },
    { x: 610, y: 660, delay: 5, size: 0.9 },
    { x: 420, y: 845, delay: 9, size: 1.15 },
    { x: 560, y: 920, delay: 14, size: 0.85 },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 28 }}>
      {stars.map((s, idx) => {
        const local = Math.max(0, (frame + s.delay) % 24);
        const op = interpolate(local, [0, 8, 24], [0.15, 1, 0.15]);
        const sc = s.size * interpolate(local, [0, 8, 24], [0.6, 1.25, 0.65]);
        return (
          <g key={idx} transform={`translate(${s.x}, ${s.y}) scale(${sc})`} opacity={op}>
            <path d="M 0 -28 L 5 -5 L 28 0 L 5 5 L 0 28 L -5 5 L -28 0 L -5 -5 Z" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1.5" />
          </g>
        );
      })}
    </svg>
  );
};

const BrightHostTopPill: React.FC<{ eraTag: string; text: string }> = ({ eraTag, text }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE_ZONES.top,
        left: 52,
        right: 168,
        zIndex: 32,
        opacity: op,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          gap: 6,
          backgroundColor: 'rgba(252, 249, 243, 0.94)',
          border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
          borderRadius: 18,
          padding: '14px 22px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
        }}
      >
        <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 800, fontSize: 24, color: BRIGHT_PALETTE.burgundy, letterSpacing: 1.1 }}>
          {eraTag}
        </span>
        <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 900, fontSize: 40, lineHeight: 1.12, color: BRIGHT_PALETTE.charcoal }}>
          {text}
        </span>
      </div>
    </div>
  );
};

const ShotRendererV4: React.FC<{
  shot: TimelineShotV4;
  globalFrom: number;
  durationInFrames: number;
}> = ({ shot, globalFrom, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderCore = () => {
    switch (shot.template) {
      case 'bright-hook-split':
        return (
          <BrightHookSplit
            videoSrc={shot.videoSrc || 'b-roll/vid_01_hook_gold_ring.mp4'}
            eraTag={shot.eraTag || 'BÍ MẬT LỊCH SỬ'}
            headline={shot.headline || 'NHẪN QUÝ TỘC CHÂU ÂU'}
            caption={shot.caption || 'KHÔNG CHỈ LÀ TRANG SỨC'}
            globalFrom={globalFrom}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-explainer-host':
        return (
          <BrightExplainerWithHost
            eraTag={shot.eraTag || ''}
            headline={shot.headline || ''}
            tone={shot.tone}
            primarySrc={shot.primarySrc || 'b-roll/03_roman_poison_ring_pip.png'}
            primaryCaption={shot.primaryCaption || ''}
            secondarySrc={shot.secondarySrc}
            secondaryCaption={shot.secondaryCaption}
            switchSec={shot.switchSec}
            imageFit={shot.imageFit}
            imageBg={shot.imageBg}
            globalFrom={globalFrom}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-before-after':
        return (
          <BrightBeforeAfterReveal
            eraTag={shot.eraTag || ''}
            headline={shot.headline || ''}
            layout={shot.layout || 'stacked'}
            revealDelaySec={shot.revealDelaySec ?? 1.5}
            before={shot.before!}
            after={shot.after!}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-three-keepsakes':
        return (
          <BrightThreeKeepsakesBoard
            eraTag={shot.eraTag || 'THỰC TẾ LỊCH SỬ'}
            headline={shot.headline || ''}
            dismissNote={shot.dismissNote || ''}
            rows={shot.rows!}
          />
        );
      case 'bright-full-artifact':
        return (
          <BrightFullArtifactShowcase
            eraTag={shot.eraTag || ''}
            headline={shot.headline || ''}
            tone={shot.tone}
            primarySrc={shot.primarySrc || 'b-roll/18_coach_covers_open_diamonds.png'}
            secondarySrc={shot.secondarySrc}
            switchSec={shot.switchSec}
            imageFit={shot.imageFit}
            imageBg={shot.imageBg}
            chips={shot.chips}
            caption={shot.caption || ''}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-video-context':
        return (
          <BrightVideoContext
            eraTag={shot.eraTag || ''}
            headline={shot.headline || ''}
            videoSrc={shot.videoSrc || 'b-roll/vid_07_castle_europe.mp4'}
            caption={shot.caption || ''}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-3d-cutaway':
        return (
          <Bright3DCutawayStage
            eraTag={shot.eraTag || ''}
            headline={shot.headline || ''}
            cutawayType={shot.cutawayType || 'coach'}
            pills={shot.pills}
            durationInFrames={durationInFrames}
          />
        );
      case 'bright-knowledge-recap':
        return <BrightKnowledgeRecap />;
      case 'live-fullscreen-host':
        return <LiveFullscreenHost globalFrom={globalFrom} durationInFrames={durationInFrames} />;
      case 'real-signature-outro':
        return <RealSignatureOutro />;
    }
  };

  const showCallout = Boolean(
    shot.callout && frame >= Math.round((shot.calloutDelaySec ?? 0) * fps)
  );

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {renderCore()}
      {shot.sparkleBurst && <DiamondSparkleOverlayV4 />}
      {showCallout && shot.callout && <VisualCalloutOverlay callout={shot.callout} />}
      {shot.hostPill && <BrightHostTopPill eraTag={shot.hostPill.eraTag} text={shot.hostPill.text} />}
      {shot.showLiveHostPip && (
        <LiveHostPipBadge globalFrom={globalFrom} durationInFrames={durationInFrames} />
      )}
    </div>
  );
};

export const HuyKVideoV4: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const shots = timelineDataV4.shots as TimelineShotV4[];
  const outroStartFrame = pacedMeta.voiceFrames;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#FAF7F0' }}>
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
            <ShotRendererV4 shot={shot} globalFrom={from} durationInFrames={shotDuration} />
          </Sequence>
        );
      })}
    </div>
  );
};
