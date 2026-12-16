import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import voiceMeta from './voiceMeta.json';

export const VM_FPS = 30;
export const VM_WIDTH = 1080;
export const VM_HEIGHT = 1920;
export const THUMB_FRAMES = 2;
export const OUTRO_FRAMES = 67; // 2.234s official E:\Outtro\0716 (1).mov
export const BODY_FRAMES = voiceMeta.bodyFrames;
export const VM_TOTAL_FRAMES = BODY_FRAMES + OUTRO_FRAMES;

const FONT_HEAD = '"Roboto Condensed", "Montserrat", sans-serif';
const FONT_BODY = '"Montserrat", "Roboto Condensed", sans-serif';

const segMap = new Map(voiceMeta.segments.map((s) => [s.id, s]));
const seg = (id: string) => {
  const s = segMap.get(id);
  if (!s) throw new Error(`Missing segment ${id}`);
  return s;
};

// Custom @font-face for official UTM Bebas (Thumbnail title)
const FontLoader: React.FC = () => (
  <style>{`
    @font-face {
      font-family: 'UTMBebasLocal';
      src: url('${staticFile('v1/fonts/UTM_Bebas.ttf')}') format('truetype');
      font-weight: 400;
      font-style: normal;
      font-display: block;
    }
    @font-face {
      font-family: 'UTMSwissBlackLocal';
      src: url('${staticFile('v1/fonts/UTM_Swiss_Black_Cond.ttf')}') format('truetype');
      font-weight: 800;
      font-style: normal;
      font-display: block;
    }
  `}</style>
);

// Official 5-layer HuyK Thumbnail (frames 0..1 + standalone cover export)
export const HuyKVangMuoiV1Thumb: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#EAE4DA', overflow: 'hidden' }}>
      <FontLoader />
      {/* Layer 1: Zoomed seamless warm marble background from top-right corner of 01.jpg (no duplicate ring) */}
      <Img
        src={staticFile('v1/img/01.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: 'scale(3.4) translate(28%, 34%)',
          transformOrigin: 'top right',
          filter: 'brightness(1.03) saturate(0.95)',
        }}
      />
      {/* Layer 2: Complete hero bowl + salt + foil + 24K gold ring positioned cleanly ABOVE HuyK's head with linear feather */}
      <div
        style={{
          position: 'absolute',
          top: -115,
          left: 40,
          width: 1120,
          height: 1080,
          WebkitMaskImage: 'linear-gradient(to bottom, #000 58%, rgba(0,0,0,0.55) 78%, transparent 98%)',
          maskImage: 'linear-gradient(to bottom, #000 58%, rgba(0,0,0,0.55) 78%, transparent 98%)',
        }}
      >
        <Img
          src={staticFile('v1/img/01.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '52% 28%',
            transform: 'scale(1.06)',
          }}
        />
      </div>
      {/* Layer 3: HuyK goldsmith apron cutout PNG strictly UNDERNEATH the orange sidebar */}
      <Img
        src={staticFile('v1/thumb/huyk_cutout.png')}
        style={{
          position: 'absolute',
          bottom: -155,
          left: 115,
          width: 960,
          height: 1360,
          objectFit: 'contain',
          objectPosition: 'bottom center',
          filter: 'drop-shadow(0 18px 36px rgba(0,0,0,0.42))',
        }}
      />
      {/* Subtle bottom gradient behind neon green title for punch */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 620,
          background: 'linear-gradient(to top, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.22) 55%, transparent 100%)',
        }}
      />
      {/* Layer 4: Official orange left sidebar "@ Huyk kim hoàn & đá quý" full frame ABOVE HuyK cutout */}
      <Img
        src={staticFile('v1/thumb/sidebar_orange.png')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {/* Layer 5: Official UTM Bebas title in neon green #00FF18, thick black stroke, zero animation */}
      <div
        style={{
          position: 'absolute',
          left: 192,
          right: 28,
          bottom: 240,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          lineHeight: 0.98,
        }}
      >
        <span
          style={{
            fontFamily: 'UTMBebasLocal, "Roboto Condensed", sans-serif',
            fontSize: 108,
            color: '#00FF18',
            textTransform: 'uppercase',
            letterSpacing: '0.015em',
            whiteSpace: 'nowrap',
            WebkitTextStroke: '17px #000000',
            paintOrder: 'stroke fill',
            textShadow: '0 10px 28px rgba(0,0,0,0.95)',
          }}
        >
          RỬA VÀNG BẰNG MUỐI
        </span>
        <span
          style={{
            fontFamily: 'UTMBebasLocal, "Roboto Condensed", sans-serif',
            fontSize: 124,
            color: '#00FF18',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
            WebkitTextStroke: '18px #000000',
            paintOrder: 'stroke fill',
            textShadow: '0 10px 28px rgba(0,0,0,0.95)',
            marginTop: 8,
          }}
        >
          CÓ HỎNG KHÔNG?
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Reusable smooth bright Ken Burns photo backdrop
const KenBurnsPhoto: React.FC<{
  src: string;
  durationInFrames: number;
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  brightness?: number;
  objectPosition?: string;
}> = ({
  src,
  durationInFrames,
  fromScale = 1.0,
  toScale = 1.1,
  fromX = 0,
  toX = 0,
  fromY = 0,
  toY = 0,
  brightness = 1.0,
  objectPosition = '50% 50%',
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const s = fromScale + (toScale - fromScale) * p;
  const x = fromX + (toX - fromX) * p;
  const y = fromY + (toY - fromY) * p;
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        transform: `scale(${s}) translate(${x}px, ${y}px)`,
        filter: brightness === 1 ? undefined : `brightness(${brightness})`,
      }}
    />
  );
};

