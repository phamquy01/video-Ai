import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  COLORS,
  FONT_CONDENSED,
  SAFE_ZONES,
  TEXT_STROKE_STYLE,
  TEXT_STROKE_THICK,
} from '../styles';
import { KenBurnsMedia } from './KenBurnsMedia';
import { ZipBraceletCardVisual } from './Cutaway3D';

// ---------------------------------------------------------------------------
// Shared Safe-Zone Keyword Badge (NO auto-captions — keyword anchor only)
// ---------------------------------------------------------------------------
export const KeywordBadge: React.FC<{
  title: string;
  subtitle?: string;
  accent?: 'gold' | 'red' | 'white';
  position?: 'top' | 'bottom-safe';
}> = ({ title, subtitle, accent = 'gold', position = 'top' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });

  const colorMap = {
    gold: COLORS.gold,
    red: COLORS.red,
    white: COLORS.white,
  };

  const posStyle: React.CSSProperties =
    position === 'top'
      ? { top: SAFE_ZONES.top, left: SAFE_ZONES.left, right: SAFE_ZONES.right }
      : { bottom: SAFE_ZONES.bottom + 12, left: SAFE_ZONES.left, right: SAFE_ZONES.right };

  return (
    <div
      style={{
        position: 'absolute',
        ...posStyle,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px) scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
        opacity: pop,
        zIndex: 30,
      }}
    >
      <div
        style={{
          backgroundColor: COLORS.darkBox,
          borderLeft: `8px solid ${colorMap[accent]}`,
          borderRadius: 16,
          padding: '16px 26px',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.65)',
          maxWidth: '100%',
        }}
      >
        <div
          style={{
            ...TEXT_STROKE_STYLE,
            fontSize: 44,
            lineHeight: 1.15,
            color: colorMap[accent],
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              ...TEXT_STROKE_STYLE,
              fontSize: 32,
              lineHeight: 1.2,
              color: COLORS.white,
              marginTop: 6,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Template 1 — Hook Cheat Sheet (Nhịp 1: Fullscreen, Nhịp 2: Top + Host bottom)
// ---------------------------------------------------------------------------
export const HookCheatSheet: React.FC<{
  bgSrc: string;
  durationInFrames: number;
  showHostBottom: boolean;
  hostSrc?: string;
}> = ({ bgSrc, durationInFrames, showHostBottom, hostSrc = 'b-roll/host_huyk_workbench.png' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const hostSlide = spring({
    frame: showHostBottom ? frame : 0,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const leftItems = [
    'ĐÁ QUÝ & KIM LOẠI SANG TRỌNG',
    'MÓN TRANG SỨC QUÝ TỘC',
    'KÍN ĐÁO TUYỆT ĐỐI BÊN NGOÀI',
  ];
  const rightItems = [
    'NGĂN ẨN CẤT GIẤU BÍ MẬT',
    'THUỐC ĐỘC • MẬT THƯ • LỘ PHÍ',
    'CƠ KHÍ ĐÓNG MỞ BIẾN HÌNH',
  ];

  // Compact layout slightly when Host enters at bottom 1/3 (Nhịp 2)
  const topOffset = showHostBottom ? SAFE_ZONES.top - 4 : SAFE_ZONES.top + 36;
  const cardScale = showHostBottom ? 0.94 : 1.0;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#060609' }}>
      <KenBurnsMedia
        src={bgSrc}
        durationInFrames={durationInFrames}
        direction="in"
        blurPx={11}
        brightness={0.44}
      />

      {/* Top/Bottom gradient vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.78) 100%)',
        }}
      />

      {/* Host at bottom 42% in Nhịp 2 with Feathered Gradient Mask */}
      {showHostBottom && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 880,
            transform: `translateY(${interpolate(hostSlide, [0, 1], [140, 0])}px)`,
            opacity: hostSlide,
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 16%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 16%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)',
            zIndex: 10,
          }}
        >
          <Img
            src={staticFile(hostSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 22%',
              transform: `scale(${interpolate(frame, [0, durationInFrames], [1.02, 1.08])})`,
            }}
          />
        </div>
      )}

      {/* Cheat Sheet Header + 2-Column Comparison Box inside Safe Zone */}
      <div
        style={{
          position: 'absolute',
          top: topOffset,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          transform: `scale(${cardScale * interpolate(intro, [0, 1], [0.95, 1])})`,
          transformOrigin: 'top left',
          opacity: intro,
          zIndex: 25,
        }}
      >
        {/* 2-line Title with Red Warning */}
        <div style={{ textAlign: 'left', marginBottom: 22 }}>
          <div style={{ ...TEXT_STROKE_THICK, fontSize: 58, lineHeight: 1.08, color: COLORS.gold }}>
            NHẪN QUÝ TỘC CHÂU ÂU
          </div>
          <div style={{ ...TEXT_STROKE_THICK, fontSize: 54, lineHeight: 1.12, color: COLORS.white, marginTop: 4 }}>
            ẨN GIẤU BÍ MẬT{' '}
            <span style={{ color: COLORS.red }}>SINH TỬ?</span>
          </div>
        </div>

        {/* Translucent Black 2-Column Cheat Sheet Box */}
        <div
          style={{
            backgroundColor: 'rgba(8, 8, 12, 0.84)',
            border: '3px solid rgba(255, 215, 0, 0.55)',
            borderRadius: 24,
            padding: '24px 22px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.78)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
          }}
        >
          {/* Left Column: Green ✅ */}
          <div style={{ borderRight: '2px solid rgba(255,255,255,0.16)', paddingRight: 14 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: COLORS.green,
                  color: '#FFFFFF',
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 26,
                }}
              >
                ✓
              </span>
              <span style={{ ...TEXT_STROKE_STYLE, fontSize: 34, color: COLORS.gold }}>
                BỀ NGOÀI
              </span>
            </div>
            {leftItems.map((txt, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 700,
                  fontSize: 27,
                  lineHeight: 1.25,
                  color: COLORS.white,
                  textTransform: 'uppercase',
                  marginBottom: 12,
                  paddingLeft: 10,
                  borderLeft: `4px solid ${COLORS.green}`,
                }}
              >
                {txt}
              </div>
            ))}
          </div>

          {/* Right Column: Red ❌ */}
          <div style={{ paddingLeft: 4 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: COLORS.red,
                  color: '#FFFFFF',
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 26,
                }}
              >
                ✕
              </span>
              <span style={{ ...TEXT_STROKE_STYLE, fontSize: 34, color: COLORS.red }}>
                BÊN TRONG
              </span>
            </div>
            {rightItems.map((txt, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 700,
                  fontSize: 27,
                  lineHeight: 1.25,
                  color: COLORS.white,
                  textTransform: 'uppercase',
                  marginBottom: 12,
                  paddingLeft: 10,
                  borderLeft: `4px solid ${COLORS.red}`,
                }}
              >
                {txt}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Title Card Anchor (Dark translucent rounded card: Line 1 Gold, Line 2 White)
// ---------------------------------------------------------------------------
export const TitleCardAnchor: React.FC<{
  line1: string;
  line2: string;
  position?: 'center' | 'top';
}> = ({ line1, line2, position = 'center' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slide = spring({ frame, fps, config: { damping: 15, stiffness: 165 } });

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        ...(position === 'center' ? { top: 760 } : { top: SAFE_ZONES.top + 10 }),
        display: 'flex',
        justifyContent: 'flex-start',
        transform: `translateX(${interpolate(slide, [0, 1], [-60, 0])}px) scale(${interpolate(slide, [0, 1], [0.92, 1])})`,
        opacity: slide,
        zIndex: 35,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 14, 0.86)',
          border: `3px solid ${COLORS.gold}`,
          borderRadius: 24,
          padding: '26px 34px',
          boxShadow: '0 22px 54px rgba(0,0,0,0.82)',
          width: '100%',
        }}
      >
        <div
          style={{
            ...TEXT_STROKE_THICK,
            fontSize: 54,
            lineHeight: 1.12,
            color: COLORS.gold,
          }}
        >
          {line1}
        </div>
        <div
          style={{
            ...TEXT_STROKE_STYLE,
            fontSize: 40,
            lineHeight: 1.18,
            color: COLORS.white,
            marginTop: 10,
          }}
        >
          {line2}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Template 2 — Stacked White Comparison Cards (Staggered Pop-In)
