import React from 'react';
import { spring } from 'remotion';
import type {
  ComparisonBarCardData,
  HeroNumberCard,
  KpiCountUpCard,
  LineChartCardData,
  StoryboardCard,
} from './types';

const FONT_FAMILY = '"Montserrat", sans-serif';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

function getCardEnvelope(timeSec: number, startSec: number, endSec: number) {
  if (timeSec < startSec || timeSec > endSec) return { visible: false, opacity: 0, slideY: 20 };
  const fadeIn = clamp((timeSec - startSec) / 0.28, 0, 1);
  const fadeOut = clamp((endSec - timeSec) / 0.25, 0, 1);
  const opacity = Math.min(fadeIn, fadeOut);
  const slideY = (1 - easeOutCubic(fadeIn)) * 18;
  return { visible: true, opacity, slideY };
}

const glassShellStyle: React.CSSProperties = {
  background: 'rgba(14, 34, 68, 0.88)',
  border: '1px solid rgba(147, 197, 253, 0.22)',
  borderRadius: 24,
  boxShadow: '0 20px 50px rgba(3, 10, 26, 0.65)',
  backdropFilter: 'blur(8px)',
  padding: '38px 42px',
  fontFamily: FONT_FAMILY,
  color: '#FFFFFF',
  boxSizing: 'border-box',
};

const HeroNumberView: React.FC<{ card: HeroNumberCard; timeSec: number; fps: number }> = ({
  card,
  timeSec,
  fps,
}) => {
  const env = getCardEnvelope(timeSec, card.startSec, card.endSec);
  if (!env.visible) return null;

  const localFrame = Math.max(0, Math.round((timeSec - card.startSec) * fps));
  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: `${card.topPercent ?? 24}%`,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: env.opacity,
        transform: `scale(${0.72 + 0.28 * popScale})`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 900,
          fontSize: 122,
          lineHeight: 1.1,
          color: '#FACC15',
          letterSpacing: '-0.02em',
          textShadow:
            '0 4px 18px rgba(0, 0, 0, 0.88), 0 0 34px rgba(250, 204, 21, 0.45)',
        }}
      >
        {card.text}
      </div>
    </div>
  );
};

const KpiCountUpView: React.FC<{ card: KpiCountUpCard; timeSec: number }> = ({
  card,
  timeSec,
}) => {
  const env = getCardEnvelope(timeSec, card.startSec, card.endSec);
  if (!env.visible) return null;

  const countSpan = Math.max(0.1, card.countDurationSec ?? 1.4);
  const countT = easeOutCubic((timeSec - card.startSec) / countSpan);
  const value = card.fromValue + (card.toValue - card.fromValue) * countT;
  const decimals = card.decimals ?? 0;
  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <div
      style={{
        position: 'absolute',
        top: `${card.topPercent ?? 21}%`,
        left: '8%',
        width: '84%',
        opacity: env.opacity,
        transform: `translateY(${env.slideY}px)`,
        pointerEvents: 'none',
        ...glassShellStyle,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: '#F8FAFC',
          marginBottom: 14,
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          fontWeight: 900,
          fontSize: 112,
          lineHeight: 1.08,
          color: '#FACC15',
          textShadow: '0 0 28px rgba(250, 204, 21, 0.35)',
        }}
      >
        {card.prefix ?? ''}
        {formatted}
        {card.suffix ?? ''}
      </div>
      {card.subtitle && (
        <div
          style={{
            marginTop: 14,
            fontWeight: 700,
            fontSize: 27,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: '#F8FAFC',
          }}
        >
          {card.subtitle}
        </div>
      )}
    </div>
  );
};

