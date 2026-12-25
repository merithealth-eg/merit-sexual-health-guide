export type GuideCategory =
  | 'basics'
  | 'viral'
  | 'bacterial'
  | 'parasitic'
  | 'lookalikes';

export type GuideIconName =
  | 'file-text'
  | 'heart-pulse'
  | 'scale'
  | 'ribbon'
  | 'activity'
  | 'circle-dot-dashed'
  | 'dna'
  | 'circle-dot'
  | 'bug'
  | 'stethoscope'
  | 'info';

export type CalloutTone = 'info' | 'note' | 'urgent' | 'safe';

export interface GuideSubsection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: { tone: CalloutTone; title?: string; text: string };
}

export interface GuideSection {
  id: string;
  slug: string;
  category: GuideCategory;
  kicker?: string;
  title: string;
  englishTag?: string;
  shortLabel: string;
  icon: GuideIconName;
  summary: string;
  paragraphs?: string[];
  transmitYes?: string[];
  transmitNo?: string[];
  subsections?: GuideSubsection[];
  callout?: { tone: CalloutTone; title?: string; text: string };
  testNameCopy?: { label: string; value: string }[];
  sourceIds?: string[];
  symptomTags?: string[];
  reviewDate?: string;
  readingMinutes: number;
  searchKeywords: string;
  isInfection?: boolean;
}

export interface SourceItem {
  id: string;
  org: 'WHO' | 'CDC';
  title: string;
  url: string;
  note?: string;
  lastChecked?: string;
}

export interface WindowPeriodItem {
  id: string;
  name: string;
  englishName: string;
  rangeLabel: string;
  minDays: number;
  maxDays: number;
  description: string;
}

export interface TocGroup {
  id: string;
  title: string;
  items: {
    id: string;
    label: string;
    tag?: string;
    route: string;
    anchorId?: string;
    isPage?: boolean;
    keywords: string;
  }[];
}