// 3-Tier High-Contrast Kinetic Card Block (mature mobile readability, zero stroke clutter on boxed text)
const ThreeTierCard: React.FC<{
  pill: string;
  pillBg: string;
  pillColor?: string;
  line1: string;
  line2: string;
  line2Bg: string;
  line2Color?: string;
  top?: number;
  line1Size?: number;
  line2Size?: number;
}> = ({
  pill,
  pillBg,
  pillColor = '#FFFFFF',
  line1,
  line2,
  line2Bg,
  line2Color = '#0D1017',
  top = 155,
  line1Size = 84,
  line2Size = 86,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a1 = spring({ frame, fps, config: { damping: 16, stiffness: 220 } });
  const a2 = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 15, stiffness: 210 } });
  const a3 = spring({ frame: Math.max(0, frame - 9), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 48,
        right: 48,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        zIndex: 10,
      }}
    >
      <div
        style={{
          backgroundColor: pillBg,
          color: pillColor,
          fontFamily: FONT_BODY,
          fontWeight: 800,
          fontSize: 40,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          padding: '12px 34px',
          borderRadius: 999,
          boxShadow: '0 10px 28px rgba(0,0,0,0.34)',
          transform: `translateY(${(1 - a1) * 28}px) scale(${0.86 + 0.14 * a1})`,
          opacity: a1,
          textAlign: 'center',
        }}
      >
        {pill}
      </div>
      <div
        style={{
          backgroundColor: 'rgba(13, 16, 23, 0.92)',
          color: '#FFFFFF',
          fontFamily: 'UTMSwissBlackLocal, "Roboto Condensed", sans-serif',
          fontWeight: 800,
          fontSize: line1Size,
          lineHeight: 1.04,
          textTransform: 'uppercase',
          padding: '16px 40px',
          borderRadius: 20,
          boxShadow: '0 16px 38px rgba(0,0,0,0.45)',
          transform: `translateY(${(1 - a2) * 32}px) scale(${0.9 + 0.1 * a2})`,
          opacity: a2,
          textAlign: 'center',
          maxWidth: '100%',
        }}
      >
        {line1}
      </div>
      <div
        style={{
          backgroundColor: line2Bg,
          color: line2Color,
          fontFamily: 'UTMSwissBlackLocal, "Roboto Condensed", sans-serif',
          fontWeight: 800,
          fontSize: line2Size,
          lineHeight: 1.04,
          textTransform: 'uppercase',
          padding: '16px 42px',
          borderRadius: 20,
          boxShadow: '0 18px 42px rgba(0,0,0,0.48)',
          transform: `translateY(${(1 - a3) * 34}px) scale(${0.88 + 0.12 * a3})`,
          opacity: a3,
          textAlign: 'center',
          maxWidth: '100%',
        }}
      >
        {line2}
      </div>
    </div>
  );
};

