import { NavLink, useLocation } from 'react-router-dom';
import { Info, Menu, MessageCircle, Search } from 'lucide-react';
import { TOP_NAV_ITEMS } from '../../config/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { FontSizeControl } from '../ui/FontSizeControl';
import { useI18n } from '../../i18n/I18nProvider';

const NAV_LABEL_KEYS: Record<string, string> = {
  '/': 'nav.home',
  '/guide': 'nav.guide',
  '/testing': 'nav.testing',
  '/prevention': 'nav.prevention',
  '/services': 'nav.services',
  '/urgent': 'nav.urgent',
  '/contact': 'nav.contact',
  '/about': 'nav.about',
};

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
}

export function Navbar({ onOpenSearch, onOpenMenu }: NavbarProps) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const { t } = useI18n();

  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md">
      <div className="max-w-[1200px] xl:max-w-[1360px] 2xl:max-w-[1560px] mx-auto px-4 sm:px-5 h-[60px] lg:h-[68px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3">
        {/* Start side (Right in RTL): Menu button (mobile) + desktop nav tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t('nav.openMenu', 'فتح القائمة')}
            className="lg:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center text-text hover:bg-surface-muted transition shrink-0"
          >
            <Menu className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
          </button>

          <nav
          aria-label={t('nav.mainNav', 'التنقل الرئيسي')}
          className="hidden lg:flex items-center gap-0 overflow-x-auto no-scrollbar h-full min-w-0 px-0"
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
                      ? 'border-transparent text-urgent-text/90 hover:text-urgent-text font-medium'
                      : 'border-transparent text-text-muted hover:text-text font-medium'
                }`
              }
            >
              {t(NAV_LABEL_KEYS[item.to] ?? item.to, item.label)}
            </NavLink>
          ))}
          </nav>
        </div>

        {/* Center: wordmark, always centred on desktop and phone */}
        <div className="justify-self-center shrink-0">
          <BrandLogo compact />
        </div>

        {/* End side (Left in RTL): Actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-1.5 min-w-0">
          <NavLink
            to="/about"
            aria-label={t('nav.about', 'من نحن')}
            title={t('nav.about', 'من نحن')}
            className="hidden sm:inline-flex xl:hidden w-10 h-10 rounded-xl items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition"
          >
            <Info className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </NavLink>
          <NavLink
            to="/contact"
            aria-label={t('nav.contact', 'تواصل معنا')}
            title={t('nav.contact', 'تواصل معنا')}
            className="hidden sm:inline-flex xl:hidden w-10 h-10 rounded-xl items-center justify-center text-primary hover:bg-accent-soft transition"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </NavLink>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('nav.search', 'البحث في الدليل')}
            className={`${isHome ? 'hidden sm:inline-flex' : 'inline-flex'} items-center justify-center gap-2 h-10 px-2.5 lg:px-3.5 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong text-[13.5px] font-medium transition min-w-[40px]`}
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="hidden lg:inline">{t('nav.searchPlaceholder', 'ابحث في الدليل...')}</span>
            <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[11px] font-latin bg-surface-muted border border-border rounded-md text-text-subtle">
              Ctrl+K
            </kbd>
          </button>

          <LanguageSwitcher />

          <div className="hidden sm:block">
            <FontSizeControl />
          </div>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
