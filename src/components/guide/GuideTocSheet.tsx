import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { normalizeArabic } from '../../utils/normalizeArabic';

interface GuideTocSheetProps {
  open: boolean;
  onClose: () => void;
  activeId?: string;
  onSelectAnchor?: (id: string) => void;
}

export function GuideTocSheet({
  open,
  onClose,
  activeId,
  onSelectAnchor,
}: GuideTocSheetProps) {
  const { t } = useI18n();
  const { tocGroups: TOC_GROUPS } = useContent();
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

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

  const q = normalizeArabic(filter);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label={t('toc.label', 'فهرس الدليل')}
    >
      <button
        type="button"
        aria-label="إغلاق الفهرس"
        className="flex-1 cursor-default"
        onClick={onClose}
      />

      <div className="bg-surface border-t border-border rounded-t-3xl max-h-[80vh] flex flex-col shadow-modal overflow-hidden">
        <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
          <strong className="text-base font-bold text-text">{t('toc.label', 'فهرس الدليل')}</strong>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('toc.close', 'إغلاق الفهرس')}
            className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-text-muted hover:bg-surface-muted transition"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="p-3 border-b border-border bg-band">
          <div className="relative">
            <Search
              className="w-4 h-4 text-text-subtle absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={t('toc.filterSectionsPlaceholder', 'صفّي أقسام الفهرس...')}
              aria-label={t('toc.filterAria', 'تصفية أقسام الفهرس')}
              className="w-full ps-10 pe-3.5 py-2.5 rounded-xl border border-border bg-surface text-sm text-text placeholder:text-text-subtle outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto thin-scroll p-4 space-y-5">
          {TOC_GROUPS.map((group) => {
            const items = group.items.filter(
              (it) =>
                !q ||
                normalizeArabic(`${it.label} ${it.tag || ''} ${it.keywords}`).includes(q),
            );
            if (!items.length) return null;

            return (
              <div key={group.id} className="space-y-1">
                <div className="text-xs font-bold text-text-subtle pb-1.5 border-b border-border">
                  {group.title}
                </div>
                <div className="divide-y divide-border/70">
                  {items.map((item) => {
                    const isActive =
                      activeId === item.id || pathname === item.route;

                    const handleClick = () => {
                      onClose();
                      if (pathname === '/guide' && item.anchorId && onSelectAnchor) {
                        onSelectAnchor(item.anchorId);
                      } else {
                        navigate(item.route);
                      }
                    };

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={handleClick}
                        className={`w-full text-start py-3 px-2 flex items-center justify-between gap-2 text-[14.5px] transition ${
                          isActive ? 'text-primary font-bold' : 'text-text font-medium'
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.tag && (
                          <span
                            dir="ltr"
                            className="text-xs text-text-subtle font-latin"
                          >
                            {item.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
