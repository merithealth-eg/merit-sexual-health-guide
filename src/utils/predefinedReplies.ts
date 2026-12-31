/**
 * Predefined assistant replies («ردود مسبقة»), generated at runtime from
 * the site content already bundled for the current language.
 *
 * Ali asked for more than 1,500 predefined replies PER LANGUAGE, all in
 * one request. Storing 15,000+ hand-written Q&A pairs would bloat the
 * bundle and drift from the guide, so instead compact per-language
 * question templates are crossed with every topic (doc) and every
 * passage heading already on the site:
 *
 *   templates (intents) × topics × passage headings  →  1,500+ replies
 *   in each of ar/en/fr/es/de/tr/sw/ur/zh/hi.
 *
 * Every answer is a verbatim excerpt (≤320 chars) of an existing site
 * passage — no new medical facts are invented here, and when the guide
 * text changes the replies change with it. Only the templates below
 * ship in the bundle (a few KB); the replies themselves are built once,
 * lazily, when the assistant first opens in a language.
 */
import type { AssistantDoc } from './siteAssistant';
import type { LangCode } from '../i18n/languages';
import { normalizeArabic } from './normalizeArabic';

export interface PredefinedReply {
  /** Stable id: `<docId>#<passageIndex>:<templateIndex>`. */
  id: string;
  lang: LangCode;
  /** The predefined question, in the reply's language. */
  question: string;
  /** Verbatim excerpt of a site passage (never generated text). */
  answer: string;
  docId: string;
  heading?: string;
  /** Normalized topic+heading tokens used for keyword matching. */
  matchTokens: string[];
  /** Normalized question tokens joined, for exact matching. */
  questionKey: string;
  intent: 'about'|'explain'|'details'|'summary'|'sentence'|'dialect';
  dialect: string;
}

/** Ali: more than 1,500 predefined replies in every language. */
export const MIN_PREDEFINED_REPLIES_PER_LANGUAGE = 1500;
/** Cap so runtime memory stays modest on low-end phones. */
const MAX_PREDEFINED_REPLIES = 2200;
const ANSWER_MAX_CHARS = 320;

export interface AssistantLanguagePack {
  templates: string[];
  sentenceTemplates: string[];
  openers: string[];
  /** Colloquial/dialect question forms, reviewable in src/data/assistantDialects/<lang>.ts */
  dialectTemplates: string[];
}

const TOKEN_RE = /[\p{L}\p{M}\p{N}]+(?:[=\-][\p{L}\p{M}\p{N}]+)*/gu;
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

/** Normalized tokens for matching (Arabic folds + CJK bigrams). */
export function replyTokens(text: string): string[] {
  const normalized = normalizeArabic(text ?? '')
    .replace(/ی/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ہھ]/g, 'ه')
    .replace(/ے/g, 'ي');
  const raw = normalized.match(TOKEN_RE) ?? [];
  const tokens: string[] = [];
  for (const token of raw) {
    if (!CJK_RE.test(token)) {
      tokens.push(token);
      continue;
    }
    let run = '';
    let runIsCjk: boolean | null = null;
    const flush = () => {
      if (!run) return;
      if (!runIsCjk || run.length === 1) tokens.push(run);
      else for (let i = 0; i + 1 < run.length; i += 1) tokens.push(run.slice(i, i + 2));
      run = '';
    };
    for (const ch of token) {
      const isCjk = CJK_RE.test(ch);
      if (runIsCjk === null || isCjk === runIsCjk) {
        run += ch;
        runIsCjk = isCjk;
      } else {
        flush();
        run = ch;
        runIsCjk = isCjk;
      }
    }
    flush();
  }
  return tokens;
}

function excerptOf(text: string): string {
  const trimmed = (text ?? '').trim();
  if (trimmed.length <= ANSWER_MAX_CHARS) return trimmed;
  const cut = trimmed.lastIndexOf(' ', ANSWER_MAX_CHARS);
  return trimmed.slice(0, cut > ANSWER_MAX_CHARS / 2 ? cut : ANSWER_MAX_CHARS).trimEnd();
}

