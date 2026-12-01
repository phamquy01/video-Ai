import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { CinematicBrollStage } from '../jade-a2/CinematicBrollStage';
import { GeoExplainerComposition } from '../skills/geo-map/GeoExplainerComposition';
import { LuxuryHeritageComposition } from '../skills/luxury-heritage/LuxuryHeritageComposition';
import { VoxCollageComposition } from '../skills/vox-collage/VoxCollageComposition';
import { LuxurySplitHostStage } from './LuxurySplitHostStage';
import cartierPolygons from './cartier-polygons.json';
import cartierGeoStoryboardRaw from './cartierGeoStoryboard.json';
import type { GeoStoryboard, PolygonGeoJsonMap } from '../skills/geo-map/types';
import {
  ACT1_HOOK_DUR,
  ACT1_HOOK_FROM,
  ACT1_PROOF_DUR,
  ACT1_PROOF_FROM,
  ACT2_HUYK2_DUR,
  ACT2_HUYK2_FROM,
  ACT2_ORIGIN_DUR,
  ACT2_ORIGIN_FROM,
  ACT3_GEO_DUR,
  ACT3_GEO_FROM,
  ACT3_HUYK3_DUR,
  ACT3_HUYK3_FROM,
  ACT4_DEAL_DUR,
  ACT4_DEAL_FROM,
  ACT4_HUYK4_DUR,
  ACT4_HUYK4_FROM,
  ACT4_TODAY_DUR,
  ACT4_TODAY_FROM,
  ACT4_VOX_DUR,
  ACT4_VOX_FROM,
  ACT5_CULTURED_DUR,
  ACT5_CULTURED_FROM,
  ACT5_HUYK5_DUR,
  ACT5_HUYK5_FROM,
  ACT5_HUYK6_DUR,
  ACT5_HUYK6_FROM,
  ACT6_ICONS_DUR,
  ACT6_ICONS_FROM,
  ACT7_CONTRAST_DUR,
  ACT7_CONTRAST_FROM,
  ACT7_DIAMOND_DUR,
  ACT7_DIAMOND_FROM,
  ACT7_HUYK7_DUR,
  ACT7_HUYK7_FROM,
  ACT7_HUYK8_DUR,
  ACT7_HUYK8_FROM,
  ACT8_BOOKEND_DUR,
  ACT8_BOOKEND_FROM,
  CARTIER_MAIN_BODY_FRAMES,
  CARTIER_MASTER_AUDIO,
  CARTIER_OUTRO_DUR,
  CARTIER_OUTRO_FROM,
  CARTIER_OUTRO_VIDEO,
  act1HookHeritage,
  act1ProofLabels,
  act1ProofShots,
  act2Huyk2Stage,
  act2OriginLabels,
  act2OriginShots,
  act3Huyk3Stage,
  act4DealLabels,
  act4DealShots,
  act4Huyk4Stage,
  act4TodayLabels,
  act4TodayShots,
  act4VoxAuction,
  act5CulturedLabels,
  act5CulturedShots,
  act5Huyk5Stage,
  act5Huyk6Stage,
  act6IconsHeritage,
  act7ContrastLabels,
  act7ContrastShots,
  act7DiamondStage,
  act7Huyk7Stage,
  act7Huyk8Stage,
  act8BookendHeritage,
} from './cartierA2Data';

const cartierGeoStoryboard = cartierGeoStoryboardRaw as unknown as GeoStoryboard;
const polygonGeoJson = cartierPolygons as unknown as PolygonGeoJsonMap;

/**
 * HuyK Viễn Chí Bảo — Cartier A2 Remake (Mature Affluent Mobile-First Edition, 3324 frames @ 30fps)
 * Uses high-contrast large typography (80-118px), LuxurySplitHostStage, CinematicBrollStage,
 * Heritage 1904/1969/Bookend, Geo-Map, Vox Stat+Chart, and official Signature Outro.
 */
