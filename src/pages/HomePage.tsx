import { BottlePhoto } from '../components/ui/BottlePhoto';
import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, FlaskConical, ShieldPlus, BookOpenText, HeartHandshake, Newspaper, ListChecks, CalendarCheck } from 'lucide-react';
import { ForwardArrow } from '../components/ui/DirIcon';
import { SITE_CONFIG } from '../config/siteConfig';
import { useContent } from '../i18n/useContent';
import { useI18n } from '../i18n/I18nProvider';
import { GuideCarousel } from '../components/guide/GuideCarousel';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/ui/BrandIcons';
import { Callout } from '../components/guide/Callout';
import { EyeOfHorus, LotusDivider, NutCeiling } from '../components/ui/EgyptianMotifs';


const QUICK_CHIPS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.syphilis', ar: 'الزّهري' },
];


export default function HomePage({
  onOpenSearch,
}: {
  onOpenSearch: (query?: string) => void;
}) {
  const { t } = useI18n();
  const { guideSections } = useContent();
  const [heroQuery, setHeroQuery] = useState('');
  // Keep the suggested article stable while the reader is on the page.
  const randomArticle = useMemo(() => {
    const pool = guideSections.filter((section) => section.slug !== 'intro');
    return pool[Math.floor(Math.random() * pool.length)];
  }, [guideSections]);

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
    <div className="home-layout pb-12">
      <section className="welcome">
        <NutCeiling className="nut-ceiling" />
        <div className="welcome-copy">
          <p className="trust-line">
            <ShieldCheck size={18} aria-hidden />
            {t('home.trustLine', 'محتوى طبي مراجَع · سري 100%')}
          </p>

          <h1 className="font-brand font-bold text-[1.95rem] sm:text-[2.65rem] leading-[1.35] m-0 mb-2 text-text">
            {t('site.guideTitle', SITE_CONFIG.guideTitle)}
          </h1>

          <p className="text-base sm:text-lg leading-[1.7] m-0 mb-5 max-w-[60ch] text-text-muted">
            {t('site.slogan', SITE_CONFIG.slogan)}
          </p>

          <form
            onSubmit={handleHeroSearch}
            role="search"
            className="flex flex-wrap items-stretch max-w-xl rounded-md overflow-hidden border border-border bg-surface transition focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20"
          >
            <div className="flex items-center flex-1 min-w-0 px-3">
              <Search
                className="hidden sm:block w-5 h-5 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t('nav.searchPlaceholder', 'دوّر في الدليل...')}
                aria-label={t('home.searchAria', 'دوّر في دليل الصحة')}
                className="flex-1 min-w-0 px-2.5 py-3 text-base outline-none focus-visible:outline-none bg-transparent text-[var(--text)] placeholder:text-[var(--text-muted)]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 shrink-0 bg-primary hover:bg-primary-hover text-primary-ink text-sm font-bold transition"
            >
              <Search className="w-[18px] h-[18px] sm:hidden" strokeWidth={2} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{t('home.searchNow', 'دوّر دلوقتي')}</span>
            </button>
          </form>

          <div className="suggested-search">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => onOpenSearch(t(chip.key, chip.ar))}
                className="inline-flex items-center min-h-7 text-sm font-semibold text-primary underline decoration-border-strong underline-offset-4 transition hover:decoration-primary"
              >
                {t(chip.key, chip.ar)}
              </button>
            ))}
          </div>
        </div>
        <img src="./images/merit/welcome.webp" width="336" height="768" alt="" className="welcome-art" />
      </section>

      <section className="quick-access" aria-labelledby="quick-access-heading">
        <h2 id="quick-access-heading" className="sr-only">
          {t('home.quickAccess.title', 'وصول سريع')}
        </h2>
        <Link to="/testing">
          <FlaskConical aria-hidden />
          <span>
            <strong>{t('home.qa.testing.title', 'فحص HIV مجاني')}</strong>
            {t('home.qa.testing.sub', 'اعرف أقرب مكان للفحص')}
          </span>
          <ForwardArrow />
        </Link>
        <Link to="/prevention">
          <ShieldPlus aria-hidden />
          <span>
            <strong>{t('home.qa.prevention.title', 'PrEP وPEP')}</strong>
            {t('home.qa.prevention.sub', 'احمي نفسك بثقة')}
          </span>
          <ForwardArrow />
        </Link>
        <Link to="/booking">
          <CalendarCheck aria-hidden />
          <span>
            <strong>{t('booking.title', 'حجز معاد')}</strong>
            {t('booking.intro', 'احجز مع ميريت بسرية تامة وهنكلمك للتأكيد.')}
          </span>
          <ForwardArrow />
        </Link>
        <Link to="/services">
          <ListChecks aria-hidden />
          <span>
            <strong>{t('nav.services', 'خدماتنا')}</strong>
            {t('home.qa.services.sub', 'اختار الخدمات اللي محتاجها')}
          </span>
          <ForwardArrow />
        </Link>
        <Link to="/news">
          <Newspaper aria-hidden />
          <span>
            <strong>{t('nav.news', 'الأخبار')}</strong>
            {t('home.qa.news.sub', 'آخر أخبار الصحة الجنسية')}
          </span>
          <ForwardArrow />
        </Link>
      </section>

      <GuideCarousel />

      {randomArticle && (
        <section className="featured-reading">
          <Link to={`/guide/${randomArticle.slug}`}>
            <BookOpenText aria-hidden />
            <div>
              <EyeOfHorus className="eye-of-horus-inline" />
              <h2 className="text-lg font-bold">{randomArticle.title}</h2>
              <p className="text-sm leading-relaxed text-text-muted">{randomArticle.summary}</p>
            </div>
            <ForwardArrow className="shrink-0" />
          </Link>
        </section>
      )}

      <LotusDivider />

      {/* Services: what Merit actually offers, in plain rows */}
      <section className="services-panel" aria-labelledby="services-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h2 id="services-heading" className="text-xl font-bold m-0 text-text">
            {t('services.title', 'خدماتنا')}
          </h2>
          <Link
            to="/services"
            className="text-sm font-bold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.servicesLink', 'اعرف كل الخدمات')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
        <p className="m-0 mb-4 text-base leading-[1.8] text-text-muted max-w-[70ch]">
          {t(
            'home.servicesBody',
            'ميريت معاكم في كل مكان، وكل خدماتها بسرية تامة. لطلب خدمة أو الاستفسار عنها، كلّمنا على واتساب.',
          )}
        </p>

        <div className="services-content">
          <div className="service-list divide-y divide-border">
            {[
              {
                key: 'prevention',
                label: t('home.servicesGroup.prevention', 'الوقاية'),
                items: [0, 1, 2, 3],
              },
              {
                key: 'tests',
                label: t('home.servicesGroup.tests', 'التحاليل'),
                items: [4, 5],
              },
              {
                key: 'care',
                label: t('home.servicesGroup.care', 'الاستشارة والمتابعة'),
                items: [6, 7, 8, 9],
              },
            ].map((group) => (
              <div
                key={group.key}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 sm:px-5 py-3"
              >
                <strong className="shrink-0 text-base font-bold text-text">
                  {group.label}
                </strong>
                <span className="min-w-0 text-sm text-text-muted leading-relaxed">
                  {group.items
                    .map((i) => t(`site.free.${i}`, SITE_CONFIG.freeServices[i]))
                    .join(' · ')}
                </span>
              </div>
            ))}
          </div>

          <figure className="medicine-display">
            <div className="grid grid-cols-2 gap-1 mx-auto">
              <BottlePhoto kind="pep" />
              <BottlePhoto kind="prep" />
            </div>
            <figcaption className="text-xs text-text-subtle">
              {t('home.servicesPhotoCaption', 'أقراص PEP وPrEP المتاحة في ميريت.')}
            </figcaption>
          </figure>
        </div>

        <p className="m-0 mt-3 text-sm leading-relaxed text-text-muted">
          {t('site.labDiscount', SITE_CONFIG.labDiscountNote)}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-ink text-sm font-bold transition hover:bg-primary-hover"
          >
            <span>{t('booking.title', 'حجز معاد')}</span>
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-wa-green text-[#052E16] text-sm font-bold transition hover:opacity-95"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>{t('home.waCta', 'تواصل عبر واتساب')}</span>
          </a>
        </div>
      </section>

      <LotusDivider />

      {/* A small introduction to MERIT */}
      <section className="mission" aria-labelledby="about-merit-heading">
        <div className="space-y-3">
          <HeartHandshake aria-hidden size={38} />
          <h2 id="about-merit-heading" className="text-lg font-bold m-0 text-text">
            {t('home.aboutTitle', 'عن ميريت')}
          </h2>
          <p className="m-0 text-sm leading-[1.8] text-text-muted max-w-[70ch]">
            {t(
              'home.aboutBody',
              'مبادرة ميريت مبادرة مجتمعية، ميريت معاكم في كل مكان، للحد من وصم فيروس HIV وتسهيل الوصول للفحص والوقاية، بسرية تامة ودون تسجيل بيانات شخصية على الموقع.',
            )}
          </p>
          <div className="pt-1">
            <Link to="/about" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4">
              <span>{t('home.aboutLink', 'اعرف أكتر عن ميريت')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gentle Disclaimer & Founder Note */}
      <section className="max-w-[1120px] mx-auto px-4 space-y-4">
        <Callout tone="note" title={t('home.disclaimerTitle', 'تنبيه طبي بسيط')}>
          {t('site.disclaimer', SITE_CONFIG.disclaimer)}
        </Callout>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-text-muted">
          <span>
            {t('home.preparedBy', 'الدليل ده اتجهز بواسطة')}{' '}
            <strong className="text-text">{t('site.initiativeName', SITE_CONFIG.initiativeName)}</strong>.
          </span>
          <Link
            to="/about"
            className="text-primary font-bold hover:underline underline-offset-4 inline-flex items-center gap-1"
          >
            {t('home.readAbout', 'اقرا عن المبادرة')}
            <ForwardArrow className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
