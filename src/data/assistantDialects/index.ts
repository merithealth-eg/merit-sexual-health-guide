import type { LangCode } from '../../i18n/languages';
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

/** Loads ONLY the visitor's language pack, when the assistant opens. */
export async function loadAssistantLanguagePack(lang: LangCode): Promise<AssistantLanguagePack> {
  switch (lang) {
    case 'en': return (await import('./en')).pack;
    case 'fr': return (await import('./fr')).pack;
    case 'es': return (await import('./es')).pack;
    case 'de': return (await import('./de')).pack;
    case 'tr': return (await import('./tr')).pack;
    case 'sw': return (await import('./sw')).pack;
    case 'ur': return (await import('./ur')).pack;
    case 'zh': return (await import('./zh')).pack;
    case 'hi': return (await import('./hi')).pack;
    default: return (await import('./ar')).pack;
  }
}
