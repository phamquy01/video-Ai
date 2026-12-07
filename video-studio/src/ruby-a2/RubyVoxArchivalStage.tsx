import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ArchivalPaperBackdrop,
  FONT_CONDENSED,
  FONT_SANS,
  FONT_SERIF,
  HalftoneAndCompass,
  MastheadHeader,
  VOX_COLORS,
} from '../skills/vox-collage/PaperCollagePrimitives';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

/**
 * Full-Color Archival Vox Stage for SEQ 4 (16.77s - 20.83s):
 * - Scene A (0.00s - 1.50s): "$30 TRIỆU USD — LẬP KỶ LỤC THẾ GIỚI" with FULL-COLOR glowing crimson Ruby photo!
 * - Scene B (1.50s - 4.07s): "~800 TỶ ĐỒNG" with crimson KỶ LỤC rubber stamp & full-color Ruby plate!
 */
export const RubyVoxRecordStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const isSecond = timeSec >= 1.5;
  const elapsed = isSecond ? timeSec - 1.5 : timeSec;
  const localFrame = Math.round(elapsed * fps);
  const pop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 175, mass: 0.75 } });

  const stampElapsed = Math.max(0, elapsed - 0.32);
  const stampScale = elapsed < 0.32 ? 0 : 1.38 - 0.38 * easeOutCubic(stampElapsed / 0.22);
  const stampOpacity = elapsed < 0.32 ? 0 : clamp(stampElapsed / 0.14, 0, 1);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <ArchivalPaperBackdrop />
      <MastheadHeader
        masthead={{
          left: 'HUYK · VIỄN CHÍ BẢO',
          center: 'KỶ LỤC ĐÁ QUÝ',
          right: 'GENEVA · 2015',
        }}
      />

      {!isSecond ? (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <HalftoneAndCompass showCompass={false} centerY={1060} />

          {/* Huge Bold Record Stat Header */}
          <div
            style={{
              position: 'absolute',
              top: '18.5%',
              left: '5%',
              right: '5%',
              textAlign: 'center',
              transform: `scale(${(0.88 + 0.12 * pop).toFixed(4)})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 78,
                lineHeight: 0.96,
                color: VOX_COLORS.ink,
                letterSpacing: '0.01em',
              }}
            >
              LẬP KỶ LỤC THẾ GIỚI
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 152,
                lineHeight: 0.94,
                color: '#B91C1C',
              }}
            >
              $30 TRIỆU
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 44,
                color: '#7C2D12',
                letterSpacing: '0.04em',
              }}
            >
              SUNRISE RUBY · 25 CARAT · SOTHEBY&apos;S GENEVA
            </div>
          </div>

          {/* Full-Color Crimson Ruby Archival Photo Plate (NEVER Grayscale!) */}
          <div
            style={{
              position: 'absolute',
              top: '45%',
              left: '50%',
              transform: `translateX(-50%) scale(${(0.88 + 0.12 * pop).toFixed(4)})`,
            }}
          >
            <div
              style={{
                width: 560,
                height: 560,
                borderRadius: '50%',
                backgroundColor: '#B91C1C',
                position: 'absolute',
                top: -32,
                left: '50%',
                transform: 'translateX(-50%)',
                opacity: 0.92,
              }}
            />
            <div
              style={{
                position: 'relative',
                width: 490,
                height: 490,
                padding: 16,
                backgroundColor: '#FFFDF8',
                border: '4px solid #1B1917',
                boxShadow: '0 22px 46px rgba(0,0,0,0.34)',
                transform: 'rotate(-1.5deg)',
              }}
            >
              <Img
                src={staticFile('ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'contrast(1.12) saturate(1.24)',
                }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <HalftoneAndCompass showCompass={false} centerY={1080} />

          {/* Tilted Crimson Rubber Stamp */}
          <div
            style={{
              position: 'absolute',
              top: '16.5%',
              right: '9%',
              border: '5px solid #B91C1C',
              padding: '8px 24px',
              fontFamily: FONT_CONDENSED,
              fontWeight: 800,
              fontSize: 44,
              letterSpacing: '0.04em',
              color: '#B91C1C',
              backgroundColor: 'rgba(234,228,215,0.92)',
              opacity: stampOpacity,
              transform: `rotate(-8deg) scale(${stampScale.toFixed(4)})`,
              zIndex: 20,
            }}
          >
            KỶ LỤC THẾ GIỚI
          </div>

          {/* Main ~800 Tỷ Đồng Lockup */}
          <div
            style={{
              position: 'absolute',
              top: '22.5%',
              left: '6%',
              right: '6%',
              textAlign: 'center',
              transform: `scale(${(0.90 + 0.10 * pop).toFixed(4)})`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 138,
                lineHeight: 0.96,
                color: '#1B1917',
                borderBottom: '3px solid #1B1917',
                paddingBottom: 14,
              }}
            >
              ~800 TỶ ĐỒNG
            </div>
            <div
              style={{
                marginTop: 14,
                paddingBottom: 14,
                borderBottom: '3px solid #1B1917',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 44,
                color: '#B91C1C',
              }}
            >
              CHỈ CHO MỘT VIÊN RUBY 25 CARAT
            </div>
          </div>

          {/* Full-Color Crimson Ruby Framed Cutout with Crisp Tag Badges */}
          <div
            style={{
              position: 'absolute',
              top: '46.5%',
              left: '50%',
              transform: `translateX(-50%) scale(${(0.88 + 0.12 * pop).toFixed(4)})`,
            }}
          >
            <div
              style={{
                width: 560,
                height: 560,
                borderRadius: '50%',
                backgroundColor: '#B91C1C',
                position: 'absolute',
                top: -24,
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            />
            <div
              style={{
                position: 'relative',
                width: 490,
                height: 490,
                padding: 16,
                backgroundColor: '#FFFDF8',
                border: '4px solid #1B1917',
                boxShadow: '0 22px 48px rgba(0,0,0,0.34)',
                transform: 'rotate(1.5deg)',
              }}
            >
              <Img
                src={staticFile('ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'contrast(1.12) saturate(1.24)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -22,
                  left: -20,
                  display: 'flex',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    backgroundColor: '#1B1917',
                    color: '#FFD700',
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 38,
                    padding: '8px 20px',
                    border: '2px solid #FFD700',
                  }}
                >
                  25 CARAT
                </div>
                <div
                  style={{
                    backgroundColor: '#B91C1C',
                    color: '#FFFFFF',
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 38,
                    padding: '8px 20px',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  ~$30M USD
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Clean Archival Vox Stage for SEQ 11 (58.47s - 64.43s):
 * - Scene A (0.00s - 3.42s): Authentic Torn Newspaper Clipping with REAL Diamond Vault Photo ("DE BEERS ÔM HÀNG ĐỂ LÀM GIÁ KIM CƯƠNG")
 * - Scene B (3.42s - 5.96s): Spacious Zero-Overlap Bar Chart ("NGUỒN CUNG TỰ NHIÊN — RUBY KHÔNG CÒN GÌ ĐỂ ÔM")
 */
export const RubyVoxDeBeersStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const isBars = timeSec >= 3.42;
  const elapsed = isBars ? timeSec - 3.42 : timeSec;
  const localFrame = Math.round(elapsed * fps);
  const pop = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 170 } });

  const bar1Grow = easeOutCubic((elapsed - 0.1) / 0.55);
  const bar2Grow = easeOutCubic((elapsed - 0.35) / 0.55);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <ArchivalPaperBackdrop />
      <MastheadHeader
        masthead={{
          left: 'HUYK · VIỄN CHÍ BẢO',
          center: 'SỰ THẬT THỊ TRƯỜNG',
          right: 'CUNG & CẦU',
        }}
      />

      {!isBars ? (
        <div
          style={{
            position: 'absolute',
            top: '18.5%',
            left: '6%',
            right: '6%',
            transform: `scale(${(0.92 + 0.08 * pop).toFixed(4)}) rotate(-0.8deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#F5EFE2',
              border: '3px solid #1B1917',
              boxShadow: '0 26px 60px rgba(0,0,0,0.28)',
              padding: '34px 40px 38px',
            }}
          >
            {/* Newspaper Masthead */}
            <div
              style={{
                borderBottom: '4px double #1B1917',
                paddingBottom: 14,
                textAlign: 'center',
                fontFamily: FONT_SERIF,
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: '0.06em',
                color: '#1B1917',
              }}
            >
              THE GEMSTONE CHRONICLE
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0 18px',
                borderBottom: '2px solid #1B1917',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 28,
                color: '#57534E',
                letterSpacing: '0.06em',
              }}
            >
              <span>PHÂN TÍCH THỊ TRƯỜNG</span>
              <span>ĐỘC QUYỀN KIM CƯƠNG</span>
            </div>

            {/* Bold Newspaper Headline */}
            <div
              style={{
                marginTop: 22,
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 66,
                lineHeight: 1.02,
                color: '#1B1917',
                textTransform: 'uppercase',
              }}
            >
              DE BEERS ÔM HÀNG ĐỂ LÀM GIÁ KIM CƯƠNG
            </div>

            {/* AUTHENTIC Archival Kimberley De Beers Diamond Mine Photo (Brand-New, Zero Recycled Stock!) */}
            <div
              style={{
                marginTop: 24,
                width: '100%',
                height: 440,
                overflow: 'hidden',
                border: '3px solid #1B1917',
                position: 'relative',
              }}
            >
              <Img
                src={staticFile('ruby-a2/fresh_diamonds/d_debeers_rough_1.jpg')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 48%',
                  transform: `scale(${(1.03 + 0.09 * clamp(elapsed / 3.4, 0, 1)).toFixed(4)})`,
                  filter: 'contrast(1.12) sepia(0.18)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 14,
                  backgroundColor: 'rgba(185, 28, 28, 0.94)',
                  color: '#FFFFFF',
                  fontFamily: FONT_CONDENSED,
                  fontWeight: 800,
                  fontSize: 34,
                  padding: '8px 20px',
                }}
              >
                KIỂM SOÁT NGUỒN CUNG
              </div>
            </div>

            {/* High-Contrast Readable Editorial Columns */}
            <div
              style={{
                marginTop: 24,
                display: 'flex',
                gap: 28,
                borderTop: '2px solid #1B1917',
                paddingTop: 20,
              }}
            >
              <div
                style={{
                  flex: 1,
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 30,
                  lineHeight: 1.32,
                  color: '#1B1917',
                }}
              >
                Tích trữ kho kim cương quy mô lớn để tạo khan hiếm nhân tạo.
              </div>
              <div
                style={{
                  width: 2,
                  backgroundColor: 'rgba(27,25,23,0.35)',
                }}
              />
              <div
                style={{
                  flex: 1,
                  fontFamily: FONT_SANS,
                  fontWeight: 700,
                  fontSize: 30,
                  lineHeight: 1.32,
                  color: '#B91C1C',
                }}
              >
                Trữ lượng khai thác công nghiệp nhiều hơn Ruby gấp nhiều lần.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {/* Spacious Header Block (Top 17% - 31%) */}
          <div
            style={{
              position: 'absolute',
              top: '17.5%',
              left: '6%',
              right: '6%',
              textAlign: 'center',
              opacity: pop,
              transform: `translateY(${interpolate(pop, [0, 1], [16, 0]).toFixed(1)}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 96,
                lineHeight: 0.96,
                color: '#B91C1C',
              }}
            >
              NGUỒN CUNG TỰ NHIÊN
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'inline-block',
                padding: '10px 28px',
                backgroundColor: '#1B1917',
                color: '#FFD700',
                fontFamily: FONT_CONDENSED,
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: '0.03em',
              }}
            >
              RUBY KHÔNG CÒN GÌ ĐỂ ÔM
            </div>
          </div>

          {/* Spacious Zero-Overlap Bar Chart Area (Top 36% - 75%) */}
          <div
            style={{
              position: 'absolute',
              top: '36%',
              left: '8%',
              right: '8%',
              height: 680,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
          >
            {/* Axis + Bars */}
            <div
              style={{
                height: 520,
                borderLeft: '5px solid #1B1917',
                borderBottom: '5px solid #1B1917',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                padding: '0 44px',
              }}
            >
              {/* Bar 1: Kim Cương (De Beers) */}
              <div style={{ width: 320, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 46,
                    color: '#1E293B',
                    marginBottom: 12,
                    opacity: bar1Grow,
                  }}
                >
                  KHO KHỔNG LỒ
                </div>
                <div
                  style={{
                    width: 240,
                    height: Math.round(390 * bar1Grow),
                    backgroundColor: '#334155',
                    border: '3px solid #1B1917',
                    borderBottom: 'none',
                    boxShadow: '10px 0 24px rgba(0,0,0,0.14)',
                  }}
                />
              </div>

              {/* Bar 2: Ruby Đạt Chuẩn */}
              <div style={{ width: 320, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 46,
                    color: '#B91C1C',
                    marginBottom: 12,
                    textAlign: 'center',
                    opacity: bar2Grow,
                  }}
                >
                  VÀI VIÊN / NĂM
                </div>
                <div
                  style={{
                    width: 240,
                    height: Math.max(24, Math.round(74 * bar2Grow)),
                    backgroundColor: '#DC2626',
                    border: '3px solid #1B1917',
                    borderBottom: 'none',
                    boxShadow: '10px 0 24px rgba(220,38,38,0.28)',
                  }}
                />
              </div>
            </div>

            {/* Clean Separated Labels Underneath Axis (ZERO Collision!) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                padding: '22px 44px 0',
              }}
            >
              <div style={{ width: 320, textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 48,
                    color: '#1B1917',
                  }}
                >
                  KIM CƯƠNG
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontWeight: 700,
                    fontSize: 30,
                    color: '#475569',
                    marginTop: 4,
                  }}
                >
                  De Beers ôm kho
                </div>
              </div>

              <div style={{ width: 320, textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: FONT_CONDENSED,
                    fontWeight: 800,
                    fontSize: 48,
                    color: '#B91C1C',
                  }}
                >
                  RUBY ĐẠT CHUẨN
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontWeight: 700,
                    fontSize: 30,
                    color: '#991B1B',
                    marginTop: 4,
                  }}
                >
                  Cạn kiệt tự nhiên
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
