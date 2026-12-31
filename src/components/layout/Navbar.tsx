import { NavLink, useLocation } from 'react-router-dom';
import { Info, Menu, MessageCircle, Search, Settings } from 'lucide-react';
import { TOP_NAV_ITEMS } from '../../config/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { FontSizeControl } from '../ui/FontSizeControl';
import { useI18n } from '../../i18n/I18nProvider';

const NAV_LABEL_KEYS: Record<string, string> = {
  '/': 'nav.home',
  '/guide': 'nav.guide',
  '/prevention': 'nav.prevention',
  '/vaccines': 'nav.vaccines',
  '/services': 'nav.services',
  '/urgent': 'nav.urgent',
  '/contact': 'nav.contact',
  '/about': 'nav.about',
  '/news': 'nav.news',
};

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  onOpenSettings: () => void;
  settingsOpen: boolean;
}

export function Navbar({ onOpenSearch, onOpenMenu, onOpenSettings, settingsOpen }: NavbarProps) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const { t } = useI18n();

  return (
    <header className="site-nav print:hidden sticky top-0 z-40 border-b border-border bg-bg">
      <div className="max-w-[1120px] xl:max-w-[1360px] 2xl:max-w-[1560px] mx-auto px-4 sm:px-5 h-[60px] lg:h-[68px] grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-3">
        {/* Start side (Right in RTL): Menu button (mobile) + desktop nav tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t('nav.openMenu', 'افتح القائمة')}
            className="lg:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center text-text hover:bg-surface-muted transition shrink-0"
          >
            <Menu className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <nav
          aria-label={t('nav.mainNav', 'التنقل الأساسي')}
          className="hidden lg:flex items-center gap-0 overflow-x-auto thin-scroll h-full min-w-0 px-0"
        >
          {TOP_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `h-full inline-flex items-center px-1.5 2xl:px-2.5 text-[13.5px] 2xl:text-[15px] whitespace-nowrap border-b-[3px] transition ${
                  item.to === '/about' || item.to === '/contact' ? 'hidden xl:inline-flex ' : ''
                }${
                  isActive
                    ? 'border-primary text-primary font-bold'
                    : item.to === '/urgent'
                      ? 'border-transparent text-urgent-text hover:text-urgent-text font-semibold'
                      : 'border-transparent text-text-muted hover:text-text font-semibold'
                }`
              }
            >
              {t(NAV_LABEL_KEYS[item.to] ?? item.to, item.label)}
            </NavLink>
          ))}
          </nav>
        </div>

        {/* Wordmark moves to the start on desktop */}
        <div className="justify-self-center shrink-0">
          <BrandLogo compact />
        </div>

        {/* End side (Left in RTL): Actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-1.5 min-w-0">
          <NavLink
            to="/about"
            aria-label={t('nav.about', 'إحنا مين؟')}
            title={t('nav.about', 'إحنا مين؟')}
            className="hidden lg:inline-flex xl:hidden w-10 h-10 rounded-xl items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition"
          >
            <Info className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </NavLink>
          <NavLink
            to="/contact"
            aria-label={t('nav.contact', 'تواصل معانا')}
            title={t('nav.contact', 'تواصل معانا')}
            className="hidden lg:inline-flex xl:hidden w-10 h-10 rounded-xl items-center justify-center text-primary hover:bg-accent-soft transition"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </NavLink>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('nav.searchPlaceholder', 'دوّر في الدليل...')}
            className={`${isHome ? 'hidden sm:inline-flex' : 'inline-flex'} items-center justify-center gap-2 h-11 px-2.5 lg:px-3.5 motion-search-expand rounded-lg border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong text-[13.5px] font-semibold transition min-w-11`}
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden 2xl:inline">{t('nav.searchPlaceholder', 'دوّر في الدليل...')}</span>
            <kbd className="hidden min-[1700px]:inline-flex items-center px-1.5 py-0.5 text-[11px] font-latin bg-surface-muted border border-border rounded-md text-text-subtle">
              Ctrl+K
            </kbd>
          </button>

          {/* Below lg, font size stays in the navbar and language + theme
              live in the mobile sidebar under «الإعدادات». On larger
              screens all three move to the left settings sidebar. */}
          <div className="hidden sm:block lg:hidden">
            <FontSizeControl />
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-haspopup="dialog"
            aria-expanded={settingsOpen}
            aria-label={t('nav.settings', 'الإعدادات')}
            title={t('nav.settings', 'الإعدادات')}
            className="hidden lg:inline-flex w-10 h-10 rounded-xl items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition shrink-0"
          >
            <Settings className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