// ---------------------------------------------------------------------------
export interface ComparisonCardItem {
  label: string;
  tone: 'red' | 'green' | 'gold';
  src?: string;
  isolatedWhite?: boolean;
  customVisual?: 'zip-bracelet';
}

export const StackedComparisonCards: React.FC<{
  bgSrc: string;
  durationInFrames: number;
  title: string;
  cards: [ComparisonCardItem, ComparisonCardItem];
  secondCardStartFrame: number;
}> = ({ bgSrc, durationInFrames, title, cards, secondCardStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 16, stiffness: 160 } });
  const card1Spring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const card2Spring = spring({
    frame: Math.max(0, frame - secondCardStartFrame),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const toneBadgeColor = (tone: ComparisonCardItem['tone']) =>
    tone === 'red' ? COLORS.red : tone === 'green' ? COLORS.green : '#B8860B';

  const toneGlyph = (tone: ComparisonCardItem['tone']) =>
    tone === 'red' ? '✕' : tone === 'green' ? '✓' : '★';

  const renderCard = (item: ComparisonCardItem, anim: number, visible: boolean) => (
    <div
      style={{
        backgroundColor: COLORS.white,
        borderRadius: 28,
        padding: 18,
        boxShadow: '0 22px 50px rgba(0,0,0,0.68)',
        border: `4px solid ${item.tone === 'red' ? COLORS.red : COLORS.goldWarm}`,
        transform: `translateY(${interpolate(anim, [0, 1], [48, 0])}px) scale(${interpolate(anim, [0, 1], [0.88, 1])})`,
        opacity: visible ? anim : 0,
      }}
    >
      {/* Top Colored Pill Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: toneBadgeColor(item.tone),
            color: '#FFFFFF',
            fontFamily: FONT_CONDENSED,
            fontWeight: 800,
            fontSize: 26,
            flexShrink: 0,
          }}
        >
          {toneGlyph(item.tone)}
        </span>
        <span
          style={{
            fontFamily: FONT_CONDENSED,
            fontWeight: 800,
            fontSize: 34,
            lineHeight: 1.12,
            textTransform: 'uppercase',
            color: item.tone === 'red' ? '#C62828' : '#1A1408',
          }}
        >
          {item.label}
        </span>
      </div>

      {/* Product / Evidence Photo */}
      <div
        style={{
          width: '100%',
          height: 365,
          borderRadius: 18,
          overflow: 'hidden',
          backgroundColor: item.isolatedWhite || item.customVisual ? '#FFFFFF' : '#101014',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {item.customVisual === 'zip-bracelet' ? (
          <ZipBraceletCardVisual />
        ) : (
          <Img
            src={staticFile(item.src || 'b-roll/08_card_poison_isolated.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: item.isolatedWhite ? 'contain' : 'cover',
              padding: item.isolatedWhite ? 8 : 0,
            }}
          />
        )}
      </div>
    </div>
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070709' }}>
      <KenBurnsMedia
        src={bgSrc}
        durationInFrames={durationInFrames}
        direction="in"
        blurPx={14}
        brightness={0.42}
      />

      {/* Title inside Top Safe Zone */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [-18, 0])}px)`,
          zIndex: 25,
        }}
      >
        <div style={{ ...TEXT_STROKE_THICK, fontSize: 50, lineHeight: 1.12, color: COLORS.gold }}>
          {title}
        </div>
      </div>

      {/* 2 Vertically Stacked White Cards safely inside Left..Right & Top..Bottom Safe Zones */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top + 115,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
          zIndex: 25,
        }}
      >
        {renderCard(cards[0], card1Spring, true)}
        {renderCard(cards[1], card2Spring, frame >= secondCardStartFrame)}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Template 3 — Split-Screen PiP + Animated Typewriter (with | cursor)
// ---------------------------------------------------------------------------
export const SplitScreenTypewriter: React.FC<{
  pipSrc: string;
  bgSrc: string;
  durationInFrames: number;
  line1: string;
  line2: string;
  highlightLine?: 1 | 2;
  hostSrc?: string;
}> = ({
  pipSrc,
  bgSrc,
  durationInFrames,
  line1,
  line2,
  highlightLine = 1,
  hostSrc = 'b-roll/host_huyk_workbench.png',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pipSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  // Typewriter character progression across first ~45 frames
  const full1 = line1.toUpperCase();
  const full2 = line2.toUpperCase();
  const totalChars = full1.length + full2.length;
  const typedCount = Math.min(
    totalChars,
    Math.floor(interpolate(frame, [0, Math.min(48, Math.max(20, durationInFrames * 0.5))], [1, totalChars], {
      extrapolateRight: 'clamp',
    }))
  );

  const text1 = full1.slice(0, Math.min(full1.length, typedCount));
  const text2 = typedCount > full1.length ? full2.slice(0, typedCount - full1.length) : '';
  const cursorVisible = Math.floor(frame / 10) % 2 === 0;
  const cursorOnLine1 = typedCount <= full1.length;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070709' }}>
      {/* Upper Zone Backdrop (Blurred subtle motion) */}
      <KenBurnsMedia
        src={bgSrc}
        durationInFrames={durationInFrames}
        direction="out"
        blurPx={14}
        brightness={0.38}
      />

      {/* Lower 44% Host Workbench with Feathered Split-Screen Mask (SOP §5 #3) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 920,
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 15%, rgba(0,0,0,1) 28%, rgba(0,0,0,1) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 15%, rgba(0,0,0,1) 28%, rgba(0,0,0,1) 100%)',
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile(hostSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            transform: `scale(${interpolate(frame, [0, durationInFrames], [1.0, 1.06])})`,
          }}
        />
      </div>

      {/* Upper Content Container inside Safe Zones */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 24,
          zIndex: 25,
        }}
      >
        {/* 2-line Typewriter Definition Block */}
        <div
          style={{
            backgroundColor: 'rgba(10, 10, 14, 0.72)',
            borderLeft: `8px solid ${COLORS.gold}`,
            borderRadius: 18,
            padding: '16px 24px',
            width: '100%',
            boxShadow: '0 14px 36px rgba(0,0,0,0.6)',
          }}
        >
          <div
            style={{
              ...TEXT_STROKE_THICK,
              fontSize: 48,
              lineHeight: 1.15,
              color: highlightLine === 1 ? COLORS.gold : COLORS.white,
              minHeight: 56,
            }}
          >
            {text1}
            {cursorOnLine1 && cursorVisible && (
              <span style={{ color: COLORS.gold, marginLeft: 3 }}>|</span>
            )}
          </div>
          <div
            style={{
              ...TEXT_STROKE_STYLE,
              fontSize: 38,
              lineHeight: 1.18,
              color: highlightLine === 2 ? COLORS.gold : COLORS.white,
              marginTop: 6,
              minHeight: 46,
            }}
          >
            {text2}
            {!cursorOnLine1 && cursorVisible && (
              <span style={{ color: COLORS.gold, marginLeft: 3 }}>|</span>
            )}
          </div>
        </div>

        {/* Rounded Square PiP Box directly below Typewriter */}
        <div
          style={{
            width: 470,
            height: 470,
            borderRadius: 30,
            overflow: 'hidden',
            border: `4px solid ${COLORS.gold}`,
            boxShadow: '0 22px 54px rgba(0,0,0,0.8)',
            backgroundColor: '#0E0E12',
            transform: `scale(${interpolate(pipSpring, [0, 1], [0.78, 1])})`,
            opacity: pipSpring,
          }}
        >
          <Img
            src={staticFile(pipSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, durationInFrames], [1.0, 1.07])})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Template 4 — Visual Callout Overlay (Red Arrow + Dashed Circle / Blinking Ellipse)
// ---------------------------------------------------------------------------
export interface CalloutSpec {
  mode: 'arrow-circle' | 'blinking-ellipse' | 'dashed-circle';
  targetX: number;
  targetY: number;
  rx?: number;
  ry?: number;
  arrowFromX?: number;
  arrowFromY?: number;
  circleColor?: 'white' | 'red';
}

export const VisualCalloutOverlay: React.FC<{ callout: CalloutSpec }> = ({ callout }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 185 } });

  const rx = callout.rx ?? 145;
  const ry = callout.ry ?? 145;
  const fromX = callout.arrowFromX ?? Math.max(110, callout.targetX - 240);
  const fromY = callout.arrowFromY ?? Math.max(360, callout.targetY - 240);

  // Blinking cycle for warning ellipse: Pink -> Cyan -> Red (SOP §6.3 #4)
  const palette = [COLORS.pinkAccent, COLORS.cyanAccent, COLORS.red];
  const blinkColor = palette[Math.floor(frame / 6) % palette.length];
  const blinkOpacity = 0.72 + 0.28 * Math.sin(frame * 0.45);

  const circleStroke =
    callout.mode === 'blinking-ellipse'
      ? blinkColor
      : callout.circleColor === 'red'
      ? COLORS.red
      : COLORS.white;

  // Arrow head calculation
  const dx = callout.targetX - fromX;
  const dy = callout.targetY - fromY;
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  // Pull back slightly from center so arrow stops neatly at circle rim
  const tipX = callout.targetX - ux * (rx * 0.55);
  const tipY = callout.targetY - uy * (ry * 0.55);
  const headLen = 36;
  const perpX = -uy;
  const perpY = ux;
  const p1X = tipX - ux * headLen + perpX * 20;
  const p1Y = tipY - uy * headLen + perpY * 20;
  const p2X = tipX - ux * headLen - perpX * 20;
  const p2Y = tipY - uy * headLen - perpY * 20;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 28 }}
    >
      {/* Dashed Circle or Blinking Warning Ellipse */}
      <ellipse
        cx={callout.targetX}
        cy={callout.targetY}
        rx={rx * interpolate(pop, [0, 1], [0.6, 1])}
        ry={ry * interpolate(pop, [0, 1], [0.6, 1])}
        fill={callout.mode === 'blinking-ellipse' ? 'rgba(255, 23, 68, 0.10)' : 'none'}
        stroke={circleStroke}
        strokeWidth={callout.mode === 'blinking-ellipse' ? 10 : 8}
        strokeDasharray={callout.mode === 'blinking-ellipse' ? '20 12' : '18 12'}
        strokeDashoffset={-frame * 2.5}
        opacity={callout.mode === 'blinking-ellipse' ? blinkOpacity * pop : pop}
      />

      {/* Red Arrow with Thick White Stroke */}
      {callout.mode !== 'dashed-circle' && (
        <g opacity={pop}>
          {/* White outer stroke */}
          <line
            x1={fromX}
            y1={fromY}
            x2={tipX - ux * 16}
            y2={tipY - uy * 16}
            stroke="#FFFFFF"
            strokeWidth={18}
            strokeLinecap="round"
          />
          <polygon
            points={`${tipX},${tipY} ${p1X},${p1Y} ${p2X},${p2Y}`}
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth={10}
            strokeLinejoin="round"
          />
          {/* Inner vibrant red arrow */}
          <line
            x1={fromX}
            y1={fromY}
            x2={tipX - ux * 14}
            y2={tipY - uy * 14}
            stroke={COLORS.red}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <polygon
            points={`${tipX},${tipY} ${p1X},${p1Y} ${p2X},${p2Y}`}
            fill={COLORS.red}
          />
        </g>
      )}
    </svg>
  );
};

// ---------------------------------------------------------------------------
// Template 5 — Center Banner Split (White horizontal center band + top/bottom cards)
// ---------------------------------------------------------------------------
export const CenterBannerSplit: React.FC<{
  bgSrc: string;
  durationInFrames: number;
  topSrc: string;
  topLabel: string;
  bottomSrc: string;
  bottomLabel: string;
  bannerText: string;
  bannerTone?: 'gold' | 'red';
}> = ({
  bgSrc,
  durationInFrames,
  topSrc,
  topLabel,
  bottomSrc,
  bottomLabel,
  bannerText,
  bannerTone = 'gold',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerSpring = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const topBoxSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 170 } });
  const botBoxSpring = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 14, stiffness: 170 } });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070709' }}>
      <KenBurnsMedia
        src={bgSrc}
        durationInFrames={durationInFrames}
        direction="in"
        blurPx={14}
        brightness={0.42}
      />

      {/* Top Rounded B-roll Card */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top + 8,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          height: 455,
          borderRadius: 26,
          overflow: 'hidden',
          border: `4px solid ${COLORS.white}`,
          boxShadow: '0 20px 44px rgba(0,0,0,0.72)',
          transform: `translateY(${interpolate(topBoxSpring, [0, 1], [-45, 0])}px) scale(${interpolate(topBoxSpring, [0, 1], [0.92, 1])})`,
          opacity: topBoxSpring,
          zIndex: 20,
        }}
      >
        <Img src={staticFile(topSrc)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            left: 16,
            bottom: 16,
            backgroundColor: 'rgba(10,10,14,0.82)',
            padding: '8px 18px',
            borderRadius: 12,
          }}
        >
          <span style={{ ...TEXT_STROKE_STYLE, fontSize: 32, color: COLORS.white }}>{topLabel}</span>
        </div>
      </div>

      {/* Center White Horizontal Banner (SOP §6.3 #5) */}
      <div
        style={{
          position: 'absolute',
          top: 800,
          left: 0,
          right: 0,
          paddingRight: SAFE_ZONES.right - 36,
          paddingLeft: SAFE_ZONES.left,
          height: 132,
          backgroundColor: COLORS.white,
          display: 'flex',
          alignItems: 'center',
          borderTop: `6px solid ${bannerTone === 'red' ? COLORS.red : COLORS.goldWarm}`,
          borderBottom: `6px solid ${bannerTone === 'red' ? COLORS.red : COLORS.goldWarm}`,
          boxShadow: '0 16px 40px rgba(0,0,0,0.75)',
          transform: `scaleX(${bannerSpring})`,
          transformOrigin: 'left center',
          zIndex: 26,
        }}
      >
        <div
          style={{
            fontFamily: FONT_CONDENSED,
            fontWeight: 800,
            fontSize: 42,
            lineHeight: 1.12,
            textTransform: 'uppercase',
            color: bannerTone === 'red' ? '#C62828' : '#12100B',
            letterSpacing: '0.015em',
          }}
        >
          {bannerText}
        </div>
      </div>

      {/* Bottom Rounded B-roll Card (stays above 22% bottom safe zone!) */}
      <div
        style={{
          position: 'absolute',
          top: 966,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          height: 465,
          borderRadius: 26,
          overflow: 'hidden',
          border: `4px solid ${bannerTone === 'red' ? COLORS.red : COLORS.gold}`,
          boxShadow: '0 20px 44px rgba(0,0,0,0.72)',
          transform: `translateY(${interpolate(botBoxSpring, [0, 1], [45, 0])}px) scale(${interpolate(botBoxSpring, [0, 1], [0.92, 1])})`,
          opacity: botBoxSpring,
          zIndex: 20,
        }}
      >
        <Img src={staticFile(bottomSrc)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            left: 16,
            bottom: 16,
            backgroundColor: 'rgba(10,10,14,0.85)',
            padding: '8px 18px',
            borderRadius: 12,
          }}
        >
          <span
            style={{
              ...TEXT_STROKE_STYLE,
              fontSize: 32,
              color: bannerTone === 'red' ? COLORS.red : COLORS.gold,
            }}
          >
            {bottomLabel}
          </span>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3-Item Staggered Reveal (Perfume / Love Letter / Miniature Portrait, etc.)
// ---------------------------------------------------------------------------
export interface StaggeredGridItem {
  src: string;
  label: string;
  delayFrames: number;
}

export const ThreeItemStaggeredGrid: React.FC<{
  bgSrc: string;
  durationInFrames: number;
  title: string;
  items: [StaggeredGridItem, StaggeredGridItem, StaggeredGridItem];
}> = ({ bgSrc, durationInFrames, title, items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070709' }}>
      <KenBurnsMedia
        src={bgSrc}
        durationInFrames={durationInFrames}
        direction="out"
        blurPx={14}
        brightness={0.38}
      />

      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          zIndex: 25,
        }}
      >
        <div style={{ ...TEXT_STROKE_THICK, fontSize: 48, color: COLORS.gold, marginBottom: 24 }}>
          {title}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {items.map((it, idx) => {
            const visible = frame >= it.delayFrames;
            const pop = spring({
              frame: Math.max(0, frame - it.delayFrames),
              fps,
              config: { damping: 14, stiffness: 185 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  backgroundColor: 'rgba(12, 12, 16, 0.86)',
                  border: `3px solid ${COLORS.gold}`,
                  borderRadius: 24,
                  padding: 16,
                  boxShadow: '0 18px 40px rgba(0,0,0,0.7)',
                  transform: `translateX(${interpolate(pop, [0, 1], [-50, 0])}px) scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
                  opacity: visible ? pop : 0,
                }}
              >
                <div
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: 18,
                    overflow: 'hidden',
                    flexShrink: 0,
                    border: '2px solid rgba(255,255,255,0.28)',
                  }}
                >
                  <Img src={staticFile(it.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONT_CONDENSED,
                      fontWeight: 800,
                      fontSize: 28,
                      color: COLORS.goldWarm,
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    style={{
                      ...TEXT_STROKE_STYLE,
                      fontSize: 40,
                      lineHeight: 1.15,
                      color: COLORS.white,
                    }}
                  >
                    {it.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Cutout Sticker Overlay (SOP §3.4 #4, §5 #5, §6.4: bottom-left ~14% height)
// ---------------------------------------------------------------------------
export const CutoutStickerOverlay: React.FC<{
  src?: string;
}> = ({ src = 'graphics/host_huyk_sticker.png' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });
  const idleY = Math.sin(frame * 0.09) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        left: 22,
        bottom: SAFE_ZONES.stickerBottom,
        width: 390,
        transform: `translate(${interpolate(pop, [0, 1], [-70, 0])}px, ${interpolate(pop, [0, 1], [80, 0]) + idleY}px) scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
        opacity: pop,
        pointerEvents: 'none',
        zIndex: 34,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          filter: 'drop-shadow(0 16px 28px rgba(0, 0, 0, 0.85))',
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Signature Outro (SOP Chapter 8 — FIXED 2.8s = 84 frames at 30 fps)
// ---------------------------------------------------------------------------
export const SignatureOutro: React.FC<{
  src?: string;
}> = ({ src = 'outro/host_huyk_outro.png' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const snap = spring({ frame, fps, config: { damping: 16, stiffness: 185 } });
  const scale = interpolate(frame, [0, 84], [1.03, 1.0]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale * interpolate(snap, [0, 1], [0.98, 1])})`,
          transformOrigin: 'center 35%',
        }}
      />

      {/* Subtle dark bottom readability gradient */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 680,
          background:
            'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* SOP §8: 1 centered line above 22% bottom safe zone, Condensed Bold White w/ black stroke */}
      <div
        style={{
          position: 'absolute',
          bottom: SAFE_ZONES.bottom + 14,
          left: 44,
          right: 44,
          textAlign: 'center',
          transform: `translateY(${interpolate(snap, [0, 1], [24, 0])}px) scale(${interpolate(snap, [0, 1], [0.92, 1])})`,
          opacity: snap,
          zIndex: 30,
        }}
      >
        <div
          style={{
            ...TEXT_STROKE_THICK,
            fontSize: 43,
            lineHeight: 1.15,
            color: COLORS.white,
            whiteSpace: 'nowrap',
            letterSpacing: '0.01em',
          }}
        >
          MÌNH LÀ HUYK ĐẾN TỪ VIỄN CHÍ BẢO
        </div>
      </div>
    </div>
  );
};
