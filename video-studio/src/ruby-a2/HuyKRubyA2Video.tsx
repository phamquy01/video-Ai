import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import jadePolygonsRaw from '../jade-stars/jade-polygons.json';
import { GeoExplainerComposition } from '../skills/geo-map/GeoExplainerComposition';
import type { GeoStoryboard, PolygonGeoJsonMap } from '../skills/geo-map/types';
import { RubyCinemaStage, RubyVsDiamondChoiceStage } from './RubyCinemaStage';
import { RubyVoxDeBeersStage, RubyVoxRecordStage } from './RubyVoxArchivalStage';
import rubyGeoStoryboardRaw from './rubyGeoStoryboard.json';
import {
  RUBY_BOING_SFX,
  RUBY_MAIN_BODY_FRAMES,
  RUBY_MASTER_AUDIO,
  RUBY_OUTRO_DUR,
  RUBY_OUTRO_VIDEO,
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
 * HuyK Viễn Chí Bảo — Ruby Đắt Hơn Kim Cương (Multi-Skill A2 Documentary, 2175 frames @ 30fps = 72.50s)
 * Integrates:
 * - RubyCinemaStage (vivid live Ruby/Myanmar/Heat-Treatment footage + museum photography + bold mobile-first 80-108px headlines)
 * - VoxCollageComposition (Sunrise Ruby $30M / ~800 Tỷ World Record & De Beers vs Ruby Supply comparison)
 * - GeoExplainerComposition (Live Web Mercator satellite map zooming into Myanmar Mogok ruby mines)
 * - Authentic Swiss GRS Gemstone Report Dossier Card
 * - RubyVsDiamondChoiceStage ($30M symmetric interactive choice CTA)
 * - Official HuyK Signature Outro (2.50s) with Hard Music Stop + Boing SFX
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
      {/* Master 48kHz audio track (Voice -14 LUFS + Audible Balanced Cinematic BGM + Synced Micro-SFX)
          Hard Music Stop right at frame 2100 before official Signature Outro */}
      <Sequence from={0} durationInFrames={RUBY_MAIN_BODY_FRAMES}>
        <Audio src={staticFile(RUBY_MASTER_AUDIO)} volume={1.0} />
      </Sequence>

      {/* SEQ 1 (0.00s - 6.50s): Diamond Myth Hook -> Mystery -> HuyK Tells You */}
      <Sequence from={SEQ1_HOOK_FROM} durationInFrames={SEQ1_HOOK_DUR}>
        <RubyCinemaStage shots={seq1HookShots} headlines={seq1HookHeadlines} />
      </Sequence>

      {/* SEQ 2 (6.50s - 12.50s): The Answer Is Ruby — Burmese Pigeon-Blood > Diamond */}
      <Sequence from={SEQ2_REVEAL_FROM} durationInFrames={SEQ2_REVEAL_DUR}>
        <RubyCinemaStage shots={seq2RevealShots} headlines={seq2RevealHeadlines} />
      </Sequence>

      {/* SEQ 3 (12.50s - 16.77s): Sunrise Ruby 25ct -> Geneva Auction >$30M */}
      <Sequence from={SEQ3_SUNRISE_FROM} durationInFrames={SEQ3_SUNRISE_DUR}>
        <RubyCinemaStage shots={seq3SunriseShots} headlines={seq3SunriseHeadlines} />
      </Sequence>

      {/* SEQ 4 (16.77s - 20.83s): Full-Color Archival Vox — World Record $30M = ~800 Tỷ Đồng */}
      <Sequence from={SEQ4_VOX_RECORD_FROM} durationInFrames={SEQ4_VOX_RECORD_DUR}>
        <RubyVoxRecordStage />
      </Sequence>

      {/* SEQ 5 (20.83s - 25.40s): Fingertip-Sized Ruby (~800 Tỷ) -> 3 Core Reasons */}
      <Sequence from={SEQ5_FINGERTIP_FROM} durationInFrames={SEQ5_FINGERTIP_DUR}>
        <RubyCinemaStage shots={seq5FingertipShots} headlines={seq5FingertipHeadlines} />
      </Sequence>

      {/* SEQ 6 (25.40s - 32.13s): Reason 01 — Pigeon-Blood Color & Natural Red Scarcity */}
      <Sequence from={SEQ6_COLOR_FROM} durationInFrames={SEQ6_COLOR_DUR}>
        <RubyCinemaStage shots={seq6ColorShots} headlines={seq6ColorHeadlines} />
      </Sequence>

      {/* SEQ 7 (32.13s - 36.20s): Reason 02 — Live Satellite Geo-Map Zoom into Myanmar Mogok */}
      <Sequence from={SEQ7_GEO_MYANMAR_FROM} durationInFrames={SEQ7_GEO_MYANMAR_DUR}>
        <GeoExplainerComposition
          storyboard={rubyGeoStoryboard}
          polygonGeoJson={myanmarPolygons}
          usePreMixedAudio
        />
      </Sequence>

      {/* SEQ 8 (36.20s - 40.03s): Real Mogok Mine Shaft & Myanmar Hillside — Supply < Demand */}
      <Sequence from={SEQ8_SCARCITY_FROM} durationInFrames={SEQ8_SCARCITY_DUR}>
        <RubyCinemaStage shots={seq8ScarcityShots} headlines={seq8ScarcityHeadlines} />
      </Sequence>

      {/* SEQ 9 (40.03s - 51.60s): Counterfeit Warning — Dyed, Heat-Treated, Swiss GRS Report & Loupe */}
      <Sequence from={SEQ9_COUNTERFEIT_FROM} durationInFrames={SEQ9_COUNTERFEIT_DUR}>
        <RubyCinemaStage shots={seq9CounterfeitShots} headlines={seq9CounterfeitHeadlines} />
      </Sequence>

      {/* SEQ 10 (51.60s - 58.47s): Reason 03 — Thousands of Years of Royal Power & Sovereignty */}
      <Sequence from={SEQ10_POWER_FROM} durationInFrames={SEQ10_POWER_DUR}>
        <RubyCinemaStage shots={seq10PowerShots} headlines={seq10PowerHeadlines} />
      </Sequence>

      {/* SEQ 11 (58.47s - 64.43s): Archival Vox — De Beers Diamond Hoarding vs Exhausted Ruby Supply */}
      <Sequence from={SEQ11_VOX_DEBEERS_FROM} durationInFrames={SEQ11_VOX_DEBEERS_DUR}>
        <RubyVoxDeBeersStage />
      </Sequence>

      {/* SEQ 12 (64.43s - 70.00s): Dramatic Split-Stage Choice CTA ($30M: Ruby or Diamond?) */}
      <Sequence from={SEQ12_CHOICE_CTA_FROM} durationInFrames={SEQ12_CHOICE_CTA_DUR}>
        <RubyVsDiamondChoiceStage
          rubyVideoSrc="ruby-a2/vids/vid_06_ruby_crown_macro.mp4"
          diamondVideoSrc="ruby-a2/vids/vid_15_diamond_prism_choice.mp4"
        />
      </Sequence>

      {/* SEQ 13 (70.00s - 72.50s): Official HuyK Signature Outro (Hard Music Stop + Boing SFX) */}
      <Sequence from={SEQ13_OUTRO_FROM} durationInFrames={RUBY_OUTRO_DUR}>
        <Audio src={staticFile(RUBY_BOING_SFX)} volume={0.45} />
        <OffthreadVideo
          src={staticFile(RUBY_OUTRO_VIDEO)}
          volume={1.0}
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
