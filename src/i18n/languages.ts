export type LangCode = 'ar' | 'en' | 'fr' | 'ur' | 'es' | 'zh' | 'hi';

export type Direction = 'rtl' | 'ltr';

export interface LanguageMeta {
  code: LangCode;
  /** Name of the language in that language. */
  label: string;
  dir: Direction;
  /** Two-letter label for compact switchers. */
  short: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'ar', label: 'العربية', dir: 'rtl', short: 'AR' },
  { code: 'en', label: 'English', dir: 'ltr', short: 'EN' },
  { code: 'fr', label: 'Français', dir: 'ltr', short: 'FR' },
  { code: 'ur', label: 'اردو', dir: 'rtl', short: 'UR' },
  { code: 'es', label: 'Español', dir: 'ltr', short: 'ES' },
  { code: 'zh', label: '中文', dir: 'ltr', short: 'ZH' },
  { code: 'hi', label: 'हिन्दी', dir: 'ltr', short: 'HI' },
];

export const DEFAULT_LANG: LangCode = 'ar';

export function getLanguage(code: string | null | undefined): LanguageMeta {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

export function dirOf(code: LangCode): Direction {
  return getLanguage(code).dir;
}
