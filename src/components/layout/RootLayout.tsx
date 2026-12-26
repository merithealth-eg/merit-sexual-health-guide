import { ReactNode, useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PepUrgentBar } from './PepUrgentBar';
import { Navbar } from './Navbar';
import { MobileSectionStrip } from './MobileSectionStrip';
import { MobileNavDrawer } from './MobileNavDrawer';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { SearchModal } from '../search/SearchModal';
import { GuideTocSheet } from '../guide/GuideTocSheet';
import { List } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

interface RootLayoutProps {
  children: ReactNode;
  activeGuideAnchor?: string;
  onSelectGuideAnchor?: (id: string) => void;
  onOpenSearchRef?: (fn: (q?: string) => void) => void;
}

export function RootLayout({
  children,
  activeGuideAnchor,
  onSelectGuideAnchor,
  onOpenSearchRef,
}: RootLayoutProps) {
  const { t } = useI18n();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitial, setSearchInitial] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [tocSheetOpen, setTocSheetOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const openSearch = useCallback((initial = '') => {
    setSearchInitial(initial);
    setSearchOpen(true);
  }, []);

  useEffect(() => {
    onOpenSearchRef?.(openSearch);
  }, [onOpenSearchRef, openSearch]);

  // Global keyboard shortcuts: Ctrl+K / Cmd+K / '/'
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch('');
      } else if (e.key === '/' && !isInput && !searchOpen) {
        e.preventDefault();
        openSearch('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSearch, searchOpen]);

  // Scroll to top on route change unless hash is present
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <a href="#main-content" className="skip-link">
        {t('root.skip', 'تخطَّ إلى المحتوى الرئيسي')}
      </a>

      <PepUrgentBar />

      <Navbar
        onOpenSearch={() => openSearch('')}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <MobileSectionStrip />

      <main id="main-content" className="flex-1 min-w-0">
        {children}
      </main>

      <Footer />

      {pathname.startsWith('/guide') && (
        <button
          type="button"
          onClick={() => setTocSheetOpen(true)}
          aria-label={t('root.toc', 'فتح فهرس الدليل')}
          className="lg:hidden fixed bottom-24 start-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-ink text-[13px] font-bold shadow-soft"
        >
          <List className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('root.tocShort', 'الفهرس')}</span>
        </button>
      )}

      <FloatingActions />

      <SearchModal
        open={searchOpen}
        initialQuery={searchInitial}
        onClose={() => setSearchOpen(false)}
      />

      <MobileNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <GuideTocSheet
        open={tocSheetOpen}
        onClose={() => setTocSheetOpen(false)}
        activeId={activeGuideAnchor}
        onSelectAnchor={onSelectGuideAnchor}
      />
    </div>
  );
}
