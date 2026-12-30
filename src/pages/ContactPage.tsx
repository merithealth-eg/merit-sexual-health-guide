import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';
import { usePronouns } from '../i18n/PronounProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

export default function ContactPage() {
  const { t } = useI18n();
  const { key: pronounKey, ar: pronounAr } = usePronouns();
  usePageMeta({
    title: t('contact.title', 'تواصل معانا'),
    description:
      t(
        'contact.metaDescription',
        'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة. بكل خصوصية على واتساب أو الهاتف أو X.',
      ),
  });

  return (
    <div
      id="contact"
      className="max-w-[920px] mx-auto px-4 py-6 sm:py-8 space-y-7"
    >
      <Breadcrumb
        items={[
      { label: t('crumb.home', 'الرئيسية'), to: '/' },
      { label: t('contact.title', 'تواصل معانا') },
    ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <img src="./images/merit/confidential.webp" className="w-5 h-5" alt="" />
          <span>{t('site.initiativeName', SITE_CONFIG.initiativeName)}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('contact.title', 'تواصل معانا')}
        </h1>
        <p className="text-base text-text-muted m-0 leading-relaxed">
          {t(
            pronounKey('contact.lead'),
            pronounAr({
              feminine: 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة ليكي. بكل خصوصية.',
              masculine: 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة ليك. بكل خصوصية.',
              neutral: 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة ليكم. بكل خصوصية.',
            }),
          )}
        </p>
      </div>

      {/* Direct contact buttons only — NO data input form (brief §contact) */}
      <section className="merit-card p-6 sm:p-8 space-y-6">
        <p className="m-0 text-base text-text leading-relaxed">
          {t(
            'contact.body',
            'تقدر تستخدم زر واتساب أدناه أو الاتصال مباشرةً في أي وقت. كل خدمات ميريت مجانية بالكامل، وبتتقدم بكل خصوصية.',
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl p-5 bg-wa-green text-[#052E16] flex flex-col items-center justify-center gap-2.5 text-center shadow-soft hover:opacity-95 transition"
          >
            <WhatsAppIcon className="w-7 h-7" />
            <strong className="text-base">{t('contact.whatsapp', 'واتساب')}</strong>
            <span dir="ltr" className="text-xs font-latin opacity-90">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>

          <a
            href={SITE_CONFIG.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl p-5 bg-[#0F1419] border border-[#0F1419] hover:bg-black text-white flex flex-col items-center justify-center gap-2.5 text-center shadow-soft transition"
          >
            <XLogoIcon className="w-6 h-6" />
            <strong className="text-base">{t('contact.x', 'منصة X')}</strong>
            <span dir="ltr" className="text-xs font-latin text-white/85">
              {SITE_CONFIG.xHandle}
            </span>
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61581875152583"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl p-5 bg-[#125bb8] border border-[#125bb8] hover:opacity-95 text-white flex flex-col items-center justify-center gap-2.5 text-center shadow-soft transition"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.49 21v-7.55h2.54l.38-2.95h-2.92V8.61c0-.85.24-1.43 1.47-1.43h1.57V4.54c-.27-.04-1.2-.12-2.3-.12-2.28 0-3.84 1.39-3.84 3.96v2.12H7.82v2.95h2.57V21h3.1z" /></svg>
            <strong className="text-base">Facebook · {t('contact.facebookName', 'ميريت')}</strong>
          </a>
        </div>

        <p className="m-0 text-xs text-text-subtle leading-relaxed">
          {t(
            'contact.privacyLine',
            'لا يُخزَّن أي شيء تكتبه على هذا الموقع؛ استبيان صفحة الطوارئ يُرسل إجاباتك عبر واتساب مباشرة، وواتساب يُظهر رقم هاتفك للمبادرة.',
          )}
        </p>
      </section>

      <Callout tone="safe" title={t('contact.privacyTitle', 'خصوصيتك أول حاجة')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>
            {t('site.privacySummary', SITE_CONFIG.privacySummary)}
          </span>
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4 shrink-0"
          >
            <Lock className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('contact.readPrivacy', 'اقرا سياسة الخصوصية')}</span>
          </Link>
        </div>
      </Callout>
    </div>
  );
}
