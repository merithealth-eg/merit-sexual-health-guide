// Reviewable assistant question forms for 'hi' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "मुझे {topic} के बारे में बताइए",
    "मैं {topic} के बारे में जानना चाहता हूँ",
    "वेबसाइट {topic} के बारे में क्या कहती है?",
    "{topic} में {heading} समझाइए",
    "मुझे {topic} के संबंध में {heading} का विवरण चाहिए",
    "{topic} में {heading} का सारांश बताइए",
    "{heading} और {topic} के बारे में अधिक जानकारी",
    "{topic} के बारे में सबसे महत्वपूर्ण बात क्या है?"
  ],
  "sentenceTemplates": [
    "{topic} में “{phrase}” का क्या मतलब है?",
    "{topic} के वाक्य “{phrase}” को समझाइए"
  ],
  "openers": [
    "अच्छा, ",
    "सुनो, ",
    "देखो, ",
    "सच कहूँ तो, "
  ],
  "dialectTemplates": [
    "यार {topic} के बारे में बताओ",
    "{topic} का क्या मामला है?"
  ]
};
