// Reviewable assistant question forms for 'zh' — loaded only when a
// visitor using this language opens «اسأل ميريت». Answers are never stored
// here; they are verbatim excerpts of site content.
import type { AssistantLanguagePack } from '../../utils/predefinedReplies';

export const pack: AssistantLanguagePack = {
  "templates": [
    "跟我讲讲{topic}",
    "我想了解{topic}",
    "网站上关于{topic}说了什么？",
    "解释一下{topic}中的{heading}",
    "我想知道{topic}里{heading}的细节",
    "总结一下{topic}中的{heading}",
    "关于{heading}和{topic}的更多信息",
    "关于{topic}最重要的是什么？"
  ],
  "sentenceTemplates": [
    "{topic}中的“{phrase}”是什么意思？",
    "解释一下{topic}里的这句话：“{phrase}”"
  ],
  "openers": [
    "那个，",
    "其实，",
    "听我说，",
    "说实话，"
  ],
  "dialectTemplates": [
    "兄弟，讲讲{topic}",
    "{topic}到底咋回事？"
  ]
};
