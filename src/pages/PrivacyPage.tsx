import { Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';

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
    text: 'هذا الموقع لا يضم نماذج لإدخال البيانات الصحية أو الشخصية، ولا يستخدم أدوات تتبع إعلاني أو تحليلات طرف ثالث على استعلامات البحث.',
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
  usePageMeta({
    title: 'سياسة الخصوصية',
    description:
      'التزام مبادرة ميريت بالسرية وتقليل البيانات وكيفية تعامل الموقع مع خصوصية المستفيدين.',
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[{ label: 'الرئيسية', to: '/' }, { label: 'سياسة الخصوصية' }]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Lock className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>السرية وحماية الخصوصية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          سياسة الخصوصية
        </h1>
        <p className="text-[15px] text-text-muted m-0">
          {SITE_CONFIG.privacySummary}
        </p>
      </div>

      <Callout tone="note" title="تنويه بالشفافية">
        التزاماً بعدم كتابة وعود غير مؤكدة عملياً، جرى تعليم البنود التي تتعلق
        بإجراءات الفريق الداخلية خارج الموقع لتأكيدها ومراجعتها من قِبل صاحب
        المبادرة قبل الاعتماد النهائي.
      </Callout>

      <div className="space-y-4">
        {PRIVACY_POINTS.map((pt) => (
          <section key={pt.title} className="merit-card p-5 sm:p-6 space-y-2">
            <h2 className="text-[17px] font-bold text-primary m-0">
              {pt.title}
            </h2>
            <p className="m-0 text-[15px] text-text leading-relaxed">
              {pt.text}
            </p>
            {pt.confirmNote && (
              <p className="m-0 text-[12.5px] text-text-subtle font-medium">
                {pt.confirmNote}
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
