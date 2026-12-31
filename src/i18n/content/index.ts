import type { GuideCategory, GuideSection, SourceItem, TocGroup } from '../../data/types';
import {
  CATEGORY_META,
  GUIDE_MAP,
  GUIDE_SECTIONS,
  SYMPTOM_FILTER_CHIPS,
} from '../../data/guideSections';
import {
  GENERATION_WINDOWS,
  HIV_WINDOW_PERIODS,
  TESTING_METHODS,
} from '../../data/testingData';
import { SOURCES, SOURCE_MAP } from '../../data/sources';
import { MOBILE_GUIDE_CHIPS, TOC_GROUPS } from '../../config/navigation';
import type { LangCode } from '../languages';
import { loadStrings } from '../strings';

export interface ContentBundle {
  sectionFallbacks?: Record<string, 'ar' | 'en'>;
  guideSections: GuideSection[];
  guideMap: Record<string, GuideSection>;
  categoryMeta: Record<
    GuideCategory,
    { label: string; shortLabel: string; colorVar: string; description: string }
  >;
  symptomChips: readonly { id: string; label: string }[];
  windowPeriods: typeof HIV_WINDOW_PERIODS;
  generationWindows: typeof GENERATION_WINDOWS;
  testingMethods: typeof TESTING_METHODS;
  sources: SourceItem[];
  sourceMap: Record<string, SourceItem>;
  tocGroups: TocGroup[];
  mobileChips: { id: string; label: string }[];
}

type ContentData = Omit<ContentBundle, 'guideMap' | 'sourceMap'>;
type LocaleModule = Record<string, any>;
type LocaleModuleLoader = () => Promise<LocaleModule>;

function build(
  guideSections: GuideSection[],
  categoryMeta: ContentBundle['categoryMeta'],
  symptomChips: ContentBundle['symptomChips'],
  windowPeriods: ContentBundle['windowPeriods'],
  generationWindows: ContentBundle['generationWindows'],
  testingMethods: ContentBundle['testingMethods'],
  sources: SourceItem[],
  tocGroups: TocGroup[],
  mobileChips: ContentBundle['mobileChips'],
): ContentBundle {
  return {
    guideSections,
    guideMap: Object.fromEntries(guideSections.map((section) => [section.slug, section])),
    categoryMeta,
    symptomChips,
    windowPeriods,
    generationWindows,
    testingMethods,
    sources,
    sourceMap: Object.fromEntries(sources.map((source) => [source.id, source])),
    tocGroups: tocGroups.map(group => ({
      ...group,
      items: group.items.map(item => item.id === 'testing' ? { ...item, route: '/testing' } : item),
    })),
    mobileChips,
  };
}

function buildTranslated(data: ContentData): ContentBundle {
  return build(
    data.guideSections,
    data.categoryMeta,
    data.symptomChips,
    data.windowPeriods,
    data.generationWindows,
    data.testingMethods,
    data.sources,
    data.tocGroups,
    data.mobileChips,
  );
}

