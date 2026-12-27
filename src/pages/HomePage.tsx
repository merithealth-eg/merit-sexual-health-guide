import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookCheck,
  BookOpen,
  Bug,
  ChevronDown,
  Clock3,
  HeartPulse,
  MessageCircle,
  Microscope,
  Search,
  ShieldPlus,
  Syringe,
  Thermometer,
  TriangleAlert,
} from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCategory } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon, XLogoIcon } from '../components/ui/BrandIcons';
import { Callout } from '../components/guide/Callout';

const ICON_GRID_ITEMS: { to: string; label: string; icon: typeof BookOpen; urgent: boolean; key: string }[] = [
  { to: '/guide/intro', label: 'المقدمة', icon: BookOpen, urgent: false, key: 'home.icon.intro' },
  { to: '/prevention', label: 'الوقاية', icon: ShieldPlus, urgent: false, key: 'home.icon.prevention' },
  { to: '/testing', label: 'الفحوصات', icon: Microscope, urgent: false, key: 'home.icon.testing' },
  { to: '/guide', label: 'العدوى', icon: Bug, urgent: false, key: 'home.icon.infections' },
  { to: '/prevention#vaccines', label: 'التطعيم', icon: Syringe, urgent: false, key: 'home.icon.vaccines' },
  { to: '/guide/sexual-health', label: 'الصحة الجنسية', icon: HeartPulse, urgent: false, key: 'home.icon.sexualHealth' },
  { to: '/urgent', label: 'الطوارئ', icon: TriangleAlert, urgent: true, key: 'home.icon.urgent' },
  { to: '/contact', label: 'التواصل', icon: MessageCircle, urgent: false, key: 'home.icon.contact' },
  { to: '/sources', label: 'المراجع', icon: BookCheck, urgent: false, key: 'home.icon.sources' },
];

const QUICK_CHIPS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.discharge', ar: 'إفرازات' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.hpv', ar: 'HPV' },
  { key: 'home.chip.syphilis', ar: 'الزهري' },
  { key: 'home.chip.mpox', ar: 'Mpox' },
];

const INTENT_CARDS = [
  {
    to: '/urgent',
    key: 'urgent',
    kicker: 'عاجل',
    title: 'تعرض محتمل خلال 72 ساعة؟',
    sub: 'تقييم PEP بأسرع ما يمكن — كل ساعة تفرق.',
    urgent: true,
  },
  {
    to: '/guide',
    key: 'guide',
    kicker: 'ابدأ من هنا',
    title: 'أبحث عن معلومة عن عدوى أو عرض',
    sub: 'تصفّح دليل العدوى بلغة مبسطة وبلا وصم.',
    urgent: false,
  },
  {
    to: '/testing',
    key: 'testing',
    kicker: 'الفحوصات',
    title: 'أريد فهم الفحوصات وفترة النافذة',
    sub: 'NAT · مخبري Ag/Ab · سريع · منزلي.',
    urgent: false,
  },
  {
    to: '/prevention',
    key: 'prevention',
    kicker: 'الوقاية',
    title: 'الوقاية واللقاحات وPrEP/PEP',
    sub: 'خطوات عملية واضحة ومبدأ U=U.',
    urgent: false,
  },
];

const CATEGORY_ORDER: GuideCategory[] = [
  'basics',
  'viral',
  'bacterial',
  'parasitic',
  'lookalikes',
];