// Single crisp punch caption bar at safe bottom-upper band (y ~ 1340px, zero tiny subtitle clutter)
const BottomBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  fontSize?: number;
  bottom?: number;
  delay?: number;
}> = ({ text, bg = 'rgba(13, 16, 23, 0.90)', color = '#FFFFFF', fontSize = 50, bottom = 365, delay = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: 52,
        right: 52,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          color,
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.12,
          padding: '18px 36px',
          borderRadius: 18,
          textAlign: 'center',
          boxShadow: '0 14px 34px rgba(0,0,0,0.42)',
          transform: `translateY(${(1 - a) * 26}px)`,
          opacity: a,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// Animated horizontal bar row (Mohs hardness & alloy percentage)
const BarRow: React.FC<{
  label: string;
  valueText: string;
  pct: number;
  color: string;
  delay: number;
  highlight?: boolean;
}> = ({ label, valueText, pct, color, delay, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 120 } });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 40,
            color: highlight ? '#FFD633' : '#FFFFFF',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 48,
            color,
          }}
        >
          {valueText}
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 36,
          backgroundColor: 'rgba(255,255,255,0.16)',
          borderRadius: 999,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${Math.max(2, pct * a)}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: 999,
            boxShadow: highlight ? `0 0 24px ${color}` : undefined,
          }}
        />
      </div>
    </div>
  );
};

// Scene 1: Hook 1 (s01) — 100% B-roll salt pouring onto 24K gold in foil bowl
const SceneHook1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <KenBurnsPhoto src="v1/img/01.jpg" durationInFrames={dur} fromScale={1.0} toScale={1.12} fromY={30} toY={-10} />
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 540,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.46), transparent)',
      }}
    />
    <ThreeTierCard
      pill="CẢNH BÁO TỪ XƯỞNG KIM HOÀN"
      pillBg="#D92D3A"
      line1="ĐỪNG TIN TREND"
      line2="RỬA VÀNG BẰNG MUỐI!"
      line2Bg="#FFD633"
      line2Color="#0D1017"
      top={160}
      line1Size={92}
      line2Size={88}
    />
  </AbsoluteFill>
);

// Scene 2: Hook 2 (s02) — Damaged 24K vs faded plated ring
const SceneHook2: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftA = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 15, stiffness: 200 } });
  const rightA = spring({ frame: Math.max(0, frame - Math.round(dur * 0.45)), fps, config: { damping: 15, stiffness: 200 } });
  return (
    <AbsoluteFill>
      <KenBurnsPhoto src="v1/img/02.jpg" durationInFrames={dur} fromScale={1.03} toScale={1.12} fromX={-16} toX={16} />
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 44,
          right: 44,
          display: 'flex',
          gap: 24,
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(13,16,23,0.92)',
            borderTop: '8px solid #FFD633',
            borderRadius: 20,
            padding: '24px 20px',
            textAlign: 'center',
            transform: `translateY(${(1 - leftA) * 32}px)`,
            opacity: leftA,
            boxShadow: '0 16px 36px rgba(0,0,0,0.42)',
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 38, color: '#FFD633' }}>VÀNG 24K</div>
          <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 64, color: '#FFFFFF', marginTop: 6 }}>
            MỜ XƯỚC
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(13,16,23,0.92)',
            borderTop: '8px solid #FF4D5A',
            borderRadius: 20,
            padding: '24px 20px',
            textAlign: 'center',
            transform: `translateY(${(1 - rightA) * 32}px)`,
            opacity: rightA,
            boxShadow: '0 16px 36px rgba(0,0,0,0.42)',
          }}
        >
          <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 38, color: '#FF7A85' }}>VÀNG TÂY</div>
          <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 64, color: '#FFFFFF', marginTop: 6 }}>
            TRẮNG BỆCH
          </div>
        </div>
      </div>
      <BottomBadge text="HẬU QUẢ SAU KHI RỬA SAI CÁCH" bg="#D92D3A" fontSize={48} bottom={370} delay={12} />
    </AbsoluteFill>
  );
};

