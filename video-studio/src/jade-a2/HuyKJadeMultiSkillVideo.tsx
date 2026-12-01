import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { LuxuryHeritageComposition } from '../skills/luxury-heritage/LuxuryHeritageComposition';
import { ObsidianDebateComposition } from '../skills/obsidian-debate/ObsidianDebateComposition';
import { PodcastStackedComposition } from '../skills/podcast-typo/PodcastStackedComposition';
import { StarJadeDynamicMontage } from './StarJadeDynamicMontage';
import {
  ACT1_MONTAGE_DUR,
  ACT1_MONTAGE_FROM,
  ACT1_OBSIDIAN_DUR,
  ACT1_OBSIDIAN_FROM,
  ACT2_PODCAST_DUR,
  ACT2_PODCAST_FROM,
  ACT3_OBSIDIAN_DUR,
  ACT3_OBSIDIAN_FROM,
  ACT4_HERITAGE_DUR,
  ACT4_HERITAGE_FROM,
  ACT5_FINALE_DUR,
  ACT5_FINALE_FROM,
  ACT5_OBSIDIAN_DUR,
  ACT5_OBSIDIAN_FROM,
  JADE_A2_MASTER_AUDIO,
  act1ObsidianStoryboard,
  act2PodcastStoryboard,
  act3ObsidianStoryboard,
  act4HeritageStoryboard,
  act5FinaleStoryboard,
  act5ObsidianStoryboard,
} from './jadeA2Data';

/**
 * Tập 03 v7 — Exact v4 7-Sequence Multi-Skill Architecture + 100% Unique On-Topic Real Jadeite Footage
 * (Zero repeated B-roll/backdrop clips across the entire 107.37s timeline!)
 */
export const HuyKJadeMultiSkillVideo: React.FC = () => {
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
      {/* Master 48kHz audio track: original voice.MP3 (already has Oriental BGM) + subtle transition micro-SFX */}
      <Audio src={staticFile(JADE_A2_MASTER_AUDIO)} volume={1.0} />

      {/* SEQ 1 — Act I Hook (0.00s - 10.67s): Rapid jade & 3-star montage with steady same-star titles + HuyK #1 */}
      <Sequence from={ACT1_MONTAGE_FROM} durationInFrames={ACT1_MONTAGE_DUR}>
        <StarJadeDynamicMontage />
      </Sequence>

      {/* SEQ 2 — Act I Pivot (10.67s - 15.60s): Obsidian Split (HuyK #2) + unique Douyin jadeite ring/necklace card */}
      <Sequence from={ACT1_OBSIDIAN_FROM} durationInFrames={ACT1_OBSIDIAN_DUR}>
        <ObsidianDebateComposition storyboard={act1ObsidianStoryboard} usePreMixedAudio />
      </Sequence>

      {/* SEQ 3 — Act II Cultural Depth (15.60s - 36.40s): Podcast Stacked Typography + 7 unique jadeite cuts & HuyK #3 */}
      <Sequence from={ACT2_PODCAST_FROM} durationInFrames={ACT2_PODCAST_DUR}>
        <PodcastStackedComposition storyboard={act2PodcastStoryboard} usePreMixedAudio />
      </Sequence>

      {/* SEQ 4 — Act III Feng Shui & Talisman (36.40s - 60.70s): Obsidian Editorial Debate + HuyK #4/#5 & 7 unique jadeite backdrops */}
      <Sequence from={ACT3_OBSIDIAN_FROM} durationInFrames={ACT3_OBSIDIAN_DUR}>
        <ObsidianDebateComposition storyboard={act3ObsidianStoryboard} usePreMixedAudio />
      </Sequence>

      {/* SEQ 5 — Act IV Thủy Tinh Chủng & Bản Ngã (60.70s - 86.93s): Luxury Heritage + HuyK #6/#7 & real Douyin cabochons/bangles */}
      <Sequence from={ACT4_HERITAGE_FROM} durationInFrames={ACT4_HERITAGE_DUR}>
        <LuxuryHeritageComposition
          storyboard={act4HeritageStoryboard}
          usePreMixedAudio
          disableAutoSfx
        />
      </Sequence>

      {/* SEQ 6 — Act V Contrast (86.93s - 99.90s): Obsidian Comparison + HuyK #8 & unique jadeite backdrops */}
      <Sequence from={ACT5_OBSIDIAN_FROM} durationInFrames={ACT5_OBSIDIAN_DUR}>
        <ObsidianDebateComposition storyboard={act5ObsidianStoryboard} usePreMixedAudio />
      </Sequence>

      {/* SEQ 7 — Act V Finale (99.90s - 107.37s): Continuous lip-synced HuyK #9 across 3 Split-Horizon bookend beats */}
      <Sequence from={ACT5_FINALE_FROM} durationInFrames={ACT5_FINALE_DUR}>
        <LuxuryHeritageComposition
          storyboard={act5FinaleStoryboard}
          usePreMixedAudio
          disableAutoSfx
        />
      </Sequence>
    </div>
  );
};
