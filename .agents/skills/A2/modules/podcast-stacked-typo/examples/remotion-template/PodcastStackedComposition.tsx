import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { PoeticFootageStage } from './PoeticFootageStage';
import { StackedTypographyOverlay } from './StackedTypographyOverlay';
import type { PodcastStoryboard } from './types';

export interface PodcastStackedCompositionProps {
  storyboard: PodcastStoryboard;
  /** Set true if supplying an offline FFmpeg-mixed voiceoverPath */
  usePreMixedAudio?: boolean;
}

function dbToLinear(db: number): number {
  return Math.pow(10, db / 20);
}

export const PodcastStackedComposition: React.FC<PodcastStackedCompositionProps> = ({
  storyboard,
  usePreMixedAudio = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const sfxBasePath = (storyboard.meta.sfxBasePath ?? 'podcast-sfx').replace(/\/+$/, '');
  const baseBgmDb = storyboard.meta.bgmVolumeDb ?? -20;

  // Gently swell felt-piano up by +3.5 dB during pure B-roll breaks between speech stacks
  const bgmVolumeFn = (f: number): number => {
    const t = f / fps;
    const activeShot = storyboard.shots.find((s) => t >= s.startSec && t <= s.endSec);
    const hasActiveStack = storyboard.textStacks.some(
      (st) => t >= st.startSec && t <= st.endSec,
    );
    const boostDb = activeShot?.role === 'broll' && !hasActiveStack ? 3.5 : 0;
    return dbToLinear(baseBgmDb + boostDb);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#141210',
        overflow: 'hidden',
      }}
    >
      {/* Multi-cam A/B + double-exposure cross-dissolve B-roll stage */}
      <PoeticFootageStage
        shots={storyboard.shots}
        timeSec={timeSec}
        fps={fps}
      />

      {/* Distilled lowercase stacked kinetic typography */}
      <StackedTypographyOverlay
        textStacks={storyboard.textStacks}
        shots={storyboard.shots}
        timeSec={timeSec}
        fontFamily={storyboard.meta.fontFamily}
      />

      {/* Audio layers: intimate natural voiceover + felt piano + subtle micro-cues */}
      {storyboard.meta.voiceoverPath && (
        <Audio src={staticFile(storyboard.meta.voiceoverPath)} volume={1} />
      )}

      {!usePreMixedAudio && storyboard.meta.bgmPath && (
        <Audio
          src={staticFile(storyboard.meta.bgmPath)}
          volume={bgmVolumeFn}
          loop
        />
      )}

      {!usePreMixedAudio &&
        (storyboard.audioCues ?? []).map((cue, idx) => {
          const fromFrame = Math.max(0, Math.round(cue.timeSec * fps));
          const vol = dbToLinear(cue.volumeDb ?? -19);
          return (
            <Sequence key={`cue-${cue.sfxId}-${idx}`} from={fromFrame}>
              <Audio
                src={staticFile(`${sfxBasePath}/${cue.sfxId}.wav`)}
                volume={vol}
              />
            </Sequence>
          );
        })}
    </div>
  );
};
