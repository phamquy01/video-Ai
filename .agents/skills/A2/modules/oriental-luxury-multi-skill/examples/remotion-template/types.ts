export interface MontageSegment {
  id: string;
  startSec: number;
  endSec: number;
  kind: 'single_video' | 'split_triptych_host';
  videoSrc?: string;
  objectPosition?: string;
  kicker?: string;
  activeBadge?: string;
  /** Used when kind === 'split_triptych_host' */
  triptychPanels?: Array<{ src: string; label: string }>;
  hostClipSrc?: string;
  hostObjectPosition?: string;
  splitRatioPct?: number;
}

export interface SubjectTitleGroup {
  id: string;
  startSec: number;
  endSec: number;
  kicker?: string;
  activeBadge: string;
  isSplitHost?: boolean;
}

export interface StarPillTab {
  name: string;
  activeFrom: number;
  activeTo: number;
}

export interface StarMontageConfig {
  segments: MontageSegment[];
  titleGroups?: SubjectTitleGroup[];
  starTabs?: StarPillTab[];
  tabsShowFromSec?: number;
  tabsHideAtSec?: number;
  triptychActiveFromSec?: number;
  triptychActiveToSec?: number;
}
