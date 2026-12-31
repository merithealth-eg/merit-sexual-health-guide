/**
 * Pure, offline search-assistant engine.
 *
 * Answers a free-text question using ONLY the documents supplied by the
 * caller: it ranks docs/passages and returns verbatim excerpts sliced out of
 * the source passages. It never generates or paraphrases text and makes no
 * network calls, so it is fully deterministic and unit-testable.
 */
import { SEARCH_SYNONYMS } from '../data/searchSynonyms';
import {
  matchPredefinedReply,
  type PredefinedReply,
} from './predefinedReplies';
import { normalizeArabic } from './normalizeArabic';
import { egyptianRoot, egyptianMeaning } from './egyptianWords';

export interface AssistantPassage {
  heading?: string;
  text: string;
}

export interface AssistantDoc {
  id: string;
  title: string;
  route: string;
  category?: string;
  keywords?: string;
  /**
   * Documented symptoms for this doc (e.g. the guide's
   * «شكله إيه وبيتحس إزاي؟» / "Possible symptoms" text), used to rank
   * symptom descriptions by compatibility. Omit for non-condition docs.
   */
  symptoms?: string;
  passages: AssistantPassage[];
}

export interface AssistantHit {
  doc: AssistantDoc;
  excerpt: string;
  heading?: string;
  score: number;
  /** Symptom concept ids (see SYMPTOM_CONCEPTS) matching both the query
   * and this doc's documented symptoms, strongest first. */
  matchedSymptoms?: string[];
  /** Total symptom points (points-based compatibility; most points wins). */
  symptomScore?: number;
  /** Points earned per matched symptom, strongest first. */
  symptomPoints?: { id: string; points: number }[];
}

export interface AssistantAnswer {
  urgent: boolean;
  hits: AssistantHit[];
  confident: boolean;
  /** Greeting-only message («صباحو» / «الوو» / «اهلا») — reply with a greeting. */
  greeting?: boolean;
  greetingKind?: 'morning' | 'evening' | 'general';
  /** User sounds afraid — reassure gently before the answer. */
  fearful?: boolean;
  /** Last-topic memory: doc id this answer is about. */
  topicId?: string;
  /** Clarifying options (buttons) when the assistant did not understand. */
  clarifying?: { docId: string; title: string; question: string }[];
  multiTopic?: boolean;
  timeContext?: { days: number };
  crisis?: 'self-harm' | 'violence' | 'assault';
  /** Polite-only message (thanks/apology) — reply politely. */
  polite?: 'thanks' | 'apology';
}

export interface AssistantOptions {
  /** Doc ids to leave out of ranking (e.g. a possibility the user rejected). */
  excludeDocIds?: Iterable<string>;
  /**
   * Predefined replies («ردود مسبقة», >1,500 per language) generated from
   * this site's content. An exact predefined question returns its reply
   * directly; a strong keyword match refines the excerpt of the ranked
   * hit for the same doc. Answers stay verbatim site excerpts.
   */
  predefinedReplies?: PredefinedReply[];
  /** Memory of the last topic discussed (follow-ups like «وعلاجه إيه؟»). */
  lastTopicId?: string;
}

/* ------------------------------------------------------------------ */
/* Normalization + tokenization                                        */
/* ------------------------------------------------------------------ */

/**
 * normalizeArabic plus a few folds it does not do: Arabic-Indic / Eastern
 * Arabic digits to Western digits (٧٢ -> 72) and Urdu-specific letter forms
 * to their Arabic equivalents (ی->ي, ک->ك, ہ/ھ->ه, ے->ي).
 */
function normalizeForSearch(input: string): string {
  if (!input) return '';
  const digitsFolded = input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  return normalizeArabic(digitsFolded)
    .replace(/ی/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ہھ]/g, 'ه')
    .replace(/ے/g, 'ي');
}

// Letters/marks/numbers, keeping intra-token "=" and "-" so "u=u", "2-1-1"
// and "anti-hbc" stay single tokens. \p{M} keeps Devanagari vowel signs
// attached to their base letters.
const TOKEN_RE = /[\p{L}\p{M}\p{N}]+(?:[=\-][\p{L}\p{M}\p{N}]+)*/gu;
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

