import { useMemo } from 'react';
import { PEP_URGENCY, PEP_DETAILS, PREP_DETAILS } from '../data/preventionDetails';
import { SEARCH_SYNONYMS } from '../data/searchSynonyms';
import { buildSnippet, normalizeArabic } from '../utils/normalizeArabic';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { STATIC_PAGES_EN } from '../i18n/content/en/search';
import { STATIC_PAGES_FR } from '../i18n/content/fr/search';
import { STATIC_PAGES_ES } from '../i18n/content/es/search';
import { STATIC_PAGES_DE } from '../i18n/content/de/search';
import { STATIC_PAGES_TR } from '../i18n/content/tr/search';

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  englishTag?: string;
  route: string;
  snippet: string;
  score: number;
  categoryLabel: string;
  isPage?: boolean;
}

const STATIC_PAGE_TRANSLATION_KEYS: Record<string, { title: string; description: string }> = {
  testing: { title: 'testing.title', description: 'testing.metaDescription' },
  prevention: { title: 'prevention.title', description: 'prevention.metaDescription' },
  urgent: { title: 'urgent.title', description: 'urgent.metaDescription' },
  contact: { title: 'contact.title', description: 'contact.metaDescription' },
  privacy: { title: 'privacy.title', description: 'privacy.metaDescription' },
  sources: { title: 'sources.title', description: 'sources.metaDescription' },
  about: { title: 'about.title', description: 'about.metaDescription' },
};

const STATIC_PAGES = [
  {
    id: 'testing',
    title: 'اعرف أقرب مكان للفحص ومتى يجب الفحص؟',
    subtitle: 'صفحة مخصصة',
    route: '/testing',
    text: 'لا يوجد تحليل واحد يكشف كل العدوى. مواعيد فحص HIV: اختبار PCR (NAT) من 10 إلى 33 يوماً، والاختبار السريع من الجيل الرابع 14 يوماً، واختبار الجيل الثالث 28 يوماً، واختبار الجيل الثاني 56 يوماً.',
    keywords: 'فحص تحليل متى يجب الفحص بعد 14 يوم NAT NAAT PCR HIV منزلي سريع',
  },
  {
    id: 'prevention',
    title: 'الوقاية واللقاحات وPrEP/PEP',
    subtitle: 'صفحة مخصصة',
    route: '/prevention',
    text: 'استخدام الواقي الذكري والحواجز الفموية، التطعيم ضد التهاب الكبد B وHPV، الوقاية قبل التعرض PrEP وبعد التعرض PEP خلال 72 ساعة، مبدأ U=U، عدم مشاركة الإبر.',
    keywords: 'وقاية واقي كوندوم تطعيم لقاح PrEP PEP 2-1-1 U=U ابر',
  },
  {
    id: 'urgent',
    title: 'متى أطلب المساعدة الطبية؟ (طوارئ)',
    subtitle: 'صفحة مخصصة',
    route: '/urgent',
    text: 'عاجل — اذهب فوراً: تعرض محتمل لـ HIV خلال 72 ساعة لـ PEP، ألم مفاجئ أو شديد في الخصية، ألم شديد أسفل البطن، تغير مفاجئ في الرؤية أو السمع، اعتداء جنسي حديث. احجز تقييماً قريباً: إفرازات غير معتادة، حرقان مستمر، قرحة جديدة.',
    keywords: 'طوارئ عاجل 72 ساعة PEP اعتداء اغتصاب خصية بطن رؤية سمع صداع',
  },
  {
    id: 'contact',
    title: 'تواصل معنا مجاناً وبسرية',
    subtitle: 'صفحة مخصصة',
    route: '/contact',
    text: 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة. بسرية تامة عبر واتساب أو الهاتف أو X.',
    keywords: 'تواصل واتساب هاتف اتصال X استشارة مجاني 01155890128',
  },
  {
    id: 'privacy',
    title: 'سياسة الخصوصية والسرية',
    subtitle: 'صفحة مخصصة',
    route: '/privacy',
    text: 'عدم طلب الاسم الحقيقي إلا للضرورة، عدم نشر أو مشاركة نتائج التحاليل، جمع أقل قدر من البيانات، وحفظها وحذفها وحدود السرية.',
    keywords: 'خصوصية سرية بيانات اسم حقيقي نتائج',
  },
  {
    id: 'sources',
    title: 'المراجع الطبية',
    subtitle: 'صفحة مخصصة',
    route: '/sources',
    text: 'مراجع منظمة الصحة العالمية WHO ومراكز السيطرة على الأمراض CDC الخاصة بالعدوى المنقولة جنسياً.',
    keywords: 'مراجع WHO CDC منظمة الصحة العالمية',
  },
  {
    id: 'about',
    title: 'من نحن — مبادرة ميريت',
    subtitle: 'صفحة مخصصة',
    route: '/about',
    text: 'مبادرة ميريت. دليل الصحة بلغة مبسطة وبلا وصب.',
    keywords: 'من نحن مبادرة ميريت',
  },
];

