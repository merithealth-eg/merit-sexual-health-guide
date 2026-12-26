import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookCheck,
  BookOpen,
  Home,
  Info,
  Lock,
  MessageCircle,
  Microscope,
  ShieldPlus,
  TriangleAlert,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { ThemeToggle } from '../ui/ThemeToggle';
import { QuickExitButton } from '../ui/QuickExitButton';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useI18n } from '../../i18n/I18nProvider';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DRAWER_LINKS: { to: string; label: string; icon: typeof Home; end?: boolean; urgent?: boolean; key: string }[] = [
  { to: '/', label: 'الرئيسية', icon: Home, end: true, key: 'nav.home' },
  { to: '/guide', label: 'دليل العدوى', icon: BookOpen, key: 'nav.guideFull' },
  { to: '/testing', label: 'الفحوصات وفترة النافذة', icon: Microscope, key: 'nav.testingFull' },
  { to: '/prevention', label: 'الوقاية واللقاحات', icon: ShieldPlus, key: 'nav.preventionFull' },
  { to: '/urgent', label: 'متى أطلب المساعدة؟ (طوارئ)', icon: TriangleAlert, urgent: true, key: 'nav.urgentFull' },
  { to: '/sources', label: 'المراجع الطبية', icon: BookCheck, key: 'nav.sources' },
  { to: '/about', label: 'من نحن', icon: Info, key: 'nav.about' },
  { to: '/contact', label: 'تواصل معنا', icon: MessageCircle, key: 'nav.contact' },
  { to: '/privacy', label: 'سياسة الخصوصية', icon: Lock, key: 'nav.privacy' },
];

export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const { t } = useI18n();
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.menuNavLabel', 'قائمة التنقل')}
    >
      <div className="w-[300px] max-w-[85vw] h-full bg-surface border-e border-border shadow-modal flex flex-col">
        <div className="h-[60px] px-4 border-b border-border flex items-center justify-between">
          <strong className="font-brand font-bold text-xl text-text">
            {t('site.brandName', SITE_CONFIG.brandName)}
          </strong>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('nav.closeMenu', 'إغلاق القائمة')}
            className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="p-3 border-b border-border bg-band">
          <QuickExitButton withLabel tone="danger" />
        </div>

        <nav
          aria-label={t('nav.drawerLinks', 'روابط القائمة')}
          className="flex-1 overflow-y-auto thin-scroll py-2 px-2 space-y-0.5"
        >
          {DRAWER_LINKS.map(({ to, label, icon: Icon, end, urgent, key }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition ${
                  isActive
                    ? urgent
                      ? 'bg-urgent-soft text-urgent-text font-bold'
                      : 'bg-accent-soft text-primary font-bold'
                    : urgent
                      ? 'text-urgent-text hover:bg-urgent-soft font-medium'
                      : 'text-text hover:bg-surface-muted font-medium'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t(key, label)}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border bg-band space-y-3">
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('nav.theme', 'مظهر الموقع')}
            </span>
            <ThemeToggle variant="segmented" />
          </div>
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('switcher.label', 'اللغة')}
            </span>
            <LanguageSwitcher variant="full" />
          </div>
          <p className="m-0 text-xs text-text-subtle leading-relaxed">
            {t('nav.allFree', 'جميع خدمات مبادرة ميريت مجانية وبسرية تامة.')}
          </p>
        </div>
      </div>

      <button
        type="button"
        aria-label={t('nav.closeMenu', 'إغلاق القائمة')}
        className="flex-1 bg-black/45 cursor-default"
        onClick={onClose}
      />
    </div>
  );
}
