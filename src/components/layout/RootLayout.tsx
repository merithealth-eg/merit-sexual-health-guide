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
import { WifiOff } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { useOfflineStatus } from '../../hooks/useOfflineStatus';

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
  const { t, lang, dir, contentReady, loadError, clearLoadError } = useI18n();
  const { isOnline, offlineReady } = useOfflineStatus();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitial, setSearchInitial] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [tocSheetOpen, setTocSheetOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';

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

  if (!contentReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-5 text-text" lang={lang} dir={dir}>
        <div className="merit-card px-6 py-4 text-center" role="status" aria-live="polite">
          {t('root.loading', 'جاري تحميل الصفحة')}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <a href="#main-content" className="skip-link print:hidden">
        {t('root.skip', 'تخطَّ إلى المحتوى الرئيسي')}
      </a>

      <PepUrgentBar />

      <Navbar
        onOpenSearch={() => openSearch('')}
        onOpenMenu={() => setMenuOpen(true)}
      />

      {!isHome && (
        <MobileSectionStrip
          showToc={pathname.startsWith('/guide')}
          onOpenToc={() => setTocSheetOpen(true)}
        />
      )}

      {loadError && (
        <div
          role="alert"
          className="border-b border-border bg-urgent-soft text-urgent-text"
        >
          <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3 text-sm">
            <span>
              {t(
                'error.langLoadFailed',
                'تعذّر تحميل اللغة المختارة، لذلك عُرض المحتوى باللغة العربية.',
              )}
            </span>
            <button
              type="button"
              onClick={clearLoadError}
              className="shrink-0 px-2.5 py-1 rounded-lg border border-urgent-text/30 text-xs font-bold hover:bg-surface/40 transition"
            >
              {t('error.dismiss', 'إغلاق')}
            </button>
          </div>
        </div>
      )}

      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-border bg-accent-soft text-primary"
        >
          <div className="max-w-[1200px] mx-auto px-4 py-2 flex items-center gap-2 text-xs sm:text-sm font-medium">
            <WifiOff className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>
              {offlineReady
                ? t('offline.readingSaved', 'وضع عدم الاتصال — تقرأ النسخة المحفوظة')
                : t('offline.uncachedTitle', 'هذه الصفحة غير محفوظة للاستخدام دون إنترنت')}
            </span>
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1 min-w-0">
        {children}
      </main>

      <Footer />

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
