import React from 'react';
import { spring } from 'remotion';
import {
  ArchivalPaperBackdrop,
  FONT_CONDENSED,
  FONT_SANS,
  FONT_SERIF,
  HalftoneAndCompass,
  MastheadHeader,
  PaperCutoutFrame,
  ProgressiveSubtitleBar,
  TornNewspaperSheet,
  VOX_COLORS,
} from './PaperCollagePrimitives';
import type { VoxMasthead, VoxScene } from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

export interface VoxSceneRendererProps {
  scene: VoxScene;
  masthead: VoxMasthead;
  timeSec: number;
  fps: number;
}

export const VoxSceneRenderer: React.FC<VoxSceneRendererProps> = ({
  scene,
  masthead,
  timeSec,
  fps,
}) => {
  const elapsed = Math.max(0, timeSec - scene.startSec);
  const localFrame = Math.round(elapsed * fps);
  const duration = Math.max(0.2, scene.endSec - scene.startSec);

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.75 },
  });

  const subDelay = scene.subtitleDelaySec ?? 0.15;
  const subSpan = Math.max(0.3, duration - subDelay - 0.15);
  const subProgress = clamp((elapsed - subDelay) / subSpan, 0, 1);
  const isFullRed = scene.template === 'full_red_punch';

  const renderBody = () => {
    switch (scene.template) {
      case 'hero_cutout_circle': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <HalftoneAndCompass centerY={930} />
            <div
              style={{
                position: 'absolute',
                top: '21.5%',
                width: '100%',
                textAlign: 'center',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 132,
                letterSpacing: '-0.02em',
                color: VOX_COLORS.ink,
                opacity: easeOutCubic(elapsed / 0.25),
              }}
            >
              {scene.headline}
            </div>
            <div
              style={{
                position: 'absolute',
                top: '31.5%',
                left: '50%',
                width: 650,
                height: 650,
                borderRadius: '50%',
                backgroundColor: scene.circleColor ?? VOX_COLORS.crimson,
                transform: `translateX(-50%) scale(${0.7 + 0.3 * pop})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '36.5%',
                left: '50%',
                transform: `translateX(-50%) scale(${0.85 + 0.15 * pop})`,
              }}
            >
              <PaperCutoutFrame
                cutoutSrc={scene.cutoutSrc}
                fallbackIcon={scene.fallbackIcon ?? 'portrait'}
                width={420}
                badgePrimary={scene.tagPrimary}
                badgeSecondary={scene.tagSecondary}
              />
            </div>
          </div>
        );
      }

      case 'big_stat_kinetic': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <HalftoneAndCompass showCompass={scene.showCompass ?? false} centerY={680} />
            {scene.showBurstLines && (
              <svg
                width={1080}
                height={1920}
                viewBox="0 0 1080 1920"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              >
                {Array.from({ length: 12 }).map((_, i) => {
                  const ang = (i / 12) * Math.PI * 2;
                  return (
                    <line
                      key={i}
                      x1={540 + Math.cos(ang) * 240}
                      y1={960 + Math.sin(ang) * 240}
                      x2={540 + Math.cos(ang) * 390}
                      y2={960 + Math.sin(ang) * 390}
                      stroke="rgba(27,25,23,0.45)"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            )}

            <div
              style={{
                position: 'absolute',
                top: '27%',
                left: '6%',
                right: '6%',
                textAlign: 'center',
                transform: `scale(${0.86 + 0.14 * pop})`,
              }}
            >
              {scene.kickerText && (
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 98,
                    lineHeight: 0.95,
                    color: scene.kickerColor ?? VOX_COLORS.ink,
                  }}
                >
                  {scene.kickerText}
                </div>
              )}
              <div
                style={{
                  fontFamily: scene.useSerif ? FONT_SERIF : FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: scene.statText.length > 8 ? 104 : 158,
                  lineHeight: 0.96,
                  color: scene.statColor ?? VOX_COLORS.crimson,
                }}
              >
                {scene.statText}
              </div>
              {scene.subheadline && (
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 42,
                    color: VOX_COLORS.crimson,
                  }}
                >
                  {scene.subheadline}
                </div>
              )}
            </div>

            {(scene.cutoutSrc || scene.fallbackIcon) && (
              <div
                style={{
                  position: 'absolute',
                  top: '46%',
                  left: '50%',
                  transform: `translateX(-50%) scale(${0.85 + 0.15 * pop})`,
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 24,
                }}
              >
                <PaperCutoutFrame
                  cutoutSrc={scene.cutoutSrc}
                  fallbackIcon={scene.fallbackIcon}
                  width={scene.secondaryIcon ? 320 : 380}
                />
                {scene.secondaryIcon && (
                  <PaperCutoutFrame fallbackIcon={scene.secondaryIcon} width={340} rotateDeg={2} />
                )}
              </div>
            )}
          </div>
        );
      }

      case 'money_stamp_stat': {
        const stampElapsed = Math.max(0, elapsed - 0.55);
        const stampScale = elapsed < 0.55 ? 0 : 1.35 - 0.35 * easeOutCubic(stampElapsed / 0.22);
        const stampOpacity = elapsed < 0.55 ? 0 : clamp(stampElapsed / 0.14, 0, 1);

        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <HalftoneAndCompass centerY={1020} showCompass={false} />
            {scene.circleColor && scene.circleColor !== 'none' && (
              <div
                style={{
                  position: 'absolute',
                  top: '38%',
                  left: '50%',
                  width: 580,
                  height: 580,
                  borderRadius: '50%',
                  backgroundColor: scene.circleColor,
                  transform: `translateX(-50%) scale(${0.78 + 0.22 * pop})`,
                }}
              />
            )}

            <div
              style={{
                position: 'absolute',
                top: '25%',
                left: '7%',
                right: '7%',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: scene.headlineCondensed ? FONT_CONDENSED : FONT_SERIF,
                  fontWeight: 800,
                  fontSize: scene.headlineCondensed ? 124 : 92,
                  lineHeight: 1.0,
                  color: VOX_COLORS.ink,
                  borderBottom: `2.5px solid ${VOX_COLORS.ink}`,
                  paddingBottom: 14,
                }}
              >
                {scene.headline}
              </div>
              {scene.subheadline && (
                <div
                  style={{
                    marginTop: 14,
                    paddingBottom: 14,
                    borderBottom: `2.5px solid ${VOX_COLORS.ink}`,
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 40,
                    color: VOX_COLORS.crimson,
                  }}
                >
                  {scene.subheadline}
                </div>
              )}
            </div>

            {scene.stampText && (
              <div
                style={{
                  position: 'absolute',
                  top: '19.5%',
                  right: '11%',
                  border: `4px solid ${VOX_COLORS.crimson}`,
                  padding: '6px 18px',
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 38,
                  letterSpacing: '0.03em',
                  color: VOX_COLORS.crimson,
                  backgroundColor: 'rgba(234,228,215,0.85)',
                  opacity: stampOpacity,
                  transform: `rotate(-8deg) scale(${stampScale})`,
                }}
              >
                {scene.stampText}
              </div>
            )}

            <div
              style={{
                position: 'absolute',
                top: '47%',
                left: '50%',
                transform: `translateX(-50%) scale(${0.86 + 0.14 * pop})`,
              }}
            >
              <PaperCutoutFrame
                cutoutSrc={scene.cutoutSrc}
                fallbackIcon={scene.fallbackIcon ?? 'cash_stack'}
                width={520}
                badgePrimary={scene.tagPrimary}
                badgeSecondary={scene.tagSecondary}
              />
            </div>
          </div>
        );
      }

      case 'vintage_map_cutout': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div style={{ position: 'absolute', top: '20%', left: '6%', right: '6%', textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 108,
                  lineHeight: 0.96,
                  color: VOX_COLORS.crimson,
                }}
              >
                {scene.headline}
              </div>
              {scene.subheadline && (
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 700,
                    fontSize: 30,
                    color: VOX_COLORS.ink,
                    letterSpacing: '0.06em',
                  }}
                >
                  {scene.subheadline}
                </div>
              )}
            </div>

            {/* Vintage stylized broadsheet map card */}
            <div
              style={{
                position: 'absolute',
                top: '31%',
                left: '50%',
                width: 820,
                height: 450,
                transform: `translateX(-50%) scale(${0.92 + 0.08 * pop})`,
                backgroundColor: '#5B8076',
                boxShadow: '0 16px 32px rgba(27,25,23,0.18)',
                overflow: 'hidden',
                border: '6px solid #FAF8F4',
              }}
            >
              <svg width="820" height="450" viewBox="0 0 820 450">
                <path
                  d="M 110 70 L 660 55 L 735 160 L 640 280 L 560 280 L 520 355 L 400 340 L 290 295 L 140 250 Z"
                  fill="#B7A396"
                  stroke="#EAE4D7"
                  strokeWidth="2"
                />
                <path d="M 380 245 L 510 240 L 520 348 L 410 335 Z" fill={VOX_COLORS.crimson} />
                <circle cx="482" cy="298" r="10" fill="#FFFFFF" stroke={VOX_COLORS.ink} strokeWidth="3" />
                <text
                  x="504"
                  y="290"
                  fontFamily={FONT_CONDENSED}
                  fontWeight="800"
                  fontSize="24"
                  fill={VOX_COLORS.ink}
                >
                  {scene.pinLabel}
                </text>
              </svg>
            </div>

            <div
              style={{
                position: 'absolute',
                top: '57%',
                left: '50%',
                transform: `translateX(-50%) scale(${0.88 + 0.12 * pop})`,
              }}
            >
              <PaperCutoutFrame
                cutoutSrc={scene.cutoutSrc}
                fallbackIcon={scene.fallbackIcon ?? 'truck'}
                width={440}
              />
            </div>
          </div>
        );
      }

      case 'editorial_bar_chart': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div style={{ position: 'absolute', top: '20%', left: '6%', right: '6%', textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 108,
                  color: VOX_COLORS.crimson,
                  lineHeight: 0.96,
                }}
              >
                {scene.headline}
              </div>
              {scene.subheadline && (
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 42,
                    color: 'rgba(27,25,23,0.82)',
                    letterSpacing: '0.03em',
                  }}
                >
                  {scene.subheadline}
                </div>
              )}
            </div>

            {/* Clean L-axis newspaper chart */}
            <div
              style={{
                position: 'absolute',
                top: '30%',
                left: '12%',
                width: '76%',
                height: '42%',
                borderLeft: `3px solid ${VOX_COLORS.ink}`,
                borderBottom: `3px solid ${VOX_COLORS.ink}`,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                padding: '0 40px',
              }}
            >
              {scene.bars.map((bar, idx) => {
                const barDelay = bar.delaySec ?? idx * 0.4;
                const fillT = easeOutCubic((elapsed - barDelay) / 0.65);
                const hPct = clamp(bar.heightRatio * 100 * fillT, 0, 92);
                return (
                  <div
                    key={bar.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      height: '100%',
                      width: 210,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONT_CONDENSED,
                        fontWeight: 800,
                        fontSize: 52,
                        color: bar.color,
                        marginBottom: 8,
                        opacity: clamp((elapsed - barDelay) / 0.25, 0, 1),
                      }}
                    >
                      {bar.valueText}
                    </div>
                    <div
                      style={{
                        width: '100%',
                        height: `${hPct}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: -58,
                        fontFamily: FONT_CONDENSED,
                        fontWeight: 800,
                        fontSize: 44,
                        color: VOX_COLORS.ink,
                      }}
                    >
                      {bar.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'scrapbook_collage_split': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div
              style={{
                position: 'absolute',
                top: '20.5%',
                left: '6%',
                right: '6%',
                textAlign: 'center',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 88,
                color: VOX_COLORS.ink,
              }}
            >
              {scene.equationText}
            </div>
            {/* Decorative geometric ink/red blocks */}
            <div
              style={{
                position: 'absolute',
                top: '28%',
                right: '14%',
                width: 170,
                height: 150,
                backgroundColor: VOX_COLORS.crimson,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '56%',
                left: '7%',
                width: 44,
                height: 92,
                backgroundColor: VOX_COLORS.ink,
              }}
            />

            {scene.tiles.slice(0, 2).map((tile, idx) => {
              const appear = idx * 0.45;
              const tScale = elapsed < appear ? 0 : 0.85 + 0.15 * easeOutCubic((elapsed - appear) / 0.28);
              const isLeft = idx === 0;
              return (
                <div
                  key={tile.badge}
                  style={{
                    position: 'absolute',
                    top: isLeft ? '35%' : '48%',
                    left: isLeft ? '10%' : '38%',
                    transform: `scale(${tScale}) rotate(${isLeft ? -2 : 1.5}deg)`,
                  }}
                >
                  <PaperCutoutFrame
                    cutoutSrc={tile.cutoutSrc}
                    fallbackIcon={tile.fallbackIcon}
                    width={430}
                  />
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: 8,
                      backgroundColor: VOX_COLORS.ink,
                      color: '#FFFFFF',
                      fontFamily: FONT_CONDENSED,
                      fontWeight: 800,
                      fontSize: 28,
                      padding: '4px 14px',
                    }}
                  >
                    {tile.badge}
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'dual_circle_compare': {
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div
              style={{
                position: 'absolute',
                top: '20.5%',
                left: '6%',
                right: '6%',
                textAlign: 'center',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 94,
                color: VOX_COLORS.ink,
              }}
            >
              {scene.headline}
            </div>
            <div
              style={{
                position: 'absolute',
                top: '36%',
                left: '6%',
                right: '6%',
                display: 'flex',
                justifyContent: 'space-around',
              }}
            >
              {scene.items.slice(0, 2).map((item, idx) => {
                const d = item.delaySec ?? idx * 0.7;
                const a = clamp((elapsed - d) / 0.3, 0, 1);
                return (
                  <div
                    key={item.country}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      opacity: a,
                      transform: `translateY(${(1 - a) * 20}px)`,
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: 310,
                        height: 310,
                        borderRadius: '50%',
                        backgroundColor: VOX_COLORS.crimson,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        overflow: 'hidden',
                      }}
                    >
                      <PaperCutoutFrame
                        cutoutSrc={item.cutoutSrc}
                        fallbackIcon={item.fallbackIcon}
                        width={250}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 22,
                        fontFamily: FONT_CONDENSED,
                        fontWeight: 800,
                        fontSize: 42,
                        color: VOX_COLORS.ink,
                      }}
                    >
                      {item.country}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_SERIF,
                        fontStyle: 'italic',
                        fontWeight: 700,
                        fontSize: 64,
                        color: VOX_COLORS.crimson,
                      }}
                    >
                      {item.stat}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      case 'torn_newspaper_clipping': {
        return (
          <div style={{ position: 'absolute', top: '20%', left: 0, right: 0 }}>
            <TornNewspaperSheet
              paperName={scene.paperName}
              section={scene.section}
              date={scene.date}
              articleHeadline={scene.articleHeadline}
              leftCol={scene.leftCol}
              rightCol={scene.rightCol}
              sourceNote={scene.sourceNote}
              cutoutSrc={scene.cutoutSrc}
              fallbackIcon={scene.fallbackIcon}
              highlightT={clamp((elapsed - 0.6) / 1.0, 0, 1)}
            />
          </div>
        );
      }

      case 'full_red_punch': {
        return (
          <div
            style={{
              position: 'absolute',
              top: '39%',
              left: '8%',
              right: '8%',
              textAlign: 'center',
              transform: `scale(${0.86 + 0.14 * pop})`,
            }}
          >
            {scene.lines.map((line, i) => (
              <div
                key={line}
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 108,
                  lineHeight: 0.98,
                  color: i === 0 ? '#FFFFFF' : VOX_COLORS.ink,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        );
      }

      case 'editorial_quote_card': {
        const quoteWords = scene.quoteText.trim().split(/\s+/);
        const quoteProgress = clamp((elapsed - 0.15) / Math.max(0.5, duration - 0.6), 0, 1);
        return (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div
              style={{
                position: 'absolute',
                top: '18.5%',
                left: '7%',
                fontFamily: FONT_SERIF,
                fontWeight: 700,
                fontSize: 150,
                lineHeight: 0.8,
                color: VOX_COLORS.crimson,
              }}
            >
              “
            </div>
            <div
              style={{
                position: 'absolute',
                top: '27.5%',
                left: '7%',
                right: '10%',
                fontFamily: FONT_SERIF,
                fontStyle: 'italic',
                fontWeight: 700,
                fontSize: 48,
                lineHeight: 1.32,
              }}
            >
              {quoteWords.map((w, idx) => (
                <span
                  key={idx}
                  style={{
                    color:
                      idx < quoteProgress * quoteWords.length
                        ? VOX_COLORS.ink
                        : 'rgba(27,25,23,0.28)',
                  }}
                >
                  {w}
                  {idx < quoteWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </div>

            <div style={{ position: 'absolute', top: '61%', left: '7%', width: '42%' }}>
              <div style={{ width: 72, height: 5, backgroundColor: VOX_COLORS.crimson, marginBottom: 14 }} />
              <div style={{ fontFamily: FONT_CONDENSED, fontWeight: 800, fontSize: 40, color: VOX_COLORS.ink }}>
                {scene.authorName}
              </div>
              {scene.authorTitle && (
                <div style={{ fontFamily: FONT_SANS, fontSize: 22, color: 'rgba(27,25,23,0.65)', marginTop: 4 }}>
                  {scene.authorTitle}
                </div>
              )}
            </div>

            <div
              style={{
                position: 'absolute',
                top: '48.5%',
                right: '7%',
                width: 390,
                height: 390,
                borderRadius: '50%',
                backgroundColor: VOX_COLORS.crimson,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PaperCutoutFrame
                cutoutSrc={scene.cutoutSrc}
                fallbackIcon={scene.fallbackIcon ?? 'portrait'}
                width={310}
              />
            </div>
          </div>
        );
      }

      case 'closing_thesis': {
        return (
          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '6%',
              right: '6%',
              textAlign: 'center',
              transform: `scale(${0.88 + 0.12 * pop})`,
            }}
          >
            {scene.lines.map((line) => (
              <div
                key={line.text}
                style={{
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 112,
                  lineHeight: 0.94,
                  color: line.color ?? VOX_COLORS.ink,
                }}
              >
                {line.text}
              </div>
            ))}
            {scene.kickerItalic && (
              <div
                style={{
                  marginTop: 22,
                  fontFamily: FONT_SERIF,
                  fontStyle: 'italic',
                  fontSize: 34,
                  color: VOX_COLORS.ink,
                }}
              >
                {scene.kickerItalic}
              </div>
            )}
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <ArchivalPaperBackdrop isCrimson={isFullRed} />
      <MastheadHeader masthead={masthead} inverted={isFullRed} />
      {renderBody()}
      <ProgressiveSubtitleBar
        text={scene.subtitleText}
        progress={subProgress}
        inverted={isFullRed}
      />
    </div>
  );
};