// Keep Arabic ordering. Only request English articles if a whole section is missing.
export async function withFallback(bundle: ContentBundle, lang: LangCode): Promise<ContentBundle> {
  const bySlug = new Map(bundle.guideSections.map((section) => [section.slug, section]));
  const sectionFallbacks: Record<string, 'ar' | 'en'> = {};
  const missingSections = GUIDE_SECTIONS.some(({ slug }) => !bySlug.has(slug));
  const english = lang !== 'en' && missingSections ? await loadContent('en') : undefined;
  const guideSections = GUIDE_SECTIONS.map((ar) => {
    const translated = bySlug.get(ar.slug);
    if (translated) return { ...translated, lastReviewed: translated.lastReviewed ?? ar.lastReviewed };
    const fallback = english?.guideMap[ar.slug] ?? ar;
    sectionFallbacks[ar.slug] = fallback === ar ? 'ar' : 'en';
    return fallback;
  });
  const sourceById = new Map(bundle.sources.map((source) => [source.id, source]));
  const sources = SOURCES.map((ar) => {
    const translated = sourceById.get(ar.id);
    return translated ? { ...translated, lastReviewed: translated.lastReviewed ?? ar.lastReviewed } : ar;
  });
  const strings = await loadStrings(lang);
  // Index completeness: every guide article and main page appears in the TOC,
  // grouped sensibly, in every language — new content can never be forgotten.
  const BODY_RIGHTS = ['hormones-transgender', 'vaginal-health', 'positive-sexual-health', 'female-genital-mutilation', 'menstrual-cycle-mood', 'contraception-choices', 'gynecologist-visit', 'child-marriage', 'beauty-standards'];
  const allItems = bundle.tocGroups.flatMap(group => group.items);
  const byId = new Map(allItems.map(item => [item.id, item]));
  for (const section of guideSections) {
    if (!byId.has(section.slug)) {
      byId.set(section.slug, {
        id: section.slug, label: section.title, route: `/guide/${section.slug}`,
        anchorId: section.slug, keywords: section.searchKeywords ?? section.title,
      });
    }
  }
  const pageItems: Record<string, { label: string; route: string; keywords: string }> = {
    testing: { label: strings['footer.testing'] ?? 'Testing', route: '/testing', keywords: 'testing clinic' },
    prevention: { label: strings['nav.preventionFull'] ?? 'Prevention', route: '/prevention', keywords: 'PrEP PEP condom U=U' },
    vaccines: { label: strings['nav.vaccines'] ?? 'Vaccines', route: '/vaccines', keywords: 'HAV HBV HPV Mpox vaccine' },
    urgent: { label: strings['nav.urgent'] ?? 'Urgent', route: '/urgent', keywords: 'urgent 72' },
    services: { label: strings['nav.services'] ?? 'Services', route: '/services', keywords: 'services quiz' },
    booking: { label: strings['booking.title'] ?? 'Book an appointment', route: '/booking', keywords: 'booking appointment register' },
    news: { label: strings['nav.news'] ?? 'News', route: '/news', keywords: 'news' },
    search: { label: strings['search.title'] ?? 'Search', route: '/search', keywords: 'search' },
    about: { label: strings['nav.about'] ?? 'About', route: '/about', keywords: 'about Merit' },
    contact: { label: strings['nav.contact'] ?? 'Contact', route: '/contact', keywords: 'WhatsApp contact' },
    sources: { label: strings['footer.sources'] ?? 'Sources', route: '/sources', keywords: 'WHO CDC aidsmap' },
    privacy: { label: strings['footer.privacy'] ?? 'Privacy', route: '/privacy', keywords: 'privacy' },
  };
  for (const [id, page] of Object.entries(pageItems)) {
    if (!byId.has(id)) byId.set(id, { id, ...page, isPage: true });
  }
  byId.set('prevention', { ...byId.get('prevention')!, label: pageItems.prevention.label, keywords: pageItems.prevention.keywords });
  byId.set('vaccines', { ...byId.get('vaccines')!, label: pageItems.vaccines.label });
  byId.set('search', { ...byId.get('search')!, label: pageItems.search.label });
  byId.set('about', { ...byId.get('about')!, label: pageItems.about.label });
  const grouped = new Set<string>();
  const tocGroups = bundle.tocGroups
    .filter(group => group.id !== 'body-rights')
    .map(group => ({
      ...group,
      items: group.items
        .filter(item => !BODY_RIGHTS.includes(item.id))
        .map(item => { grouped.add(item.id); return byId.get(item.id) ?? item; }),
    }));
  const bodyGroup = {
    id: 'body-rights',
    title: strings['toc.bodyRights'] ?? 'الجسم والصحة والحقوق',
    items: BODY_RIGHTS.map(id => { grouped.add(id); return byId.get(id)!; }),
  };
  const helpIndex = tocGroups.findIndex(group => group.id === 'help');
  tocGroups.splice(helpIndex < 0 ? tocGroups.length : helpIndex, 0, bodyGroup);
  const help = tocGroups.find(group => group.id === 'help');
  if (help) {
    for (const id of Object.keys(pageItems)) {
      if (!grouped.has(id)) { help.items.push(byId.get(id)!); grouped.add(id); }
    }
    for (const section of guideSections) {
      if (!grouped.has(section.slug)) { help.items.push(byId.get(section.slug)!); grouped.add(section.slug); }
    }
  }
  const chipById = new Map(bundle.mobileChips.map(chip => [chip.id, chip]));
  const mobileChips = guideSections.map(section =>
    chipById.get(section.slug) ?? { id: section.slug, label: section.shortLabel ?? section.title });
  return {
    ...bundle,
    tocGroups,
    mobileChips,
    sectionFallbacks,
    guideSections,
    guideMap: Object.fromEntries(guideSections.map((section) => [section.slug, section])),
    sources,
    sourceMap: Object.fromEntries(sources.map((source) => [source.id, source])),
  };
}

