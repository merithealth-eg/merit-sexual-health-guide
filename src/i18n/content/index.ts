import type { GuideCategory, GuideSection, SourceItem, TocGroup } from '../../data/types';
import {
  CATEGORY_META,
  GUIDE_MAP,
  GUIDE_SECTIONS,
  SYMPTOM_FILTER_CHIPS,
} from '../../data/guideSections';
import { QUICK_SUMMARIES, type QuickSummary } from '../../data/quickSummaries';
import {
  GENERATION_WINDOWS,
  HIV_WINDOW_PERIODS,
  TESTING_METHODS,
} from '../../data/testingData';
import { SOURCES, SOURCE_MAP } from '../../data/sources';
import { MOBILE_GUIDE_CHIPS, TOC_GROUPS } from '../../config/navigation';
import type { LangCode } from '../languages';
import { GUIDE_SECTIONS_EN, CATEGORY_META_EN, SYMPTOM_FILTER_CHIPS_EN } from './en/guideSections';
import { QUICK_SUMMARIES_EN } from './en/quickSummaries';
import {
  GENERATION_WINDOWS_EN,
  HIV_WINDOW_PERIODS_EN,
  TESTING_METHODS_EN,
} from './en/testingData';
import { SOURCES_EN } from './en/sources';
import { MOBILE_GUIDE_CHIPS_EN, TOC_GROUPS_EN } from './en/navigation';
import { GUIDE_SECTIONS_FR, CATEGORY_META_FR, SYMPTOM_FILTER_CHIPS_FR } from './fr/guideSections';
import { QUICK_SUMMARIES_FR } from './fr/quickSummaries';
import { GENERATION_WINDOWS_FR, HIV_WINDOW_PERIODS_FR, TESTING_METHODS_FR } from './fr/testingData';
import { SOURCES_FR } from './fr/sources';
import { MOBILE_GUIDE_CHIPS_FR, TOC_GROUPS_FR } from './fr/navigation';
import { GUIDE_SECTIONS_ES, CATEGORY_META_ES, SYMPTOM_FILTER_CHIPS_ES } from './es/guideSections';
import { QUICK_SUMMARIES_ES } from './es/quickSummaries';
import { GENERATION_WINDOWS_ES, HIV_WINDOW_PERIODS_ES, TESTING_METHODS_ES } from './es/testingData';
import { SOURCES_ES } from './es/sources';
import { MOBILE_GUIDE_CHIPS_ES, TOC_GROUPS_ES } from './es/navigation';
import { GUIDE_SECTIONS_DE, CATEGORY_META_DE, SYMPTOM_FILTER_CHIPS_DE } from './de/guideSections';
import { QUICK_SUMMARIES_DE } from './de/quickSummaries';
import { GENERATION_WINDOWS_DE, HIV_WINDOW_PERIODS_DE, TESTING_METHODS_DE } from './de/testingData';
import { SOURCES_DE } from './de/sources';
import { MOBILE_GUIDE_CHIPS_DE, TOC_GROUPS_DE } from './de/navigation';
import { GUIDE_SECTIONS_TR, CATEGORY_META_TR, SYMPTOM_FILTER_CHIPS_TR } from './tr/guideSections';
import { QUICK_SUMMARIES_TR } from './tr/quickSummaries';
import { GENERATION_WINDOWS_TR, HIV_WINDOW_PERIODS_TR, TESTING_METHODS_TR } from './tr/testingData';
import { SOURCES_TR } from './tr/sources';
import { MOBILE_GUIDE_CHIPS_TR, TOC_GROUPS_TR } from './tr/navigation';

export interface ContentBundle {
  guideSections: GuideSection[];
  guideMap: Record<string, GuideSection>;
  categoryMeta: Record<
    GuideCategory,
    { label: string; shortLabel: string; colorVar: string; description: string }
  >;
  symptomChips: readonly { id: string; label: string }[];
  quickSummaries: Record<string, QuickSummary>;
  windowPeriods: typeof HIV_WINDOW_PERIODS;
  generationWindows: typeof GENERATION_WINDOWS;
  testingMethods: typeof TESTING_METHODS;
  sources: SourceItem[];
  sourceMap: Record<string, SourceItem>;
  tocGroups: TocGroup[];
  mobileChips: { id: string; label: string }[];
}

function build(
  guideSections: GuideSection[],
  categoryMeta: ContentBundle['categoryMeta'],
  symptomChips: ContentBundle['symptomChips'],
  quickSummaries: ContentBundle['quickSummaries'],
  windowPeriods: ContentBundle['windowPeriods'],
  generationWindows: ContentBundle['generationWindows'],
  testingMethods: ContentBundle['testingMethods'],
  sources: SourceItem[],
  tocGroups: TocGroup[],
  mobileChips: ContentBundle['mobileChips'],
): ContentBundle {
  return {
    guideSections,
    guideMap: Object.fromEntries(guideSections.map((s) => [s.slug, s])),
    categoryMeta,
    symptomChips,
    quickSummaries,
    windowPeriods,
    generationWindows,
    testingMethods,
    sources,
    sourceMap: Object.fromEntries(sources.map((s) => [s.id, s])),
    tocGroups,
    mobileChips,
  };
}

