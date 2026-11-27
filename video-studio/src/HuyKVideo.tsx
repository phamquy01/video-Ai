import React from 'react';
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import audioMeta from './audio-meta.json';
import timelineData from './timeline-data.json';
import { COLORS, FONT_CONDENSED, SAFE_ZONES, TEXT_STROKE_STYLE } from './styles';
import { KenBurnsMedia, type KenBurnsDirection } from './components/KenBurnsMedia';
import { CoachCover3DCutaway, ArtDecoRail3DCutaway } from './components/Cutaway3D';
import {
  type CalloutSpec,
  CenterBannerSplit,
  type ComparisonCardItem,
  CutoutStickerOverlay,
  HookCheatSheet,
  KeywordBadge,
  SignatureOutro,
  SplitScreenTypewriter,
  StackedComparisonCards,
  ThreeItemStaggeredGrid,
  TitleCardAnchor,
  VisualCalloutOverlay,
} from './components/Templates';

export interface TimelineShot {
  id: string;
  chapter: string;
  startSec: number;
  endSec: number;
  template:
    | 'hook-cheat-sheet'
    | 'fullscreen-broll'
    | 'fullscreen-host'
    | 'title-card-overlay'
    | 'split-screen-typewriter'
    | 'stacked-cards'
    | 'center-banner-split'
    | 'three-item-grid'
    | 'coach-3d-cutaway'
    | 'art-deco-3d-cutaway'
    | 'signature-outro';
  bgSrc?: string;
  direction?: KenBurnsDirection;
  blurPx?: number;
  brightness?: number;
  objectPosition?: string;
  showHostBottom?: boolean;
  titleCard?: { line1: string; line2: string; position?: 'center' | 'top' };
  badge?: { title: string; subtitle?: string; accent?: 'gold' | 'red' | 'white'; position?: 'top' | 'bottom-safe' };
  splitScreen?: { pipSrc: string; line1: string; line2: string; highlightLine?: 1 | 2 };
  stackedCards?: {
    title: string;
    secondCardDelaySec: number;
    cards: [ComparisonCardItem, ComparisonCardItem];
  };
  centerBanner?: {
    topSrc: string;
    topLabel: string;
    bottomSrc: string;
    bottomLabel: string;
    bannerText: string;
    bannerTone?: 'gold' | 'red';
  };
  threeGrid?: {
    title: string;
    items: [
      { src: string; label: string; delaySec: number },
      { src: string; label: string; delaySec: number },
      { src: string; label: string; delaySec: number },
    ];
  };
  callout?: CalloutSpec;
  showSticker?: boolean;
  sparkleBurst?: boolean;
  ctaPill?: string;
}

const DiamondSparkleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const stars = [
    { x: 435, y: 540, delay: 0, size: 1.1 },
    { x: 650, y: 590, delay: 5, size: 0.9 },
    { x: 495, y: 785, delay: 9, size: 1.2 },
    { x: 620, y: 840, delay: 14, size: 0.85 },
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 24 }}>
      {stars.map((s, idx) => {
        const local = Math.max(0, (frame + s.delay) % 24);
        const op = interpolate(local, [0, 8, 24], [0.15, 1, 0.15]);
        const sc = s.size * interpolate(local, [0, 8, 24], [0.6, 1.25, 0.65]);
        return (
          <g key={idx} transform={`translate(${s.x}, ${s.y}) scale(${sc})`} opacity={op}>
            <path d="M 0 -28 L 5 -5 L 28 0 L 5 5 L 0 28 L -5 5 L -28 0 L -5 -5 Z" fill="#FFFFFF" />
          </g>
        );
      })}
    </svg>
  );
};

