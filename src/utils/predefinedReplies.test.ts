import { describe, expect, it } from 'vitest';
import {
  buildPredefinedReplies,
  matchPredefinedReply,
  MIN_PREDEFINED_REPLIES_PER_LANGUAGE,
} from './predefinedReplies';
import { askSiteAssistant } from './siteAssistant';
import { buildAssistantDocs } from '../components/assistant/buildAssistantDocs';
import { loadContent } from '../i18n/content';
import { loadStrings } from '../i18n/strings';
import { LANGUAGES } from '../i18n/languages';
import { newsForLanguage } from '../pages/NewsPage';
import { loadAssistantLanguagePack } from '../data/assistantDialects';

describe('predefined replies («ردود مسبقة»)', () => {
  // Ali: >1,500 predefined replies PER LANGUAGE, all in one request,
  // answers only from site content. Verified against the real bundled
  // content of every language (index/TOC completeness itself is covered
  // by src/i18n/coverage.test.ts — «مع كل تحديث الفهرس»).
  for (const { code } of LANGUAGES) {
    it(`builds >1,500 unique site-content replies for ${code}`, async () => {
      const bundle = await loadContent(code);
      const dict = await loadStrings(code);
      const docs = buildAssistantDocs(
        bundle,
        newsForLanguage(code).articles,
        (key, ar) => dict[key] ?? ar,
      );
      const replies = buildPredefinedReplies(docs, code, await loadAssistantLanguagePack(code));
      console.log(`predefined replies ${code}: ${replies.length}`);
      expect(replies.length).toBeGreaterThan(
        MIN_PREDEFINED_REPLIES_PER_LANGUAGE,
      );
      expect(new Set(replies.map((r) => r.question)).size).toBe(replies.length);
      expect(replies.every((r) => r.lang === code)).toBe(true);
      const passagesByDoc = new Map(
        docs.map((doc) => [doc.id, doc.passages.map((p) => p.text)]),
      );
      for (const reply of replies) {
        expect(reply.answer.length).toBeLessThanOrEqual(320);
        const verbatim = (passagesByDoc.get(reply.docId) ?? []).some((text) =>
          text.includes(reply.answer),
        );
        expect(verbatim, `${code} ${reply.id} answer must be verbatim`).toBe(
          true,
        );
      }
      // An exact predefined question is answered by its own reply.
      const sample = replies[Math.floor(replies.length / 2)];
      const match = matchPredefinedReply(replies, sample.question);
      expect(match?.exact).toBe(true);
      expect(match?.reply.answer).toBe(sample.answer);
      const answer = askSiteAssistant(docs, sample.question, {
        predefinedReplies: replies,
      });
      expect(answer.confident).toBe(true);
      expect(answer.hits[0]?.doc.id).toBe(sample.docId);
      expect(answer.hits[0]?.excerpt).toBe(sample.answer);
    });
  }

  it('keyword-matches a natural question to a predefined reply', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(
      bundle,
      newsForLanguage('ar').articles,
      (_key, ar) => ar,
    );
    const replies = buildPredefinedReplies(docs, 'ar', await loadAssistantLanguagePack('ar'));
    const match = matchPredefinedReply(replies, 'كلمني عن الزهري');
    expect(match).not.toBeNull();
    expect(match?.reply.docId).toBe('syphilis');
  });
});
