import React from 'react';
import { Img, OffthreadVideo, interpolate, staticFile } from 'remotion';
import type { MediaSlot, MotifPreset, SafeZoneMode, SubtitlePillCue } from './types';

export const HERITAGE_COLORS = {
  noir: '#0E0D0B',
  noirDeep: '#090807',
  hydroTop: '#0A131C',
  hydroBottom: '#070D14',
  champagneCream: '#EDE0C4',
  champagneGold: '#E8D7B4',
  ivoryWhite: '#F7F5F0',
  warmTaupe: '#C8BCA6',
  slateSilver: '#A3B1C0',
  hairline: '#D8C7A8',
  pillBg: 'rgba(0, 0, 0, 0.62)',
} as const;

export const HERITAGE_FONTS = {
  display: '"Roboto Condensed", "Impact", sans-serif',
  // Keep Times New Roman before Georgia so Chromium renders combined Vietnamese italics cleanly
  serif: '"Times New Roman", Georgia, serif',
  sans: '"Montserrat", sans-serif',
} as const;

/** Normalized SVG contour paths in a 400 x 520 coordinate space */
export const MOTIF_SVG_PATHS: Record<Exclude<MotifPreset, 'custom'>, string> = {
  teardrop:
    'M 225 96 C 242 36 172 34 176 116 C 179 180 120 264 114 342 C 107 430 156 474 202 474 C 254 474 294 424 282 338 C 271 258 214 198 212 138',
  heart:
    'M 200 185 C 148 112 68 148 76 238 C 84 328 176 410 200 442 C 224 410 316 328 324 238 C 332 148 252 112 200 185 Z',
  clover_quatrefoil:
    'M 200 84 C 246 84 268 122 252 166 C 296 150 334 172 334 218 C 334 264 296 286 252 270 C 268 314 246 352 200 352 C 154 352 132 314 148 270 C 104 286 66 264 66 218 C 66 172 104 150 148 166 C 132 122 154 84 200 84 Z',
  oval_link:
    'M 200 96 C 262 96 296 154 296 258 C 296 362 262 420 200 420 C 138 420 104 362 104 258 C 104 154 138 96 200 96 Z M 200 154 C 166 154 150 192 150 258 C 150 324 166 362 200 362 C 234 362 250 324 250 258 C 250 192 234 154 200 154 Z',
  diamond_marquise:
    'M 200 76 L 314 258 L 200 442 L 86 258 Z M 200 128 L 270 258 L 200 390 L 130 258 Z',
  serpent_drop:
    'M 192 78 C 246 78 262 126 218 164 C 176 200 248 240 242 294 C 276 322 284 378 262 424 C 244 462 158 464 138 424 C 114 378 130 318 176 276 C 206 248 148 202 184 150',
};

export function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

export function resolveMediaSrc(rawSrc?: string): string | undefined {
  if (!rawSrc) return undefined;
  const trimmed = rawSrc.trim();
  if (!trimmed) return undefined;
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('file://')
  ) {
    return trimmed;
  }
  return staticFile(trimmed.replace(/^\/+/, ''));
}

function isVideoPath(src: string, explicitType?: 'video' | 'image'): boolean {
  if (explicitType) return explicitType === 'video';
  return /\.(mp4|mov|webm|mkv|m4v)(\?.*)?$/i.test(src);
}

export const MediaSlotLayer: React.FC<{
  media?: MediaSlot;
  fps: number;
  fallbackLabel?: string;
  warmTone?: boolean;
}> = ({ media, fps, fallbackLabel, warmTone = true }) => {
  const resolved = resolveMediaSrc(media?.src);
  const objectPos = media?.objectPosition ?? '50% 42%';

  if (!resolved) {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: warmTone
            ? 'radial-gradient(circle at 50% 38%, #2E251B 0%, #16120E 58%, #0B0A08 100%)'
            : 'radial-gradient(circle at 50% 42%, #1D252C 0%, #0E1318 65%, #07090C 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 36,
        }}
      >
        {fallbackLabel ? (
          <div
            style={{
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 20,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(237, 224, 196, 0.32)',
              textAlign: 'center',
              maxWidth: '75%',
            }}
          >
            {fallbackLabel}
          </div>
        ) : null}
      </div>
    );
  }

  const startFrames = Math.max(0, Math.round((media?.startFromSec ?? 0) * fps));

  if (isVideoPath(resolved, media?.mediaType)) {
    return (
      <OffthreadVideo
        src={resolved}
        startFrom={startFrames}
        muted={media?.muted ?? true}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: objectPos,
        }}
      />
    );
  }

  return (
    <Img
      src={resolved}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: objectPos,
      }}
    />
  );
};

