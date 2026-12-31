// Reviewable assistant question forms for 'de' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Erzähl mir von {topic}",
    "Ich möchte mehr über {topic} wissen",
    "Was sagt die Website über {topic}?",
    "Erkläre {heading} in {topic}",
    "Ich möchte Details zu {heading} im Zusammenhang mit {topic}",
    "Fasse {heading} in {topic} zusammen",
    "Mehr Informationen über {heading} und {topic}",
    "Was ist das Wichtigste, das ich über {topic} wissen sollte?"
  ],
  "sentenceTemplates": [
    "Was bedeutet „{phrase}“ in {topic}?",
    "Erkläre den Satz „{phrase}“ aus {topic}"
  ],
  "openers": [
    "Also, ",
    "Na ja, ",
    "Hör mal, ",
    "Ehrlich gesagt, "
  ],
  "dialectTemplates": [
    "ey erzähl mal von {topic}",
    "was geht mit {topic}?",
    "sag mir alles über {topic}"
  ]
};
