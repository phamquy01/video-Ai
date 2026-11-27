import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface CoachCover3DCutawayProps {
  durationInFrames: number;
}

/**
 * Museum-grade animated 2.5D/3D technical cutaway of a Victorian hollow gold
 * Coach Cover earring: exposes the top hinge pin, internal old-mine diamond
 * drop earring, and bottom snap-clasp latch tolerance (loose vs. tight fit).
 */
export const CoachCover3DCutaway: React.FC<CoachCover3DCutawayProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  // Subtle breathing camera push-in
  const globalScale = interpolate(
    frame,
    [0, Math.max(2, durationInFrames)],
    [0.97, 1.05],
    { extrapolateRight: 'clamp' }
  );

  // Animate clasp micro-articulation to visually illustrate "lỏng quá / chặt quá"
  const cycle = Math.sin(frame * 0.14);
  const rightShellAngle = interpolate(cycle, [-1, 1], [0.5, 11.5]);
  const latchGapPx = interpolate(cycle, [-1, 1], [0.5, 12]);
  const sparklePulse = 0.72 + 0.28 * Math.sin(frame * 0.28);
  const sheenOffset = interpolate(frame % 90, [0, 90], [-180, 420]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 50% 42%, #241d14 0%, #100f14 55%, #050508 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle luxury radial studio rim glow */}
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 200, 80, 0.14) 0%, rgba(255, 193, 7, 0.03) 45%, transparent 72%)',
          transform: `translateY(-40px) scale(${0.95 + 0.05 * Math.sin(frame * 0.06)})`,
        }}
      />

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          transform: `scale(${globalScale * (0.94 + 0.06 * introSpring)})`,
          transformOrigin: '540px 880px',
        }}
      >
        <defs>
          {/* Brushed 18k Yellow Gold Shell */}
          <linearGradient id="goldOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="22%" stopColor="#E7B94B" />
            <stop offset="52%" stopColor="#B8801C" />
            <stop offset="78%" stopColor="#F5D376" />
            <stop offset="100%" stopColor="#7C520A" />
          </linearGradient>

          {/* Machined Cut-Wall Thickness Gold */}
          <linearGradient id="goldCutEdge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE99A" />
            <stop offset="50%" stopColor="#D49B2A" />
            <stop offset="100%" stopColor="#8C5D10" />
          </linearGradient>

          {/* Dark Recessed Hollow Chamber */}
          <radialGradient id="hollowCore" cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#1B1610" />
            <stop offset="65%" stopColor="#0C0A08" />
            <stop offset="100%" stopColor="#040304" />
          </radialGradient>

          {/* Faceted Diamond Gradient */}
          <linearGradient id="diamondFacet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#DFF4FF" />
            <stop offset="68%" stopColor="#B8DCFF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          {/* Specular Sweep */}
          <linearGradient id="sheenSweep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,245,205,0.42)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="loupeClip">
            <circle cx="775" cy="1195" r="145" />
          </clipPath>
        </defs>

        {/* Subtle technical studio measurement rings (decorative, zero numbers/text) */}
        <circle
          cx="540"
          cy="860"
          r="395"
          fill="none"
          stroke="rgba(255,215,0,0.09)"
          strokeWidth="1.5"
          strokeDasharray="10 14"
        />
        <circle
          cx="540"
          cy="860"
          r="450"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />

        {/* Top Ear Wire Hook */}
        <path
          d="M 540 375 C 540 275, 625 255, 628 335 C 630 390, 576 420, 560 442"
          fill="none"
          stroke="url(#goldOuter)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="540" cy="450" r="22" fill="url(#goldOuter)" stroke="#5E3E08" strokeWidth="3" />

        {/* LEFT HEMISPHERICAL SHELL (Sliced Cutaway View) */}
        <g>
          {/* Outer curved dome */}
          <path
            d="M 538 510 A 320 320 0 0 0 538 1150 L 538 1094 A 264 264 0 0 1 538 566 Z"
            fill="url(#goldOuter)"
            stroke="#593B08"
            strokeWidth="3"
          />
          {/* Cutaway cross-section rim highlight */}
          <path
            d="M 538 510 L 538 566 M 538 1094 L 538 1150"
            stroke="#FFF3C4"
            strokeWidth="5"
          />
          {/* Dark interior dome wall */}
          <path
            d="M 538 566 A 264 264 0 0 0 538 1094 Z"
            fill="url(#hollowCore)"
            stroke="#A5731D"
            strokeWidth="4"
          />
          {/* Machined lower groove receptor */}
          <rect x="502" y="1098" width="38" height="24" rx="4" fill="#1C140A" stroke="#D9A338" strokeWidth="3" />
        </g>

        {/* RIGHT HEMISPHERICAL SHELL (Articulated on Top Hinge Pin) */}
        <g transform={`rotate(${-rightShellAngle} 540 538)`}>
          {/* Outer curved dome */}
          <path
            d="M 542 510 A 320 320 0 0 1 542 1150 L 542 1094 A 264 264 0 0 0 542 566 Z"
            fill="url(#goldOuter)"
            stroke="#593B08"
            strokeWidth="3"
          />
          {/* Interior cavity half */}
          <path
            d="M 542 566 A 264 264 0 0 1 542 1094 Z"
            fill="url(#hollowCore)"
            stroke="#A5731D"
            strokeWidth="4"
          />
          {/* Snap-clasp tongue latch */}
          <path
            d="M 542 1104 L 508 1104 C 498 1104, 498 1118, 508 1118 L 542 1118 Z"
            fill="url(#goldCutEdge)"
            stroke="#FFF2BA"
            strokeWidth="2.5"
          />
          {/* Thumb catch ridge */}
          <path
            d="M 556 1138 C 574 1138, 580 1152, 560 1156"
            fill="none"
            stroke="url(#goldOuter)"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        {/* PRECISION TOP HINGE ASSEMBLY */}
        <g>
          <rect x="514" y="514" width="52" height="48" rx="10" fill="url(#goldCutEdge)" stroke="#4C3004" strokeWidth="3" />
          <circle cx="540" cy="538" r="14" fill="#E6E9EF" stroke="#4D5460" strokeWidth="3" />
          <circle cx="540" cy="538" r="5" fill="#707885" />
        </g>

        {/* HIDDEN DIAMOND DROP EARRING INSIDE HOLLOW CORE */}
        <g transform="translate(540, 818)">
          {/* Platinum/gold prong stem */}
          <line x1="0" y1="-245" x2="0" y2="-112" stroke="url(#goldOuter)" strokeWidth="9" />
          <circle cx="0" cy="-165" r="24" fill="url(#diamondFacet)" stroke="#88B7D5" strokeWidth="2.5" />

          {/* Main Old-Mine Cushion Diamond */}
          <g filter="url(#softGlow)">
            <polygon
              points="0,-105 92,-45 106,38 52,115 0,132 -52,115 -106,38 -92,-45"
              fill="url(#diamondFacet)"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            {/* Internal diamond facet geometry */}
            <polygon
              points="0,-68 58,-26 66,24 32,74 0,84 -32,74 -66,24 -58,-26"
              fill="rgba(255,255,255,0.55)"
              stroke="#91C6E8"
              strokeWidth="2.5"
            />
            <polygon
              points="0,-40 34,-14 38,14 18,44 0,50 -18,44 -38,14 -34,-14"
              fill="#FFFFFF"
              stroke="#BCE2FA"
              strokeWidth="2"
            />
            <line x1="0" y1="-105" x2="0" y2="132" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <line x1="-106" y1="38" x2="106" y2="38" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
            <line x1="-92" y1="-45" x2="52" y2="115" stroke="rgba(165,220,255,0.6)" strokeWidth="2" />
            <line x1="92" y1="-45" x2="-52" y2="115" stroke="rgba(165,220,255,0.6)" strokeWidth="2" />
          </g>

          {/* Gold 4-claw prongs holding diamond */}
          {[[-84, -42], [84, -42], [-50, 108], [50, 108]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="12" fill="url(#goldOuter)" stroke="#523504" strokeWidth="2.5" />
          ))}

          {/* Animated diamond fire star glints */}
          <g opacity={sparklePulse} transform="translate(-48, -56)">
            <path d="M 0 -24 L 5 -5 L 24 0 L 5 5 L 0 24 L -5 5 L -24 0 L -5 -5 Z" fill="#FFFFFF" />
          </g>
          <g opacity={1.15 - sparklePulse} transform="translate(62, 18) scale(0.75)">
            <path d="M 0 -24 L 5 -5 L 24 0 L 5 5 L 0 24 L -5 5 L -24 0 L -5 -5 Z" fill="#E3F6FF" />
          </g>
        </g>

        {/* Metallic specular highlight sweep */}
        <rect
          x={220 + sheenOffset}
          y="500"
          width="90"
          height="660"
          fill="url(#sheenSweep)"
          transform="rotate(18 540 830)"
          opacity="0.35"
        />

        {/* EXPLODED PRECISION LOUPE INSET ON SNAP-CLASP JOINT */}
        <line
          x1="540"
          y1="1116"
          x2="655"
          y2="1162"
          stroke="rgba(255, 215, 0, 0.72)"
          strokeWidth="3.5"
          strokeDasharray="8 6"
        />
        <circle cx="775" cy="1195" r="150" fill="#0B0B10" stroke="#FFD700" strokeWidth="6" />
        <g clipPath="url(#loupeClip)">
          <rect x="620" y="1040" width="310" height="310" fill="#120F0B" />
          {/* Zoomed Left Receptor */}
          <path d="M 620 1120 L 760 1120 L 760 1170 L 718 1170 L 718 1222 L 760 1222 L 760 1272 L 620 1272 Z" fill="url(#goldOuter)" stroke="#FFEFA8" strokeWidth="3" />
          {/* Zoomed Right Latch Tongue */}
          <g transform={`translate(${latchGapPx * 2.2}, 0)`}>
            <path d="M 768 1120 L 940 1120 L 940 1272 L 768 1272 L 768 1218 L 722 1218 C 708 1218, 708 1174, 722 1174 L 768 1174 Z" fill="url(#goldCutEdge)" stroke="#FFF5C4" strokeWidth="3" />
          </g>
          {/* Tolerance micro-glow seam */}
          <rect
            x="756"
            y="1125"
            width={Math.max(4, latchGapPx * 2.1)}
            height="142"
            fill={latchGapPx > 6 ? 'rgba(255, 23, 68, 0.48)' : 'rgba(0, 200, 83, 0.45)'}
          />
        </g>
        <circle cx="775" cy="1195" r="150" fill="none" stroke="#FFD700" strokeWidth="6" />
      </svg>
    </div>
  );
};

