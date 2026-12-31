import { Monitor, Moon, Sun } from 'lucide-react';
import { ThemeMode, useTheme } from '../../hooks/useTheme';
import { useI18n } from '../../i18n/I18nProvider';

export function ThemeToggle({
  variant = 'icon',
}: {
  variant?: 'icon' | 'segmented';
}) {
  const { t } = useI18n();
  const { mode, resolvedTheme, setMode, toggleTheme } = useTheme();

  if (variant === 'segmented') {
    const options: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
      { value: 'light', label: 'فاتح', icon: Sun },
      { value: 'dark', label: 'داكن', icon: Moon },
      { value: 'system', label: 'تلقائي', icon: Monitor },
    ];
    return (
      <div
        role="group"
        aria-label={t('theme.choose', 'اختيار مظهر الموقع')}
        className="inline-flex flex-wrap rounded-xl border border-border bg-surface-muted p-0.5 gap-0.5 w-full"
      >
        {options.map(({ value, label, icon: Icon }) => {
          const active = mode === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              aria-pressed={active}
              className={`motion-tab-pill flex-auto inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold transition ${
                active
                  ? 'bg-primary text-primary-ink shadow-sm'
                  : 'text-text-muted hover:text-text'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('theme.opt.' + value, label)}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        resolvedTheme === 'dark'
        ? t('theme.toLight', 'التبديل إلى الوضع الفاتح')
        : t('theme.toDark', 'التبديل إلى الوضع الداكن')
      }
      title={
        resolvedTheme === 'dark' ? t('theme.light', 'الوضع الفاتح') : t('theme.dark', 'الوضع الداكن')
      }
      className="motion-toggle w-10 h-10 rounded-xl inline-flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition"
    >
      {resolvedTheme === 'dark' ? (
        <Sun className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
