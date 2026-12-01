import React from 'react';
import type {
  LuminanceTone,
  PodcastShot,
  StackZone,
  TextStackCluster,
} from './types';

const DEFAULT_FONT = '"Montserrat", "Be Vietnam Pro", "Inter", sans-serif';

const ZONE_TOP_PERCENT: Record<StackZone, number> = {
  top_shelf: 13,
  upper_sky: 27,
  mid_focus: 52,
  lower_chest: 66,
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

function resolveActiveLuminance(shots: PodcastShot[], timeSec: number): LuminanceTone {
  const sorted = [...shots].sort((a, b) => a.startSec - b.startSec);
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const s = sorted[i];
    if (timeSec >= s.startSec && timeSec <= s.endSec) {
      return s.bgLuminance;
    }
  }
  return 'dark';
}

export interface StackedTypographyOverlayProps {
  textStacks: TextStackCluster[];
  shots: PodcastShot[];
  timeSec: number;
  fontFamily?: string;
}

export const StackedTypographyOverlay: React.FC<StackedTypographyOverlayProps> = ({
  textStacks,
  shots,
  timeSec,
  fontFamily = DEFAULT_FONT,
}) => {
  const activeBgLuminance = resolveActiveLuminance(shots, timeSec);

  return (
    <>
      {textStacks.map((stack) => {
        if (timeSec < stack.startSec || timeSec > stack.endSec) {
          return null;
        }

        const fadeOutSpan = Math.max(0.05, stack.fadeOutSec ?? 0.28);
        const clusterOpacity = clamp((stack.endSec - timeSec) / fadeOutSpan, 0, 1);

        const resolvedMode =
          stack.polarity === 'auto'
            ? activeBgLuminance === 'light'
              ? 'dark_on_light'
              : 'light_on_dark'
            : stack.polarity;

        const isDarkInk = resolvedMode === 'dark_on_light';
        const textColor = isDarkInk ? '#141412' : '#F8F8F6';
        const textShadow = isDarkInk
          ? '0 2px 10px rgba(0, 0, 0, 0.14)'
          : '0 4px 24px rgba(0, 0, 0, 0.72), 0 2px 8px rgba(0, 0, 0, 0.78)';

        const topPct = ZONE_TOP_PERCENT[stack.zone];
        const alignItems = stack.align === 'left' ? 'flex-start' : 'center';
        const justifyContent = stack.align === 'left' ? 'flex-start' : 'center';

        return (
          <div
            key={stack.id}
            style={{
              position: 'absolute',
              top: `${topPct}%`,
              left: '9%',
              right: '15%',
              zIndex: 100,
              opacity: clusterOpacity,
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems,
              fontFamily,
            }}
          >
            {stack.rows.map((row, rowIdx) => (
              <div
                key={`${stack.id}-row-${rowIdx}`}
                style={{
                  display: 'inline-flex',
                  flexDirection: 'row',
                  alignItems: 'baseline',
                  justifyContent,
                  flexWrap: 'nowrap',
                  marginTop: row.marginTopPx ?? (rowIdx === 0 ? 0 : -6),
                }}
              >
                {row.segments.map((seg, segIdx) => {
                  const revealProgress =
                    timeSec < seg.appearSec
                      ? 0
                      : easeOutCubic((timeSec - seg.appearSec) / 0.32);

                  const isHero = seg.tier === 'hero';
                  const opacity = revealProgress;
                  const translateY = (1 - revealProgress) * 14;
                  const blurPx = (1 - revealProgress) * 4;
                  const pulseElapsed = timeSec - seg.appearSec;
                  const isActiveGlow = pulseElapsed >= 0 && pulseElapsed <= 0.85;
                  const glowStrength = isActiveGlow
                    ? 1 - clamp((pulseElapsed - 0.35) / 0.5, 0, 1)
                    : 0;

                  return (
                    <span
                      key={`${stack.id}-r${rowIdx}-s${segIdx}`}
                      style={{
                        display: 'inline-block',
                        color:
                          isHero && !isDarkInk && glowStrength > 0.15
                            ? '#FFE9B0'
                            : textColor,
                        textShadow:
                          isHero && glowStrength > 0.1
                            ? `0 0 ${Math.round(28 * glowStrength)}px rgba(255, 224, 140, ${(
                                0.82 * glowStrength
                              ).toFixed(2)}), ${textShadow}`
                            : textShadow,
                        fontFamily,
                        fontWeight: isHero ? 800 : 600,
                        fontSize: isHero ? 94 : 35,
                        letterSpacing: isHero ? '-0.05em' : '-0.025em',
                        lineHeight: isHero ? 0.9 : 1.05,
                        textTransform: 'lowercase',
                        whiteSpace: 'pre',
                        marginLeft:
                          typeof seg.gapLeftPx === 'number'
                            ? seg.gapLeftPx
                            : segIdx > 0
                              ? 10
                              : 0,
                        opacity,
                        transform: `translateY(${translateY.toFixed(1)}px) scale(${(
                          1 +
                          (isHero ? glowStrength * 0.035 : 0)
                        ).toFixed(3)})`,
                        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                      }}
                    >
                      {seg.text}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        );
      })}
    </>
  );
};