export const CONTENT_AR: ContentBundle = build(
  GUIDE_SECTIONS,
  CATEGORY_META,
  SYMPTOM_FILTER_CHIPS,
  QUICK_SUMMARIES,
  HIV_WINDOW_PERIODS,
  GENERATION_WINDOWS,
  TESTING_METHODS,
  SOURCES,
  TOC_GROUPS,
  MOBILE_GUIDE_CHIPS,
);

export const CONTENT_EN: ContentBundle = build(
  GUIDE_SECTIONS_EN,
  CATEGORY_META_EN,
  SYMPTOM_FILTER_CHIPS_EN,
  QUICK_SUMMARIES_EN,
  HIV_WINDOW_PERIODS_EN,
  GENERATION_WINDOWS_EN,
  TESTING_METHODS_EN,
  SOURCES_EN,
  TOC_GROUPS_EN,
  MOBILE_GUIDE_CHIPS_EN,
);

export const CONTENT_FR: ContentBundle = build(
  GUIDE_SECTIONS_FR,
  CATEGORY_META_FR,
  SYMPTOM_FILTER_CHIPS_FR,
  QUICK_SUMMARIES_FR,
  HIV_WINDOW_PERIODS_FR,
  GENERATION_WINDOWS_FR,
  TESTING_METHODS_FR,
  SOURCES_FR,
  TOC_GROUPS_FR,
  MOBILE_GUIDE_CHIPS_FR,
);

export const CONTENT_ES: ContentBundle = build(
  GUIDE_SECTIONS_ES,
  CATEGORY_META_ES,
  SYMPTOM_FILTER_CHIPS_ES,
  QUICK_SUMMARIES_ES,
  HIV_WINDOW_PERIODS_ES,
  GENERATION_WINDOWS_ES,
  TESTING_METHODS_ES,
  SOURCES_ES,
  TOC_GROUPS_ES,
  MOBILE_GUIDE_CHIPS_ES,
);

export const CONTENT_DE: ContentBundle = build(
  GUIDE_SECTIONS_DE,
  CATEGORY_META_DE,
  SYMPTOM_FILTER_CHIPS_DE,
  QUICK_SUMMARIES_DE,
  HIV_WINDOW_PERIODS_DE,
  GENERATION_WINDOWS_DE,
  TESTING_METHODS_DE,
  SOURCES_DE,
  TOC_GROUPS_DE,
  MOBILE_GUIDE_CHIPS_DE,
);

export const CONTENT_TR: ContentBundle = build(
  GUIDE_SECTIONS_TR,
  CATEGORY_META_TR,
  SYMPTOM_FILTER_CHIPS_TR,
  QUICK_SUMMARIES_TR,
  HIV_WINDOW_PERIODS_TR,
  GENERATION_WINDOWS_TR,
  TESTING_METHODS_TR,
  SOURCES_TR,
  TOC_GROUPS_TR,
  MOBILE_GUIDE_CHIPS_TR,
);

/**
 * Fill any missing translated piece from the Arabic source. Guide sections,
 * quick summaries and references are matched by slug/id, so a language that has
 * not translated a section yet shows the Arabic one instead of nothing. Medical
 * text is never machine-translated in the browser: a section either has a
 * written translation or falls back to the reviewed Arabic.
 */
function withArabicFallback(bundle: ContentBundle): ContentBundle {
  const bySlug = new Map(bundle.guideSections.map((s) => [s.slug, s]));
  const guideSections = GUIDE_SECTIONS.map((ar) => bySlug.get(ar.slug) ?? ar);
  const quickSummaries = { ...QUICK_SUMMARIES, ...bundle.quickSummaries };
  const sourceById = new Map(bundle.sources.map((s) => [s.id, s]));
  const sources = SOURCES.map((ar) => sourceById.get(ar.id) ?? ar);
  return {
    ...bundle,
    guideSections,
    guideMap: Object.fromEntries(guideSections.map((s) => [s.slug, s])),
    quickSummaries,
    sources,
    sourceMap: Object.fromEntries(sources.map((s) => [s.id, s])),
  };
}

export function getContent(lang: LangCode): ContentBundle {
  if (lang === 'en') return withArabicFallback(CONTENT_EN);
  if (lang === 'fr') return withArabicFallback(CONTENT_FR);
  if (lang === 'es') return withArabicFallback(CONTENT_ES);
  if (lang === 'de') return withArabicFallback(CONTENT_DE);
  if (lang === 'tr') return withArabicFallback(CONTENT_TR);
  return CONTENT_AR;
}

// Keep the Arabic maps referenced so tree-shaking never drops them.
export const ARABIC_MAPS = { GUIDE_MAP, SOURCE_MAP };
