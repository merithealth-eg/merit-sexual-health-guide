import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, SendHorizonal, X } from 'lucide-react';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { usePronouns } from '../../i18n/PronounProvider';
import { useNewsArticles } from '../../pages/NewsPage';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { buildWhatsappUrl } from '../../utils/whatsapp';
import {
  askSiteAssistant,
  isExplainQuery,
  isRejectionQuery,
  simplifyExcerpt,
  type AssistantAnswer,
  type AssistantHit,
} from '../../utils/siteAssistant';
import { logAssistantQuestion } from '../../utils/assistantLog';
import { buildAssistantDocs } from './buildAssistantDocs';
import { buildPredefinedReplies, type PredefinedReply } from '../../utils/predefinedReplies';
import { loadAssistantLanguagePack } from '../../data/assistantDialects';
import MeritAvatar from './MeritAvatar';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { ForwardArrow } from '../ui/DirIcon';

type Message =
  | { role: 'user'; text: string }
  | { role: 'loading' }
  | {
      role: 'assistant';
      answer: AssistantAnswer;
      /** Simpler re-explanation of the previous topic («تحب أشرحلك أكتر؟»). */
      explain?: boolean;
      /** Confusion with no previous topic: ask what to explain. */
      askWhat?: boolean;
    };

const ANSWER_DELAY_MS = 1000; // Ali: assistant takes one second before replying

const DISEASE_IDS = new Set([
  'hiv', 'hav', 'hbv', 'hcv', 'mpox', 'syphilis', 'hpv', 'herpes',
  'genital-herpes', 'chlamydia', 'gonorrhea', 'mgen', 'chancroid',
  'lgv', 'trich', 'other', 'lookalikes', 'anal-fissure-hemorrhoids',
]);

function possibilitiesOf(answer: AssistantAnswer) {
  const [best] = answer.hits;
  if (!answer.confident || !best) return [];
  return answer.hits
    .filter(
      (h) =>
        DISEASE_IDS.has(h.doc.id) &&
        (h.score >= best.score * 0.35 ||
          // Points-based ranking: keep conditions whose symptom points
          // are within reach of the strongest recommendation.
          (best.symptomScore ?? 0) > 0 &&
            (h.symptomScore ?? 0) >= (best.symptomScore ?? 0) * 0.35),
    )
    .slice(0, 3);
}

// Arabic labels for matched symptom concepts (other languages come from
// the dictionaries as assistant.symptom.<id>).
const SYMPTOM_LABELS_AR: Record<string, string> = {
  burningUrination: 'حرقان في البول',
  discharge: 'إفرازات',
  thickDischarge: 'إفرازات سميكة صفرا/خضرا',
  clearDischarge: 'إفرازات شفافة/خفيفة',
  fishyOdor: 'ريحة سمكية/وحشة',
  frothyDischarge: 'إفرازات رغوية',
  painlessSore: 'قرحة مش بتوجع',
  painfulSore: 'قرحة مؤلمة',
  blisters: 'حبوب/فقاعات صغيرة',
  warts: 'سنط/ثآليل',
  rash: 'طفح',
  palmsSoles: 'كف الإيد/باطن الرجل',
  itching: 'حكة/هرش',
  testicularPain: 'وجع/تورم في الخصية',
  pelvicPain: 'وجع أسفل البطن/الحوض',
  rectalPainBleeding: 'وجع/نزيف شرجي',
  analLump: 'كتلة/شرخ/بواسير حوالين الشرج',
  jaundice: 'صفرا/اصفرار العين',
  darkUrine: 'بول غامق',
  fever: 'سخونية',
  soreThroat: 'وجع زور',
  swollenGlands: 'تضخم غدد',
  mouthSores: 'قرح في الفم',
  hairLoss: 'تساقط شعر',
  weightLoss: 'فقدان وزن',
  fatigue: 'تعب/خمول',
  musclePain: 'وجع عضلات/مفاصل',
  nausea: 'غثيان/فقدان شهية',
  bleedingAfterSex: 'نزيف بعد العلاقة/بين الدورات',
  painfulSex: 'وجع مع العلاقة',
  tingling: 'تنميل/وخز',
  pustules: 'بثور/حبوب صديدية',
  genitalArea: 'المنطقة التناسلية',
  analArea: 'منطقة الشرج',
  oralArea: 'الفم/الشفايف',
};

