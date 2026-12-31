// Reviewable assistant question forms for 'es' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Háblame de {topic}",
    "Quiero saber sobre {topic}",
    "¿Qué dice el sitio sobre {topic}?",
    "Explica {heading} en {topic}",
    "Quiero detalles sobre {heading} en relación con {topic}",
    "Resume {heading} en {topic}",
    "Más información sobre {heading} y {topic}",
    "¿Qué es lo más importante que debo saber sobre {topic}?"
  ],
  "sentenceTemplates": [
    "¿Qué significa «{phrase}» en {topic}?",
    "Explica la frase «{phrase}» de {topic}"
  ],
  "openers": [
    "Bueno, ",
    "Oye, ",
    "Mira, ",
    "Sinceramente, "
  ],
  "dialectTemplates": [
    "oye, háblame de {topic}",
    "¿qué onda con {topic}?",
    "cuéntame todo de {topic}"
  ]
};
