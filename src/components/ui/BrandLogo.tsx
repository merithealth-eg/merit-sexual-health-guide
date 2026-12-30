import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useI18n } from '../../i18n/I18nProvider';

interface BrandLogoProps {
  compact?: boolean;
  onClick?: () => void;
  inverted?: boolean;
}

export function BrandLogo({
  compact = false,
  onClick,
  inverted = false,
}: BrandLogoProps) {
  const { t } = useI18n();

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-1 sm:gap-2.5 shrink-0 rounded-xl focus-visible:outline-primary"
      aria-label={`${t('site.initiativeName', SITE_CONFIG.initiativeName)} — ${t('site.guideTitle', SITE_CONFIG.guideTitle)}`}
    >
      <img src="./images/merit/logo-96.png" width="40" height="40" alt="" className="w-7 sm:w-10 shrink-0" />
      <span className="leading-tight">
        <span
          className={`block font-brand font-bold text-[22px] ${
            inverted ? 'text-white' : 'text-text'
          }`}
        >
          {t('site.brandName', SITE_CONFIG.brandName)}
        </span>
        {!compact && (
          <span
            className={`hidden sm:block text-[12px] font-semibold ${
              inverted ? 'text-white/90' : 'text-text-muted'
            }`}
          >
            {t('site.guideTitle', SITE_CONFIG.guideTitle)}
          </span>
        )}
      </span>
    </Link>
  );
}