interface Candidate {
  reply: PredefinedReply;
  /** Generation phase; lower phases are kept first when capping. */
  phase: number;
  passageIndex: number;
  docIndex: number;
}


function sentencesOf(text: string): string[] {
  return (text.match(/[^.!؟?؛;…。！？\n]+[.!؟?؛;…。！？]?/g) ?? [])
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 15);
}

function phraseOf(sentence: string, lang: LangCode): string {
  if (lang === 'zh') return sentence.slice(0, 12);
  return sentence.split(/\s+/).slice(0, 7).join(' ').replace(/[.!؟?؛;…]+$/, '');
}

/**
 * Builds the predefined replies for one language from that language's
 * assistant docs. Deterministic; unique questions; every answer a
 * verbatim excerpt of a site passage.
 */
export function buildPredefinedReplies(
  docs: AssistantDoc[],
  lang: LangCode,
  pack: AssistantLanguagePack,
): PredefinedReply[] {
  const templates = pack.templates;
  const candidates: Candidate[] = [];
  const seenQuestions = new Set<string>();

  const add = (
    phase: number,
    docIndex: number,
    passageIndex: number,
    templateIndex: number,
    doc: AssistantDoc,
    heading: string | undefined,
    answerText: string,
    questionOverride?: string,
  ) => {
    const answer = excerptOf(answerText);
    if (!answer) return;
    const question =
      questionOverride ??
      templates[templateIndex % templates.length]
        .replace('{topic}', doc.title)
        .replace('{heading}', heading ?? doc.title);
    const key = replyTokens(question).join(' ');
    if (!key || seenQuestions.has(key)) return;
    seenQuestions.add(key);
    const matchTokens = [
      ...new Set(
        replyTokens(`${doc.title} ${heading ?? ''}`).filter(
          (token) => token.length >= 2,
        ),
      ),
    ];
    candidates.push({
      phase,
      passageIndex,
      docIndex,
      reply: {
        id: `${doc.id}#${passageIndex}:${templateIndex}`,
        lang,
        question,
        answer,
        docId: doc.id,
        heading,
        matchTokens,
        questionKey: key,
        intent: templateIndex >= 200 ? 'dialect' : templateIndex >= 100 ? 'sentence' : (['about','about','about','explain','details','summary','details','about'] as const)[templateIndex % 8],
        dialect: templateIndex >= 200 ? classifyDialect(question) : lang,
      },
    });
  };

  docs.forEach((doc, docIndex) => {
    const passages = (doc.passages ?? []).filter((p) => p.text?.trim());
    if (passages.length === 0) return;
    // Phase 0: every intent template × every topic (answer: first passage).
    templates.forEach((_, templateIndex) => {
      add(0, docIndex, 0, templateIndex, doc, passages[0].heading, passages[0].text);
    });
    // Phase 1: dialect/colloquial question forms for this topic
    // (Egyptian/Levantine/Gulf/Iraqi/Moroccan/Sudanese/Franco for Arabic,
    // colloquial forms for the other languages), classified by dialect.
    pack.dialectTemplates.forEach((template, dialectIndex) => {
      add(
        1,
        docIndex,
        0,
        200 + dialectIndex,
        doc,
        passages[0].heading,
        passages[0].text,
        template.replace('{topic}', doc.title).replace('{heading}', passages[0].heading ?? doc.title),
      );
    });
    // Phase 2: sentence-level replies (distinct question + answer each).
    const sentenceTemplates = pack.sentenceTemplates;
    passages.forEach((passage, passageIndex) => {
      sentencesOf(passage.text).forEach((sentence, sentenceIndex) => {
        const template =
          sentenceTemplates[sentenceIndex % sentenceTemplates.length];
        add(
          2,
          docIndex,
          passageIndex,
          100 + sentenceIndex,
          doc,
          passage.heading,
          sentence,
          template
            .replace('{phrase}', phraseOf(sentence, lang))
            .replace('{topic}', doc.title),
        );
      });
    });
    // Phases 3..10: every intent phrasing × every passage/heading.
    passages.forEach((passage, passageIndex) => {
      for (let k = 0; k < templates.length; k += 1) {
        add(
          3 + k,
          docIndex,
          passageIndex,
          k,
          doc,
          passage.heading,
          passage.text,
        );
      }
    });
  });

  // Keep a spread across docs/passages before near-duplicate phrasings:
  // sort by phase, then passage position, then doc order, and cap.
  candidates.sort(
    (a, b) =>
      a.phase - b.phase ||
      a.passageIndex - b.passageIndex ||
      a.docIndex - b.docIndex,
  );
  const replies = candidates
    .slice(0, MAX_PREDEFINED_REPLIES)
    .map((candidate) => candidate.reply);

  // Guarantee the per-language minimum even if content shrinks: add
  // street-opener phrasing variants of existing replies.
  if (replies.length <= MIN_PREDEFINED_REPLIES_PER_LANGUAGE) {
    const openers = pack.openers;
    const base = [...replies];
    outer: for (const opener of openers) {
      for (const reply of base) {
        if (replies.length > MIN_PREDEFINED_REPLIES_PER_LANGUAGE) break outer;
        const question = `${opener}${reply.question}`;
        const key = replyTokens(question).join(' ');
        if (seenQuestions.has(key)) continue;
        seenQuestions.add(key);
        replies.push({ ...reply, id: `${reply.id}+opener`, question, questionKey: key, intent: 'dialect', dialect: classifyDialect(question) });
      }
    }
  }
  return replies;
}

