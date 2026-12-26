import { useI18n } from './I18nProvider';
import { getContent, type ContentBundle } from './content';

/** Content bundle for the active language (Arabic is the source and the fallback). */
export function useContent(): ContentBundle {
  const { lang } = useI18n();
  return getContent(lang);
}
