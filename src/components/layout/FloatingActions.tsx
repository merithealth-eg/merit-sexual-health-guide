import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { useI18n } from '../../i18n/I18nProvider';

export function FloatingActions() {
  const { t } = useI18n();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="fixed bottom-5 end-5 z-30 flex flex-col items-center gap-3 pointer-events-none">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={t('common.scrollTop', 'العودة إلى أعلى الصفحة')}
        title={t('common.top', 'العودة إلى الأعلى')}
        className={`pointer-events-auto w-11 h-11 rounded-full border border-border bg-surface text-primary shadow-soft flex items-center justify-center transition-all duration-200 hover:scale-105 ${
          showTop
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 translate-y-2 invisible pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
      </button>

      <a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.waLabel', 'للتواصل السري عبر واتساب')}
        title={t('common.waTitle', 'تواصل عبر واتساب')}
        className="pointer-events-auto w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-wa-green text-[#052E16] shadow-[0_6px_18px_rgba(37,211,102,0.38)] flex items-center justify-center transition hover:scale-105"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
