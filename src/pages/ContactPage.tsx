import { Link } from 'react-router-dom';
import { Lock, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';

export default function ContactPage() {
  usePageMeta({
    title: 'تواصل معنا',
    description:
      'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة. بسرية تامة عبر واتساب أو الهاتف أو X.',
  });

  return (
    <div
      id="contact"
      className="max-w-[920px] mx-auto px-4 py-6 sm:py-8 space-y-7"
    >
      <Breadcrumb
        items={[{ label: 'الرئيسية', to: '/' }, { label: 'تواصل معنا' }]}
      />

      <div className="space-y-2 pb-4 border-b border-border">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{SITE_CONFIG.initiativeName}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          تواصل معنا
        </h1>
        <p className="text-[16px] text-text-muted m-0 leading-relaxed">
          تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة. بسرية تامة.
        </p>
      </div>

      {/* Direct contact buttons only — NO data input form (brief §contact) */}
      <section className="merit-card p-6 sm:p-8 space-y-6">
        <p className="m-0 text-[15px] text-text leading-relaxed">
          يمكنك استخدام زر واتساب أدناه أو الاتصال مباشرةً في أي وقت. جميع خدمات
          مبادرة ميريت مجانية بالكامل، وتُقدَّم بسرية تامة.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl p-5 bg-wa-green text-[#052E16] flex flex-col items-center justify-center gap-2.5 text-center shadow-soft hover:opacity-95 transition"
          >
            <WhatsAppIcon className="w-7 h-7" />
            <strong className="text-[16px]">واتساب</strong>
            <span dir="ltr" className="text-xs font-latin opacity-90">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="rounded-2xl p-5 bg-primary text-primary-ink flex flex-col items-center justify-center gap-2.5 text-center shadow-soft hover:bg-primary-hover transition"
          >
            <Phone className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
            <strong className="text-[16px]">اتصال هاتفي</strong>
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
            <strong className="text-[16px]">منصة X</strong>
            <span dir="ltr" className="text-xs font-latin text-white/85">
              {SITE_CONFIG.xHandle}
            </span>
          </a>
        </div>

        <p className="m-0 text-xs text-text-subtle leading-relaxed">
          حساب X ({SITE_CONFIG.xHandle}) قيد التأكيد النهائي من إدارة المبادرة.
          لا يوجد نموذج لإدخال البيانات على هذا الموقع حمايةً لخصوصيتك.
        </p>
      </section>

      <Callout tone="safe" title="خصوصيتك أولاً">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>
            {SITE_CONFIG.privacySummary}
          </span>
          <Link
            to="/privacy"
            className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4 shrink-0"
          >
            <Lock className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>اقرأ سياسة الخصوصية</span>
          </Link>
        </div>
      </Callout>
    </div>
  );
}
