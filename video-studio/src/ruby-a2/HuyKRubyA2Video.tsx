import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import React from 'react';
import { Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import jadePolygonsRaw from '../jade-stars/jade-polygons.json';
import { GeoExplainerComposition } from '../skills/geo-map/GeoExplainerComposition';
import type { GeoStoryboard, PolygonGeoJsonMap } from '../skills/geo-map/types';
import { HuyKThumbnailStage } from './HuyKThumbnailStage';
import { RubyCinemaStage, RubyVsDiamondChoiceStage } from './RubyCinemaStage';
import { RubyVoxDeBeersStage, RubyVoxRecordStage } from './RubyVoxArchivalStage';
import rubyGeoStoryboardRaw from './rubyGeoStoryboard.json';
import {
  RUBY_MAIN_BODY_FRAMES,
  RUBY_MASTER_AUDIO,
  RUBY_OUTRO_DUR,
  RUBY_OUTRO_VIDEO,
  RUBY_OUTRO_WHOOSH_SFX,
  RUBY_THUMB_FRAMES,
  SEQ0_THUMB_DUR,
  SEQ0_THUMB_FROM,
  SEQ10_POWER_DUR,
  SEQ10_POWER_FROM,
  SEQ11_VOX_DEBEERS_DUR,
  SEQ11_VOX_DEBEERS_FROM,
  SEQ12_CHOICE_CTA_DUR,
  SEQ12_CHOICE_CTA_FROM,
  SEQ13_OUTRO_FROM,
  SEQ1_HOOK_DUR,
  SEQ1_HOOK_FROM,
  SEQ2_REVEAL_DUR,
  SEQ2_REVEAL_FROM,
  SEQ3_SUNRISE_DUR,
  SEQ3_SUNRISE_FROM,
  SEQ4_VOX_RECORD_DUR,
  SEQ4_VOX_RECORD_FROM,
  SEQ5_FINGERTIP_DUR,
  SEQ5_FINGERTIP_FROM,
  SEQ6_COLOR_DUR,
  SEQ6_COLOR_FROM,
  SEQ7_GEO_MYANMAR_DUR,
  SEQ7_GEO_MYANMAR_FROM,
  SEQ8_SCARCITY_DUR,
  SEQ8_SCARCITY_FROM,
  SEQ9_COUNTERFEIT_DUR,
  SEQ9_COUNTERFEIT_FROM,
  seq10PowerHeadlines,
  seq10PowerShots,
  seq1HookHeadlines,
  seq1HookShots,
  seq2RevealHeadlines,
  seq2RevealShots,
  seq3SunriseHeadlines,
  seq3SunriseShots,
  seq5FingertipHeadlines,
  seq5FingertipShots,
  seq6ColorHeadlines,
  seq6ColorShots,
  seq8ScarcityHeadlines,
  seq8ScarcityShots,
  seq9CounterfeitHeadlines,
  seq9CounterfeitShots,
} from './rubyA2Data';

const rubyGeoStoryboard = rubyGeoStoryboardRaw as unknown as GeoStoryboard;
const myanmarPolygons = jadePolygonsRaw as unknown as PolygonGeoJsonMap;

/**
 * Official HuyK Outro (E:\Outtro\0716 (1).mov, 2.233s = 67 frames) with smooth "Kéo vào" settle-in (7 frames)
 * and original clean audio (volume 1.0, NO cartoon boing whistle, NO black fade-out).
 */
const OfficialHuyKOutroStage: React.FC = () => {
  const frame = useCurrentFrame();
  const settleScale = interpolate(frame, [0, 7], [1.18, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0E0C0B',
        overflow: 'hidden',
      }}
    >
      <OffthreadVideo
        src={staticFile(RUBY_OUTRO_VIDEO)}
        volume={1.0}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: settleScale > 1.001 ? `scale(${settleScale.toFixed(4)})` : undefined,
        }}
      />
    </div>
  );
};

/**
 * HuyK Viễn Chí Bảo — Ruby Đắt Hơn Kim Cương (v2 — Official Thumbnail + Official Outro 0716 + 100% Fresh Diamond Visuals)
 * Total: 2169 frames @ 30fps = 72.30s
 */
