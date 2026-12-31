// Reviewable assistant question forms for 'tr' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Bana {topic} hakkında anlat",
    "{topic} hakkında bilgi almak istiyorum",
    "Site {topic} hakkında ne diyor?",
    "{topic} içinde {heading} konusunu açıkla",
    "{topic} ile ilgili {heading} hakkında ayrıntı istiyorum",
    "{topic} içinde {heading} konusunu özetle",
    "{heading} ve {topic} hakkında daha fazla bilgi",
    "{topic} hakkında bilmem gereken en önemli şey nedir?"
  ],
  "sentenceTemplates": [
    "{topic} içinde “{phrase}” ne anlama geliyor?",
    "{topic} içindeki “{phrase}” cümlesini açıkla"
  ],
  "openers": [
    "Yani, ",
    "Bak, ",
    "Şey, ",
    "Açıkçası, "
  ],
  "dialectTemplates": [
    "abi {topic} hakkında anlat",
    "{topic} ne iş?",
    "{topic} hakkında her şeyi söyle"
  ]
};
