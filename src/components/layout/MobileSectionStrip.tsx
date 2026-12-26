import { NavLink } from 'react-router-dom';
import { MOBILE_FLOAT_NAV_ITEMS } from '../../config/navigation';
import { useI18n } from '../../i18n/I18nProvider';

const NAV_LABEL_KEYS: Record<string, string> = {
  '/': 'nav.home',
  '/guide': 'nav.guide',
  '/testing': 'nav.testing',
  '/prevention': 'nav.prevention',
  '/urgent': 'nav.urgent',
  '/contact': 'nav.contact',
  '/about': 'nav.about',
};

export function MobileSectionStrip() {
  const { t } = useI18n();

  return (
    <nav
      aria-label={t('strip.label', 'التنقل السريع')}
      className="lg:hidden sticky top-[60px] z-30 border-b border-border bg-bg/95 backdrop-blur-md"
    >
      <div className="grid grid-cols-4 h-[44px]">
        {MOBILE_FLOAT_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `inline-flex items-center justify-center px-1 text-[12.5px] text-center border-b-2 transition ${
                isActive
                  ? 'border-primary text-primary font-bold'
                  : item.to === '/urgent'
                    ? 'border-transparent text-urgent-text font-medium'
                    : 'border-transparent text-text-muted hover:text-text font-medium'
              }`
            }
          >
            {t(NAV_LABEL_KEYS[item.to] ?? item.to, item.shortLabel || item.label)}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
