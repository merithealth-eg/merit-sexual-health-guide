import { AlertCircle, Phone, TriangleAlert } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

const URGENT_ITEMS = [
  'تعرض محتمل لـ HIV خلال 72 ساعة لتقييم PEP، وكلما أبكر كان أفضل.',
  'ألم مفاجئ أو شديد في الخصية.',
  'ألم شديد أسفل البطن، أو حمى مع ألم بالحوض.',
  'تغير مفاجئ في الرؤية أو السمع، أو صداع شديد مع أعراض عصبية.',
  'اعتداء جنسي حديث: رعاية عاجلة تشمل PEP والوقاية من التهاب الكبد B ومنع الحمل الطارئ.',
];

const SOON_ITEMS = [
  'إفرازات غير معتادة.',
  'حرقان مستمر عند التبول.',
  'قرحة أو طفح تناسلي جديد.',
  'حكة أو تقرحات أو ألم حول الشرج.',
  'حمل مع احتمال التعرض.',
  'تعرض محتمل دون أعراض.',
];

export default function UrgentHelpPage() {
  usePageMeta({
    title: 'متى أطلب المساعدة الطبية؟',
    description:
      'الحالات العاجلة التي تستدعي التوجه الفوري للرعاية الطبية (بما فيها PEP خلال 72 ساعة)، والحالات التي تستدعي حجز تقييم قريب.',
  });

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: 'الرئيسية', to: '/' },
          { label: 'متى أطلب المساعدة؟' },
        ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-urgent-text">
          <TriangleAlert className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>إرشادات الطوارئ والتقييم الطبي</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          متى أطلب المساعدة الطبية؟
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section
          aria-labelledby="urgent-now-heading"
          className="merit-card bg-urgent-soft border-urgent-border border-s-4 p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 text-urgent-text">
            <TriangleAlert className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="urgent-now-heading" className="text-xl font-bold m-0">
              عاجل (اذهب فوراً)
            </h2>
          </div>
          <ul className="list-disc ps-6 m-0 space-y-2.5 text-[15px] leading-relaxed text-text">
            {URGENT_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="book-soon-heading"
          className="merit-card bg-note-bg border-s-4 border-s-note-border p-6 space-y-4 text-note-text"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="book-soon-heading" className="text-xl font-bold m-0">
              احجز تقييماً قريباً
            </h2>
          </div>
          <ul className="list-disc ps-6 m-0 space-y-2.5 text-[15px] leading-relaxed">
            {SOON_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <Callout tone="info">
        لا تنتظر ظهور الأعراض لإجراء الفحص إذا كان هناك تعرض يستدعي ذلك؛ كثير من
        العدوى قد تكون بلا أعراض.
      </Callout>

      <section className="merit-card bg-band p-6 space-y-4">
        <h2 className="text-lg font-bold text-text m-0">
          قنوات التواصل السريع مع مبادرة ميريت
        </h2>
        <p className="text-sm text-text-muted m-0">
          في حالات الطوارئ الحرجة توجّه إلى أقرب مستشفى أو خدمة طوارئ فوراً. وللاستشارة
          أو التوجيه السري المجاني يمكنك التواصل معنا مباشرة:
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsappUrl(
              'مرحباً، أحتاج إلى توجيه طبي عاجل وسري بخصوص تعرض محتمل أو أعراض.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>واتساب الآن</span>
          </a>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-ink text-sm font-bold transition hover:bg-primary-hover"
          >
            <Phone className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>
              اتصال: <bdi dir="ltr">{SITE_CONFIG.phoneDisplay}</bdi>
            </span>
          </a>
          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F1419] border border-[#0F1419] text-white text-sm font-bold transition hover:bg-black shadow-soft"
          >
            <XLogoIcon className="w-4 h-4" />
            <span>
              <bdi dir="ltr">{SITE_CONFIG.xHandle}</bdi> على X
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
