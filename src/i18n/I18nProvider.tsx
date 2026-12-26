import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LANG,
  LANGUAGES,
  dirOf,
  getLanguage,
  type Direction,
  type LangCode,
} from './languages';
import { STRINGS } from './strings';

const STORAGE_KEY = 'merit-lang';

interface I18nValue {
  lang: LangCode;
  dir: Direction;
  setLang: (code: LangCode) => void;
  /**
   * Translate a UI string. `ar` is the Arabic source text that stays in the
   * component, so an untranslated key falls back to exactly the Arabic wording.
   */
  t: (key: string, ar: string) => string;
  /** True when the active language has a full content translation. */
  hasContent: boolean;
}

const I18nContext = createContext<I18nValue | null>(null);

function readStoredLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved as LangCode;
  } catch {
    /* ignore restricted localStorage */
  }
  return DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => readStoredLang());

  const dir = dirOf(lang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((code: LangCode) => {
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore restricted localStorage */
    }
  }, []);

  const t = useCallback(
    (key: string, ar: string) => {
      if (lang === DEFAULT_LANG) return ar;
      const dict = STRINGS[lang];
      const value = dict ? dict[key] : undefined;
      return value ?? ar;
    },
    [lang],
  );

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir,
      setLang,
      t,
      hasContent: lang === 'ar' || lang === 'en',
    }),
    [lang, dir, setLang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

export function useLangMeta() {
  return getLanguage(useI18n().lang);
}
