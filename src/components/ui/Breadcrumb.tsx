import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const { t } = useI18n();
  return (
    <nav aria-label={t('crumb.label', 'مسار الصفحة')} className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-text-muted m-0 p-0 list-none">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="hover:text-primary hover:underline underline-offset-4 transition"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-text font-bold' : ''} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronLeft
                  className="w-3.5 h-3.5 text-text-subtle shrink-0"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