function buildGuideFullText(section: {
  summary: string;
  paragraphs?: string[];
  transmitYes?: string[];
  transmitNo?: string[];
  subsections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
    note?: { text: string };
    table?: { headers: string[]; rows: string[][] };
  }[];
  callout?: { text: string };
}): string {
  const parts: string[] = [
    section.summary,
    ...(section.paragraphs || []),
    ...(section.transmitYes || []),
    ...(section.transmitNo || []),
  ];
  section.subsections?.forEach((sub) => {
    parts.push(sub.title);
    if (sub.paragraphs) parts.push(...sub.paragraphs);
    if (sub.bullets) parts.push(...sub.bullets);
    if (sub.note) parts.push(sub.note.text);
    if (sub.table) parts.push(...sub.table.headers, ...sub.table.rows.flat());
  });
  if (section.callout) parts.push(section.callout.text);
  return parts.join(' ');
}

export interface SearchState {
  results: SearchResult[];
  error: boolean;
}

export function useSearchState(query: string): SearchState {
  const { lang, t } = useI18n();
  const { guideSections, categoryMeta } = useContent();

  const indexed = useMemo(() => {
    try {
      const pageLabel = t('search.pageLabel', 'صفحة');
      const guideItems = guideSections.map((s) => {
        const fullText = buildGuideFullText(s);
        const meta = categoryMeta[s.category];
        return {
          id: s.id,
          title: s.title,
          subtitle: meta.label,
          englishTag: s.englishTag,
          route: `/guide/${s.slug}`,
          fullText,
          titleNorm: normalizeArabic(s.title),
          tagNorm: normalizeArabic(s.englishTag || ''),
          keywordsNorm: normalizeArabic(s.searchKeywords),
          bodyNorm: normalizeArabic(fullText),
          categoryLabel: meta.label,
          isPage: false,
        };
      });
      const pageSet =
        lang === 'en'
          ? STATIC_PAGES_EN
          : lang === 'fr'
            ? STATIC_PAGES_FR
            : lang === 'es'
              ? STATIC_PAGES_ES
              : lang === 'de'
                ? STATIC_PAGES_DE
                : lang === 'tr'
                  ? STATIC_PAGES_TR
                  : lang === 'ar'
                    ? STATIC_PAGES
                    : STATIC_PAGES_EN.map((page) => {
                        const keys = STATIC_PAGE_TRANSLATION_KEYS[page.id];
                        const title = keys ? t(keys.title, page.title) : page.title;
                        const text = keys ? t(keys.description, page.text) : page.text;
                        return {
                          ...page,
                          title,
                          text,
                          subtitle: pageLabel,
                          keywords: `${page.keywords} ${title} ${text}`,
                        };
                      });
      const localizedPages = pageSet.map(p => p.id === 'prevention' ? {
        ...p,
        title: t('prevention.title', 'الوقاية وPrEP/PEP'),
        text: [t(...PEP_URGENCY), ...PEP_DETAILS.map(([key, fallback]) => t(key, fallback)), ...PREP_DETAILS.map(([key, fallback]) => t(key, fallback)), t('prevention.pillar.0.title', 'الواقي الذكري')].join(' '),
        keywords: 'PrEP PEP HIV condom واقي وقاية 72 ساعة',
      } : p);
      localizedPages.push({
        id: 'prevention-vaccines', title: t('nav.vaccines', 'اللقاحات'), subtitle: pageLabel,
        route: '/vaccines', text: t('prevention.pillar.1.text', 'اللقاحات ضد التهاب الكبد A وB وHPV وMpox'),
        keywords: 'vaccines vaccination HAV HBV HPV Mpox لقاحات تطعيم ' + t('nav.vaccines', 'اللقاحات'),
      });
      const pages = localizedPages.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        englishTag: undefined as string | undefined,
        route: p.route,
        fullText: p.text,
        titleNorm: normalizeArabic(p.title),
        tagNorm: '',
        keywordsNorm: normalizeArabic(p.keywords),
        bodyNorm: normalizeArabic(p.text),
        categoryLabel: pageLabel,
        isPage: true,
      }));
      return { items: [...guideItems, ...pages], error: false };
    } catch {
      return { items: [], error: true };
    }
  }, [guideSections, categoryMeta, lang, t]);

  return useMemo<SearchState>(() => {
    if (indexed.error) return { results: [], error: true };
    try {
      const q = normalizeArabic(query);
      if (!q) return { results: [], error: false };

      const boostedIds = new Set<string>();
      SEARCH_SYNONYMS.forEach((syn) => {
        const matched = syn.terms.some((term) => {
          const tn = normalizeArabic(term);
          return tn.includes(q) || q.includes(tn);
        });
        if (matched) {
          syn.targetIds.forEach((id) => boostedIds.add(id));
        }
      });

      const scored: SearchResult[] = [];
      for (const item of indexed.items) {
        let score = 0;
        if (item.titleNorm === q || item.tagNorm === q) score += 120;
        else if (item.titleNorm.includes(q)) score += 70;
        if (item.tagNorm && item.tagNorm.includes(q)) score += 60;
        if (item.keywordsNorm.includes(q)) score += 35;
        if (item.bodyNorm.includes(q)) score += 20;
        if (boostedIds.has(item.id)) score += 30;

        if (score > 0) {
          scored.push({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            englishTag: item.englishTag,
            route: item.route,
            snippet: buildSnippet(item.fullText, query),
            score,
            categoryLabel: item.categoryLabel,
            isPage: item.isPage,
          });
        }
      }

      return { results: scored.sort((a, b) => b.score - a.score), error: false };
    } catch {
      return { results: [], error: true };
    }
  }, [query, indexed]);
}

export function useSearch(query: string): SearchResult[] {
  return useSearchState(query).results;
}
