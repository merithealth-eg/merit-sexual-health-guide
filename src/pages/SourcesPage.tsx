import { BookCheck, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SOURCES } from '../data/sources';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';

export default function SourcesPage() {
  usePageMeta({
    title: 'المراجع الطبية',
    description:
      'قائمة المراجع الطبية المعتمدة من منظمة الصحة العالمية (WHO) ومراكز السيطرة على الأمراض (CDC).',
  });

  const whoSources = SOURCES.filter((s) => s.org === 'WHO');
  const cdcSources = SOURCES.filter((s) => s.org === 'CDC');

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
              className="inline-flex items-start gap-2 text-[14.5px] sm:text-[15px] font-bold text-text hover:text-primary hover:underline underline-offset-4 transition break-words"
            >
              <ExternalLink
                className="w-4 h-4 shrink-0 mt-1 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{src.title}</span>
            </a>
            <div className="text-[12px] text-text-subtle mt-0.5 ps-6" dir="ltr">
              {src.url}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[{ label: 'الرئيسية', to: '/' }, { label: 'المراجع الطبية' }]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <BookCheck className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>المصادر العلمية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          المراجع الطبية ({SOURCES.length} مرجعاً)
        </h1>
        <p className="text-[15px] text-text-muted m-0">
          {SITE_CONFIG.statusBadge} · آخر إعداد: {SITE_CONFIG.lastPrepared} ·
          تاريخ آخر مراجعة طبية:{' '}
          {SITE_CONFIG.lastMedicalReview || 'لم تتم بعد'}
        </p>
      </div>

      <Callout tone="note">
        هذه النسخة تستند إلى صفحات وإرشادات منظمة الصحة العالمية ومراكز السيطرة
        على الأمراض. يجب أن يراجع طبيب متخصص المحتوى الطبي، وبالأخص تفاصيل
        التشخيص والعلاج واللقاحات وإتاحة الخدمات في مصر، قبل اعتماد النسخة للنشر
        النهائي.
      </Callout>

      {renderGroup('منظمة الصحة العالمية (WHO)', whoSources)}
      {renderGroup('مراكز السيطرة على الأمراض والوقاية منها (CDC)', cdcSources)}
    </div>
  );
}
