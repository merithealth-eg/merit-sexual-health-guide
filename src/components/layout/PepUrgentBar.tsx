import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const DISMISS_KEY = 'merit-pep-bar-dismissed';

export function PepUrgentBar() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Always show on /urgent unless explicitly dismissed, hide only if dismissed on other pages
  if (dismissed && pathname !== '/urgent') return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore restricted sessionStorage
    }
  };

  return (
    <div
      role="region"
      aria-label={t('pep.regionLabel', 'تنبيه عاجل بشأن التعرض الصحي وطلب المساعدة')}
      className="bg-urgent-bg text-white px-4 py-2.5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2.5 text-[13.5px]">
        <p className="m-0 flex-1 min-w-[200px] leading-relaxed">
          <strong className="font-bold">
            {t('pep.titleBefore', 'تعرض محتمل لـ')} <bdi dir="ltr">HIV</bdi>{' '}
            {t('pep.titleAfter', 'خلال آخر 72 ساعة؟')}
          </strong>{' '}
          {t('pep.bodyBefore', 'كل ساعة تفرق: تقييم')} <bdi dir="ltr">PEP</bdi>{' '}
          {t('pep.bodyAfter', 'يبدأ بأسرع ما يمكن.')}
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/urgent"
            className="bg-white text-urgent-bg hover:bg-[#ffeaea] font-bold text-[13px] px-3.5 py-1.5 rounded-full whitespace-nowrap transition"
          >
            {t('pep.cta', 'ماذا أفعل الآن؟')}
          </Link>
          {pathname !== '/urgent' && (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={t('pep.dismiss', 'إخفاء تنبيه PEP')}
              className="p-1 rounded-lg opacity-85 hover:opacity-100 hover:bg-white/15 transition"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
