import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';

const VALUES = [
  {
    title: 'المعلومة العلمية المبسطة',
    text: 'تقديم معرفة أولية واضحة وموثوقة باللغة العربية دون تعقيد أو تخويف.',
  },
  {
    title: 'السرية والخصوصية التامة',
    text: 'احترام خصوصية المستفيدين وعدم مشاركة بياناتهم أو تفاصيل تواصلهم دون موافقتهم.',
  },
  {
    title: 'المجانية الكاملة',
    text: 'جميع خدمات مبادرة ميريت مجانية بالكامل — تحليل، حزمة وقائية، واستشارة.',
  },
  {
    title: 'مناهضة الوصم والتخويف',
    text: 'استخدام لغة محترمة وإنسانية، ومصطلح «العدوى المنقولة جنسياً» بدلاً من اللغة الوصمية.',
  },
  {
    title: 'الأمان والشفافية',
    text: 'الإفصاح الواضح عن حالة المراجعة الطبية، وعدم تقديم الدليل كبديل عن الطبيب.',
  },
];

export default function AboutPage() {
  const { t } = useI18n();
  usePageMeta({
    title: t('about.title', 'من نحن'),
    description:
      t(
        'about.metaDescription',
        'تعرف على مبادرة ميريت ورسالتها في تقديم دليل الصحة الجنسية مجاناً وبسرية تامة.',
      ),
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('about.title', 'من نحن') },
    ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Info className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('about.kicker', 'عن المبادرة')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('site.initiativeName', SITE_CONFIG.initiativeName)}
        </h1>
        <p className="text-lg font-bold text-primary m-0">
          «{t('site.slogan', SITE_CONFIG.slogan)}»
        </p>
      </div>

      <section className="merit-card p-6 sm:p-7 space-y-3 text-[15.5px] leading-[1.95] text-text">
        <h2 className="text-xl font-bold m-0 text-primary">{t('about.mission', 'رسالتنا')}</h2>
        <p className="m-0">
          {t('about.missionBody.0', 'قررنا نحن مبادرة ميريت، بعد تلقي أسئلة متكررة حول ماهية العدوى المنقولة جنسياً وطرق انتقالها والفرق بين العدوى والمرض، إعداد هذا الدليل بلغة مبسطة؛ حتى يسهل الوصول إلى المعلومات الصحية وفهمها.')}
        </p>
        <p className="m-0">
          {t('about.missionBody.1', 'يهدف هذا الدليل إلى تقديم معرفة أولية موثوقة تساعد القارئ على فهم العدوى، والتعرف إلى الأعراض المحتملة، ومعرفة متى يحتاج إلى الفحص أو الاستشارة الطبية، بعيداً عن التخويف والوصم.')}
        </p>
      </section>

      <section className="merit-card p-6 space-y-1 divide-y divide-border">
        <h2 className="text-lg font-bold text-text m-0 pb-3">{t('about.values', 'قيمنا الأساسية')}</h2>
        {VALUES.map((v, i) => (
          <div
            key={v.title}
            className="py-3.5 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-1 text-[14.5px]"
          >
            <strong className="text-primary">{t(`about.value.${i}.title`, v.title)}</strong>
            <span className="text-text-muted leading-relaxed">
              {t(`about.value.${i}.text`, v.text)}
            </span>
          </div>
        ))}
      </section>

      <Callout tone="note" title={t('about.reviewTitle', 'حالة المراجعة الطبية')}>
        <p className="m-0">
          <strong>{t('about.statusLabel', 'الحالة:')}</strong>{' '}
          {t('site.statusBadge', SITE_CONFIG.statusBadge)}
          <br />
          <strong>{t('about.preparedLabel', 'تاريخ آخر إعداد:')}</strong>{' '}
          {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
          <br />
          <strong>{t('about.reviewLabel', 'تاريخ آخر مراجعة طبية:')}</strong>{' '}
          {SITE_CONFIG.lastMedicalReview ||
            t('about.notReviewed', 'لم تتم بعد (يُحدّث بعد مراجعة طبيب متخصص)')}
        </p>
      </Callout>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-ink text-sm font-bold hover:bg-primary-hover transition"
        >
          <span>{t('about.contactCta', 'تواصل معنا بسرية')}</span>
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
        <Link
          to="/privacy"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface text-text text-sm font-bold hover:border-primary transition"
        >
          <span>{t('about.privacyCta', 'سياسة الخصوصية')}</span>
        </Link>
      </div>
    </div>
  );
}
