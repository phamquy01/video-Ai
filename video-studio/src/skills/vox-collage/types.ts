export type VoxTransitionType = 'slide_wipe' | 'hard_cut' | 'fade';

export type CutoutFallbackIcon =
  | 'portrait'
  | 'cash_stack'
  | 'truck'
  | 'landfill'
  | 'trash_bag'
  | 'monument_de'
  | 'monument_us';

export interface VoxMasthead {
  left: string;
  center: string;
  right: string;
}

export interface VoxStoryboardMeta {
  title: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  masthead: VoxMasthead;
  voiceoverPath?: string;
  bgmPath?: string;
  sfxBasePath?: string;
  bgmVolumeDb?: number;
}

export interface VoxSceneBase {
  id: string;
  startSec: number;
  endSec: number;
  transitionIn: VoxTransitionType;
  transitionDurationSec?: number;
  subtitleText?: string;
  subtitleDelaySec?: number;
  cutoutSrc?: string;
  fallbackIcon?: CutoutFallbackIcon;
}

export interface HeroCutoutCircleScene extends VoxSceneBase {
  template: 'hero_cutout_circle';
  headline: string;
  circleColor?: string;
  tagPrimary?: string;
  tagSecondary?: string;
}

export interface BigStatKineticScene extends VoxSceneBase {
  template: 'big_stat_kinetic';
  statText: string;
  kickerText?: string;
  kickerColor?: string;
  statColor?: string;
  subheadline?: string;
  useSerif?: boolean;
  showCompass?: boolean;
  showBurstLines?: boolean;
  secondaryIcon?: CutoutFallbackIcon;
}

export interface MoneyStampStatScene extends VoxSceneBase {
  template: 'money_stamp_stat';
  headline: string;
  subheadline?: string;
  headlineCondensed?: boolean;
  stampText?: string;
  circleColor?: string;
  tagPrimary?: string;
  tagSecondary?: string;
}

export interface VintageMapCutoutScene extends VoxSceneBase {
  template: 'vintage_map_cutout';
  headline: string;
  subheadline?: string;
  pinLabel: string;
}

export interface BarDatum {
  label: string;
  valueText: string;
  heightRatio: number;
  color: string;
  delaySec?: number;
}

export interface EditorialBarChartScene extends VoxSceneBase {
  template: 'editorial_bar_chart';
  headline: string;
  subheadline?: string;
  bars: BarDatum[];
}

export interface ScrapbookTile {
  badge: string;
  cutoutSrc?: string;
  fallbackIcon?: CutoutFallbackIcon;
}

export interface ScrapbookCollageSplitScene extends VoxSceneBase {
  template: 'scrapbook_collage_split';
  equationText: string;
  tiles: ScrapbookTile[];
}

export interface DualCompareItem {
  country: string;
  stat: string;
  cutoutSrc?: string;
  fallbackIcon?: CutoutFallbackIcon;
  delaySec?: number;
}

export interface DualCircleCompareScene extends VoxSceneBase {
  template: 'dual_circle_compare';
  headline: string;
  items: DualCompareItem[];
}

export interface TornNewspaperClippingScene extends VoxSceneBase {
  template: 'torn_newspaper_clipping';
  paperName: string;
  section?: string;
  date?: string;
  articleHeadline: string;
  leftCol?: string;
  rightCol?: string;
  sourceNote?: string;
}

export interface FullRedPunchScene extends VoxSceneBase {
  template: 'full_red_punch';
  lines: string[];
}

export interface EditorialQuoteCardScene extends VoxSceneBase {
  template: 'editorial_quote_card';
  quoteText: string;
  authorName: string;
  authorTitle?: string;
}

export interface ClosingLine {
  text: string;
  color?: string;
}

export interface ClosingThesisScene extends VoxSceneBase {
  template: 'closing_thesis';
  lines: ClosingLine[];
  kickerItalic?: string;
}

export type VoxScene =
  | HeroCutoutCircleScene
  | BigStatKineticScene
  | MoneyStampStatScene
  | VintageMapCutoutScene
  | EditorialBarChartScene
  | ScrapbookCollageSplitScene
  | DualCircleCompareScene
  | TornNewspaperClippingScene
  | FullRedPunchScene
  | EditorialQuoteCardScene
  | ClosingThesisScene;

export type VoxSfxId =
  | 'paper_slide'
  | 'stamp_thud'
  | 'shutter_click'
  | 'marker_swipe'
  | 'coin_clink';

export interface VoxSfxCue {
  timeSec: number;
  sfxId: VoxSfxId;
  volumeDb?: number;
}

export interface VoxStoryboard {
  meta: VoxStoryboardMeta;
  scenes: VoxScene[];
  sfxCues?: VoxSfxCue[];
}
