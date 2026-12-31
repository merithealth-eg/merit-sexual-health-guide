// Reviewable assistant question forms for 'fr' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Parle-moi de {topic}",
    "Je veux en savoir plus sur {topic}",
    "Que dit le site sur {topic} ?",
    "Explique {heading} dans {topic}",
    "Je veux des détails sur {heading} concernant {topic}",
    "Résume {heading} dans {topic}",
    "Plus d'informations sur {heading} et {topic}",
    "Quelle est la chose la plus importante à savoir sur {topic} ?"
  ],
  "sentenceTemplates": [
    "Que signifie « {phrase} » dans {topic} ?",
    "Explique la phrase « {phrase} » de {topic}"
  ],
  "openers": [
    "Bon, ",
    "Ben, ",
    "Écoute, ",
    "Franchement, "
  ],
  "dialectTemplates": [
    "wesh, parle-moi de {topic}",
    "c’est quoi le truc avec {topic} ?",
    "dis-moi tout sur {topic}"
  ]
};
