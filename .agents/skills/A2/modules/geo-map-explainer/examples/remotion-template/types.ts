export type EaseMode = 'easeInOut' | 'linear';

export interface GeoStoryboardMeta {
  title: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  /** Path inside Remotion public/ containing tiles/{z}/{y}/{x}.jpg */
  tileBasePath?: string;
  /** Path inside Remotion public/ for voiceover audio */
  voiceoverPath?: string;
  /** Path inside Remotion public/ for background music loop */
  bgmPath?: string;
  /** Folder inside Remotion public/ containing synthesized SFX wavs */
  sfxBasePath?: string;
  /** Target BGM level relative to full scale (e.g. -24) */
  bgmVolumeDb?: number;
}

export interface CameraKeyframe {
  timeSec: number;
  /** Longitude in degrees (unwrapped across worlds allowed for Pacific pans) */
  lon: number;
  lat: number;
  /** Web Mercator fractional zoom level (recommended 1.5 .. 9.0) */
  zoom: number;
  easing?: EaseMode;
}

export type LonLat = [number, number];

export interface PolygonOverlay {
  id: string;
  /** ISO 3166-1 alpha-3 code matching extracted Natural Earth polygons.json */
  isoA3?: string;
  /** Custom inline ring list: [[[lon, lat], ...]] for lakes, canals, hubs */
  coordinates?: LonLat[][];
  startSec: number;
  endSec: number;
  fadeInSec?: number;
  fadeOutSec?: number;
  color: string;
  strokeColor?: string;
  fillOpacity?: number;
  strokeWidth?: number;
  morphToColor?: string;
  morphStartSec?: number;
  morphEndSec?: number;
}

export interface RouteOverlay {
  id: string;
  style: 'glow_arc' | 'dashed_measure';
  waypoints: LonLat[];
  startSec: number;
  drawDurationSec: number;
  endSec: number;
  fadeOutSec?: number;
  color: string;
  strokeWidth?: number;
  label?: string;
  labelOffsetPx?: [number, number];
}

export interface RadarPulseOverlay {
  id: string;
  lon: number;
  lat: number;
  startSec: number;
  endSec: number;
  color: string;
  maxRadiusPx?: number;
  ringCount?: number;
  periodSec?: number;
}

export interface QueueDotsOverlay {
  id: string;
  from: LonLat;
  to: LonLat;
  count: number;
  startSec: number;
  intervalSec: number;
  endSec: number;
  primaryColor?: string;
  alternateColor?: string;
  dotRadiusPx?: number;
}

export interface MapLabelOverlay {
  id: string;
  text: string;
  lon: number;
  lat: number;
  startSec: number;
  endSec: number;
  color?: string;
  fontSizePx?: number;
  pulse?: boolean;
  offsetPx?: [number, number];
}

export interface BaseCard {
  id: string;
  startSec: number;
  endSec: number;
  /** Top anchor as percentage of viewport height (default ~21-24%) */
  topPercent?: number;
}

export interface HeroNumberCard extends BaseCard {
  type: 'hero_number';
  text: string;
}

export interface KpiCountUpCard extends BaseCard {
  type: 'kpi_countup';
  title: string;
  subtitle?: string;
  fromValue: number;
  toValue: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  countDurationSec?: number;
}

export interface ComparisonBarItem {
  label: string;
  valueText: string;
  ratio: number;
  color: string;
  delaySec?: number;
}

export interface ComparisonBarCardData extends BaseCard {
  type: 'comparison_bar';
  title: string;
  bars: ComparisonBarItem[];
}

export interface LineChartPoint {
  /** Normalized horizontal coordinate inside plot (0 = left, 1 = right) */
  xRatio: number;
  /** Normalized vertical coordinate inside plot (0 = top, 1 = bottom) */
  yRatio: number;
  label: string;
  isClimax?: boolean;
  revealDelaySec?: number;
}

export interface LineChartCardData extends BaseCard {
  type: 'line_chart';
  title: string;
  lineColor?: string;
  points: LineChartPoint[];
}

export type StoryboardCard =
  | HeroNumberCard
  | KpiCountUpCard
  | ComparisonBarCardData
  | LineChartCardData;

export type SfxId =
  | 'sub_boom'
  | 'whoosh'
  | 'cash_chime'
  | 'soft_tick'
  | 'pop'
  | 'radar_ping'
  | 'foghorn_swell';

export interface SfxCue {
  timeSec: number;
  sfxId: SfxId;
  volumeDb?: number;
}

export interface GeoStoryboard {
  meta: GeoStoryboardMeta;
  cameraKeyframes: CameraKeyframe[];
  polygons?: PolygonOverlay[];
  routes?: RouteOverlay[];
  radars?: RadarPulseOverlay[];
  queues?: QueueDotsOverlay[];
  labels?: MapLabelOverlay[];
  cards?: StoryboardCard[];
  sfxCues?: SfxCue[];
}

export interface GeoJsonGeometry {
  type: 'Polygon' | 'MultiPolygon';
  coordinates: LonLat[][] | LonLat[][][];
}

export type PolygonGeoJsonMap = Record<string, GeoJsonGeometry>;
