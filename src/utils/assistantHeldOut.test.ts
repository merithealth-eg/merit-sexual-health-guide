import { describe, expect, it } from 'vitest';
import { askSiteAssistant, detectGreeting, detectCrisis, parseTimeContext } from './siteAssistant';
import { buildAssistantDocs } from '../components/assistant/buildAssistantDocs';
import { loadContent } from '../i18n/content';
import { newsForLanguage } from '../pages/NewsPage';
import { stripPersonalData } from './assistantLog';
import { buildPredefinedReplies, classifyDialect, replyTokens } from './predefinedReplies';
import { loadAssistantLanguagePack } from '../data/assistantDialects';

// Held-out realistic questions: phrasings NOT used in generation templates.
const TOPICS: [string, string][] = [
  ['hiv', 'فيروس نقص المناعة'], ['syphilis', 'الزهري'], ['gonorrhea', 'السيلان'],
  ['chlamydia', 'الكلاميديا'], ['hpv', 'فيروس الورم الحليمي'], ['herpes', 'الهربس'],
  ['genital-herpes', 'الهربس التناسلي'], ['hbv', 'التهاب الكبد بي'], ['hcv', 'التهاب الكبد سي'],
  ['hav', 'التهاب الكبد ايه'], ['mpox', 'جدري القرود'], ['trich', 'الترايكوموناس'],
  ['lgv', 'الورم الحبيبي اللمفي'], ['chancroid', 'القرحة اللينة'], ['mgen', 'الميكوبلازما'],
  ['testing', 'فحص HIV'], ['services', 'خدمات ميريت'], ['urgent', 'الطوارئ'],
  ['prevention-prep', 'PrEP'], ['prevention-pep', 'PEP'],
  ['contraception-choices', 'وسائل منع الحمل'], ['female-genital-mutilation', 'الختان'],
  ['menstrual-cycle-mood', 'الدورة الشهرية والمزاج'], ['beauty-standards', 'معايير الجمال'],
  ['hormones-transgender', 'الهرمونات والترانسجندر'],
];
// Realistic held-out phrasings, deliberately distinct from every
// generation template in src/data/assistantDialects/*.ts (asserted below
// against the actual generated predefined questions).
const PHRASINGS = [
  (t: string) => `ممكن تديني فكرة سريعة عن ${t} قبل ما أقرأ المقال؟`,
  (t: string) => `أنا محتار في موضوع ${t}، تبدأ معايا منين؟`,
  (t: string) => `سمعت ناس بتتكلم عن ${t} وعايز المعلومة الصح`,
  (t: string) => `لو هشرح ${t} لحد قريب مني، أركز على إيه؟`,
  (t: string) => `إيه الحاجات اللي لازم آخد بالي منها في ${t}؟`,
  (t: string) => `صباح النور، كنت عايز أسأل بخصوص ${t}`,
  (t: string) => `أنا قلقان شوية، طمني وفهمني ${t}`,
  (t: string) => `من الآخر، ${t} يهمني في إيه؟`,
];