interface ArtDecoRail3DCutawayProps {
  durationInFrames: number;
}

/**
 * Sleek dark-studio 2.5D/3D mechanical cutaway showing hand-crafted Art Deco
 * concealed gold dovetail sliding rails, interlocking zipper teeth, and spring clasp pins.
 */
export const ArtDecoRail3DCutaway: React.FC<ArtDecoRail3DCutawayProps> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const safeDur = Math.max(2, durationInFrames);
  const progress = Math.min(1, frame / safeDur);

  const sliderX = interpolate(progress, [0, 1], [320, 740]);
  const scale = interpolate(progress, [0, 1], [0.98, 1.05]);
  const glint = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const teethCount = 16;
  const teeth = Array.from({ length: teethCount }, (_, i) => i);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 50% 45%, #1D1E26 0%, #0B0C10 62%, #040406 100%)',
        overflow: 'hidden',
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '540px 880px',
        }}
      >
        <defs>
          <linearGradient id="platinumGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#D7DCE4" />
            <stop offset="65%" stopColor="#7C8594" />
            <stop offset="100%" stopColor="#ECEFF4" />
          </linearGradient>

          <linearGradient id="goldTooth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2BC" />
            <stop offset="42%" stopColor="#E4B242" />
            <stop offset="100%" stopColor="#8A5A0B" />
          </linearGradient>

          <linearGradient id="railChannel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#14110C" />
            <stop offset="50%" stopColor="#2A2112" />
            <stop offset="100%" stopColor="#0C0A07" />
          </linearGradient>

          <filter id="metalShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000000" floodOpacity="0.75" />
          </filter>
        </defs>

        {/* Subtle Art Deco geometric architectural background lines */}
        <rect x="85" y="340" width="910" height="1060" fill="none" stroke="rgba(255,215,0,0.08)" strokeWidth="2" />
        <rect x="105" y="360" width="870" height="1020" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />

        {/* TOP & BOTTOM HIDDEN DOVETAIL SLIDING RAIL HOUSINGS (Cutaway Perspective) */}
        <g filter="url(#metalShadow)">
          {/* Upper Platinum-Gold Housing */}
          <path
            d="M 120 670 L 960 670 L 960 760 L 120 760 Z"
            fill="url(#platinumGrad)"
            stroke="#515866"
            strokeWidth="3"
          />
          {/* Cut-open internal gold rail groove */}
          <rect x="145" y="716" width="790" height="36" rx="6" fill="url(#railChannel)" stroke="#C89328" strokeWidth="3" />

          {/* Lower Platinum-Gold Housing */}
          <path
            d="M 120 1000 L 960 1000 L 960 1090 L 120 1090 Z"
            fill="url(#platinumGrad)"
            stroke="#515866"
            strokeWidth="3"
          />
          <rect x="145" y="1008" width="790" height="36" rx="6" fill="url(#railChannel)" stroke="#C89328" strokeWidth="3" />
        </g>

        {/* INTERLOCKING GOLD ZIPPER TEETH & HIDDEN SPRING DETENTS */}
        {teeth.map((idx) => {
          const x = 165 + idx * 47;
          const isMeshed = x < sliderX;
          const topY = isMeshed ? 842 : 762;
          const botY = isMeshed ? 876 : 956;
          return (
            <g key={idx}>
              {/* Upper tooth + dovetail runner */}
              <rect
                x={x + 6}
                y={722}
                width="24"
                height="46"
                rx="4"
                fill="url(#goldTooth)"
              />
              <path
                d={`M ${x} ${topY} L ${x + 36} ${topY} L ${x + 30} ${topY + 42} L ${x + 6} ${topY + 42} Z`}
                fill="url(#goldTooth)"
                stroke="#5A3A05"
                strokeWidth="2"
              />
              {/* Lower tooth + dovetail runner */}
              <rect
                x={x + 6}
                y={996}
                width="24"
                height="46"
                rx="4"
                fill="url(#goldTooth)"
              />
              <path
                d={`M ${x + 22} ${botY} L ${x + 56} ${botY} L ${x + 50} ${botY + 42} L ${x + 28} ${botY + 42} Z`}
                fill="url(#goldTooth)"
                stroke="#5A3A05"
                strokeWidth="2"
              />
              {/* Microscopic spring detent coil inside rail */}
              {idx % 3 === 0 && (
                <path
                  d={`M ${x + 8} 734 q 5 -8 10 0 t 10 0`}
                  fill="none"
                  stroke="#FFE694"
                  strokeWidth="2.5"
                />
              )}
            </g>
          );
        })}

        {/* ART DECO STEPPED DIAMOND-SET SLIDER CARRIAGE */}
        <g transform={`translate(${sliderX}, 880)`} filter="url(#metalShadow)">
          {/* Internal steel sliding guide bar */}
          <rect x="-48" y="-174" width="96" height="348" rx="14" fill="rgba(255, 215, 0, 0.16)" stroke="#FFD700" strokeWidth="3" strokeDasharray="8 6" />
          {/* Stepped Art Deco outer gold body */}
          <polygon
            points="-68,-74 44,-92 84,-44 84,44 44,92 -68,74"
            fill="url(#goldTooth)"
            stroke="#FFF4BF"
            strokeWidth="3.5"
          />
          {/* Baguette & pavé diamond inlays */}
          <rect x="-44" y="-50" width="26" height="100" rx="4" fill="#EAF7FF" stroke="#85B8D8" strokeWidth="2.5" />
          <rect x="-8" y="-62" width="26" height="124" rx="4" fill="#FFFFFF" stroke="#85B8D8" strokeWidth="2.5" />
          <polygon points="30,-42 64,-22 64,22 30,42" fill="#DFF2FF" stroke="#85B8D8" strokeWidth="2.5" />

          {/* Animated diamond sparkle */}
          <g opacity={glint} transform="translate(8, -28)">
            <path d="M 0 -22 L 4 -4 L 22 0 L 4 4 L 0 22 L -4 4 L -22 0 L -4 -4 Z" fill="#FFFFFF" />
          </g>
        </g>

        {/* LOWER DETACHABLE CLASP CROSS-SECTION VIEW */}
        <g transform="translate(540, 1255)">
          <rect x="-320" y="-58" width="640" height="116" rx="22" fill="rgba(16, 17, 22, 0.88)" stroke="rgba(255, 215, 0, 0.35)" strokeWidth="2.5" />
          {/* Left rail cross-section */}
          <path d="M -270 -30 L -30 -30 L -30 -12 L -56 -12 L -56 12 L -30 12 L -30 30 L -270 30 Z" fill="url(#platinumGrad)" />
          {/* Spring pin inside */}
          <path d="M -180 0 q 12 -14 24 0 t 24 0 t 24 0 t 24 0" fill="none" stroke="#FFD700" strokeWidth="5" />
          {/* Interlocking gold tongue */}
          <path
            d="M 10 -22 L 260 -22 L 260 22 L 10 22 L -48 12 L -48 -12 Z"
            fill="url(#goldTooth)"
            stroke="#FFF2B8"
            strokeWidth="2.5"
          />
          <circle cx="145" cy="0" r="14" fill="#FFFFFF" stroke="#85B8D8" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Luxury 18k gold & pavé-diamond circular zipped-closed Zip Wrap Bracelet
 * on a pure white studio sweep, matching the unzipped Zip Necklace card.
 */
