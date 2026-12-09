import React from 'react';
import {
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { HERITAGE_FONTS } from '../skills/luxury-heritage/HeritagePrimitives';
import {
  ArchivalPaperBackdrop,
  FONT_CONDENSED,
  HalftoneAndCompass,
  MastheadHeader,
  VOX_COLORS,
} from '../skills/vox-collage/PaperCollagePrimitives';

export interface SwarovskiHostStageProps {
  videoSrc: string;
  badge: string;
  headline: string;
  subline?: string;
  accentColor?: string;
}

/**
 * Full-Screen (+10% pre-zoomed 1080x1920 @ 30fps) Studio Host Stage with clean Top-Shelf Editorial Callout
 * placed strictly above HuyK's hair & shelf LED bar (y = 148..360px).
 */
export const SwarovskiHostStage: React.FC<SwarovskiHostStageProps> = ({
  videoSrc,
  badge,
  headline,
  subline,
  accentColor = '#FFD700',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170 },
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 6), durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0B0C10',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} layout="none">
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Sequence>

      {/* Subtle top-shelf readability gradient so HuyK's face stays 100% bright */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 430,
          background:
            'linear-gradient(180deg, rgba(8,10,16,0.78) 0%, rgba(8,10,16,0.42) 65%, rgba(8,10,16,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-Safe Editorial Highlight Callout */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 48,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          opacity: Math.min(1, pop) * fadeOut,
          transform: `translateY(${interpolate(pop, [0, 1], [18, 0]).toFixed(1)}px)`,
        }}
      >
        <div
          style={{
            padding: '10px 30px',
            borderRadius: 999,
            backgroundColor: 'rgba(12, 14, 22, 0.86)',
            border: `2px solid ${accentColor}`,
            fontFamily: HERITAGE_FONTS.sans,
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: '0.08em',
            color: accentColor,
            textTransform: 'uppercase',
            boxShadow: '0 8px 24px rgba(0,0,0,0.55)',
          }}
        >
          {badge}
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: HERITAGE_FONTS.display,
            fontWeight: 800,
            fontSize: 78,
            lineHeight: 1.04,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textShadow: '0 6px 22px rgba(0,0,0,0.92), 0 2px 6px rgba(0,0,0,0.95)',
          }}
        >
          {headline}
        </div>
        {subline ? (
          <div
            style={{
              marginTop: 8,
              fontFamily: HERITAGE_FONTS.display,
              fontWeight: 800,
              fontSize: 52,
              lineHeight: 1.08,
              color: accentColor,
              textTransform: 'uppercase',
              textShadow: '0 4px 18px rgba(0,0,0,0.92)',
            }}
          >
            {subline}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export interface SwarovskiVoxCompareStageProps {
  diamondVideoSrc: string;
  crystalVideoSrc: string;
  splitSec: number;
}

/**
 * Full-Color Editorial Vox Comparison Stage (Act 3: Natural Diamond vs Swarovski Crystal in Haute Couture).
 * Large mobile-first typography (72-104px Roboto Condensed 800) + vivid live-action video plates.
 */
export const SwarovskiVoxCompareStage: React.FC<SwarovskiVoxCompareStageProps> = ({
  diamondVideoSrc,
  crystalVideoSrc,
  splitSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const showCrystal = timeSec >= splitSec;
  const phaseStartFrame = showCrystal ? Math.round(splitSec * fps) : 0;
  const localFrame = Math.max(0, frame - phaseStartFrame);
  const pop = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 165 } });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <ArchivalPaperBackdrop />
      <MastheadHeader
        masthead={{
          left: 'HUYK · VIỄN CHÍ BẢO',
          center: 'GIẢI MÃ HAUTE COUTURE',
          right: 'SÀN DIỄN QUỐC TẾ',
        }}
      />
      <HalftoneAndCompass showCompass={false} centerY={1040} />

      {/* Top Card: Natural Diamond Limitations (placed cleanly below MastheadHeader y=296) */}
      <div
        style={{
          position: 'absolute',
          top: 296,
          left: 56,
          right: 56,
          height: 618,
          backgroundColor: '#FFFDF8',
          border: '4px solid #1C1917',
          borderRadius: 24,
          boxShadow: '0 20px 44px rgba(0,0,0,0.22)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          opacity: showCrystal ? 0.62 : 1,
          transform: `scale(${showCrystal ? 0.97 : (0.92 + 0.08 * pop).toFixed(4)})`,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 350,
            overflow: 'hidden',
            backgroundColor: '#111',
          }}
        >
          <Sequence from={0} layout="none">
            <OffthreadVideo
              src={staticFile(diamondVideoSrc)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Sequence>
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 22,
              padding: '10px 24px',
              borderRadius: 12,
              backgroundColor: '#B91C1C',
              color: '#FFFFFF',
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 38,
              letterSpacing: '0.04em',
            }}
          >
            ✕ KIM CƯƠNG THẬT TRÊN ĐẦM DẠ HỘI
          </div>
        </div>
        <div style={{ padding: '22px 28px', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 70,
              lineHeight: 1.0,
              color: VOX_COLORS.ink,
            }}
          >
            NẶNG NỀ · ĐẮT ĐỎ
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 48,
              color: '#B91C1C',
            }}
          >
            GIỚI HẠN VỀ MẶT TẠO HÌNH
          </div>
        </div>
      </div>

      {/* Bottom Card: Swarovski Crystal Advantage (Reveals right when voice says "trong khi pha lê nhân tạo...") */}
      {showCrystal ? (
        <div
          style={{
            position: 'absolute',
            top: 955,
            left: 56,
            right: 56,
            height: 700,
            backgroundColor: '#0F172A',
            border: '5px solid #38BDF8',
            borderRadius: 24,
            boxShadow: '0 26px 58px rgba(14,165,233,0.34)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transform: `scale(${(0.90 + 0.10 * pop).toFixed(4)})`,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 405,
              overflow: 'hidden',
              backgroundColor: '#090D16',
            }}
          >
            <Sequence from={phaseStartFrame} layout="none">
              <OffthreadVideo
                src={staticFile(crystalVideoSrc)}
                muted
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Sequence>
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: 22,
                padding: '10px 26px',
                borderRadius: 12,
                backgroundColor: '#0284C7',
                border: '2px solid #BAE6FD',
                color: '#FFFFFF',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 38,
                letterSpacing: '0.04em',
              }}
            >
              ✓ PHA LÊ SWAROVSKI
            </div>
          </div>
          <div style={{ padding: '22px 28px', textAlign: 'center' }}>
            <div
              style={{
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 72,
                lineHeight: 1.0,
                color: '#FFFFFF',
              }}
            >
              SIÊU NHẸ · DỄ TẠO DÁNG
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 50,
                color: '#FFE066',
              }}
            >
              CẮT GỌT MỌI HÌNH THÁI
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export interface SwarovskiPrismTechStageProps {
  backdropVideo1: string;
  backdropVideo2: string;
  splitSec: number;
}

