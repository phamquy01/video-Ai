export interface PodcastStoryboardMeta {
  title: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  /** Optional relative path inside Remotion public/ for voiceover audio */
  voiceoverPath?: string;
  /** Optional relative path inside Remotion public/ for minimalist felt-piano loop */
  bgmPath?: string;
  /** Folder inside Remotion public/ holding synthesized WAV cues */
  sfxBasePath?: string;
  /** Base BGM volume relative to voice (e.g. -20 dB) */
  bgmVolumeDb?: number;
  /** Custom CSS fontFamily override (defaults to bundled Montserrat) */
  fontFamily?: string;
}

export type ShotRole = 'cam_a' | 'cam_b' | 'broll';
export type ShotMediaType = 'video' | 'image' | 'solid';
export type ShotTransitionType = 'hard_cut' | 'cross_dissolve';
export type LuminanceTone = 'dark' | 'light';

export interface PodcastShot {
  id: string;
  role: ShotRole;
  mediaType: ShotMediaType;
  /** Relative file path inside Remotion public/ when mediaType is video or image */
  src?: string;
  /** In-point inside source video in seconds (for video role clips) */
  mediaStartSec?: number;
  startSec: number;
  endSec: number;
  transitionIn: ShotTransitionType;
  transitionDurationSec?: number;
  /** Tag frame brightness so typography polarity switches automatically */
  bgLuminance: LuminanceTone;
  kenBurnsScaleFrom?: number;
  kenBurnsScaleTo?: number;
  solidFallbackColor?: string;
}

export type StackZone = 'top_shelf' | 'upper_sky' | 'mid_focus' | 'lower_chest';
export type StackPolarity = 'auto' | 'light_on_dark' | 'dark_on_light';
export type TypoTier = 'hero' | 'micro';

export interface StackSegment {
  text: string;
  tier: TypoTier;
  appearSec: number;
  gapLeftPx?: number;
}

export interface StackRow {
  marginTopPx?: number;
  segments: StackSegment[];
}

export interface TextStackCluster {
  id: string;
  startSec: number;
  endSec: number;
  zone: StackZone;
  polarity: StackPolarity;
  align?: 'center' | 'left';
  fadeOutSec?: number;
  rows: StackRow[];
}

export type PodcastSfxId =
  | 'soft_chime'
  | 'warm_swell'
  | 'air_shimmer'
  | 'page_breath';

export interface PodcastAudioCue {
  timeSec: number;
  sfxId: PodcastSfxId;
  volumeDb?: number;
}

export interface PodcastStoryboard {
  meta: PodcastStoryboardMeta;
  shots: PodcastShot[];
  textStacks: TextStackCluster[];
  audioCues?: PodcastAudioCue[];
}