// Scene 3: Douyin Viral Trend Proof (s03) — 55/45 Luxury Split-Screen with real HuyK workshop clip
const SceneDouyinTrend: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill style={{ backgroundColor: '#0D1017' }}>
    {/* Top 56%: Bright steaming hot water DIY bowl */}
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1080, overflow: 'hidden' }}>
      <KenBurnsPhoto src="v1/img/03.jpg" durationInFrames={dur} fromScale={1.02} toScale={1.12} objectPosition="50% 45%" />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 460,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.48), transparent)',
        }}
      />
      <ThreeTierCard
        pill="DOUYIN · 123.000+ TIM · 96.000 LƯU"
        pillBg="#0D1017"
        pillColor="#FFD633"
        line1="TREND RỬA VÀNG"
        line2="MUỐI + GIẤY BẠC + KEM ĐÁNH RĂNG"
        line2Bg="#FFD633"
        top={135}
        line1Size={78}
        line2Size={52}
      />
    </div>
    {/* Champagne gold hairline seam */}
    <div
      style={{
        position: 'absolute',
        top: 1076,
        left: 0,
        right: 0,
        height: 8,
        background: 'linear-gradient(90deg, #B8860B, #FFE27A, #B8860B)',
        zIndex: 8,
      }}
    />
    {/* Bottom 44%: Real 4K HuyK inspecting ring at workbench (full hair/headroom!) */}
    <div style={{ position: 'absolute', top: 1080, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
      <Sequence from={0} layout="none">
        <OffthreadVideo
          src={staticFile('v1/clips/huyk_inspect2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 47%',
            transform: 'scale(1.04)',
            transformOrigin: '50% 47%',
          }}
        />
      </Sequence>
    </div>
  </AbsoluteFill>
);

// Scene 4: Real Douyin Comment Backlash (s04) — Split-screen with large readable Vietnamese comment cards
const SceneDouyinComments: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c1 = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 190 } });
  const c2 = spring({ frame: Math.max(0, frame - Math.round(dur * 0.44)), fps, config: { damping: 16, stiffness: 190 } });
  return (
    <AbsoluteFill style={{ backgroundColor: '#12151E' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1120, overflow: 'hidden' }}>
        <Img
          src={staticFile('v1/img/03.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(14px) brightness(0.72)',
            transform: 'scale(1.1)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 155,
            left: 52,
            right: 52,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div
            style={{
              alignSelf: 'center',
              backgroundColor: '#D92D3A',
              color: '#FFFFFF',
              fontFamily: FONT_HEAD,
              fontWeight: 800,
              fontSize: 52,
              padding: '12px 36px',
              borderRadius: 16,
              textTransform: 'uppercase',
              boxShadow: '0 10px 28px rgba(0,0,0,0.4)',
            }}
          >
            BÌNH LUẬN THẬT DƯỚI VIDEO
          </div>
          {/* Comment card 1 */}
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.97)',
              borderRadius: 26,
              padding: '30px 34px',
              borderLeft: '14px solid #D92D3A',
              boxShadow: '0 20px 44px rgba(0,0,0,0.42)',
              transform: `translateY(${(1 - c1) * 40}px)`,
              opacity: c1,
            }}
          >
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#64748B' }}>
              @小清清 · dưới video 123K tim
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 800,
                fontSize: 44,
                color: '#0F172A',
                lineHeight: 1.28,
                marginTop: 10,
              }}
            >
              “Sao vàng của tôi càng rửa càng <span style={{ color: '#D92D3A' }}>trắng bệch</span>, nghi mua phải vàng giả quá!”
            </div>
          </div>
          {/* Comment card 2 */}
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.97)',
              borderRadius: 26,
              padding: '30px 34px',
              borderLeft: '14px solid #D92D3A',
              boxShadow: '0 20px 44px rgba(0,0,0,0.42)',
              transform: `translateY(${(1 - c2) * 40}px)`,
              opacity: c2,
            }}
          >
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#D92D3A' }}>
              @空空空 · ❤ 2.334 lượt thích (video 77K tim)
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 800,
                fontSize: 44,
                color: '#0F172A',
                lineHeight: 1.28,
                marginTop: 10,
              }}
            >
              “Vợ tôi làm theo xong <span style={{ color: '#D92D3A' }}>bay màu hết rồi</span>, giờ không dám về nhà luôn!”
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1116,
          left: 0,
          right: 0,
          height: 8,
          background: 'linear-gradient(90deg, #B8860B, #FFE27A, #B8860B)',
          zIndex: 8,
        }}
      />
      <div style={{ position: 'absolute', top: 1120, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
        <Sequence from={0} layout="none">
          <OffthreadVideo
            src={staticFile('v1/clips/huyk_inspect1.mp4')}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 58%',
              transform: 'scale(1.04)',
              transformOrigin: '50% 58%',
            }}
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
};

