import React from 'react';
import {
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_CONDENSED, SAFE_ZONES } from '../styles';
import { HUYK_PACED_VIDEO_SRC, computeSafeStartFrom } from './VideoTemplatesV2';
import { CoachCover3DCutaway, ArtDecoRail3DCutaway, ZipBraceletCardVisual } from './Cutaway3D';

export const BRIGHT_PALETTE = {
  bgGradient: 'linear-gradient(180deg, #FCF9F3 0%, #EFE6D6 100%)',
  cardBg: '#FFFFFF',
  charcoal: '#16161C',
  slate: '#474752',
  goldDark: '#9A7209',
  goldBorder: '#D4AF37',
  goldSoft: '#FFF7DF',
  burgundy: '#9B1C26',
  burgundySoft: '#FDF1F2',
  emerald: '#15803D',
  emeraldSoft: '#EEF9F1',
};

// ---------------------------------------------------------------------------
// Shared Museum Header (Safe Zones: Top 15% = 292px, Right 15% = 168px)
// ---------------------------------------------------------------------------
export const EditorialHeader: React.FC<{
  eraTag: string;
  headline: string;
  tone?: 'charcoal' | 'burgundy' | 'emerald' | 'gold';
}> = ({ eraTag, headline, tone = 'charcoal' }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const dy = interpolate(frame, [0, 10], [10, 0], { extrapolateRight: 'clamp' });

  const pillBg =
    tone === 'burgundy'
      ? BRIGHT_PALETTE.burgundy
      : tone === 'emerald'
      ? BRIGHT_PALETTE.emerald
      : tone === 'gold'
      ? BRIGHT_PALETTE.goldDark
      : BRIGHT_PALETTE.charcoal;

  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE_ZONES.top,
        left: 52,
        right: 168,
        zIndex: 30,
        opacity: op,
        transform: `translateY(${dy}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          backgroundColor: pillBg,
          color: '#FFFFFF',
          fontFamily: FONT_CONDENSED,
          fontWeight: 800,
          fontSize: 25,
          letterSpacing: 1.2,
          padding: '6px 16px',
          borderRadius: 10,
          textTransform: 'uppercase',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
        }}
      >
        {eraTag}
      </div>
      <div
        style={{
          fontFamily: FONT_CONDENSED,
          fontWeight: 900,
          fontSize: headline.length > 33 ? 40 : headline.length > 29 ? 43 : 46,
          lineHeight: 1.12,
          color: BRIGHT_PALETTE.charcoal,
          textTransform: 'uppercase',
          marginTop: 10,
          letterSpacing: 0.2,
        }}
      >
        {headline}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Shared Lower-Half Real Lip-Synced HuyK for Bright Split Layout
// ---------------------------------------------------------------------------
export const BrightLiveHuyKBottom: React.FC<{
  globalFrom: number;
  durationInFrames: number;
}> = ({ globalFrom, durationInFrames }) => {
  const frame = useCurrentFrame();
  const safeStartFrom = computeSafeStartFrom(globalFrom, durationInFrames);
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 1090,
        height: 830,
        borderTop: `5px solid ${BRIGHT_PALETTE.goldBorder}`,
        overflow: 'hidden',
        boxShadow: '0 -10px 28px rgba(22, 22, 28, 0.14)',
        backgroundColor: '#121216',
        zIndex: 15,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: -575,
          width: 1080,
          height: 1920,
          transform: `scale(${scale})`,
          transformOrigin: '50% 42%',
          filter: 'brightness(1.06) contrast(1.02)',
        }}
      >
        <OffthreadVideo
          src={staticFile(HUYK_PACED_VIDEO_SRC)}
          startFrom={safeStartFrom}
          muted
          style={{ width: 1080, height: 1920, objectFit: 'cover' }}
        />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 1. Bright Hook Split (0 - 4.21s)
// ---------------------------------------------------------------------------
export const BrightHookSplit: React.FC<{
  videoSrc: string;
  eraTag: string;
  headline: string;
  caption: string;
  globalFrom: number;
  durationInFrames: number;
}> = ({ videoSrc, eraTag, headline, caption, globalFrom, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame, fps, config: { damping: 16, stiffness: 165 } });

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} tone="charcoal" />

      <div
        style={{
          position: 'absolute',
          top: 425,
          left: 52,
          right: 168,
          height: 615,
          backgroundColor: BRIGHT_PALETTE.cardBg,
          borderRadius: 26,
          border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
          boxShadow: '0 18px 42px rgba(45, 36, 18, 0.14)',
          overflow: 'hidden',
          transform: `scale(${interpolate(cardIn, [0, 1], [0.95, 1])})`,
          opacity: cardIn,
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          playbackRate={0.85}
          muted
          style={{ width: '100%', height: 525, objectFit: 'cover' }}
        />
        <div
          style={{
            height: 90,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: BRIGHT_PALETTE.cardBg,
            borderTop: '2px solid #F0E8DC',
          }}
        >
          <span
            style={{
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 33,
              color: BRIGHT_PALETTE.charcoal,
              textTransform: 'uppercase',
            }}
          >
            {caption}
          </span>
        </div>
      </div>

      <BrightLiveHuyKBottom globalFrom={globalFrom} durationInFrames={durationInFrames} />
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. Bright Explainer With Real HuyK Bottom (Historical Context / Artifact)
// ---------------------------------------------------------------------------
export const BrightExplainerWithHost: React.FC<{
  eraTag: string;
  headline: string;
  tone?: 'charcoal' | 'burgundy' | 'emerald' | 'gold';
  primarySrc: string;
  primaryCaption: string;
  secondarySrc?: string;
  secondaryCaption?: string;
  switchSec?: number;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  globalFrom: number;
  durationInFrames: number;
}> = ({
  eraTag,
  headline,
  tone = 'charcoal',
  primarySrc,
  primaryCaption,
  secondarySrc,
  secondaryCaption,
  switchSec = 3.0,
  imageFit = 'cover',
  imageBg = '#F5EFE4',
  globalFrom,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const switchFrame = Math.round(switchSec * fps);
  const showSecond = Boolean(secondarySrc && frame >= switchFrame);
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });
  const secondFade = showSecond
    ? interpolate(frame - switchFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} tone={tone} />

      <div
        style={{
          position: 'absolute',
          top: 428,
          left: 52,
          right: 168,
          height: 612,
          backgroundColor: BRIGHT_PALETTE.cardBg,
          borderRadius: 26,
          border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
          boxShadow: '0 18px 42px rgba(45, 36, 18, 0.14)',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: 522, overflow: 'hidden', backgroundColor: imageBg }}>
          <Img
            src={staticFile(primarySrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: imageFit,
              transform: `scale(${zoom})`,
            }}
          />
          {secondarySrc && showSecond && (
            <Img
              src={staticFile(secondarySrc)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: imageFit,
                backgroundColor: imageBg,
                opacity: secondFade,
                transform: `scale(${zoom})`,
              }}
            />
          )}
        </div>
        <div
          style={{
            height: 90,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: BRIGHT_PALETTE.cardBg,
            borderTop: '2px solid #F0E8DC',
          }}
        >
          <span
            style={{
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 32,
              color: showSecond && secondaryCaption ? BRIGHT_PALETTE.burgundy : BRIGHT_PALETTE.charcoal,
              textTransform: 'uppercase',
            }}
          >
            {showSecond && secondaryCaption ? secondaryCaption : primaryCaption}
          </span>
        </div>
      </div>

      <BrightLiveHuyKBottom globalFrom={globalFrom} durationInFrames={durationInFrames} />
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. Bright Before / After Comparison (Morph OR Stacked 2-Row Museum Cards)
// ---------------------------------------------------------------------------
export interface BrightCardSpec {
  src?: string;
  customVisual?: 'zip-bracelet';
  objectPosition?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  badge: string;
  title: string;
  subtitle?: string;
  tone: 'charcoal' | 'burgundy' | 'emerald' | 'gold';
}

export const BrightBeforeAfterReveal: React.FC<{
  eraTag: string;
  headline: string;
  layout: 'morph' | 'stacked';
  revealDelaySec: number;
  before: BrightCardSpec;
  after: BrightCardSpec;
  durationInFrames: number;
}> = ({ eraTag, headline, layout, revealDelaySec, before, after, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const revealFrame = Math.round(revealDelaySec * fps);
  const revealed = frame >= revealFrame;
  const revSpring = revealed
    ? spring({ frame: frame - revealFrame, fps, config: { damping: 14, stiffness: 170 } })
    : 0;
  const card1Spring = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  const toneColors = (t: BrightCardSpec['tone']) => {
    if (t === 'burgundy') return { border: BRIGHT_PALETTE.burgundy, bg: BRIGHT_PALETTE.burgundySoft, text: BRIGHT_PALETTE.burgundy };
    if (t === 'emerald') return { border: BRIGHT_PALETTE.emerald, bg: BRIGHT_PALETTE.emeraldSoft, text: BRIGHT_PALETTE.emerald };
    if (t === 'gold') return { border: BRIGHT_PALETTE.goldDark, bg: BRIGHT_PALETTE.goldSoft, text: BRIGHT_PALETTE.goldDark };
    return { border: BRIGHT_PALETTE.charcoal, bg: '#F3EFE6', text: BRIGHT_PALETTE.charcoal };
  };

  if (layout === 'morph') {
    const active = revealed ? after : before;
    const tc = toneColors(active.tone);
    return (
      <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
        <EditorialHeader eraTag={eraTag} headline={headline} tone={revealed ? after.tone : before.tone} />

        <div
          style={{
            position: 'absolute',
            top: 430,
            left: 52,
            right: 168,
            height: 820,
            backgroundColor: BRIGHT_PALETTE.cardBg,
            borderRadius: 28,
            border: `4px solid ${tc.border}`,
            boxShadow: '0 22px 52px rgba(32, 26, 12, 0.16)',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: 690, overflow: 'hidden', backgroundColor: '#F5EFE4' }}>
            <Img
              src={staticFile(before.src || '')}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: before.objectPosition || 'center center', transform: `scale(${zoom})` }}
            />
            {revealed && (
              <Img
                src={staticFile(after.src || '')}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: after.objectPosition || 'center center',
                  opacity: interpolate(frame - revealFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }),
                  transform: `scale(${zoom})`,
                }}
              />
            )}
          </div>
          <div
            style={{
              height: 130,
              padding: '0 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              backgroundColor: tc.bg,
              borderTop: `3px solid ${tc.border}`,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 900, fontSize: 38, color: tc.text, textTransform: 'uppercase' }}>
                {active.title}
              </span>
              {active.subtitle && (
                <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 700, fontSize: 28, color: BRIGHT_PALETTE.slate }}>
                  {active.subtitle}
                </span>
              )}
            </div>
            <span
              style={{
                backgroundColor: tc.border,
                color: '#FFFFFF',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 26,
                padding: '8px 16px',
                borderRadius: 10,
                flexShrink: 0,
              }}
            >
              {active.badge}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Stacked 2 crisp horizontal museum cards (side photo + clear bold explanation)
  const renderHorizontalCard = (card: BrightCardSpec, topPx: number, sc: number, op: number) => {
    const tc = toneColors(card.tone);
    return (
      <div
        style={{
          position: 'absolute',
          top: topPx,
          left: 52,
          right: 168,
          height: 430,
          backgroundColor: BRIGHT_PALETTE.cardBg,
          borderRadius: 24,
          border: `4px solid ${tc.border}`,
          boxShadow: '0 16px 40px rgba(32, 26, 12, 0.14)',
          display: 'flex',
          alignItems: 'center',
          padding: 18,
          gap: 24,
          transform: `scale(${interpolate(sc, [0, 1], [0.92, 1])})`,
          opacity: op,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: 390,
            height: 390,
            borderRadius: 18,
            overflow: 'hidden',
            flexShrink: 0,
            border: '2px solid #EAE2D3',
            backgroundColor: card.customVisual ? '#FFFFFF' : card.imageBg || '#F5EFE4',
          }}
        >
          {card.customVisual === 'zip-bracelet' ? (
            <ZipBraceletCardVisual />
          ) : (
            <Img
              src={staticFile(card.src || '')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: card.imageFit || 'cover',
                objectPosition: card.objectPosition || 'center center',
              }}
            />
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
          <span
            style={{
              alignSelf: 'flex-start',
              backgroundColor: tc.border,
              color: '#FFFFFF',
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 26,
              padding: '6px 14px',
              borderRadius: 8,
              textTransform: 'uppercase',
            }}
          >
            {card.badge}
          </span>
          <div
            style={{
              fontFamily: FONT_CONDENSED,
              fontWeight: 900,
              fontSize: 40,
              lineHeight: 1.15,
              color: BRIGHT_PALETTE.charcoal,
              textTransform: 'uppercase',
            }}
          >
            {card.title}
          </div>
          {card.subtitle && (
            <div
              style={{
                fontFamily: FONT_CONDENSED,
                fontWeight: 700,
                fontSize: 28,
                lineHeight: 1.22,
                color: BRIGHT_PALETTE.slate,
              }}
            >
              {card.subtitle}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} />
      {renderHorizontalCard(before, 425, card1Spring, card1Spring)}
      {revealed && renderHorizontalCard(after, 895, revSpring, revSpring)}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 4. Bright 3 Keepsakes Infographic Board (Perfume / Secret Letter / Portrait)
// ---------------------------------------------------------------------------
export interface KeepsakeRowSpec {
  src: string;
  tag: string;
  title: string;
  desc: string;
  delaySec: number;
}

export const BrightThreeKeepsakesBoard: React.FC<{
  eraTag: string;
  headline: string;
  dismissNote: string;
  rows: [KeepsakeRowSpec, KeepsakeRowSpec, KeepsakeRowSpec];
}> = ({ eraTag, headline, dismissNote, rows }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} tone="emerald" />

      {/* Dismiss myth banner */}
      <div
        style={{
          position: 'absolute',
          top: 416,
          left: 52,
          right: 168,
          backgroundColor: BRIGHT_PALETTE.burgundySoft,
          border: `2px solid ${BRIGHT_PALETTE.burgundy}`,
          borderRadius: 12,
          padding: '8px 18px',
          fontFamily: FONT_CONDENSED,
          fontWeight: 800,
          fontSize: 28,
          color: BRIGHT_PALETTE.burgundy,
          textTransform: 'uppercase',
        }}
      >
        ✕ {dismissNote}
      </div>

      {/* 3 Staggered Museum Cards ending at y = 1405 (safely above Bottom 22% = 1490px!) */}
      <div
        style={{
          position: 'absolute',
          top: 484,
          left: 52,
          right: 168,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {rows.map((row, idx) => {
          const delayF = Math.round(row.delaySec * fps);
          const local = Math.max(0, frame - delayF);
          const pop = frame >= delayF ? spring({ frame: local, fps, config: { damping: 14, stiffness: 175 } }) : 0;
          return (
            <div
              key={idx}
              style={{
                height: 294,
                backgroundColor: BRIGHT_PALETTE.cardBg,
                borderRadius: 22,
                border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
                boxShadow: '0 14px 32px rgba(32, 26, 12, 0.12)',
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: pop,
                transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: 16,
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '2px solid #EAE2D3',
                }}
              >
                <Img src={staticFile(row.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span
                  style={{
                    alignSelf: 'flex-start',
                    backgroundColor: BRIGHT_PALETTE.emerald,
                    color: '#FFFFFF',
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 24,
                    padding: '4px 12px',
                    borderRadius: 8,
                    textTransform: 'uppercase',
                  }}
                >
                  {row.tag}
                </span>
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 900,
                    fontSize: 38,
                    color: BRIGHT_PALETTE.charcoal,
                    textTransform: 'uppercase',
                  }}
                >
                  {row.title}
                </div>
                <div style={{ fontFamily: FONT_CONDENSED, fontWeight: 700, fontSize: 28, color: BRIGHT_PALETTE.slate }}>
                  {row.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. Bright Full Artifact Showcase (Large Museum Plate + Feature Chips)
// ---------------------------------------------------------------------------
export const BrightFullArtifactShowcase: React.FC<{
  eraTag: string;
  headline: string;
  tone?: 'charcoal' | 'burgundy' | 'emerald' | 'gold';
  primarySrc: string;
  secondarySrc?: string;
  switchSec?: number;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  chips?: string[];
  caption: string;
  durationInFrames: number;
}> = ({
  eraTag,
  headline,
  tone = 'charcoal',
  primarySrc,
  secondarySrc,
  switchSec = 3.0,
  imageFit = 'cover',
  imageBg = '#F5EFE4',
  chips = [],
  caption,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const switchFrame = Math.round(switchSec * fps);
  const showSecond = Boolean(secondarySrc && frame >= switchFrame);
  const fade = showSecond ? interpolate(frame - switchFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' }) : 0;
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} tone={tone} />

      <div
        style={{
          position: 'absolute',
          top: 425,
          left: 52,
          right: 168,
          height: 830,
          backgroundColor: BRIGHT_PALETTE.cardBg,
          borderRadius: 28,
          border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
          boxShadow: '0 22px 52px rgba(32, 26, 12, 0.15)',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: 730, overflow: 'hidden', backgroundColor: imageBg }}>
          <Img src={staticFile(primarySrc)} style={{ width: '100%', height: '100%', objectFit: imageFit, transform: `scale(${zoom})` }} />
          {secondarySrc && showSecond && (
            <Img
              src={staticFile(secondarySrc)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: imageFit,
                backgroundColor: imageBg,
                opacity: fade,
                transform: `scale(${zoom})`,
              }}
            />
          )}
        </div>
        <div
          style={{
            height: 100,
            padding: '0 26px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: BRIGHT_PALETTE.cardBg,
            borderTop: '2px solid #EAE2D3',
          }}
        >
          <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 800, fontSize: 34, color: BRIGHT_PALETTE.charcoal, textTransform: 'uppercase' }}>
            {caption}
          </span>
        </div>
      </div>

      {chips.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 1278,
            left: 52,
            right: 168,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {chips.map((c, i) => (
            <span
              key={i}
              style={{
                backgroundColor: BRIGHT_PALETTE.charcoal,
                color: '#FFD700',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 27,
                padding: '8px 18px',
                borderRadius: 12,
                textTransform: 'uppercase',
              }}
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 6. Bright Framed Video Context Stage (Literal Matching Moving Footage)
// ---------------------------------------------------------------------------
export const BrightVideoContext: React.FC<{
  eraTag: string;
  headline: string;
  videoSrc: string;
  caption: string;
  durationInFrames: number;
}> = ({ eraTag, headline, videoSrc, caption, durationInFrames }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} />

      <div
        style={{
          position: 'absolute',
          top: 425,
          left: 52,
          right: 168,
          height: 850,
          backgroundColor: BRIGHT_PALETTE.cardBg,
          borderRadius: 28,
          border: `3px solid ${BRIGHT_PALETTE.goldBorder}`,
          boxShadow: '0 22px 52px rgba(32, 26, 12, 0.16)',
          overflow: 'hidden',
        }}
      >
        <div style={{ width: '100%', height: 745, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})` }}
          />
        </div>
        <div
          style={{
            height: 105,
            padding: '0 26px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: BRIGHT_PALETTE.cardBg,
            borderTop: '2px solid #EAE2D3',
          }}
        >
          <span style={{ fontFamily: FONT_CONDENSED, fontWeight: 800, fontSize: 33, color: BRIGHT_PALETTE.charcoal, textTransform: 'uppercase' }}>
            {caption}
          </span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 7. Bright 3D Cutaway Stage (Bright Ivory Header + Framed 3D Cutaway + Pills)
