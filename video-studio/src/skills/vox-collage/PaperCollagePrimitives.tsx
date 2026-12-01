import React from 'react';
import { Img, staticFile } from 'remotion';
import type { CutoutFallbackIcon, VoxMasthead } from './types';

export const VOX_COLORS = {
  paperBase: '#EAE4D7',
  paperLight: '#F4EFE4',
  ink: '#1B1917',
  crimson: '#C13224',
  sage: '#507E74',
  tagBlue: '#3B90B6',
} as const;

export const FONT_CONDENSED = '"Roboto Condensed", sans-serif';
export const FONT_SERIF = '"Times New Roman", Georgia, serif';
export const FONT_SANS = '"Montserrat", sans-serif';

export const ArchivalPaperBackdrop: React.FC<{ isCrimson?: boolean }> = ({
  isCrimson = false,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: isCrimson ? VOX_COLORS.crimson : VOX_COLORS.paperBase,
        overflow: 'hidden',
      }}
    >
      {/* Subtle broadsheet paper grid & warm radial paper vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isCrimson
            ? 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.18) 100%)'
            : 'linear-gradient(rgba(27,25,23,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(27,25,23,0.025) 1px, transparent 1px)',
          backgroundSize: isCrimson ? 'auto' : '36px 36px',
          pointerEvents: 'none',
        }}
      />
      {/* Central vertical newspaper fold crease shadow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '48.5%',
          width: '3%',
          background:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(27,25,23,0.07) 50%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export const MastheadHeader: React.FC<{
  masthead: VoxMasthead;
  inverted?: boolean;
}> = ({ masthead, inverted = false }) => {
  const inkCol = inverted ? 'rgba(255, 255, 255, 0.9)' : VOX_COLORS.ink;
  const subRule = inverted ? 'rgba(255, 255, 255, 0.35)' : 'rgba(27, 25, 23, 0.4)';

  return (
    <div
      style={{
        position: 'absolute',
        top: '12.2%',
        left: '6.5%',
        right: '6.5%',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <div style={{ height: 2.5, backgroundColor: inkCol }} />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '9px 2px',
          fontFamily: FONT_SANS,
          fontWeight: 600,
          fontSize: 17,
          letterSpacing: '0.12em',
          color: inkCol,
          textTransform: 'uppercase',
        }}
      >
        <span>{masthead.left}</span>
        <span>{masthead.center}</span>
        <span>{masthead.right}</span>
      </div>
      <div style={{ height: 1, backgroundColor: subRule }} />
    </div>
  );
};

export const HalftoneAndCompass: React.FC<{
  showCompass?: boolean;
  centerY?: number;
}> = ({ showCompass = true, centerY = 920 }) => {
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <pattern id="vox-halftone" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="2.2" fill="rgba(27,25,23,0.16)" />
        </pattern>
      </defs>
      {/* Decorative ink dot sweep */}
      <circle cx="810" cy={centerY + 130} r="170" fill="url(#vox-halftone)" opacity={0.75} />
      <circle cx="195" cy={centerY + 40} r="135" fill="url(#vox-halftone)" opacity={0.55} />

      {showCompass && (
        <g stroke="rgba(27,25,23,0.16)" fill="none" strokeWidth="1.5">
          <circle cx="540" cy={centerY} r="365" strokeDasharray="5 6" />
          <circle cx="540" cy={centerY} r="430" />
          <line x1="90" y1={centerY} x2="990" y2={centerY} strokeOpacity={0.4} />
          <line x1="540" y1={centerY - 460} x2="540" y2={centerY + 460} strokeOpacity={0.4} />
        </g>
      )}
    </svg>
  );
};

