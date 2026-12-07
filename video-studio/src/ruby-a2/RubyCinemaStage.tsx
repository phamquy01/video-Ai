import React from 'react';
import {
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { HERITAGE_FONTS } from '../skills/luxury-heritage/HeritagePrimitives';

export interface RubyMediaShot {
  id: string;
  startSec: number;
  endSec: number;
  kind: 'video' | 'image' | 'grs_dossier';
  src: string;
  mediaStartSec?: number;
  objectPosition?: string;
  /** Subtle dynamic camera motion so ZERO frames feel static */
  scaleFrom?: number;
  scaleTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  /** Optional subtle visual warmth/contrast polish */
  filterCss?: string;
}

export interface RubyHeadlineCue {
  id: string;
  startSec: number;
  endSec: number;
  /** Optional bold chapter/number pill (e.g. "01 · MÀU SẮC", "CẢNH BÁO") */
  kicker?: string;
  /** Main huge high-contrast line (80-112px Roboto Condensed 800, 2-5 words) */
  headline: string;
  /** Optional crisp second accent line (>= 48px) */
  subline?: string;
  /** Tone palette following SOP §6.1: gold (default/authority), crimson (warning/ruby), emerald (verified/certificate) */
  tone?: 'gold' | 'crimson' | 'emerald' | 'white';
  position?: 'top_safe' | 'lower_safe';
}

export interface RubyCinemaStageProps {
  shots: RubyMediaShot[];
  headlines?: RubyHeadlineCue[];
  showWatermark?: boolean;
}

const TONE_MAP = {
  gold: {
    pillBg: 'rgba(20, 16, 10, 0.86)',
    pillBorder: '#FFD700',
    pillText: '#FFD700',
    mainColor: '#FFFDF7',
    subColor: '#FFD700',
  },
  crimson: {
    pillBg: 'rgba(185, 28, 28, 0.94)',
    pillBorder: '#FCA5A5',
    pillText: '#FFFFFF',
    mainColor: '#FFFFFF',
    subColor: '#FF5252',
  },
  emerald: {
    pillBg: 'rgba(6, 95, 70, 0.94)',
    pillBorder: '#6EE7B7',
    pillText: '#FFFFFF',
    mainColor: '#FFFDF7',
    subColor: '#6EE7B7',
  },
  white: {
    pillBg: 'rgba(18, 18, 22, 0.82)',
    pillBorder: 'rgba(255, 255, 255, 0.45)',
    pillText: '#FFFFFF',
    mainColor: '#FFFFFF',
    subColor: '#FFE082',
  },
};

/**
 * Bright, high-contrast visual-first luxury cinema stage tailored for affluent mobile viewers (25-44+):
 * - 100% vivid visual luminance (never dark murky veils)
 * - Strict `<Sequence from={shotStartFrame} layout="none">` clock reset for every `<OffthreadVideo>`
 * - Smooth 30fps Ken Burns + soft specular shimmer on museum photography
 * - Single visual focal point with bold 82-112px Roboto Condensed 800 Vietnamese headlines in Safe Zones
 */
export const RubyCinemaStage: React.FC<RubyCinemaStageProps> = ({
  shots,
  headlines = [],
  showWatermark = true,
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

  const sFrom = activeShot.scaleFrom ?? (activeShot.kind === 'video' ? 1.0 : 1.04);
  const sTo = activeShot.scaleTo ?? (activeShot.kind === 'video' ? 1.035 : 1.13);
  const scale = sFrom + (sTo - sFrom) * progress;
  const tx = (activeShot.panXFrom ?? 0) + ((activeShot.panXTo ?? 0) - (activeShot.panXFrom ?? 0)) * progress;
  const ty = (activeShot.panYFrom ?? 0) + ((activeShot.panYTo ?? 0) - (activeShot.panYFrom ?? 0)) * progress;
  const startFromFrames = Math.max(0, Math.round((activeShot.mediaStartSec ?? 0) * fps));

  const activeHead = headlines.find((h) => timeSec >= h.startSec && timeSec < h.endSec);
  const headLocalFrame = activeHead
    ? Math.max(0, frame - Math.round(activeHead.startSec * fps))
    : 0;
  const headPop = spring({
    frame: headLocalFrame,
    fps,
    config: { damping: 16, stiffness: 165 },
  });
  const headFadeOut = activeHead
    ? interpolate(timeSec, [activeHead.endSec - 0.16, activeHead.endSec], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const palette = TONE_MAP[activeHead?.tone ?? 'gold'];

  // Subtle slow specular glint sweep across museum images so every frame breathes
  const sweepX = interpolate(progress, [0, 1], [-40, 140]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#100E0C',
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Vivid Live-Action Video / Animated Museum Photo / Official GRS Dossier */}
      {activeShot.kind === 'video' ? (
        <Sequence from={shotStartFrame} layout="none">
          <OffthreadVideo
            key={activeShot.id}
            src={staticFile(activeShot.src)}
            startFrom={startFromFrames}
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeShot.objectPosition ?? '50% 50%',
              transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
              filter: activeShot.filterCss,
            }}
          />
        </Sequence>
      ) : activeShot.kind === 'grs_dossier' ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 42%, #29181A 0%, #140D0E 60%, #090707 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 310,
            paddingBottom: 200,
          }}
        >
          {/* Floating Authentic Swiss GRS Gemstone Report Dossier Card */}
          <div
            style={{
              width: 920,
              borderRadius: 28,
              overflow: 'hidden',
              border: '5px solid #D4AF37',
              boxShadow: '0 28px 80px rgba(0,0,0,0.72), 0 0 42px rgba(212,175,55,0.22)',
              backgroundColor: '#FFFFFF',
              transform: `scale(${(0.95 + 0.05 * progress).toFixed(4)}) translateY(${interpolate(
                progress,
                [0, 1],
                [8, -6]
              ).toFixed(1)}px)`,
            }}
          >
            <Img
              src={staticFile(activeShot.src)}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
            <div
              style={{
                backgroundColor: '#0E1F1A',
                padding: '22px 32px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '3px solid #D4AF37',
              }}
            >
              <div
                style={{
                  fontFamily: HERITAGE_FONTS.display,
                  fontSize: 38,
                  fontWeight: 800,
                  color: '#6EE7B7',
                  letterSpacing: '0.02em',
                }}
              >
                ✓ CHỨNG THƯ QUỐC TẾ · GRS / GIA
              </div>
              <div
                style={{
                  fontFamily: HERITAGE_FONTS.display,
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#FFD700',
                }}
              >
                UNHEATED
              </div>
            </div>
          </div>

          {/* 2 Bold Verification Checklist Pills Underneath */}
          <div
            style={{
              marginTop: 34,
              display: 'flex',
              gap: 22,
              opacity: interpolate(progress, [0.12, 0.28], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div
              style={{
                padding: '16px 34px',
                borderRadius: 16,
                backgroundColor: 'rgba(6, 95, 70, 0.92)',
                border: '2px solid #6EE7B7',
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              ✓ RÕ NGUỒN GỐC
            </div>
            <div
              style={{
                padding: '16px 34px',
                borderRadius: 16,
                backgroundColor: 'rgba(6, 95, 70, 0.92)',
                border: '2px solid #6EE7B7',
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 42,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              ✓ RÕ XỬ LÝ NHIỆT
            </div>
          </div>
        </div>
      ) : (
        <>
          <Img
            key={activeShot.id}
            src={staticFile(activeShot.src)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeShot.objectPosition ?? '50% 50%',
              transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
              filter: activeShot.filterCss ?? 'contrast(1.06) saturate(1.10)',
            }}
          />
          {/* Subtle luxury light glint drifting across still photography */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              background: `linear-gradient(115deg, rgba(255,215,0,0) ${sweepX - 18}%, rgba(255,244,214,0.11) ${sweepX}%, rgba(255,215,0,0) ${sweepX + 18}%)`,
            }}
          />
        </>
      )}

      {/* Layer 2: Soft Edge Legibility Scrim ONLY at Top & Bottom Edges (Center stays 100% Bright!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(10,8,7,0.72) 0%, rgba(10,8,7,0.34) 22%, rgba(10,8,7,0) 40%, rgba(10,8,7,0) 70%, rgba(10,8,7,0.58) 100%)',
        }}
      />

      {/* Layer 3: Subtle Brand Watermark (Top Safe Corner) */}
      {showWatermark && (
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: 56,
            fontFamily: HERITAGE_FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: 'rgba(255, 248, 231, 0.72)',
            textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            zIndex: 25,
          }}
        >
          HUYK · VIỄN CHÍ BẢO
        </div>
      )}

      {/* Layer 4: High-Contrast Big Mobile Headline (80-112px Roboto Condensed 800, Safe Zones) */}
      {activeHead && (
        <div
          key={activeHead.id}
          style={{
            position: 'absolute',
            top: activeHead.position === 'lower_safe' ? undefined : '14.5%',
            bottom: activeHead.position === 'lower_safe' ? '23.5%' : undefined,
            left: 52,
            right: 90,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            zIndex: 35,
            pointerEvents: 'none',
            opacity: headPop * headFadeOut,
            transform: `translateY(${interpolate(headPop, [0, 1], [18, 0]).toFixed(1)}px) scale(${interpolate(
              headPop,
              [0, 1],
              [0.95, 1]
            ).toFixed(4)})`,
          }}
        >
          {activeHead.kicker && (
            <div
              style={{
                display: 'inline-block',
                padding: '10px 30px',
                borderRadius: 999,
                backgroundColor: palette.pillBg,
                border: `2.5px solid ${palette.pillBorder}`,
                boxShadow: '0 8px 28px rgba(0,0,0,0.55)',
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: palette.pillText,
                marginBottom: 14,
              }}
            >
              {activeHead.kicker}
            </div>
          )}

          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize: activeHead.headline.length > 20 ? 84 : 102,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              color: palette.mainColor,
              WebkitTextStroke: '3px rgba(0, 0, 0, 0.72)',
              paintOrder: 'stroke fill',
              textShadow: '0 10px 34px rgba(0,0,0,0.95), 0 4px 12px rgba(0,0,0,0.98)',
            }}
          >
            {activeHead.headline}
          </div>

          {activeHead.subline && (
            <div
              style={{
                marginTop: 12,
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 56,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: '0.03em',
                textTransform: 'uppercase',
                color: palette.subColor,
                WebkitTextStroke: '2.5px rgba(0, 0, 0, 0.78)',
                paintOrder: 'stroke fill',
                textShadow: '0 8px 26px rgba(0,0,0,0.95)',
              }}
            >
              {activeHead.subline}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Dramatic Symmetric Split-Pedestal Closing CTA ($30M: RUBY vs KIM CƯƠNG)
 * Ends with smooth "Kéo vào" (Zoom-In) acceleration in its final 7 frames entering Official Outro 0716!
 */
export const RubyVsDiamondChoiceStage: React.FC<{
  rubyVideoSrc: string;
  diamondImageSrc: string;
}> = ({ rubyVideoSrc, diamondImageSrc }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / fps;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  const titlePop = spring({ frame, fps, config: { damping: 16, stiffness: 160 } });
  const ctaLocal = Math.max(0, frame - Math.round(3.75 * fps));
  const ctaPop = spring({ frame: ctaLocal, fps, config: { damping: 14, stiffness: 170 } });
  const showCta = timeSec >= 3.7;

  // "Kéo vào" outgoing zoom-in pull over the final 7 frames (0.233s) into Outro 0716
  const exitFrames = 7;
  const exitT = Math.max(0, (frame - (durationInFrames - exitFrames)) / exitFrames);
  const keoVaoOutScale = 1 + 0.24 * exitT * exitT;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0E0B0A',
        overflow: 'hidden',
        transform: keoVaoOutScale > 1.001 ? `scale(${keoVaoOutScale.toFixed(4)})` : undefined,
      }}
    >
      {/* Left Half: Live Blazing Ruby */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '50%',
          overflow: 'hidden',
        }}
      >
        <Sequence from={0} layout="none">
          <OffthreadVideo
            src={staticFile(rubyVideoSrc)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 48%',
              transform: `scale(${(1.04 + 0.08 * progress).toFixed(4)})`,
              filter: 'contrast(1.12) saturate(1.26)',
            }}
          />
        </Sequence>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(32,6,8,0.68) 0%, rgba(32,6,8,0.12) 38%, rgba(32,6,8,0.18) 68%, rgba(20,5,6,0.78) 100%)',
          }}
        />
      </div>

      {/* Right Half: Brand-New Sea of Sparkling Brilliant-Cut White Diamonds (Zero Recycled Stock!) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '50%',
          overflow: 'hidden',
        }}
      >
        <Img
          src={staticFile(diamondImageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 50%',
            transform: `scale(${(1.06 + 0.12 * progress).toFixed(4)})`,
            filter: 'contrast(1.14) brightness(1.06) saturate(1.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,14,24,0.68) 0%, rgba(8,14,24,0.10) 38%, rgba(8,14,24,0.18) 68%, rgba(8,12,20,0.78) 100%)',
          }}
        />
      </div>

      {/* Vertical Gold Divider + VS Medallion */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: 6,
          transform: 'translateX(-50%)',
          background: 'linear-gradient(180deg, #FFD700, #FFF3B0, #FFD700)',
          boxShadow: '0 0 24px rgba(255,215,0,0.75)',
          zIndex: 20,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${titlePop.toFixed(4)})`,
          width: 118,
          height: 118,
          borderRadius: '50%',
          backgroundColor: '#14110C',
          border: '5px solid #FFD700',
          boxShadow: '0 12px 38px rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: HERITAGE_FONTS.display,
          fontSize: 54,
          fontWeight: 800,
          color: '#FFD700',
          zIndex: 25,
        }}
      >
        VS
      </div>

      {/* Left & Right Choice Labels */}
      <div
        style={{
          position: 'absolute',
          top: '57%',
          left: 0,
          width: '50%',
          textAlign: 'center',
          fontFamily: HERITAGE_FONTS.display,
          fontSize: 78,
          fontWeight: 800,
          color: '#FF4D5E',
          WebkitTextStroke: '3px rgba(0,0,0,0.85)',
          paintOrder: 'stroke fill',
          textShadow: '0 8px 28px rgba(0,0,0,0.95)',
          zIndex: 22,
        }}
      >
        RUBY
      </div>
      <div
        style={{
          position: 'absolute',
          top: '57%',
          right: 0,
          width: '50%',
          textAlign: 'center',
          fontFamily: HERITAGE_FONTS.display,
          fontSize: 72,
          fontWeight: 800,
          color: '#F8FAFC',
          WebkitTextStroke: '3px rgba(0,0,0,0.85)',
          paintOrder: 'stroke fill',
          textShadow: '0 8px 28px rgba(0,0,0,0.95)',
          zIndex: 22,
        }}
      >
        KIM CƯƠNG
      </div>

      {/* Top Bold Question Headline */}
      <div
        style={{
          position: 'absolute',
          top: '14.5%',
          left: 48,
          right: 64,
          textAlign: 'center',
          zIndex: 30,
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [16, 0]).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '10px 30px',
            borderRadius: 999,
            backgroundColor: 'rgba(20, 16, 10, 0.88)',
            border: '2.5px solid #FFD700',
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 44,
            fontWeight: 800,
            color: '#FFD700',
            marginBottom: 14,
          }}
        >
          CÓ $30 TRIỆU USD TRONG TAY
        </div>
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.98,
            color: '#FFFFFF',
            WebkitTextStroke: '3px rgba(0,0,0,0.82)',
            paintOrder: 'stroke fill',
            textShadow: '0 10px 32px rgba(0,0,0,0.96)',
          }}
        >
          CHỌN RUBY HAY KIM CƯƠNG?
        </div>
      </div>

      {/* Bottom-Safe Comment CTA Pill */}
      {showCta && (
        <div
          style={{
            position: 'absolute',
            bottom: '23%',
            left: 56,
            right: 56,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
            opacity: ctaPop,
            transform: `scale(${interpolate(ctaPop, [0, 1], [0.85, 1]).toFixed(4)})`,
          }}
        >
          <div
            style={{
              padding: '22px 46px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #FFD700 0%, #F59E0B 100%)',
              boxShadow: '0 14px 40px rgba(0,0,0,0.75)',
              fontFamily: HERITAGE_FONTS.display,
              fontSize: 52,
              fontWeight: 800,
              color: '#14110C',
              letterSpacing: '0.02em',
            }}
          >
            BÌNH LUẬN CHO HUYK BIẾT NHÉ
          </div>
        </div>
      )}
    </div>
  );
};
