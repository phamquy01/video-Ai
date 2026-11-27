import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

export type KenBurnsDirection = 'in' | 'out' | 'pan-left' | 'pan-right' | 'pan-up' | 'static';

interface KenBurnsMediaProps {
  src: string;
  durationInFrames: number;
  direction?: KenBurnsDirection;
  startScale?: number;
  endScale?: number;
  blurPx?: number;
  brightness?: number;
  objectPosition?: string;
  style?: React.CSSProperties;
}

export const KenBurnsMedia: React.FC<KenBurnsMediaProps> = ({
  src,
  durationInFrames,
  direction = 'in',
  startScale,
  endScale,
  blurPx = 0,
  brightness = 1,
  objectPosition = 'center center',
  style,
}) => {
  const frame = useCurrentFrame();
  const safeDur = Math.max(2, durationInFrames);
  const progress = Math.min(1, Math.max(0, frame / safeDur));

  let scaleFrom = startScale ?? 1.0;
  let scaleTo = endScale ?? 1.08;
  let txFrom = 0;
  let txTo = 0;
  let tyFrom = 0;
  let tyTo = 0;

  if (direction === 'out') {
    scaleFrom = startScale ?? 1.09;
    scaleTo = endScale ?? 1.0;
  } else if (direction === 'pan-left') {
    scaleFrom = startScale ?? 1.08;
    scaleTo = endScale ?? 1.1;
    txFrom = 18;
    txTo = -18;
  } else if (direction === 'pan-right') {
    scaleFrom = startScale ?? 1.08;
    scaleTo = endScale ?? 1.1;
    txFrom = -18;
    txTo = 18;
  } else if (direction === 'pan-up') {
    scaleFrom = startScale ?? 1.08;
    scaleTo = endScale ?? 1.11;
    tyFrom = 18;
    tyTo = -18;
  } else if (direction === 'static') {
    scaleFrom = startScale ?? 1.0;
    scaleTo = endScale ?? 1.0;
  }

  const scale = interpolate(progress, [0, 1], [scaleFrom, scaleTo]);
  const tx = interpolate(progress, [0, 1], [txFrom, txTo]);
  const ty = interpolate(progress, [0, 1], [tyFrom, tyTo]);

  const filters: string[] = [];
  if (blurPx > 0) filters.push(`blur(${blurPx}px)`);
  if (brightness !== 1) filters.push(`brightness(${brightness})`);
  filters.push('contrast(1.03)', 'saturate(1.04)');

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#070709',
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
          transformOrigin: 'center center',
          filter: filters.join(' '),
          willChange: 'transform',
        }}
      />
    </div>
  );
};
