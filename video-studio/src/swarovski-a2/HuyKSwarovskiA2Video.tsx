import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { RubyCinemaStage } from '../ruby-a2/RubyCinemaStage';
import { GeoExplainerComposition } from '../skills/geo-map/GeoExplainerComposition';
import type { GeoStoryboard, PolygonGeoJsonMap } from '../skills/geo-map/types';
import austriaPolygonsRaw from './austria-polygons.json';
import swarovskiGeoStoryboardRaw from './swarovskiGeoStoryboard.json';
import {
  SwarovskiHostStage,
  SwarovskiPrismTechStage,
  SwarovskiTitanicHeartStage,
  SwarovskiVoxCompareStage,
} from './SwarovskiEditorialStages';
import {
  SEQ10_DAILY_DUR,
  SEQ10_DAILY_FROM,
  SEQ11_GEO_AUSTRIA_DUR,
  SEQ11_GEO_AUSTRIA_FROM,
  SEQ12_PRISM_TECH_DUR,
  SEQ12_PRISM_TECH_FROM,
  SEQ13_FINALE_DUR,
  SEQ13_FINALE_FROM,
  SEQ14_HUYK3_CTA_DUR,
  SEQ14_HUYK3_CTA_FROM,
  SEQ1_HOOK_DUR,
  SEQ1_HOOK_FROM,
  SEQ2_HUYK1_DUR,
  SEQ2_HUYK1_FROM,
  SEQ3_DREAM_DUR,
  SEQ3_DREAM_FROM,
  SEQ4_TITANIC_DUR,
  SEQ4_TITANIC_FROM,
  SEQ5_ACCESS_DUR,
  SEQ5_ACCESS_FROM,
  SEQ6_HUYK2_DUR,
  SEQ6_HUYK2_FROM,
  SEQ7_ATELIER_DUR,
  SEQ7_ATELIER_FROM,
  SEQ8_VOX_COMPARE_DUR,
  SEQ8_VOX_COMPARE_FROM,
  SEQ9_RUNWAY_DUR,
  SEQ9_RUNWAY_FROM,
  SWAROVSKI_A2_TOTAL_FRAMES,
  SWAROVSKI_MASTER_AUDIO,
  seq10DailyHeadlines,
  seq10DailyShots,
  seq13FinaleHeadlines,
  seq13FinaleShots,
  seq1HookHeadlines,
  seq1HookShots,
  seq3DreamHeadlines,
  seq3DreamShots,
  seq5AccessHeadlines,
  seq5AccessShots,
  seq7AtelierHeadlines,
  seq7AtelierShots,
  seq9RunwayHeadlines,
  seq9RunwayShots,
} from './swarovskiA2Data';

const swarovskiGeoStoryboard = swarovskiGeoStoryboardRaw as unknown as GeoStoryboard;
const austriaPolygons = austriaPolygonsRaw as unknown as PolygonGeoJsonMap;

/**
 * HuyK Viễn Chí Bảo — Giải Mã Đế Chế Pha Lê Swarovski (A2 Multi-Skill Full-Screen Dynamic Video)
 * - 4,637 frames @ 30fps (154.567s at 1.1x voice speed)
 * - No opening thumbnail, no closing outro (per explicit user request)
 * - 3 sample HuyK talking-head cuts (+10% zoom) at key narrative pivots
 */
