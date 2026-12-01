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
import { HERITAGE_FONTS } from '../skills/luxury-heritage/HeritagePrimitives';

export interface CinematicBrollShot {
  id: string;
  startSec: number;
  endSec: number;
  videoSrc: string;
  mediaStartSec?: number;
  objectPosition?: string;
  /** 'bright' keeps 100% crisp daylight luminance; 'host' keeps clean studio framing */
  tone?: 'bright' | 'host';
  /** Optional subtle zoom drift for extra fluidity (default 1.0 -> 1.02) */
  scaleFrom?: number;
  scaleTo?: number;
}

export interface MinimalAccentLabel {
  id: string;
  startSec: number;
  endSec: number;
  /** Short 1-4 word concept label; keep sparse so visuals breathe! */
  text: string;
  subtext?: string;
  /** 'light_pill' for bright sunlit B-roll, 'gold_minimal' for upper-edge clean title */
  styleKind: 'light_pill' | 'gold_minimal';
  position?: 'top_safe' | 'lower_third';
}

export interface CinematicBrollStageProps {
  shots: CinematicBrollShot[];
  labels?: MinimalAccentLabel[];
}

/**
 * Bright, full-luminance visual-first B-roll & clean Host stage.
 * Zero dark murky veils, zero walls of text — lets vivid moving footage carry the story,
 * accented only sparsely by clean 1-3 word floating tags when needed.
 */
export const CinematicBrollStage: React.FC<CinematicBrollStageProps> = ({
  shots,
  labels = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeShot =
    shots.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    shots[shots.length - 1];

  const shotStartFrame = Math.max(0, Math.round(activeShot.startSec * fps));
  const shotSpan = Math.max(0.1, activeShot.endSec - activeShot.startSec);
  const progress = Math.max(0, Math.min(1, (timeSec - activeShot.startSec) / shotSpan));

  const isHost = activeShot.tone === 'host';
  const sFrom = activeShot.scaleFrom ?? (isHost ? 1.0 : 1.0);
  const sTo = activeShot.scaleTo ?? (isHost ? 1.0 : 1.025);
  const scale = sFrom + (sTo - sFrom) * progress;
  const startFromFrames = Math.max(0, Math.round((activeShot.mediaStartSec ?? 0) * fps));

  const activeLabel = labels.find((l) => timeSec >= l.startSec && timeSec < l.endSec);
  const labelLocalFrame = activeLabel
    ? Math.max(0, frame - Math.round(activeLabel.startSec * fps))
    : 0;
  const labelSpring = spring({
    frame: labelLocalFrame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const labelFadeOut = activeLabel
    ? interpolate(timeSec, [activeLabel.endSec - 0.18, activeLabel.endSec], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#141311',
        overflow: 'hidden',
      }}
    >
      {/* Full-Luminance Moving Video Shot */}
      <Sequence from={shotStartFrame} layout="none">
        <OffthreadVideo
          key={activeShot.id}
          src={staticFile(activeShot.videoSrc)}
          startFrom={startFromFrames}
          muted
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: activeShot.objectPosition ?? (isHost ? '50% 48%' : '50% 50%'),
            transform: scale !== 1 ? `scale(${scale.toFixed(4)})` : undefined,
          }}
        />
      </Sequence>

      {/* Ultra-light edge polish only (NO heavy dark overlay!) */}
      {!isHost ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(180deg, rgba(16,15,13,0.16) 0%, rgba(16,15,13,0) 18%, rgba(16,15,13,0) 78%, rgba(16,15,13,0.28) 100%)',
          }}
        />
      ) : null}

      {/* Optional Sparse Minimal Accent Label (occupies < 6% of frame so visuals dominate!) */}
      {activeLabel ? (
        <div
          key={activeLabel.id}
          style={{
            position: 'absolute',
            top: activeLabel.position === 'lower_third' ? undefined : '13.5%',
            bottom: activeLabel.position === 'lower_third' ? '16%' : undefined,
            left: 56,
            right: 56,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
            zIndex: 30,
            opacity: labelSpring * labelFadeOut,
            transform: `translateY(${interpolate(labelSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          {activeLabel.styleKind === 'light_pill' ? (
            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '20px 42px',
                borderRadius: 999,
                backgroundColor: 'rgba(255, 253, 247, 0.94)',
                border: '2px solid rgba(212, 184, 122, 0.85)',
                boxShadow: '0 14px 36px rgba(0, 0, 0, 0.34)',
              }}
            >
              <div
                style={{
                  fontFamily: HERITAGE_FONTS.display,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 0.98,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: '#14120E',
                }}
              >
                {activeLabel.text}
              </div>
              {activeLabel.subtext ? (
                <div
                  style={{
                    fontFamily: HERITAGE_FONTS.sans,
                    fontSize: 38,
                    fontWeight: 700,
                    color: '#5A4520',
                    marginTop: 6,
                  }}
                >
                  {activeLabel.subtext}
                </div>
              ) : null}
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: HERITAGE_FONTS.display,
                  fontSize: 92,
                  fontWeight: 800,
                  lineHeight: 0.96,
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                  color: '#FFF8E7',
                  textShadow:
                    '0 8px 30px rgba(0, 0, 0, 0.92), 0 3px 10px rgba(0, 0, 0, 0.96)',
                }}
              >
                {activeLabel.text}
              </div>
              {activeLabel.subtext ? (
                <div
                  style={{
                    fontFamily: HERITAGE_FONTS.sans,
                    fontSize: 48,
                    fontWeight: 800,
                    color: '#FFE6A3',
                    textShadow:
                      '0 6px 24px rgba(0, 0, 0, 0.92), 0 2px 8px rgba(0, 0, 0, 0.96)',
                    marginTop: 8,
                  }}
                >
                  {activeLabel.subtext}
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
