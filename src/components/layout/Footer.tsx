import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useI18n } from '../../i18n/I18nProvider';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-footer-bg text-footer-text pt-12 pb-28 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15 text-[14px]">
          <div className="space-y-3">
            <strong className="font-brand font-bold text-white text-2xl block">
              {t('site.brandName', SITE_CONFIG.brandName)}
            </strong>
            <p className="m-0 leading-relaxed opacity-90">
              «{t('site.slogan', SITE_CONFIG.slogan)}». {t('site.privacySummary', SITE_CONFIG.privacySummary)}
            </p>
          </div>

          <div className="space-y-3">
            <strong className="text-white text-sm font-bold block">
              {t('footer.sections', 'أقسام الدليل')}
            </strong>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 opacity-90">
              <Link to="/guide" className="hover:text-white transition">
                {t('footer.guide', 'دليل العدوى')}
              </Link>
              <Link to="/testing" className="hover:text-white transition">
                {t('footer.testing', 'الفحوصات والنافذة')}
              </Link>
              <Link to="/prevention" className="hover:text-white transition">
                {t('footer.prevention', 'الوقاية واللقاحات')}
              </Link>
              <Link to="/urgent" className="hover:text-white transition">
                {t('footer.urgent', 'متى أطلب المساعدة؟')}
              </Link>
              <Link to="/sources" className="hover:text-white transition">
                {t('footer.sources', 'المراجع الطبية')}
              </Link>
              <Link to="/about" className="hover:text-white transition">
                {t('footer.about', 'من نحن')}
              </Link>
              <Link to="/contact" className="hover:text-white transition">
                {t('footer.contact', 'تواصل معنا')}
              </Link>
              <Link to="/privacy" className="hover:text-white transition">
                {t('footer.privacy', 'سياسة الخصوصية')}
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <strong className="text-white text-sm font-bold block">
              {t('footer.contactConfidential', 'تواصل معنا بسرية')}
            </strong>
            <div className="space-y-1.5 opacity-95">
              <p className="m-0">
                {t('footer.whatsapp', 'واتساب')}:{' '}
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:underline"
                  dir="ltr"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                {t('footer.phone', 'هاتف')}:{' '}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-white font-bold hover:underline"
                  dir="ltr"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                {t('footer.x', 'منصة X')}:{' '}
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:underline"
                  dir="ltr"
                >
                  {SITE_CONFIG.xHandle}
                </a>
              </p>
            </div>
            <p className="m-0 text-[12.5px] opacity-75 pt-1">
              {t('site.statusBadge', SITE_CONFIG.statusBadge)} ·{' '}
              {t('footer.lastPrepared', 'آخر إعداد')}: {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
            </p>
            <div className="pt-2 max-w-[240px]">
              <ThemeToggle variant="segmented" />
            </div>
          </div>
        </div>

        <div className="pt-5 text-[13px] opacity-80 leading-relaxed flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="m-0">{t('site.footerDisclaimer', SITE_CONFIG.footerDisclaimer)}</p>
          <span className="shrink-0 text-[12.5px]">
            © {t('site.initiativeName', SITE_CONFIG.initiativeName)}
          </span>
        </div>
      </div>
    </footer>
  );
}