export const HuyKSwarovskiA2Video: React.FC = () => {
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
      {/* Master 1.1x Voice + Balanced Romantic Luxury BGM */}
      <Sequence from={0} durationInFrames={SWAROVSKI_A2_TOTAL_FRAMES}>
        <Audio src={staticFile(SWAROVSKI_MASTER_AUDIO)} volume={1.0} />
      </Sequence>

      {/* SEQ 1 (0.000s - 14.600s): Paradox Hook — Glass Shards vs Real Diamond -> Swarovski Global Craze */}
      <Sequence from={SEQ1_HOOK_FROM} durationInFrames={SEQ1_HOOK_DUR}>
        <RubyCinemaStage shots={seq1HookShots} headlines={seq1HookHeadlines} />
      </Sequence>

      {/* SEQ 2 (14.600s - 19.100s): [HUYK #1] — Cùng HuyK Giải Mã Bí Quyết Đỉnh Cao */}
      <Sequence from={SEQ2_HUYK1_FROM} durationInFrames={SEQ2_HUYK1_DUR}>
        <SwarovskiHostStage
          videoSrc="swarovski-a2/vids/c09_huyk_seg1.mp4"
          badge="CÙNG HUYK GIẢI MÃ"
          headline="BÍ QUYẾT ĐỈNH CAO"
          subline="ĐẾ CHẾ PHA LÊ SWAROVSKI"
          accentColor="#FFD700"
        />
      </Sequence>

      {/* SEQ 3 (19.100s - 39.200s): Weaving Romantic Fairytale Dreams & Cinderella Glass Slipper */}
      <Sequence from={SEQ3_DREAM_FROM} durationInFrames={SEQ3_DREAM_DUR}>
        <RubyCinemaStage shots={seq3DreamShots} headlines={seq3DreamHeadlines} />
      </Sequence>

      {/* SEQ 4 (39.200s - 42.900s): Heart of the Ocean — Titanic Cinema Stage */}
      <Sequence from={SEQ4_TITANIC_FROM} durationInFrames={SEQ4_TITANIC_DUR}>
        <SwarovskiTitanicHeartStage oceanCrystalVideoSrc="swarovski-a2/vids/mk_crystal_47283_clip_47283.mp4" />
      </Sequence>

      {/* SEQ 5 (42.900s - 57.333s): Accessible Fairytale Luxury Within Reach */}
      <Sequence from={SEQ5_ACCESS_FROM} durationInFrames={SEQ5_ACCESS_DUR}>
        <RubyCinemaStage shots={seq5AccessShots} headlines={seq5AccessHeadlines} />
      </Sequence>

      {/* SEQ 6 (57.333s - 61.400s): [HUYK #2] — Thực Lực Phái Ẩn Mình Trong Thời Trang Cao Cấp */}
      <Sequence from={SEQ6_HUYK2_FROM} durationInFrames={SEQ6_HUYK2_DUR}>
        <SwarovskiHostStage
          videoSrc="swarovski-a2/vids/c30_huyk_seg2.mp4"
          badge="02 · THỜI TRANG CAO CẤP"
          headline="THỰC LỰC PHÁI"
          subline="ẨN MÌNH TRÊN SÀN DIỄN"
          accentColor="#7DD3FC"
        />
      </Sequence>

      {/* SEQ 7 (61.400s - 63.833s): Top Couture Designers Favor Swarovski */}
      <Sequence from={SEQ7_ATELIER_FROM} durationInFrames={SEQ7_ATELIER_DUR}>
        <RubyCinemaStage shots={seq7AtelierShots} headlines={seq7AtelierHeadlines} />
      </Sequence>

      {/* SEQ 8 (63.833s - 72.967s): Vox Editorial Compare — Natural Diamond vs Swarovski Crystal */}
      <Sequence from={SEQ8_VOX_COMPARE_FROM} durationInFrames={SEQ8_VOX_COMPARE_DUR}>
        <SwarovskiVoxCompareStage
          diamondVideoSrc="swarovski-a2/vids/mk_diamond_46235_clip_46235.mp4"
          crystalVideoSrc="swarovski-a2/vids/mk_glitter_19013.mp4"
          splitSec={5.07}
        />
      </Sequence>

      {/* SEQ 9 (72.967s - 84.033s): Stage Spotlights, Crystal Evening Gowns & Runway Catwalk */}
      <Sequence from={SEQ9_RUNWAY_FROM} durationInFrames={SEQ9_RUNWAY_DUR}>
        <RubyCinemaStage shots={seq9RunwayShots} headlines={seq9RunwayHeadlines} />
      </Sequence>

      {/* SEQ 10 (84.033s - 104.867s): Everyday Elegance — Crystal Nail Art, Earrings & Century Cutting Intro */}
      <Sequence from={SEQ10_DAILY_FROM} durationInFrames={SEQ10_DAILY_DUR}>
        <RubyCinemaStage shots={seq10DailyShots} headlines={seq10DailyHeadlines} />
      </Sequence>

      {/* SEQ 11 (104.867s - 108.667s): Satellite Geo-Map Zoom — Late 19th Century Wattens, Austria (1895) */}
      <Sequence from={SEQ11_GEO_AUSTRIA_FROM} durationInFrames={SEQ11_GEO_AUSTRIA_DUR}>
        <GeoExplainerComposition
          storyboard={swarovskiGeoStoryboard}
          polygonGeoJson={austriaPolygons}
          usePreMixedAudio
        />
      </Sequence>

      {/* SEQ 12 (108.667s - 117.033s): >10 Precision Flat Facets & Multi-Dimensional Rainbow Refraction */}
      <Sequence from={SEQ12_PRISM_TECH_FROM} durationInFrames={SEQ12_PRISM_TECH_DUR}>
        <SwarovskiPrismTechStage
          backdropVideo1="swarovski-a2/vids/mk_sparkle_18151.mp4"
          backdropVideo2="swarovski-a2/vids/mk_spotlight_337_clip_337.mp4"
          splitSec={4.10}
        />
      </Sequence>

      {/* SEQ 13 (117.033s - 149.867s): Tech Moat, Romantic Ritual Philosophy & 100-Year Legacy */}
      <Sequence from={SEQ13_FINALE_FROM} durationInFrames={SEQ13_FINALE_DUR}>
        <RubyCinemaStage shots={seq13FinaleShots} headlines={seq13FinaleHeadlines} />
      </Sequence>

      {/* SEQ 14 (149.867s - 154.567s): [HUYK #3] — Interactive Experience CTA */}
      <Sequence from={SEQ14_HUYK3_CTA_FROM} durationInFrames={SEQ14_HUYK3_CTA_DUR}>
        <SwarovskiHostStage
          videoSrc="swarovski-a2/vids/c70_huyk_seg3.mp4"
          badge="CHIA SẺ CÙNG HUYK"
          headline="BẠN ĐÃ SỞ HỮU"
          subline="SWAROVSKI CHƯA?"
          accentColor="#FFD700"
        />
      </Sequence>
    </div>
  );
};
