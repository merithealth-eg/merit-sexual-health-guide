import { lazy, Suspense, useCallback, useRef } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { ToastProvider } from './hooks/useToast';
import { I18nProvider, useI18n } from './i18n/I18nProvider';
import { PronounProvider } from './i18n/PronounProvider';
import { RootLayout } from './components/layout/RootLayout';
import { SectionErrorBoundary } from './components/ui/SectionErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const TopicDetailPage = lazy(() => import('./pages/TopicDetailPage'));
const PreventionPage = lazy(() => import('./pages/PreventionPage'));
const TestingPage = lazy(() => import('./pages/TestingPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));
const UrgentHelpPage = lazy(() => import('./pages/UrgentHelpPage'));
const UrgentConsultPage = lazy(() => import('./pages/UrgentConsultPage'));
const SourcesPage = lazy(() => import('./pages/SourcesPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const NewsArticlePage = lazy(() => import('./pages/NewsArticlePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  const { t } = useI18n();
  const label = t('common.loadingPage', 'جاري تحميل الصفحة…');

  return (
    <div
      className="motion-skeleton max-w-[960px] mx-auto px-4 py-16 space-y-4"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <p className="text-sm text-text-muted">{label}</p>
      <div className="h-8 w-56 rounded-xl bg-surface-muted animate-pulse" />
      <div className="h-4 w-full max-w-xl rounded-lg bg-surface-muted animate-pulse" />
      <div className="h-40 w-full rounded-2xl bg-surface-muted animate-pulse" />
    </div>
  );
}

function AppRoutes({ onOpenSearch }: { onOpenSearch: (q?: string) => void }) {
  const { pathname } = useLocation();

  return (
    <SectionErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenSearch={onOpenSearch} />}
          />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/guide/:slug" element={<TopicDetailPage />} />
          <Route path="/testing" element={<TestingPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/prevention" element={<PreventionPage />} />
          <Route path="/vaccines" element={<PreventionPage vaccinesOnly />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/urgent" element={<UrgentHelpPage />} />
          <Route path="/urgent/consult" element={<UrgentConsultPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsArticlePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route
            path="*"
            element={<NotFoundPage onOpenSearch={onOpenSearch} />}
          />
        </Routes>
      </Suspense>
    </SectionErrorBoundary>
  );
}

export default function App() {
  const openSearchRef = useRef<(q?: string) => void>(() => {});

  const handleSetOpenSearch = useCallback((fn: (q?: string) => void) => {
    openSearchRef.current = fn;
  }, []);

  const handleOpenSearch = useCallback((q?: string) => {
    openSearchRef.current(q);
  }, []);

  return (
    <I18nProvider>
      <PronounProvider>
      <ThemeProvider>
        <ToastProvider>
        <HashRouter>
          <RootLayout onOpenSearchRef={handleSetOpenSearch}>
            <AppRoutes onOpenSearch={handleOpenSearch} />
          </RootLayout>
        </HashRouter>
        </ToastProvider>
      </ThemeProvider>
      </PronounProvider>
    </I18nProvider>
  );
}
