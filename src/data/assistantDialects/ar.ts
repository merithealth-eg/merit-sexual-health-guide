// Reviewable assistant question forms for 'ar' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "كلمني عن {topic}",
    "عايز أعرف عن {topic}",
    "إيه اللي الموقع بيقوله عن {topic}؟",
    "اشرحلي {heading} في {topic}",
    "عايز تفاصيل عن {heading} بخصوص {topic}",
    "لخصلي {heading} في {topic}",
    "معلومات أكتر عن {heading} و{topic}",
    "إيه أهم حاجة أعرفها عن {topic}؟"
  ],
  "sentenceTemplates": [
    "إيه المقصود بـ«{phrase}» في {topic}؟",
    "اشرحلي جملة «{phrase}» من {topic}"
  ],
  "openers": [
    "بص، ",
    "يعني ",
    "طيب، ",
    "بصراحة، "
  ],
  "dialectTemplates": [
    "عايز أعرف عن {topic} يا عم",
    "قولي على {topic} بصراحة",
    "بدي أعرف عن {topic}",
    "شو بتعرف عن {topic}؟",
    "احكيلي عن {topic}",
    "أبغى أعرف عن {topic}",
    "وش تعرف عن {topic}؟",
    "علمني عن {topic}",
    "أريد أعرف عن {topic}",
    "شنو تعرف عن {topic}؟",
    "احجيلي عن {topic}",
    "بغيت نعرف على {topic}",
    "شنو كتعرف على {topic}؟",
    "عاود ليا على {topic}",
    "داير أعرف عن {topic}",
    "وريني عن {topic}",
    "كلمني عن {topic} يا زول",
    "3ayez a3raf 3an {topic}",
    "2olly 3an {topic}",
    "eh el kalam 3an {topic}?"
  ]
};
