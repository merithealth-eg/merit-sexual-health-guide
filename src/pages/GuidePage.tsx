import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ListTree, SlidersHorizontal } from 'lucide-react';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCategory } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import { GuideIcon } from '../components/ui/GuideIcon';
import { diseaseThumb } from '../data/diseaseImages';
import { GuideTocSidebar } from '../components/guide/GuideTocSidebar';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { EyeOfHorus } from '../components/ui/EgyptianMotifs';

const CATEGORY_TABS: { key: 'all' | GuideCategory; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'basics', label: 'مفاهيم أساسية' },
  { key: 'viral', label: 'فيروسية' },
  { key: 'bacterial', label: 'بكتيرية' },
  { key: 'parasitic', label: 'طفيلية وجلدية' },
  { key: 'lookalikes', label: 'حالات مشابهة' },
];

export default function GuidePage() {
  const { t } = useI18n();
  const {
    categoryMeta: CATEGORY_META,
    guideSections: GUIDE_SECTIONS,
    symptomChips: SYMPTOM_FILTER_CHIPS,
    tocGroups: TOC_GROUPS,
  } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const initialCat = (searchParams.get('category') as 'all' | GuideCategory) || 'all';

  const [category, setCategory] = useState<'all' | GuideCategory>(
    CATEGORY_TABS.some((t) => t.key === initialCat) ? initialCat : 'all',
  );
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [showSymptoms, setShowSymptoms] = useState(false);
  const [tocCollapsed, setTocCollapsed] = useState(false);

  usePageMeta({
    title: t('guide.metaTitle', 'دليل العدوى المنقولة جنسياً'),
    description: t(
      'guide.metaDescription',
      'دليل شامل ومبسط لكل العدوى المنقولة جنسياً، طرق الانتقال، الأعراض، التشخيص، والحالات المشابهة.',
    ),
  });

  // Sync category from URL query string
  useEffect(() => {
    const c = searchParams.get('category') as 'all' | GuideCategory | null;
    if (c && CATEGORY_TABS.some((t) => t.key === c)) {
      setCategory(c);
    }
  }, [searchParams]);

  // Old anchor links (/guide#hiv) open the topic page instead of a section of this list.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;

    const sectionBySlug = GUIDE_SECTIONS.find((s) => s.slug === id);
    if (sectionBySlug) {
      navigate(`/guide/${sectionBySlug.slug}`, { replace: true });
      return;
    }

    const sectionById = GUIDE_SECTIONS.find((s) => s.id === id);
    if (sectionById) {
      navigate(`/guide/${sectionById.slug}`, { replace: true });
      return;
    }

    for (const group of TOC_GROUPS) {
      const item = group.items.find((it) => it.id === id || it.anchorId === id);
      if (item) {
        navigate(item.route, { replace: true });
        return;
      }
    }
  }, [location.hash, GUIDE_SECTIONS, TOC_GROUPS, navigate]);

  const filteredSections = useMemo(() => {
    return GUIDE_SECTIONS.filter((sec) => {
      const catOk = category === 'all' || sec.category === category;
      const symOk =
        !selectedSymptom || (sec.symptomTags || []).includes(selectedSymptom);
      return catOk && symOk;
    });
  }, [GUIDE_SECTIONS, category, selectedSymptom]);

  const handleCategoryChange = (key: 'all' | GuideCategory) => {
    setCategory(key);
    if (key === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: key });
    }
  };

  return (
    <div className="max-w-[1120px] mx-auto px-4 py-6 sm:py-8">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('crumb.guide', 'دليل العدوى') },
        ]}
      />

      <div className="page-intro flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="merit-heading text-2xl sm:text-3xl font-bold text-text m-0">
            <span>{t('guide.title', 'دليل العدوى المنقولة جنسياً')}</span>
            <img src="./images/merit/guide.webp" width="102" height="102" alt="" />
          </h1>
          <p className="text-sm sm:text-base text-text-muted m-0 mt-1.5">
            {t(
              'guide.subtitle',
              'معلومات مبسطة وموثوقة عن العدوى الفيروسية والبكتيرية والطفيلية والحالات المشابهة.',
            )}
          </p>
        </div>

        {tocCollapsed && (
          <button
            type="button"
            onClick={() => setTocCollapsed(false)}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface text-primary text-sm font-bold hover:border-primary transition"
          >
            <ListTree className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('guide.showToc', 'إظهار الفهرس')}</span>
          </button>
        )}
      </div>

      <div
        className={`grid gap-6 items-start ${
          tocCollapsed ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]'
        }`}
      >
        {!tocCollapsed && <GuideTocSidebar onCollapse={() => setTocCollapsed(true)} />}

        <div className="min-w-0 space-y-5">
          {/* Category Filter Chips + Symptom Filter toggle */}
          <div className="space-y-3">
            <div className="guide-filters flex flex-wrap items-center gap-2 pb-1">
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.key;
                const dotColor =
                  tab.key === 'all' ? undefined : CATEGORY_META[tab.key].colorVar;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleCategoryChange(tab.key)}
                    aria-pressed={active}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-bold transition ${
                      active
                        ? 'bg-primary text-primary-ink border-primary shadow-sm'
                        : 'bg-surface text-text-muted border-border hover:text-text hover:border-border-strong'
                    }`}
                  >
                    {dotColor && !active && (
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{t('guide.tab.' + tab.key, tab.label)}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowSymptoms((v) => !v)}
                aria-expanded={showSymptoms}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-bold transition ${
                  showSymptoms || selectedSymptom
                    ? 'bg-accent-soft text-primary border-primary/40'
                    : 'bg-surface-muted text-text-muted border-border hover:text-text'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{t('guide.filterBySymptom', 'تصفية بالأعراض')}</span>
              </button>
            </div>

            {showSymptoms && (
              <div className="merit-card p-4 space-y-2.5 bg-band">
                <p className="m-0 text-xs text-text-muted">
                  {t('guide.filterNote', 'تُستخدم هذه الفلاتر للوصول السريع للمعلومات فقط،')}{' '}
                  <strong className="text-text">{t('guide.filterNoteStrong', 'ولا تُعد تشخيصاً طبياً')}</strong>.
                </p>
                <div className="flex flex-wrap gap-2">
                  {SYMPTOM_FILTER_CHIPS.map((chip) => {
                    const active = selectedSymptom === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() =>
                          setSelectedSymptom(active ? null : chip.id)
                        }
                        aria-pressed={active}
                        className={`px-3.5 py-1.5 rounded-full text-sm font-bold border transition ${
                          active
                            ? 'bg-primary text-primary-ink border-primary'
                            : 'bg-surface text-text border-border hover:border-primary'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                  {selectedSymptom && (
                    <button
                      type="button"
                      onClick={() => setSelectedSymptom(null)}
                      className="px-3 py-1.5 text-sm font-bold text-primary hover:underline"
                    >
                      {t('guide.clearFilter', 'مسح الفلتر')}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Compact cards: icon, title and summary; the full section lives on /guide/<slug> */}
          {filteredSections.length === 0 ? (
            <div className="merit-card p-8 text-center space-y-3">
              <p className="m-0 text-base font-bold text-text">
                {t('guide.noResults', 'لا توجد أقسام مطابقة للفلاتر الحالية')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSelectedSymptom(null);
                  setSearchParams({});
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-ink text-sm font-bold"
              >
                {t('guide.showAll', 'عرض جميع الأقسام')}
              </button>
            </div>
          ) : (
            <ul className="guide-results list-none p-0 m-0 grid grid-cols-1 gap-3.5">
              {filteredSections.map((sec) => (
                <li key={sec.id}>
                  <Link
                    to={`/guide/${sec.slug}`}
                    className="merit-card p-4 flex items-start gap-3 hover:border-primary transition"
                  >
                    {diseaseThumb(sec.slug) ? (
                      <span className="shrink-0 w-[52px] h-[52px] rounded-xl border border-border overflow-hidden" aria-hidden="true">
                        <img
                          src={diseaseThumb(sec.slug)}
                          alt=""
                          width={160}
                          height={160}
                          loading="lazy"
                          className="w-full h-full object-cover scale-110 blur-[6px] select-none"
                        />
                      </span>
                    ) : (
                      <span
                        className="shrink-0 w-10 h-10 rounded-xl inline-flex items-center justify-center bg-accent-soft text-primary"
                        aria-hidden="true"
                      >
                        <GuideIcon name={sec.icon} className="w-5 h-5" strokeWidth={2} />
                      </span>
                    )}
                    <span className="min-w-0">
                      <strong className="flex items-center gap-2 text-base font-bold text-text">
                        <EyeOfHorus className="eye-of-horus-inline" />
                        <span>{sec.title}</span>
                      </strong>
                      <span className="block text-sm leading-relaxed text-text-muted mt-1">
                        {sec.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
