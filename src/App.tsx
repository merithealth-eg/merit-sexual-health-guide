import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { ToastProvider } from './hooks/useToast';
import { I18nProvider } from './i18n/I18nProvider';
import { RootLayout } from './components/layout/RootLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const TopicDetailPage = lazy(() => import('./pages/TopicDetailPage'));
const TestingPage = lazy(() => import('./pages/TestingPage'));
const PreventionPage = lazy(() => import('./pages/PreventionPage'));
const UrgentHelpPage = lazy(() => import('./pages/UrgentHelpPage'));
const SourcesPage = lazy(() => import('./pages/SourcesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div
      className="max-w-[960px] mx-auto px-4 py-16 space-y-4"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل الصفحة"
    >
      <div className="h-8 w-56 rounded-xl bg-surface-muted animate-pulse" />
      <div className="h-4 w-full max-w-xl rounded-lg bg-surface-muted animate-pulse" />
      <div className="h-40 w-full rounded-2xl bg-surface-muted animate-pulse" />
    </div>
  );
}

export default function App() {
  const [activeGuideAnchor, setActiveGuideAnchor] = useState('intro');
  const openSearchRef = useRef<(q?: string) => void>(() => {});

  const handleSetOpenSearch = useCallback((fn: (q?: string) => void) => {
    openSearchRef.current = fn;
  }, []);

  const handleOpenSearch = useCallback((q?: string) => {
    openSearchRef.current(q);
  }, []);

  const handleSelectGuideAnchor = useCallback((id: string) => {
    setActiveGuideAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <I18nProvider>
      <ThemeProvider>
        <ToastProvider>
        <HashRouter>
          <RootLayout
            activeGuideAnchor={activeGuideAnchor}
            onSelectGuideAnchor={handleSelectGuideAnchor}
            onOpenSearchRef={handleSetOpenSearch}
          >
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route
                  path="/"
                  element={<HomePage onOpenSearch={handleOpenSearch} />}
                />
                <Route
                  path="/guide"
                  element={
                    <GuidePage onActiveAnchorChange={setActiveGuideAnchor} />
                  }
                />
                <Route path="/guide/:slug" element={<TopicDetailPage />} />
                <Route path="/testing" element={<TestingPage />} />
                <Route path="/prevention" element={<PreventionPage />} />
                <Route path="/urgent" element={<UrgentHelpPage />} />
                <Route path="/sources" element={<SourcesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route
                  path="*"
                  element={<NotFoundPage onOpenSearch={handleOpenSearch} />}
                />
              </Routes>
            </Suspense>
          </RootLayout>
        </HashRouter>
        </ToastProvider>
      </ThemeProvider>
    </I18nProvider>
  );
}
