// Reviewable assistant question forms for 'sw' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Niambie kuhusu {topic}",
    "Nataka kujua kuhusu {topic}",
    "Tovuti inasema nini kuhusu {topic}?",
    "Eleza {heading} katika {topic}",
    "Nataka maelezo kuhusu {heading} kuhusiana na {topic}",
    "Fupisha {heading} katika {topic}",
    "Taarifa zaidi kuhusu {heading} na {topic}",
    "Ni jambo gani muhimu zaidi kujua kuhusu {topic}?"
  ],
  "sentenceTemplates": [
    "“{phrase}” inamaanisha nini katika {topic}?",
    "Eleza sentensi “{phrase}” kutoka {topic}"
  ],
  "openers": [
    "Sasa, ",
    "Basi, ",
    "Sikiliza, ",
    "Kwa kweli, "
  ],
  "dialectTemplates": [
    "bwana niambie kuhusu {topic}",
    "{topic} ikoje?",
    "niambie yote kuhusu {topic}"
  ]
};