// ---------------------------------------------------------------------------
export const Bright3DCutawayStage: React.FC<{
  eraTag: string;
  headline: string;
  cutawayType: 'coach' | 'art-deco';
  pills?: Array<{ text: string; tone: 'burgundy' | 'emerald' | 'charcoal' }>;
  durationInFrames: number;
}> = ({ eraTag, headline, cutawayType, pills = [], durationInFrames }) => {
  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag={eraTag} headline={headline} tone="burgundy" />

      <div
        style={{
          position: 'absolute',
          top: 425,
          left: 52,
          right: 168,
          height: 840,
          borderRadius: 28,
          border: `4px solid ${BRIGHT_PALETTE.goldBorder}`,
          overflow: 'hidden',
          backgroundColor: '#0A0A0E',
          boxShadow: '0 22px 52px rgba(22, 22, 28, 0.22)',
        }}
      >
        <div style={{ position: 'absolute', left: -110, top: -460, width: 1080, height: 1920 }}>
          {cutawayType === 'coach' ? (
            <CoachCover3DCutaway durationInFrames={durationInFrames} />
          ) : (
            <ArtDecoRail3DCutaway durationInFrames={durationInFrames} />
          )}
        </div>
      </div>

      {pills.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 1286,
            left: 52,
            right: 168,
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          {pills.map((p, idx) => (
            <span
              key={idx}
              style={{
                backgroundColor:
                  p.tone === 'burgundy'
                    ? BRIGHT_PALETTE.burgundy
                    : p.tone === 'emerald'
                    ? BRIGHT_PALETTE.emerald
                    : BRIGHT_PALETTE.charcoal,
                color: '#FFFFFF',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 28,
                padding: '10px 20px',
                borderRadius: 12,
                textTransform: 'uppercase',
                boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
              }}
            >
              {p.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 8. Bright Knowledge Recap Board (3 Key Insights Takeaway at End)
// ---------------------------------------------------------------------------
export const BrightKnowledgeRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    {
      num: '01',
      title: 'NHẪN NGĂN ẨN CỔ ĐẠI',
      desc: 'Từ truyền thuyết La Mã ➔ Nơi cất nước hoa, mật thư, tiền dự phòng',
      src: 'b-roll/04_roman_poison_ring_open_macro.png',
      delay: 0,
    },
    {
      num: '02',
      title: 'VỎ BỌC COACH COVERS',
      desc: 'Quả cầu vàng mộc mạc che giấu đôi hoa tai kim cương khi ra ngoài',
      src: 'b-roll/18_coach_covers_open_diamonds.png',
      delay: 1.5,
    },
    {
      num: '03',
      title: 'TRANG SỨC BIẾN HÌNH ZIP',
      desc: 'Đường ray trượt cơ khí thủ công: Kéo khép là vòng tay, mở là vòng cổ',
      src: 'b-roll/24_zip_necklace_teal.png',
      delay: 3.0,
    },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: BRIGHT_PALETTE.bgGradient, overflow: 'hidden' }}>
      <EditorialHeader eraTag="KIẾN THỨC ĐỌNG LẠI" headline="3 PHÁT MINH TRANG SỨC ẨN THÔNG MINH" tone="charcoal" />

      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 52,
          right: 168,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {items.map((it, idx) => {
          const dF = Math.round(it.delay * fps);
          const local = Math.max(0, frame - dF);
          const op = frame >= dF ? spring({ frame: local, fps, config: { damping: 14, stiffness: 170 } }) : 0.25;
          const highlighted = frame >= dF;
          return (
            <div
              key={idx}
              style={{
                height: 290,
                backgroundColor: BRIGHT_PALETTE.cardBg,
                borderRadius: 22,
                border: `3px solid ${highlighted ? BRIGHT_PALETTE.goldBorder : '#E2D8C8'}`,
                boxShadow: '0 14px 32px rgba(32, 26, 12, 0.12)',
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: highlighted ? op : 0.45,
              }}
            >
              <div
                style={{
                  width: 256,
                  height: 256,
                  borderRadius: 16,
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '2px solid #EAE2D3',
                }}
              >
                <Img src={staticFile(it.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span
                  style={{
                    alignSelf: 'flex-start',
                    backgroundColor: BRIGHT_PALETTE.charcoal,
                    color: '#FFD700',
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 25,
                    padding: '4px 14px',
                    borderRadius: 8,
                  }}
                >
                  {it.num}
                </span>
                <div style={{ fontFamily: FONT_CONDENSED, fontWeight: 900, fontSize: 36, color: BRIGHT_PALETTE.charcoal }}>
                  {it.title}
                </div>
                <div style={{ fontFamily: FONT_CONDENSED, fontWeight: 700, fontSize: 27, lineHeight: 1.25, color: BRIGHT_PALETTE.slate }}>
                  {it.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
