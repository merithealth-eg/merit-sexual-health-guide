import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, Send, TriangleAlert } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

const URGENT_ITEMS = [
  'تعرض محتمل لـ HIV خلال 72 ساعة لتقييم PEP، وكلما أبكر كان أفضل.',
  'ألم مفاجئ أو شديد في الخصية، أو ألم شديد أسفل البطن، أو حمى مع ألم بالحوض.',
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
  const [exposureTime, setExposureTime] = useState('');
  const [customExposureTime, setCustomExposureTime] = useState('');
  const [protectedSex, setProtectedSex] = useState('');
  const [wounds, setWounds] = useState('');
  const [exposureType, setExposureType] = useState('');

  usePageMeta({
    title: 'متى أطلب المساعدة الطبية؟',
    description:
      'الحالات العاجلة التي تستدعي التوجه الفوري للرعاية الطبية (بما فيها PEP خلال 72 ساعة)، والحالات التي تستدعي حجز تقييم قريب.',
  });

  const whatsappMessage = useMemo(() => {
    const questions = [
      `متى تم التعرض: ${exposureTime === 'أكتب منذ متى حصل التعرض' ? (customExposureTime ? `منذ ${customExposureTime}` : 'لم يذكر المدة') : (exposureTime || 'لم يتم الاختيار')}`,
      `هل كانت العلاقة محمية: ${protectedSex || 'لم يتم الاختيار'}`,
      `هل حدثت جروح أو كانت هناك جروح سابقة: ${wounds || 'لم يتم الاختيار'}`,
      `نوع التعرض: ${exposureType || 'لم يتم الاختيار'}`,
    ];

    return `مرحباً، أريد استبياناً عاجلاً بخصوص تعرض محتمل لـ HIV\n\n${questions.join('\n')}`;
  }, [exposureTime, customExposureTime, protectedSex, wounds, exposureType]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.open(buildWhatsappUrl(whatsappMessage), '_blank', 'noopener,noreferrer');
  };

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
          className="merit-card bg-urgent-soft border-urgent-border border-s-4 p-5 sm:p-6 space-y-5 shadow-soft"
        >
          <div className="flex items-center gap-2.5 text-urgent-text">
            <TriangleAlert className="w-6 h-6 shrink-0" strokeWidth={2} aria-hidden="true" />
            <h2 id="urgent-now-heading" className="text-xl font-bold m-0">
              عاجل (اذهب فوراً)
            </h2>
          </div>
          <div className="space-y-2">
            <h3 className="text-[15px] font-bold m-0 text-urgent-text">
              علامات تستدعي التوجه الفوري إلى الطوارئ
            </h3>
            <ul className="list-disc ps-6 m-0 space-y-2 text-[14.5px] leading-relaxed text-text">
              {URGENT_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="pt-1 border-t border-urgent-border/40">
            <h3 className="text-[15px] font-bold m-0 mt-3 mb-1 text-urgent-text">
              استبيان سريع عن التعرض (اختياري)
            </h3>
            <p className="text-[13px] text-text-muted m-0 mb-3">
              أجب عن الأسئلة التالية لنرسل لك إجاباتك على واتساب مع توجيه سريع.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 text-text">
            <fieldset className="space-y-2">
              <legend className="text-sm font-bold mb-1">متى تم التعرض؟</legend>
              <div className="grid grid-cols-2 gap-2">
                {['خلال 24 ساعة', '24–48 ساعة', '48–72 ساعة', 'أكثر من 72 ساعة', 'أكتب منذ متى حصل التعرض'].map((option) => (
                  <label key={option} className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${exposureTime === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                    <input
                      type="radio"
                      name="exposureTime"
                      value={option}
                      checked={exposureTime === option}
                      onChange={(event) => setExposureTime(event.target.value)}
                      className="mt-1 accent-primary"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {exposureTime === 'أكتب منذ متى حصل التعرض' && (
                <input
                  type="text"
                  value={customExposureTime}
                  onChange={(event) => setCustomExposureTime(event.target.value)}
                  placeholder="مثلاً: منذ 3 أيام"
                  className="w-full mt-3 rounded-xl border border-border-strong bg-surface px-4 py-3 text-[14.5px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              )}
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold mb-1">هل كانت العلاقة محمية؟</legend>
              <div className="grid grid-cols-2 gap-2">
                {['نعم', 'لا', 'غير متأكد'].map((option) => (
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${protectedSex === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                    <input type="radio" name="protectedSex" value={option} checked={protectedSex === option} onChange={(event) => setProtectedSex(event.target.value)} className="accent-primary" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold mb-1">هل حدثت جروح أو كانت هناك جروح سابقة؟</legend>
              <div className="grid grid-cols-2 gap-2">
                {['نعم - جروح حديثة', 'نعم - جروح سابقة', 'لا', 'غير متأكد'].map((option) => (
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${wounds === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                    <input type="radio" name="wounds" value={option} checked={wounds === option} onChange={(event) => setWounds(event.target.value)} className="accent-primary" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-bold mb-1">كيف تم التعرض؟</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {['علاقة جنسية', 'وخز بإبرة أو مشاركة إبرة', 'جرح دموي أو تلامس دم', 'اعتداء جنسي / تعرض غير متفق عليه', 'غير متأكد'].map((option) => (
                  <label key={option} className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3.5 text-[14px] cursor-pointer transition shadow-sm ${exposureType === option ? 'border-primary bg-accent-soft text-primary font-bold' : 'border-border bg-surface text-text hover:border-primary/60 hover:bg-surface-muted'}`}>
                    <input type="radio" name="exposureType" value={option} checked={exposureType === option} onChange={(event) => setExposureType(event.target.value)} className="accent-primary" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {['خلال 24 ساعة', '24–48 ساعة', '48–72 ساعة'].includes(exposureTime) && (
              <p className="m-0 rounded-xl border border-urgent-border bg-urgent-soft px-4 py-3 text-[14px] font-bold text-urgent-text">
                توجّه فوراً لأقرب خدمة طبية لتقييم PEP، ولا تنتظر الرد على واتساب.
              </p>
            )}
            {exposureTime === 'أكثر من 72 ساعة' && (
              <p className="m-0 rounded-xl border border-note-border bg-note-bg px-4 py-3 text-[14px] font-bold text-note-text">
                فات وقت PEP، لكن راجع طبيباً لتحديد مواعيد الفحص.
              </p>
            )}

            <p className="m-0 text-[12.5px] text-text-subtle leading-relaxed">
              إجاباتك لا تُحفظ على الموقع؛ تُرسل عبر واتساب، الذي يُظهر رقم هاتفك للمبادرة.
            </p>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-wa-green text-[#052E16] text-sm font-bold shadow-soft transition hover:opacity-95"
            >
              <Send className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>إرسال الإجابات عبر واتساب</span>
            </button>
          </form>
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