// Scene 5: Truth #1a — Pure 24K + Salt does NOT oxidize chemically (s05)
const SceneTruth1Chem: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <KenBurnsPhoto src="v1/img/04.jpg" durationInFrames={dur} fromScale={1.0} toScale={1.09} fromX={-10} toX={10} />
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 480,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.40), transparent)',
      }}
    />
    <ThreeTierCard
      pill="SỰ THẬT #1 · HÓA HỌC"
      pillBg="#16A34A"
      line1="VÀNG 24K + MUỐI ĂN"
      line2="KHÔNG BỊ OXY HÓA"
      line2Bg="#22C55E"
      line2Color="#052E16"
      top={160}
      line1Size={82}
      line2Size={86}
    />
    <BottomBadge text="Au NGUYÊN CHẤT TRƠ VỀ MẶT HÓA HỌC" fontSize={46} bottom={370} delay={22} />
  </AbsoluteFill>
);

// Scene 6: Truth #1b — Mohs Hardness Scratch Risk (s06)
const SceneTruth1Mohs: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardA = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 180 } });
  return (
    <AbsoluteFill>
      <KenBurnsPhoto src="v1/img/05.jpg" durationInFrames={dur} fromScale={1.02} toScale={1.12} fromY={-20} toY={25} />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.52), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 48,
          right: 48,
          backgroundColor: 'rgba(13, 16, 23, 0.92)',
          borderRadius: 28,
          padding: '34px 38px',
          border: '3px solid rgba(255, 214, 51, 0.65)',
          boxShadow: '0 22px 48px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          transform: `translateY(${(1 - cardA) * 32}px)`,
          opacity: cardA,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 56,
            color: '#FFD633',
            textAlign: 'center',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
          }}
        >
          NHƯNG SO ĐỘ CỨNG THANG MOHS:
        </div>
        <BarRow label="Muối ăn (NaCl)" valueText="2.0 – 2.5" pct={60} color="#CBD5E1" delay={14} />
        <BarRow label="Vàng 24K (rất mềm!)" valueText="2.5" pct={62} color="#FFD633" delay={26} highlight />
        <BarRow label="Hạt mài kem đánh răng" valueText="3.0 – 4.0" pct={96} color="#EF4444" delay={44} />
      </div>
      <BottomBadge
        text="CHÀ LÊN = XƯỚC DĂM · MẤT BÓNG GƯƠNG!"
        bg="#D92D3A"
        fontSize={46}
        bottom={365}
        delay={Math.round(dur * 0.56)}
      />
    </AbsoluteFill>
  );
};