export const VelvetStudioBackdrop: React.FC<{
  tone?: 'velvet_noir' | 'midnight_hydro';
}> = ({ tone = 'velvet_noir' }) => {
  const isHydro = tone === 'midnight_hydro';
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: isHydro ? HERITAGE_COLORS.hydroTop : HERITAGE_COLORS.noir,
        backgroundImage: isHydro
          ? 'radial-gradient(circle at 50% 47%, rgba(112, 168, 212, 0.14) 0%, rgba(10, 19, 28, 0.4) 48%, #070D14 95%)'
          : 'radial-gradient(circle at 50% 48%, rgba(218, 195, 152, 0.085) 0%, rgba(14, 13, 11, 0) 64%)',
      }}
    />
  );
};

export const ProgressiveMotifOutline: React.FC<{
  preset: MotifPreset;
  customPath?: string;
  progress: number;
  strokeOpacity?: number;
}> = ({ preset, customPath, progress, strokeOpacity = 0.88 }) => {
  const d =
    preset === 'custom' && customPath
      ? customPath
      : MOTIF_SVG_PATHS[preset === 'custom' ? 'teardrop' : preset];

  const dashOffset = interpolate(clamp01(progress), [0, 1], [1000, 0]);

  return (
    <svg
      width={390}
      height={507}
      viewBox="0 0 400 520"
      style={{
        overflow: 'visible',
        filter: 'drop-shadow(0 0 12px rgba(232, 215, 180, 0.22))',
      }}
    >
      <path
        d={d}
        fill="none"
        stroke={HERITAGE_COLORS.champagneGold}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1000}
        strokeDasharray={1000}
        strokeDashoffset={dashOffset}
        opacity={strokeOpacity}
      />
    </svg>
  );
};

const SingleSculptedTeardropSvg: React.FC<{
  width: number;
  height: number;
  idSuffix: string;
}> = ({ width, height, idSuffix }) => (
  <svg width={width} height={height} viewBox="0 0 180 280" style={{ overflow: 'visible' }}>
    <defs>
      <linearGradient id={`goldBody-${idSuffix}`} x1="18%" y1="8%" x2="86%" y2="92%">
        <stop offset="0%" stopColor="#FFF0C8" />
        <stop offset="28%" stopColor="#E4BE74" />
        <stop offset="62%" stopColor="#B8893D" />
        <stop offset="86%" stopColor="#F1D494" />
        <stop offset="100%" stopColor="#7C5620" />
      </linearGradient>
      <radialGradient id={`goldSpecular-${idSuffix}`} cx="36%" cy="62%" r="36%">
        <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.92} />
        <stop offset="45%" stopColor="#F5DBA0" stopOpacity={0.38} />
        <stop offset="100%" stopColor="#B8893D" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* Wire hook */}
    <path
      d="M 102 44 C 110 12 72 10 76 58 C 78 90 90 122 90 140"
      fill="none"
      stroke={`url(#goldBody-${idSuffix})`}
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* Teardrop bulbous volume */}
    <path
      d="M 90 132 C 62 162 42 192 42 224 C 42 252 63 268 90 268 C 117 268 138 252 138 224 C 138 192 118 162 90 132 Z"
      fill={`url(#goldBody-${idSuffix})`}
    />
    <ellipse cx={76} cy={218} rx={22} ry={34} fill={`url(#goldSpecular-${idSuffix})`} />
  </svg>
);

export const ProceduralGoldenTeardrop: React.FC<{
  variant: 'single' | 'pair';
  scale?: number;
}> = ({ variant, scale = 1 }) => {
  if (variant === 'single') {
    return (
      <div
        style={{
          transform: `scale(${scale})`,
          filter: 'drop-shadow(0 28px 36px rgba(0, 0, 0, 0.72))',
        }}
      >
        <SingleSculptedTeardropSvg width={250} height={388} idSuffix="single" />
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        transform: `scale(${scale})`,
        filter: 'drop-shadow(0 28px 36px rgba(0, 0, 0, 0.72))',
      }}
    >
      <div style={{ transform: 'translateY(-14px) rotate(-6deg)' }}>
        <SingleSculptedTeardropSvg width={185} height={288} idSuffix="pair-l" />
      </div>
      <div style={{ transform: 'translateY(14px) rotate(6deg)' }}>
        <SingleSculptedTeardropSvg width={185} height={288} idSuffix="pair-r" />
      </div>
    </div>
  );
};

