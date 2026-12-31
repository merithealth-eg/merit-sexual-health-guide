/**
 * Anonymous logging of assistant questions + answers.
 *
 * The site is static, so a Google Apps Script web app bound to the
 * owner's Google Sheet receives each entry; answered questions are
 * deleted from the log, and unanswered ones are reviewed so the
 * assistant can improve.
 *
 * Privacy: only the question, the answer excerpt, the matched document,
 * whether the assistant was confident, the UI language, and the page path
 * are sent. No user/session identifiers, no fingerprinting, no referrer,
 * no personal data. Logging is fire-and-forget and must never block or
 * break the assistant UI.
 */

export const ASSISTANT_LOG_FORM_ACTION =
  'https://script.google.com/macros/s/AKfycbyGhZ44sxFN3BIIt3VbLdry3_S0headHCGFeht0qxpi6HXFPXowyj2LqKJDyk0LcQU3/exec';

export const ASSISTANT_LOG_FIELDS = {
  question: 'question',
  answer: 'answer',
  matchedDoc: 'matched_doc',
  confident: 'confident',
  language: 'language',
  page: 'page',
} as const;

export interface AssistantLogEntry {
  question: string;
  answer: string;
  matchedDoc: string;
  confident: boolean;
  language: string;
  page: string;
}

const QUESTION_MAX_CHARS = 500;
const ANSWER_MAX_CHARS = 1000;

export function stripPersonalData(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[محذوف]')
    .replace(/https?:\/\/\S+/g, '[محذوف]')
    .replace(/@[\w.]{2,}/g, '[محذوف]')
    .replace(/[+\d٠-٩۰-۹][\d٠-٩۰-۹\s-]{5,}\d/g, '[محذوف]')
    .replace(/\b\d{4,}\b/g, '[محذوف]');
}

export function buildAssistantLogParams(
  entry: AssistantLogEntry,
): URLSearchParams {
  const params = new URLSearchParams();
  params.set(
    ASSISTANT_LOG_FIELDS.question,
    stripPersonalData(entry.question).slice(0, QUESTION_MAX_CHARS),
  );
  params.set(
    ASSISTANT_LOG_FIELDS.answer,
    stripPersonalData(entry.answer).slice(0, ANSWER_MAX_CHARS),
  );
  params.set(ASSISTANT_LOG_FIELDS.matchedDoc, entry.matchedDoc);
  params.set(ASSISTANT_LOG_FIELDS.confident, entry.confident ? 'yes' : 'no');
  params.set(ASSISTANT_LOG_FIELDS.language, entry.language);
  params.set(ASSISTANT_LOG_FIELDS.page, entry.page);
  return params;
}

export function logAssistantQuestion(
  entry: AssistantLogEntry,
  endpoint: string = ASSISTANT_LOG_FORM_ACTION,
): void {
  try {
    if (!endpoint.startsWith('https://')) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return;
    }
    const body = buildAssistantLogParams(entry).toString();

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.sendBeacon === 'function'
    ) {
      const blob = new Blob([body], {
        type: 'application/x-www-form-urlencoded;charset=UTF-8',
      });
      if (navigator.sendBeacon(endpoint, blob)) {
        return;
      }
    }

    if (typeof fetch === 'function') {
      void fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body,
      }).catch(() => undefined);
    }
  } catch {
    // Logging must never break the assistant.
  }
}
