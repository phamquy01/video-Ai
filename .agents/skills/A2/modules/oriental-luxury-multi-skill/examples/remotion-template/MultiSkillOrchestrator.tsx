import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { LuxuryHeritageComposition } from '../luxury-heritage/LuxuryHeritageComposition';
import type { HeritageStoryboard } from '../luxury-heritage/types';
import { ObsidianDebateComposition } from '../obsidian-debate/ObsidianDebateComposition';
import type { ObsidianStoryboard } from '../obsidian-debate/types';
import { PodcastStackedComposition } from '../podcast-typo/PodcastStackedComposition';
import type { PodcastStoryboard } from '../podcast-typo/types';
import { StarMontageOpener } from './StarMontageOpener';
import type { StarMontageConfig } from './types';

export type MultiSkillAct =
  | {
      id: string;
      kind: 'montage_opener';
      from: number;
      durationInFrames: number;
      config: StarMontageConfig;
    }
  | {
      id: string;
      kind: 'obsidian';
      from: number;
      durationInFrames: number;
      storyboard: ObsidianStoryboard;
    }
  | {
      id: string;
      kind: 'podcast';
      from: number;
      durationInFrames: number;
      storyboard: PodcastStoryboard;
    }
  | {
      id: string;
      kind: 'luxury_heritage';
      from: number;
      durationInFrames: number;
      storyboard: HeritageStoryboard;
    };

export interface MultiSkillOrchestratorProps {
  masterAudioPath: string;
  acts: MultiSkillAct[];
}

/**
 * Reusable 9:16 multi-skill timeline orchestrator cloned from approved Tập 03 v4.
 * Assumes offline-mixed 48kHz masterAudioPath (voice + synced micro-SFX) and
 * single-focal-point storyboards (`captions: []`, `subtitles: []`).
 */
export const MultiSkillOrchestrator: React.FC<MultiSkillOrchestratorProps> = ({
  masterAudioPath,
  acts,
}) => {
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
      <Audio src={staticFile(masterAudioPath)} volume={1.0} />

      {acts.map((act) => (
        <Sequence key={act.id} from={act.from} durationInFrames={act.durationInFrames}>
          {act.kind === 'montage_opener' ? (
            <StarMontageOpener config={act.config} />
          ) : act.kind === 'obsidian' ? (
            <ObsidianDebateComposition storyboard={act.storyboard} usePreMixedAudio />
          ) : act.kind === 'podcast' ? (
            <PodcastStackedComposition storyboard={act.storyboard} usePreMixedAudio />
          ) : (
            <LuxuryHeritageComposition
              storyboard={act.storyboard}
              usePreMixedAudio
              disableAutoSfx
            />
          )}
        </Sequence>
      ))}
    </div>
  );
};