/** Tokenize already-normalized text. CJK runs become overlapping bigrams. */
function tokenize(normalized: string): string[] {
  const raw = normalized.match(TOKEN_RE) ?? [];
  const tokens: string[] = [];
  for (const token of raw) {
    if (!CJK_RE.test(token)) {
      tokens.push(token);
      continue;
    }
    // Split mixed tokens like "72小时" / "hiv检测" into CJK and non-CJK runs.
    let run = '';
    let runIsCjk: boolean | null = null;
    const flush = () => {
      if (!run) return;
      if (!runIsCjk || run.length === 1) {
        tokens.push(run);
      } else {
        for (let i = 0; i + 1 < run.length; i += 1) tokens.push(run.slice(i, i + 2));
      }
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

/**
 * Light Arabic morphology variants of a token: strip the definite article
 * (ال), single-letter clitics (و ف ب ل ك, e.g. لتحليل -> تحليل,
 * بالواقي -> واقي) and common suffixes (ات / ين / ون / ة->ه, e.g.
 * لقاحات -> لقاح, ساعات -> ساع so it meets ساعة -> ساع).
 * The token itself is always included.
 */
function tokenVariants(token: string): Set<string> {
  const variants = new Set<string>([token]);
  let current = token;
  // Iteratively peel prefixes: واللقاحات -> اللقاحات -> لقاحات.
  for (let guard = 0; guard < 3; guard += 1) {
    if (current.startsWith('ال') && current.length > 4) {
      current = current.slice(2);
    } else if (/^[وف]/.test(current) && current.length >= 4) {
      current = current.slice(1);
    } else if (/^[بلك]/.test(current) && current.length >= 5) {
      current = current.slice(1);
    } else {
      break;
    }
    variants.add(current);
  }
  for (const variant of [...variants]) {
    if (variant.length >= 5 && /(?:ات|ين|ون)$/.test(variant)) {
      variants.add(variant.slice(0, -2));
    }
    if (variant.length >= 4 && variant.endsWith('ه')) {
      variants.add(variant.slice(0, -1));
    }
  }
  return variants;
}

/* ------------------------------------------------------------------ */
/* Stopwords                                                           */
/* ------------------------------------------------------------------ */

// Question words, pronouns, auxiliaries and filler across the site's
// languages (Arabic Egyptian + MSA first). Entries are normalized and
// tokenized at module load, so spelling variants (إيه/ايه, ة/ه, ى/ي,
// accents) collapse automatically. Content-bearing words such as
// قبل/بعد (pre/post-exposure), غير, بدون/without are deliberately kept.
const STOPWORD_SOURCES: string[] = [
  // Arabic (Egyptian + MSA)
  'ايه إيه هل ما ماذا كيف ازاي إزاي فين أين متى امتى إمتى ليه لماذا من في على إلى عن أن إن أو و يا لو',
  'عندي عايز عايزة عاوز عاوزة أريد اريد أود احتاج محتاج بدي ابغى ممكن يمكن هل يمكن من فضلك لو سمحت',
  'كام بكام قد ايه عشان علشان لأن لان بس لكن اما إما ولا لا لم لن مش مو فيه فيها منه منها عليه عليها',
  'لي ليا لك له لها مع معايا عند عندك عنده حتى منذ لدى بين خلال أنا انا انت انتي هو هي احنا هم هما',
  'ده دي دول هذا هذه ذلك اللي اللى الذي التي أي اي كل هي هو كان كانت يكون تكون يبقى بقى صار اصبح',
  'لازم ينفع اقدر أقدر اعرف أعرف اخد آخد اخدها آخدها ياخد المفروض اروح اجي ساعدني شكرا مرحبا اهلا أهلا سلام',
  'امبارح النهاردة النهارده اليوم دلوقتي الآن الان حاليا مؤخرا جدا اوي شوية يعني كمان برضه طب طيب لسه كده كدا',
  'مثلا مثلاً الخ إلخ حد واحد حاجة حاجه موضوع سؤال استفسار حوالين حول على طول بسرعة',
  'اعمل أعمل بعمل تعمل وانا وانت نفسي ظهر طلع جالي حصل واخده واخدها اعمله',
  'شو شنو وش بغيت بدي داير أبغى ابغى نعرف كتعرف احكيلي احجيلي وريني علمني عاود ليا زول',
  // Emotion / talk-to-me framing is handled separately (fearful flag +
  // reassurance in the UI); it must not dilute the actual topic, e.g.
  // «أنا خايف، كلمني عن PrEP» is a PrEP question, not an HIV/testing one.
  'خايف خايفة خايفه قلقان قلقانة مرعوب مرعوبة متوتر متوترة بخاف خوف قلق كلمني كلمنا احكي احكولي اشرح اشرحلي قولي قولولي',
  // English
  'what how when where why who which can could should would will i you he she we they me my your',
  'the a an is are was were be been being am do does did to of in on for with at by from about into',
  'over under between through during within and or if then than there here it its this that these those',
  'please thanks thank hello hi help need want get got have has had just also very really recently',
  'yesterday today since ago as so but not no yes',
  // French
  "quoi comment quand où pourquoi qui quel quelle quels quelles est sont je tu il elle nous vous",
  "les le la un une des de du au aux en dans sur pour avec sans et ou puis-je peux peut dois faut merci bonjour s'il vous plaît prendre faire aller",
  // Spanish
  'qué cómo cuándo dónde por qué quién cuál es son el la los las un una unos unas de en con sin y o',
  'yo puedo puede debo gracias hola se me mi al del para favor contra',
  // German
  'was wie wann wo warum wer welche welcher ist sind ich du er sie wir ihr der die das den dem',
  'ein eine einen und oder in im am an auf für mit ohne kann muss soll bitte danke bei von zu zum zur es sich gibt',
  // Turkish
  'ne nasıl nasil ne zaman nerede neden niçin nicin kim hangi bir ve veya ile için icin ben sen biz siz',
  'mı mi mu mü lütfen lutfen merhaba var',
  // Swahili
  'nini vipi lini wapi kwa nani je na ya wa za cha vya katika kwenye mimi wewe yeye sisi',
  'ninaweza unaweza tafadhali asante habari ni au ama kama',
  // Urdu
  'کیا کیسے کب کہاں کیوں کون ہے ہیں میں آپ ہم یہ وہ اور یا کا کی کے کو سے پر مجھے چاہیے شکریہ براہ کرم',
  // Hindi
  'क्या कैसे कब कहाँ कहां क्यों कौन है हैं मैं आप हम यह वह और या का की के को से पर मुझे चाहिए कृपया धन्यवाद नमस्ते',
];

// Street / discourse openers people put before the real question
// («بص يا سيدي…», "yo listen…", «bon ben…»): understood and stripped so
// only the content words rank. All site languages (Ali: كلام شوارع).
const OPENER_SOURCES: string[] = [
  // Egyptian Arabic — greetings, address, fillers, openers (+ Franco-Arabic)
  'بص بصي بصوا شوف شوفي شوفوا اسمع اسمعي اسمعوا اسمعني أصل اصل أصلاً اصلا يعني طيب طب بقى بقي ماشي خلاص تمام',
  'بصراحة الصراحة عارف عارفة عارفين تعرف تعرفي تصدق تصدقي والله وحياتك أقولك اقولك بقولك بقولك ايه',
  'ازيك إزيك ازيكم عامل ايه عاملة ايه أخبارك اخبارك يا عم يا سيدي يا ريس يا صاحبي يا صديقي يا جماعة يا ناس يا جدعان يا معلم يا باشا يا أستاذ يا استاذ يا دكتور',
  'هو هوه هيه آه اه أيوه ايوه لأ لاا إيه ده ايه ده يا ساتر يا لطيف يا سلام يا خبر استنى استني ثواني لحظة خد بالك خلي بالك',
  'قصدي أقصد اقصد فاهمني فاهمة قصدي واخد بالك مركز معايا على العموم عموماً عموما بالمختصر خلاصة سيبك ',
  'boss bossi ya3ni yaani tayeb tab ba2a aslan asl besara7a besara7a ezayak ezzayak ya3am ya rayyes shoof esma3 2asdy fahemny wallahy 3ala fekra khalas mashi tamam',
  // English street openers
  'yo hey listen look well so okay ok um uh erm hmm like honestly basically actually literally',
  'dude bro mate man guys folks listen up no cap fr tbh imo btw anyway anyways',
  'whats up wassup sup hows it going you know i mean sort of kind of kinda',
  // French
  'bon ben bah bref voilà voila écoute ecoute tiens genre du coup au fait en fait ',
  'salut coucou hé hein euh bah ouais wesh mec frère frere gros',
  'tu vois tu sais franchement honnêtement honnetement bref quoi',
  // Spanish
  'bueno pues oye mira vale venga hombre tío tio tía tia güey guey eh este',
  'a ver es que sinceramente o sea ¿sabes sabes entiendes',
  'hola qué tal que tal cómo estás como estas chaval colega',
  // German
  'also naja na ja äh ähm halt eben mal digga digger alter krass geil',
  'hör mal hör zu schau mal guck mal ehrlich gesagt eigentlich quasi sozusagen',
  'was geht moin hallo hey yo bruder mann leute',
  // Turkish
  'yani şey sey bak dinle şimdi simdi hani ya işte iste aslında aslinda',
  'abi abla kanka kardeşim kardesim dostum selam merhaba nasılsın nasilsin',
  'valla billahi açıkçası acikcasi dürüst olmak gerekirse',
  // Swahili
  'sasa basi hebu sikiliza angalia jamani bwana dada kaka rafiki',
  'habari mambo vipi poa sawa kweli ukweli ni kwamba',
  // Urdu
  'اچھا تو سنو دیکھو بھائی یار دوست ارے ویسے اصل میں سچ کہوں تو مطلب',
  'السلام علیکم کیا حال ہے کیسے ہو ٹھیک ہے ہاں جی',
  // Hindi
  'अच्छा तो सुनो देखो भाई यार दोस्त अरे वैसे असल में सच कहूँ तो मतलब',
  'नमस्ते क्या हाल है कैसे हो ठीक है हाँ जी',
];
const STOPWORDS = new Set<string>(
  [...STOPWORD_SOURCES, ...OPENER_SOURCES].flatMap((source) =>
    tokenize(normalizeForSearch(source)),
  ),
);

// Chinese has no word spacing, so question words are stripped as substrings
// (longest first) before tokenization instead of token-filtered.
const ZH_STOPWORD_SUBSTRINGS = [
  '什么时候', '为什么', '有没有', '请问', '怎么', '如何', '什么', '哪里', '哪儿', '可以',
  '谁', '请', '吗', '呢', '的', '了',
  '那个', '这个', '就是说', '其实', '说实话', '你知道吗', '听我说', '哎', '嗯', '啊', '哦', '兄弟', '朋友', '你好',
];

function queryTokens(query: string): string[] {
  let normalized = normalizeForSearch(query);
  for (const stop of ZH_STOPWORD_SUBSTRINGS) {
    normalized = normalized.split(stop).join(' ');
  }
  const base = tokenize(normalized)
    .map((token) => (token.length >= 5 ? egyptianRoot(token) ?? token : token))
    .filter((token) => !STOPWORDS.has(token));
  const meanings = base.map((t) => egyptianMeaning(t)).filter((m): m is string => Boolean(m));
  return [...base, ...meanings];
}

/* ------------------------------------------------------------------ */
/* Urgent detection                                                    */
/* ------------------------------------------------------------------ */

// Substring phrases (normalized at load). Covers PEP / recent exposure /
// sexual assault / emergency across the site's languages.
const URGENT_PHRASES = [
  // Arabic
  'اعتداء جنسي', 'انتهاك جنسي', 'تعرض حديث', 'تعرض محتمل', 'حدث تعرض', 'حصل تعرض',
  'تعرضت', 'اغتصاب', 'طوارئ', 'وخز إبرة',
  'كاندوم اتقطع', 'اتقطع الكاندوم', 'واقي اتقطع', 'اتقطع الواقي', 'كاندوم اتخرم',
  'كاندوم وقع', 'كاندوم انزلق', 'انزلق الكاندوم', 'الواقي اتمزق',
  'بدون واقي', 'من غير واقي', 'بدون كاندوم', 'من غير كاندوم', 'علاقة بدون حماية', 'جنس بدون حماية', 'مارست بدون', 'حصلت علاقة بدون',
  // Dialects (Levantine/Gulf/Iraqi/Moroccan/Sudanese) + common typos
  'انقطع الواقي', 'انقطع الكندوم', 'الكندوم تمزق', 'تمزق الكندوم', 'انشك الكندوم', 'تقطع الواقي', 'الكابوت تقطع', 'الكندوم اتقطع', 'الكندوم اتخرم', 'الواقي وقع', 'الواقي انزلق', 'انزلق الواقي', 'الواقي تزحلق', 'بلا واقي', 'بدون حماية', 'ما استعملنا واقي', 'جامعت بدون', 'تعرضت لخطر', 'تعرضت للخطر', 'محتاج بيب', 'عايز بيب', 'بدي بيب', 'أبغى بيب', 'داير بيب',
  // Franco-Arabic
  'condom et2ata3', 'et2ata3 el condom', 'condom et5aram', 'men gher condom', 'men gheir condom', 'bedoun waqy', 'el waqy waqa3', 'et3aradt', 'me7tag pep', '3ayez pep', 'a7tag pep',
  // English
  'sexual assault', 'recent exposure', 'recently exposed', 'was exposed', 'got exposed', 'need pep', 'want pep', 'préservatif a craqué', 'se rompió el condón', 'kondom gerissen',
  'exposed to', 'post-exposure', 'post exposure', 'postexposure', 'needle stick', 'needlestick',
  'condom broke', 'condom slipped', 'condom torn', 'broken condom', 'unprotected sex', 'without a condom', 'no condom',
  // French / Spanish / German / Turkish / Swahili
  'agression sexuelle', 'exposition récente',
  'agresión sexual', 'exposición reciente',
  'sexueller übergriff', 'sexuelle gewalt', 'kürzliche exposition', 'nach exposition',
  'cinsel saldırı', 'cinsel saldiri', 'maruz kaldım', 'maruz kaldim', 'yakın zamanda maruz',
  'unyanyasaji wa kingono',
  // Urdu / Hindi / Chinese
  'جنسی زیادتی', 'ہنگامی',
  'बलात्कार', 'यौन हमला', 'आपातकाल', 'हाल ही में संपर्क',
  '强奸', '性侵', '紧急', '最近暴露', '暴露后',
].map(normalizeForSearch);

// Token prefixes (length >= 4) matched against token variants, so
// "raped" -> rape, "الاعتداء" -> اعتداء, "عاجلة" -> عاجل.
const URGENT_TOKEN_PREFIXES = [
  'rape', 'assault', 'urgent', 'emergenc', 'viol', 'violacion', 'vergewaltigung',
  'tecavuz', 'ubakaji', 'dharura', 'acil', 'urgencia', 'urgente', 'notfall',
  'dringend', 'urgence', 'اعتداء', 'اغتصاب', 'طوارئ', 'عاجل', 'تعرضت',
].map(normalizeForSearch);

// Short urgent tokens matched exactly (against variants, so البيب -> بيب).
// Exact matching avoids طبيب (doctor) matching بيب and pepper matching pep.
// PrEP / بريب are deliberately NOT urgent.
const URGENT_EXACT_TOKENS = new Set(['pep', 'بيب'].map(normalizeForSearch));

const HOUR_TOKENS = new Set(
  [
    'ساعة', 'ساعات', 'hour', 'hours', 'heure', 'heures', 'hora', 'horas',
    'stunde', 'stunden', 'saat', 'saa', 'masaa', 'घंटे', 'घंटा', 'گھنٹے', 'گھنٹہ',
  ].map(normalizeForSearch),
);

export function isUrgentQuery(query: string): boolean {
  const normalized = normalizeForSearch(query);
  if (!normalized) return false;
  if (URGENT_PHRASES.some((phrase) => phrase && normalized.includes(phrase))) return true;

  const tokens = tokenize(normalized);
  for (const token of tokens) {
    const variants = tokenVariants(token);
    for (const variant of variants) {
      if (URGENT_EXACT_TOKENS.has(variant)) return true;
      if (URGENT_TOKEN_PREFIXES.some((prefix) => variant.startsWith(prefix))) return true;
    }
  }

  // "72 ساعة" / "72 hours" / "72小时" style PEP-window mentions.
  const has72 = tokens.some((token) => token === '72' || /^72\p{L}/u.test(token));
  if (has72) {
    const hasHour =
      normalized.includes('小时') ||
      tokens.some((token) =>
        [...tokenVariants(token)].some((variant) => HOUR_TOKENS.has(variant)),
      );
    if (hasHour) return true;
  }
  return false;
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

const FIELD_WEIGHTS = { title: 20, keywords: 10, heading: 8, category: 7, passage: 5 } as const;
const PHRASE_BOOSTS = { title: 30, keywords: 22, heading: 18, category: 14, passage: 8 } as const;
const SYNONYM_BOOST_PER_ENTRY = 16;
const SYNONYM_BOOST_CAP = 32;
const COHERENCE_PER_TOKEN = 2;
const COHERENCE_CAP = 10;
const HIT_SCORE_FLOOR = 4.5;
const CONFIDENT_SCORE = 10;
const MAX_HITS = 3;
const EXCERPT_TARGET_CHARS = 160;
const EXCERPT_MAX_CHARS = 320;

interface FieldIndex {
  tokens: string[];
  tokenSet: Set<string>;
  variantSet: Set<string>;
  /** Tokens joined by single spaces, for phrase substring checks. */
  joined: string;
  /** Normalized raw text, for CJK substring checks. */
  normalized: string;
}

function indexField(text: string | undefined): FieldIndex {
  const normalized = normalizeForSearch(text ?? '');
  const tokens = tokenize(normalized);
  const variantSet = new Set<string>();
  for (const token of tokens) {
    for (const variant of tokenVariants(token)) variantSet.add(variant);
  }
  return { tokens, tokenSet: new Set(tokens), variantSet, joined: tokens.join(' '), normalized };
}

const HAS_DIGIT = /\p{N}/u;

/**
 * How well a query token matches a field: 1 exact, 0.9 variant-exact
 * (ال/clitic/suffix differences), 0.75 prefix either way (Arabic
 * morphology, letters only so 200 never matches 2000), 0.65 variant-prefix,
 * 0.6 single CJK char inside a bigram, 0 no match.
 */
function matchQuality(queryToken: string, field: FieldIndex): number {
  if (field.tokenSet.has(queryToken)) return 1;
  const queryVariants = tokenVariants(queryToken);
  if (field.variantSet.has(queryToken)) return 0.9;
  for (const variant of queryVariants) {
    if (field.tokenSet.has(variant)) return 0.9;
  }
  if (CJK_RE.test(queryToken)) {
    if (queryToken.length >= 2 && field.normalized.includes(queryToken)) return 0.9;
    if (queryToken.length === 1 && field.tokens.some((t) => t.includes(queryToken))) return 0.6;
    return 0;
  }
  if (queryToken.length < 3 || HAS_DIGIT.test(queryToken)) return 0;
  let best = 0;
  for (const token of field.tokens) {
    if (token.length < 3 || HAS_DIGIT.test(token)) continue;
    if (token.startsWith(queryToken) || queryToken.startsWith(token)) {
      return 0.75;
    }
    if (best < 0.65) {
      for (const variant of tokenVariants(token)) {
        if (variant.length < 3) continue;
        for (const queryVariant of queryVariants) {
          if (
            queryVariant.length >= 3 &&
            (variant.startsWith(queryVariant) || queryVariant.startsWith(variant))
          ) {
            best = 0.65;
          }
        }
      }
    }
  }
  if (best === 0 && queryToken.length >= 7) {
    for (const token of field.tokens) {
      if (token.length >= 7 && token[0] === queryToken[0] && editDistanceAtMost(queryToken, token, queryToken.length >= 9 ? 2 : 1)) return 0.55;
    }
  }
  return best;
}

/** Bounded Levenshtein for typo tolerance (no AI, deterministic). */
export function editDistanceAtMost(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}

/** Token-to-token quality, used for synonym term matching. */
function tokenMatchQuality(queryToken: string, termToken: string): number {
  if (queryToken === termToken) return 1;
  const queryVariants = tokenVariants(queryToken);
  const termVariants = tokenVariants(termToken);
  for (const variant of queryVariants) if (termVariants.has(variant)) return 0.9;
  if (queryToken.length < 3 || termToken.length < 3) return 0;
  if (HAS_DIGIT.test(queryToken) || HAS_DIGIT.test(termToken)) return 0;
  if (queryToken.startsWith(termToken) || termToken.startsWith(queryToken)) return 0.75;
  for (const variant of queryVariants) {
    if (variant.length < 3) continue;
    for (const termVariant of termVariants) {
      if (
        termVariant.length >= 3 &&
        (variant.startsWith(termVariant) || termVariant.startsWith(variant))
      ) {
        return 0.65;
      }
    }
  }
  if (queryToken.length >= 7 && termToken.length >= 7 && queryToken[0] === termToken[0] && editDistanceAtMost(queryToken, termToken, queryToken.length >= 9 ? 2 : 1)) return 0.55;
  return 0;
}

interface SynonymMatch {
  targetIds: Set<string>;
  /** All term tokens of matched entries, used to pick the best passage. */
  hintTokensByTarget: Map<string, Set<string>>;
  boostByTarget: Map<string, number>;
}

function matchSynonyms(tokens: string[], normalizedQuery: string): SynonymMatch {
  const boostByTarget = new Map<string, number>();
  const hintTokensByTarget = new Map<string, Set<string>>();
  const compactQuery = normalizedQuery.replace(/[\s\-=]/g, '');

  for (const entry of SEARCH_SYNONYMS) {
    let matched = false;
    const entryHintTokens = new Set<string>();
    for (const term of entry.terms) {
      const termTokens = tokenize(normalizeForSearch(term)).filter((t) => !STOPWORDS.has(t));
      termTokens.forEach((t) => entryHintTokens.add(t));
      if (matched || termTokens.length === 0) continue;
      // Every term token must be present in the query (so فيروس alone does
      // not trigger the فيروس بي entry, but التجنيد triggers تجنيد).
      matched = termTokens.every((termToken) =>
        tokens.some((token) => tokenMatchQuality(token, termToken) > 0),
      );
      // "u = u" / "2 1 1" typed with spaces still match u=u / 2-1-1.
      if (!matched && /[=\-]/.test(term)) {
        const compactTerm = normalizeForSearch(term).replace(/[\s\-=]/g, '');
        matched = compactTerm.length > 0 && compactQuery.includes(compactTerm);
      }
    }
    if (!matched) continue;
    for (const targetId of entry.targetIds) {
      boostByTarget.set(
        targetId,
        Math.min(SYNONYM_BOOST_CAP, (boostByTarget.get(targetId) ?? 0) + SYNONYM_BOOST_PER_ENTRY),
      );
      const hints = hintTokensByTarget.get(targetId) ?? new Set<string>();
      entryHintTokens.forEach((t) => hints.add(t));
      hintTokensByTarget.set(targetId, hints);
    }
  }
  return { targetIds: new Set(boostByTarget.keys()), hintTokensByTarget, boostByTarget };
}

/* ------------------------------------------------------------------ */
/* Excerpt selection (verbatim slices only)                            */
/* ------------------------------------------------------------------ */

interface Sentence {
  start: number;
  end: number;
}

function splitSentences(text: string): Sentence[] {
  const sentences: Sentence[] = [];
  let start = 0;
  const push = (end: number) => {
    let s = start;
    let e = end;
    while (s < e && /\s/.test(text[s])) s += 1;
    while (e > s && /\s/.test(text[e - 1])) e -= 1;
    if (e > s) sentences.push({ start: s, end: e });
  };
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '\n') {
      push(i);
      start = i + 1;
    } else if ('.!؟?؛;…'.includes(ch)) {
      // Keep decimals like 2.5 intact.
      if (ch === '.' && /\p{N}/u.test(text[i - 1] ?? '') && /\p{N}/u.test(text[i + 1] ?? '')) {
        continue;
      }
      let end = i + 1;
      while (end < text.length && '"\'»)]'.includes(text[end])) end += 1;
      push(end);
      start = end;
      i = end - 1;
    }
  }
  push(text.length);
  return sentences;
}

function buildExcerpt(
  passage: AssistantPassage,
  tokens: string[],
  contentPhrase: string,
  hintTokens: Set<string>,
): string {
  const text = passage.text ?? '';
  const sentences = splitSentences(text);
  if (sentences.length === 0) return (passage.heading ?? '').trim();

  const sentenceScore = (sentence: Sentence): number => {
    const field = indexField(text.slice(sentence.start, sentence.end));
    let score = 0;
    for (const token of tokens) {
      if (matchQuality(token, field) > 0) score += HAS_DIGIT.test(token) ? 4 : 2;
    }
    for (const hint of hintTokens) {
      if (!tokens.includes(hint) && matchQuality(hint, field) > 0) score += 1;
    }
    if (contentPhrase && field.joined.includes(contentPhrase)) score += 6;
    return score;
  };

  let bestIndex = 0;
  let bestScore = -1;
  sentences.forEach((sentence, index) => {
    const score = sentenceScore(sentence);
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  });

  // Grow with neighbouring sentences while the excerpt is still short.
  let from = bestIndex;
  let to = bestIndex;
  const sliceLength = () => sentences[to].end - sentences[from].start;
  while (sliceLength() < EXCERPT_TARGET_CHARS) {
    if (to + 1 < sentences.length && sentences[to + 1].end - sentences[from].start <= EXCERPT_MAX_CHARS + 20) {
      to += 1;
    } else if (from - 1 >= 0 && sentences[to].end - sentences[from - 1].start <= EXCERPT_MAX_CHARS + 20) {
      from -= 1;
    } else {
      break;
    }
  }

  let excerpt = text.slice(sentences[from].start, sentences[to].end);
  if (excerpt.length > EXCERPT_MAX_CHARS) {
    const cut = excerpt.lastIndexOf(' ', EXCERPT_MAX_CHARS);
    excerpt = excerpt.slice(0, cut > EXCERPT_MAX_CHARS / 2 ? cut : EXCERPT_MAX_CHARS).trimEnd();
  }
  return excerpt;
}

/* ------------------------------------------------------------------ */
/* Symptom compatibility («أكتر حاجة متوافقة مع أعراضك»)               */
/* ------------------------------------------------------------------ */

/**
 * Symptom concepts recognised in a visitor's description and in each
 * condition's documented symptoms. A concept matches a text when every
 * group has at least one term present (so حرقان alone is not "burning
 * urination", and إفرازات صفرا is the distinctive thick/yellow-green
 * discharge, not just discharge), or when one of its phrases appears.
 *
 * Points-based scoring: each matched symptom earns its base points —
 * distinctive symptoms that point strongly at few conditions (fishy
 * odour 20, palms/soles rash 20, painless sore 19, warts 18) earn far
 * more than generic ones shared by many (fever 4, fatigue 4, itching
 * 5), and body-location matches (genital/anal/oral area) add a small
 * bonus. An inverse-document-frequency factor over the docs' symptom
 * texts further rewards symptoms documented for only one or two
 * conditions over ones documented for half the guide. The condition
 * with the most points is the strongest recommendation. This only
 * ranks possibilities — it never diagnoses; testing confirms.
 */
interface SymptomConcept {
  id: string;
  /** Base points for this symptom; distinctive symptoms earn more. */
  points: number;
  groups?: string[][];
  phrases?: string[];
}

const SYMPTOM_CONCEPTS: SymptomConcept[] = [
  { id: 'burningUrination', points: 10, groups: [['حرقان', 'لسعة', 'burning', 'stinging'], ['بول', 'تبول', 'حمام', 'peeing', 'urination', 'urine', 'urinating']] },
  { id: 'discharge', points: 6, groups: [['إفرازات', 'إفراز', 'افرازات', 'discharge']] },
  { id: 'thickDischarge', points: 16, groups: [['إفرازات', 'افرازات', 'discharge', 'صديد', 'pus'], ['أصفر', 'اصفر', 'صفرا', 'أخضر', 'خضرا', 'سميكة', 'سميك', 'thick', 'yellow', 'green']] },
  { id: 'clearDischarge', points: 11, groups: [['إفرازات', 'افرازات', 'discharge'], ['شفافة', 'شفاف', 'بيضا', 'خفيفة', 'clear', 'white', 'light']] },
  { id: 'fishyOdor', points: 20, phrases: ['ريحة سمكية', 'رائحة سمكية', 'ريحتها وحشة', 'رائحة كريهة', 'fishy'] },
  { id: 'frothyDischarge', points: 18, groups: [['إفرازات', 'افرازات', 'discharge'], ['رغوية', 'رغوة', 'frothy', 'foamy']] },
  { id: 'painlessSore', points: 19, groups: [['قرحة','قرح','قروح','تقرحات','sore','ulcer'],['غير','painless']], phrases: ['قرحة مش بتوجع', 'قرحة ما بتوجعش', 'قرحة غير مؤلمة', 'قرح غير مؤلمة', 'قروح غير مؤلمة', 'تقرحات غير مؤلمة', 'غير مؤلمة', 'غير مؤلم', 'قرحة بدون ألم', 'قرحة من غير وجع', 'painless sore', 'painless ulcer'] },
  { id: 'painfulSore', points: 14, groups: [['قرحة','قرح','قروح','تقرحات','sore','ulcer'],['مؤلمة','مؤلم','بتوجع','painful']], phrases: ['قرحة مؤلمة', 'قرح مؤلمة', 'قروح مؤلمة', 'تقرحات مؤلمة', 'فقاعات مؤلمة', 'قرحة بتوجع', 'painful sore', 'painful ulcer'] },
  { id: 'blisters', points: 15, groups: [['فقاعات', 'فقاعة', 'blisters', 'blister']], phrases: ['حبوب فيها مية', 'حبة فيها مية', 'حبوب صغيرة متجمعة', 'حبة صفرا', 'حبوب صفرا'] },
  { id: 'warts', points: 18, groups: [['سنط', 'ثآليل', 'ثؤلول', 'warts', 'wart']], phrases: ['زوائد جلدية', 'شبه القرنبيط'] },
  { id: 'rash', points: 6, groups: [['طفح', 'rash']] },
  { id: 'palmsSoles', points: 20, phrases: ['كف ايدي', 'كف الإيد', 'كف اليد', 'باطن رجلي', 'باطن القدم', 'باطن الرجل', 'palms and soles', 'palms', 'soles'] },
  { id: 'itching', points: 5, groups: [['حكة', 'هرش', 'itching', 'itch', 'itchy']] },
  { id: 'testicularPain', points: 15, groups: [['خصية', 'خصيتين', 'بضان', 'بضاني', 'بيض', 'testicle', 'testicular'], ['وجع', 'وجعاني', 'وجعان', 'ألم', 'الم', 'تورم', 'ثقل', 'pain', 'swelling', 'swollen']] },
  { id: 'pelvicPain', points: 10, phrases: ['وجع أسفل البطن', 'ألم أسفل البطن', 'وجع في الحوض', 'ألم الحوض', 'pelvic pain', 'lower abdominal pain'] },
  { id: 'rectalPainBleeding', points: 15, groups: [['شرج', 'مستقيم', 'تبرز', 'براز', 'rectal', 'anus', 'bowel'], ['وجع', 'ألم', 'الم', 'نزيف', 'دم', 'حرقان', 'pain', 'bleeding', 'blood']] },
  { id: 'analLump', points: 17, phrases: ['كتلة حوالين الشرج', 'تورم حوالين الشرج', 'كتلة طرية', 'بواسير', 'شرخ شرجي', 'anal lump', 'hemorrhoids', 'haemorrhoids', 'anal fissure'] },
  { id: 'jaundice', points: 16, groups: [['اصفرار', 'jaundice']], phrases: ['اصفرار بياض العين', 'اصفرار العين', 'عندي صفرا', 'الصفرا', 'صفرا في العين', 'yellow eyes'] },
  { id: 'darkUrine', points: 14, phrases: ['بول غامق', 'لون الشاي', 'dark urine'] },
  { id: 'fever', points: 4, groups: [['سخونية', 'حمى', 'fever']] },
  { id: 'soreThroat', points: 7, phrases: ['وجع زور', 'وجع في الزور', 'وجع حلق', 'ألم الحلق', 'sore throat'] },
  { id: 'swollenGlands', points: 12, groups: [['غدد', 'غدة', 'glands', 'lymph'], ['تضخم', 'متضخمة', 'تورم', 'swollen', 'enlarged']] },
  { id: 'mouthSores', points: 12, phrases: ['قرح في الفم', 'قرح الفم', 'قرح صغيرة في الفم', 'mouth sores', 'mouth ulcers'] },
  { id: 'hairLoss', points: 15, phrases: ['تساقط شعر', 'تساقط الشعر', 'hair loss'] },
  { id: 'weightLoss', points: 8, phrases: ['فقدان وزن', 'خسارة وزن', 'weight loss'] },
  { id: 'fatigue', points: 4, groups: [['تعب', 'خمول', 'إرهاق', 'fatigue', 'tired']] },
  { id: 'musclePain', points: 5, phrases: ['وجع عضلات', 'وجع في العضلات', 'وجع مفاصل', 'muscle pain', 'joint pain'] },
  { id: 'nausea', points: 6, groups: [['غثيان', 'nausea']], phrases: ['فقدان شهية', 'فقدان الشهية', 'loss of appetite'] },
  { id: 'bleedingAfterSex', points: 13, phrases: ['نزيف بعد العلاقة', 'نزيف بين الدورات', 'bleeding after sex', 'bleeding between periods'] },
  { id: 'painfulSex', points: 8, phrases: ['وجع مع العلاقة', 'ألم أثناء العلاقة', 'وجع أثناء الجنس', 'painful sex', 'pain during sex'] },
  { id: 'tingling', points: 11, groups: [['تنميل', 'وخز', 'tingling']] },
  { id: 'pustules', points: 14, groups: [['بثور', 'بثرة', 'pustules', 'pustule']], phrases: ['حبوب صديدية', 'انخفاض صغير'] },
  { id: 'genitalArea', points: 3, groups: [['تناسلي', 'تناسلية', 'عانة', 'قضيب', 'مهبل', 'زبي', 'genital', 'penis', 'vagina', 'pubic']] },
  { id: 'analArea', points: 4, groups: [['شرج', 'مستقيم', 'anal', 'rectum']] },
  { id: 'oralArea', points: 4, groups: [['شفايف', 'شفة', 'فم', 'lips', 'lip', 'mouth']] },
];

function conceptMatchesText(concept: SymptomConcept, field: FieldIndex): boolean {
  return conceptMatchStrength(concept, field) > 0;
}

/**
 * How tightly a concept is documented in a text: 1 when its terms sit
 * close together («حرقان خفيف مع التبول»), less when they only co-occur
 * far apart in a long symptom list. Points scale with this strength.
 */
const TERM_TOKEN_CACHE = new Map<string, string>();
function termToken(term: string): string {
  let cached = TERM_TOKEN_CACHE.get(term);
  if (!cached) {
    cached = tokenize(normalizeForSearch(term))[0] ?? term;
    TERM_TOKEN_CACHE.set(term, cached);
  }
  return cached;
}

function conceptMatchStrength(concept: SymptomConcept, field: FieldIndex): number {
  if (concept.phrases?.some((phrase) => field.joined.includes(tokenize(normalizeForSearch(phrase)).join(' ')))) {
    return 1;
  }
  if (!concept.groups) return 0;
  const positionsByGroup = concept.groups.map((group) => {
    const positions: { pos: number; quality: number }[] = [];
    field.tokens.forEach((token, index) => {
      const quality = Math.max(
        0,
        ...group.map((term) => tokenMatchQuality(termToken(term), token)),
      );
      if (quality > 0) positions.push({ pos: index, quality });
    });
    return positions;
  });
  if (positionsByGroup.some((positions) => positions.length === 0)) return 0;
  if (positionsByGroup.length === 1) {
    return Math.max(...positionsByGroup[0].map((e) => e.quality));
  }
  let bestStrength = 0;
  for (const first of positionsByGroup[0]) {
    let low = first.pos;
    let high = first.pos;
    const qualities = [first.quality];
    for (const positions of positionsByGroup.slice(1)) {
      const nearest = positions.reduce((best, entry) =>
        Math.abs(entry.pos - first.pos) < Math.abs(best.pos - first.pos)
          ? entry
          : best,
      );
      low = Math.min(low, nearest.pos);
      high = Math.max(high, nearest.pos);
      qualities.push(nearest.quality);
    }
    const span = high - low;
    const spanFactor = span <= 5 ? 1 : span <= 10 ? 0.8 : 0; // far co-occurrence in a long list is not this symptom
    // Exact wording («إفرازات شفافة خفيفة») earns full points;
    // approximate forms («إفراز خفيف شفاف») earn slightly fewer.
    const qualityFactor =
      qualities.reduce((sum, q) => sum + q, 0) / qualities.length;
    bestStrength = Math.max(bestStrength, spanFactor * qualityFactor);
  }
  return bestStrength;
}

interface SymptomRanking {
  /** Concept ids present in the query. */
  queryConcepts: string[];
  /** Per-doc matched concepts + compatibility score. */
  byDocId: Map<string, { matched: string[]; points: { id: string; value: number }[]; score: number }>;
}

function rankSymptoms(docs: AssistantDoc[], query: string): SymptomRanking {
  const queryField = indexField(query);
  const negated = /(ماعنديش|ما عنديش|مش عندي|معنديش|لا يوجد|بدون|مش حاسس|ما فيش|مفيش|no |not |without )/.test(normalizeForSearch(query));
  const negatedTerms = new Set<string>();
  if (negated) {
    const n = normalizeForSearch(query);
    for (const m of n.matchAll(/(?:ماعنديش|ما عنديش|مش عندي|معنديش|لا يوجد|بدون|مش حاسس|ما فيش|مفيش|no|not|without)\s+(\S+(?:\s+\S+)?)/g)) {
      tokenize(m[1]).forEach((t)=>negatedTerms.add(t));
    }
  }
  const queryConcepts = SYMPTOM_CONCEPTS.filter((c) => conceptMatchesText(c, queryField))
    .filter((c) => {
      if (!negatedTerms.size) return true;
      const terms = [...(c.groups?.flat() ?? []), ...(c.phrases ?? [])].map((t)=>termToken(t));
      return !terms.some((t)=>negatedTerms.has(t));
    });
  const byDocId = new Map<string, { matched: string[]; points: { id: string; value: number }[]; score: number }>();
  if (queryConcepts.length === 0) return { queryConcepts: [], byDocId };

  const symptomDocs = docs.filter((doc) => doc.symptoms);
  // Document frequency per concept across documented symptom texts.
  const df = new Map<string, number>();
  const docConcepts = new Map<string, Map<string, number>>();
  for (const doc of symptomDocs) {
    const field = indexField(doc.symptoms);
    const present = new Map<string, number>();
    for (const concept of SYMPTOM_CONCEPTS) {
      const strength = conceptMatchStrength(concept, field);
      if (strength > 0) {
        present.set(concept.id, strength);
        df.set(concept.id, (df.get(concept.id) ?? 0) + 1);
      }
    }
    docConcepts.set(doc.id, present);
  }

  const total = Math.max(symptomDocs.length, 1);
  const hasBlisters = queryConcepts.some((c) => c.id === 'blisters');
  for (const doc of symptomDocs) {
    // Herpes is only suggested for clustered blisters («حبوب صغيرة
    // متجمعة فيها مية»); generic حكة/حرقان/وجع/إفرازات must not rank it.
    if ((doc.id === 'genital-herpes' || doc.id === 'herpes') && !hasBlisters) continue;
    const present = docConcepts.get(doc.id) ?? new Map<string, number>();
    const scored = queryConcepts
      .filter((concept) => present.has(concept.id))
      .map((concept) => {
        // Rare-in-the-guide symptoms earn bonus points over ones
        // documented everywhere: +0..~60% by inverse document frequency.
        const idfBonus = 1 + 0.35 * Math.log((total + 1) / ((df.get(concept.id) ?? 0) + 1));
        return { id: concept.id, value: Math.round(concept.points * idfBonus * (present.get(concept.id) ?? 1)) };
      })
      .sort((a, b) => b.value - a.value);
    if (scored.length === 0) continue;
    // Total points = sum of matched symptom points. Agreement across
    // several symptoms accumulates, while one distinctive symptom
    // (20 points) still beats several generic ones (4-6 each).
    const score = scored.reduce((sum, entry) => sum + entry.value, 0);
    byDocId.set(doc.id, {
      matched: scored.map((e) => e.id),
      points: scored,
      score,
    });
  }
  return { queryConcepts: queryConcepts.map((c) => c.id), byDocId };
}

/* ------------------------------------------------------------------ */
/* Main entry point                                                    */
/* ------------------------------------------------------------------ */

interface ScoredDoc {
  hit: AssistantHit;
  coverage: number;
  strongMatch: boolean;
  synonymMatch: boolean;
  index: number;
}

const REJECTION_PHRASES = [
  'مش دي', 'مش ده', 'مش ديه', 'لا مش', 'لأ مش', 'مش هي', 'مش هو',
  'not that', 'not this', 'nope', 'pas ça', 'no es eso', 'das nicht',
  'o değil', 'si hiyo',
].map(normalizeForSearch);
const REJECTION_EXACT = new Set(
  ['لا', 'لأ', 'no', 'non', 'nein', 'hayır', 'hayir', 'hapana', 'نہیں', 'नहीं']
    .map(normalizeForSearch),
);

/**
 * True when a short follow-up rejects the previous suggestion («لا»,
 * «مش دي», "not that"). Longer messages that merely contain «لا» as part
 * of a sentence are not rejections.
 */
export function isRejectionQuery(query: string): boolean {
  const normalized = normalizeForSearch(query).trim();
  if (!normalized) return false;
  if (REJECTION_EXACT.has(normalized)) return true;
  // «لا، عندي حرقان في البول» — rejection followed by more details.
  if (/^(لا|مش دي|مش ده|not that|nope)(?:[\s،,.!؟?]|$)/.test(normalized)) return true;
  const tokens = tokenize(normalized);
  return (
    tokens.length <= 4 &&
    REJECTION_PHRASES.some((phrase) => normalized.includes(phrase))
  );
}

/* ------------------------------------------------------------------ */
/* «يعني إيه؟ / مش فاهم» — explain-more follow-ups                     */
/* ------------------------------------------------------------------ */

const CONFUSION_PHRASES = [
  'يعني ايه', 'يعني إيه', 'مش فاهم', 'مش فاهمة', 'مش فاهمه', 'مفهمتش', 'ما فهمتش',
  'بسطهالي','بسّطهالي','اشرح', 'اشرحلي', 'اشرح لي', 'وضح', 'وضحلي', 'بسطها', 'ببساطة',
  "don't understand", 'do not understand', 'what do you mean', 'explain',
  'je ne comprends pas', 'explique', 'no entiendo', 'explica',
  'verstehe nicht', 'erkläre', 'anlamadım', 'anlamadim', 'açıkla', 'acikla',
  'sielewi', 'eleza', 'سمجھ نہیں', 'وضاحت', 'समझ नहीं', 'समझाइए', '不明白', '解释',
].map(normalizeForSearch);

const QUESTION_WORDS = new Set(
  [
    'ايه', 'إيه', 'ازاي', 'إزاي', 'ليه', 'امتى', 'إمتى', 'فين', 'هل', 'ماذا', 'كيف',
    'لماذا', 'متى', 'أين', 'كام', 'بكام',
    'what', 'how', 'when', 'where', 'why', 'who', 'which',
    'quoi', 'comment', 'quand', 'où', 'pourquoi', 'qui',
    'qué', 'cómo', 'cuándo', 'dónde', 'por', 'quién',
    'was', 'wie', 'wann', 'wo', 'warum', 'wer',
    'ne', 'nasıl', 'nasil', 'nerede', 'neden', 'kim', 'hangi',
    'nini', 'vipi', 'lini', 'wapi', 'nani',
    'کیا', 'کیسے', 'کب', 'کہاں', 'کیوں', 'کون',
    'क्या', 'कैसे', 'कब', 'कहाँ', 'कहां', 'क्यों', 'कौन',
    '什么', '怎么', '为什么', '哪里', '什么时候',
  ].map(normalizeForSearch),
);

/**
 * True when the user signals confusion or asks a bare question word
 * («يعني إيه؟», «مش فاهم», «ازاي؟», "explain") — i.e. they want the
 * previous answer explained more simply, rather than a new topic.
 * A full question with content («إيه هو PrEP؟») is NOT an explain
 * follow-up; it gets a normal answer (with an explain offer appended).
 */
export function isExplainQuery(query: string): boolean {
  const normalized = normalizeForSearch(query).trim();
  if (!normalized) return false;
  const tokens = tokenize(normalized);
  if (CONFUSION_PHRASES.some((phrase) => normalized.includes(phrase))) {
    // «اشرحلي إيه هو PrEP» carries a topic; only treat as follow-up
    // when little content remains beyond the confusion phrase itself.
    return tokens.length <= 4;
  }
  if (tokens.length === 0 || tokens.length > 3) return false;
  return tokens.some((token) => QUESTION_WORDS.has(token)) && queryTokens(query).length === 0;
}

/** Shorter, simpler re-explanation: first sentence(s) of an excerpt. */
export function simplifyExcerpt(text: string, maxChars = 200): string {
  const sentences = splitSentences(text);
  if (sentences.length === 0) return text.trim();
  let end = sentences[0].end;
  if (end - sentences[0].start < 90 && sentences[1]) {
    end = sentences[1].end;
  }
  let simple = text.slice(sentences[0].start, end).trim();
  if (simple.length > maxChars) {
    const cut = simple.lastIndexOf(' ', maxChars);
    simple = `${simple.slice(0, cut > maxChars / 2 ? cut : maxChars).trimEnd()}…`;
  }
  return simple;
}


// Greetings are detected BEFORE opener/stopword stripping, so
// «صباح الخير» is recognised even though صباح/الخير would otherwise be
// treated as filler. A greeting followed by a question answers the
// question and flags greeting so the UI can greet back first.
const GREETING_PHRASES: { kind: 'morning' | 'evening' | 'general'; phrases: string[] }[] = [
  { kind: 'morning', phrases: ['صباح الخير', 'صباح النور', 'صباحو', 'sabah el kheir', 'sabah alkhair', 'good morning', 'bonjour', 'buenos días', 'buenos dias', 'guten morgen', 'günaydın', 'gunaydin', 'habari za asubuhi', 'صبح بخیر', 'सुप्रभात', '早上好'] },
  { kind: 'evening', phrases: ['مساء الخير', 'مساء النور', 'good evening', 'bonsoir', 'buenas tardes', 'guten abend', 'iyi akşamlar', 'iyi aksamlar', 'habari za jioni', 'شام بخیر', 'शुभ संध्या', '晚上好'] },
  { kind: 'general', phrases: ['السلام عليكم', 'سلام عليكم', 'اهلا وسهلا', 'أهلا وسهلا', 'اهلا', 'أهلا', 'مرحبا', 'هلا', 'الووو', 'الوو', 'الو', 'hello', 'hi there', 'hey there', 'salut', 'hola', 'hallo', 'merhaba', 'selam', 'habari', 'jambo', 'السلام علیکم', 'नमस्ते', '你好'] },
];
export function detectGreeting(query: string): { kind: 'morning' | 'evening' | 'general'; rest: string } | null {
  const normalized = normalizeForSearch(query).trim();
  if (!normalized) return null;
  for (const group of GREETING_PHRASES) {
    for (const phrase of group.phrases) {
      const p = normalizeForSearch(phrase);
      if (normalized === p) return { kind: group.kind, rest: '' };
      if (normalized.startsWith(p) && /[\s،,.!؟?؟]/.test(normalized[p.length] ?? ' ')) {
        return { kind: group.kind, rest: normalized.slice(p.length).replace(/^[\s،,.!؟?؟]+/, '').trim() };
      }
    }
  }
  return null;
}
export function isGreetingQuery(query: string): boolean {
  const g = detectGreeting(query);
  return Boolean(g && !g.rest);
}

const FEAR_PHRASES = ['خايف','خايفة','خايفه','قلقان','قلقانة','مرعوب','مرعوبة','متوتر','متوترة','بخاف','خوف','قلق','afraid','scared','worried','anxious','terrified','peur','inquiet','miedo','preocupado','angst','sorge','korkuyorum','endişe','endise','naogopa','wasiwasi','ڈر','فکر','डर','चिंता','害怕','担心'].map(normalizeForSearch);
export function isFearfulQuery(query: string): boolean {
  const n = normalizeForSearch(query);
  return FEAR_PHRASES.some((p) => n.includes(p));
}

const THANKS_PHRASES = ['شكرا','شكراً','متشكر','متشكرة','تسلم','تسلمي','ربنا يخليك','thank','thanks','merci','gracias','danke','teşekkür','tesekkur','asante','شکریہ','धन्यवाद','谢谢'].map(normalizeForSearch);
const APOLOGY_PHRASES = ['اسف','آسف','اسفة','معلش','معليش','حقك عليا','sorry','pardon','perdón','perdon','entschuldigung','özür','ozur','samahani','معذرت','माफ़','माफ','对不起'].map(normalizeForSearch);
export function politeKind(query: string): 'thanks'|'apology'|undefined {
  const n = normalizeForSearch(query).trim();
  const tokens = tokenize(n);
  if (tokens.length===0 || tokens.length>5) return undefined;
  if (THANKS_PHRASES.some(p=>n.includes(p))) return 'thanks';
  if (APOLOGY_PHRASES.some(p=>n.includes(p))) return 'apology';
  return undefined;
}
const CRISIS: { kind: 'self-harm'|'violence'|'assault'; phrases: string[] }[] = [
  { kind: 'self-harm', phrases: ['انتحار','أقتل نفسي','اقتل نفسي','أذي نفسي','اذي نفسي','أؤذي نفسي','عايز أموت','عايزة أموت','مش عايز أعيش','بدي أموت','ما بدي أعيش','عايز اموت','3ayez amoot','mesh 3ayez a3eesh','suicide','kill myself','hurt myself','self harm','self-harm'] },
  { kind: 'assault', phrases: ['اعتداء جنسي','اغتصاب','اتعرضت لاعتداء','sexual assault','raped','rape'] },
  { kind: 'violence', phrases: ['ضربني','بيضربني','عنف منزلي','عنف أسري','بيهددني','يضربني','زوجي يضربني','domestic violence','hits me','beating me'] },
];
export function detectCrisis(query: string): 'self-harm'|'violence'|'assault'|undefined {
  const n = normalizeForSearch(query);
  for (const c of CRISIS) if (c.phrases.some((p)=>n.includes(normalizeForSearch(p)))) return c.kind;
  return undefined;
}
export function parseTimeContext(query: string): { days: number } | undefined {
  const n = normalizeForSearch(query);
  const num = n.match(/(\d+)\s*(يوم|أيام|ايام|days?|jours?|días?|dias?|tage?|gün|gun|siku)/);
  if (num) return { days: Number(num[1]) };
  if (/(امبارح|أمس|امس|yesterday|hier|ayer|gestern|dün|dun|jana)/.test(n)) return { days: 1 };
  if (/(النهاردة|النهارده|اليوم|today|aujourd|hoy|heute|bugün|bugun|leo)/.test(n)) return { days: 0 };
  if (/(من شهر|قبل شهر|شهر فات|a month ago|last month)/.test(n)) return { days: 30 };
  if (/(من أسبوع|من اسبوع|أسبوع فات|اسبوع فات|a week ago|last week)/.test(n)) return { days: 7 };
  if (/(من يومين|يومين فاتوا|two days ago)/.test(n)) return { days: 2 };
  return undefined;
}
export function askSiteAssistant(
  docs: AssistantDoc[],
  query: string,
  options?: AssistantOptions,
): AssistantAnswer {
  const crisis = detectCrisis(query);
  if (crisis) return { urgent: true, hits: [], confident: true, crisis };
  const timeContext = parseTimeContext(query);
  const urgent = isUrgentQuery(query) || Boolean(timeContext && timeContext.days <= 3 && /(بدون واقي|من غير واقي|تعرض|كاندوم|unprotected|condom)/.test(normalizeForSearch(query)));
  const fearful = isFearfulQuery(query);
  const greetingInfo = detectGreeting(query);
  const effectiveQuery = greetingInfo?.rest ? greetingInfo.rest : query;
  let tokens = [...new Set(queryTokens(effectiveQuery))];
  // Last-topic memory: bare follow-ups («وعلاجه إيه؟», "and its treatment?")
  // inherit the previous topic title as context.
  const lastDoc = options?.lastTopicId ? docs.find((d) => d.id === options.lastTopicId) : undefined;
  const followUp = Boolean(lastDoc) && tokens.length <= 4;
  if (followUp && lastDoc) {
    tokens = [...new Set([...tokens, ...queryTokens(lastDoc.title)])];
  }
  const excluded = new Set(options?.excludeDocIds ?? []);
  const availableDocs = excluded.size
    ? docs.filter((doc) => !excluded.has(doc.id))
    : docs;
  if (greetingInfo && !greetingInfo.rest) return { urgent: false, hits: [], confident: true, greeting: true, greetingKind: greetingInfo.kind, fearful };
  const polite = politeKind(effectiveQuery);
  if (polite && tokens.length <= 2) return { urgent: false, hits: [], confident: true, polite };
  if (tokens.length === 0 || availableDocs.length === 0) {
    return { urgent, hits: [], confident: false, fearful, greeting: Boolean(greetingInfo), greetingKind: greetingInfo?.kind, clarifying: clarifyingOptions(availableDocs, []) };
  }
  const predefined = options?.predefinedReplies?.length
    ? matchPredefinedReply(options.predefinedReplies, effectiveQuery, excluded)
    : null;
  if (predefined?.exact) {
    const doc = availableDocs.find((d) => d.id === predefined.reply.docId);
    if (doc) {
      return {
        urgent,
        confident: true,
        fearful,
        timeContext,
        greeting: Boolean(greetingInfo),
        greetingKind: greetingInfo?.kind,
        topicId: doc.id,
        hits: [
          {
            doc,
            excerpt: predefined.reply.answer,
            heading: predefined.reply.heading,
            score: 100,
          },
        ],
      };
    }
  }
  const contentPhrase = tokens.length >= 2 ? tokens.join(' ') : '';
  const synonyms = matchSynonyms(tokens, normalizeForSearch(effectiveQuery));
  const symptomRanking = rankSymptoms(availableDocs, effectiveQuery);

  const scored: ScoredDoc[] = [];

  availableDocs.forEach((doc, index) => {
    const titleField = indexField(doc.title);
    const keywordsField = indexField(doc.keywords);
    const categoryField = indexField(doc.category);
    const passages = doc.passages ?? [];
    const headingFields = passages.map((p) => indexField(p.heading));
    const passageFields = passages.map((p) => indexField(p.text));
    // Synonym targets may name a parent page (e.g. 'prevention') whose
    // content is indexed as sub-docs ('prevention-pep', 'prevention-prep').
    const synonymKeys = [...synonyms.boostByTarget.keys()].filter(
      (key) => doc.id === key || doc.id.startsWith(`${key}-`),
    );
    const hintTokens = new Set<string>();
    synonymKeys.forEach((key) =>
      synonyms.hintTokensByTarget.get(key)?.forEach((hint) => hintTokens.add(hint)),
    );

    // Per-token best-field score.
    let tokenScore = 0;
    let matchedTokens = 0;
    let titleOrKeywordMatch = false;
    for (const token of tokens) {
      const titleQuality = matchQuality(token, titleField);
      const keywordsQuality = matchQuality(token, keywordsField);
      if (titleQuality > 0 || keywordsQuality > 0) titleOrKeywordMatch = true;
      const best = Math.max(
        titleQuality * FIELD_WEIGHTS.title,
        keywordsQuality * FIELD_WEIGHTS.keywords,
        Math.max(0, ...headingFields.map((f) => matchQuality(token, f))) * FIELD_WEIGHTS.heading,
        matchQuality(token, categoryField) * FIELD_WEIGHTS.category,
        Math.max(0, ...passageFields.map((f) => matchQuality(token, f))) * FIELD_WEIGHTS.passage,
      );
      tokenScore += best;
      if (best > 0) matchedTokens += 1;
    }
    const coverage = matchedTokens / tokens.length;

    // Phrase boosts (content phrase = query minus stopwords).
    let phraseScore = 0;
    let phraseMatch = false;
    if (contentPhrase) {
      if (titleField.joined.includes(contentPhrase)) phraseScore += PHRASE_BOOSTS.title;
      else if (keywordsField.joined.includes(contentPhrase)) phraseScore += PHRASE_BOOSTS.keywords;
      else if (headingFields.some((f) => f.joined.includes(contentPhrase))) phraseScore += PHRASE_BOOSTS.heading;
      else if (categoryField.joined.includes(contentPhrase)) phraseScore += PHRASE_BOOSTS.category;
      else if (passageFields.some((f) => f.joined.includes(contentPhrase))) phraseScore += PHRASE_BOOSTS.passage;
      phraseMatch = phraseScore > 0;
    } else if (titleField.joined === tokens[0]) {
      // Single-token query that is exactly the doc title.
      phraseScore += 10;
      phraseMatch = true;
    }

    // Best passage: heading/text token matches, phrase, and synonym hints
    // (so a synonym-only hit like سنط still excerpts the HPV passage).
    let bestPassageIndex = -1;
    let bestPassageScore = -1;
    let bestPassageMatchedTokens = 0;
    passages.forEach((_, passageIndex) => {
      const headingField = headingFields[passageIndex];
      const passageField = passageFields[passageIndex];
      let passageScore = 0;
      let matchedInText = 0;
      for (const token of tokens) {
        if (matchQuality(token, headingField) > 0) passageScore += 3;
        if (matchQuality(token, passageField) > 0) {
          passageScore += 2;
          matchedInText += 1;
        }
      }
      for (const hint of hintTokens) {
        if (tokens.includes(hint)) continue;
        if (matchQuality(hint, headingField) > 0) passageScore += 1;
        if (matchQuality(hint, passageField) > 0) passageScore += 1.5;
      }
      if (contentPhrase) {
        if (headingField.joined.includes(contentPhrase)) passageScore += 6;
        else if (passageField.joined.includes(contentPhrase)) passageScore += 6;
      }
      // Symptom descriptions should excerpt the documented-symptoms
      // passage («شكله إيه وبيتحس إزاي؟» / "Possible symptoms").
      if (
        (symptomRanking.queryConcepts.length > 0 || tokens.some((t) => ['حبوب','حبة','حباية','حكة','هرش','وجع','حرقان','قرحة','طفح'].includes(t))) &&
        /شكله|أعراض|symptom|signs|looks and feels|sintoma|síntoma|symptôm|belirti|dalili/.test(
          passages[passageIndex].heading ?? '',
        )
      ) {
        passageScore += 4;
      }
      if (passageScore > bestPassageScore) {
        bestPassageScore = passageScore;
        bestPassageIndex = passageIndex;
        bestPassageMatchedTokens = matchedInText;
      }
    });

    const coherence = Math.min(COHERENCE_CAP, bestPassageMatchedTokens * COHERENCE_PER_TOKEN);
    const coverageMultiplier = 0.55 + 0.45 * coverage;
    const rawSynonymBoost = Math.max(
      0,
      ...synonymKeys.map((key) => synonyms.boostByTarget.get(key) ?? 0),
    );
    // A parent-page synonym boost should not lift every sub-doc equally:
    // full boost only when a hint term is in this doc's title/keywords.
    const hintInTitleOrKeywords = [...hintTokens].some(
      (hint) =>
        matchQuality(hint, titleField) > 0 ||
        matchQuality(hint, keywordsField) > 0,
    );
    const synonymBoost =
      rawSynonymBoost > 0 &&
      !synonymKeys.includes(doc.id) &&
      !hintInTitleOrKeywords
        ? rawSynonymBoost * 0.25
        : rawSynonymBoost;
    const symptomMatch = symptomRanking.byDocId.get(doc.id);
    // Symptom points count double in the overall ranking, so the
    // condition with the most points is the strongest recommendation
    // even when generic text matching slightly favours another doc.
    const explicitHerpes = tokens.some((t) => ['هربس','الهربس','هيربس','الهيربس','herpes','hsv'].includes(t));
    const herpesDemotion =
      (doc.id === 'genital-herpes' || doc.id === 'herpes') &&
      (symptomRanking.queryConcepts.length > 0 || tokens.some((t) => ['حبوب','حبة','حباية','حكة','هرش','وجع','حرقان','قرحة','طفح'].includes(t))) &&
      !symptomRanking.queryConcepts.includes('blisters') &&
      !explicitHerpes
        ? 0.4
        : 1;
    const score = (
      (tokenScore + phraseScore + coherence) * coverageMultiplier +
      synonymBoost +
      (symptomMatch?.score ?? 0) * 2 +
      (followUp && lastDoc && doc.id === lastDoc.id ? 12 : 0) +
      (urgent && /(pep|urgent)/.test(doc.id) ? 30 : 0)) * herpesDemotion;

    if (score < HIT_SCORE_FLOOR) return;

    const bestPassage = bestPassageIndex >= 0 ? passages[bestPassageIndex] : undefined;
    const excerpt = bestPassage
      ? buildExcerpt(bestPassage, tokens, contentPhrase, hintTokens)
      : doc.title;
    scored.push({
      hit: {
        doc,
        excerpt: excerpt || doc.title,
        heading: bestPassage?.heading,
        score: Math.round(score * 100) / 100,
        matchedSymptoms: symptomMatch?.matched,
        symptomScore: symptomMatch?.score,
        symptomPoints: symptomMatch?.points.map((e) => ({
          id: e.id,
          points: e.value,
        })),
      },
      coverage,
      strongMatch: titleOrKeywordMatch || phraseMatch || synonymBoost > 0,
      synonymMatch: synonymBoost > 0,
      index,
    });
  });

  // Dedupe by doc id (keep the highest score), sort, cap at MAX_HITS.
  const byId = new Map<string, ScoredDoc>();
  for (const entry of scored) {
    const existing = byId.get(entry.hit.doc.id);
    if (!existing || entry.hit.score > existing.hit.score) byId.set(entry.hit.doc.id, entry);
  }
  const ranked = [...byId.values()].sort(
    (a, b) => b.hit.score - a.hit.score || b.coverage - a.coverage || a.index - b.index,
  );
  const top = ranked[0];
  const confident = Boolean(
    top &&
      top.hit.score >= CONFIDENT_SCORE &&
      (top.coverage >= 0.5 ||
        (top.hit.score >= 20 && top.coverage >= 0.34) ||
        (top.strongMatch && top.coverage >= 0.34) ||
        (top.synonymMatch && tokens.length <= 2) ||
        // A strong synonym hit (e.g. dialect symptom phrasing whose words
        // never appear verbatim in the docs) is confident on its own.
        (top.synonymMatch && top.hit.score >= 20) ||
        // A strong symptom-compatibility match (several agreeing
        // symptoms, or one highly distinctive one) is confident.
        (top.hit.symptomScore ?? 0) >= 18),
  );

  const hits = ranked.slice(0, MAX_HITS).map((entry) => entry.hit);
  if (predefined && !predefined.exact) {
    const sameDoc = hits.find((hit) => hit.doc.id === predefined.reply.docId);
    if (sameDoc && confident) {
      // Keyword-matched predefined reply: use its precise passage excerpt.
      sameDoc.excerpt = predefined.reply.answer;
      sameDoc.heading = predefined.reply.heading ?? sameDoc.heading;
    } else if (!confident && predefined.coverage >= 0.75) {
      const doc = availableDocs.find((d) => d.id === predefined.reply.docId);
      if (doc) {
        return {
          urgent,
          confident: true,
          fearful,
          timeContext,
          greeting: Boolean(greetingInfo),
          greetingKind: greetingInfo?.kind,
          topicId: doc.id,
          hits: [
            {
              doc,
              excerpt: predefined.reply.answer,
              heading: predefined.reply.heading,
              score: Math.round(predefined.coverage * 100),
            },
            ...hits.filter((hit) => hit.doc.id !== doc.id),
          ].slice(0, MAX_HITS),
        };
      }
    }
  }
  return {
    urgent,
    hits,
    confident,
    fearful,
    timeContext,
    multiTopic: confident && hits.length > 1 && hits[1].score >= 18,
    greeting: Boolean(greetingInfo),
    greetingKind: greetingInfo?.kind,
    topicId: confident ? hits[0]?.doc.id : options?.lastTopicId,
    clarifying: confident ? undefined : clarifyingOptions(availableDocs, hits),
  };
}

function clarifyingOptions(docs: AssistantDoc[], hits: AssistantHit[]) {
  const seen = new Set<string>();
  const options: { docId: string; title: string; question: string }[] = [];
  const push = (doc?: AssistantDoc) => {
    if (!doc || seen.has(doc.id) || options.length >= 3) return;
    seen.add(doc.id);
    options.push({ docId: doc.id, title: doc.title, question: doc.title });
  };
  hits.forEach((h) => push(h.doc));
  ['testing', 'prevention-pep', 'prevention-prep', 'services', 'hiv'].forEach((id) =>
    push(docs.find((d) => d.id === id) ?? docs.find((d) => d.id.startsWith(`${id}-`))),
  );
  docs.slice(0, 8).forEach(push);
  return options;
}
