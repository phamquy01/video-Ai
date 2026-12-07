import React from 'react';
import { Img, staticFile } from 'remotion';

/**
 * Official 5-Layer HuyK Channel Thumbnail (SOP §6.6 & Skill A4 §4c):
 * 1. Seamless deep crimson-obsidian velvet continuation background (no duplicate ruby underneath)
 * 2. Complete blazing Burmese Pigeon-Blood Ruby ring positioned cleanly ABOVE HuyK's head with linear "Tách" feather mask
 * 3. HuyK cutout PNG from E:\Ảnh THUM OK\ (black shirt + goldsmith apron + hammer) strictly UNDER orange sidebar
 * 4. Official orange left sidebar "@ Huyk kim hoàn & đá quý" full 1080x1920 frame ABOVE HuyK
 * 5. Official UTM Bebas title in neon green #00FF18 with crisp black stroke, zero animation
 */
export const HuyKThumbnailStage: React.FC = () => {
  const fontUrl = staticFile('ruby-a2/fonts/UTM_Bebas.ttf');

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0C0607',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @font-face {
          font-family: 'UTM Bebas';
          src: url('${fontUrl}') format('truetype');
          font-weight: normal;
          font-style: normal;
        }
      `}</style>

      {/* LAYER 1: Seamless zoomed background continuation from ruby image's dark velvet corner (ZERO duplicate ruby!) */}
      <Img
        src={staticFile('ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '95% 95%',
          transform: 'scale(3.2)',
          transformOrigin: '95% 95%',
        }}
      />
      {/* Rich subtle crimson glow behind the top hero gemstone seamlessly fading into velvet below */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 60% 21%, rgba(185, 20, 40, 0.44) 0%, rgba(72, 10, 18, 0.34) 36%, rgba(14, 7, 8, 0.92) 76%)',
        }}
      />

      {/* LAYER 2: Complete Hero Burmese Pigeon-Blood Ruby Ring cleanly ABOVE HuyK's crown + linear "Tách" feather mask */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 160,
          width: 900,
          height: 760,
          overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
          maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
        }}
      >
        <Img
          src={staticFile('ruby-a2/imgs/wiki_02_carmen_lucia_ruby.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: '50% 42%',
            transform: 'scale(1.16)',
            filter: 'contrast(1.12) saturate(1.26) brightness(1.08)',
          }}
        />
      </div>

      {/* LAYER 3: Official HuyK Cutout PNG (Black shirt + brown apron + hammer, strictly UNDER orange sidebar) */}
      <Img
        src={staticFile('ruby-a2/thumb/huyk_cutout.png')}
        style={{
          position: 'absolute',
          left: 155,
          bottom: -130,
          width: 910,
          height: 'auto',
          objectFit: 'contain',
          zIndex: 10,
        }}
      />

      {/* LAYER 4: Official Orange Left Sidebar "@ Huyk kim hoàn & đá quý" (Full frame, strictly ABOVE HuyK) */}
      <Img
        src={staticFile('ruby-a2/thumb/orange_sidebar.png')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 20,
        }}
      />

      {/* LAYER 5: Official UTM Bebas Neon Green #00FF18 Title with Crisp Black Stroke (x=0.0926, y=-0.3646) */}
      <div
        style={{
          position: 'absolute',
          top: '61.5%',
          left: 205,
          right: 26,
          textAlign: 'center',
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'UTM Bebas', 'Roboto Condensed', sans-serif",
            fontSize: 162,
            lineHeight: 0.96,
            letterSpacing: '0.015em',
            color: '#00FF18',
            WebkitTextStroke: '18px #000000',
            paintOrder: 'stroke fill',
            textTransform: 'uppercase',
          }}
        >
          RUBY ĐẮT HƠN
        </div>
        <div
          style={{
            fontFamily: "'UTM Bebas', 'Roboto Condensed', sans-serif",
            fontSize: 162,
            lineHeight: 0.96,
            letterSpacing: '0.015em',
            color: '#00FF18',
            WebkitTextStroke: '18px #000000',
            paintOrder: 'stroke fill',
            textTransform: 'uppercase',
            marginTop: 4,
          }}
        >
          KIM CƯƠNG?
        </div>
      </div>
    </div>
  );
};
