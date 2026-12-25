import { NavLink, useLocation } from 'react-router-dom';
import { ListTree } from 'lucide-react';
import { MOBILE_GUIDE_CHIPS, TOP_NAV_ITEMS } from '../../config/navigation';

interface MobileSectionStripProps {
  onOpenTocSheet: () => void;
  activeGuideAnchor?: string;
  onSelectGuideAnchor?: (id: string) => void;
}

export function MobileSectionStrip({
  onOpenTocSheet,
  activeGuideAnchor,
  onSelectGuideAnchor,
}: MobileSectionStripProps) {
  const { pathname } = useLocation();
  const isGuide = pathname === '/guide';

  return (
    <div className="lg:hidden sticky top-[60px] z-30 border-b border-border bg-band/95 backdrop-blur-md flex items-center">
      <button
        type="button"
        onClick={onOpenTocSheet}
        className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-bold text-primary bg-surface border-e border-border hover:bg-accent-soft transition"
        aria-label="فتح فهرس الدليل"
      >
        <ListTree className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        <span>الفهرس</span>
      </button>

      <div className="flex items-center overflow-x-auto no-scrollbar px-1 flex-1 min-w-0">
        {isGuide && onSelectGuideAnchor
          ? MOBILE_GUIDE_CHIPS.map((chip) => {
              const active = activeGuideAnchor === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onSelectGuideAnchor(chip.id)}
                  className={`shrink-0 px-3 py-2.5 text-[13px] whitespace-nowrap border-b-2 transition ${
                    active
                      ? 'border-primary text-primary font-bold'
                      : 'border-transparent text-text-muted hover:text-text font-medium'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })
          : TOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `shrink-0 px-3 py-2.5 text-[13px] whitespace-nowrap border-b-2 transition ${
                    isActive
                      ? 'border-primary text-primary font-bold'
                      : item.to === '/urgent'
                        ? 'border-transparent text-urgent-text font-medium'
                        : 'border-transparent text-text-muted hover:text-text font-medium'
                  }`
                }
              >
                {item.shortLabel || item.label}
              </NavLink>
            ))}
      </div>
    </div>
  );
}
