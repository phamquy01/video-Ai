import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { GeoMapEngine } from './GeoMapEngine';
import { GlassDataCards } from './GlassDataCards';
import type { GeoStoryboard, PolygonGeoJsonMap } from './types';

export interface GeoExplainerCompositionProps {
  storyboard: GeoStoryboard;
  polygonGeoJson?: PolygonGeoJsonMap;
  /** Set true when passing a pre-mixed single audio file instead of per-cue tracks */
  usePreMixedAudio?: boolean;
}

function dbToLinear(db: number): number {
  return Math.pow(10, db / 20);
}

export const GeoExplainerComposition: React.FC<GeoExplainerCompositionProps> = ({
  storyboard,
  polygonGeoJson = {},
  usePreMixedAudio = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const sfxBasePath = (storyboard.meta.sfxBasePath ?? 'sfx').replace(/\/+$/, '');
  const bgmVolumeLinear = dbToLinear(storyboard.meta.bgmVolumeDb ?? -24);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#091C3B',
        overflow: 'hidden',
      }}
    >
      {/* Continuous Web Mercator satellite map + SVG vector overlays */}
      <GeoMapEngine
        storyboard={storyboard}
        polygonGeoJson={polygonGeoJson}
        timeSec={timeSec}
      />

      {/* Floating Hero Number & Navy Glassmorphism Data Cards */}
      <GlassDataCards
        cards={storyboard.cards ?? []}
        timeSec={timeSec}
        fps={fps}
      />

      {/* Optional Audio Layers (Voices, BGM tension bed, synchronized Foley SFX) */}
      {storyboard.meta.voiceoverPath && (
        <Audio src={staticFile(storyboard.meta.voiceoverPath)} volume={1} />
      )}

      {!usePreMixedAudio && storyboard.meta.bgmPath && (
        <Audio
          src={staticFile(storyboard.meta.bgmPath)}
          volume={bgmVolumeLinear}
          loop
        />
      )}

      {!usePreMixedAudio &&
        (storyboard.sfxCues ?? []).map((cue, idx) => {
          const fromFrame = Math.max(0, Math.round(cue.timeSec * fps));
          const vol = dbToLinear(cue.volumeDb ?? -13);
          return (
            <Sequence key={`sfx-${cue.sfxId}-${idx}`} from={fromFrame}>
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
