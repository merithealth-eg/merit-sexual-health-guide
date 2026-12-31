// Reviewable assistant question forms for 'en' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "Tell me about {topic}",
    "I want to know about {topic}",
    "What does the site say about {topic}?",
    "Explain {heading} in {topic}",
    "I want details about {heading} regarding {topic}",
    "Summarize {heading} in {topic}",
    "More information about {heading} and {topic}",
    "What is the most important thing to know about {topic}?"
  ],
  "sentenceTemplates": [
    "What does “{phrase}” mean in {topic}?",
    "Explain the sentence “{phrase}” from {topic}"
  ],
  "openers": [
    "Hey, ",
    "So, ",
    "Well, ",
    "Honestly, "
  ],
  "dialectTemplates": [
    "yo tell me about {topic}",
    "whats the deal with {topic}?",
    "gimme the lowdown on {topic}"
  ]
};