const FallbackVectorArtwork: React.FC<{ icon: CutoutFallbackIcon; width: number }> = ({
  icon,
  width,
}) => {
  const h = Math.round(width * 0.72);
  if (icon === 'portrait') {
    return (
      <svg width={width} height={width} viewBox="0 0 200 200" style={{ display: 'block' }}>
        <rect width="200" height="200" fill="#2A2724" />
        <circle cx="100" cy="72" r="34" fill="#D9D4CA" />
        <path d="M 42 195 C 45 142 155 142 158 195 Z" fill="#181614" stroke="#E5E0D5" strokeWidth="4" />
        <circle cx="87" cy="70" r="8" fill="none" stroke="#181614" strokeWidth="2.5" />
        <circle cx="113" cy="70" r="8" fill="none" stroke="#181614" strokeWidth="2.5" />
        <line x1="95" y1="70" x2="105" y2="70" stroke="#181614" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === 'cash_stack') {
    return (
      <svg width={width} height={h} viewBox="0 0 280 200" style={{ display: 'block' }}>
        <polygon points="30,115 215,155 255,95 75,60" fill="#D7D2C3" stroke="#1B1917" strokeWidth="3" />
        <polygon points="30,115 30,152 215,192 215,155" fill="#9E998B" stroke="#1B1917" strokeWidth="3" />
        <polygon points="215,155 215,192 255,130 255,95" fill="#6F6B61" stroke="#1B1917" strokeWidth="3" />
        <polygon points="108,82 182,97 166,128 92,113" fill="#46433C" />
        <circle cx="140" cy="106" r="14" fill="#EAE4D7" />
      </svg>
    );
  }
  if (icon === 'truck') {
    return (
      <svg width={width} height={h} viewBox="0 0 280 180" style={{ display: 'block' }}>
        <rect x="20" y="128" width="240" height="8" fill="#1B1917" />
        <rect x="92" y="34" width="160" height="86" fill="#E4DFD4" stroke="#1B1917" strokeWidth="4" />
        <polygon points="30,120 90,120 90,54 52,54 30,86" fill="#C4BFB2" stroke="#1B1917" strokeWidth="4" />
        <polygon points="48,66 78,66 78,90 38,90" fill="#292724" />
        <circle cx="62" cy="128" r="20" fill="#1B1917" stroke="#FAF8F4" strokeWidth="4" />
        <circle cx="195" cy="128" r="20" fill="#1B1917" stroke="#FAF8F4" strokeWidth="4" />
      </svg>
    );
  }
  if (icon === 'trash_bag') {
    return (
      <svg width={width} height={width} viewBox="0 0 200 200" style={{ display: 'block' }}>
        <path
          d="M 78 38 L 122 38 L 112 58 C 155 75 166 135 152 172 C 132 184 68 184 48 172 C 34 135 45 75 88 58 Z"
          fill="#201E1C"
          stroke="#403C38"
          strokeWidth="3"
        />
        <rect x="85" y="52" width="30" height="8" rx="3" fill="#B5903A" />
      </svg>
    );
  }
  if (icon === 'monument_de') {
    return (
      <svg width={width} height={width} viewBox="0 0 220 200" style={{ display: 'block' }}>
        <rect x="25" y="45" width="170" height="22" fill="#D5D0C5" stroke="#1B1917" strokeWidth="3" />
        <rect x="78" y="18" width="64" height="26" fill="#3B3834" />
        {[38, 68, 98, 128, 158, 178].map((x) => (
          <rect key={x} x={x} y="67" width="12" height="110" fill="#DFDAD0" stroke="#1B1917" strokeWidth="2.5" />
        ))}
        <rect x="18" y="176" width="184" height="14" fill="#1B1917" />
      </svg>
    );
  }
  if (icon === 'monument_us') {
    return (
      <svg width={width} height={width} viewBox="0 0 200 220" style={{ display: 'block' }}>
        <path d="M 65 210 L 82 115 L 118 115 L 135 210 Z" fill="#8C9794" stroke="#1B1917" strokeWidth="3" />
        <circle cx="100" cy="88" r="20" fill="#A5B0AD" stroke="#1B1917" strokeWidth="3" />
        <line x1="65" y1="125" x2="48" y2="48" stroke="#1B1917" strokeWidth="8" />
        <circle cx="46" cy="36" r="10" fill="#D8A74B" stroke="#1B1917" strokeWidth="2.5" />
      </svg>
    );
  }
  // 'landfill'
  return (
    <svg width={width} height={h} viewBox="0 0 280 180" style={{ display: 'block' }}>
      <rect width="280" height="180" fill="#D8D2C5" />
      <path d="M 0 130 Q 65 78 135 108 T 280 95 L 280 180 L 0 180 Z" fill="#322F2B" />
      <path d="M 30 155 Q 110 112 200 142 T 280 138 L 280 180 L 0 180 Z" fill="#1B1917" />
    </svg>
  );
};

export const PaperCutoutFrame: React.FC<{
  cutoutSrc?: string;
  fallbackIcon?: CutoutFallbackIcon;
  width: number;
  rotateDeg?: number;
  badgePrimary?: string;
  badgeSecondary?: string;
}> = ({
  cutoutSrc,
  fallbackIcon = 'portrait',
  width,
  rotateDeg = 0,
  badgePrimary,
  badgeSecondary,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `rotate(${rotateDeg}deg)`,
        filter: 'drop-shadow(0 14px 28px rgba(27, 25, 23, 0.24))',
      }}
    >
      <div
        style={{
          padding: 9,
          backgroundColor: '#FAF8F4',
          display: 'inline-block',
        }}
      >
        {cutoutSrc ? (
          <Img
            src={staticFile(cutoutSrc)}
            style={{
              width,
              height: 'auto',
              display: 'block',
              filter: 'grayscale(100%) contrast(1.12)',
            }}
          />
        ) : (
          <FallbackVectorArtwork icon={fallbackIcon} width={width} />
        )}
      </div>

      {(badgePrimary || badgeSecondary) && (
        <div
          style={{
            position: 'absolute',
            left: -24,
            bottom: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 4,
          }}
        >
          {badgePrimary && (
            <span
              style={{
                backgroundColor: VOX_COLORS.tagBlue,
                color: '#FFFFFF',
                fontFamily: FONT_SANS,
                fontWeight: 700,
                fontSize: 18,
                padding: '4px 10px',
                letterSpacing: '0.04em',
              }}
            >
              {badgePrimary}
            </span>
          )}
          {badgeSecondary && (
            <span
              style={{
                backgroundColor: 'rgba(59, 144, 182, 0.22)',
                color: VOX_COLORS.tagBlue,
                fontFamily: FONT_SANS,
                fontWeight: 700,
                fontSize: 16,
                padding: '3px 9px',
                letterSpacing: '0.04em',
              }}
            >
              {badgeSecondary}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export const TornNewspaperSheet: React.FC<{
  paperName: string;
  section?: string;
  date?: string;
  articleHeadline: string;
  leftCol?: string;
  rightCol?: string;
  sourceNote?: string;
  cutoutSrc?: string;
  fallbackIcon?: CutoutFallbackIcon;
  highlightT: number;
}> = ({
  paperName,
  section = 'KINH DOANH',
  date = '',
  articleHeadline,
  leftCol = '',
  rightCol = '',
  sourceNote,
  cutoutSrc,
  fallbackIcon = 'landfill',
  highlightT,
}) => {
  return (
    <div style={{ width: '88%', margin: '0 auto' }}>
      <div
        style={{
          filter: 'drop-shadow(0 18px 34px rgba(27, 25, 23, 0.18))',
          transform: 'rotate(-0.6deg)',
        }}
      >
        <div
          style={{
            backgroundColor: VOX_COLORS.paperLight,
            padding: '32px 36px 56px 36px',
            color: VOX_COLORS.ink,
            clipPath:
              'polygon(0 0, 100% 0, 100% 94%, 93% 97%, 85% 93%, 76% 98%, 68% 94%, 58% 99%, 49% 94%, 40% 98%, 31% 93%, 22% 98%, 12% 94%, 4% 98%, 0 95%)',
          }}
        >
          <div style={{ height: 2, backgroundColor: VOX_COLORS.ink, marginBottom: 14 }} />
          <div
            style={{
              textAlign: 'center',
              fontFamily: FONT_SERIF,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.05,
              marginBottom: 12,
            }}
          >
            {paperName}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderTop: `1px solid ${VOX_COLORS.ink}`,
              borderBottom: `1.5px solid ${VOX_COLORS.ink}`,
              padding: '6px 0',
              fontFamily: FONT_SANS,
              fontWeight: 600,
              fontSize: 16,
              letterSpacing: '0.06em',
              marginBottom: 18,
            }}
          >
            <span>{section}</span>
            <span>{date}</span>
          </div>

          <div
            style={{
              fontFamily: FONT_SERIF,
              fontWeight: 700,
              fontSize: 42,
              lineHeight: 1.18,
              marginBottom: 20,
            }}
          >
            {articleHeadline}
          </div>

          <div
            style={{
              marginBottom: 20,
              overflow: 'hidden',
              border: '1px solid rgba(27,25,23,0.2)',
            }}
          >
            {cutoutSrc ? (
              <Img
                src={staticFile(cutoutSrc)}
                style={{
                  width: '100%',
                  height: 290,
                  objectFit: 'cover',
                  filter: 'grayscale(100%) contrast(1.15)',
                  display: 'block',
                }}
              />
            ) : (
              <div style={{ display: 'flex', justifyContent: 'center', background: '#D8D2C5' }}>
                <FallbackVectorArtwork icon={fallbackIcon} width={420} />
              </div>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
              fontFamily: FONT_SANS,
              fontSize: 20,
              lineHeight: 1.45,
              color: 'rgba(27,25,23,0.88)',
            }}
          >
            <div>{leftCol}</div>
            <div
              style={{
                background:
                  highlightT > 0.2
                    ? 'linear-gradient(180deg, rgba(250,204,21,0.25) 0%, rgba(250,204,21,0.18) 100%)'
                    : 'transparent',
                padding: '2px 4px',
              }}
            >
              {rightCol}
            </div>
          </div>
        </div>
      </div>

      {sourceNote && (
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_SANS,
            fontWeight: 600,
            fontSize: 17,
            letterSpacing: '0.05em',
            color: 'rgba(27, 25, 23, 0.45)',
          }}
        >
          {sourceNote}
        </div>
      )}
    </div>
  );
};

export const ProgressiveSubtitleBar: React.FC<{
  text?: string;
  progress: number;
  inverted?: boolean;
}> = ({ text, progress, inverted = false }) => {
  if (!text) return null;
  const words = text.trim().split(/\s+/);
  const revealedWords = progress * words.length;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '20.5%',
        left: '8%',
        right: '14%',
        zIndex: 60,
        textAlign: 'center',
        pointerEvents: 'none',
        fontFamily: FONT_SANS,
        fontWeight: 600,
        fontSize: 31,
        lineHeight: 1.38,
      }}
    >
      {words.map((word, idx) => {
        const isSpoken = idx < revealedWords;
        const activeColor = inverted ? '#FFFFFF' : VOX_COLORS.ink;
        const mutedColor = inverted
          ? 'rgba(255, 255, 255, 0.44)'
          : 'rgba(27, 25, 23, 0.34)';
        return (
          <span
            key={`sub-${idx}`}
            style={{
              color: isSpoken ? activeColor : mutedColor,
              transition: 'color 90ms linear',
            }}
          >
            {word}
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};
