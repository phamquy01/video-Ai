import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  HERITAGE_COLORS,
  HeritagePillSubtitles,
  resolveMediaSrc,
} from './HeritagePrimitives';
import { HeritageSceneRenderer } from './HeritageSceneRenderer';
import type { HeritageStoryboard } from './types';

export interface LuxuryHeritageCompositionProps {
  storyboard: HeritageStoryboard;
  /** Set true if supplying an offline FFmpeg-mixed voiceoverPath */
  usePreMixedAudio?: boolean;
  /** Disable built-in SFX sequences while retaining BGM + voiceover */
  disableAutoSfx?: boolean;
}

function dbToLinear(db: number): number {
  return Math.pow(10, db / 20);
}

export const LuxuryHeritageComposition: React.FC<LuxuryHeritageCompositionProps> = ({
  storyboard,
  usePreMixedAudio = false,
  disableAutoSfx = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const safeZoneMode = storyboard.meta.safeZoneMode ?? 'classic_12pct';
  const activeScene =
    storyboard.scenes.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    storyboard.scenes[storyboard.scenes.length - 1];

  const voiceSrc = resolveMediaSrc(storyboard.audio?.voiceoverPath);
  const bgmSrc = resolveMediaSrc(storyboard.audio?.bgmPath);
  const sfxBase = (storyboard.meta.sfxBasePath ?? 'heritage-sfx').replace(/\/+$/, '');
  const baseBgmLinear = dbToLinear(storyboard.meta.bgmVolumeDb ?? -22);
  const fadeOutSec = storyboard.audio?.bgmFadeOutSec ?? 0.35;
  const stopOnDisclaimer = storyboard.audio?.stopBgmOnDisclaimer ?? true;

  const disclaimerScene = storyboard.scenes.find(
    (s) => s.type === 'copyright_disclaimer_slate' && s.muteBgm !== false,
  );
  const bgmEndSec =
    stopOnDisclaimer && disclaimerScene
      ? disclaimerScene.startSec
      : storyboard.meta.durationSec;
  const bgmEndFrames = Math.max(1, Math.round(bgmEndSec * fps));

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: HERITAGE_COLORS.noir,
        overflow: 'hidden',
      }}
    >
      {activeScene ? (
        <HeritageSceneRenderer
          scene={activeScene}
          safeZoneMode={safeZoneMode}
          backdropClips={storyboard.backdropClips}
        />
      ) : null}

      <HeritagePillSubtitles
        subtitles={storyboard.subtitles}
        timeSec={timeSec}
        safeZoneMode={safeZoneMode}
        bottomOverridePct={
          storyboard.meta.subtitleBottomPct ??
          (activeScene?.type === 'split_horizon_hook' ? '11.2%' : undefined)
        }
      />

      {/* Voiceover Track */}
      {voiceSrc ? <Audio src={voiceSrc} volume={1.0} /> : null}

      {/* Chamber Strings BGM (auto-fades & halts cleanly right at copyright slate) */}
      {!usePreMixedAudio && bgmSrc ? (
        <Sequence from={0} durationInFrames={bgmEndFrames}>
          <Audio
            src={bgmSrc}
            volume={(f) => {
              const t = f / fps;
              const fadeStart = Math.max(0, bgmEndSec - fadeOutSec);
              const env = interpolate(t, [fadeStart, bgmEndSec], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return baseBgmLinear * env;
            }}
          />
        </Sequence>
      ) : null}

      {/* Scene-Triggered Acoustic Foley SFX */}
      {!usePreMixedAudio && !disableAutoSfx
        ? storyboard.scenes.map((scene) => {
            if (scene.type === 'archival_press_card') {
              return (
                <Sequence
                  key={`sfx-paper-${scene.id}`}
                  from={Math.max(0, Math.round(scene.startSec * fps))}
                >
                  <Audio src={staticFile(`${sfxBase}/paper_archive.wav`)} volume={0.32} />
                </Sequence>
              );
            }
            if (scene.type === 'element_to_gold_morph') {
              return (
                <React.Fragment key={`sfx-morph-${scene.id}`}>
                  <Sequence from={Math.max(0, Math.round((scene.startSec + 0.18) * fps))}>
                    <Audio src={staticFile(`${sfxBase}/water_drop.wav`)} volume={0.42} />
                  </Sequence>
                  <Sequence from={Math.max(0, Math.round(scene.morphStartSec * fps))}>
                    <Audio src={staticFile(`${sfxBase}/gold_shimmer.wav`)} volume={0.38} />
                  </Sequence>
                </React.Fragment>
              );
            }
            if (scene.type === 'framed_era_counter') {
              const rollStart = scene.rollStartSec ?? scene.startSec + 0.15;
              const rollSpan = scene.rollDurationSec ?? 1.95;
              return (
                <React.Fragment key={`sfx-era-${scene.id}`}>
                  {scene.entryFlash !== false ? (
                    <Sequence from={Math.max(0, Math.round(scene.startSec * fps))}>
                      <Audio
                        src={staticFile(`${sfxBase}/exposure_flash.wav`)}
                        volume={0.36}
                      />
                    </Sequence>
                  ) : null}
                  {[0, 1, 2, 3, 4].map((tickIdx) => (
                    <Sequence
                      key={`tick-${scene.id}-${tickIdx}`}
                      from={Math.max(
                        0,
                        Math.round((rollStart + (rollSpan * tickIdx) / 5) * fps),
                      )}
                    >
                      <Audio src={staticFile(`${sfxBase}/odometer_tick.wav`)} volume={0.22} />
                    </Sequence>
                  ))}
                </React.Fragment>
              );
            }
            if (scene.type === 'encore_hero_lockup' && scene.entryFlash !== false) {
              return (
                <Sequence
                  key={`sfx-encore-${scene.id}`}
                  from={Math.max(0, Math.round(scene.startSec * fps))}
                >
                  <Audio src={staticFile(`${sfxBase}/exposure_flash.wav`)} volume={0.36} />
                </Sequence>
              );
            }
            return null;
          })
        : null}
    </div>
  );
};
