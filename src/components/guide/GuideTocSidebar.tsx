import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, PanelRightClose, Search } from 'lucide-react';
import { ForwardChevron } from '../ui/DirIcon';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { SITE_CONFIG } from '../../config/siteConfig';
import { normalizeArabic } from '../../utils/normalizeArabic';
import { ReadingProgress } from './ReadingProgress';

interface GuideTocSidebarProps {
  activeId?: string;
  onSelectAnchor?: (id: string) => void;
  onCollapse?: () => void;
}

export function GuideTocSidebar({
  activeId,
  onSelectAnchor,
  onCollapse,
}: GuideTocSidebarProps) {
  const { t } = useI18n();
  const { tocGroups: TOC_GROUPS } = useContent();
  const [filter, setFilter] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = normalizeArabic(filter);

  return (
    <aside
      aria-label={t('toc.label', 'فهرس الدليل')}
      className="hidden lg:flex flex-col sticky top-[84px] self-start max-h-[calc(100vh-104px)] rounded-2xl border border-border bg-surface shadow-soft overflow-hidden"
    >
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center justify-between gap-2">
          <strong className="text-[15px] font-bold text-text">
            {t('toc.label', 'فهرس الدليل')}
          </strong>
          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              aria-label={t('toc.hideAria', 'إخفاء الفهرس الجانبي')}
              title={t('toc.hideTitle', 'إخفاء الفهرس')}
              className="inline-flex items-center gap-1 text-xs font-bold text-text-muted hover:text-primary transition"
            >
              <PanelRightClose className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{t('toc.hide', 'إخفاء')}</span>
            </button>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11.5px] text-text-subtle">
            <span>{t('toc.readingProgress', 'تقدم القراءة')}</span>
          </div>
          <ReadingProgress />
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-text-subtle absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={t('toc.filterPlaceholder', 'صفّي الفهرس...')}
            aria-label={t('toc.filterAria', 'تصفية أقسام الفهرس')}
            className="w-full ps-9 pe-3 py-2 rounded-xl border border-border bg-surface-muted text-[13px] text-text placeholder:text-text-subtle outline-none focus:border-primary transition"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto thin-scroll p-2.5 space-y-2" aria-label={t('toc.sectionsAria', 'أقسام الدليل')}>
        {TOC_GROUPS.map((group) => {
          const items = group.items.filter(
            (it) =>
              !q ||
              normalizeArabic(`${it.label} ${it.tag || ''} ${it.keywords}`).includes(q),
          );
          if (!items.length) return null;
          const isCollapsed = !q && collapsedGroups[group.id];

          return (
            <div key={group.id} className="space-y-0.5">
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={!isCollapsed}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 text-[12px] font-bold text-text-subtle hover:text-text transition"
              >
                <span>{group.title}</span>
                {isCollapsed ? (
                  <ForwardChevron className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {!isCollapsed && (
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isActive =
                      activeId === item.id || pathname === item.route;

                    const handleClick = () => {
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
                        aria-current={isActive ? 'true' : undefined}
                        className={`w-full text-start px-3 py-1.5 rounded-xl border-s-[3px] text-[13px] flex items-center justify-between gap-2 transition ${
                          isActive
                            ? 'border-s-primary bg-accent-soft text-primary font-bold'
                            : 'border-s-transparent text-text hover:bg-surface-muted font-medium'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.tag && (
                          <span
                            dir="ltr"
                            className="text-[11px] text-text-subtle shrink-0 font-latin"
                          >
                            {item.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {q &&
          TOC_GROUPS.every((g) =>
            g.items.every(
              (it) =>
                !normalizeArabic(`${it.label} ${it.tag || ''} ${it.keywords}`).includes(q),
            ),
          ) && (
            <p className="text-center text-xs text-text-muted py-4 m-0">
              {t('toc.noMatches', 'لا توجد أقسام مطابقة.')}
            </p>
          )}
      </nav>

      <div className="p-3.5 border-t border-border bg-band text-[12px] space-y-2">
        <p className="m-0 text-text-muted leading-relaxed">
          {t('site.statusBadge', SITE_CONFIG.statusBadge)} · {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
        </p>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="text-primary font-bold hover:underline underline-offset-4 block"
        >
          {t('toc.needHelp', 'تحتاج استشارة أو تحليلاً مجانياً؟')}
        </button>
      </div>
    </aside>
  );
}