// Scene 7: Truth #2 — Salt + Foil + Hot Water is for SILVER (s07 + s08)
const SceneTruth2Silver: React.FC<{ dur: number; s08Offset: number }> = ({ dur, s08Offset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eqA = spring({ frame: Math.max(0, frame - s08Offset), fps, config: { damping: 16, stiffness: 180 } });
  return (
    <AbsoluteFill>
      <KenBurnsPhoto src="v1/img/06.jpg" durationInFrames={dur} fromScale={1.0} toScale={1.1} />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 460,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.42), transparent)',
        }}
      />
      <ThreeTierCard
        pill="SỰ THẬT #2 · PHẢN ỨNG ĐIỆN HÓA"
        pillBg="#1E293B"
        pillColor="#E2E8F0"
        line1="MUỐI + GIẤY BẠC + NƯỚC SÔI"
        line2="CHỈ DÙNG RỬA BẠC!"
        line2Bg="#E2E8F0"
        line2Color="#0F172A"
        top={155}
        line1Size={62}
        line2Size={86}
      />
      {/* Equation & Verdict Card pops in on s08 */}
      <div
        style={{
          position: 'absolute',
          bottom: 350,
          left: 48,
          right: 48,
          backgroundColor: 'rgba(13, 16, 23, 0.93)',
          borderRadius: 24,
          padding: '28px 32px',
          textAlign: 'center',
          border: '3px solid rgba(226, 232, 240, 0.45)',
          boxShadow: '0 20px 44px rgba(0,0,0,0.48)',
          transform: `translateY(${(1 - eqA) * 38}px) scale(${0.92 + 0.08 * eqA})`,
          opacity: eqA,
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 44, color: '#FFD633', letterSpacing: '0.02em' }}>
          3Ag₂S + 2Al → 6Ag + Al₂S₃
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            marginTop: 18,
          }}
        >
          <span
            style={{
              backgroundColor: '#16A34A',
              color: '#FFFFFF',
              fontFamily: FONT_HEAD,
              fontWeight: 800,
              fontSize: 42,
              padding: '10px 24px',
              borderRadius: 12,
            }}
          >
            ✓ KHỬ ĐEN CHO BẠC
          </span>
          <span
            style={{
              backgroundColor: '#D92D3A',
              color: '#FFFFFF',
              fontFamily: FONT_HEAD,
              fontWeight: 800,
              fontSize: 42,
              padding: '10px 24px',
              borderRadius: 12,
            }}
          >
            ✕ KHÔNG PHẢI VÀNG
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 8: Separate Gold & Silver (s09)
const SceneSeparate: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <KenBurnsPhoto src="v1/img/07.jpg" durationInFrames={dur} fromScale={1.06} toScale={1.16} />
    {/* Crisp champagne gold vertical divider dressing the center seam */}
    <div
      style={{
        position: 'absolute',
        top: 520,
        bottom: 480,
        left: '50%',
        width: 8,
        marginLeft: -4,
        background: 'linear-gradient(to bottom, transparent, #D4AF37, #FFE27A, #D4AF37, transparent)',
      }}
    />
    <ThreeTierCard
      pill="LỜI KHUYÊN THỢ KIM HOÀN"
      pillBg="#0D1017"
      pillColor="#FFD633"
      line1="PHẢI TÁCH RIÊNG"
      line2="VÀNG VÀ BẠC KHI RỬA"
      line2Bg="#FFD633"
      top={175}
      line1Size={84}
      line2Size={76}
    />
    <div
      style={{
        position: 'absolute',
        bottom: 380,
        left: 44,
        right: 44,
        display: 'flex',
        gap: 28,
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(13,16,23,0.92)',
          borderBottom: '8px solid #FFD633',
          borderRadius: 18,
          padding: '20px 16px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: '#FFD633' }}>VÀNG</div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#FFFFFF', marginTop: 4 }}>
          Nước ấm loãng
        </div>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(13,16,23,0.92)',
          borderBottom: '8px solid #CBD5E1',
          borderRadius: 18,
          padding: '20px 16px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: '#E2E8F0' }}>BẠC</div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#FFFFFF', marginTop: 4 }}>
          Giấy bạc + muối
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

// Scene 9: Karat Gold Danger Intro (s10)
const SceneKaratIntro: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <KenBurnsPhoto src="v1/img/08.jpg" durationInFrames={dur} fromScale={1.03} toScale={1.12} fromX={-18} toX={18} />
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 460,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.40), transparent)',
      }}
    />
    <ThreeTierCard
      pill="NGUY HIỂM NHẤT"
      pillBg="#D92D3A"
      line1="VÀNG 18K · VÀNG 14K"
      line2="VÀNG HỒNG · XI MẠ"
      line2Bg="#FF4D5A"
      line2Color="#FFFFFF"
      top={175}
      line1Size={82}
      line2Size={82}
    />
  </AbsoluteFill>
);

