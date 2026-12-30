import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { DISEASE_IMAGES } from '../data/diseaseImages';
import { ILLUSTRATIVE_IMAGES } from '../data/illustrativeImages';

export default function SourcesPage() {
  const { t } = useI18n();
  const { sources: SOURCES } = useContent();
  usePageMeta({
    title: t('sources.title', 'المصادر الطبية'),
    description: t(
      'sources.metaDescription',
      'قائمة المصادر الطبية المعتمدة من منظمة الصحة العالمية (WHO) ومراكز السيطرة على الأمراض (CDC) وaidsmap.',
    ),
  });

  const whoSources = SOURCES.filter((s) => s.org === 'WHO');
  const cdcSources = SOURCES.filter((s) => s.org === 'CDC');
  const aidsmapSources = SOURCES.filter((s) => s.org === 'aidsmap');
  const sexTalkSources = SOURCES.filter((s) => s.org === 'The Sex Talk بالعربي');
  const transatSources = SOURCES.filter((s) => s.org === 'ترانسات Transat');

  const renderGroup = (title: string, items: typeof SOURCES) => (
    <section className="merit-card p-5 sm:p-6 space-y-3">
      <h2 className="text-lg font-bold text-primary pb-2.5 border-b border-border m-0">
        {title} ({items.length})
      </h2>
      <ul className="divide-y divide-border/80 m-0 p-0 list-none">
        {items.map((src) => (
          <li key={src.id} className="py-3">
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-sm sm:text-base font-bold text-text hover:text-primary hover:underline underline-offset-4 transition break-words"
            >
              <ExternalLink
                className="w-4 h-4 shrink-0 mt-1 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{src.title}</span>
            </a>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-text-subtle mt-0.5 ps-6">
              <span dir="ltr" className="break-all">
                {src.url}
              </span>
              {src.lastReviewed && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t('sources.itemLastReviewed', 'آخر مراجعة')}:{' '}
                    <time dateTime={src.lastReviewed} dir="ltr">
                      {src.lastReviewed}
                    </time>
                  </span>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('sources.title', 'المصادر الطبية') },
        ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <img src="./images/merit/sources.webp" className="w-5 h-5" alt="" />
          <span>{t('sources.kicker', 'المصادر العلمية')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('sources.title', 'المصادر الطبية')} ({SOURCES.length}{' '}
          {t('sources.countSuffix', 'مرجعاً')})
        </h1>
        <p className="text-base text-text-muted m-0">
          {t('site.statusBadge', SITE_CONFIG.statusBadge)} ·{' '}
          {t('footer.lastPrepared', 'آخر تحديث')}: {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
          {SITE_CONFIG.lastMedicalReview && (
            <>
              {' · '}
              {t('sources.lastReview', 'تاريخ آخر مراجعة طبية:')}{' '}
              <time dateTime={SITE_CONFIG.lastMedicalReview} dir="ltr">
                {SITE_CONFIG.lastMedicalReview}
              </time>
            </>
          )}
        </p>
      </div>

      <Callout tone="note">
        {t(
          'sources.callout',
          'هذه النسخة تستند إلى صفحات وإرشادات منظمة الصحة العالمية ومراكز السيطرة على الأمراض وaidsmap.',
        )}
      </Callout>

      {renderGroup(t('sources.whoGroup', 'منظمة الصحة العالمية (WHO)'), whoSources)}
      {renderGroup(
        t('sources.cdcGroup', 'مراكز السيطرة على الأمراض والوقاية منها (CDC)'),
        cdcSources,
      )}
      {renderGroup(t('sources.aidsmapGroup', 'aidsmap'), aidsmapSources)}
      {sexTalkSources.length > 0 &&
        renderGroup(t('sources.sexTalkGroup', 'The Sex Talk بالعربي'), sexTalkSources)}
      {transatSources.length > 0 &&
        renderGroup(t('sources.transatGroup', 'ترانسات Transat'), transatSources)}

      {/* Disease image credits (licence compliance) */}
      <section className="merit-card p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-primary pb-2.5 border-b border-border m-0">
          {t('sources.imageCreditsTitle', 'مصادر الصور الطبية')} (
          {Object.values(DISEASE_IMAGES).flat().length + ILLUSTRATIVE_IMAGES.length})
        </h2>
        <p className="text-sm text-text-muted m-0">
          {t(
            'sources.imageCreditsNote',
            'صور مقالات الدليل صور طبية لأشخاص، وتظهر مشوّشة حتى يختار القارئ إظهارها؛ أما الصور التوضيحية لشكل اللقاح والعلاج فتظهر مباشرة. كل صورة من مصدر عام (CDC PHIL أو Pexels أو مصدر مفتوح مرخّص CC) مع ذكر المصدر والترخيص، ولا يعني ذلك تأييد الجهة المصدر لهذا الموقع.',
          )}
        </p>
        <ul className="divide-y divide-border/80 m-0 p-0 list-none">
          {Object.entries(DISEASE_IMAGES).flatMap(([slug, images]) =>
            images.map((image) => (
            <li key={image.file} className="py-3">
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 text-sm sm:text-base font-bold text-text hover:text-primary hover:underline underline-offset-4 transition break-words"
              >
                <ExternalLink
                  className="w-4 h-4 shrink-0 mt-1 text-primary"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  <bdi dir="ltr">{slug}</bdi> — <bdi dir="ltr">{image.credit}</bdi>
                </span>
              </a>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-text-subtle mt-0.5 ps-6">
                <span dir="ltr" className="break-all">
                  {image.sourceUrl}
                </span>
                <span aria-hidden="true">·</span>
                <span dir="ltr">{image.licence}</span>
              </div>
            </li>
            )),
          )}
          {ILLUSTRATIVE_IMAGES.map((image) => (
            <li key={image.file} className="py-3">
              {image.sourceUrl ? (
                <a
                  href={image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-sm sm:text-base font-bold text-text hover:text-primary hover:underline underline-offset-4 transition break-words"
                >
                  <ExternalLink
                    className="w-4 h-4 shrink-0 mt-1 text-primary"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>
                    <bdi dir="ltr">{image.id}</bdi> — <bdi>{image.credit}</bdi>
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-start gap-2 text-sm sm:text-base font-bold text-text break-words">
                  <span>
                    <bdi dir="ltr">{image.id}</bdi> — <bdi>{image.credit}</bdi>
                  </span>
                </span>
              )}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-text-subtle mt-0.5 ps-6">
                {image.sourceUrl && (
                  <>
                    <span dir="ltr" className="break-all">
                      {image.sourceUrl}
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span dir="ltr">{image.licence}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
