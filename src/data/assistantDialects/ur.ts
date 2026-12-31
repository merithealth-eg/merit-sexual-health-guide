// Reviewable assistant question forms for 'ur' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "مجھے {topic} کے بارے میں بتائیں",
    "میں {topic} کے بارے میں جاننا چاہتا ہوں",
    "ویب سائٹ {topic} کے بارے میں کیا کہتی ہے؟",
    "{topic} میں {heading} کی وضاحت کریں",
    "مجھے {topic} کے حوالے سے {heading} کی تفصیلات چاہئیں",
    "{topic} میں {heading} کا خلاصہ بتائیں",
    "{heading} اور {topic} کے بارے میں مزید معلومات",
    "{topic} کے بارے میں سب سے اہم بات کیا ہے؟"
  ],
  "sentenceTemplates": [
    "{topic} میں «{phrase}» کا کیا مطلب ہے؟",
    "{topic} کے جملے «{phrase}» کی وضاحت کریں"
  ],
  "openers": [
    "اچھا، ",
    "سنو، ",
    "دیکھو، ",
    "سچ کہوں تو، "
  ],
  "dialectTemplates": [
    "یار {topic} کے بارے میں بتاؤ",
    "{topic} کا کیا معاملہ ہے؟"
  ]
};