// Scene 10: Alloy Percentage + Salt/Vinegar Tarnish (s11 — 2 sub-cuts)
const SceneKaratAlloys: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = Math.round(dur * 0.48);
  const cardA = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 180 } });
  return (
    <AbsoluteFill>
      {frame < split ? (
        <KenBurnsPhoto src="v1/img/08.jpg" durationInFrames={split} fromScale={1.08} toScale={1.16} />
      ) : (
        <Sequence from={split} layout="none">
          <KenBurnsPhoto src="v1/img/09.jpg" durationInFrames={dur - split} fromScale={1.0} toScale={1.11} />
        </Sequence>
      )}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 760,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.50), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 48,
          right: 48,
          backgroundColor: 'rgba(13, 16, 23, 0.92)',
          borderRadius: 28,
          padding: '32px 38px',
          border: '3px solid rgba(255, 77, 90, 0.7)',
          boxShadow: '0 22px 46px rgba(0,0,0,0.48)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          transform: `translateY(${(1 - cardA) * 30}px)`,
          opacity: cardA,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 54,
            color: '#FF7A85',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          TỶ LỆ KIM LOẠI PHA (ĐỒNG · BẠC · KẼM)
        </div>
        <BarRow label="Vàng 18K (75% vàng)" valueText="25% PHA" pct={52} color="#F59E0B" delay={8} />
        <BarRow label="Vàng 14K (58.3% vàng)" valueText="41.7% PHA" pct={88} color="#EF4444" delay={24} highlight />
      </div>
      {frame >= split && (
        <Sequence from={split} layout="none">
          <BottomBadge
            text="MUỐI NÓNG + GIẤM = ĂN MÒN HỢP KIM!"
            bg="#D92D3A"
            fontSize={46}
            bottom={365}
            delay={4}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

// Scene 11: Safe Wash Solution Intro (s12)
const SceneSafeWash: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <KenBurnsPhoto src="v1/img/10.jpg" durationInFrames={dur} fromScale={1.0} toScale={1.1} />
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 460,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.36), transparent)',
      }}
    />
    <ThreeTierCard
      pill="CÁCH RỬA CHUẨN XƯỞNG · 0 ĐỒNG"
      pillBg="#16A34A"
      line1="NƯỚC ẤM +"
      line2="NƯỚC RỬA CHÉN TRUNG TÍNH"
      line2Bg="#22C55E"
      line2Color="#052E16"
      top={160}
      line1Size={82}
      line2Size={68}
    />
  </AbsoluteFill>
);

