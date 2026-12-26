import type { LangCode } from './languages';

/**
 * Languages whose full content is ready. Arabic is the source. Add a code here
 * once its content bundle and UI strings exist; the switcher disables the rest.
 */
export const READY_LANGS: LangCode[] = ['ar', 'en', 'fr'];

export function isReady(code: LangCode): boolean {
  return READY_LANGS.includes(code);
}
