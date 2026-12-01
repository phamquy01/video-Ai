import React from 'react';
import { Img, OffthreadVideo, Sequence, staticFile, useVideoConfig } from 'remotion';
import {
  FONT_SANS,
  FONT_SERIF,
  NumberedKicker,
  OBSIDIAN_COLORS,
  ObsidianIconSvg,
} from './ObsidianPrimitives';
import type { ObsidianBeat } from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

const pillStyle = (active: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 24px',
  borderRadius: 999,
  backgroundColor: OBSIDIAN_COLORS.glassBg,
  border: `1.5px solid ${
    active ? OBSIDIAN_COLORS.goldBorder : OBSIDIAN_COLORS.glassBorder
  }`,
  fontFamily: FONT_SANS,
  fontWeight: 600,
  fontSize: 25,
  color: active ? OBSIDIAN_COLORS.white : 'rgba(244,244,242,0.72)',
});

export interface ObsidianBeatRendererProps {
  beat: ObsidianBeat;
  timeSec: number;
}

export const ObsidianBeatRenderer: React.FC<ObsidianBeatRendererProps> = ({
  beat,
  timeSec,
}) => {
  const { fps } = useVideoConfig();
  const elapsed = Math.max(0, timeSec - beat.startSec);
  const enterT = easeOutCubic(elapsed / 0.34);
  const fadeOut = clamp((beat.endSec - timeSec) / 0.22, 0, 1);
  const opacity = Math.min(enterT, fadeOut);
  const translateY = (1 - enterT) * 16;
  const blurPx = (1 - enterT) * 5;

  const isSplit = beat.stageMode === 'split_speaker';

  const renderContent = () => {
    switch (beat.template) {
      case 'photo_stat_split': {
        return (
          <div style={{ width: '88%', display: 'flex', alignItems: 'center', gap: 38 }}>
            <div style={{ width: 290, flexShrink: 0 }}>
              <div
                style={{
                  width: 290,
                  height: 310,
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: `1px solid ${OBSIDIAN_COLORS.glassBorder}`,
                  backgroundColor: '#12161E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {beat.photoVideoSrc ? (
                  <Sequence from={Math.max(0, Math.round(beat.startSec * fps))} layout="none">
                    <OffthreadVideo
                      key={`${beat.id}-vid`}
                      src={staticFile(beat.photoVideoSrc)}
                      startFrom={Math.max(0, Math.round((beat.photoVideoStartSec ?? 0) * fps))}
                      muted
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                ) : beat.photoSrc ? (
                  <Img
                    src={staticFile(beat.photoSrc)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <ObsidianIconSvg icon={beat.photoIcon ?? 'pill'} size={96} />
                )}
              </div>
              {beat.photoCaptionTop && (
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: FONT_SANS,
                    fontWeight: 600,
                    fontSize: 16,
                    letterSpacing: '0.14em',
                    color: OBSIDIAN_COLORS.gold,
                    textTransform: 'uppercase',
                  }}
                >
                  {beat.photoCaptionTop}
                </div>
              )}
              {beat.photoCaptionBottom && (
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: FONT_SERIF,
                    fontSize: 30,
                    color: 'rgba(244,244,242,0.82)',
                  }}
                >
                  {beat.photoCaptionBottom}
                </div>
              )}
            </div>

            <div style={{ flex: 1 }}>
              <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
              {beat.subtitleAbove && (
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 24,
                    color: 'rgba(244,244,242,0.72)',
                    marginBottom: 14,
                  }}
                >
                  {beat.subtitleAbove}
                </div>
              )}
              <div style={{ fontFamily: FONT_SERIF, lineHeight: 1.0, color: OBSIDIAN_COLORS.gold }}>
                <span style={{ fontSize: beat.heroText.length > 4 ? 76 : 154 }}>
                  {beat.heroText}
                </span>
                {beat.heroSuffix && (
                  <span style={{ fontSize: 64, fontStyle: 'italic', marginLeft: 4 }}>
                    {beat.heroSuffix}
                  </span>
                )}
                {beat.heroItalicWord && (
                  <div style={{ fontSize: 64, fontStyle: 'italic', color: OBSIDIAN_COLORS.white }}>
                    {beat.heroItalicWord}
                  </div>
                )}
              </div>
              <div
                style={{
                  marginTop: 20,
                  height: 1,
                  width: `${100 * clamp(elapsed / 0.6, 0, 1)}%`,
                  background:
                    'linear-gradient(90deg, rgba(229,208,157,0.45) 0%, rgba(229,208,157,0) 100%)',
                }}
              />
            </div>
          </div>
        );
      }

      case 'vertical_scale_bars': {
        return (
          <div style={{ width: '82%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div
              style={{
                marginTop: 26,
                height: 440,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: 64,
              }}
            >
              {beat.bars.map((bar, idx) => {
                const barDelay = bar.delaySec ?? idx * 0.25;
                const fill = easeOutCubic((elapsed - barDelay) / 0.65);
                const h = Math.round(clamp(bar.heightRatio * 340 * fill, 8, 340));
                const bg =
                  bar.tone === 'coral_warning'
                    ? `linear-gradient(180deg, ${OBSIDIAN_COLORS.coralLight} 0%, ${OBSIDIAN_COLORS.coralDark} 100%)`
                    : bar.tone === 'gold'
                      ? OBSIDIAN_COLORS.gold
                      : '#353840';

                return (
                  <div
                    key={bar.label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      width: 190,
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: h,
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                        background: bg,
                        paddingTop: 18,
                        boxSizing: 'border-box',
                      }}
                    >
                      {bar.badgeInside && fill > 0.3 && (
                        <div
                          style={{
                            fontFamily: FONT_SANS,
                            fontWeight: 800,
                            fontSize: 22,
                            letterSpacing: '0.08em',
                            color: bar.tone === 'gold' ? '#17140E' : '#FFFFFF',
                            padding: '0 10px',
                          }}
                        >
                          {bar.badgeInside}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        fontFamily: FONT_SANS,
                        fontWeight: 700,
                        fontSize: 22,
                        letterSpacing: '0.12em',
                        color: '#F4F4F2',
                        textShadow: '0 3px 14px rgba(0, 0, 0, 0.92)',
                        lineHeight: 1.35,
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

      case 'icon_pills_focus': {
        const pills = beat.pills ?? [];
        const span = Math.max(0.4, beat.endSec - beat.startSec - 0.15);
        const pillActiveIdx = Math.floor(clamp(elapsed / span, 0, 0.999) * Math.max(1, pills.length));
        return (
          <div style={{ textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div style={{ margin: '14px 0 22px 0' }}>
              <ObsidianIconSvg icon={beat.icon} size={isSplit ? 64 : 104} />
            </div>
            {pills.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
                {pills.map((p, pIdx) => {
                  const isSpotlit = pIdx === pillActiveIdx;
                  const isLit = pIdx <= pillActiveIdx;
                  return (
                    <div
                      key={p.label}
                      style={{
                        ...pillStyle(Boolean(p.active) && isLit),
                        borderColor: isSpotlit ? '#FFE6A3' : isLit ? OBSIDIAN_COLORS.goldBorder : OBSIDIAN_COLORS.glassBorder,
                        color: isSpotlit ? '#FFE6A3' : isLit ? OBSIDIAN_COLORS.white : 'rgba(244,244,242,0.45)',
                        backgroundColor: isSpotlit ? 'rgba(229, 208, 157, 0.16)' : OBSIDIAN_COLORS.glassBg,
                        boxShadow: isSpotlit ? '0 0 24px rgba(229, 208, 157, 0.36)' : 'none',
                        transform: isSpotlit ? 'scale(1.06)' : 'scale(1)',
                      }}
                    >
                      {p.icon && <ObsidianIconSvg icon={p.icon} size={22} color={OBSIDIAN_COLORS.gold} />}
                      <span>{p.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }

      case 'editorial_statement_pills': {
        const beatSpan = Math.max(0.4, beat.endSec - beat.startSec - 0.15);
        const beatProg = clamp(elapsed / beatSpan, 0, 0.999);
        const pills = beat.pills ?? [];
        const words: Array<{ w: string; style: 'caps_sans' | 'italic_serif' }> = [];
        for (const tok of beat.headlineTokens) {
          for (const w of tok.text.trim().split(/\s+/).filter(Boolean)) {
            words.push({ w, style: tok.style });
          }
        }
        const hlIdx = Math.floor(beatProg * Math.max(1, words.length));
        const pillIdx = Math.floor(beatProg * Math.max(1, pills.length));

        return (
          <div style={{ width: '88%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div style={{ lineHeight: 1.2, marginBottom: 20 }}>
              {words.map((item, i) => {
                const isSerif = item.style === 'italic_serif';
                const isCurr = i === hlIdx;
                const isPassed = i < hlIdx;
                return (
                  <span
                    key={`${beat.id}-hl-${i}`}
                    style={{
                      display: 'inline-block',
                      fontFamily: FONT_SERIF,
                      fontStyle: isSerif ? 'italic' : 'normal',
                      fontSize: isSplit ? 54 : 66,
                      color: isCurr
                        ? '#FFE6A3'
                        : isSerif
                          ? OBSIDIAN_COLORS.gold
                          : OBSIDIAN_COLORS.white,
                      opacity: isCurr ? 1 : isPassed ? 0.9 : 0.45,
                      transform: isCurr ? 'scale(1.06)' : 'scale(1)',
                      textShadow: isCurr
                        ? '0 0 28px rgba(255, 224, 140, 0.85)'
                        : 'none',
                      marginLeft: i > 0 ? 12 : 0,
                    }}
                  >
                    {item.w}
                  </span>
                );
              })}
            </div>
            {pills.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                {pills.map((p, idx) => {
                  const isSpot = idx === pillIdx;
                  return (
                    <div
                      key={p.label}
                      style={{
                        ...pillStyle(Boolean(p.active)),
                        borderColor: isSpot ? '#FFE6A3' : OBSIDIAN_COLORS.goldBorder,
                        color: isSpot ? '#FFE6A3' : OBSIDIAN_COLORS.white,
                        backgroundColor: isSpot ? 'rgba(229, 208, 157, 0.16)' : OBSIDIAN_COLORS.glassBg,
                        boxShadow: isSpot ? '0 0 22px rgba(229, 208, 157, 0.34)' : 'none',
                        transform: isSpot ? 'scale(1.05)' : 'scale(1)',
                      }}
                    >
                      <span>{p.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      }

      case 'process_flow_nodes': {
        const span = Math.max(0.5, beat.endSec - beat.startSec - 0.15);
        const nodeIdx = Math.floor(clamp(elapsed / span, 0, 0.999) * Math.max(1, beat.nodes.length));
        return (
          <div style={{ width: '90%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div
              style={{
                marginTop: 22,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              {beat.nodes.map((node, idx) => {
                const isSpot = idx === nodeIdx;
                const isLit = idx <= nodeIdx;
                return (
                  <React.Fragment key={node.label}>
                    {idx > 0 && (
                      <div
                        style={{
                          width: 44,
                          height: 1.5,
                          backgroundColor: isLit ? 'rgba(229,208,157,0.72)' : 'rgba(229,208,157,0.22)',
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: 225,
                        padding: '28px 14px',
                        borderRadius: 18,
                        backgroundColor: isSpot
                          ? 'rgba(18, 24, 22, 0.84)'
                          : 'rgba(12, 15, 20, 0.72)',
                        border: `1.5px solid ${
                          isSpot
                            ? '#FFE6A3'
                            : isLit && node.active
                              ? OBSIDIAN_COLORS.goldBorder
                              : 'rgba(255,255,255,0.24)'
                        }`,
                        boxShadow: isSpot
                          ? '0 10px 30px rgba(0,0,0,0.55), 0 0 28px rgba(229, 208, 157, 0.36)'
                          : '0 8px 22px rgba(0,0,0,0.45)',
                        transform: isSpot ? 'scale(1.06)' : 'scale(1)',
                        opacity: isLit ? 1 : 0.72,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 14,
                      }}
                    >
                      <ObsidianIconSvg
                        icon={node.icon}
                        size={44}
                        color={isSpot ? '#FFE6A3' : node.active ? OBSIDIAN_COLORS.gold : OBSIDIAN_COLORS.white}
                      />
                      <span
                        style={{
                          fontFamily: FONT_SANS,
                          fontWeight: isSpot ? 700 : 500,
                          fontSize: 22,
                          color: isSpot ? '#FFE6A3' : OBSIDIAN_COLORS.white,
                        }}
                      >
                        {node.label}
                      </span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        );
      }

      case 'horizontal_year_timeline': {
        const lineT = easeOutCubic((elapsed - 0.15) / 0.85);
        return (
          <div style={{ width: '86%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: 8,
              }}
            >
              <span style={{ fontFamily: FONT_SERIF, fontSize: 54, color: OBSIDIAN_COLORS.gold }}>
                {beat.startYear}
              </span>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 54, color: OBSIDIAN_COLORS.coralLight }}>
                {beat.endYear}
              </span>
            </div>

            <div style={{ position: 'relative', height: 26, display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  border: `2.5px solid ${OBSIDIAN_COLORS.gold}`,
                  backgroundColor: OBSIDIAN_COLORS.bg,
                  zIndex: 2,
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 2.5,
                  background: `linear-gradient(90deg, ${OBSIDIAN_COLORS.gold} 0%, ${OBSIDIAN_COLORS.coralLight} 100%)`,
                  transformOrigin: 'left center',
                  transform: `scaleX(${lineT})`,
                }}
              />
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  backgroundColor: OBSIDIAN_COLORS.coralLight,
                  opacity: lineT > 0.8 ? 1 : 0.2,
                  zIndex: 2,
                }}
              />
            </div>

            {beat.subLabel && (
              <div
                style={{
                  marginTop: 12,
                  textAlign: 'left',
                  fontFamily: FONT_SANS,
                  fontWeight: 600,
                  fontSize: 20,
                  letterSpacing: '0.16em',
                  color: OBSIDIAN_COLORS.mutedText,
                }}
              >
                {beat.subLabel}
              </div>
            )}
          </div>
        );
      }

      case 'dark_quote_card': {
        const span = Math.max(0.5, beat.endSec - beat.startSec - 0.18);
        const quoteWords: Array<{ w: string; hl: boolean }> = [];
        if (beat.quoteParts) {
          for (const qp of beat.quoteParts) {
            for (const w of qp.text.trim().split(/\s+/).filter(Boolean)) {
              quoteWords.push({ w, hl: Boolean(qp.highlight) });
            }
          }
        } else {
          for (const w of beat.quoteText.trim().split(/\s+/).filter(Boolean)) {
            quoteWords.push({ w, hl: false });
          }
        }
        const activeQuoteIdx = Math.floor(
          clamp(elapsed / span, 0, 0.999) * Math.max(1, quoteWords.length),
        );

        return (
          <div style={{ width: '88%', textAlign: 'left' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div
              style={{
                borderRadius: 20,
                backgroundColor: isSplit ? 'rgba(11, 13, 18, 0.72)' : OBSIDIAN_COLORS.glassBg,
                border: `1.5px solid ${OBSIDIAN_COLORS.glassBorder}`,
                padding: isSplit ? '18px 26px' : '32px 38px',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: isSplit ? 48 : 78,
                  lineHeight: 0.65,
                  color: OBSIDIAN_COLORS.gold,
                  marginBottom: isSplit ? 8 : 14,
                }}
              >
                “
              </div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: isSplit ? 31 : 44,
                  lineHeight: isSplit ? 1.28 : 1.35,
                  whiteSpace: 'pre-line',
                }}
              >
                {quoteWords.map((item, idx) => {
                  const isCurr = idx === activeQuoteIdx;
                  const isLit = idx <= activeQuoteIdx;
                  return (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-block',
                        fontStyle: item.hl ? 'italic' : 'normal',
                        color: isCurr
                          ? '#FFE6A3'
                          : item.hl
                            ? OBSIDIAN_COLORS.gold
                            : OBSIDIAN_COLORS.white,
                        opacity: isCurr ? 1 : isLit ? 0.92 : 0.42,
                        textShadow: isCurr
                          ? '0 0 22px rgba(255, 224, 140, 0.85)'
                          : 'none',
                        transform: isCurr ? 'scale(1.05)' : 'scale(1)',
                        marginLeft: idx > 0 ? 10 : 0,
                      }}
                    >
                      {item.w}
                    </span>
                  );
                })}
              </div>
              {beat.attribution && (
                <div
                  style={{
                    marginTop: 22,
                    fontFamily: FONT_SANS,
                    fontWeight: 600,
                    fontSize: 17,
                    letterSpacing: '0.16em',
                    color: OBSIDIAN_COLORS.mutedText,
                    textTransform: 'uppercase',
                  }}
                >
                  {beat.attribution}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'revolving_door_cycle': {
        const spinDeg = (elapsed * 42) % 360;
        return (
          <div style={{ width: '88%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 28,
              }}
            >
              {[beat.leftNode, beat.rightNode].map((node, idx) => (
                <React.Fragment key={node.label}>
                  {idx === 1 && (
                    <div style={{ transform: `rotate(${spinDeg.toFixed(1)}deg)` }}>
                      <ObsidianIconSvg icon="revolving_arrows" size={76} />
                    </div>
                  )}
                  <div
                    style={{
                      width: 245,
                      padding: '28px 16px',
                      borderRadius: 18,
                      backgroundColor: OBSIDIAN_COLORS.glassBg,
                      border: `1.5px solid ${OBSIDIAN_COLORS.glassBorder}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <ObsidianIconSvg icon={node.icon} size={56} color={OBSIDIAN_COLORS.white} />
                    <span style={{ fontFamily: FONT_SERIF, fontSize: 34, color: OBSIDIAN_COLORS.white }}>
                      {node.label}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        );
      }

      case 'hero_metric_pills': {
        return (
          <div style={{ width: '88%', textAlign: 'center' }}>
            <NumberedKicker beatNumber={beat.beatNumber} kickerLabel={beat.kickerLabel} />
            <div style={{ fontFamily: FONT_SERIF, color: OBSIDIAN_COLORS.gold, lineHeight: 1.0 }}>
              <span style={{ fontSize: 174 }}>{beat.metricText}</span>
              {beat.metricSuffix && (
                <span style={{ fontSize: 82, fontStyle: 'italic', marginLeft: 4 }}>
                  {beat.metricSuffix}
                </span>
              )}
            </div>
            {beat.pills && (
              <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', gap: 18 }}>
                {beat.pills.map((p) => (
                  <div key={p.label} style={pillStyle(Boolean(p.active))}>
                    <span>{p.label}</span>
                  </div>
                ))}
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
    <div
      style={{
        position: 'absolute',
        top: isSplit ? '10.5%' : '26%',
        left: 0,
        right: 0,
        height: isSplit ? '29%' : '48%',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${translateY.toFixed(1)}px)`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
      }}
    >
      {renderContent()}
    </div>
  );
};