export const ZipBraceletCardVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const glint = 0.55 + 0.45 * Math.sin(frame * 0.25);

  const numTeeth = 34;
  const cx = 420;
  const cy = 195;
  const rx = 205;
  const ry = 132;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 840 390" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="zipGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0AE" />
            <stop offset="30%" stopColor="#DFAD38" />
            <stop offset="65%" stopColor="#9E6E12" />
            <stop offset="100%" stopColor="#F4D16A" />
          </linearGradient>
          <radialGradient id="softContactShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Studio contact shadow */}
        <ellipse cx={cx} cy="342" rx="235" ry="26" fill="url(#softContactShadow)" />

        {/* Closed Circular Gold & Diamond Wrap Bracelet Body */}
        <ellipse cx={cx} cy={cy} rx={rx + 26} ry={ry + 22} fill="none" stroke="url(#zipGoldRing)" strokeWidth="22" />
        <ellipse cx={cx} cy={cy} rx={rx - 22} ry={ry - 18} fill="none" stroke="url(#zipGoldRing)" strokeWidth="14" />

        {/* Pavé diamond outer & inner borders */}
        {Array.from({ length: numTeeth }, (_, i) => {
          const a = (i / numTeeth) * Math.PI * 2;
          const xOuter = cx + (rx + 26) * Math.cos(a);
          const yOuter = cy + (ry + 22) * Math.sin(a);
          const xTooth = cx + (rx + 2) * Math.cos(a);
          const yTooth = cy + (ry + 2) * Math.sin(a);
          const deg = (a * 180) / Math.PI + 90;
          return (
            <g key={i}>
              <g transform={`translate(${xTooth}, ${yTooth}) rotate(${deg})`}>
                <rect x="-7" y="-12" width="14" height="24" rx="3" fill="url(#zipGoldRing)" stroke="#704B08" strokeWidth="1.5" />
                <line x1="0" y1="-8" x2="0" y2="8" stroke="#FFF8D6" strokeWidth="2" />
              </g>
              <circle cx={xOuter} cy={yOuter} r="6.2" fill="#FFFFFF" stroke="#9EC4DF" strokeWidth="1.6" />
            </g>
          );
        })}

        {/* Central Zipped Slider & Hanging Gold/Diamond Tassel Pull */}
        <g transform={`translate(${cx + rx + 10}, ${cy - 4}) rotate(12)`}>
          <rect x="-24" y="-28" width="48" height="56" rx="10" fill="url(#zipGoldRing)" stroke="#704B08" strokeWidth="2.5" />
          <rect x="-14" y="-16" width="28" height="32" rx="5" fill="#F2F9FF" stroke="#85B3D4" strokeWidth="2" />
          {/* Dangling beaded gold tassel chains */}
          {[-14, -7, 0, 7, 14].map((tx, idx) => (
            <g key={idx}>
              <line x1={tx} y1="28" x2={tx * 1.15} y2={82 + (idx % 2) * 10} stroke="url(#zipGoldRing)" strokeWidth="5.5" strokeLinecap="round" />
              <circle cx={tx * 1.15} cy={86 + (idx % 2) * 10} r="4.5" fill="#FFFFFF" stroke="#85B3D4" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* Subtle diamond sparkle */}
        <g opacity={glint} transform={`translate(${cx - rx + 14}, ${cy - 30})`}>
          <path d="M 0 -16 L 3 -3 L 16 0 L 3 3 L 0 16 L -3 3 L -16 0 L -3 -3 Z" fill="#FFFFFF" stroke="#8CBCE0" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

