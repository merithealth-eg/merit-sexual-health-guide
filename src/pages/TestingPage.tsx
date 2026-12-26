import { Clock, FlaskConical, RotateCcw, TestTube2 } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';

export default function TestingPage() {
  const { t } = useI18n();
  const {
    windowPeriods: HIV_WINDOW_PERIODS,
    generationWindows: GENERATION_WINDOWS,
    testingMethods: TESTING_METHODS,
  } = useContent();
  usePageMeta({
    title: t('testing.title', 'الفحص وفترة النافذة'),
    description: t(
      'testing.metaDescription',
      'معلومات مبسطة عن فحوصات العدوى وفترات النافذة المختلفة واختلاف نتائج HIV حسب نوع الاختبار.',
    ),
  });

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('testing.title', 'الفحص وفترة النافذة') },
    ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <FlaskConical className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('testing.title', 'الفحص وفترة النافذة')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('testing.whenUseful', 'متى تُفيد النتيجة؟')}
        </h1>
        <p className="m-0 text-[15px] text-text-muted">
          {t(
          'testing.whenUsefulBody',
          'يختلف توقيت ظهور العدوى في الفحص بحسب الفيروس ونوع الاختبار وموضع التعرض.',
        )}
        </p>
      </div>

      <section className="space-y-4" aria-labelledby="hiv-window-heading">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" strokeWidth={2} aria-hidden="true" />
          <h2 id="hiv-window-heading" className="text-xl font-bold text-text m-0">
            {t('testing.hivWindowTitle', 'فترة نافذة فيروس')} <bdi dir="ltr">HIV</bdi>
          </h2>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-text m-0">{t('testing.byGeneration', 'حسب جيل الاختبار')}</h3>
          <p className="m-0 text-[14px] text-text-muted">
            {t(
          'testing.byGenerationBody',
          'تختلف المدة التي تُفيد بعدها النتيجة بحسب جيل الاختبار:',
        )}
          </p>
          <ul className="m-0 p-0 list-none grid gap-2">
            {GENERATION_WINDOWS.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-surface-muted border border-border px-4 py-3"
              >
                <span className="text-[14.5px] font-bold text-text">
                  {item.name}{' '}
                  <span className="font-latin text-xs text-primary">({item.englishName})</span>
                </span>
                <span className="text-[14.5px] font-bold text-primary">{item.daysLabel}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-text m-0">
          PCR (NAT) — {t('testing.differentTestType', 'نوع اختبار مختلف')}
        </h3>
          <p className="m-0 text-[14px] text-text-muted">
            {t(
          'testing.differentTestTypeBody',
          'ليس من تقسيم الأجيال أعلاه، ويُذكر هنا كنوع اختبار مستقل:',
        )}
          </p>
        <div className="grid gap-3">
          {HIV_WINDOW_PERIODS.map((item) => {
            const startWidth = Math.max(12, (item.minDays / 90) * 100);
            const endWidth = (item.maxDays / 90) * 100;
            return (
              <article key={item.id} className="merit-card p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="m-0 text-base font-bold text-text">{item.name}</h3>
                    <p className="m-0 mt-1 text-xs font-latin text-primary">{item.englishName}</p>
                  </div>
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-accent-soft text-primary text-sm font-bold">
                    {item.rangeLabel}
                  </span>
                </div>
                <div
                  className="h-3 rounded-full bg-surface-muted overflow-hidden"
                  role="img"
                  aria-label={`${item.name}: ${item.rangeLabel}`}
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${endWidth}%`, marginInlineStart: `${startWidth - 12}%` }}
                  />
                </div>
                <p className="m-0 text-[14px] leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        </div>

        <Callout
          tone="note"
          title={t('testing.earlyNegativeTitle', 'نتيجة سلبية مبكرة ليست دائماً استبعاداً نهائياً')}
        >
          {t(
            'testing.earlyNegativeBody',
            'اتبع برنامج إعادة الفحص الذي يحدده مقدم الرعاية حسب نوع الاختبار وتاريخ التعرض.',
          )}
        </Callout>
      </section>

      <section className="space-y-4" aria-labelledby="testing-methods-heading">
        <h2 id="testing-methods-heading" className="text-xl font-bold text-text m-0">
          {t('testing.sampleTypes', 'أنواع العينات والفحوصات')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTING_METHODS.map((method) => (
            <article key={method.id} className="merit-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                {method.id === 'retest' ? (
                  <RotateCcw className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <TestTube2 className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                )}
                <h3 className="m-0 text-base font-bold text-text">{method.title}</h3>
              </div>
              <p className="m-0 text-[14px] leading-relaxed text-text-muted">
                {method.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="merit-card p-5 sm:p-6 bg-band flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="m-0 text-lg font-bold text-text">
            {t('testing.freeTestTitle', 'هل تريد فحصاً مجانياً؟')}
          </h2>
          <p className="m-0 mt-1 text-sm text-text-muted">
            {t('testing.freeTestBody', 'تواصل بسرية لمعرفة الخدمة المناسبة.')}
          </p>
        </div>
        <a
          href={buildWhatsappUrl(
        t('testing.waMessage', 'مرحباً، أريد الاستفسار عن تحليل مجاني وفحص مناسب لحالتي.'),
      )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold"
        >
          {t('testing.waCta', 'تواصل عبر واتساب')}
        </a>
      </section>
    </div>
  );
}
