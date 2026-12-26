import { LogOut } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useI18n } from '../../i18n/I18nProvider';

export function QuickExitButton({
  withLabel = false,
  tone = 'default',
}: {
  withLabel?: boolean;
  tone?: 'default' | 'danger';
}) {
  const { t } = useI18n();
  const handleExit = () => {
    window.location.replace(SITE_CONFIG.quickExitUrl);
  };

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={handleExit}
        className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-bold transition ${
          tone === 'danger'
            ? 'border-urgent-bg bg-urgent-bg text-white hover:bg-[#9F3935] shadow-soft'
            : 'border-border bg-surface text-text-muted hover:text-urgent-text hover:border-urgent-border'
        }`}
      >
        <LogOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        <span>{t('quickExit.label', 'خروج سريع للخصوصية')}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleExit}
      aria-label={t('quickExit.label', 'خروج سريع للخصوصية')}
      title={t('quickExit.label', 'خروج سريع للخصوصية')}
      className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-text-subtle hover:text-urgent-text hover:bg-urgent-soft transition"
    >
      <LogOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
