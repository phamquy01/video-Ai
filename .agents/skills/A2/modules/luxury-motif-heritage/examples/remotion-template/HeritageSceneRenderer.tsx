import React from 'react';
import { Img, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HERITAGE_COLORS,
  HERITAGE_FONTS,
  MediaSlotLayer,
  ProceduralArchivalPressCard,
  ProceduralGoldenTeardrop,
  ProceduralWaterDropletAndRipples,
  ProgressiveMotifOutline,
  VelvetStudioBackdrop,
  WarmExposureFlash,
  clamp01,
  resolveMediaSrc,
} from './HeritagePrimitives';
import type {
  ArchivalPressCardScene,
  CopyrightDisclaimerSlateScene,
  ElementToGoldMorphScene,
  EncoreHeroLockupScene,
  FramedEraCounterScene,
  HeritageBackdropClip,
  HeritageScene,
  QuadrantTraitShowcaseScene,
  SafeZoneMode,
  SplitHorizonHookScene,
  SvgMotifOutlineRevealScene,
} from './types';

const MovingHeritageBackdrop: React.FC<{
  clips?: HeritageBackdropClip[];
  timeSec: number;
  fps: number;
  tone?: 'velvet_noir' | 'midnight_hydro';
}> = ({ clips, timeSec, fps, tone = 'velvet_noir' }) => {
  if (!clips || clips.length === 0) return null;
  const active = clips.find((c) => timeSec >= c.startSec && timeSec < c.endSec);
  if (!active) return null;
  const resolved = resolveMediaSrc(active.src);
  if (!resolved) return null;

  const fadeIn = clamp01((timeSec - active.startSec) / 0.25);
  const fadeOut = clamp01((active.endSec - timeSec) / 0.2);
  const alpha = Math.min(fadeIn, fadeOut) * (active.opacity ?? 0.44);
  const startFrom = Math.max(0, Math.round((active.mediaStartSec ?? 0) * fps));
  const clipFromFrame = Math.max(0, Math.round(active.startSec * fps));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: alpha }}>
        <Sequence from={clipFromFrame} layout="none">
          <OffthreadVideo
            key={active.id}
            src={resolved}
            startFrom={startFrom}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: tone === 'midnight_hydro' ? 'contrast(1.08) saturate(1.06)' : 'contrast(1.06) saturate(0.96)',
            }}
          />
        </Sequence>
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            tone === 'midnight_hydro'
              ? 'radial-gradient(ellipse at 50% 48%, rgba(10,19,28,0.16) 0%, rgba(7,13,20,0.48) 70%, rgba(7,13,20,0.74) 100%)'
              : 'radial-gradient(ellipse at 50% 48%, rgba(14,13,11,0.14) 0%, rgba(14,13,11,0.46) 70%, rgba(14,13,11,0.72) 100%)',
        }}
      />
    </div>
  );
};

const CutoutPieceDisplay: React.FC<{
  src?: string;
  blendMode?: 'normal' | 'screen';
  variant: 'single' | 'pair';
  maxWidth: number;
  maxHeight: number;
  scale?: number;
}> = ({ src, blendMode = 'screen', variant, maxWidth, maxHeight, scale = 1 }) => {
  const resolved = resolveMediaSrc(src);
  if (!resolved) {
    return <ProceduralGoldenTeardrop variant={variant} scale={scale} />;
  }

  const useScreen = blendMode === 'screen';
  return (
    <Img
      src={resolved}
      style={{
        maxWidth,
        maxHeight,
        objectFit: 'contain',
        transform: `scale(${scale})`,
        mixBlendMode: blendMode,
        ...(useScreen
          ? {
              maskImage: 'radial-gradient(circle, #000000 58%, transparent 94%)',
              WebkitMaskImage:
                'radial-gradient(circle, #000000 58%, transparent 94%)',
            }
          : {
              filter: 'drop-shadow(0 24px 34px rgba(0, 0, 0, 0.72))',
            }),
      }}
    />
  );
};