function createCuratedLoader(
  suffix: 'EN' | 'FR' | 'ES' | 'DE' | 'TR',
  guideLoader: LocaleModuleLoader,
  testingLoader: LocaleModuleLoader,
  sourcesLoader: LocaleModuleLoader,
  navigationLoader: LocaleModuleLoader,
): () => Promise<ContentBundle> {
  return async () => {
    const [guide, testing, sources, navigation] = await Promise.all([
      guideLoader(),
      testingLoader(),
      sourcesLoader(),
      navigationLoader(),
    ]);

    return build(
      guide[`GUIDE_SECTIONS_${suffix}`],
      guide[`CATEGORY_META_${suffix}`],
      guide[`SYMPTOM_FILTER_CHIPS_${suffix}`],
      testing[`HIV_WINDOW_PERIODS_${suffix}`],
      testing[`GENERATION_WINDOWS_${suffix}`],
      testing[`TESTING_METHODS_${suffix}`],
      sources[`SOURCES_${suffix}`],
      navigation[`TOC_GROUPS_${suffix}`],
      navigation[`MOBILE_GUIDE_CHIPS_${suffix}`],
    );
  };
}

export const CONTENT_AR: ContentBundle = build(
  GUIDE_SECTIONS,
  CATEGORY_META,
  SYMPTOM_FILTER_CHIPS,
  HIV_WINDOW_PERIODS,
  GENERATION_WINDOWS,
  TESTING_METHODS,
  SOURCES,
  TOC_GROUPS,
  MOBILE_GUIDE_CHIPS,
);

const CURATED_LOADERS: Partial<Record<LangCode, () => Promise<ContentBundle>>> = {
  en: createCuratedLoader(
    'EN',
    () => import('./en/guideSections'),
    () => import('./en/testingData'),
    () => import('./en/sources'),
    () => import('./en/navigation'),
  ),
  fr: createCuratedLoader(
    'FR',
    () => import('./fr/guideSections'),
    () => import('./fr/testingData'),
    () => import('./fr/sources'),
    () => import('./fr/navigation'),
  ),
  es: createCuratedLoader(
    'ES',
    () => import('./es/guideSections'),
    () => import('./es/testingData'),
    () => import('./es/sources'),
    () => import('./es/navigation'),
  ),
  de: createCuratedLoader(
    'DE',
    () => import('./de/guideSections'),
    () => import('./de/testingData'),
    () => import('./de/sources'),
    () => import('./de/navigation'),
  ),
  tr: createCuratedLoader(
    'TR',
    () => import('./tr/guideSections'),
    () => import('./tr/testingData'),
    () => import('./tr/sources'),
    () => import('./tr/navigation'),
  ),
};

const MACHINE_TRANSLATED_LOADERS: Partial<Record<LangCode, () => Promise<ContentData>>> = {
  ur: async () => (await import('./ur')).CONTENT_UR_DATA as ContentData,
  zh: async () => (await import('./zh')).CONTENT_ZH_DATA as ContentData,
  hi: async () => (await import('./hi')).CONTENT_HI_DATA as ContentData,
  sw: async () => (await import('./sw')).CONTENT_SW_DATA as ContentData,
};

const contentPromises: Partial<Record<LangCode, Promise<ContentBundle>>> = {};

/** Load each locale only on demand to keep the initial app bundle small. */
export function loadContent(lang: LangCode): Promise<ContentBundle> {
  if (lang === 'ar') return Promise.resolve(CONTENT_AR);
  if (contentPromises[lang]) return contentPromises[lang]!;

  const curatedLoader = CURATED_LOADERS[lang];
  if (curatedLoader) {
    contentPromises[lang] = curatedLoader().then(bundle => withFallback(bundle, lang));
    return contentPromises[lang]!;
  }

  const translatedLoader = MACHINE_TRANSLATED_LOADERS[lang];
  if (translatedLoader) {
    contentPromises[lang] = translatedLoader().then(buildTranslated).then(bundle => withFallback(bundle, lang));
    return contentPromises[lang]!;
  }


  // Languages without a reviewed content bundle remain disabled in the switcher.
  return Promise.resolve(CONTENT_AR);
}

// Keep the Arabic maps referenced so tree-shaking never drops them.
export const ARABIC_MAPS = { GUIDE_MAP, SOURCE_MAP };
