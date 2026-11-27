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
import { COLORS, SAFE_ZONES, TEXT_STROKE_STYLE, TEXT_STROKE_THICK } from '../styles';
import { KenBurnsMedia } from './KenBurnsMedia';

export const HUYK_PACED_VIDEO_SRC = 'b-roll/huyk_paced_video_only.mp4';
// Guard against 1-frame past-EOF read when voice audio (125.613s) slightly exceeds video stream (125.567s)
export const HUYK_PACED_MAX_FRAMES = 3766;

export function computeSafeStartFrom(globalFrom: number, durationInFrames: number): number {
  return Math.max(0, Math.min(globalFrom, HUYK_PACED_MAX_FRAMES - Math.max(1, durationInFrames)));
}

export interface TwoTierSegment {
  text: string;
  delaySec: number;
}

export interface TwoTierHeadlineSpec {
  tier1: string;
  segments: TwoTierSegment[];
}

// ---------------------------------------------------------------------------
// Moving HD Video B-Roll Layer (with gentle Ken Burns zoom + optional blur/dim)
// ---------------------------------------------------------------------------
export const VideoBrollLayer: React.FC<{
  src: string;
  durationInFrames: number;
  startFrom?: number;
  playbackRate?: number;
  startScale?: number;
  endScale?: number;
  blurPx?: number;
  brightness?: number;
}> = ({
  src,
  durationInFrames,
  startFrom = 0,
  playbackRate = 1,
  startScale = 1.0,
  endScale = 1.05,
  blurPx = 0,
  brightness = 1.0,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [startScale, endScale], {
    extrapolateRight: 'clamp',
  });

  const filters: string[] = [];
  if (blurPx > 0) filters.push(`blur(${blurPx}px)`);
  if (brightness !== 1) filters.push(`brightness(${brightness})`);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      <OffthreadVideo
        src={staticFile(src)}
        startFrom={startFrom}
        playbackRate={playbackRate}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          filter: filters.length ? filters.join(' ') : undefined,
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Shared Lower-Screen Live Lip-Synced HuyK Container (Feathered Top Edge)
// ---------------------------------------------------------------------------
const FeatheredLiveHuyKBottom: React.FC<{
  globalFrom: number;
  durationInFrames: number;
  topPx?: number;
  innerVideoTopPx?: number;
  maskFadeEndPct?: number;
}> = ({
  globalFrom,
  durationInFrames,
  topPx = 940,
  innerVideoTopPx = -460,
  maskFadeEndPct = 13,
}) => {
  const frame = useCurrentFrame();
  const safeStartFrom = computeSafeStartFrom(globalFrom, durationInFrames);
  const gentleZoom = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  const maskGradient = `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) ${maskFadeEndPct}%, rgba(0,0,0,1) ${Math.min(
    32,
    maskFadeEndPct + 12
  )}%, rgba(0,0,0,1) 100%)`;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: topPx,
        height: 1920 - topPx,
        overflow: 'hidden',
        WebkitMaskImage: maskGradient,
        maskImage: maskGradient,
        zIndex: 12,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: innerVideoTopPx,
          width: 1080,
          height: 1920,
          transform: `scale(${gentleZoom})`,
          transformOrigin: '50% 42%',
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
// Fullscreen Live Talking HuyK (Synchronized Punch-In)
// ---------------------------------------------------------------------------
export const LiveFullscreenHost: React.FC<{
  globalFrom: number;
  durationInFrames: number;
}> = ({ globalFrom, durationInFrames }) => {
  const frame = useCurrentFrame();
  const safeStartFrom = computeSafeStartFrom(globalFrom, durationInFrames);
  const scale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.045], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      <OffthreadVideo
        src={staticFile(HUYK_PACED_VIDEO_SRC)}
        startFrom={safeStartFrom}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          transformOrigin: '50% 44%',
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Hook 3 — Split-Screen Bookend (Moving Luxury Ring Top + Live HuyK Bottom)
// ---------------------------------------------------------------------------
export const HookSplitBookend: React.FC<{
  bgSrc: string;
  playbackRate?: number;
  globalFrom: number;
  durationInFrames: number;
  line1: string;
  line2: string;
}> = ({ bgSrc, playbackRate = 1, globalFrom, durationInFrames, line1, line2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boxSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 175 } });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      {/* Top 60% Moving HD Ring B-Roll */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1120, overflow: 'hidden' }}>
        <VideoBrollLayer
          src={bgSrc}
          durationInFrames={durationInFrames}
          playbackRate={playbackRate}
          startScale={1.01}
          endScale={1.06}
          brightness={0.92}
        />
      </div>

      {/* Bottom 40% Live Lip-Synced HuyK */}
      <FeatheredLiveHuyKBottom
        globalFrom={globalFrom}
        durationInFrames={durationInFrames}
        topPx={960}
        innerVideoTopPx={-450}
        maskFadeEndPct={15}
      />

      {/* Center 2-Color Safe-Zone Hook Title Box right across seam */}
      <div
        style={{
          position: 'absolute',
          top: 830,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          zIndex: 28,
          transform: `translateY(${interpolate(boxSpring, [0, 1], [22, 0])}px) scale(${interpolate(
            boxSpring,
            [0, 1],
            [0.93, 1]
          )})`,
          opacity: boxSpring,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(8, 8, 12, 0.86)',
            border: `3px solid ${COLORS.gold}`,
            borderRadius: 22,
            padding: '22px 28px',
            boxShadow: '0 20px 52px rgba(0,0,0,0.85)',
          }}
        >
          <div style={{ ...TEXT_STROKE_THICK, fontSize: 54, lineHeight: 1.1, color: COLORS.gold }}>
            {line1}
          </div>
          <div style={{ ...TEXT_STROKE_THICK, fontSize: 44, lineHeight: 1.15, color: COLORS.white, marginTop: 6 }}>
            {line2}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Live Split-Screen 2-Tier (Moving/Still Backdrop + Typewriter PiP + Live HuyK)