const SplitHorizonHookView: React.FC<{
  scene: SplitHorizonHookScene;
  timeSec: number;
  fps: number;
}> = ({ scene, timeSec, fps }) => {
  const ratio = scene.splitRatioY ?? 0.445;
  const topPct = `${(ratio * 100).toFixed(2)}%`;
  const bottomPct = `${((1 - ratio) * 100).toFixed(2)}%`;
  const localFrame = Math.max(0, Math.round((timeSec - scene.startSec) * fps));

  const heroOut = interpolate(
    timeSec,
    [scene.straddleRevealSec - 0.3, scene.straddleRevealSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const yearIn = spring({
    frame: Math.max(0, Math.round((timeSec - scene.straddleRevealSec) * fps)),
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const showYear = timeSec >= scene.straddleRevealSec - 0.05;

  const entryOpacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: HERITAGE_COLORS.noir }}>
      {/* Upper 44.5% Editorial Model Close-Up */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: topPct,
          overflow: 'hidden',
        }}
      >
        <Sequence from={Math.max(0, Math.round(scene.startSec * fps))} layout="none">
          <MediaSlotLayer
            media={scene.topMedia}
            fps={fps}
            fallbackLabel={scene.topMedia?.captionHint ?? 'MODEL CLOSE-UP'}
          />
        </Sequence>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(14,13,11,0.72) 0%, rgba(14,13,11,0.28) 52%, rgba(14,13,11,0) 100%)',
          }}
        />
        {scene.kicker ? (
          <div
            style={{
              position: 'absolute',
              top: 52,
              left: 58,
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.24em',
              color: HERITAGE_COLORS.champagneCream,
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.88)',
              textTransform: 'uppercase',
              opacity: entryOpacity,
            }}
          >
            {scene.kicker}
          </div>
        ) : null}

        <div
          style={{
            position: 'absolute',
            bottom: 42,
            left: 58,
            opacity: heroOut * entryOpacity,
          }}
        >
          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 0.92,
              color: HERITAGE_COLORS.ivoryWhite,
              textShadow: '0 4px 18px rgba(0, 0, 0, 0.84)',
              textTransform: 'uppercase',
            }}
          >
            {scene.heroTitle}
          </div>
          {scene.heroItalicSub ? (
            <div
              style={{
                fontFamily: HERITAGE_FONTS.serif,
                fontStyle: 'italic',
                fontSize: 48,
                color: HERITAGE_COLORS.champagneCream,
                textShadow: '0 3px 14px rgba(0, 0, 0, 0.84)',
                marginTop: 2,
              }}
            >
              {scene.heroItalicSub}
            </div>
          ) : null}
        </div>
      </div>

      {/* Lower 55.5% Host Workbench Footage */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: bottomPct,
          overflow: 'hidden',
        }}
      >
        <Sequence from={Math.max(0, Math.round(scene.startSec * fps))} layout="none">
          <MediaSlotLayer
            media={scene.bottomMedia}
            fps={fps}
            fallbackLabel={scene.bottomMedia?.captionHint ?? 'HOST WORKBENCH'}
            warmTone={false}
          />
        </Sequence>
      </div>

      {/* Crisp 3px Champagne Cream Horizon Rule */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: topPct,
          height: 3,
          backgroundColor: HERITAGE_COLORS.champagneCream,
          opacity: 0.9,
          zIndex: 10,
        }}
      />

      {/* Giant Straddling Year across Y = 44.5% */}
      {showYear ? (
        <div
          style={{
            position: 'absolute',
            left: 58,
            top: topPct,
            transform: `translateY(-52%) scale(${interpolate(yearIn, [0, 1], [0.88, 1])})`,
            opacity: yearIn,
            zIndex: 20,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize:
                scene.straddleYear.length > 5
                  ? scene.straddleYear.length > 9
                    ? 104
                    : 138
                  : 232,
              fontWeight: 800,
              lineHeight: 0.86,
              color: HERITAGE_COLORS.champagneCream,
              letterSpacing: '-0.02em',
              textShadow: '0 10px 36px rgba(0, 0, 0, 0.72)',
            }}
          >
            {scene.straddleYear}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const ArchivalPressCardView: React.FC<{
  scene: ArchivalPressCardScene;
  timeSec: number;
  fps: number;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, timeSec, fps, backdropClips }) => {
  const localFrame = Math.max(0, Math.round((timeSec - scene.startSec) * fps));
  const cardSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const revealAt = scene.subjectRevealSec ?? scene.startSec + 1.4;
  const subjectProgress = interpolate(timeSec, [revealAt, revealAt + 0.55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tilt = scene.cardTiltDeg ?? 2.2;
  const resolvedCard = resolveMediaSrc(scene.cardImageSrc);
  const resolvedCardVideo = resolveMediaSrc(scene.cardVideoSrc);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone="velvet_noir" />
      <MovingHeritageBackdrop clips={backdropClips} timeSec={timeSec} fps={fps} tone="velvet_noir" />

      {scene.kicker ? (
        <div
          style={{
            position: 'absolute',
            top: 225,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: HERITAGE_FONTS.sans,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '0.26em',
            color: HERITAGE_COLORS.warmTaupe,
            textTransform: 'uppercase',
            opacity: cardSpring,
          }}
        >
          {scene.kicker}
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          top: 325,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(
            cardSpring,
            [0, 1],
            [40, 0],
          )}px) rotate(${tilt}deg)`,
          opacity: cardSpring,
        }}
      >
        {resolvedCardVideo ? (
          <div
            style={{
              width: 790,
              height: 515,
              borderRadius: 8,
              overflow: 'hidden',
              border: '2px solid rgba(237, 224, 196, 0.45)',
              boxShadow: '0 32px 72px rgba(0, 0, 0, 0.78)',
            }}
          >
            <Sequence from={Math.max(0, Math.round(scene.startSec * fps))} layout="none">
              <OffthreadVideo
                key={`${scene.id}-cardvid`}
                src={resolvedCardVideo}
                startFrom={Math.max(0, Math.round((scene.cardVideoStartSec ?? 0) * fps))}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 30%',
                }}
              />
            </Sequence>
          </div>
        ) : resolvedCard ? (
          <Img
            src={resolvedCard}
            style={{
              width: 790,
              height: 515,
              objectFit: 'cover',
              borderRadius: 6,
              boxShadow: '0 32px 72px rgba(0, 0, 0, 0.72)',
            }}
          />
        ) : (
          <ProceduralArchivalPressCard
            masthead={scene.cardMasthead}
            subhead={scene.cardSubhead}
            headline={scene.cardHeadline}
            columns={scene.cardColumns}
            portraitSrc={scene.portraitSrc}
            productSrc={scene.productSrc}
          />
        )}
      </div>

      {/* Subject / Designer Name Lockup */}
      <div
        style={{
          position: 'absolute',
          top: 935,
          left: 60,
          right: 60,
          textAlign: 'center',
          opacity: subjectProgress,
          transform: `translateY(${interpolate(subjectProgress, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 0.95,
            color: HERITAGE_COLORS.ivoryWhite,
            textShadow: '0 6px 24px rgba(0, 0, 0, 0.76), 0 2px 6px rgba(0, 0, 0, 0.88)',
            textTransform: 'uppercase',
          }}
        >
          {scene.subjectName}
        </div>
        {scene.subjectItalicAction ? (
          <div
            style={{
              fontFamily: HERITAGE_FONTS.serif,
              fontStyle: 'italic',
              fontSize: 52,
              color: HERITAGE_COLORS.champagneCream,
              textShadow: '0 4px 18px rgba(0, 0, 0, 0.8)',
              marginTop: 8,
            }}
          >
            {scene.subjectItalicAction}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const SvgMotifOutlineRevealView: React.FC<{
  scene: SvgMotifOutlineRevealScene;
  timeSec: number;
  fps: number;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, timeSec, fps, backdropClips }) => {
  const phaseSplit = scene.phaseSplitSec ?? scene.drawEndSec + 0.25;
  const drawProgress = clamp01(
    (timeSec - scene.drawStartSec) /
      Math.max(0.1, scene.drawEndSec - scene.drawStartSec),
  );
  const floatY = Math.sin(timeSec * 1.45) * 6;

  const traitsOpacity = interpolate(
    timeSec,
    [phaseSplit - 0.35, phaseSplit],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const finalOpacity = interpolate(
    timeSec,
    [phaseSplit, phaseSplit + 0.45],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone="velvet_noir" />
      <MovingHeritageBackdrop clips={backdropClips} timeSec={timeSec} fps={fps} tone="velvet_noir" />

      {/* Left Stacked Traits (Phase A) */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 72,
          opacity: traitsOpacity,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {scene.traits.map((trait, idx) => {
          const itemAlpha = interpolate(
            timeSec,
            [trait.revealSec, trait.revealSec + 0.35],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );
          return (
            <div
              key={idx}
              style={{
                fontFamily: HERITAGE_FONTS.display,
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 0.94,
                textTransform: 'uppercase',
                color: trait.highlight
                  ? HERITAGE_COLORS.champagneCream
                  : HERITAGE_COLORS.ivoryWhite,
                textShadow: '0 6px 24px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.85)',
                opacity: itemAlpha,
                transform: `translateY(${interpolate(itemAlpha, [0, 1], [14, 0])}px)`,
              }}
            >
              {trait.text}
            </div>
          );
        })}
      </div>

      {/* Apex Title Reveal (Phase B) */}
      {scene.finalTitle ? (
        <div
          style={{
            position: 'absolute',
            top: 315,
            left: 56,
            right: 56,
            textAlign: 'center',
            opacity: finalOpacity,
            transform: `translateY(${interpolate(finalOpacity, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: HERITAGE_FONTS.display,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 0.94,
              textTransform: 'uppercase',
              color: HERITAGE_COLORS.champagneCream,
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.85)',
            }}
          >
            {scene.finalTitle}
          </div>
          {scene.finalItalicSub ? (
            <div
              style={{
                fontFamily: HERITAGE_FONTS.serif,
                fontStyle: 'italic',
                fontSize: 52,
                color: HERITAGE_COLORS.ivoryWhite,
                textShadow: '0 4px 18px rgba(0, 0, 0, 0.78)',
                marginTop: 6,
              }}
            >
              {scene.finalItalicSub}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Centered Cutout + Progressive Vector Contour */}
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: '50%',
          transform: `translateX(-50%) translateY(${floatY}px)`,
          width: 480,
          height: 540,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {!scene.hideCutout ? (
          <CutoutPieceDisplay
            src={scene.productCutoutSrc}
            blendMode={scene.blendMode}
            variant="pair"
            maxWidth={380}
            maxHeight={420}
          />
        ) : null}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <ProgressiveMotifOutline
            preset={scene.motifPreset}
            customPath={scene.customSvgPath}
            progress={drawProgress}
          />
        </div>
      </div>
    </div>
  );
};

const ElementToGoldMorphView: React.FC<{
  scene: ElementToGoldMorphScene;
  timeSec: number;
  fps: number;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, timeSec, fps, backdropClips }) => {
  const morphSpan = scene.morphDurationSec ?? 0.85;
  const morphProgress = clamp01((timeSec - scene.morphStartSec) / morphSpan);

  const elementOpacity = 1 - morphProgress;
  const goldOpacity = morphProgress;
  const headlineOut = 1 - interpolate(morphProgress, [0, 0.45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const afterIn = interpolate(morphProgress, [0.35, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dropFall = clamp01((timeSec - scene.startSec) / 0.8);
  const ripplePhase = ((timeSec - scene.startSec) * 0.55) % 1;
  const resolvedInspiration = resolveMediaSrc(scene.inspirationSrc);
  const tone = scene.backdropTone === 'velvet_noir' ? 'velvet_noir' : 'midnight_hydro';

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone={tone} />
      <MovingHeritageBackdrop clips={backdropClips} timeSec={timeSec} fps={fps} tone={tone} />

      {/* Top Poetic Text */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 56,
          right: 56,
          textAlign: 'center',
          opacity: headlineOut,
        }}
      >
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 0.94,
            textTransform: 'uppercase',
            color: HERITAGE_COLORS.slateSilver,
          }}
        >
          {scene.headline}
        </div>
        {scene.italicBefore ? (
          <div
            style={{
              fontFamily: HERITAGE_FONTS.serif,
              fontStyle: 'italic',
              fontSize: 50,
              color: HERITAGE_COLORS.ivoryWhite,
              marginTop: 6,
            }}
          >
            {scene.italicBefore}
          </div>
        ) : null}
      </div>

      {/* Post-Morph Text */}
      <div
        style={{
          position: 'absolute',
          top: 350,
          left: 56,
          right: 56,
          textAlign: 'center',
          opacity: afterIn,
          transform: `translateY(${interpolate(afterIn, [0, 1], [14, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: HERITAGE_FONTS.serif,
            fontStyle: 'italic',
            fontSize: 64,
            color: HERITAGE_COLORS.champagneCream,
          }}
        >
          {scene.italicAfter}
        </div>
      </div>

      {/* Morphing Center Stage */}
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 540,
          height: 540,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {resolvedInspiration && scene.elementKind === 'custom_image' ? (
          <Img
            src={resolvedInspiration}
            style={{
              position: 'absolute',
              maxWidth: 400,
              maxHeight: 400,
              objectFit: 'contain',
              opacity: elementOpacity,
              transform: `translateY(${interpolate(dropFall, [0, 1], [-80, 0])}px)`,
            }}
          />
        ) : (
          <div style={{ position: 'absolute', opacity: elementOpacity }}>
            <ProceduralWaterDropletAndRipples
              dropProgress={dropFall}
              ripplePhase={ripplePhase}
              opacity={elementOpacity}
            />
          </div>
        )}

        {/* Luminous Specular Bloom Peak at Midpoint */}
        <div
          style={{
            position: 'absolute',
            width: 340,
            height: 340,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255, 240, 198, 0.55) 0%, rgba(232, 195, 118, 0) 72%)',
            opacity: Math.sin(morphProgress * Math.PI),
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            opacity: goldOpacity,
            transform: `scale(${interpolate(goldOpacity, [0, 1], [0.92, 1])})`,
          }}
        >
          <CutoutPieceDisplay
            src={scene.goldSingleCutoutSrc}
            blendMode={scene.blendMode}
            variant="single"
            maxWidth={360}
            maxHeight={420}
          />
        </div>
      </div>
    </div>
  );
};

const QUADRANT_POSITIONS: Record<
  QuadrantTraitShowcaseScene['quadrants'][number]['position'],
  React.CSSProperties
> = {
  top_left: { top: 470, left: 72, textAlign: 'left' },
  top_right: { top: 615, right: 72, textAlign: 'right' },
  bottom_left: { top: 965, left: 72, textAlign: 'left' },
  bottom_right: { top: 1090, right: 72, textAlign: 'right' },
};

const QuadrantTraitShowcaseView: React.FC<{
  scene: QuadrantTraitShowcaseScene;
  timeSec: number;
  fps: number;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, timeSec, fps, backdropClips }) => {
  const floatY = Math.sin(timeSec * 1.4) * 5;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone="velvet_noir" />
      <MovingHeritageBackdrop clips={backdropClips} timeSec={timeSec} fps={fps} tone="velvet_noir" />

      {!scene.hideCutout ? (
        <div
          style={{
            position: 'absolute',
            top: 635,
            left: '50%',
            transform: `translateX(-50%) translateY(${floatY}px)`,
          }}
        >
          <CutoutPieceDisplay
            src={scene.goldSingleCutoutSrc}
            blendMode={scene.blendMode}
            variant="single"
            maxWidth={340}
            maxHeight={400}
          />
        </div>
      ) : null}

      {scene.quadrants.map((item, idx) => {
        const p = interpolate(timeSec, [item.revealSec, item.revealSec + 0.32], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...QUADRANT_POSITIONS[item.position],
              fontFamily: HERITAGE_FONTS.display,
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 0.94,
              textTransform: 'uppercase',
              color:
                item.tone === 'cream'
                  ? HERITAGE_COLORS.champagneCream
                  : HERITAGE_COLORS.ivoryWhite,
              textShadow: '0 6px 24px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.85)',
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
            }}
          >
            {item.text}
          </div>
        );
      })}
    </div>
  );
};

const FramedEraCounterView: React.FC<{
  scene: FramedEraCounterScene;
  timeSec: number;
  fps: number;
}> = ({ scene, timeSec, fps }) => {
  const localFrame = Math.max(0, Math.round((timeSec - scene.startSec) * fps));
  const rollStart = scene.rollStartSec ?? scene.startSec + 0.15;
  const rollSpan = scene.rollDurationSec ?? 1.95;

  const linearT = clamp01((timeSec - rollStart) / rollSpan);
  const easedT = 1 - Math.pow(1 - linearT, 3);
  const displayYear = Math.round(
    scene.originYear + (scene.targetYear - scene.originYear) * easedT,
  );

  const labelIn = interpolate(
    timeSec,
    [rollStart + rollSpan * 0.72, rollStart + rollSpan + 0.25],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone="velvet_noir" />

      {/* 6px Champagne Cream Framed Lifestyle Photo */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 780,
          height: 690,
          border: `6px solid ${HERITAGE_COLORS.champagneCream}`,
          boxShadow: '0 28px 65px rgba(0, 0, 0, 0.75)',
          overflow: 'hidden',
          backgroundColor: '#181410',
        }}
      >
        <MediaSlotLayer
          media={scene.frameMedia}
          fps={fps}
          fallbackLabel={scene.frameMedia?.captionHint ?? 'MODERN EDITORIAL PORTRAIT'}
        />
      </div>

      {/* Rolling Year Odometer */}
      <div
        style={{
          position: 'absolute',
          top: 935,
          left: 56,
          right: 56,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 196,
            fontWeight: 800,
            lineHeight: 0.88,
            color: HERITAGE_COLORS.champagneCream,
            letterSpacing: '-0.02em',
          }}
        >
          {displayYear}
        </div>

        <div
          style={{
            marginTop: 22,
            opacity: labelIn,
            transform: `translateY(${interpolate(labelIn, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: HERITAGE_COLORS.ivoryWhite,
              textTransform: 'uppercase',
            }}
          >
            {scene.kickerLabel}
          </div>
          {scene.italicComeback ? (
            <div
              style={{
                fontFamily: HERITAGE_FONTS.serif,
                fontStyle: 'italic',
                fontSize: 52,
                color: HERITAGE_COLORS.warmTaupe,
                marginTop: 6,
              }}
            >
              {scene.italicComeback}
            </div>
          ) : null}
        </div>
      </div>

      {scene.entryFlash !== false ? (
        <WarmExposureFlash localFrame={localFrame} fps={fps} />
      ) : null}
    </div>
  );
};

const EncoreHeroLockupView: React.FC<{
  scene: EncoreHeroLockupScene;
  timeSec: number;
  fps: number;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, timeSec, fps, backdropClips }) => {
  const localFrame = Math.max(0, Math.round((timeSec - scene.startSec) * fps));
  const titleIn = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const floatY = Math.sin(timeSec * 1.45) * 6;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <VelvetStudioBackdrop tone="velvet_noir" />
      <MovingHeritageBackdrop clips={backdropClips} timeSec={timeSec} fps={fps} tone="velvet_noir" />

      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 56,
          right: 56,
          textAlign: 'center',
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 0.94,
            textTransform: 'uppercase',
            color: HERITAGE_COLORS.ivoryWhite,
            textShadow: '0 6px 26px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.85)',
          }}
        >
          {scene.headlineTop}
        </div>
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 0.94,
            textTransform: 'uppercase',
            color: HERITAGE_COLORS.champagneCream,
            textShadow: '0 6px 26px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.85)',
            marginTop: 4,
          }}
        >
          {scene.headlineBottom}
        </div>
      </div>

      {!scene.hideCutout ? (
        <div
          style={{
            position: 'absolute',
            top: 590,
            left: '50%',
            transform: `translateX(-50%) translateY(${floatY}px)`,
          }}
        >
          <CutoutPieceDisplay
            src={scene.productCutoutSrc}
            blendMode={scene.blendMode}
            variant="pair"
            maxWidth={460}
            maxHeight={460}
          />
        </div>
      ) : null}

      {scene.signatureText ? (
        <div
          style={{
            position: 'absolute',
            top: 1125,
            left: 56,
            right: 56,
            textAlign: 'center',
            fontFamily: HERITAGE_FONTS.sans,
            fontSize: 21,
            fontWeight: 600,
            letterSpacing: '0.28em',
            color: 'rgba(245, 236, 218, 0.78)',
            textShadow: '0 3px 14px rgba(0, 0, 0, 0.85)',
            textTransform: 'uppercase',
          }}
        >
          {scene.signatureText}
        </div>
      ) : null}

      {scene.entryFlash !== false ? (
        <WarmExposureFlash localFrame={localFrame} fps={fps} />
      ) : null}
    </div>
  );
};

const CopyrightDisclaimerSlateView: React.FC<{
  scene: CopyrightDisclaimerSlateScene;
  fps: number;
  safeZoneMode: SafeZoneMode;
}> = ({ scene, fps, safeZoneMode }) => {
  const pillTop = safeZoneMode === 'reels_safe_22pct' ? '14.5%' : '4.8%';

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: HERITAGE_COLORS.noirDeep }}>
      <MediaSlotLayer
        media={scene.hostMedia}
        fps={fps}
        fallbackLabel={scene.hostMedia?.captionHint ?? 'HOST COPYRIGHT DISCLAIMER'}
        warmTone={false}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10,9,8,0.42) 0%, rgba(10,9,8,0) 24%, rgba(10,9,8,0) 75%, rgba(10,9,8,0.48) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: pillTop,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '9px 26px',
          borderRadius: 999,
          border: '1.5px solid rgba(255, 255, 255, 0.78)',
          backgroundColor: 'rgba(14, 13, 11, 0.45)',
          fontFamily: HERITAGE_FONTS.sans,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: '0.24em',
          color: '#FFFFFF',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        {scene.badgeLabel}
      </div>
    </div>
  );
};

export const HeritageSceneRenderer: React.FC<{
  scene: HeritageScene;
  safeZoneMode?: SafeZoneMode;
  backdropClips?: HeritageBackdropClip[];
}> = ({ scene, safeZoneMode = 'classic_12pct', backdropClips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  switch (scene.type) {
    case 'split_horizon_hook':
      return <SplitHorizonHookView scene={scene} timeSec={timeSec} fps={fps} />;
    case 'archival_press_card':
      return (
        <ArchivalPressCardView
          scene={scene}
          timeSec={timeSec}
          fps={fps}
          backdropClips={backdropClips}
        />
      );
    case 'svg_motif_outline_reveal':
      return (
        <SvgMotifOutlineRevealView
          scene={scene}
          timeSec={timeSec}
          fps={fps}
          backdropClips={backdropClips}
        />
      );
    case 'element_to_gold_morph':
      return (
        <ElementToGoldMorphView
          scene={scene}
          timeSec={timeSec}
          fps={fps}
          backdropClips={backdropClips}
        />
      );
    case 'quadrant_trait_showcase':
      return (
        <QuadrantTraitShowcaseView
          scene={scene}
          timeSec={timeSec}
          fps={fps}
          backdropClips={backdropClips}
        />
      );
    case 'framed_era_counter':
      return <FramedEraCounterView scene={scene} timeSec={timeSec} fps={fps} />;
    case 'encore_hero_lockup':
      return (
        <EncoreHeroLockupView
          scene={scene}
          timeSec={timeSec}
          fps={fps}
          backdropClips={backdropClips}
        />
      );
    case 'copyright_disclaimer_slate':
      return (
        <CopyrightDisclaimerSlateView
          scene={scene}
          fps={fps}
          safeZoneMode={safeZoneMode}
        />
      );
  }
};