// Scene 12: 3 Simple Steps (real HuyK wiping ring) + Sparkling Finish (s13 — 2 sub-cuts)
const SceneStepsAndFinish: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = Math.round(dur * 0.56);
  const steps = ['1. NGÂM 5 – 10 PHÚT', '2. CHẢI LÔNG SIÊU MỀM', '3. RỬA SẠCH · THẤM KHÔ'];
  return (
    <AbsoluteFill>
      {frame < split ? (
        <>
          <Sequence from={0} layout="none">
            <OffthreadVideo
              src={staticFile('v1/clips/huyk_wipe1.mp4')}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%' }}
            />
          </Sequence>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 620,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.58), transparent)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 165,
              left: 56,
              right: 56,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {steps.map((st, idx) => {
              const a = spring({
                frame: Math.max(0, frame - idx * Math.round(split * 0.28)),
                fps,
                config: { damping: 15, stiffness: 200 },
              });
              return (
                <div
                  key={st}
                  style={{
                    backgroundColor: 'rgba(13, 16, 23, 0.90)',
                    borderLeft: '12px solid #22C55E',
                    color: '#FFFFFF',
                    fontFamily: FONT_HEAD,
                    fontWeight: 800,
                    fontSize: 58,
                    padding: '20px 34px',
                    borderRadius: 18,
                    boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
                    transform: `translateX(${(1 - a) * -50}px)`,
                    opacity: a,
                  }}
                >
                  {st}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <Sequence from={split} layout="none">
          <KenBurnsPhoto src="v1/img/11.jpg" durationInFrames={dur - split} fromScale={1.0} toScale={1.1} />
          <ThreeTierCard
            pill="KẾT QUẢ AN TOÀN TUYỆT ĐỐI"
            pillBg="#16A34A"
            line1="SÁNG BÓNG NHƯ MỚI"
            line2="KHÔNG XƯỚC · KHÔNG BAY MÀU"
            line2Bg="#FFD633"
            top={175}
            line1Size={84}
            line2Size={62}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

// Scene 13: CTA (real HuyK workshop clip + Kéo vào pull into official Outro) (s14)
const SceneCTA: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  // Smooth Kéo vào zoom-in pull over last 14 frames (0.467s)
  const pullStart = Math.max(0, dur - 14);
  const pullScale = interpolate(frame, [pullStart, dur], [1.0, 1.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${pullScale})`, transformOrigin: '50% 48%' }}>
      <Sequence from={0} layout="none">
        <OffthreadVideo
          src={staticFile('v1/clips/huyk_wipe2.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 48%' }}
        />
      </Sequence>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 580,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.62), transparent)',
        }}
      />
      <ThreeTierCard
        pill="HỎI NHANH CÙNG HUYK"
        pillBg="#0D1017"
        pillColor="#FFD633"
        line1="BẠN ĐÃ TỪNG RỬA VÀNG"
        line2="BẰNG MUỐI CHƯA? COMMENT NHÉ!"
        line2Bg="#FFD633"
        top={175}
        line1Size={72}
        line2Size={58}
      />
    </AbsoluteFill>
  );
};

// Main Composition
export const HuyKVangMuoiV1: React.FC = () => {
  const s01 = seg('s01');
  const s02 = seg('s02');
  const s03 = seg('s03');
  const s04 = seg('s04');
  const s05 = seg('s05');
  const s06 = seg('s06');
  const s07 = seg('s07');
  const s08 = seg('s08');
  const s09 = seg('s09');
  const s10 = seg('s10');
  const s11 = seg('s11');
  const s12 = seg('s12');
  const s13 = seg('s13');
  const s14 = seg('s14');

  const d01 = s02.startFrame - THUMB_FRAMES;
  const d02 = s03.startFrame - s02.startFrame;
  const d03 = s04.startFrame - s03.startFrame;
  const d04 = s05.startFrame - s04.startFrame;
  const d05 = s06.startFrame - s05.startFrame;
  const d06 = s07.startFrame - s06.startFrame;
  const d0708 = s09.startFrame - s07.startFrame;
  const d09 = s10.startFrame - s09.startFrame;
  const d10 = s11.startFrame - s10.startFrame;
  const d11 = s12.startFrame - s11.startFrame;
  const d12 = s13.startFrame - s12.startFrame;
  const d13 = s14.startFrame - s13.startFrame;
  const d14 = BODY_FRAMES - s14.startFrame;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0D1017' }}>
      <FontLoader />
      {/* Master mixed audio (voice + ducked BGM + whoosh SFX + official Outro audio) */}
      <Audio src={staticFile('v1/audio/master_mix.wav')} />

      {/* Frames 0..1: Official 5-layer HuyK Thumbnail */}
      <Sequence from={0} durationInFrames={THUMB_FRAMES}>
        <HuyKVangMuoiV1Thumb />
      </Sequence>

      <Sequence from={THUMB_FRAMES} durationInFrames={d01}>
        <SceneHook1 dur={d01} />
      </Sequence>
      <Sequence from={s02.startFrame} durationInFrames={d02}>
        <SceneHook2 dur={d02} />
      </Sequence>
      <Sequence from={s03.startFrame} durationInFrames={d03}>
        <SceneDouyinTrend dur={d03} />
      </Sequence>
      <Sequence from={s04.startFrame} durationInFrames={d04}>
        <SceneDouyinComments dur={d04} />
      </Sequence>
      <Sequence from={s05.startFrame} durationInFrames={d05}>
        <SceneTruth1Chem dur={d05} />
      </Sequence>
      <Sequence from={s06.startFrame} durationInFrames={d06}>
        <SceneTruth1Mohs dur={d06} />
      </Sequence>
      <Sequence from={s07.startFrame} durationInFrames={d0708}>
        <SceneTruth2Silver dur={d0708} s08Offset={s08.startFrame - s07.startFrame} />
      </Sequence>
      <Sequence from={s09.startFrame} durationInFrames={d09}>
        <SceneSeparate dur={d09} />
      </Sequence>
      <Sequence from={s10.startFrame} durationInFrames={d10}>
        <SceneKaratIntro dur={d10} />
      </Sequence>
      <Sequence from={s11.startFrame} durationInFrames={d11}>
        <SceneKaratAlloys dur={d11} />
      </Sequence>
      <Sequence from={s12.startFrame} durationInFrames={d12}>
        <SceneSafeWash dur={d12} />
      </Sequence>
      <Sequence from={s13.startFrame} durationInFrames={d13}>
        <SceneStepsAndFinish dur={d13} />
      </Sequence>
      <Sequence from={s14.startFrame} durationInFrames={d14}>
        <SceneCTA dur={d14} />
      </Sequence>

      {/* Official Outro: E:\Outtro\0716 (1).mov (NO black fade-out) */}
      <Sequence from={BODY_FRAMES} durationInFrames={OUTRO_FRAMES} layout="none">
        <OffthreadVideo
          src={staticFile('v1/clips/outro.mp4')}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
