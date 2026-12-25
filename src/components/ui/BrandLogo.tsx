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
      <span
        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-soft ${
          inverted
            ? 'bg-white/15 text-white border border-white/25'
            : 'bg-primary text-primary-ink'
        }`}
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4s6 2.5 6 7.5c0 4.5-3 7.5-6 8.5-3-1-6-4-6-8.5C6 6.5 12 4 12 4Z" />
          <path d="M12 9v6M9.5 12h5" />
        </svg>
      </span>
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
