import { Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';

const PRIVACY_POINTS = [
  {
    title: 'عدم طلب الاسم الحقيقي إلا للضرورة',
    text: 'لا يُطلب منك الإفصاح عن اسمك الحقيقي عند طلب معلومة تثقيفية أو استشارة أولية، إلا إذا اقتضت خدمة طبية أو مخبرية معينة ذلك.',
    confirmNote: '[يحتاج تأكيد آلية التطبيق من صاحب المبادرة]',
  },
  {
    title: 'عدم نشر أو مشاركة نتائج التحاليل',
    text: 'تُحترم سرية نتائج التحاليل ولا تُنشر أو تُشارك مع أي طرف دون موافقتك الصريحة.',
    confirmNote: '[يحتاج تأكيد آلية التطبيق من صاحب المبادرة]',
  },
  {
    title: 'جمع أقل قدر من البيانات',
    text: 'الموقع نفسه لا يحفظ أي بيانات صحية أو شخصية. استبيان صفحة الطوارئ لا يُخزَّن على الموقع: إجاباتك تُرسل عبر واتساب، وواتساب يُظهر رقم هاتفك لمن تستقبل الرسالة. ولا يستخدم الموقع أدوات تتبع إعلاني أو تحليلات طرف ثالث.',
  },
  {
    title: 'طريقة حفظ بيانات التواصل وحذفها',
    text: 'عند اختيارك التواصل عبر واتساب أو الهاتف أو X، يخضع حفظ الرسائل وحذفها أيضاً لسياسات تلك المنصات. على مستوى هذا الموقع نفسه، يُحفظ اختيار المظهر (فاتح/داكن/تلقائي) محلياً فقط في متصفحك (localStorage).',
    confirmNote: '[آلية حفظ بيانات التواصل وحذفها لدى فريق المبادرة تحتاج تأكيد صاحب المبادرة]',
  },
  {
    title: 'حدود السرية حين يفرض القانون الإفصاح',
    text: 'تلتزم المبادرة بأقصى درجات السرية الممكنة، مع الإقرار بالحدود القانونية التي قد يفرض فيها القانون الإفصاح عن معلومات في حالات استثنائية محددة.',
    confirmNote: '[صياغة الحدود القانونية المحلية تحتاج مراجعة مختص وصاحب المبادرة]',
  },
];

export default function PrivacyPage() {
  const { t } = useI18n();
  usePageMeta({
    title: t('privacy.title', 'سياسة الخصوصية'),
    description:
      t(
        'privacy.metaDescription',
        'التزام مبادرة ميريت بالسرية وتقليل البيانات وكيفية تعامل الموقع مع خصوصية المستفيدين.',
      ),
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('privacy.title', 'سياسة الخصوصية') },
    ]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Lock className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('privacy.kicker', 'السرية وحماية الخصوصية')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('privacy.title', 'سياسة الخصوصية')}
        </h1>
        <p className="text-[15px] text-text-muted m-0">
          {t('site.privacySummary', SITE_CONFIG.privacySummary)}
        </p>
      </div>

      {/* تنويه داخلي مخفي عن الزوار: البنود التي تحتاج تأكيد صاحب المبادرة معلَّمة
          في بيانات PRIVACY_POINTS بحقل confirmNote ولا تُعرض على الموقع. */}

      <div className="space-y-4">
        {PRIVACY_POINTS.map((pt, i) => (
          <section key={pt.title} className="merit-card p-5 sm:p-6 space-y-2">
            <h2 className="text-[17px] font-bold text-primary m-0">
              {t(`privacy.point.${i}.title`, pt.title)}
            </h2>
            <p className="m-0 text-[15px] text-text leading-relaxed">
              {t(`privacy.point.${i}.text`, pt.text)}
            </p>
            {/* confirmNote داخلي: لا يُعرض للزوار. */}
          </section>
        ))}
      </div>
    </div>
  );
}
