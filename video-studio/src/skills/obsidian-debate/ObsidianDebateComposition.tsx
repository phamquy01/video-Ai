import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ObsidianBeatRenderer } from './ObsidianBeatRenderer';
import {
  FeatheredSpeakerLayer,
  MixedEditorialCaption,
  ObsidianGridBackdrop,
} from './ObsidianPrimitives';
import type { ObsidianBackdropClip, ObsidianStoryboard } from './types';

function clampVal(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const MovingObsidianBackdrop: React.FC<{
  clips?: ObsidianBackdropClip[];
  timeSec: number;
  fps: number;
  isSplitSpeaker: boolean;
}> = ({ clips, timeSec, fps, isSplitSpeaker }) => {
  if (!clips || clips.length === 0) return null;
  const active = clips.find((c) => timeSec >= c.startSec && timeSec < c.endSec);
  if (!active) return null;

  const fadeIn = clampVal((timeSec - active.startSec) / 0.24, 0, 1);
  const fadeOut = clampVal((active.endSec - timeSec) / 0.18, 0, 1);
  const baseOpacity = active.opacity ?? (isSplitSpeaker ? 0.3 : 0.44);
  const alpha = Math.min(fadeIn, fadeOut) * baseOpacity;
  const startFrom = Math.max(0, Math.round((active.mediaStartSec ?? 0) * fps));
  const clipFromFrame = Math.max(0, Math.round(active.startSec * fps));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 5,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: alpha }}>
        <Sequence from={clipFromFrame} layout="none">
          <OffthreadVideo
            key={active.id}
            src={staticFile(active.src)}
            startFrom={startFrom}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.06) saturate(0.92)',
            }}
          />
        </Sequence>
      </div>
      {/* Softened atmospheric vignette keeping bright moving backdrops vivid while diagrams stay legible */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isSplitSpeaker
            ? 'linear-gradient(to bottom, rgba(11,13,18,0.20) 0%, rgba(11,13,18,0.28) 26%, rgba(11,13,18,0.94) 38%, #0B0D12 41%, #0B0D12 100%)'
            : 'radial-gradient(ellipse at 50% 46%, rgba(11,13,18,0.22) 0%, rgba(11,13,18,0.52) 70%, rgba(11,13,18,0.78) 100%)',
        }}
      />
    </div>
  );
};

export interface ObsidianDebateCompositionProps {
  storyboard: ObsidianStoryboard;
  /** Set true if supplying an offline FFmpeg-mixed voiceoverPath */
  usePreMixedAudio?: boolean;
}

function dbToLinear(db: number): number {
  return Math.pow(10, db / 20);
}

export const ObsidianDebateComposition: React.FC<ObsidianDebateCompositionProps> = ({
  storyboard,
  usePreMixedAudio = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeBeat = storyboard.beats.find(
    (b) => timeSec >= b.startSec && timeSec <= b.endSec,
  );
  const showSpeakerSplit = activeBeat?.stageMode === 'split_speaker';

  const sfxBasePath = (storyboard.meta.sfxBasePath ?? 'obsidian-sfx').replace(/\/+$/, '');
  const bgmVolLinear = dbToLinear(storyboard.meta.bgmVolumeDb ?? -28);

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
      {/* Matte obsidian grid + drifting volumetric slate glow */}
      <ObsidianGridBackdrop timeSec={timeSec} />

      {/* Optional moving dark-graded B-roll backdrop layer for kinetic depth */}
      <MovingObsidianBackdrop
        clips={storyboard.backdropClips}
        timeSec={timeSec}
        fps={fps}
        isSplitSpeaker={Boolean(showSpeakerSplit)}
      />

      {/* Feathered split-screen speaker footage (lower 60%) */}
      <FeatheredSpeakerLayer
        clips={storyboard.speakerClips ?? []}
        visible={showSpeakerSplit}
        timeSec={timeSec}
        fps={fps}
      />

      {/* Current numbered dark-glass editorial diagram beat */}
      {activeBeat && (
        <ObsidianBeatRenderer beat={activeBeat} timeSec={timeSec} />
      )}

      {/* Baseline-aligned ALL-CAPS Sans + Italic Champagne Gold Serif caption */}
      <MixedEditorialCaption
        captions={storyboard.captions}
        timeSec={timeSec}
        isSplitSpeaker={Boolean(showSpeakerSplit)}
      />

      {/* Audio layers */}
      {storyboard.meta.voiceoverPath && (
        <Audio src={staticFile(storyboard.meta.voiceoverPath)} volume={1} />
      )}

      {!usePreMixedAudio && storyboard.meta.bgmPath && (
        <Audio
          src={staticFile(storyboard.meta.bgmPath)}
          volume={bgmVolLinear}
          loop
        />
      )}

      {!usePreMixedAudio &&
        (storyboard.sfxCues ?? []).map((cue, idx) => {
          const fromFrame = Math.max(0, Math.round(cue.timeSec * fps));
          const vol = dbToLinear(cue.volumeDb ?? -16);
          return (
            <Sequence key={`obs-sfx-${cue.sfxId}-${idx}`} from={fromFrame}>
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
