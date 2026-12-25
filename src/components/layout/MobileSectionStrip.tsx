import { NavLink } from 'react-router-dom';
import { MOBILE_FLOAT_NAV_ITEMS } from '../../config/navigation';

export function MobileSectionStrip() {
  return (
    <nav
      aria-label="التنقل السريع"
      className="lg:hidden sticky top-[60px] z-30 border-b border-border bg-bg/95 backdrop-blur-md"
    >
      <div className="grid grid-cols-4 h-[44px]">
        {MOBILE_FLOAT_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `inline-flex items-center justify-center px-1 text-[12.5px] text-center border-b-2 transition ${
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
    </nav>
  );
}
