export type LangCode = 'ar' | 'en' | 'fr' | 'ur' | 'es' | 'zh' | 'hi' | 'de' | 'tr' | 'sw';

export type Direction = 'rtl' | 'ltr';

export interface LanguageMeta {
  code: LangCode;
  /** Name of the language in that language. */
  label: string;
  dir: Direction;
  /** Two-letter label for compact switchers. */
  short: string;
  /** True once the guide content for this language is written. */
  translated: boolean;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'ar', label: 'العربية', dir: 'rtl', short: 'AR', translated: true },
  { code: 'en', label: 'English', dir: 'ltr', short: 'EN', translated: true },
  { code: 'fr', label: 'Français', dir: 'ltr', short: 'FR', translated: true },
  { code: 'es', label: 'Español', dir: 'ltr', short: 'ES', translated: false },
  { code: 'de', label: 'Deutsch', dir: 'ltr', short: 'DE', translated: false },
  { code: 'tr', label: 'Türkçe', dir: 'ltr', short: 'TR', translated: false },
  { code: 'ur', label: 'اردو', dir: 'rtl', short: 'UR', translated: false },
  { code: 'zh', label: '中文', dir: 'ltr', short: 'ZH', translated: false },
  { code: 'hi', label: 'हिन्दी', dir: 'ltr', short: 'HI', translated: false },
  { code: 'sw', label: 'Kiswahili', dir: 'ltr', short: 'SW', translated: false },
];

export const DEFAULT_LANG: LangCode = 'ar';

export function getLanguage(code: string | null | undefined): LanguageMeta {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

export function dirOf(code: LangCode): Direction {
  return getLanguage(code).dir;
}