export const HuyKCartierA2Video: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#0E0D0B',
        overflow: 'hidden',
      }}
    >
      {/* Master 48kHz audio stops hard at frame 3249 right before official Signature Outro */}
      <Sequence from={0} durationInFrames={CARTIER_MAIN_BODY_FRAMES}>
        <Audio src={staticFile(CARTIER_MASTER_AUDIO)} volume={1.0} />
      </Sequence>

      {/* SEQ 1 (0.000s - 4.240s): Split-Horizon Hook + HuyK #1 */}
      <Sequence from={ACT1_HOOK_FROM} durationInFrames={ACT1_HOOK_DUR}>
        <LuxuryHeritageComposition storyboard={act1HookHeritage} usePreMixedAudio disableAutoSfx />
      </Sequence>

      {/* SEQ 2 (4.240s - 11.680s): 1917 Pearl Necklace, NY Mansion, Pierre Cartier */}
      <Sequence from={ACT1_PROOF_FROM} durationInFrames={ACT1_PROOF_DUR}>
        <CinematicBrollStage shots={act1ProofShots} labels={act1ProofLabels} />
      </Sequence>

      {/* SEQ 3 (11.680s - 15.840s): 45/55 Luxury Split + HuyK #2 (Louis-François Cartier) */}
      <Sequence from={ACT2_HUYK2_FROM} durationInFrames={ACT2_HUYK2_DUR}>
        <LuxurySplitHostStage {...act2Huyk2Stage} />
      </Sequence>

      {/* SEQ 4 (15.840s - 26.800s): Paris Apprentice, Tools, 1847 Atelier, Empress */}
      <Sequence from={ACT2_ORIGIN_FROM} durationInFrames={ACT2_ORIGIN_DUR}>
        <CinematicBrollStage shots={act2OriginShots} labels={act2OriginLabels} />
      </Sequence>

      {/* SEQ 5 (26.800s - 30.800s): 45/55 Luxury Split + HuyK #3 (3 Grandsons) */}
      <Sequence from={ACT3_HUYK3_FROM} durationInFrames={ACT3_HUYK3_DUR}>
        <LuxurySplitHostStage {...act3Huyk3Stage} />
      </Sequence>

      {/* SEQ 6 (30.800s - 36.500s): Geo-Map Paris -> London -> New York */}
      <Sequence from={ACT3_GEO_FROM} durationInFrames={ACT3_GEO_DUR}>
        <GeoExplainerComposition
          storyboard={cartierGeoStoryboard}
          polygonGeoJson={polygonGeoJson}
          usePreMixedAudio
        />
      </Sequence>

      {/* SEQ 7 (36.500s - 43.800s): New York Lady, $1M Double-Strand Pearls, Fifth Ave */}
      <Sequence from={ACT4_DEAL_FROM} durationInFrames={ACT4_DEAL_DUR}>
        <CinematicBrollStage shots={act4DealShots} labels={act4DealLabels} />
      </Sequence>

      {/* SEQ 8 (43.800s - 48.720s): 45/55 Luxury Split + HuyK #4 ($100 Mansion Swap) */}
      <Sequence from={ACT4_HUYK4_FROM} durationInFrames={ACT4_HUYK4_DUR}>
        <LuxurySplitHostStage {...act4Huyk4Stage} />
      </Sequence>

      {/* SEQ 9 (48.720s - 51.700s): Cartier US Flagship Mansion Today */}
      <Sequence from={ACT4_TODAY_FROM} durationInFrames={ACT4_TODAY_DUR}>
        <CinematicBrollStage shots={act4TodayShots} labels={act4TodayLabels} />
      </Sequence>

      {/* SEQ 10 (51.700s - 56.920s): Vox Paper Collage — 1957 Stat + $1M -> $170K Crash */}
      <Sequence from={ACT4_VOX_FROM} durationInFrames={ACT4_VOX_DUR}>
        <VoxCollageComposition storyboard={act4VoxAuction} usePreMixedAudio />
      </Sequence>

      {/* SEQ 11A (56.920s - 62.400s): 45/55 Luxury Split + HuyK #5 (Rarity Value) */}
      <Sequence from={ACT5_HUYK5_FROM} durationInFrames={ACT5_HUYK5_DUR}>
        <LuxurySplitHostStage {...act5Huyk5Stage} />
      </Sequence>

      {/* SEQ 11B (62.400s - 66.720s): Cultured Pearls Abundance & Price Drop */}
      <Sequence from={ACT5_CULTURED_FROM} durationInFrames={ACT5_CULTURED_DUR}>
        <CinematicBrollStage shots={act5CulturedShots} labels={act5CulturedLabels} />
      </Sequence>

      {/* SEQ 11C (66.720s - 72.960s): 45/55 Luxury Split + HuyK #6 (Craftsmanship Endures) */}
      <Sequence from={ACT5_HUYK6_FROM} durationInFrames={ACT5_HUYK6_DUR}>
        <LuxurySplitHostStage {...act5Huyk6Stage} />
      </Sequence>

      {/* SEQ 12 (72.960s - 85.400s): Luxury Heritage — 1904 Santos & 1969 Love SVG */}
      <Sequence from={ACT6_ICONS_FROM} durationInFrames={ACT6_ICONS_DUR}>
        <LuxuryHeritageComposition storyboard={act6IconsHeritage} usePreMixedAudio disableAutoSfx />
      </Sequence>

      {/* SEQ 13A (85.400s - 96.080s): 45/55 Luxury Split + Continuous HuyK #7 */}
      <Sequence from={ACT7_HUYK7_FROM} durationInFrames={ACT7_HUYK7_DUR}>
        <LuxurySplitHostStage {...act7Huyk7Stage} />
      </Sequence>

      {/* SEQ 13B (96.080s - 98.080s): Bright Full-Screen Diamond Pivot */}
      <Sequence from={ACT7_DIAMOND_FROM} durationInFrames={ACT7_DIAMOND_DUR}>
        <LuxurySplitHostStage {...act7DiamondStage} />
      </Sequence>

      {/* SEQ 13C (98.080s - 101.320s): 45/55 Luxury Split + HuyK #8 */}
      <Sequence from={ACT7_HUYK8_FROM} durationInFrames={ACT7_HUYK8_DUR}>
        <LuxurySplitHostStage {...act7Huyk8Stage} />
      </Sequence>

      {/* SEQ 14 (101.320s - 104.440s): Not From The Palace — From The Workbench */}
      <Sequence from={ACT7_CONTRAST_FROM} durationInFrames={ACT7_CONTRAST_DUR}>
        <CinematicBrollStage shots={act7ContrastShots} labels={act7ContrastLabels} />
      </Sequence>

      {/* SEQ 15 (104.440s - 108.300s): Bookend Split-Horizon Closing Question + HuyK #9 */}
      <Sequence from={ACT8_BOOKEND_FROM} durationInFrames={ACT8_BOOKEND_DUR}>
        <LuxuryHeritageComposition storyboard={act8BookendHeritage} usePreMixedAudio disableAutoSfx />
      </Sequence>

      {/* SEQ 16 (108.300s - 110.800s): Official Signature Outro with Hard Music Stop */}
      <Sequence from={CARTIER_OUTRO_FROM} durationInFrames={CARTIER_OUTRO_DUR}>
        <OffthreadVideo
          src={staticFile(CARTIER_OUTRO_VIDEO)}
          volume={1.0}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>
    </div>
  );
};
