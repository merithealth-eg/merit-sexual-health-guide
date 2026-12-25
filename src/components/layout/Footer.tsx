import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Footer() {
  return (
    <footer className="bg-footer-bg text-footer-text pt-12 pb-28 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15 text-[14px]">
          <div className="space-y-3">
            <strong className="font-brand font-bold text-white text-2xl block">
              {SITE_CONFIG.brandName}
            </strong>
            <p className="m-0 leading-relaxed opacity-90">
              «{SITE_CONFIG.slogan}». {SITE_CONFIG.privacySummary}
            </p>
          </div>

          <div className="space-y-3">
            <strong className="text-white text-sm font-bold block">
              أقسام الدليل
            </strong>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 opacity-90">
              <Link to="/guide" className="hover:text-white transition">
                دليل العدوى
              </Link>
              <Link to="/testing" className="hover:text-white transition">
                الفحوصات والنافذة
              </Link>
              <Link to="/prevention" className="hover:text-white transition">
                الوقاية واللقاحات
              </Link>
              <Link to="/urgent" className="hover:text-white transition">
                متى أطلب المساعدة؟
              </Link>
              <Link to="/sources" className="hover:text-white transition">
                المراجع الطبية
              </Link>
              <Link to="/about" className="hover:text-white transition">
                من نحن
              </Link>
              <Link to="/contact" className="hover:text-white transition">
                تواصل معنا
              </Link>
              <Link to="/privacy" className="hover:text-white transition">
                سياسة الخصوصية
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <strong className="text-white text-sm font-bold block">
              تواصل معنا بسرية
            </strong>
            <div className="space-y-1.5 opacity-95">
              <p className="m-0">
                واتساب:{' '}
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
                هاتف:{' '}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-white font-bold hover:underline"
                  dir="ltr"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                منصة X:{' '}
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
              {SITE_CONFIG.statusBadge} · آخر إعداد: {SITE_CONFIG.lastPrepared}
            </p>
            <div className="pt-2 max-w-[240px]">
              <ThemeToggle variant="segmented" />
            </div>
          </div>
        </div>

        <div className="pt-5 text-[13px] opacity-80 leading-relaxed flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="m-0">{SITE_CONFIG.footerDisclaimer}</p>
          <span className="shrink-0 text-[12.5px]">
            © {SITE_CONFIG.initiativeName}
          </span>
        </div>
      </div>
    </footer>
  );
}
