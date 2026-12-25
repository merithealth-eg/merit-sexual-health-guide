import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/siteConfig';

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
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 shrink-0 rounded-xl focus-visible:outline-primary"
      aria-label={`${SITE_CONFIG.initiativeName} — ${SITE_CONFIG.guideTitle}`}
    >
      <span className="leading-tight">
        <span
          className={`block font-brand font-bold text-[22px] ${
            inverted ? 'text-white' : 'text-text'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        {!compact && (
          <span
            className={`hidden sm:block text-[12px] font-medium ${
              inverted ? 'text-white/75' : 'text-text-muted'
            }`}
          >
            {SITE_CONFIG.guideTitle}
          </span>
        )}
      </span>
    </Link>
  );
}