const ComparisonBarView: React.FC<{ card: ComparisonBarCardData; timeSec: number }> = ({
  card,
  timeSec,
}) => {
  const env = getCardEnvelope(timeSec, card.startSec, card.endSec);
  if (!env.visible) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: `${card.topPercent ?? 22}%`,
        left: '8%',
        width: '84%',
        opacity: env.opacity,
        transform: `translateY(${env.slideY}px)`,
        pointerEvents: 'none',
        ...glassShellStyle,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: 28,
        }}
      >
        {card.title}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {card.bars.map((bar, idx) => {
          const startAt = card.startSec + (bar.delaySec ?? idx * 0.4);
          const fillT = easeOutCubic((timeSec - startAt) / 0.75);
          const pct = clamp(bar.ratio * 100 * fillT, 0, 100);
          return (
            <div key={`${card.id}-bar-${idx}`}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 10,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 30, color: '#FFFFFF' }}>
                  {bar.label}
                </span>
                <span style={{ fontWeight: 800, fontSize: 30, color: bar.color }}>
                  {bar.valueText}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 30,
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: bar.color,
                    boxShadow: `0 0 18px ${bar.color}88`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const LineChartView: React.FC<{ card: LineChartCardData; timeSec: number }> = ({
  card,
  timeSec,
}) => {
  const env = getCardEnvelope(timeSec, card.startSec, card.endSec);
  if (!env.visible || card.points.length < 2) return null;

  const plotW = 760;
  const plotH = 260;
  const lineColor = card.lineColor ?? '#EF4444';
  const elapsed = timeSec - card.startSec;

  const projectedPts = card.points.map((pt, idx) => ({
    ...pt,
    px: pt.xRatio * plotW,
    py: pt.yRatio * plotH,
    revealAt: pt.revealDelaySec ?? idx * 0.65,
  }));

  // Determine how far the line has grown smoothly between point timestamps
  const segments: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  for (let i = 0; i < projectedPts.length - 1; i += 1) {
    const a = projectedPts[i];
    const b = projectedPts[i + 1];
    if (elapsed <= a.revealAt) continue;
    const span = Math.max(0.25, b.revealAt - a.revealAt);
    const t = easeOutCubic((elapsed - a.revealAt) / span);
    segments.push({
      x1: a.px,
      y1: a.py,
      x2: a.px + (b.px - a.px) * t,
      y2: a.py + (b.py - a.py) * t,
    });
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: `${card.topPercent ?? 21}%`,
        left: '8%',
        width: '84%',
        opacity: env.opacity,
        transform: `translateY(${env.slideY}px)`,
        pointerEvents: 'none',
        ...glassShellStyle,
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        {card.title}
      </div>

      <svg
        width="100%"
        viewBox={`0 0 ${plotW} ${plotH}`}
        style={{ overflow: 'visible', display: 'block' }}
      >
        {segments.map((seg, idx) => (
          <line
            key={`${card.id}-seg-${idx}`}
            x1={seg.x1}
            y1={seg.y1}
            x2={seg.x2}
            y2={seg.y2}
            stroke={lineColor}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ))}

        {projectedPts.map((pt, idx) => {
          if (elapsed < pt.revealAt) return null;
          const ptFade = clamp((elapsed - pt.revealAt) / 0.22, 0, 1);
          const r = pt.isClimax ? 14 : 11;
          const labelYOffset = pt.isClimax ? -32 : -26;
          return (
            <g key={`${card.id}-pt-${idx}`} opacity={ptFade}>
              {pt.isClimax && (
                <circle
                  cx={pt.px}
                  cy={pt.py}
                  r={24}
                  fill={lineColor}
                  fillOpacity={0.25 + 0.15 * Math.sin(elapsed * 8)}
                />
              )}
              <circle
                cx={pt.px}
                cy={pt.py}
                r={r}
                fill={pt.isClimax ? lineColor : '#FACC15'}
                stroke="#FFFFFF"
                strokeWidth={4}
              />
              <text
                x={pt.px}
                y={pt.py + labelYOffset}
                textAnchor={pt.xRatio > 0.78 ? 'end' : 'middle'}
                fill={pt.isClimax ? lineColor : '#FFFFFF'}
                fontFamily={FONT_FAMILY}
                fontWeight={900}
                fontSize={pt.isClimax ? 38 : 28}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export interface GlassDataCardsProps {
  cards: StoryboardCard[];
  timeSec: number;
  fps: number;
}

export const GlassDataCards: React.FC<GlassDataCardsProps> = ({
  cards,
  timeSec,
  fps,
}) => {
  return (
    <>
      {cards.map((card) => {
        switch (card.type) {
          case 'hero_number':
            return (
              <HeroNumberView key={card.id} card={card} timeSec={timeSec} fps={fps} />
            );
          case 'kpi_countup':
            return <KpiCountUpView key={card.id} card={card} timeSec={timeSec} />;
          case 'comparison_bar':
            return <ComparisonBarView key={card.id} card={card} timeSec={timeSec} />;
          case 'line_chart':
            return <LineChartView key={card.id} card={card} timeSec={timeSec} />;
          default:
            return null;
        }
      })}
    </>
  );
};