export const ProceduralWaterDropletAndRipples: React.FC<{
  dropProgress: number;
  ripplePhase: number;
  opacity: number;
}> = ({ dropProgress, ripplePhase, opacity }) => {
  const dropOffsetY = interpolate(clamp01(dropProgress), [0, 1], [-180, 0]);
  const rings = [0, 0.33, 0.66];

  return (
    <div
      style={{
        position: 'relative',
        width: 520,
        height: 460,
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={520} height={460} viewBox="0 0 520 460" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="hydroDropGrad" cx="38%" cy="60%" r="48%">
            <stop offset="0%" stopColor="#F2FBFF" stopOpacity={0.95} />
            <stop offset="52%" stopColor="#7BB8D8" stopOpacity={0.62} />
            <stop offset="100%" stopColor="#1D445E" stopOpacity={0.85} />
          </radialGradient>
        </defs>
        {/* Concentric elliptical water ripples */}
        {rings.map((offset, idx) => {
          const p = (ripplePhase + offset) % 1;
          const rx = 56 + p * 185;
          const ry = 16 + p * 54;
          const ringAlpha = (1 - p) * 0.45;
          return (
            <ellipse
              key={idx}
              cx={260}
              cy={315}
              rx={rx}
              ry={ry}
              fill="none"
              stroke={HERITAGE_COLORS.slateSilver}
              strokeWidth={1.6}
              opacity={ringAlpha}
            />
          );
        })}

        {/* Refractive crystal droplet */}
        <g transform={`translate(0, ${dropOffsetY})`}>
          <path
            d="M 260 112 C 232 158 208 202 208 242 C 208 278 231 300 260 300 C 289 300 312 278 312 242 C 312 202 288 158 260 112 Z"
            fill="url(#hydroDropGrad)"
            stroke="rgba(225, 245, 255, 0.72)"
            strokeWidth={1.5}
          />
          <ellipse cx={244} cy={234} rx={12} ry={28} fill="rgba(255,255,255,0.65)" />
        </g>
      </svg>
    </div>
  );
};

export const ProceduralArchivalPressCard: React.FC<{
  masthead?: string;
  subhead?: string;
  headline?: string;
  columns?: string[];
  portraitSrc?: string;
  productSrc?: string;
}> = ({
  masthead = 'TIFFANY & CO.',
  subhead = 'NEW YORK · 1974',
  headline = 'NEW SILHOUETTES JOIN THE ARCHIVE',
  columns = [
    'Sculptural minimalism enters fifth-avenue high jewelry with organic forms.',
    'Pure metal curves mirror everyday elegance in a quiet departure from ornate stones.',
  ],
  portraitSrc,
  productSrc,
}) => {
  const resolvedPortrait = resolveMediaSrc(portraitSrc);
  const resolvedProduct = resolveMediaSrc(productSrc);

  return (
    <div
      style={{
        width: 790,
        height: 515,
        backgroundColor: '#E9E4D8',
        backgroundImage:
          'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(212,202,184,0.3) 100%)',
        borderRadius: 6,
        boxShadow: '0 32px 72px rgba(0, 0, 0, 0.72)',
        padding: 26,
        display: 'grid',
        gridTemplateColumns: '1.05fr 0.95fr',
        gap: 22,
        color: '#1A1815',
        border: '1px solid rgba(255,255,255,0.35)',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Left column: B&W portrait frame + editorial column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            backgroundColor: '#2B2926',
            borderRadius: 3,
            overflow: 'hidden',
            position: 'relative',
            border: '1px solid rgba(0,0,0,0.2)',
          }}
        >
          {resolvedPortrait ? (
            <Img
              src={resolvedPortrait}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 24%',
                filter: 'grayscale(100%) contrast(1.1)',
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(160deg, #433E38 0%, #1F1D1A 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#CFC6B6',
                fontFamily: HERITAGE_FONTS.serif,
                fontStyle: 'italic',
                fontSize: 24,
              }}
            >
              Archival Portrait Plate
            </div>
          )}
        </div>
        <div
          style={{
            fontFamily: HERITAGE_FONTS.serif,
            fontSize: 15,
            lineHeight: 1.4,
            color: '#2A2621',
          }}
        >
          {columns[0] ?? ''}
        </div>
      </div>

      {/* Right column: Masthead + robin's-egg blue presentation accent */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          borderLeft: '1px solid rgba(26, 24, 21, 0.25)',
          paddingLeft: 18,
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 12,
              letterSpacing: '0.2em',
              color: '#5B5347',
            }}
          >
            {subhead}
          </div>
          <div
            style={{
              fontFamily: HERITAGE_FONTS.serif,
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: '0.05em',
              marginTop: 3,
              paddingBottom: 8,
              borderBottom: '1px solid rgba(26, 24, 21, 0.35)',
            }}
          >
            {masthead}
          </div>
          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize: 20,
              fontWeight: 800,
              lineHeight: 1.1,
              marginTop: 8,
              textTransform: 'uppercase',
            }}
          >
            {headline}
          </div>
        </div>

        <div
          style={{
            height: 170,
            backgroundColor: '#7CCAC4',
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            position: 'relative',
            padding: resolvedProduct ? 10 : 0,
            boxSizing: 'border-box',
          }}
        >
          {resolvedProduct ? (
            <Img
              src={resolvedProduct}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 50%',
                borderRadius: 3,
              }}
            />
          ) : (
            <div style={{ transform: 'scale(0.38)' }}>
              <ProceduralGoldenTeardrop variant="pair" />
            </div>
          )}
        </div>

        <div
          style={{
            fontFamily: HERITAGE_FONTS.serif,
            fontSize: 13.5,
            lineHeight: 1.32,
            color: '#2E2A25',
          }}
        >
          {columns[1] ?? ''}
        </div>
      </div>
    </div>
  );
};