export interface PredefinedMatch {
  reply: PredefinedReply;
  /** 0..1 share of the reply's match tokens present in the query. */
  coverage: number;
  /** True when the query is (normalized) exactly a predefined question. */
  exact: boolean;
}

/**
 * Keyword-matches a visitor's question against the predefined replies.
 * Returns the best reply when its topic/heading tokens are substantially
 * present in the query; otherwise null (the normal ranking decides).
 */
export function matchPredefinedReply(
  replies: PredefinedReply[],
  query: string,
  excludeDocIds?: Iterable<string>,
): PredefinedMatch | null {
  if (!replies.length || !query.trim()) return null;
  const excluded = new Set(excludeDocIds ?? []);
  const queryTokens = replyTokens(query);
  if (queryTokens.length === 0) return null;
  const queryKey = queryTokens.join(' ');
  const querySet = new Set(queryTokens);

  let best: PredefinedMatch | null = null;
  for (const reply of replies) {
    if (excluded.has(reply.docId)) continue;
    if (reply.questionKey === queryKey) {
      return { reply, coverage: 1, exact: true };
    }
    if (reply.matchTokens.length === 0) continue;
    let matched = 0;
    for (const token of reply.matchTokens) {
      if (
        querySet.has(token) ||
        (token.length >= 4 &&
          queryTokens.some(
            (q) => q.length >= 4 && (q.startsWith(token) || token.startsWith(q)),
          ))
      ) {
        matched += 1;
      }
    }
    if (matched === 0) continue;
    const coverage = matched / reply.matchTokens.length;
    if (
      coverage >= 0.34 &&
      (matched >= 2 || coverage >= 0.5) &&
      (!best || coverage > best.coverage)
    ) {
      best = { reply, coverage, exact: false };
    }
  }
  return best;
}

/** Classify a generated question by dialect/colloquial variety. */
export function classifyDialect(question: string): string {
  const q = question;
  if (/3ayez|2olly|eh el kalam/i.test(q)) return 'franco';
  if (/بغيت|شنو كتعرف|عاود ليا/.test(q)) return 'moroccan';
  if (/داير|يا زول|وريني/.test(q)) return 'sudanese';
  if (/شنو|احجيلي/.test(q)) return 'iraqi';
  if (/أبغى|وش|علمني/.test(q)) return 'gulf';
  if (/بدي|شو|احكيلي/.test(q)) return 'levantine';
  if (/عايز|قولي|يا عم/.test(q)) return 'egyptian';
  if (/yo |whats the deal|gimme/i.test(q)) return 'en-colloquial';
  if (/wesh|c’est quoi/i.test(q)) return 'fr-colloquial';
  if (/qué onda|oye/i.test(q)) return 'es-colloquial';
  return 'standard';
}
