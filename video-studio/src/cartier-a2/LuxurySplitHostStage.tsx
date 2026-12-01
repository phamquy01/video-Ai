import React from 'react';
import {
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { HERITAGE_COLORS, HERITAGE_FONTS } from '../skills/luxury-heritage/HeritagePrimitives';

export interface LuxuryTopShot {
  id: string;
  startSec: number;
  endSec: number;
  videoSrc: string;
  objectPosition?: string;
}

export interface LuxuryHeadlineCue {
  id: string;
  startSec: number;
  endSec: number;
  badge?: string;
  line1: string;
  line1Color?: 'white' | 'gold' | 'red';
  line1SizePx?: number;
  line2?: string;
  line2Color?: 'white' | 'gold' | 'red';
  line2SizePx?: number;
}

export interface LuxurySplitHostStageProps {
  topShots: LuxuryTopShot[];
  hostVideoSrc?: string;
  hostStartFromSec?: number;
  fullScreenBroll?: boolean;
  cues: LuxuryHeadlineCue[];
}

const COLOR_MAP: Record<'white' | 'gold' | 'red', string> = {
  white: '#FFFFFF',
  gold: '#FFE28A',
  red: '#FF5A5F',
};

/**
 * High-contrast, large-type 45/55 Luxury Split-Screen (or bright full-screen B-roll mode)
 * designed for mature, affluent mobile viewers (25-44+).
 * Zero tiny outline pills, zero cramped 3-box diagrams, zero dimmed word-by-word text.
 */
export const LuxurySplitHostStage: React.FC<LuxurySplitHostStageProps> = ({
  topShots,
  hostVideoSrc,
  hostStartFromSec = 0,
  fullScreenBroll = false,
  cues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeTop =
    topShots.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    topShots[topShots.length - 1];
  const topStartFrame = Math.max(0, Math.round(activeTop.startSec * fps));

  const activeCue = cues.find((c) => timeSec >= c.startSec && timeSec < c.endSec);
  const cueLocalFrame = activeCue
    ? Math.max(0, frame - Math.round(activeCue.startSec * fps))
    : 0;
  const cueSpring = spring({
    frame: cueLocalFrame,
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  const hostStartFrames = Math.max(0, Math.round(hostStartFromSec * fps));

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0E0D0B',
        overflow: 'hidden',
      }}
    >
      {/* Top 45% (or 100% in fullScreenBroll mode): Bright 100%-luminance moving footage */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: fullScreenBroll ? '100%' : '45%',
          overflow: 'hidden',
        }}
      >
        <Sequence from={topStartFrame} layout="none">
          <OffthreadVideo
            key={activeTop.id}
            src={staticFile(activeTop.videoSrc)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeTop.objectPosition ?? '50% 48%',
            }}
          />
        </Sequence>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: fullScreenBroll
              ? 'radial-gradient(ellipse at 50% 45%, rgba(14,13,11,0.18) 0%, rgba(14,13,11,0.44) 100%)'
              : 'linear-gradient(180deg, rgba(14,13,11,0.06) 0%, rgba(14,13,11,0.0) 50%, rgba(14,13,11,0.72) 100%)',
          }}
        />
      </div>

      {/* Bottom 55%: Razor-sharp lip-synced HuyK studio frame */}
      {!fullScreenBroll && hostVideoSrc ? (
        <>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '55%',
              overflow: 'hidden',
              backgroundColor: '#030305',
            }}
          >
            <Sequence from={0} layout="none">
              <OffthreadVideo
                key={hostVideoSrc}
                src={staticFile(hostVideoSrc)}
                startFrom={hostStartFrames}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 100%',
                }}
              />
            </Sequence>
          </div>

          {/* Crisp 3px Champagne Cream horizon rule */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '45%',
              height: 3,
              backgroundColor: HERITAGE_COLORS.champagneCream,
              opacity: 0.92,
              zIndex: 12,
            }}
          />
        </>
      ) : null}

      {/* Giant 100%-opacity mobile-first luxury editorial headline */}
      {activeCue ? (
        <div
          key={activeCue.id}
          style={{
            position: 'absolute',
            ...(fullScreenBroll ? { top: '38%' } : { bottom: '56.5%' }),
            left: 52,
            right: 52,
            zIndex: 25,
            pointerEvents: 'none',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: cueSpring,
            transform: `translateY(${interpolate(cueSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          {activeCue.badge ? (
            <div
              style={{
                display: 'inline-block',
                padding: '10px 30px',
                borderRadius: 999,
                backgroundColor: '#FFE28A',
                color: '#14120E',
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.55)',
                marginBottom: 14,
              }}
            >
              {activeCue.badge}
            </div>
          ) : null}

          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize: activeCue.line1SizePx ?? 84,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: '0.01em',
              textTransform: 'uppercase',
              color: COLOR_MAP[activeCue.line1Color ?? 'white'],
              textShadow: '0 8px 28px rgba(0,0,0,0.94), 0 3px 8px rgba(0,0,0,0.98)',
            }}
          >
            {activeCue.line1}
          </div>

          {activeCue.line2 ? (
            <div
              style={{
                fontFamily: HERITAGE_FONTS.display,
                fontSize: activeCue.line2SizePx ?? 102,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: '0.01em',
                textTransform: 'uppercase',
                color: COLOR_MAP[activeCue.line2Color ?? 'gold'],
                textShadow: '0 8px 28px rgba(0,0,0,0.94), 0 3px 8px rgba(0,0,0,0.98)',
                marginTop: 6,
              }}
            >
              {activeCue.line2}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};
