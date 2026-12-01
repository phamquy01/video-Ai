import React from 'react';
import {
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  ImperialChapterChrome,
  JADE_COLORS,
  JadeSceneRenderer,
} from './ImperialJadeStoryEngine';
import {
  JADE_CONTENT_FRAMES,
  JADE_OUTRO_FRAMES,
  JADE_STORY_SCENES,
} from './jadeData';

export const HuyKJadeVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const activeSceneEntry =
    JADE_STORY_SCENES.find(
      (s) => frame >= s.fromFrame && frame < s.fromFrame + s.durationFrames,
    ) ?? JADE_STORY_SCENES[JADE_STORY_SCENES.length - 1];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: JADE_COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Continuous 107.30s lip-synced voiceover + BGM (stops cleanly at Outro frame 0 = 3219) */}
      <Sequence from={0} durationInFrames={JADE_CONTENT_FRAMES}>
        <Audio src={staticFile('jade-video/voice_jade_sync_48k.wav')} volume={1} />
      </Sequence>

      {/* 22 Cohesive "Ngọc Khí Đông Phương" Deep Cultural Storytelling Scenes */}
      {JADE_STORY_SCENES.map((entry) => (
        <React.Fragment key={entry.scene.id}>
          <Sequence from={entry.fromFrame} durationInFrames={entry.durationFrames}>
            <JadeSceneRenderer scene={entry.scene} />
          </Sequence>
          {entry.sfxOnEnter === 'whoosh' && (
            <Sequence from={entry.fromFrame} durationInFrames={40}>
              <Audio
                src={staticFile('jade-video/obsidian-sfx/silky_whoosh.wav')}
                volume={0.09}
              />
            </Sequence>
          )}
        </React.Fragment>
      ))}

      {/* Persistent Imperial Obsidian-Jade Chrome + 5-Chapter Progress Filament */}
      <Sequence from={0} durationInFrames={JADE_CONTENT_FRAMES}>
        <ImperialChapterChrome
          chapterLabel={activeSceneEntry.scene.chapterLabel}
          totalContentFrames={JADE_CONTENT_FRAMES}
        />
      </Sequence>

      {/* Sc 23 (107.30s - 109.80s): SOP §8 Channel Signature Outro */}
      <Sequence from={JADE_CONTENT_FRAMES} durationInFrames={JADE_OUTRO_FRAMES}>
        <OffthreadVideo
          src={staticFile('outro/signature_outro_real_huyk.mp4')}
          volume={1}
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