/**
 * Precision Multi-Facet & Rainbow Refraction Stage (Act 5: >10 Flat Reflective Facets -> Multi-Dimensional Refraction)
 * Bright live crystal video backdrop + crisp geometric SVG crystal facet & light-ray refraction overlay!
 */
export const SwarovskiPrismTechStage: React.FC<SwarovskiPrismTechStageProps> = ({
  backdropVideo1,
  backdropVideo2,
  splitSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const isPhase2 = timeSec >= splitSec;
  const phase2StartFrame = Math.round(splitSec * fps);
  const drawProgress = interpolate(timeSec, [0.15, 2.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rayProgress = interpolate(timeSec, [splitSec, splitSec + 1.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#070B14',
        overflow: 'hidden',
      }}
    >
      {/* Vivid Live Crystal Video Backdrop */}
      {!isPhase2 ? (
        <Sequence from={0} layout="none">
          <OffthreadVideo
            src={staticFile(backdropVideo1)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.82) contrast(1.12)',
            }}
          />
        </Sequence>
      ) : (
        <Sequence from={phase2StartFrame} layout="none">
          <OffthreadVideo
            src={staticFile(backdropVideo2)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.84) contrast(1.14)',
            }}
          />
        </Sequence>
      )}

      {/* Soft Radial Legibility Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 52%, rgba(8,15,30,0.24) 0%, rgba(5,10,22,0.72) 100%)',
        }}
      />

      {/* Top Safe Headline */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 52,
          right: 52,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '12px 34px',
            borderRadius: 999,
            backgroundColor: 'rgba(12, 20, 38, 0.88)',
            border: '2px solid #7DD3FC',
            fontFamily: HERITAGE_FONTS.sans,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: '0.08em',
            color: '#7DD3FC',
          }}
        >
          {isPhase2 ? 'KHÚC XẠ ÁNH SÁNG 3D' : 'CÔNG NGHỆ CẮT CHÍNH XÁC'}
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: HERITAGE_FONTS.display,
            fontWeight: 800,
            fontSize: 92,
            lineHeight: 0.98,
            color: '#FFFFFF',
            textShadow: '0 8px 28px rgba(0,0,0,0.9)',
          }}
        >
          {isPhase2 ? 'TẦNG LỚP KHÚC XẠ' : 'HƠN CHỤC MẶT CẮT'}
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: HERITAGE_FONTS.display,
            fontWeight: 800,
            fontSize: 60,
            color: isPhase2 ? '#FFE066' : '#7DD3FC',
            textShadow: '0 6px 22px rgba(0,0,0,0.9)',
          }}
        >
          {isPhase2 ? 'RỰC RỠ & ĐA CHIỀU' : 'TRÊN 1 HẠT PHA LÊ SIÊU NHỎ'}
        </div>
      </div>

      {/* Geometric Multi-Facet Precision Crystal Cut & Dispersion Rays SVG */}
      <svg
        viewBox="0 0 800 800"
        style={{
          position: 'absolute',
          top: 560,
          left: 140,
          width: 800,
          height: 800,
          overflow: 'visible',
        }}
      >
        {/* Outer Octagonal Brilliant Crystal Crown */}
        <polygon
          points="400,110 580,185 655,365 580,545 400,620 220,545 145,365 220,185"
          fill="rgba(186, 230, 253, 0.10)"
          stroke="#E0F2FE"
          strokeWidth="5"
          strokeDasharray={1800}
          strokeDashoffset={1800 * (1 - drawProgress)}
        />
        {/* Inner Table Facet */}
        <polygon
          points="400,220 510,265 555,365 510,465 400,510 290,465 245,365 290,265"
          fill="rgba(255, 255, 255, 0.08)"
          stroke="#7DD3FC"
          strokeWidth="4"
          opacity={drawProgress}
        />
        {/* 16 Precision Star & Bezel Facet Lines */}
        {[
          [400, 110, 400, 220],
          [580, 185, 510, 265],
          [655, 365, 555, 365],
          [580, 545, 510, 465],
          [400, 620, 400, 510],
          [220, 545, 290, 465],
          [145, 365, 245, 365],
          [220, 185, 290, 265],
          [400, 110, 510, 265],
          [580, 185, 555, 365],
          [655, 365, 510, 465],
          [580, 545, 400, 510],
          [400, 620, 290, 465],
          [220, 545, 245, 365],
          [145, 365, 290, 265],
          [220, 185, 400, 220],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#BAE6FD"
            strokeWidth="3"
            opacity={drawProgress * 0.92}
          />
        ))}

        {/* Phase 2: Incoming White Beam + Multi-Spectrum Refracted Rainbow Rays */}
        {isPhase2 ? (
          <g opacity={rayProgress}>
            <line x1="20" y1="220" x2="290" y2="335" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <line x1="510" y1="335" x2="785" y2="210" stroke="#FF6B6B" strokeWidth="7" strokeLinecap="round" />
            <line x1="535" y1="355" x2="795" y2="295" stroke="#FFD93D" strokeWidth="7" strokeLinecap="round" />
            <line x1="545" y1="375" x2="795" y2="380" stroke="#6BCB77" strokeWidth="7" strokeLinecap="round" />
            <line x1="535" y1="395" x2="790" y2="465" stroke="#4D96FF" strokeWidth="7" strokeLinecap="round" />
            <line x1="510" y1="415" x2="775" y2="545" stroke="#C084FC" strokeWidth="7" strokeLinecap="round" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

export interface SwarovskiTitanicHeartStageProps {
  oceanCrystalVideoSrc: string;
}

/**
 * Iconic "Heart of the Ocean" (Trái Tim Của Đại Dương — Titanic) Cinema Stage:
 * Deep ocean-blue crystal caustic backdrop video + multi-faceted Royal Sapphire Heart Crystal
 * surrounded by 22 brilliant white crystal pavé stones & animated star glints.
 */
export const SwarovskiTitanicHeartStage: React.FC<SwarovskiTitanicHeartStageProps> = ({
  oceanCrystalVideoSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progress = frame / Math.max(1, durationInFrames);

  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const floatY = Math.sin(frame / 10) * 8;
  const glintRot = frame * 2.4;

  // 20 halo crystal coordinates around heart perimeter
  const haloPts: Array<[number, number]> = [];
  for (let i = 0; i < 20; i++) {
    const t = (i / 20) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    haloPts.push([400 + hx * 14.2, 415 + hy * 14.2]);
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#040B1A',
        overflow: 'hidden',
      }}
    >
      <Sequence from={0} layout="none">
        <OffthreadVideo
          src={staticFile(oceanCrystalVideoSrc)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.85) contrast(1.15) saturate(1.25)',
            transform: `scale(${(1.02 + 0.05 * progress).toFixed(4)})`,
          }}
        />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 54%, rgba(10,36,88,0.18) 0%, rgba(3,9,24,0.78) 100%)',
        }}
      />

      {/* Top Safe Headline */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 48,
          right: 48,
          textAlign: 'center',
          transform: `translateY(${interpolate(pop, [0, 1], [18, 0]).toFixed(1)}px)`,
          opacity: Math.min(1, pop),
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '11px 32px',
            borderRadius: 999,
            backgroundColor: 'rgba(7, 22, 54, 0.88)',
            border: '2px solid #60A5FA',
            fontFamily: HERITAGE_FONTS.sans,
            fontWeight: 800,
            fontSize: 33,
            letterSpacing: '0.08em',
            color: '#93C5FD',
          }}
        >
          SIÊU PHẨM ĐIỆN ẢNH TITANIC
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: HERITAGE_FONTS.display,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.0,
            color: '#FFFFFF',
            textShadow: '0 8px 28px rgba(0,0,0,0.92)',
          }}
        >
          TRÁI TIM ĐẠI DƯƠNG
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: HERITAGE_FONTS.display,
            fontWeight: 800,
            fontSize: 54,
            color: '#FFE066',
            textShadow: '0 6px 20px rgba(0,0,0,0.9)',
          }}
        >
          BIỂU TƯỢNG MỐI TÌNH THẾ KỶ
        </div>
      </div>

      {/* Faceted Sapphire-Blue Heart Crystal Necklace SVG */}
      <svg
        viewBox="0 0 800 820"
        style={{
          position: 'absolute',
          top: 520,
          left: 140,
          width: 800,
          height: 820,
          transform: `translateY(${floatY.toFixed(1)}px) scale(${(0.88 + 0.12 * pop).toFixed(4)})`,
          filter: 'drop-shadow(0 28px 60px rgba(30, 64, 175, 0.65))',
        }}
      >
        <defs>
          <radialGradient id="sapphireCore" cx="46%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="38%" stopColor="#1D4ED8" />
            <stop offset="75%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0B173D" />
          </radialGradient>
          <linearGradient id="silverChain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Delicate Crystal Tennis Necklace Chain */}
        <path
          d="M 110,15 Q 255,180 400,210 Q 545,180 690,15"
          fill="none"
          stroke="url(#silverChain)"
          strokeWidth="12"
          strokeDasharray="6 14"
          strokeLinecap="round"
        />
        {/* Bail Clasp */}
        <ellipse cx="400" cy="215" rx="22" ry="34" fill="url(#silverChain)" stroke="#FFFFFF" strokeWidth="3" />

        {/* Platinum Pavé Halo Bezel & 20 Inset Brilliant White Crystals */}
        <path
          d="M 400,635 C 310,555 195,465 195,340 C 195,258 260,210 328,210 C 366,210 388,232 400,262 C 412,232 434,210 472,210 C 540,210 605,258 605,340 C 605,465 490,555 400,635 Z"
          fill="none"
          stroke="url(#silverChain)"
          strokeWidth="44"
          strokeLinejoin="round"
        />
        {haloPts.map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="13" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          </g>
        ))}

        {/* Deep Ocean Royal Blue Heart Crystal Body + 3D Facet Planes */}
        <path
          d="M 400,625 C 314,548 205,462 205,342 C 205,264 266,218 330,218 C 366,218 388,238 400,268 C 412,238 434,218 470,218 C 534,218 595,264 595,342 C 595,462 486,548 400,625 Z"
          fill="url(#sapphireCore)"
          stroke="#E0F2FE"
          strokeWidth="4"
        />
        <polygon points="400,268 340,262 252,348 400,304" fill="rgba(191,219,254,0.28)" />
        <polygon points="400,268 460,262 548,348 400,304" fill="rgba(59,130,246,0.22)" />
        <polygon points="252,348 400,304 400,565" fill="rgba(147,197,253,0.18)" />
        <polygon points="548,348 400,304 400,565" fill="rgba(15,23,42,0.30)" />
        {/* Inner Heart Table Facet & Precision Crown Facets */}
        <path
          d="M 400,565 C 334,504 252,435 252,348 C 252,292 296,262 340,262 C 370,262 388,280 400,304 C 412,280 430,262 460,262 C 504,262 548,292 548,348 C 548,435 466,504 400,565 Z"
          fill="rgba(147, 197, 253, 0.16)"
          stroke="#93C5FD"
          strokeWidth="3.5"
        />
        <line x1="400" y1="262" x2="400" y2="304" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="400" y1="565" x2="400" y2="635" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="195" y1="340" x2="252" y2="348" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="605" y1="340" x2="548" y2="348" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="255" y1="236" x2="298" y2="278" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="545" y1="236" x2="502" y2="278" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="265" y1="485" x2="315" y2="462" stroke="#BFDBFE" strokeWidth="3" />
        <line x1="535" y1="485" x2="485" y2="462" stroke="#BFDBFE" strokeWidth="3" />

        {/* Animated Specular Star Flare */}
        <g transform={`translate(325, 315) rotate(${glintRot.toFixed(1)})`}>
          <polygon points="0,-46 7,-7 46,0 7,7 0,46 -7,7 -46,0 -7,-7" fill="#FFFFFF" opacity="0.92" />
        </g>
      </svg>
    </div>
  );
};

