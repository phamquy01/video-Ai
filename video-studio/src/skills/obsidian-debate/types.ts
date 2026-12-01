export type StageMode = 'full_dark' | 'split_speaker';

export type CaptionTokenStyle = 'caps_sans' | 'italic_serif';

export interface CaptionToken {
  text: string;
  style: CaptionTokenStyle;
}

export interface MixedCaption {
  id: string;
  startSec: number;
  endSec: number;
  tokens: CaptionToken[];
}

export interface SpeakerClip {
  id: string;
  mediaType: 'video' | 'image' | 'solid';
  src?: string;
  mediaStartSec?: number;
  startSec: number;
  endSec: number;
  objectPositionY?: string;
  solidFallbackColor?: string;
}

export type ObsidianIconName =
  | 'scales'
  | 'search'
  | 'stethoscope'
  | 'eye'
  | 'courthouse'
  | 'factory'
  | 'pill'
  | 'document'
  | 'megaphone'
  | 'user'
  | 'revolving_arrows';

export interface ObsidianPill {
  label: string;
  icon?: ObsidianIconName;
  active?: boolean;
}

export interface ObsidianBeatBase {
  id: string;
  beatNumber: string;
  kickerLabel: string;
  stageMode: StageMode;
  startSec: number;
  endSec: number;
}

export interface ObsidianBackdropClip {
  id: string;
  src: string;
  startSec: number;
  endSec: number;
  mediaStartSec?: number;
  opacity?: number;
}

export interface PhotoStatSplitBeat extends ObsidianBeatBase {
  template: 'photo_stat_split';
  subtitleAbove?: string;
  heroText: string;
  heroSuffix?: string;
  heroItalicWord?: string;
  photoSrc?: string;
  photoVideoSrc?: string;
  photoVideoStartSec?: number;
  photoIcon?: ObsidianIconName;
  photoCaptionTop?: string;
  photoCaptionBottom?: string;
}

export interface ScaleBarItem {
  label: string;
  badgeInside?: string;
  heightRatio: number;
  tone: 'muted' | 'coral_warning' | 'gold';
  delaySec?: number;
}

export interface VerticalScaleBarsBeat extends ObsidianBeatBase {
  template: 'vertical_scale_bars';
  bars: ScaleBarItem[];
}

export interface IconPillsFocusBeat extends ObsidianBeatBase {
  template: 'icon_pills_focus';
  icon: ObsidianIconName;
  pills?: ObsidianPill[];
}

export interface EditorialStatementPillsBeat extends ObsidianBeatBase {
  template: 'editorial_statement_pills';
  headlineTokens: CaptionToken[];
  pills?: ObsidianPill[];
}

export interface FlowNodeItem {
  label: string;
  icon: ObsidianIconName;
  active?: boolean;
}

export interface ProcessFlowNodesBeat extends ObsidianBeatBase {
  template: 'process_flow_nodes';
  nodes: FlowNodeItem[];
}

export interface HorizontalYearTimelineBeat extends ObsidianBeatBase {
  template: 'horizontal_year_timeline';
  startYear: string;
  endYear: string;
  subLabel?: string;
}

export interface QuotePart {
  text: string;
  highlight?: boolean;
}

export interface DarkQuoteCardBeat extends ObsidianBeatBase {
  template: 'dark_quote_card';
  quoteParts?: QuotePart[];
  quoteText: string;
  attribution?: string;
}

export interface CycleNode {
  label: string;
  icon: ObsidianIconName;
}

export interface RevolvingDoorCycleBeat extends ObsidianBeatBase {
  template: 'revolving_door_cycle';
  leftNode: CycleNode;
  rightNode: CycleNode;
}

export interface HeroMetricPillsBeat extends ObsidianBeatBase {
  template: 'hero_metric_pills';
  metricText: string;
  metricSuffix?: string;
  pills?: ObsidianPill[];
}

export type ObsidianBeat =
  | PhotoStatSplitBeat
  | VerticalScaleBarsBeat
  | IconPillsFocusBeat
  | EditorialStatementPillsBeat
  | ProcessFlowNodesBeat
  | HorizontalYearTimelineBeat
  | DarkQuoteCardBeat
  | RevolvingDoorCycleBeat
  | HeroMetricPillsBeat;

export type ObsidianSfxId =
  | 'silky_whoosh'
  | 'glass_tick'
  | 'node_ping'
  | 'deep_pulse';

export interface ObsidianSfxCue {
  timeSec: number;
  sfxId: ObsidianSfxId;
  volumeDb?: number;
}

export interface ObsidianStoryboardMeta {
  title: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  voiceoverPath?: string;
  bgmPath?: string;
  sfxBasePath?: string;
  bgmVolumeDb?: number;
}

export interface ObsidianStoryboard {
  meta: ObsidianStoryboardMeta;
  backdropClips?: ObsidianBackdropClip[];
  speakerClips?: SpeakerClip[];
  beats: ObsidianBeat[];
  captions: MixedCaption[];
  sfxCues?: ObsidianSfxCue[];
}