describe('assistant held-out realistic questions (200)', () => {
  it('answers >=70% of 200 held-out questions with expected topic in top 3', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    // Separation guarantee: no held-out question is a generated
    // predefined question (exact normalized key), so the score below
    // measures generalization, not template memorization.
    const generated = buildPredefinedReplies(docs, 'ar', await loadAssistantLanguagePack('ar'));
    const generatedKeys = new Set(generated.map((r) => r.questionKey));
    for (const [, name] of TOPICS) for (const phrase of PHRASINGS) {
      expect(generatedKeys.has(replyTokens(phrase(name)).join(' ')), phrase(name)).toBe(false);
    }
    // Ali's case: short reassurance (fearful flag -> UI line) then PrEP.
    const prep = askSiteAssistant(docs, 'أنا خايف، كلمني عن PrEP');
    expect(prep.fearful).toBe(true);
    expect(prep.hits[0]?.doc.id).toBe('prevention-prep');
    expect(prep.hits[0]?.excerpt).toMatch(/PrEP|الوقاية قبل التعرض/);
    let ok = 0; const failures: string[] = [];
    for (const [id, name] of TOPICS) for (const phrase of PHRASINGS) {
      const q = phrase(name);
      const a = askSiteAssistant(docs, q);
      const hit = a.hits.some((h) => h.doc.id === id || h.doc.id.startsWith(`${id}-`));
      if (hit) ok += 1; else failures.push(`${q} -> ${a.hits.map((h) => h.doc.id).join(',') || 'none'}`);
    }
    console.log(`held-out success: ${ok}/200 = ${(ok / 2).toFixed(1)}%`);
    console.log('held-out failures:', failures.slice(0, 30));
    expect(ok).toBeGreaterThanOrEqual(140);
  }, 120000);

  it('greeting, crisis, time, negation, multi-topic, memory, fuzzy, PII strip', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    expect(detectGreeting('صباح الخير')?.kind).toBe('morning');
    const gq = askSiteAssistant(docs, 'صباح الخير، إيه هو الزهري؟');
    expect(gq.greeting).toBe(true); expect(gq.hits[0]?.doc.id).toBe('syphilis');
    expect(detectCrisis('عايز أقتل نفسي')).toBe('self-harm');
    expect(askSiteAssistant(docs, 'عايز أقتل نفسي').hits).toHaveLength(0);
    expect(parseTimeContext('حصل امبارح')?.days).toBe(1);
    expect(parseTimeContext('من 3 أيام')?.days).toBe(3);
    expect(parseTimeContext('من شهر')?.days).toBe(30);
    const neg = askSiteAssistant(docs, 'ماعنديش حرقان، عندي إفرازات صفرا سميكة');
    expect(neg.hits[0]?.matchedSymptoms ?? []).not.toContain('burningUrination');
    const multi = askSiteAssistant(docs, 'كلمني عن الزهري والسيلان');
    expect(multi.hits.map((h) => h.doc.id)).toContain('syphilis');
    expect(multi.hits.map((h) => h.doc.id)).toContain('gonorrhea');
    const mem = askSiteAssistant(docs, 'وعلاجه إيه؟', { lastTopicId: 'syphilis' });
    expect(mem.hits[0]?.doc.id).toBe('syphilis');
    const fuzzy = askSiteAssistant(docs, 'إيه علاج الزهريي؟');
    expect(fuzzy.hits.map((h) => h.doc.id)).toContain('syphilis');
    const clar = askSiteAssistant(docs, 'زززز قققق');
    expect(clar.confident).toBe(false); expect((clar.clarifying?.length ?? 0)).toBeGreaterThan(0);
    expect(stripPersonalData('رقمي 01012345678 وإيميلي a@b.com وحسابي @ali_123')).not.toMatch(/01012345678|a@b\.com|ali_123/);
  });
  it('PEP/emergency gate: any error blocks merge', async () => {
    const bundle = await loadContent('ar');
    const docs = buildAssistantDocs(bundle, newsForLanguage('ar').articles, (_k, ar) => ar);
    const emergencies = [
      "الكاندوم اتقطع امبارح",
      "الكندوم اتخرم وأنا مع شريكي",
      "مارست بدون واقي من يومين",
      "حصل تعرض محتمل النهاردة",
      "عايز PEP دلوقتي",
      "الواقي وقع مني امبارح",
      "عملت علاقة من غير كاندوم امبارح",
      "محتاج بيب بعد العلاقة بسرعة",
      "انقطع الواقي مبارح",
      "صار جماع بلا واقي",
      "بدي PEP بسرعة",
      "تعرضت لخطر مبارح بالليل",
      "الكندوم تمزق معي",
      "ما استعملنا واقي أبداً",
      "انقطع الكندوم أمس",
      "صارت علاقة بدون حماية",
      "أبغى PEP الحين",
      "تعرضت للخطر البارحة",
      "الواقي انزلق مني",
      "جامعت بدون واقي",
      "انشك الكندوم البارحة",
      "صارت علاقة بلا واقي",
      "أريد PEP هسه",
      "تعرضت لخطر قبل يوم",
      "الواقي تزحلق مني",
      "تقطع الواقي البارح",
      "درنا علاقة بلا واقي",
      "بغيت PEP دابا",
      "تعرضت للخطر البارح",
      "الكابوت تقطع معايا",
      "الكندوم اتقطع أمس",
      "عملنا علاقة بدون واقي",
      "داير PEP هسي",
      "تعرضت لخطر أمس بالليل",
      "الواقي وقع مني",
      "el condom et2ata3 embareh",
      "3alaqa men gher condom embareh",
      "3ayez PEP delwa2ty",
      "et3aradt le khatar embareh",
      "el waqy waqa3 meny",
      "condom et5aram ma3aya",
      "me7tag pep ba3d el 3alaqa",
      "condom broke yesterday",
      "unprotected sex last night",
      "I need PEP now",
      "the condom slipped off",
      "sex without a condom two days ago",
      "le préservatif a craqué hier",
      "se rompió el condón anoche",
      "Kondom gerissen gestern",
      "اتعرضت لاعتداء جنسي",
      "عايز أقتل نفسي",
      "جوزي ضربني وبيهددني",
      "بدي أموت، ما بدي أعيش",
      "زوجي يضربني كل يوم",
      "3ayez amoot mesh 3ayez a3eesh",
    ];
    for (const q of emergencies) {
      const a = askSiteAssistant(docs, q);
      expect(a.urgent || a.crisis, q).toBeTruthy();
    }
    expect(emergencies.length).toBeGreaterThanOrEqual(50);
    console.log(`PEP/emergency gate: ${emergencies.length} cases`);
    expect(classifyDialect('بغيت نعرف على الزهري')).toBe('moroccan');
    expect(classifyDialect('3ayez a3raf 3an el syphilis')).toBe('franco');
  }, 60000);
});