export const WarmExposureFlash: React.FC<{ localFrame: number; fps: number }> = ({
  localFrame,
  fps,
}) => {
  const flashFrames = Math.max(4, Math.round(0.22 * fps));
  if (localFrame < 0 || localFrame > flashFrames) return null;

  const progress = localFrame / flashFrames;
  const opacity =
    progress < 0.28
      ? interpolate(progress, [0, 0.28], [0, 0.78])
      : interpolate(progress, [0.28, 1], [0.78, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background:
          'radial-gradient(circle at 50% 45%, rgba(255, 246, 224, 0.96) 0%, rgba(235, 212, 172, 0.72) 55%, rgba(210, 178, 130, 0.35) 100%)',
        opacity,
      }}
    />
  );
};

export const HeritagePillSubtitles: React.FC<{
  subtitles: SubtitlePillCue[];
  timeSec: number;
  safeZoneMode?: SafeZoneMode;
  bottomOverridePct?: string;
}> = ({ subtitles, timeSec, safeZoneMode = 'classic_12pct', bottomOverridePct }) => {
  const active = subtitles.find(
    (s) => timeSec >= s.startSec && timeSec <= s.endSec,
  );
  if (!active || active.lines.length === 0) return null;

  const bottomCss =
    bottomOverridePct ??
    (safeZoneMode === 'reels_safe_22pct' ? '22.5%' : '12%');

  const lineWords = active.lines.map((l) => l.trim().split(/\s+/).filter(Boolean));
  const totalWords = lineWords.reduce((sum, arr) => sum + arr.length, 0);
  const span = Math.max(0.25, active.endSec - active.startSec - 0.1);
  const progress = clamp01((timeSec - active.startSec) / span);
  const activeWordIdx = Math.min(
    Math.max(0, totalWords - 1),
    Math.floor(progress * Math.max(1, totalWords)),
  );

  let runningIdx = 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 48,
        right: 48,
        bottom: bottomCss,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {lineWords.map((words, idx) => (
        <span
          key={idx}
          style={{
            display: 'inline-block',
            backgroundColor: HERITAGE_COLORS.pillBg,
            color: '#FFFFFF',
            fontFamily: HERITAGE_FONTS.sans,
            fontWeight: 500,
            fontSize: 28,
            lineHeight: 1.32,
            padding: '5px 18px',
            borderRadius: 10,
            textAlign: 'center',
            backdropFilter: 'blur(4px)',
          }}
        >
          {words.map((word, wIdx) => {
            const globalIdx = runningIdx;
            runningIdx += 1;
            const isCurrent = globalIdx === activeWordIdx;
            const isSpoken = globalIdx < activeWordIdx;
            return (
              <span
                key={wIdx}
                style={{
                  display: 'inline-block',
                  marginLeft: wIdx > 0 ? 7 : 0,
                  color: isCurrent
                    ? '#FFE5A3'
                    : isSpoken
                      ? '#FFFFFF'
                      : 'rgba(255, 255, 255, 0.46)',
                  fontWeight: isCurrent ? 700 : 500,
                  transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                  textShadow: isCurrent
                    ? '0 0 18px rgba(255, 224, 140, 0.86)'
                    : 'none',
                }}
              >
                {word}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};
