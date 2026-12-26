import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, ListTree } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { GuideCard } from '../components/guide/GuideCard';
import { GuideTocSidebar } from '../components/guide/GuideTocSidebar';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { WhatsAppIcon } from '../components/ui/BrandIcons';

export default function TopicDetailPage() {
  const { t } = useI18n();
  const { guideMap: GUIDE_MAP, guideSections: GUIDE_SECTIONS } = useContent();
  const { slug } = useParams<{ slug: string }>();
  const [tocCollapsed, setTocCollapsed] = useState(false);

  const section = slug ? GUIDE_MAP[slug] : undefined;
  const currentIdx = section
    ? GUIDE_SECTIONS.findIndex((s) => s.slug === section.slug)
    : -1;
  const prevSection = currentIdx > 0 ? GUIDE_SECTIONS[currentIdx - 1] : null;
  const nextSection =
    currentIdx >= 0 && currentIdx < GUIDE_SECTIONS.length - 1
      ? GUIDE_SECTIONS[currentIdx + 1]
      : null;

  usePageMeta({
    title: section
      ? section.englishTag
        ? `${section.title} (${section.englishTag})`
        : section.title
      : t('topic.notFoundMeta', 'موضوع غير موجود'),
    description: section?.summary,
  });

  if (!section) {
    return (
      <div className="max-w-[720px] mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-text m-0">
          {t('topic.notFound', 'لم نجد هذا الموضوع في الدليل')}
        </h1>
        <p className="text-text-muted m-0">
          {t(
            'topic.notFoundBody',
            'يمكنك العودة إلى دليل العدوى الكامل أو استخدام البحث.',
          )}
        </p>
        <Link
          to="/guide"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-ink font-bold"
        >
          <span>{t('topic.openGuide', 'فتح دليل العدوى')}</span>
          <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <Breadcrumb
          items={[
            { label: t('crumb.home', 'الرئيسية'), to: '/' },
            { label: t('crumb.guide', 'دليل العدوى'), to: '/guide' },
            { label: section.title },
          ]}
        />

        <div className="flex items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-text-subtle font-medium">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {t('topic.readingTime', 'قراءة')} {section.readingMinutes}{' '}
              {t('topic.minutes', 'دقيقة')}
            </span>
          </span>
          {tocCollapsed && (
            <button
              type="button"
              onClick={() => setTocCollapsed(false)}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            >
              <ListTree className="w-4 h-4" aria-hidden="true" />
              <span>{t('guide.showToc', 'إظهار الفهرس')}</span>
            </button>
          )}
        </div>
      </div>

      <div
        className={`grid gap-6 items-start ${
          tocCollapsed ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]'
        }`}
      >
        {!tocCollapsed && (
          <GuideTocSidebar
            activeId={section.id}
            onCollapse={() => setTocCollapsed(true)}
          />
        )}

        <div className="min-w-0 space-y-6">
          <GuideCard section={section} standalone />

          {/* Prev / Next navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {prevSection ? (
              <Link
                to={`/guide/${prevSection.slug}`}
                className="merit-card p-4 flex items-center gap-3 hover:border-primary transition"
              >
                <ArrowRight
                  className="w-5 h-5 text-primary shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-[12px] text-text-subtle font-medium">
                    {t('topic.prev', 'القسم السابق')}
                  </span>
                  <strong className="block text-[15px] text-text truncate">
                    {prevSection.title}
                  </strong>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextSection && (
              <Link
                to={`/guide/${nextSection.slug}`}
                className="merit-card p-4 flex items-center justify-end gap-3 text-end hover:border-primary transition"
              >
                <div className="min-w-0">
                  <span className="block text-[12px] text-text-subtle font-medium">
                    {t('topic.next', 'القسم التالي')}
                  </span>
                  <strong className="block text-[15px] text-text truncate">
                    {nextSection.title}
                  </strong>
                </div>
                <ArrowLeft
                  className="w-5 h-5 text-primary shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          {/* Discreet support card */}
          <div className="merit-card bg-band p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <strong className="block text-[16px] text-text mb-1">
                {t('topic.questionAbout', 'لديك سؤال حول')} {section.shortLabel}؟
              </strong>
              <p className="m-0 text-sm text-text-muted">
                {t(
                  'topic.questionBody',
                  'يمكنك طلب استشارة سرية أو تحليل مجاني عبر واتساب.',
                )}
              </p>
            </div>
            <a
              href={buildWhatsappUrl(
                `${t('topic.waMessage', 'مرحباً، أريد الاستفسار بسرية بخصوص:')} ${section.title}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('topic.waCta', 'تواصل سري عبر واتساب')}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