export const HuyKRubyA2Video: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0E0C0B',
        overflow: 'hidden',
      }}
    >
      {/* Master 48kHz audio track starts cleanly right after the 2-frame Thumbnail (frame 2) and Hard-Stops at frame 2102 */}
      <Sequence from={RUBY_THUMB_FRAMES} durationInFrames={RUBY_MAIN_BODY_FRAMES}>
        <Audio src={staticFile(RUBY_MASTER_AUDIO)} volume={1.0} />
      </Sequence>

      {/* Official Outro transition Whoosh at `outro - 0.233s` (frame 2102 - 7 = 2095, SOP §6.6 & A4 §4c) */}
      <Sequence from={SEQ13_OUTRO_FROM - 7} durationInFrames={20}>
        <Audio src={staticFile(RUBY_OUTRO_WHOOSH_SFX)} volume={0.62} />
      </Sequence>

      {/* SEQ 0 (frames 0..2 | 0.000s - 0.067s): Official 5-Layer HuyK Thumbnail (UTM Bebas #00FF18 + Orange Sidebar + HuyK Cutout) */}
      <Sequence from={SEQ0_THUMB_FROM} durationInFrames={SEQ0_THUMB_DUR}>
        <HuyKThumbnailStage />
      </Sequence>

      {/* SEQ 1 (0.067s - 6.567s): Brand-New 6ct Brilliant Diamond + Royal Sapphire/Diamond Necklace -> HuyK Tells You */}
      <Sequence from={SEQ1_HOOK_FROM} durationInFrames={SEQ1_HOOK_DUR}>
        <RubyCinemaStage shots={seq1HookShots} headlines={seq1HookHeadlines} />
      </Sequence>

      {/* SEQ 2 (6.567s - 12.567s): The Answer Is Ruby — Burmese Pigeon-Blood > Diamond */}
      <Sequence from={SEQ2_REVEAL_FROM} durationInFrames={SEQ2_REVEAL_DUR}>
        <RubyCinemaStage shots={seq2RevealShots} headlines={seq2RevealHeadlines} />
      </Sequence>

      {/* SEQ 3 (12.567s - 16.833s): Sunrise Ruby 25ct -> >$30M Sotheby's Geneva */}
      <Sequence from={SEQ3_SUNRISE_FROM} durationInFrames={SEQ3_SUNRISE_DUR}>
        <RubyCinemaStage shots={seq3SunriseShots} headlines={seq3SunriseHeadlines} />
      </Sequence>

      {/* SEQ 4 (16.833s - 20.900s): Full-Color Archival Vox — World Record $30M = ~800 Tỷ Đồng */}
      <Sequence from={SEQ4_VOX_RECORD_FROM} durationInFrames={SEQ4_VOX_RECORD_DUR}>
        <RubyVoxRecordStage />
      </Sequence>

      {/* SEQ 5 (20.900s - 25.467s): Fingertip-Sized Ruby (~800 Tỷ) -> 3 Core Reasons */}
      <Sequence from={SEQ5_FINGERTIP_FROM} durationInFrames={SEQ5_FINGERTIP_DUR}>
        <RubyCinemaStage shots={seq5FingertipShots} headlines={seq5FingertipHeadlines} />
      </Sequence>

      {/* SEQ 6 (25.467s - 32.200s): Reason 01 — Pigeon-Blood Color & Natural Red Scarcity */}
      <Sequence from={SEQ6_COLOR_FROM} durationInFrames={SEQ6_COLOR_DUR}>
        <RubyCinemaStage shots={seq6ColorShots} headlines={seq6ColorHeadlines} />
      </Sequence>

      {/* SEQ 7 (32.200s - 36.267s): Reason 02 — Live Satellite Geo-Map Zoom into Myanmar Mogok */}
      <Sequence from={SEQ7_GEO_MYANMAR_FROM} durationInFrames={SEQ7_GEO_MYANMAR_DUR}>
        <GeoExplainerComposition
          storyboard={rubyGeoStoryboard}
          polygonGeoJson={myanmarPolygons}
          usePreMixedAudio
        />
      </Sequence>

      {/* SEQ 8 (36.267s - 40.100s): Real Mogok Mine Shaft & Myanmar Hillside — Supply < Demand */}
      <Sequence from={SEQ8_SCARCITY_FROM} durationInFrames={SEQ8_SCARCITY_DUR}>
        <RubyCinemaStage shots={seq8ScarcityShots} headlines={seq8ScarcityHeadlines} />
      </Sequence>

      {/* SEQ 9 (40.100s - 51.667s): Counterfeit Warning — Dyed, Heat-Treated, Swiss GRS Report & Loupe */}
      <Sequence from={SEQ9_COUNTERFEIT_FROM} durationInFrames={SEQ9_COUNTERFEIT_DUR}>
        <RubyCinemaStage shots={seq9CounterfeitShots} headlines={seq9CounterfeitHeadlines} />
      </Sequence>

      {/* SEQ 10 (51.667s - 58.533s): Reason 03 — Thousands of Years of Royal Power & Sovereignty */}
      <Sequence from={SEQ10_POWER_FROM} durationInFrames={SEQ10_POWER_DUR}>
        <RubyCinemaStage shots={seq10PowerShots} headlines={seq10PowerHeadlines} />
      </Sequence>

      {/* SEQ 11 (58.533s - 64.500s): Archival Vox — Authentic Kimberley De Beers Hoarding vs Exhausted Ruby Supply */}
      <Sequence from={SEQ11_VOX_DEBEERS_FROM} durationInFrames={SEQ11_VOX_DEBEERS_DUR}>
        <RubyVoxDeBeersStage />
      </Sequence>

      {/* SEQ 12 (64.500s - 70.067s): Dramatic Split-Stage Choice CTA ($30M: Ruby vs Brand-New Diamond Sea!) */}
      <Sequence from={SEQ12_CHOICE_CTA_FROM} durationInFrames={SEQ12_CHOICE_CTA_DUR}>
        <RubyVsDiamondChoiceStage
          rubyVideoSrc="ruby-a2/vids/vid_16_ruby_choice_left.mp4"
          diamondImageSrc="ruby-a2/fresh_diamonds/direct_d_1.jpg"
        />
      </Sequence>

      {/* SEQ 13 (70.067s - 72.300s): Official HuyK Outro E:\Outtro\0716 (1).mov ("Kéo vào" + Whoosh + Clean Audio 1.0) */}
      <Sequence from={SEQ13_OUTRO_FROM} durationInFrames={RUBY_OUTRO_DUR}>
        <OfficialHuyKOutroStage />
      </Sequence>
    </div>
  );
};
