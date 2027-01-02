import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useI18n } from '../../i18n/I18nProvider';
import { EyeOfHorus } from './EgyptianMotifs';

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
      className="inline-flex items-center gap-2.5 shrink-0 rounded-xl focus-visible:outline-primary"
      aria-label={`${t('site.initiativeName', SITE_CONFIG.initiativeName)} — ${t('site.guideTitle', SITE_CONFIG.guideTitle)}`}
    >
      <EyeOfHorus className="brand-eye" />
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
