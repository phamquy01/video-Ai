import React from 'react';
import { Img, OffthreadVideo, Sequence, staticFile } from 'remotion';
import type { MixedCaption, ObsidianIconName, SpeakerClip } from './types';

export const OBSIDIAN_COLORS = {
  bg: '#0B0D12',
  gold: '#E5D09D',
  white: '#F4F4F2',
  coralLight: '#E27D76',
  coralDark: '#7E3538',
  glassBg: 'rgba(255, 255, 255, 0.045)',
  glassBorder: 'rgba(255, 255, 255, 0.14)',
  goldBorder: 'rgba(229, 208, 157, 0.55)',
  mutedText: 'rgba(255, 255, 255, 0.48)',
} as const;

export const FONT_SANS = '"Montserrat", sans-serif';
export const FONT_SERIF = '"Times New Roman", Georgia, serif';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

export const ObsidianGridBackdrop: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const driftX = Math.sin(timeSec * 0.24) * 55;
  const driftY = Math.cos(timeSec * 0.18) * 45;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: OBSIDIAN_COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Slowly drifting subtle studio slate-blue atmospheric glows */}
      <div
        style={{
          position: 'absolute',
          top: `${-8 + driftY * 0.08}%`,
          right: `${-10 - driftX * 0.1}%`,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(38, 64, 102, 0.34) 0%, rgba(11, 13, 18, 0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: `${4 - driftY * 0.06}%`,
          left: `${-15 + driftX * 0.08}%`,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(28, 44, 72, 0.28) 0%, rgba(11, 13, 18, 0) 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Precision 60px hairline editorial grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.032) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.032) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export const FeatheredSpeakerLayer: React.FC<{
  clips: SpeakerClip[];
  visible: boolean;
  timeSec: number;
  fps: number;
}> = ({ clips, visible, timeSec, fps }) => {
  if (!visible) return null;
  const activeClip = clips.find((c) => timeSec >= c.startSec && timeSec <= c.endSec);
  if (!activeClip) return null;

  const fadeIn = clamp((timeSec - activeClip.startSec) / 0.28, 0, 1);
  const fadeOut = clamp((activeClip.endSec - timeSec) / 0.22, 0, 1);
  const alpha = Math.min(fadeIn, fadeOut);
  const srcUrl = activeClip.src ? staticFile(activeClip.src) : '';
  const startFrom = Math.max(0, Math.round((activeClip.mediaStartSec ?? 0) * fps));
  const clipFromFrame = Math.max(0, Math.round(activeClip.startSec * fps));

  return (
    <div
      style={{
        position: 'absolute',
        top: '40%',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 15,
        opacity: alpha,
        overflow: 'hidden',
      }}
    >
      {activeClip.mediaType === 'video' && srcUrl ? (
        <Sequence from={clipFromFrame} layout="none">
          <OffthreadVideo
            key={activeClip.id}
            src={srcUrl}
            startFrom={startFrom}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `50% ${activeClip.objectPositionY ?? '54%'}`,
            }}
          />
        </Sequence>
      ) : activeClip.mediaType === 'image' && srcUrl ? (
        <Img
          src={srcUrl}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: `50% ${activeClip.objectPositionY ?? '54%'}`,
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `radial-gradient(circle at 52% 45%, ${
              activeClip.solidFallbackColor ?? '#242A35'
            } 0%, #0D1016 85%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 210,
              height: 210,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.025)',
            }}
          />
        </div>
      )}

      {/* Velvet top-down feather mask kept cleanly above hair line (0%..26%) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(to bottom, #0B0D12 0%, rgba(11, 13, 18, 0.85) 8%, rgba(11, 13, 18, 0.22) 17%, rgba(11, 13, 18, 0) 26%, rgba(11, 13, 18, 0) 84%, rgba(11, 13, 18, 0.52) 100%)',
        }}
      />
    </div>
  );
};

export const NumberedKicker: React.FC<{
  beatNumber: string;
  kickerLabel: string;
}> = ({ beatNumber, kickerLabel }) => {
  return (
    <div
      style={{
        fontFamily: FONT_SANS,
        fontWeight: 600,
        fontSize: 22,
        letterSpacing: '0.18em',
        color: OBSIDIAN_COLORS.gold,
        textTransform: 'uppercase',
        marginBottom: 14,
      }}
    >
      {beatNumber} — {kickerLabel}
    </div>
  );
};

export const MixedEditorialCaption: React.FC<{
  captions: MixedCaption[];
  timeSec: number;
  isSplitSpeaker?: boolean;
}> = ({ captions, timeSec, isSplitSpeaker = false }) => {
  const active = captions.find((c) => timeSec >= c.startSec && timeSec <= c.endSec);
  if (!active) return null;

  const elapsed = timeSec - active.startSec;
  const reveal = easeOutCubic(elapsed / 0.22);
  const fadeOut = clamp((active.endSec - timeSec) / 0.16, 0, 1);
  const alpha = Math.min(reveal, fadeOut);
  const translateY = (1 - reveal) * 10;
  const blurPx = (1 - reveal) * 3;

  const wordList: Array<{ word: string; style: 'caps_sans' | 'italic_serif' }> = [];
  for (const tok of active.tokens) {
    const parts = tok.text.trim().split(/\s+/).filter(Boolean);
    for (const part of parts) {
      wordList.push({ word: part, style: tok.style });
    }
  }
  const span = Math.max(0.25, active.endSec - active.startSec - 0.12);
  const rawProgress = clamp(elapsed / span, 0, 0.999);
  const activeWordIdx = Math.floor(rawProgress * Math.max(1, wordList.length));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isSplitSpeaker ? '12.5%' : '19.2%',
        left: '7%',
        right: '13%',
        zIndex: 80,
        textAlign: 'center',
        pointerEvents: 'none',
        opacity: alpha,
        transform: `translateY(${translateY.toFixed(1)}px)`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
        textShadow: '0 4px 18px rgba(0, 0, 0, 0.92)',
        lineHeight: 1.32,
      }}
    >
      {wordList.map((item, idx) => {
        const isSerif = item.style === 'italic_serif';
        const isCurrent = idx === activeWordIdx;
        const isSpoken = idx < activeWordIdx;
        return (
          <span
            key={`${active.id}-w-${idx}`}
            style={{
              display: 'inline-block',
              fontFamily: isSerif ? FONT_SERIF : FONT_SANS,
              fontStyle: isSerif ? 'italic' : 'normal',
              fontWeight: isSerif ? (isCurrent ? 700 : 400) : isCurrent ? 800 : 700,
              fontSize: isSerif ? 50 : 40,
              letterSpacing: isSerif ? '0em' : '0.02em',
              textTransform: isSerif ? 'none' : 'uppercase',
              color: isCurrent
                ? '#FFE6A3'
                : isSerif
                  ? OBSIDIAN_COLORS.gold
                  : OBSIDIAN_COLORS.white,
              opacity: isCurrent ? 1 : isSpoken ? 0.92 : 0.44,
              transform: isCurrent ? 'scale(1.07) translateY(-2px)' : 'scale(1)',
              textShadow: isCurrent
                ? '0 0 26px rgba(255, 224, 140, 0.92), 0 4px 16px rgba(0, 0, 0, 0.95)'
                : '0 4px 16px rgba(0, 0, 0, 0.85)',
              backgroundColor: isCurrent ? 'rgba(229, 208, 157, 0.16)' : 'transparent',
              borderRadius: 8,
              padding: isCurrent ? '1px 9px' : '1px 3px',
              marginLeft: idx > 0 ? 7 : 0,
              verticalAlign: 'baseline',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};

export const ObsidianIconSvg: React.FC<{
  icon: ObsidianIconName;
  size?: number;
  color?: string;
}> = ({ icon, size = 76, color = OBSIDIAN_COLORS.gold }) => {
  const stroke = 1.9;
  switch (icon) {
    case 'scales':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <line x1="32" y1="10" x2="32" y2="54" />
          <line x1="20" y1="54" x2="44" y2="54" />
          <line x1="12" y1="18" x2="52" y2="18" />
          <path d="M 12 18 L 6 36 A 8 8 0 0 0 18 36 L 12 18" />
          <path d="M 52 18 L 46 36 A 8 8 0 0 0 58 36 L 52 18" />
        </svg>
      );
    case 'search':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="28" cy="28" r="15" />
          <line x1="39" y1="39" x2="53" y2="53" />
        </svg>
      );
    case 'stethoscope':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <path d="M 16 14 L 16 28 A 14 14 0 0 0 44 28 L 44 14" />
          <path d="M 30 42 L 30 48 A 9 9 0 0 0 48 48 L 48 38" />
          <circle cx="48" cy="34" r="4" />
        </svg>
      );
    case 'eye':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <path d="M 8 32 Q 32 10 56 32 Q 32 54 8 32 Z" />
          <circle cx="32" cy="32" r="8" />
          <circle cx="32" cy="32" r="2.5" fill={color} />
        </svg>
      );
    case 'courthouse':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="10,24 32,10 54,24" />
          <line x1="12" y1="50" x2="52" y2="50" />
          <line x1="18" y1="24" x2="18" y2="50" />
          <line x1="27" y1="24" x2="27" y2="50" />
          <line x1="37" y1="24" x2="37" y2="50" />
          <line x1="46" y1="24" x2="46" y2="50" />
        </svg>
      );
    case 'factory':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="10,50 10,28 24,36 24,26 38,34 38,24 54,32 54,50" />
          <line x1="20" y1="42" x2="26" y2="42" />
          <line x1="34" y1="42" x2="40" y2="42" />
        </svg>
      );
    case 'pill':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="10" width="24" height="44" rx="12" transform="rotate(40 32 32)" />
          <line x1="23" y1="23" x2="41" y2="41" />
        </svg>
      );
    case 'document':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="16,10 40,10 50,20 50,54 16,54" />
          <polyline points="40,10 40,20 50,20" />
          <line x1="24" y1="30" x2="42" y2="30" />
          <line x1="24" y1="38" x2="42" y2="38" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <polygon points="14,28 46,16 46,46 14,36" />
          <line x1="22" y1="39" x2="26" y2="52" />
          <path d="M 52 24 A 10 10 0 0 1 52 38" />
        </svg>
      );
    case 'user':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="22" r="10" />
          <path d="M 14 52 C 16 39 48 39 50 52" />
        </svg>
      );
    case 'revolving_arrows':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
          <path d="M 16 26 A 18 18 0 0 1 48 22" />
          <polyline points="42,16 48,22 41,27" />
          <path d="M 48 38 A 18 18 0 0 1 16 42" />
          <polyline points="22,48 16,42 23,37" />
        </svg>
      );
    default:
      return null;
  }
};