// ---------------------------------------------------------------------------
export const LiveSplitScreenTypewriter: React.FC<{
  bgSrc: string;
  bgIsVideo?: boolean;
  pipSrc: string;
  line1: string;
  line2: string;
  highlightLine?: 1 | 2;
  globalFrom: number;
  durationInFrames: number;
}> = ({
  bgSrc,
  bgIsVideo = false,
  pipSrc,
  line1,
  line2,
  highlightLine = 2,
  globalFrom,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pipSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const full1 = line1.toUpperCase();
  const full2 = line2.toUpperCase();
  const totalChars = full1.length + full2.length;
  const typedCount = Math.min(
    totalChars,
    Math.floor(
      interpolate(frame, [0, Math.min(46, Math.max(18, durationInFrames * 0.48))], [1, totalChars], {
        extrapolateRight: 'clamp',
      })
    )
  );

  const text1 = full1.slice(0, Math.min(full1.length, typedCount));
  const text2 = typedCount > full1.length ? full2.slice(0, typedCount - full1.length) : '';
  const cursorVisible = Math.floor(frame / 10) % 2 === 0;
  const cursorOnLine1 = typedCount <= full1.length;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070709' }}>
      {/* Upper Zone Backdrop (Blurred Video or Still) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1060, overflow: 'hidden' }}>
        {bgIsVideo ? (
          <VideoBrollLayer
            src={bgSrc}
            durationInFrames={durationInFrames}
            blurPx={10}
            brightness={0.42}
          />
        ) : (
          <KenBurnsMedia
            src={bgSrc}
            durationInFrames={durationInFrames}
            direction="out"
            blurPx={10}
            brightness={0.42}
          />
        )}
      </div>

      {/* Lower Zone Live Lip-Synced HuyK */}
      <FeatheredLiveHuyKBottom
        globalFrom={globalFrom}
        durationInFrames={durationInFrames}
        topPx={940}
        innerVideoTopPx={-460}
        maskFadeEndPct={13}
      />

      {/* Safe-Zone Typewriter Card + Square PiP */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONES.top,
          left: SAFE_ZONES.left,
          right: SAFE_ZONES.right,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 20,
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(10, 10, 14, 0.76)',
            borderLeft: `8px solid ${COLORS.gold}`,
            borderRadius: 18,
            padding: '16px 24px',
            width: '100%',
            boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
          }}
        >
          <div
            style={{
              ...TEXT_STROKE_THICK,
              fontSize: 46,
              lineHeight: 1.15,
              color: highlightLine === 1 ? COLORS.gold : COLORS.white,
              minHeight: 54,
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

        <div
          style={{
            width: 390,
            height: 390,
            borderRadius: 28,
            overflow: 'hidden',
            border: `4px solid ${COLORS.gold}`,
            boxShadow: '0 22px 54px rgba(0,0,0,0.82)',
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
// Template 6 — Top 1/3 Two-Tier Headline Swipe (Fixed White + Italic Gold Swipe)
// ---------------------------------------------------------------------------
export const TwoTierHeadlineOverlay: React.FC<{
  spec: TwoTierHeadlineSpec;
}> = ({ spec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const segments = spec.segments.length > 0 ? spec.segments : [{ text: '', delaySec: 0 }];
  let activeIdx = 0;
  for (let i = 0; i < segments.length; i++) {
    if (frame >= Math.round(segments[i].delaySec * fps)) {
      activeIdx = i;
    }
  }

  const activeSeg = segments[activeIdx];
  const segLocalFrame = Math.max(0, frame - Math.round(activeSeg.delaySec * fps));
  const tier1Pop = spring({ frame, fps, config: { damping: 16, stiffness: 175 } });
  const swipeSpring = spring({ frame: segLocalFrame, fps, config: { damping: 14, stiffness: 190 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE_ZONES.top + 4,
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        zIndex: 32,
        opacity: tier1Pop,
        transform: `translateY(${interpolate(tier1Pop, [0, 1], [16, 0])}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          backgroundColor: 'rgba(8, 8, 12, 0.78)',
          borderLeft: `8px solid ${COLORS.gold}`,
          borderRadius: 18,
          padding: '16px 26px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.72)',
          backdropFilter: 'blur(6px)',
          maxWidth: '100%',
        }}
      >
        <div
          style={{
            ...TEXT_STROKE_THICK,
            fontSize: 42,
            lineHeight: 1.15,
            color: COLORS.white,
          }}
        >
          {spec.tier1}
        </div>
        {activeSeg.text && (
          <div
            style={{
              ...TEXT_STROKE_THICK,
              fontSize: 44,
              lineHeight: 1.16,
              color: COLORS.gold,
              fontStyle: 'italic',
              marginTop: 6,
              transform: `translateY(${interpolate(swipeSpring, [0, 1], [20, 0])}px)`,
              opacity: swipeSpring,
            }}
          >
            {activeSeg.text}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Live Rounded Bottom-Left HuyK PiP Badge (Replaces AI Cutout Sticker!)
// ---------------------------------------------------------------------------
export const LiveHostPipBadge: React.FC<{
  globalFrom: number;
  durationInFrames: number;
}> = ({ globalFrom, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 170 } });
  const safeStartFrom = computeSafeStartFrom(globalFrom, durationInFrames);

  return (
    <div
      style={{
        position: 'absolute',
        left: 36,
        bottom: 440,
        width: 240,
        height: 280,
        borderRadius: 28,
        border: '5px solid #FFFFFF',
        boxShadow: '0 16px 40px rgba(0,0,0,0.88)',
        overflow: 'hidden',
        backgroundColor: '#0E0E12',
        transform: `translateY(${interpolate(pop, [0, 1], [80, 0])}px) scale(${interpolate(pop, [0, 1], [0.85, 1])})`,
        opacity: pop,
        zIndex: 34,
      }}
    >
      <OffthreadVideo
        src={staticFile(HUYK_PACED_VIDEO_SRC)}
        startFrom={safeStartFrom}
        muted
        style={{
          width: 560,
          height: 996,
          position: 'absolute',
          left: -160,
          top: -305,
          objectFit: 'cover',
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Real HuyK Signature Outro (Extracted directly from #K402)
// ---------------------------------------------------------------------------
export const RealSignatureOutro: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      <OffthreadVideo
        src={staticFile('outro/signature_outro_real_huyk.mp4')}
        muted
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Minimal Single-Line Keyword Tag (v3 — 2-5 words max, ultra-clean breathing room)
// ---------------------------------------------------------------------------
export const MinimalKeywordTag: React.FC<{
  text: string;
  tone?: 'gold' | 'red' | 'white';
}> = ({ text, tone = 'gold' }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(frame, [0, 12], [12, 0], { extrapolateRight: 'clamp' });

  const colorMap = {
    gold: COLORS.gold,
    red: COLORS.red,
    white: COLORS.white,
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE_ZONES.top + 8,
        left: SAFE_ZONES.left,
        right: SAFE_ZONES.right,
        zIndex: 32,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          backgroundColor: 'rgba(8, 8, 12, 0.68)',
          borderLeft: `7px solid ${colorMap[tone]}`,
          borderRadius: 14,
          padding: '12px 22px',
          backdropFilter: 'blur(6px)',
          boxShadow: '0 10px 28px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            ...TEXT_STROKE_THICK,
            fontSize: 44,
            lineHeight: 1.15,
            color: tone === 'red' ? COLORS.red : COLORS.gold,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Fullscreen Moving Video + Floating Museum Proof PiP (v3 — Slow Calm Reveal)
// ---------------------------------------------------------------------------
export const VideoWithFloatingPip: React.FC<{
  bgSrc: string;
  pipSrc: string;
  pipDelaySec?: number;
  playbackRate?: number;
  durationInFrames: number;
}> = ({ bgSrc, pipSrc, pipDelaySec = 0.4, playbackRate = 1, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delayFrames = Math.round(pipDelaySec * fps);
  const local = Math.max(0, frame - delayFrames);
  const opacity = frame >= delayFrames ? interpolate(local, [0, 12], [0, 1], { extrapolateRight: 'clamp' }) : 0;
  const scale = interpolate(local, [0, 14], [0.92, 1], { extrapolateRight: 'clamp' });
  const pipZoom = interpolate(local, [0, Math.max(1, durationInFrames - delayFrames)], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050507' }}>
      <VideoBrollLayer
        src={bgSrc}
        durationInFrames={durationInFrames}
        playbackRate={playbackRate}
        brightness={0.86}
      />

      {opacity > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 470,
            left: SAFE_ZONES.left,
            width: 340,
            height: 340,
            borderRadius: 26,
            border: `4px solid ${COLORS.gold}`,
            boxShadow: '0 22px 54px rgba(0,0,0,0.84)',
            overflow: 'hidden',
            backgroundColor: '#0E0E12',
            opacity,
            transform: `scale(${scale})`,
            zIndex: 25,
          }}
        >
          <Img
            src={staticFile(pipSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${pipZoom})`,
            }}
          />
        </div>
      )}
    </div>
  );
};
