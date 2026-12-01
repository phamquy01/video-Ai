export type SafeZoneMode = 'classic_12pct' | 'reels_safe_22pct';

export type MotifPreset =
  | 'teardrop'
  | 'heart'
  | 'clover_quatrefoil'
  | 'oval_link'
  | 'diamond_marquise'
  | 'serpent_drop'
  | 'custom';

export type QuadrantPosition =
  | 'top_left'
  | 'top_right'
  | 'bottom_left'
  | 'bottom_right';

export interface MediaSlot {
  src?: string;
  mediaType?: 'video' | 'image';
  startFromSec?: number;
  muted?: boolean;
  objectPosition?: string;
  captionHint?: string;
}

export interface SubtitlePillCue {
  startSec: number;
  endSec: number;
  lines: string[];
}

export interface HeritageMeta {
  title: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  safeZoneMode?: SafeZoneMode;
  subtitleBottomPct?: string;
  sfxBasePath?: string;
  bgmVolumeDb?: number;
  channelWatermark?: string;
}

export interface HeritageAudioConfig {
  voiceoverPath?: string;
  bgmPath?: string;
  stopBgmOnDisclaimer?: boolean;
  bgmFadeOutSec?: number;
}

interface BaseScene {
  id: string;
  startSec: number;
  endSec: number;
}

export interface SplitHorizonHookScene extends BaseScene {
  type: 'split_horizon_hook';
  kicker?: string;
  heroTitle: string;
  heroItalicSub?: string;
  straddleYear: string;
  straddleRevealSec: number;
  splitRatioY?: number;
  topMedia?: MediaSlot;
  bottomMedia?: MediaSlot;
}

export interface ArchivalPressCardScene extends BaseScene {
  type: 'archival_press_card';
  kicker?: string;
  cardImageSrc?: string;
  cardVideoSrc?: string;
  cardVideoStartSec?: number;
  cardMasthead?: string;
  cardSubhead?: string;
  cardHeadline?: string;
  cardColumns?: string[];
  portraitSrc?: string;
  productSrc?: string;
  cardTiltDeg?: number;
  subjectName: string;
  subjectItalicAction?: string;
  subjectRevealSec?: number;
}

export interface MotifTraitItem {
  text: string;
  highlight?: boolean;
  revealSec: number;
}

export interface SvgMotifOutlineRevealScene extends BaseScene {
  type: 'svg_motif_outline_reveal';
  motifPreset: MotifPreset;
  customSvgPath?: string;
  productCutoutSrc?: string;
  hideCutout?: boolean;
  blendMode?: 'normal' | 'screen';
  traits: MotifTraitItem[];
  drawStartSec: number;
  drawEndSec: number;
  phaseSplitSec?: number;
  finalTitle?: string;
  finalItalicSub?: string;
}

export interface ElementToGoldMorphScene extends BaseScene {
  type: 'element_to_gold_morph';
  backdropTone?: 'midnight_hydro' | 'velvet_noir';
  elementKind?: 'water_drop' | 'custom_image';
  inspirationSrc?: string;
  goldSingleCutoutSrc?: string;
  blendMode?: 'normal' | 'screen';
  headline: string;
  italicBefore?: string;
  italicAfter: string;
  morphStartSec: number;
  morphDurationSec?: number;
}

export interface QuadrantTraitItem {
  position: QuadrantPosition;
  text: string;
  tone?: 'white' | 'cream';
  revealSec: number;
}

export interface QuadrantTraitShowcaseScene extends BaseScene {
  type: 'quadrant_trait_showcase';
  goldSingleCutoutSrc?: string;
  hideCutout?: boolean;
  blendMode?: 'normal' | 'screen';
  quadrants: QuadrantTraitItem[];
}

export interface FramedEraCounterScene extends BaseScene {
  type: 'framed_era_counter';
  entryFlash?: boolean;
  frameMedia?: MediaSlot;
  originYear: number;
  targetYear: number;
  rollStartSec?: number;
  rollDurationSec?: number;
  kickerLabel: string;
  italicComeback?: string;
}

export interface EncoreHeroLockupScene extends BaseScene {
  type: 'encore_hero_lockup';
  entryFlash?: boolean;
  headlineTop: string;
  headlineBottom: string;
  productCutoutSrc?: string;
  hideCutout?: boolean;
  blendMode?: 'normal' | 'screen';
  signatureText?: string;
}

export interface CopyrightDisclaimerSlateScene extends BaseScene {
  type: 'copyright_disclaimer_slate';
  muteBgm?: boolean;
  badgeLabel: string;
  hostMedia?: MediaSlot;
}

export type HeritageScene =
  | SplitHorizonHookScene
  | ArchivalPressCardScene
  | SvgMotifOutlineRevealScene
  | ElementToGoldMorphScene
  | QuadrantTraitShowcaseScene
  | FramedEraCounterScene
  | EncoreHeroLockupScene
  | CopyrightDisclaimerSlateScene;

export interface HeritageBackdropClip {
  id: string;
  src: string;
  startSec: number;
  endSec: number;
  mediaStartSec?: number;
  opacity?: number;
}

export interface HeritageStoryboard {
  meta: HeritageMeta;
  audio?: HeritageAudioConfig;
  backdropClips?: HeritageBackdropClip[];
  scenes: HeritageScene[];
  subtitles: SubtitlePillCue[];
}