const SUGGESTION_FALLBACKS = [
  'مارست جنس بدون واقي امبارح، أعمل إيه بخصوص PEP؟',
  'امتى تحليل HIV يدي نتيجة موثوقة؟',
  'إيه هو PrEP ولمين؟',
  'إيه اللقاحات اللي المفروض آخدها وفين؟',
  'إزاي بيتم إعفاء المتعايشين من التجنيد؟',
  'إيه خدمات ميريت وإزاي أطلب خدمة؟',
];

/**
 * «اسأل ميريت» — a personal-assistant style panel that answers only from
 * this site's own bundled content. No AI. Questions and answers are logged
 * anonymously (no personal data) so the assistant can improve; answered
 * questions are deleted from the log.
 */
export default function SiteAssistant({ open, setOpen }: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const { t, dir, lang } = useI18n();
  const { key: pronounKey, ar: pronounAr } = usePronouns();
  const content = useContent();
  const { articles } = useNewsArticles();
  const [input, setInput] = useState('');
  const [quickStep, setQuickStep] = useState<0 | 1 | 2>(0);
  const [quickWhat, setQuickWhat] = useState('');
  const [exposureAt, setExposureAt] = useState('');
  const [mythIndex, setMythIndex] = useState(-1);
  const [messages, setMessages] = useState<Message[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const answerTimerRef = useRef<number | null>(null);
  const pendingAnswerRef = useRef<{
    answer: AssistantAnswer;
    explain?: boolean;
    askWhat?: boolean;
  } | null>(null);
  const lastHitRef = useRef<AssistantHit | null>(null);
  const lastTopicRef = useRef<string | undefined>(undefined);
  // Conversational narrowing, session-only: symptom context from the last
  // possibilities answer, plus conditions the user rejected («لا») so the
  // next ranking excludes them and suggests the next possibility.
  const symptomContextRef = useRef<{ query: string; topId: string } | null>(null);
  const excludedIdsRef = useRef<Set<string>>(new Set());
  const loading = messages.some((message) => message.role === 'loading');

  const finishLoading = () => {
    if (answerTimerRef.current !== null) {
      window.clearTimeout(answerTimerRef.current);
      answerTimerRef.current = null;
    }
    const pending = pendingAnswerRef.current;
    pendingAnswerRef.current = null;
    if (pending) {
      setMessages((prev) =>
        prev.map((message) =>
          message.role === 'loading'
            ? { role: 'assistant', ...pending }
            : message,
        ),
      );
    }
  };

  const closePanel = () => {
    finishLoading();
    symptomContextRef.current = null;
    excludedIdsRef.current = new Set();
    lastHitRef.current = null;
    lastTopicRef.current = undefined;
    setOpen(false);
  };

  useEffect(
    () => () => {
      if (answerTimerRef.current !== null) {
        window.clearTimeout(answerTimerRef.current);
      }
    },
    [],
  );

  const docs = useMemo(
    () => buildAssistantDocs(content, articles, t),
    [content, articles, t],
  );
  // >1,500 predefined replies («ردود مسبقة») for the current language,
  // generated from the site content above; rebuilt only when the
  // language/content changes, never shipped as stored Q&A files.
  const [predefinedReplies, setPredefinedReplies] = useState<PredefinedReply[]>([]);
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    // Load ONLY the visitor's language pack, when the assistant opens.
    void loadAssistantLanguagePack(lang).then((pack) => {
      if (!cancelled) setPredefinedReplies(buildPredefinedReplies(docs, lang, pack));
    });
    return () => { cancelled = true; };
  }, [open, docs, lang]);

  useBodyScrollLock(open);
  useFocusTrap({
    active: open,
    containerRef: panelRef,
    onEscape: closePanel,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, open]);

  useEffect(() => {
    if (open && !loading && messages.length > 0) inputRef.current?.focus();
  }, [open, loading, messages.length]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question || loading) return;
    if (isExplainQuery(question)) {
      // «يعني إيه؟ / مش فاهم / ازاي؟» — explain the previous topic more
      // simply; a topic named in the message itself wins if it matches.
      const named = askSiteAssistant(docs, question, { predefinedReplies, lastTopicId: lastTopicRef.current });
      const hit =
        named.confident && named.hits[0] ? named.hits[0] : lastHitRef.current;
      if (hit) {
        const simple = simplifyExcerpt(hit.excerpt);
        const answer: AssistantAnswer = {
          urgent: false,
          confident: true,
          hits: [{ ...hit, excerpt: simple }],
        };
        lastHitRef.current = answer.hits[0];
        logAssistantQuestion({
          question,
          answer: simple,
          matchedDoc: `${hit.doc.id} — ${hit.doc.title}`,
          confident: true,
          language: lang,
          page: window.location.pathname,
        });
        pendingAnswerRef.current = { answer, explain: true };
      } else {
        logAssistantQuestion({
          question,
          answer: 'NO_MATCH',
          matchedDoc: '',
          confident: false,
          language: lang,
          page: window.location.pathname,
        });
        pendingAnswerRef.current = {
          answer: { urgent: false, confident: false, hits: [] },
          askWhat: true,
        };
      }
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: question },
        { role: 'loading' },
      ]);
      setInput('');
      answerTimerRef.current = window.setTimeout(finishLoading, ANSWER_DELAY_MS);
      return;
    }
    const context = symptomContextRef.current;
    const rejection = Boolean(context) && isRejectionQuery(question);
    if (rejection && context) excludedIdsRef.current.add(context.topId);
    let effectiveQuery = question;
    let answer = askSiteAssistant(docs, effectiveQuery, {
      excludeDocIds: excludedIdsRef.current,
      predefinedReplies,
      lastTopicId: lastTopicRef.current,
    });
    if (context && (rejection || possibilitiesOf(answer).length > 0 || !answer.confident)) {
      // Follow-up with more details (or a rejection): re-rank the original
      // symptoms plus the new details, excluding rejected conditions, so
      // e.g. «حرقان في البول» / «ألم في الخصية» narrow the possibilities
      // and «لا» after chlamydia moves on to «ممكن تكون سيلان».
      effectiveQuery = `${context.query} ${question}`;
      answer = askSiteAssistant(docs, effectiveQuery, {
        excludeDocIds: excludedIdsRef.current,
        predefinedReplies,
        lastTopicId: lastTopicRef.current,
      });
    }
    const possibilities = possibilitiesOf(answer);
    if (possibilities.length > 0) {
      symptomContextRef.current = {
        query: effectiveQuery,
        topId: possibilities[0].doc.id,
      };
    } else if (answer.confident) {
      symptomContextRef.current = null;
      excludedIdsRef.current = new Set();
    }
    const best = answer.confident ? answer.hits[0] : undefined;
    const greetingText = t('assistant.greetingReply', 'أهلاً بيك في ميريت 👋 قولي، أقدر أساعدك في إيه؟ اسألني عن الفحص أو الوقاية أو الخدمات أو أي حاجة في الدليل.');
    if (best) lastHitRef.current = best;
    if (answer.topicId) lastTopicRef.current = answer.topicId;
    logAssistantQuestion({
      question,
      answer: best ? best.excerpt : answer.greeting ? greetingText : answer.polite ? t(answer.polite==='thanks'?'assistant.thanksReply':'assistant.apologyReply','العفو 🌿 أنا موجود أساعدك في أي وقت.') : 'NO_MATCH',
      matchedDoc: best ? `${best.doc.id} — ${best.doc.title}` : '',
      confident: answer.confident,
      language: lang,
      page: window.location.pathname,
    });
    pendingAnswerRef.current = { answer };
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: question },
      { role: 'loading' },
    ]);
    setInput('');
    answerTimerRef.current = window.setTimeout(finishLoading, ANSWER_DELAY_MS);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const suggestions = SUGGESTION_FALLBACKS.map((fallback, i) =>
    t(`assistant.suggestion.${i}`, fallback),
  );

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end bg-black/50 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={t('assistant.title', 'اسأل ميريت')}
          onClick={(e) => {
            if (e.target === e.currentTarget) closePanel();
          }}
        >
          <div
            ref={panelRef}
            tabIndex={-1}
            className="expand-transition flex w-full flex-col overflow-hidden border border-border bg-surface shadow-modal outline-none h-[92dvh] rounded-t-3xl sm:h-[min(660px,92dvh)] sm:w-[430px] sm:rounded-3xl"
          >
            <div className="flex items-start gap-3 border-b border-border px-5 py-4">
              <MeritAvatar state={loading ? 'typing' : 'waiting'} size={40} />
              <div className="min-w-0 flex-1">
                <h2 className="m-0 text-[17px] font-bold text-text">
                  {t('assistant.title', 'اسأل ميريت')}
                </h2>
                <p className="m-0 text-[12.5px] font-semibold text-text-muted">
                  {t('assistant.subtitle', 'إجابات من محتوى الموقع فقط')}
                </p>
              </div>
              <button
                type="button"
                onClick={closePanel}
                aria-label={t('assistant.close', 'إغلاق')}
                className="rounded-lg p-1.5 text-text-muted transition hover:bg-surface-muted hover:text-text"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="thin-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4 text-[15.5px] leading-[1.9]"
              role="log"
              aria-live="polite"
              aria-label={t('assistant.title', 'اسأل ميريت')}
            >
              <div className="flex max-w-[96%] items-start gap-2">
                <MeritAvatar state="listening" size={32} />
              <div className="max-w-[92%] rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3 text-[14.5px] leading-relaxed text-text">
                <p className="m-0">
                  {t(
                    pronounKey('assistant.greeting'),
                    pronounAr({
                      feminine: 'أهلاً بيكي، أنا مساعد ميريت. اسأليني عن الفحص أو الوقاية أو اللقاحات أو الخدمات أو أي حاجة في الدليل، وهجاوبك من محتوى الموقع بس.',
                      masculine: 'أهلاً بيك، أنا مساعد ميريت. اسألني عن الفحص أو الوقاية أو اللقاحات أو الخدمات أو أي حاجة في الدليل، وهجاوبك من محتوى الموقع بس.',
                      neutral: 'أهلاً وسهلاً، أنا مساعد ميريت. اسألونا عن الفحص أو الوقاية أو اللقاحات أو الخدمات أو أي حاجة في الدليل، وهنرد من محتوى الموقع بس.',
                    }),
                  )}
                </p>
                <p className="m-0 mt-2 text-[13px] font-medium leading-relaxed text-text-muted">
                  {t(
                    'assistant.detailHint',
                    'اكتب المزيد من التفاصيل للحصول على إجابة أدق، زي: حرقان في البول، إفرازات، حبوب حمرا في الضهر، حكة في العانة، قرحة مش بتوجع، الكاندوم اتقطع…',
                  )}
                </p>
              </div>
              </div>

              {messages.map((message, i) =>
                message.role === 'loading' ? (
                  <div
                    key={i}
                    role="status"
                    aria-label={t(
                      'assistant.typing',
                      'ميريت بيكتب…',
                    )}
                    className="flex w-fit items-center gap-2.5 rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3"
                  >
                    <MeritAvatar state="typing" size={28} />
                    <span className="text-[13px] font-bold text-text-muted">
                      {t('assistant.typing', 'ميريت بيكتب…')}
                    </span>
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-primary motion-safe:animate-bounce"
                        style={{ animationDelay: `${dot * 150}ms` }}
                      />
                    ))}
                  </div>
                ) : message.role === 'user' ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[88%] rounded-2xl rounded-se-md bg-primary px-4 py-3 text-[14.5px] leading-relaxed text-primary-ink">
                      {message.text}
                    </div>
                  </div>
                ) : (
                  <AssistantAnswerBubble
                    key={i}
                    talking={i === messages.length - 1}
                    seed={i}
                    answer={message.answer}
                    explain={message.explain}
                    askWhat={message.askWhat}
                    suggestions={suggestions}
                    onAsk={ask}
                    onNavigate={closePanel}
                  />
                ),
              )}

              {messages.length === 0 && (
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap gap-2" role="group" aria-label={t('assistant.suggestedLabel', 'أسئلة مقترحة')}>
                  {([
                    ['exposure', 'تعرضت لخطر', 'تعرضت لخطر، أعمل إيه بخصوص PEP؟'],
                    ['symptoms', 'عندي أعراض', 'عندي أعراض، قولي أكتر أبدأ منين؟'],
                    ['testing', 'عايز أفحص', 'عايز أفحص، أروح فين وإمتى؟'],
                    ['prep', 'عايز PrEP', 'عايز PrEP، إيه الشروط؟'],
                  ] as const).map(([k, ar, q]) => (
                    <button key={k} type="button" disabled={loading} onClick={() => ask(t(`assistant.faq.${k}`, ar) === ar ? q : q)} className="rounded-full bg-primary px-3.5 py-1.5 text-[13px] font-bold text-primary-ink transition hover:opacity-95">
                      {t(`assistant.faq.${k}`, ar)}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl border border-border px-3.5 py-3">
                  <p className="m-0 text-[13px] font-bold text-text">{t('assistant.quickCheck', 'فحص سريع (من غير تشخيص)')}</p>
                  {quickStep === 0 && <button type="button" onClick={() => setQuickStep(1)} className="mt-2 rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t('assistant.quickWhat', 'حصل إيه؟')}</button>}
                  {quickStep === 1 && (<div className="mt-2 flex flex-wrap gap-2">{(['exposure','symptoms','testing','info'] as const).map((k) => (<button key={k} type="button" onClick={() => { setQuickWhat(t(`assistant.quick.${k}`, k)); setQuickStep(2); }} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t(`assistant.quick.${k}`, {exposure:'تعرض محتمل',symptoms:'أعراض',testing:'عايز فحص',info:'معلومات عامة'}[k])}</button>))}</div>)}
                  {quickStep === 2 && (<><p className="m-0 mt-2 text-[12.5px] font-bold text-text-muted">{t('assistant.quickWhen', 'من إمتى؟')}</p><div className="mt-2 flex flex-wrap gap-2">{(['today','yesterday','days','week'] as const).map((k) => (<button key={k} type="button" onClick={() => { setQuickStep(0); ask(`${quickWhat} ${t(`assistant.quick.${k}`, {today:'النهاردة',yesterday:'امبارح',days:'من 3 أيام',week:'من أسبوع'}[k])}`); }} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t(`assistant.quick.${k}`, {today:'النهاردة',yesterday:'امبارح',days:'من 2-3 أيام',week:'من أسبوع أو أكتر'}[k])}</button>))}</div></>)}
                  <label className="mt-3 block text-[12.5px] font-bold text-text-muted">{t('assistant.calculator', 'حاسبة تاريخ التعرض')}
                    <input type="datetime-local" value={exposureAt} onChange={(e) => setExposureAt(e.target.value)} className="mt-1 block w-full rounded-xl border border-border bg-surface px-3 py-2 text-[13px] text-text" />
                  </label>
                  {exposureAt && (() => { const d = new Date(exposureAt); const fmt = (x: Date) => x.toLocaleString(lang); const add = (days: number) => new Date(d.getTime() + days * 86400000); return (<p className="m-0 mt-2 text-[12.5px] leading-relaxed text-text-muted">{t('assistant.calculatorPep', 'آخر موعد لبدء PEP (72 ساعة)')}: <strong>{fmt(add(3))}</strong><br />{t('assistant.calculatorTesting', 'مواعيد الفحص من الموقع: سريع جيل رابع من 14 يوم، جيل ثالث من 28 يوم، جيل ثاني من 56 يوم.')} {fmt(add(14))} · {fmt(add(28))} · {fmt(add(56))}</p>); })()}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => setMythIndex((mythIndex + 1) % 3)} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t('assistant.myth', 'خرافة ولا حقيقة؟')}</button>
                    <span className="text-[11.5px] text-text-muted">{t('assistant.offline', 'بيشتغل أوفلاين من المحتوى المحمل في الصفحة.')}</span>
                  </div>
                  {mythIndex >= 0 && <p className="m-0 mt-2 text-[13px] leading-relaxed text-text">{t(`assistant.myth.${mythIndex}`, ['خرافة: الشكل يبين. حقيقة: عدوى كتير من غير أعراض، والفحص بيأكد.','خرافة: PEP يستنى. حقيقة: PEP يبدأ خلال 72 ساعة.','خرافة: PrEP يحمي من كل حاجة. حقيقة: PrEP لـHIV بس.'][mythIndex])}</p>}
                </div>
                <p className="m-0 text-[12.5px] font-bold text-text-muted">
                  {t('assistant.suggestedLabel', 'أسئلة مقترحة')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      disabled={loading}
                      onClick={() => ask(suggestion)}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-start text-[13px] font-bold text-primary transition hover:bg-accent-soft"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
              )}
            </div>

            <div className="border-t border-border px-4 pb-4 pt-3" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}>
              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  disabled={loading}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  aria-label={t('assistant.placeholder', 'اكتب سؤالك هنا…')}
                  className="h-12 min-w-0 flex-1 rounded-2xl border border-border bg-surface px-4 text-[15px] text-text outline-none font-medium placeholder:text-text-muted focus:border-primary disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={t('assistant.send', 'إرسال')}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-ink transition hover:opacity-95 disabled:opacity-40"
                >
                  <SendHorizonal
                    className={`h-5 w-5 ${dir === 'rtl' ? '-scale-x-100' : ''}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AssistantAnswerBubble({
  talking,
  seed = 0,
  answer,
  explain,
  askWhat,
  suggestions,
  onAsk,
  onNavigate,
}: {
  talking?: boolean;
  seed?: number;
  answer: AssistantAnswer;
  explain?: boolean;
  askWhat?: boolean;
  suggestions: string[];
  onAsk: (question: string) => void;
  onNavigate: () => void;
}) {
  const { t } = useI18n();
  const [best] = answer.hits;
  const possibilities = possibilitiesOf(answer);

  return (
    <div className="flex max-w-[98%] items-start gap-2">
      <MeritAvatar state={talking ? 'talking' : 'waiting'} size={32} />
      <div className="min-w-0 flex-1 space-y-3">
      {answer.crisis ? (
        <div className="rounded-2xl border border-urgent-text/30 bg-urgent-soft px-4 py-3 text-urgent-text">
          <p className="m-0 text-[14.5px] leading-relaxed">{t('assistant.crisisReply', 'أنا سامعك ومهتم بيك، وانت مش لوحدك 🌿 لو في خطر دلوقتي كلم الطوارئ 122 فوراً. خط الصحة النفسية: 08008880700، نجدة الطفل: 16000، شكاوى المرأة: 15115. ولو تقدر، خليك مع شخص تثق فيه وكلمنا على واتساب.')}</p>
          <a href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4"><WhatsAppIcon className="h-4 w-4" />{t('assistant.whatsapp', 'ابعت لميريت على واتساب')}</a>
        </div>
      ) : null}
      {!answer.crisis && answer.urgent && (
        <div className="rounded-2xl border border-urgent-text/30 bg-urgent-soft px-4 py-3 text-urgent-text">
          <p className="m-0 flex items-center gap-2 text-[14.5px] font-bold">
            <AlertTriangle className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
            {t('assistant.urgentTitle', 'ده ممكن يكون عاجل')}
          </p>
          <p className="m-0 mt-1 text-[13.5px] leading-relaxed">
            {t(
              'assistant.urgentBody',
              'لو التعرض كان خلال آخر 72 ساعة، ما تستناش — PEP بيشتغل أفضل كل ما بدأ بدري. افتح صفحة الطوارئ دلوقتي.',
            )}
          </p>
          <a href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-2 me-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4">
            <WhatsAppIcon className="h-4 w-4" />
            {t('assistant.whatsapp', 'ابعت لميريت على واتساب')}
          </a>
          <Link
            to="/urgent"
            onClick={onNavigate}
            className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline underline-offset-4"
          >
            {t('assistant.urgentCta', 'افتح صفحة الطوارئ')}
            <ForwardArrow className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      )}

      {answer.greeting && (answer.confident && best) && (
        <p className="m-0 px-1 text-[14px] font-bold text-text">{greetingVariant(t, answer, seed)}</p>
      )}
      {answer.fearful && (
        <p className="m-0 rounded-2xl bg-accent-soft px-4 py-2.5 text-[13.5px] leading-relaxed text-text">
          {t('assistant.reassure', 'خد نفسك، أنا معاك 🌿')}
        </p>
      )}
      {askWhat ? (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[14.5px] leading-relaxed text-text">
            {t(
              'assistant.explainAskWhat',
              'تحب أشرحلك أكتر؟ قولي أشرحلك إيه بالظبط، أو اختار سؤال من دول:',
            )}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onAsk(suggestion)}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-start text-[13px] font-bold text-primary transition hover:bg-accent-soft"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : answer.confident && best ? (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          {possibilities.length > 0 && (possibilities[0].matchedSymptoms?.length ?? 0) > 0 ? (
            <>
              <p className="m-0">
                <Link to={possibilities[0].doc.route} onClick={onNavigate} className="inline-flex items-center gap-1.5 text-[15px] font-bold text-primary hover:underline underline-offset-4">
                  {t('assistant.bestMatch', 'قد تكون')} {possibilities[0].doc.title}
                  <ForwardArrow className="h-4 w-4" strokeWidth={2} />
                </Link>
              </p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-text-muted">
                {t('assistant.whyMatch', 'ليه الترشيح ده؟ لأنك ذكرت:')}{' '}
                {possibilities[0].matchedSymptoms!.map((id) => t(`assistant.symptom.${id}`, SYMPTOM_LABELS_AR[id] ?? id)).join('، ')}.
              </p>
              {best.heading && <p className="m-0 mt-2 text-[13px] font-bold text-text">{best.heading}</p>}
              <p className="m-0 mt-1 text-[14.5px] leading-relaxed text-text">{best.excerpt}</p>
              {possibilities.slice(1).map((h) => (
                <p key={h.doc.id} className="m-0 mt-1.5">
                  <Link to={h.doc.route} onClick={onNavigate} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline underline-offset-4">
                    {t('assistant.maybe', 'قد تكون')} {h.doc.title}
                    <ForwardArrow className="h-4 w-4" strokeWidth={2} />
                  </Link>
                </p>
              ))}
              <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-text-muted">
                {t('assistant.possibilitiesNote', 'دي احتمالات بس مش تشخيص — أعراض كتير بتتشابه، والتحليل هو اللي بيأكد.')}
              </p>
            </>
          ) : (
            <>
              <p className="m-0 text-[12px] font-bold text-primary">
                {explain ? t('assistant.explainIntro', 'تحب أشرحلك أكتر؟ ببساطة:') : t('assistant.fromSite', 'حسب محتوى الموقع:')}
              </p>
              {best.heading && <p className="m-0 mt-1.5 text-[13px] font-bold text-text">{best.heading}</p>}
              <p className="m-0 mt-1 text-[14.5px] leading-relaxed text-text">{best.excerpt}</p>
              {possibilities.length > 0 ? (
                <div className="mt-2.5">
                  {possibilities.map((h) => (
                    <p key={h.doc.id} className="m-0 mt-1">
                      <Link to={h.doc.route} onClick={onNavigate} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline underline-offset-4">
                        {t('assistant.maybe', 'قد تكون')} {h.doc.title}
                        <ForwardArrow className="h-4 w-4" strokeWidth={2} />
                      </Link>
                    </p>
                  ))}
                  <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-text-muted">
                    {t('assistant.possibilitiesNote', 'دي احتمالات بس مش تشخيص — أعراض كتير بتتشابه، والتحليل هو اللي بيأكد.')}
                  </p>
                </div>
              ) : (
                <Link to={best.doc.route} onClick={onNavigate} className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:underline underline-offset-4">
                  {t('assistant.readMore', 'اقرا الصفحة كلها')}: {best.doc.title}
                  <ForwardArrow className="h-4 w-4" strokeWidth={2} />
                </Link>
              )}
            </>
          )}
          {answer.timeContext && (
            <p className="m-0 mt-2 rounded-xl bg-accent-soft px-3 py-2 text-[13px] leading-relaxed text-text">
              {answer.timeContext.days <= 3
                ? t('assistant.timePep', 'بما إن ده حصل من 3 أيام أو أقل: PEP لازم يبدأ خلال 72 ساعة من التعرض، فاتحرك دلوقتي وكلمنا على واتساب.')
                : t('assistant.timeTesting', 'بما إن عدى أكتر من 3 أيام: راجع نوافذ الفحص في الموقع (متى يجب الفحص؟) عشان تعرف أنسب وقت للتحليل.')}
            </p>
          )}
          {answer.multiTopic && answer.hits.slice(1).map((h) => (
            <div key={h.doc.id} className="mt-3 border-t border-border pt-2">
              <p className="m-0 text-[13px] font-bold text-text">{h.doc.title}</p>
              <p className="m-0 mt-1 text-[14px] leading-relaxed text-text">{h.excerpt}</p>
              <Link to={h.doc.route} onClick={onNavigate} className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold text-primary hover:underline underline-offset-4">{t('assistant.readMore', 'اقرا الصفحة كلها')}: {h.doc.title}<ForwardArrow className="h-4 w-4" strokeWidth={2} /></Link>
            </div>
          ))}
          <div className="mt-3 flex flex-wrap gap-2">
            {(['symptoms','testing','treatment','prevention'] as const).map((k) => (
              <button key={k} type="button" onClick={() => onAsk(`${t(`assistant.followUp.${k}`, {symptoms:'الأعراض',testing:'الفحص',treatment:'العلاج',prevention:'الوقاية'}[k])} ${best.doc.title}`)} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary transition hover:bg-accent-soft">
                {t(`assistant.followUp.${k}`, {symptoms:'الأعراض',testing:'الفحص',treatment:'العلاج',prevention:'الوقاية'}[k])}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => onAsk(t('assistant.simplify', 'بسّطهالي'))} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t('assistant.simplify', 'بسّطهالي')}</button>
            <CopyAnswerButton text={best.excerpt} />
            <a href={buildWhatsappUrl(best.doc.title)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{t('assistant.whatsapp', 'ابعت لميريت على واتساب')}</a>
          </div>
          <UsefulFeedback best={best} />
          {!explain && (
            <p className="m-0 mt-2 text-[12.5px] font-bold leading-relaxed text-primary">
              {t('assistant.explainOffer', 'تحب أشرحلك أكتر؟')}
            </p>
          )}
          <p className="m-0 mt-2 text-[12.5px] font-medium leading-relaxed text-text-muted">
            {possibilities.length > 0
              ? t(
                  'assistant.tellMore',
                  'قولي أكتر، حاسس بإيه؟ أو اشرح أكتر',
                )
              : t(
                  'assistant.moreDetails',
                  'اكتب المزيد من التفاصيل للحصول على إجابة أوضح، وتصفح صفحات الدليل في الموقع عشان تعرف أكتر.',
                )}
          </p>
        </div>
      ) : answer.greeting || answer.polite ? (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[14.5px] leading-relaxed text-text">
            {answer.polite
              ? t(answer.polite === 'thanks' ? 'assistant.thanksReply' : 'assistant.apologyReply', answer.polite === 'thanks' ? 'العفو 🌿 مبسوط إني قدرت أساعدك. اسألني في أي وقت عن أي حاجة تانية.' : 'ما تعتذرش خالص 🌿 خد وقتك، أنا موجود أساعدك وقت ما تحب.')
              : greetingVariant(t, answer, seed)}
          </p>
        </div>
      ) : (
        <div className="rounded-2xl rounded-ss-md bg-surface-muted px-4 py-3">
          <p className="m-0 text-[14.5px] leading-relaxed text-text">
            {t(
              'assistant.noMatch',
              'مش فاهمك. ممكن تسألني بشكل مختلف، ولو عايز إجابة أقوى وأسرع كلمني على الواتساب.',
            )}
          </p>
          <p className="m-0 mt-2 text-[13px] font-medium leading-relaxed text-text-muted">
            {t(
              'assistant.noMatchHint',
              'اكتب المزيد من التفاصيل للحصول على إجابة أدق: العرض، ومكانه في الجسم، ومن إمتى — زي «حرقان في البول من يومين» أو «حبوب حمرا في الضهر» أو «حكة في العانة».',
            )}
          </p>
          {(answer.clarifying?.length ?? 0) > 0 && (
            <div className="mt-3">
              <p className="m-0 text-[13px] font-bold text-text">{t('assistant.clarifying', 'قصدك أنهي موضوع؟ اختار:')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {answer.clarifying!.map((option) => (
                  <button key={option.docId} type="button" onClick={() => onAsk(option.question)} className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-start text-[13px] font-bold text-primary transition hover:bg-accent-soft">
                    {option.title}
                  </button>
                ))}
              </div>
            </div>
          )}
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-wa-green px-4 py-2.5 text-[14px] font-bold text-[#052E16] transition hover:opacity-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t('assistant.whatsapp', 'ابعت لميريت على واتساب')}
          </a>
        </div>
      )}
      </div>
    </div>
  );
}

function greetingVariant(t: (k: string, ar: string) => string, answer: AssistantAnswer, seed: number): string {
  const variants = [
    t('assistant.greetingReply', 'أهلاً بيك في ميريت 👋 قولي، أقدر أساعدك في إيه؟ اسألني عن الفحص أو الوقاية أو الخدمات أو أي حاجة في الدليل.'),
    t('assistant.greetingReply2', 'أهلاً وسهلاً بيك 🌿 أنا مساعد ميريت، اسألني براحتك وهجاوبك من محتوى الموقع.'),
    t('assistant.greetingReply3', 'منور ميريت 👋 قولي محتاج تعرف إيه النهاردة؟'),
  ];
  const prefix = answer.greetingKind === 'morning' ? 'صباح النور ☀️ ' : answer.greetingKind === 'evening' ? 'مساء النور 🌙 ' : '';
  return prefix + variants[Math.abs(seed) % variants.length];
}

function UsefulFeedback({ best }: { best: AssistantHit }) {
  const { t, lang } = useI18n();
  const [done, setDone] = useState(false);
  if (done) return <p className="m-0 mt-2 text-[12.5px] text-text-muted">{t('assistant.usefulThanks', 'شكراً لملاحظتك 🌿')}</p>;
  return (
    <div className="mt-2 flex items-center gap-2 text-[12.5px] font-bold text-text-muted">
      <span>{t('assistant.useful', 'الإجابة دي مفيدة؟')}</span>
      <button type="button" onClick={() => setDone(true)} className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-primary">{t('assistant.yes', 'أيوه')}</button>
      <button type="button" onClick={() => { logAssistantQuestion({ question: 'الإجابة دي مفيدة؟ لا', answer: best.excerpt, matchedDoc: `${best.doc.id} — ${best.doc.title}`, confident: false, language: lang, page: window.location.pathname }); setDone(true); }} className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-primary">{t('assistant.no', 'لا')}</button>
    </div>
  );
}

function CopyAnswerButton({ text }: { text: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return <button type="button" aria-live="polite" onClick={() => { void navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => undefined); }} className="rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-bold text-primary">{copied ? t('assistant.copied', 'اتنسخ ✓') : t('assistant.copy', 'انسخ الإجابة')}</button>;
}
