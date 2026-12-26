import { LANGUAGES, type LangCode } from './languages';

/**
 * Every language is selectable. A language whose guide content is not written
 * yet shows the Arabic source text (see the fallback in content/index.ts) and
 * its interface strings fall back to Arabic key by key.
 */
export const READY_LANGS: LangCode[] = LANGUAGES.map((l) => l.code);

export function isReady(code: LangCode): boolean {
  return READY_LANGS.includes(code);
}