export default function HomePage({
  onOpenSearch,
}: {
  onOpenSearch: (query?: string) => void;
}) {
  const { t } = useI18n();
  const { categoryMeta: CATEGORY_META } = useContent();
  const [heroQuery, setHeroQuery] = useState('');

  usePageMeta({
    title: t('site.guideTitle', SITE_CONFIG.guideTitle),
    description: t(
      'home.metaDescription',
      'دليل مبسط وموثوق عن العدوى المنقولة جنسياً، الفحوصات، الوقاية، ومتى تطلب المساعدة الطبية — مبادرة ميريت.',
    ),
  });

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onOpenSearch(heroQuery);
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-12">
      {/* Friendly Calm Hero */}
      <section className="max-w-[1200px] mx-auto px-4 pt-6 sm:pt-8">
        <div className="hero-gradient rounded-3xl px-6 sm:px-10 py-9 sm:py-12 text-white shadow-soft">
          <div className="text-center mb-6">
            <p className="font-brand font-extrabold text-[34px] sm:text-[46px] leading-tight m-0">
              {t('site.brandName', SITE_CONFIG.brandName)}
            </p>
            <p className="m-0 mt-1.5 text-[13px] font-bold text-[#CDEAEA]">
              {t('home.badge', 'محتوى تثقيفي مجاني وسري')}
            </p>
            <div className="mx-auto mt-4 h-px w-20 bg-white/25" aria-hidden="true" />
          </div>

          <h1 className="font-brand font-extrabold text-3xl sm:text-[42px] leading-[1.55] m-0 mb-2">
            {t('site.guideTitle', SITE_CONFIG.guideTitle)}
          </h1>

          <p className="text-lg sm:text-xl font-bold m-0 mb-4 text-[#D5F3EF]">
            «{t('site.slogan', SITE_CONFIG.slogan)}»
          </p>

          <p className="text-[15px] sm:text-[16.5px] leading-relaxed m-0 mb-5 max-w-2xl text-[#E4F4F3]">
            {t(
              'home.heroLead',
              'ابدأ بسؤال واحد: هل تعرّضت خلال 72 ساعة، أم تبحث عن فحص أو وقاية، أم تريد الدليل كاملاً؟',
            )}
          </p>

          <form
            onSubmit={handleHeroSearch}
            role="search"
            className="flex flex-col sm:flex-row max-w-xl rounded-2xl overflow-hidden shadow-lg bg-white"
          >
            <div className="flex items-center flex-1 min-w-0 px-3.5">
              <Search
                className="w-5 h-5 text-[#4C6B73] shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t('home.searchPlaceholder', 'ابحث عن عدوى أو عرض...')}
                aria-label={t('home.searchAria', 'ابحث في دليل الصحة الجنسية')}
                className="flex-1 min-w-0 px-3 py-3.5 text-[13px] sm:text-[15px] outline-none bg-transparent text-[#15333C] placeholder:text-[#6B868D]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 text-[15px] font-bold shrink-0 bg-[#147A7E] hover:bg-[#0E6063] text-white transition"
            >
              {t('home.searchNow', 'بحث الآن')}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mt-5 mb-4">
            <Link
              to="/urgent"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[58px] px-5 rounded-2xl bg-[#B54A45] border border-white/10 text-white text-[15px] font-bold shadow-soft text-center hover:bg-[#9F3935] transition"
            >
              <Clock3 className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t('home.cta.recentExposure', 'اتعرضت من قريب')}</span>
            </Link>
            <Link
              to="/guide"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[58px] px-5 rounded-2xl bg-[#96601F] border border-white/10 text-white text-[15px] font-bold text-center hover:bg-[#7E511A] transition shadow-soft"
            >
              <Thermometer className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t('home.cta.symptoms', 'عندي أعراض')}</span>
            </Link>
            <Link
              to="/testing"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[58px] px-5 rounded-2xl bg-[#1E6F8A] border border-white/10 text-white text-[15px] font-bold text-center hover:bg-[#175C73] transition shadow-soft"
            >
              <Microscope className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t('home.cta.wantTest', 'عايز أفحص')}</span>
            </Link>
          </div>

          <div className="text-[13px] mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[#F4F9F9]">
            <span>{t('home.try', 'جرّب:')}</span>
            {QUICK_CHIPS.map((chip, idx) => (
              <span key={chip.key} className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSearch(t(chip.key, chip.ar))}
                  className="underline underline-offset-4 font-bold hover:text-white transition"
                >
                  {t(chip.key, chip.ar)}
                </button>
                {idx < QUICK_CHIPS.length - 1 && <span aria-hidden="true">·</span>}
              </span>
            ))}
          </div>

          <div className="text-[13px] mt-5 font-medium tracking-normal text-[#F4F9F9] flex flex-wrap gap-x-3 gap-y-1">
            <span>{t('site.statusBadge', SITE_CONFIG.statusBadge)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t('footer.lastPrepared', 'آخر إعداد')}: {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
            </span>
            {SITE_CONFIG.lastMedicalReview && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {t('sources.lastReview', 'تاريخ آخر مراجعة طبية:')}{' '}
                  {SITE_CONFIG.lastMedicalReview}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Everything else, folded away so the first screen stays calm */}
      <section className="max-w-[1200px] mx-auto px-4">
        <details className="merit-card overflow-hidden group">
          <summary className="cursor-pointer list-none px-5 sm:px-7 py-4 flex items-center justify-between gap-3">
            <span className="text-[15px] font-bold text-text">
              {t('home.showAll', 'عرض كل الأقسام والاختصارات')}
            </span>
            <ChevronDown
              className="w-5 h-5 text-text-muted shrink-0 transition-transform group-open:rotate-180"
              strokeWidth={2}
              aria-hidden="true"
            />
          </summary>
          <div className="px-3 sm:px-5 pb-6 pt-2 space-y-6 border-t border-border">
            <p className="px-2 sm:px-2 mt-4 mb-0 text-[14.5px] leading-relaxed text-text-muted">
              {t(
                'home.heroBody',
                'معلومات مبسطة عن العدوى وطرق انتقالها وأعراضها والفحوصات والوقاية. المعرفة الصحية تساعد على اتخاذ قرار واعٍ، ولا تغني عن التشخيص الطبي.',
              )}
            </p>
          {/* Quick shortcuts to every area of the guide */}
          <div className="px-2 sm:px-2">
            <div>
              <h2 className="text-lg sm:text-xl font-bold m-0 mb-4 text-center text-text">
                {t('home.whereToStart', 'من أين تبدأ؟')}
              </h2>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {ICON_GRID_ITEMS.map(({ to, label, icon: Icon, urgent, key }) => (
                  <Link
                    key={key}
                    to={to}
                    className={`rounded-2xl py-4 sm:py-5 px-2 flex flex-col items-center justify-center gap-2.5 text-center transition hover:scale-[1.02] ${
                      urgent
                        ? 'bg-urgent-soft text-urgent-text hover:bg-urgent-soft/80 border border-urgent-border/30'
                        : 'bg-surface-muted text-text hover:bg-accent-soft border border-transparent hover:border-border-strong'
                    }`}
                  >
                    <Icon
                      className="w-6 h-6"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] sm:text-[15px] font-bold leading-snug">
                      {t(key, label)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Intent Quick-Cards */}
          <div className="px-2 sm:px-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTENT_CARDS.map((card) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className={`merit-card p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 ${
                    card.urgent ? 'bg-urgent-soft border-urgent-border' : ''
                  }`}
                >
                  <div>
                    <div
                      className={`text-[12.5px] font-bold mb-1.5 ${
                        card.urgent ? 'text-urgent-text' : 'text-primary'
                      }`}
                    >
                      {t(`home.intent.${card.key}.kicker`, card.kicker)}
                    </div>
                    <strong
                      className={`block text-[16px] leading-snug mb-1.5 ${
                        card.urgent ? 'text-urgent-text' : 'text-text'
                      }`}
                    >
                      {t(`home.intent.${card.key}.title`, card.title)}
                    </strong>
                    <span className="block text-[13.5px] text-text-muted leading-relaxed">
                      {t(`home.intent.${card.key}.sub`, card.sub)}
                    </span>
                  </div>
                  <span
                    className={`text-sm font-bold inline-flex items-center gap-1.5 ${
                      card.urgent ? 'text-urgent-text' : 'text-primary'
                    }`}
                  >
                    {t('home.learnMore', 'اعرف أكثر')}
                    <ForwardArrow className="w-4 h-4" strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
          </div>
        </details>
      </section>

      {/* Browse by Category */}
      <section className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="text-xl font-bold m-0 text-text">
            {t('home.browseByCategory', 'تصفّح الدليل حسب التصنيف')}
          </h2>
          <Link
            to="/guide"
            className="text-sm font-bold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.openFullGuide', 'فتح الدليل الكامل')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORY_ORDER.map((catKey) => {
            const meta = CATEGORY_META[catKey];
            return (
              <Link
                key={catKey}
                to={`/guide?category=${catKey}`}
                className="merit-card p-5 transition hover:-translate-y-0.5 flex flex-col gap-2"
              >
                <span
                  className="inline-block w-10 h-1.5 rounded-full"
                  style={{ backgroundColor: meta.colorVar }}
                  aria-hidden="true"
                />
                <strong
                  className="block text-[15.5px] font-bold"
                  style={{ color: meta.colorVar }}
                >
                  {meta.label}
                </strong>
                <span className="block text-[13.5px] text-text-muted leading-relaxed">
                  {meta.description}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Free Services Strip */}
      <section className="max-w-[1200px] mx-auto px-4">
        <div className="merit-card bg-band p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-xl sm:text-2xl font-bold m-0 text-text">
              {t('home.contactTitle', 'تواصل معنا مجاناً وبسرية تامة')}
            </h2>
            <p className="text-[15px] m-0 leading-relaxed text-text-muted">
              {t('home.contactBody', 'تحليل مجاني، أو حزمة وقائية مجانية، أو أي استشارة.')}{' '}
              {t('site.privacySummary', SITE_CONFIG.privacySummary)}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.freeServices.map((srv, i) => (
                <span
                  key={`${i}-${srv}`}
                  className="px-3.5 py-1 rounded-full bg-surface border border-border text-[13px] font-bold text-primary"
                >
                  {t(`site.free.${i}`, srv)}
                </span>
              ))}
            </div>
            <p className="m-0 text-[12.5px] text-text-subtle leading-relaxed">
              {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline"
            >
              <span>{t('home.servicesLink', 'اعرف كل الخدمات')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-wa-green hover:opacity-95 text-[#052E16] text-[15px] font-bold shadow-soft transition"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t('home.waCta', 'تواصل عبر واتساب')}</span>
            </a>
            <a
              href={SITE_CONFIG.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F1419] border border-[#0F1419] hover:bg-black text-white text-[15px] font-bold shadow-soft transition"
            >
              <XLogoIcon className="w-4 h-4" />
              <span>
                <bdi dir="ltr">{SITE_CONFIG.xHandle}</bdi> {t('home.onX', 'على X')}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Gentle Disclaimer & Founder Note */}
      <section className="max-w-[1200px] mx-auto px-4 space-y-4">
        <Callout tone="note" title={t('home.disclaimerTitle', 'تنبيه طبي لطيف')}>
          {t('site.disclaimer', SITE_CONFIG.disclaimer)}
        </Callout>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-text-muted">
          <span>
            {t('home.preparedBy', 'أُعدَّ هذا الدليل بواسطة')}{' '}
            <strong className="text-text">{t('site.initiativeName', SITE_CONFIG.initiativeName)}</strong>.
          </span>
          <Link
            to="/about"
            className="text-primary font-bold hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.readAbout', 'اقرأ عن المبادرة')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
