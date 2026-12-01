import React from 'react';
import { Img, OffthreadVideo, Sequence, staticFile } from 'remotion';
import type { PodcastShot } from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeInOutSine(t: number): number {
  const u = clamp(t, 0, 1);
  return 0.5 - 0.5 * Math.cos(Math.PI * u);
}

export interface PoeticFootageStageProps {
  shots: PodcastShot[];
  timeSec: number;
  fps: number;
}

export const PoeticFootageStage: React.FC<PoeticFootageStageProps> = ({
  shots,
  timeSec,
  fps,
}) => {
  const sorted = [...shots].sort((a, b) => a.startSec - b.startSec);

  const renderableLayers: Array<{
    shot: PodcastShot;
    zIndex: number;
    opacity: number;
    localProgress: number;
  }> = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const shot = sorted[i];
    const nextShot = sorted[i + 1];
    const nextDissolveDur =
      nextShot?.transitionIn === 'cross_dissolve'
        ? nextShot.transitionDurationSec ?? 1.0
        : 0;

    // Keep outgoing shot alive underneath while next shot cross-dissolves in (double-exposure look)
    const effectiveEnd = shot.endSec + nextDissolveDur;
    if (timeSec < shot.startSec || timeSec > effectiveEnd) {
      continue;
    }

    let opacity = 1;
    if (shot.transitionIn === 'cross_dissolve') {
      const dur = Math.max(0.1, shot.transitionDurationSec ?? 1.0);
      if (timeSec < shot.startSec + dur) {
        opacity = easeInOutSine((timeSec - shot.startSec) / dur);
      }
    }

    const span = Math.max(0.1, effectiveEnd - shot.startSec);
    const localProgress = clamp((timeSec - shot.startSec) / span, 0, 1);

    renderableLayers.push({
      shot,
      zIndex: i + 1,
      opacity,
      localProgress,
    });
  }

  const topLayer = renderableLayers[renderableLayers.length - 1];
  const isLightScene = topLayer?.shot.bgLuminance === 'light';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#141210',
        overflow: 'hidden',
      }}
    >
      {renderableLayers.map(({ shot, zIndex, opacity, localProgress }) => {
        const sFrom = shot.kenBurnsScaleFrom ?? 1.0;
        const sTo = shot.kenBurnsScaleTo ?? 1.035;
        const scale = sFrom + (sTo - sFrom) * localProgress;

        const frameStyle: React.CSSProperties = {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale.toFixed(4)})`,
          filter: 'contrast(1.04) saturate(0.94)',
        };

        const mediaSrc = shot.src ? staticFile(shot.src) : '';
        const startFrameOffset = Math.max(0, Math.round((shot.mediaStartSec ?? 0) * fps));

        return (
          <div
            key={shot.id}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex,
              opacity,
              overflow: 'hidden',
            }}
          >
            {shot.mediaType === 'video' && mediaSrc ? (
              <Sequence from={Math.max(0, Math.round(shot.startSec * fps))} layout="none">
                <OffthreadVideo
                  key={shot.id}
                  src={mediaSrc}
                  startFrom={startFrameOffset}
                  muted
                  style={frameStyle}
                />
              </Sequence>
            ) : shot.mediaType === 'image' && mediaSrc ? (
              <Img src={mediaSrc} style={frameStyle} />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: `radial-gradient(circle at 50% 38%, ${
                    shot.solidFallbackColor ?? '#26211D'
                  } 0%, ${
                    shot.bgLuminance === 'light' ? '#DED6C6' : '#0E0C0A'
                  } 100%)`,
                  transform: `scale(${scale.toFixed(4)})`,
                }}
              />
            )}
          </div>
        );
      })}

      {/* Editorial ambient vignette — lightened automatically on bright paper shots */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
          background: isLightScene
            ? 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0) 65%, rgba(40,34,26,0.08) 100%)'
            : 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(8,6,4,0.42) 100%)',
        }}
      />
    </div>
  );
};