const CtaCommentPill: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: SAFE_ZONES.bottom + 14,
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        transform: `translateY(${interpolate(pop, [0, 1], [32, 0])}px) scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
        opacity: pop,
        zIndex: 35,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 14, 0.88)',
          border: `3px solid ${COLORS.gold}`,
          borderRadius: 20,
          padding: '16px 24px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span
          style={{
            backgroundColor: COLORS.gold,
            color: '#111',
            fontFamily: FONT_CONDENSED,
            fontWeight: 800,
            fontSize: 28,
            padding: '4px 12px',
            borderRadius: 8,
            flexShrink: 0,
          }}
        >
          COMMENT
        </span>
        <span style={{ ...TEXT_STROKE_STYLE, fontSize: 33, lineHeight: 1.15, color: COLORS.white }}>
          {text}
        </span>
      </div>
    </div>
  );
};

const ShotRenderer: React.FC<{ shot: TimelineShot; durationInFrames: number }> = ({
  shot,
  durationInFrames,
}) => {
  const { fps } = useVideoConfig();

  const renderCore = () => {
    switch (shot.template) {
      case 'hook-cheat-sheet':
        return (
          <HookCheatSheet
            bgSrc={shot.bgSrc || 'b-roll/01_hook_noble_ring_closed.png'}
            durationInFrames={durationInFrames}
            showHostBottom={Boolean(shot.showHostBottom)}
          />
        );
      case 'fullscreen-host':
        return (
          <KenBurnsMedia
            src={shot.bgSrc || 'b-roll/host_huyk_workbench.png'}
            durationInFrames={durationInFrames}
            direction={shot.direction || 'in'}
            startScale={1.0}
            endScale={1.06}
            objectPosition={shot.objectPosition || 'center 28%'}
          />
        );
      case 'title-card-overlay':
        return (
          <>
            <KenBurnsMedia
              src={shot.bgSrc || 'b-roll/02_hook_ring_opened_secret.png'}
              durationInFrames={durationInFrames}
              direction={shot.direction || 'in'}
              blurPx={shot.blurPx ?? 4}
              brightness={shot.brightness ?? 0.68}
            />
            {shot.titleCard && (
              <TitleCardAnchor
                line1={shot.titleCard.line1}
                line2={shot.titleCard.line2}
                position={shot.titleCard.position}
              />
            )}
          </>
        );
      case 'split-screen-typewriter':
        return (
          <SplitScreenTypewriter
            bgSrc={shot.bgSrc || 'b-roll/01_hook_noble_ring_closed.png'}
            pipSrc={shot.splitScreen?.pipSrc || 'b-roll/03_roman_poison_ring_pip.png'}
            durationInFrames={durationInFrames}
            line1={shot.splitScreen?.line1 || ''}
            line2={shot.splitScreen?.line2 || ''}
            highlightLine={shot.splitScreen?.highlightLine}
          />
        );
      case 'stacked-cards':
        return (
          <StackedComparisonCards
            bgSrc={shot.bgSrc || 'b-roll/07_renaissance_georgian_ring.png'}
            durationInFrames={durationInFrames}
            title={shot.stackedCards?.title || ''}
            cards={shot.stackedCards!.cards}
            secondCardStartFrame={Math.round((shot.stackedCards?.secondCardDelaySec ?? 1.0) * fps)}
          />
        );
      case 'center-banner-split':
        return (
          <CenterBannerSplit
            bgSrc={shot.bgSrc || 'b-roll/04_roman_poison_ring_open_macro.png'}
            durationInFrames={durationInFrames}
            topSrc={shot.centerBanner!.topSrc}
            topLabel={shot.centerBanner!.topLabel}
            bottomSrc={shot.centerBanner!.bottomSrc}
            bottomLabel={shot.centerBanner!.bottomLabel}
            bannerText={shot.centerBanner!.bannerText}
            bannerTone={shot.centerBanner!.bannerTone}
          />
        );
      case 'three-item-grid':
        return (
          <ThreeItemStaggeredGrid
            bgSrc={shot.bgSrc || 'b-roll/07_renaissance_georgian_ring.png'}
            durationInFrames={durationInFrames}
            title={shot.threeGrid!.title}
            items={[
              {
                src: shot.threeGrid!.items[0].src,
                label: shot.threeGrid!.items[0].label,
                delayFrames: Math.round(shot.threeGrid!.items[0].delaySec * fps),
              },
              {
                src: shot.threeGrid!.items[1].src,
                label: shot.threeGrid!.items[1].label,
                delayFrames: Math.round(shot.threeGrid!.items[1].delaySec * fps),
              },
              {
                src: shot.threeGrid!.items[2].src,
                label: shot.threeGrid!.items[2].label,
                delayFrames: Math.round(shot.threeGrid!.items[2].delaySec * fps),
              },
            ]}
          />
        );
      case 'coach-3d-cutaway':
        return <CoachCover3DCutaway durationInFrames={durationInFrames} />;
      case 'art-deco-3d-cutaway':
        return <ArtDecoRail3DCutaway durationInFrames={durationInFrames} />;
      case 'signature-outro':
        return <SignatureOutro />;
      case 'fullscreen-broll':
      default:
        return (
          <KenBurnsMedia
            src={shot.bgSrc || 'b-roll/01_hook_noble_ring_closed.png'}
            durationInFrames={durationInFrames}
            direction={shot.direction || 'in'}
            blurPx={shot.blurPx ?? 0}
            brightness={shot.brightness ?? 1}
            objectPosition={shot.objectPosition || 'center center'}
          />
        );
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {renderCore()}
      {shot.sparkleBurst && <DiamondSparkleOverlay />}
      {shot.callout && <VisualCalloutOverlay callout={shot.callout} />}
      {shot.badge && (
        <KeywordBadge
          title={shot.badge.title}
          subtitle={shot.badge.subtitle}
          accent={shot.badge.accent}
          position={shot.badge.position}
        />
      )}
      {shot.showSticker && <CutoutStickerOverlay />}
      {shot.ctaPill && <CtaCommentPill text={shot.ctaPill} />}
    </div>
  );
};

export const HuyKMainVideo: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const shots = timelineData.shots as TimelineShot[];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#050507' }}>
      <Audio src={staticFile('audio/audio_mix_master.wav')} />

      {shots.map((shot, idx) => {
        const isLast = idx === shots.length - 1;
        const from = isLast
          ? audioMeta.outroStartFrame
          : Math.round(shot.startSec * fps);
        const nextFrom = isLast
          ? durationInFrames
          : idx === shots.length - 2
          ? audioMeta.outroStartFrame
          : Math.round(shots[idx + 1].startSec * fps);
        const shotDuration = Math.max(1, nextFrom - from);

        return (
          <Sequence key={shot.id} from={from} durationInFrames={shotDuration}>
            <ShotRenderer shot={shot} durationInFrames={shotDuration} />
          </Sequence>
        );
      })}
    </div>
  );
};

export const SignatureOutroComposition: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#050507' }}>
      <Audio src={staticFile('audio/sfx_boing.wav')} />
      <SignatureOutro />
    </div>
  );
};
