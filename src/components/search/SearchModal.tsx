import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import { useSearch } from '../../hooks/useSearch';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useI18n } from '../../i18n/I18nProvider';

interface SearchModalProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
}

const SUGGESTIONS: { key: string; ar: string }[] = [
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.discharge', ar: 'إفرازات' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.hpv', ar: 'HPV' },
  { key: 'home.chip.syphilis', ar: 'الزهري' },
  { key: 'home.chip.mpox', ar: 'Mpox' },
  { key: 'search.chip.pep', ar: 'PEP' },
  { key: 'search.chip.bv', ar: 'BV' },
];

export function SearchModal({
  open,
  initialQuery = '',
  onClose,
}: SearchModalProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState(initialQuery);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const results = useSearch(query);

  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open, initialQuery]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (results.length === 0) {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' && results.length) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        navigate(results[activeIdx].route);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, activeIdx, navigate, onClose]);

  if (!open) return null;

  const handleGo = (route: string) => {
    navigate(route);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.search', 'البحث في الدليل')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-modal overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-border">
          <Search
            className="w-5 h-5 text-text-muted shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder', 'ابحث عن عدوى أو عرض...')}
            aria-label={t('search.inputAria', 'كلمة البحث')}
            className="flex-1 min-w-0 bg-transparent outline-none text-[13.5px] sm:text-[15px] text-text placeholder:text-text-subtle"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('search.clear', 'مسح البحث')}
              className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-muted transition"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl border border-border bg-surface-muted text-text-muted hover:text-text text-[13px] font-bold transition"
          >
            {t('search.close', 'إغلاق')}
          </button>
        </div>

        <div className="px-4 py-2.5 flex flex-wrap items-center gap-2 border-b border-border bg-band text-[13px]">
          <span className="text-text-muted font-medium">{t('search.suggestions', 'مقترحات:')}</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setQuery(t(s.key, s.ar))}
              className="px-2.5 py-0.5 rounded-full bg-surface border border-border text-primary hover:bg-accent-soft font-bold transition"
            >
              {t(s.key, s.ar)}
            </button>
          ))}
        </div>

        <div
          className="max-h-[58vh] overflow-y-auto thin-scroll divide-y divide-border"
          aria-live="polite"
        >
          {!query.trim() ? (
            <div className="px-5 py-8 text-center text-sm text-text-muted">
              {t('search.hintBefore', 'اكتب اسم العدوى (مثل الزهري أو')}{' '}
              <bdi dir="ltr">HIV</bdi>
              {t('search.hintAfter', ')، أو العَرَض (مثل حرقان البول أو قرحة)، أو الاختصار الإنجليزي للوصول السريع.')}
            </div>
          ) : results.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <p className="m-0 text-base font-bold text-text">{t('search.noResults', 'لا توجد نتائج')}</p>
              <p className="m-0 mt-1 text-sm text-text-muted">
                {t('search.tryAnotherBefore', 'جرّب كلمة أخرى أو المصطلح الإنجليزي (مثل')}{' '}
                <bdi dir="ltr">HIV</bdi>{' '}
                {t('search.tryAnotherMid', 'أو')} <bdi dir="ltr">Mpox</bdi>
                {t('search.tryAnotherAfter', ').')}
              </p>
            </div>
          ) : (
            <>
              <div className="px-4 py-2 bg-surface-muted text-xs font-bold text-text-muted">
                {t('search.count', 'عدد النتائج:')} {results.length}
              </div>
              {results.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleGo(r.route)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`w-full text-start px-4 py-3.5 flex items-center justify-between gap-3 transition ${
                    idx === activeIdx ? 'bg-accent-soft/70' : 'hover:bg-surface-muted/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-[15px] font-bold text-text">
                        {r.title}
                      </strong>
                      {r.englishTag && (
                        <span
                          dir="ltr"
                          className="text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-accent-soft text-primary"
                        >
                          {r.englishTag}
                        </span>
                      )}
                      <span className="text-[11.5px] text-text-subtle">
                        {r.categoryLabel}
                      </span>
                    </div>
                    <p className="m-0 text-[13px] text-text-muted line-clamp-2 leading-relaxed">
                      {r.snippet}
                    </p>
                  </div>
                  <ArrowLeft
                    className="w-4 h-4 text-primary shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
