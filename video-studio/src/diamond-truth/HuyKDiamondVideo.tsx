import React from 'react';
import {
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { GeoExplainerComposition } from '../skills/geo-map/GeoExplainerComposition';
import { ObsidianBeatRenderer } from '../skills/obsidian-debate/ObsidianBeatRenderer';
import { ObsidianDebateComposition } from '../skills/obsidian-debate/ObsidianDebateComposition';
import {
  MixedEditorialCaption,
  NumberedKicker,
} from '../skills/obsidian-debate/ObsidianPrimitives';
import type { MixedCaption, ObsidianBeat } from '../skills/obsidian-debate/types';
import { PodcastStackedComposition } from '../skills/podcast-typo/PodcastStackedComposition';
import { VoxCollageComposition } from '../skills/vox-collage/VoxCollageComposition';
import {
  ACT1A_OBSIDIAN_STORYBOARD,
  ACT2_GEO_STORYBOARD,
  ACT3B_VOX_STORYBOARD,
  ACT3D_VOX_STORYBOARD,
  ACT4_PODCAST_STORYBOARD,
  ACT5_CAPTIONS,
  ACT5_CLOSING_BEAT,
  DIAMOND_POLYGONS,
  SEG1A_FRAMES,
  SEG1B_BEAT,
  SEG1B_CAPTIONS,
  SEG1B_FRAMES,
  SEG2_FRAMES,
  SEG3A_CAPTIONS,
  SEG3A_FRAMES,
  SEG3B_FRAMES,
  SEG3C_CAPTIONS,
  SEG3C_FRAMES,
  SEG3D_FRAMES,
  SEG4_FRAMES,
  SEG5_FRAMES,
  SEG6_FRAMES,
} from './diamondData';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export interface RealHuyKEditorialStageProps {
  videoSrc: string;
  startFromFrame?: number;
  topBeat?: ObsidianBeat;
  kickerOnly?: { number: string; label: string };
  captions: MixedCaption[];
}

/**
 * Renders any real lip-synced HuyK segment muted cleanly beneath `voice_master_48k.wav`:
 * - When `topBeat` is supplied, opens a feathered dark top hood (`0..endSec`) with subtle
 *   downward video framing (`translateY(72px)`) so HuyK's crown never collides with the diagram,
 *   then smoothly glides to 0px when unveiling full-frame.
 * - When `kickerOnly` is supplied, keeps HuyK full-frame from frame 0 with a gentle push-in
 *   and displays the Champagne Gold numbered kicker inside the top safe dark bookshelf zone.
 */
const RealHuyKEditorialStage: React.FC<RealHuyKEditorialStageProps> = ({
  videoSrc,
  startFromFrame = 0,
  topBeat,
  kickerOnly,
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / fps;
  const progress = clamp(frame / Math.max(1, durationInFrames), 0, 1);

  let hoodOpacity = 0;
  if (topBeat) {
    const fadeIn = clamp(timeSec / 0.22, 0, 1);
    const fadeOut = clamp((topBeat.endSec + 0.25 - timeSec) / 0.4, 0, 1);
    hoodOpacity = Math.min(fadeIn, fadeOut);
  }

  const videoShiftPx = hoodOpacity * 72;
  const pushScale = kickerOnly ? 1.0 + progress * 0.045 : 1.0 + (1 - hoodOpacity) * 0.025;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0B0D12',
        overflow: 'hidden',
      }}
    >
      {/* Muted real lip-synced video; `voice_master_48k.wav` provides continuous synced audio */}
      <OffthreadVideo
        src={staticFile(videoSrc)}
        startFrom={startFromFrame}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateY(${videoShiftPx.toFixed(1)}px) scale(${pushScale.toFixed(4)})`,
          transformOrigin: '50% 45%',
        }}
      />

      {/* Feathered upper obsidian hood while `topBeat` is active */}
      {topBeat && hoodOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            opacity: hoodOpacity,
            pointerEvents: 'none',
            background:
              'linear-gradient(to bottom, #0B0D12 0%, rgba(11, 13, 18, 0.96) 54%, rgba(11, 13, 18, 0.72) 76%, rgba(11, 13, 18, 0) 100%)',
          }}
        />
      )}

      {/* Subtle top scrim for full-screen kicker legibility */}
      {kickerOnly && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '28%',
            pointerEvents: 'none',
            background:
              'linear-gradient(to bottom, rgba(11, 13, 18, 0.72) 0%, rgba(11, 13, 18, 0.28) 62%, rgba(11, 13, 18, 0) 100%)',
          }}
        />
      )}

      {/* Subtle bottom chest vignette keeping Gold Serif / White Sans captions crisp */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '36%',
          pointerEvents: 'none',
          background:
            'linear-gradient(to top, rgba(10, 10, 14, 0.72) 0%, rgba(10, 10, 14, 0.35) 55%, rgba(10, 10, 14, 0) 100%)',
        }}
      />

      {/* Top editorial beat diagram (Segments 1B & 5) */}
      {topBeat && timeSec <= topBeat.endSec && (
        <ObsidianBeatRenderer beat={topBeat} timeSec={timeSec} />
      )}

      {/* Lightweight Champagne Gold numbered kicker inside safe shelf area (Segments 3A & 3C) */}
      {kickerOnly && (
        <div
          style={{
            position: 'absolute',
            top: '16%',
            left: '8%',
            right: '15%',
            zIndex: 45,
            pointerEvents: 'none',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)',
          }}
        >
          <NumberedKicker beatNumber={kickerOnly.number} kickerLabel={kickerOnly.label} />
        </div>
      )}

      {/* Signature ALL-CAPS Sans + Italic Champagne Gold Serif captions */}
      <MixedEditorialCaption captions={captions} timeSec={timeSec} />
    </div>
  );
};

export const HuyKDiamondVideo: React.FC = () => {
  const seg1aFrom = 0;
  const seg1bFrom = seg1aFrom + SEG1A_FRAMES; // 112 (3.733s)
  const seg2From = seg1bFrom + SEG1B_FRAMES; // 256 (8.533s)
  const seg3aFrom = seg2From + SEG2_FRAMES; // 751 (25.033s)
  const seg3bFrom = seg3aFrom + SEG3A_FRAMES; // 889 (29.633s)
  const seg3cFrom = seg3bFrom + SEG3B_FRAMES; // 1203 (40.100s)
  const seg3dFrom = seg3cFrom + SEG3C_FRAMES; // 1327 (44.233s)
  const seg4From = seg3dFrom + SEG3D_FRAMES; // 1569 (52.300s)
  const seg5From = seg4From + SEG4_FRAMES; // 1917 (63.900s)
  const seg6From = seg5From + SEG5_FRAMES; // 2181 (72.700s)

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0B0D12',
        overflow: 'hidden',
      }}
    >
      {/* Continuous 72.70s Voiceover + Embedded BGM (stops cleanly at Outro frame 0 = 2181) */}
      <Sequence from={0} durationInFrames={seg6From}>
        <Audio src={staticFile('diamond-video/voice_master_48k.wav')} volume={1} />
      </Sequence>

      {/* SEG 1A (0.000s - 3.733s): Obsidian Editorial Hook */}
      <Sequence from={seg1aFrom} durationInFrames={SEG1A_FRAMES}>
        <ObsidianDebateComposition storyboard={ACT1A_OBSIDIAN_STORYBOARD} />
      </Sequence>

      {/* SEG 1B (3.733s - 8.533s): Real HuyK #1 (1130(5) Part A f0..144) + Beat 02 2026->1800 */}
      <Sequence from={seg1bFrom} durationInFrames={SEG1B_FRAMES}>
        <RealHuyKEditorialStage
          videoSrc="diamond-video/huyk_mid1_1130_5.mp4"
          startFromFrame={0}
          topBeat={SEG1B_BEAT}
          captions={SEG1B_CAPTIONS}
        />
      </Sequence>
      <Sequence from={seg1bFrom} durationInFrames={45}>
        <Audio src={staticFile('diamond-video/obsidian-sfx/silky_whoosh.wav')} volume={0.1} />
      </Sequence>

      {/* SEG 2 (8.533s - 25.033s): Satellite Geo-Map (India & Brazil -> Kimberley, South Africa) */}
      <Sequence from={seg2From} durationInFrames={SEG2_FRAMES}>
        <GeoExplainerComposition
          storyboard={ACT2_GEO_STORYBOARD}
          polygonGeoJson={DIAMOND_POLYGONS}
        />
      </Sequence>

      {/* SEG 3A (25.033s - 29.633s): Real HuyK #2 (1130(5) Part B f145..283) — Paradox Question */}
      <Sequence from={seg3aFrom} durationInFrames={SEG3A_FRAMES}>
        <RealHuyKEditorialStage
          videoSrc="diamond-video/huyk_mid1_1130_5.mp4"
          startFromFrame={145}
          kickerOnly={{ number: '03', label: 'NGHỊCH LÝ CUNG CẦU' }}
          captions={SEG3A_CAPTIONS}
        />
      </Sequence>
      <Sequence from={seg3aFrom} durationInFrames={45}>
        <Audio src={staticFile('diamond-video/obsidian-sfx/silky_whoosh.wav')} volume={0.1} />
      </Sequence>

      {/* SEG 3B (29.633s - 40.100s): Vox Investigative Part A (De Beers + ĐỘC QUYỀN Stamp) */}
      <Sequence from={seg3bFrom} durationInFrames={SEG3B_FRAMES}>
        <VoxCollageComposition storyboard={ACT3B_VOX_STORYBOARD} />
      </Sequence>

      {/* SEG 3C (40.100s - 44.233s): Real HuyK #3 (1130(6) Full f0..124) — Marketing Twist */}
      <Sequence from={seg3cFrom} durationInFrames={SEG3C_FRAMES}>
        <RealHuyKEditorialStage
          videoSrc="diamond-video/huyk_mid2_1130_6.mp4"
          startFromFrame={0}
          kickerOnly={{ number: '04', label: 'NƯỚC ĐI THIÊN TÀI' }}
          captions={SEG3C_CAPTIONS}
        />
      </Sequence>
      <Sequence from={seg3cFrom} durationInFrames={45}>
        <Audio src={staticFile('diamond-video/obsidian-sfx/node_ping.wav')} volume={0.1} />
      </Sequence>

      {/* SEG 3D (44.233s - 52.300s): Vox Investigative Part B (Phim/PR Collage + Newspaper 1947) */}
      <Sequence from={seg3dFrom} durationInFrames={SEG3D_FRAMES}>
        <VoxCollageComposition storyboard={ACT3D_VOX_STORYBOARD} />
      </Sequence>

      {/* SEG 4 (52.300s - 63.900s): Podcast Lowercase Stacked Typo + Diamond B-Roll Dissolves */}
      <Sequence from={seg4From} durationInFrames={SEG4_FRAMES}>
        <PodcastStackedComposition storyboard={ACT4_PODCAST_STORYBOARD} />
      </Sequence>

      {/* SEG 5 (63.900s - 72.700s): Real HuyK #4 (1130(4) Full f0..264) + Beat 05 -> Fullscreen CTA */}
      <Sequence from={seg5From} durationInFrames={SEG5_FRAMES}>
        <RealHuyKEditorialStage
          videoSrc="diamond-video/huyk_closing_1130.mp4"
          startFromFrame={0}
          topBeat={ACT5_CLOSING_BEAT}
          captions={ACT5_CAPTIONS}
        />
      </Sequence>
      <Sequence from={seg5From} durationInFrames={45}>
        <Audio src={staticFile('diamond-video/obsidian-sfx/silky_whoosh.wav')} volume={0.1} />
      </Sequence>

      {/* SEG 6 (72.700s - 75.200s): SOP §8 Channel Signature Outro (Hard Stop + Boing + Real HuyK) */}
      <Sequence from={seg6From} durationInFrames={SEG6_FRAMES}>
        <OffthreadVideo
          src={staticFile('outro/signature_outro_real_huyk.mp4')}
          volume={1}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Sequence>
    </div>
  );
};
