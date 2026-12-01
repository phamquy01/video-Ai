import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { VoxSceneRenderer } from './VoxSceneRenderer';
import type { VoxScene, VoxStoryboard } from './types';

export interface VoxCollageCompositionProps {
  storyboard: VoxStoryboard;
  /** Set true if supplying an offline FFmpeg-mixed voiceoverPath */
  usePreMixedAudio?: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

function dbToLinear(db: number): number {
  return Math.pow(10, db / 20);
}

export const VoxCollageComposition: React.FC<VoxCollageCompositionProps> = ({
  storyboard,
  usePreMixedAudio = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const sorted = [...storyboard.scenes].sort((a, b) => a.startSec - b.startSec);
  const layers: Array<{
    scene: VoxScene;
    zIndex: number;
    translateXPct: number;
    opacity: number;
    hasSlideShadow: boolean;
  }> = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const sc = sorted[i];
    const nextSc = sorted[i + 1];
    const nextWipeDur =
      nextSc && nextSc.transitionIn !== 'hard_cut'
        ? nextSc.transitionDurationSec ?? 0.35
        : 0;

    // Keep outgoing broadsheet mounted underneath during incoming slide_wipe or fade
    const keepUntil = sc.endSec + nextWipeDur;
    if (timeSec < sc.startSec || timeSec > keepUntil) {
      continue;
    }

    let translateXPct = 0;
    let opacity = 1;
    let hasSlideShadow = false;
    const tDur = sc.transitionDurationSec ?? 0.35;

    if (sc.transitionIn === 'slide_wipe' && tDur > 0 && timeSec < sc.startSec + tDur) {
      const p = easeOutCubic((timeSec - sc.startSec) / tDur);
      translateXPct = (1 - p) * 100;
      hasSlideShadow = true;
    } else if (sc.transitionIn === 'fade' && tDur > 0 && timeSec < sc.startSec + tDur) {
      opacity = clamp((timeSec - sc.startSec) / tDur, 0, 1);
    }

    layers.push({
      scene: sc,
      zIndex: i + 1,
      translateXPct,
      opacity,
      hasSlideShadow,
    });
  }

  const sfxBasePath = (storyboard.meta.sfxBasePath ?? 'vox-sfx').replace(/\/+$/, '');
  const bgmVolLinear = dbToLinear(storyboard.meta.bgmVolumeDb ?? -21);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#EAE4D7',
        overflow: 'hidden',
      }}
    >
      {layers.map(({ scene, zIndex, translateXPct, opacity, hasSlideShadow }) => (
        <div
          key={scene.id}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex,
            opacity,
            transform: `translateX(${translateXPct.toFixed(2)}%)`,
            boxShadow: hasSlideShadow ? '-22px 0 42px rgba(27, 25, 23, 0.24)' : 'none',
          }}
        >
          <VoxSceneRenderer
            scene={scene}
            masthead={storyboard.meta.masthead}
            timeSec={timeSec}
            fps={fps}
          />
        </div>
      ))}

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
          const vol = dbToLinear(cue.volumeDb ?? -15);
          return (
            <Sequence key={`vox-sfx-${cue.sfxId}-${idx}`} from={fromFrame}>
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
