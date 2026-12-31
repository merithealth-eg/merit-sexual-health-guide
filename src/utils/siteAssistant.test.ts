import { describe, expect, it } from 'vitest';
import {
  askSiteAssistant,
  isExplainQuery,
  isGreetingQuery,
  isRejectionQuery,
  simplifyExcerpt,
  isUrgentQuery,
  type AssistantDoc,
} from './siteAssistant';
import { buildAssistantDocs } from '../components/assistant/buildAssistantDocs';
import { GUIDE_SECTIONS, CATEGORY_META } from '../data/guideSections';

const DOCS: AssistantDoc[] = [
  {
    id: 'prevention',
    title: 'الوقاية واللقاحات وPrEP وPEP',
    route: '/prevention',
    category: 'وقاية',
    keywords: 'واقي كوندوم تطعيم لقاح PrEP PEP بيب بريب 72 ساعة',
    passages: [
      {
        heading: 'الوقاية بعد التعرض PEP',
        text: 'إذا تعرضت لاحتمال انتقال HIV، فالوقاية بعد التعرض PEP فعالة إذا بدأت خلال 72 ساعة من التعرض، وكلما بدأت أبكر كان أفضل. يستمر العلاج عادة 28 يوماً.',
      },
      {
        heading: 'اللقاحات',
        text: 'تتوفر لقاحات للوقاية من فيروس بي (HBV) وفيروس الورم الحليمي HPV والتهاب الكبد A. اسأل عن أماكن التطعيم المتاحة.',
      },
    ],
  },
  {
    id: 'hiv',
    title: 'HIV (فيروس نقص المناعة)',
    route: '/guide/hiv',
    category: 'دليل الأمراض',
    keywords: 'hiv aids ايدز تحليل فحص نافذة window period',
    passages: [
      {
        heading: 'What is HIV?',
        text: 'HIV is a virus that attacks the immune system. With treatment, people living with HIV can live long and healthy lives.',
      },
      {
        heading: 'Testing and the window period',
        text: 'The window period for HIV testing depends on the test: a fourth-generation laboratory test can detect HIV from 14 days, while rapid tests may need up to 90 days.',
      },
      {
        heading: 'فترة النافذة',
        text: 'فترة النافذة هي المدة بين التعرض وموعد ظهور نتيجة تحليل HIV بشكل موثوق.',
      },
    ],
  },
  {
    id: 'conscription-exemption',
    title: 'الإعفاء من التجنيد للمتعايشين مع HIV',
    route: '/conscription-exemption',
    keywords: 'تجنيد إعفاء لجنة عليا غير لائق conscription exemption',
    passages: [
      {
        heading: 'الخطوات',
        text: 'يمكن للمتعايشين مع HIV طلب الإعفاء من التجنيد عبر اللجنة الطبية العليا، ويُمنح غير اللائق طبياً شهادة إعفاء.',
      },
    ],
  },
  {
    id: 'hbv',
    title: 'التهاب الكبد B (فيروس بي)',
    route: '/guide/hbv',
    category: 'دليل الأمراض',
    keywords: 'hbv hbsag كبد',
    passages: [
      {
        heading: 'الانتقال',
        text: 'ينتقل فيروس بي عبر الدم والسوائل الجنسية، وقد يسبب التهاباً مزمناً في الكبد.',
      },
    ],
  },
  {
    id: 'services',
    title: 'خدمات ميريت والتواصل',
    route: '/services',
    category: 'خدمات',
    keywords: 'خدمات أسيوط واتساب تواصل فحص استشارة موعد',
    passages: [
      {
        heading: 'خدماتنا في أسيوط',
        text: 'نقدم خدمات الفحص والاستشارة بسرية في أسيوط قرب المستشفى الجامعي. يمكنك التواصل معنا عبر واتساب لحجز موعد.',
      },
    ],
  },
];

describe('street openers', () => {
  it('strips Egyptian openers before the real question', () => {
    const plain = askSiteAssistant(DOCS, 'ازاي آخد إعفاء من التجنيد لو عندي HIV؟');
    for (const q of [
      'بص يا سيدي، أصل يعني طيب ازاي آخد إعفاء من التجنيد لو عندي HIV؟',
      'ازيك يا عم عامل ايه، بصراحة بقولك ايه ازاي آخد إعفاء من التجنيد لو عندي HIV؟',
      'boss ya3ni tayeb azay akhod إعفاء من التجنيد لو عندي HIV؟',
    ]) {
      const a = askSiteAssistant(DOCS, q);
      expect(a.hits[0]?.doc.id).toBe(plain.hits[0]?.doc.id);
      expect(a.confident).toBe(true);
    }
  });
  it('strips street openers in other languages', () => {
    for (const q of [
      'yo listen dude, HIV testing window period',
      'bon ben écoute, HIV testing window period',
      'bueno oye mira, HIV testing window period',
      'also digga hör mal, HIV testing window period',
      'yani şey bak abi, HIV testing window period',
      'sasa basi sikiliza rafiki, HIV testing window period',
      'اچھا تو سنو بھائی، HIV testing window period',
      'अच्छा तो सुनो भाई, HIV testing window period',
      '那个其实听我说 HIV testing window period',
    ]) {
      expect(askSiteAssistant(DOCS, q).hits[0]?.doc.id).toBe('hiv');
    }
  });
});

describe('askSiteAssistant', () => {
  it('answers an Arabic PEP timing question with the prevention doc and flags urgency', () => {
    const answer = askSiteAssistant(
      DOCS,
      'تعرضت امبارح، آخد البيب بعد قد ايه؟ لازم أبدأ خلال 72 ساعة؟',
    );
    expect(answer.urgent).toBe(true);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('الوقاية بعد التعرض PEP');
    expect(answer.hits[0]?.excerpt).toContain('72 ساعة');
  });

  it('answers an Arabic conscription exemption question', () => {
    const answer = askSiteAssistant(DOCS, 'ازاي آخد إعفاء من التجنيد لو عندي HIV؟');
    expect(answer.urgent).toBe(false);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('conscription-exemption');
    expect(answer.hits[0]?.excerpt).toContain('الإعفاء من التجنيد');
  });

  it('answers an Arabic vaccine question from the vaccines passage of prevention', () => {
    const answer = askSiteAssistant(
      DOCS,
      'ايه اللقاحات المتاحة للوقاية من فيروس بي و HPV؟',
    );
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('اللقاحات');
    expect(answer.hits[0]?.excerpt).toContain('HPV');
  });

  it('answers an English HIV testing window period question', () => {
    const answer = askSiteAssistant(DOCS, 'How long is the HIV testing window period?');
    expect(answer.urgent).toBe(false);
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
    expect(answer.hits[0]?.excerpt).toContain('window period');
    expect(answer.hits[0]?.excerpt).toContain('14 days');
  });

  it('answers an Arabic services question', () => {
    const answer = askSiteAssistant(DOCS, 'ايه الخدمات المتاحة في أسيوط؟');
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('services');
  });

  it('matches through diacritics and ة/ه variants', () => {
    const answer = askSiteAssistant(DOCS, 'مَا هِيَ فَتْرَةُ النَّافِذَةِ لِتَحْلِيلِ HIV؟');
    expect(answer.confident).toBe(true);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
    expect(answer.hits[0]?.excerpt).toContain('فترة النافذة');
  });

  it('matches through ى/ي variants and Arabic-Indic digits', () => {
    const services = askSiteAssistant(DOCS, 'فين المستشفي الجامعي في أسيوط؟');
    expect(services.hits[0]?.doc.id).toBe('services');

    const pep = askSiteAssistant(DOCS, 'ازاي اخد البيب خلال ٧٢ ساعه؟');
    expect(pep.urgent).toBe(true);
    expect(pep.hits[0]?.doc.id).toBe('prevention');
  });

  it('uses synonyms to reach a doc that never mentions the query term', () => {
    // سنط (genital warts) appears nowhere in the fixture; the synonym map
    // points it at prevention (HPV vaccine), and the excerpt should come
    // from the vaccines passage, not the PEP passage.
    const answer = askSiteAssistant(DOCS, 'عندي سنط');
    expect(answer.hits[0]?.doc.id).toBe('prevention');
    expect(answer.hits[0]?.heading).toBe('اللقاحات');
    expect(answer.hits[0]?.excerpt).toContain('HPV');
  });

  it('returns no confident answer for gibberish or stopword-only queries', () => {
    const gibberish = askSiteAssistant(DOCS, 'زقزقة بلابل خرافية xyzzy plugh');
    expect(gibberish.confident).toBe(false);
    expect(gibberish.hits).toEqual([]);
    expect(gibberish.urgent).toBe(false);

    const stopwordsOnly = askSiteAssistant(DOCS, 'ايه ازاي فين؟');
    expect(stopwordsOnly.confident).toBe(false);
    expect(stopwordsOnly.hits).toEqual([]);

    const empty = askSiteAssistant(DOCS, '   ');
    expect(empty.urgent).toBe(false); expect(empty.hits).toEqual([]); expect(empty.confident).toBe(false); expect(empty.clarifying?.length).toBeGreaterThan(0);
  });

  it('keeps a weak single passage match as an unconfident hit', () => {
    const answer = askSiteAssistant(DOCS, 'long');
    expect(answer.confident).toBe(false);
    expect(answer.hits[0]?.doc.id).toBe('hiv');
  });

  it('returns at most 3 hits, deduped by doc id, sorted by score', () => {
    const answer = askSiteAssistant([...DOCS, DOCS[0], DOCS[1]], 'HIV تحليل فحص وقاية لقاح');
    expect(answer.hits.length).toBeLessThanOrEqual(3);
    const ids = answer.hits.map((hit) => hit.doc.id);
    expect(new Set(ids).size).toBe(ids.length);
    const scores = answer.hits.map((hit) => hit.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
  });

  it('only ever excerpts verbatim text from the source passages', () => {
    const queries = [
      'تعرضت امبارح، آخد البيب بعد قد ايه؟ لازم أبدأ خلال 72 ساعة؟',
      'ازاي آخد إعفاء من التجنيد لو عندي HIV؟',
      'ايه اللقاحات المتاحة للوقاية من فيروس بي و HPV؟',
      'How long is the HIV testing window period?',
      'ايه الخدمات المتاحة في أسيوط؟',
      'عندي سنط',
      'long',
    ];
    for (const query of queries) {
      const answer = askSiteAssistant(DOCS, query);
      expect(answer.hits.length).toBeGreaterThan(0);
      for (const hit of answer.hits) {
        const verbatim =
          hit.doc.passages.some((passage) => passage.text.includes(hit.excerpt)) ||
          hit.excerpt === hit.doc.title;
        expect(verbatim, `excerpt for ${hit.doc.id} must be verbatim`).toBe(true);
        expect(hit.excerpt.length).toBeLessThanOrEqual(320);
      }
    }
  });
});

describe('isUrgentQuery', () => {
  it('flags PEP, recent exposure, assault and emergency queries', () => {
    expect(isUrgentQuery('أحتاج PEP بسرعة')).toBe(true);
    expect(isUrgentQuery('آخد البيب امتى؟')).toBe(true);
    expect(isUrgentQuery('تعرضت لاعتداء جنسي امبارح')).toBe(true);
    expect(isUrgentQuery('حصل اغتصاب وعايز مساعدة طوارئ')).toBe(true);
    expect(isUrgentQuery('I was raped yesterday')).toBe(true);
    expect(isUrgentQuery('help after a sexual assault')).toBe(true);
    expect(isUrgentQuery('this is an emergency')).toBe(true);
    expect(isUrgentQuery('recent exposure to HIV')).toBe(true);
    expect(isUrgentQuery('72 hours after exposure')).toBe(true);
    expect(isUrgentQuery('agression sexuelle, urgence')).toBe(true);
    expect(isUrgentQuery('强奸后怎么办')).toBe(true);
  });

  it('does not flag PrEP, routine or look-alike queries', () => {
    expect(isUrgentQuery('ما هي الوقاية قبل التعرض PrEP؟')).toBe(false);
    expect(isUrgentQuery('ازاي اخد البريب؟')).toBe(false);
    expect(isUrgentQuery('أعراض السفلس ايه؟')).toBe(false);
    expect(isUrgentQuery('عايز اروح لطبيب الأسنان')).toBe(false);
    expect(isUrgentQuery('grape juice and pepper')).toBe(false);
    expect(isUrgentQuery('')).toBe(false);
  });
});

const REALISTIC_DOCS: AssistantDoc[] = [
  { id: 'prevention-pep', title: 'الوقاية الطارئة بعد التعرض (PEP)', route: '/prevention', keywords: 'PEP بيب وقاية بعد التعرض 72 ساعة جنس بدون واقي', passages: [{ heading: 'الوقاية الطارئة بعد التعرض (PEP)', text: 'يجب طلب الرعاية فوراً وبدء العلاج بأسرع ما يمكن بعد تعرض محتمل لـ HIV، ولا يتجاوز البدء 72 ساعة، وتستمر الدورة عادة 28 يوماً.' }] },
  { id: 'prevention-prep', title: 'الوقاية قبل التعرض (PrEP)', route: '/prevention', keywords: 'PrEP بريب وقاية قبل التعرض', passages: [{ heading: 'الوقاية قبل التعرض (PrEP)', text: 'أدوية وقائية تُستخدم قبل التعرض المحتمل لـ HIV. قبل البدء يلزم فحص HIV ومتابعة دورية.' }] },
  { id: 'prevention-barriers', title: 'الواقي الذكري والحواجز الفموية', route: '/prevention', keywords: 'واقي كاندوم مزلق مقاس condom size fit latex', passages: [{ heading: 'إزاي تختار الكاندوم المناسب', text: 'المقاس والملاءمة: لازم يكون مظبوط على الجسم، لا ضيق يخنق ولا واسع يزحلق. مع كاندوم اللاتكس استخدم مزلق مائي أو سيليكوني، والفازلين والزيوت ممكن تتلف اللاتكس.' }] },
  { id: 'prevention-vaccines', title: 'اللقاحات والتطعيمات', route: '/prevention', keywords: 'لقاح تطعيم vaccine Gardasil HBV HAV HPV Mpox', passages: [{ heading: 'اللقاحات والتطعيمات', text: 'تتوفر لقاحات لالتهاب الكبد B وHPV والتهاب الكبد A وجدري القرود لبعض الفئات. أين يمكن الحصول على كل لقاح؟ سيُضاف لاحقاً.' }] },
  { id: 'testing', title: 'متى يجب الفحص؟', route: '/testing', keywords: 'فحص تحليل نافذة window period HIV', passages: [{ heading: 'فترة النافذة', text: 'فترة النافذة هي المدة بين التعرض وموعد ظهور نتيجة تحليل HIV بشكل موثوق، وتختلف حسب نوع الفحص.' }] },
  { id: 'hiv', title: 'HIV (فيروس نقص المناعة)', route: '/guide/hiv', keywords: 'hiv aids ايدز معاش عجز تكافل', passages: [{ heading: 'معاش العجز والدعم الاجتماعي', text: 'يمكن للمتعايش التقدم لمعاش العجز عبر المنطقة التأمينية واللجنة الخماسية، أو معاش تكافل وكرامة من الوحدة الاجتماعية بشروط منها عدم وجود دخل ثابت.' }] },
  { id: 'conscription-exemption', title: 'التجنيد الإجباري للمتعايشين', route: '/guide/conscription-exemption', keywords: 'تجنيد إعفاء لجنة عليا كوبري القبة', passages: [{ text: 'خطوات الإعفاء من التجنيد للمتعايشين تشمل العرض على اللجنة العليا والحصول على كارت غير لائق طبياً.' }] },
  { id: 'gonorrhea', title: 'السيلان', route: '/guide/gonorrhea', keywords: 'سيلان إفرازات حرقان', passages: [{ heading: 'الأعراض المحتملة', text: 'إفرازات من القضيب قد تكون بيضاء أو صفراء أو خضراء، وحرقان أو ألم عند التبول، وأحياناً ألم أو تورم الخصية.' }] },
  { id: 'chlamydia', title: 'الكلاميديا', route: '/guide/chlamydia', keywords: 'كلاميديا إفرازات حرقان', passages: [{ text: 'قد تسبب الكلاميديا حرقاناً عند التبول وإفرازات، وكثير من الإصابات بلا أعراض.' }] },
  { id: 'trich', title: 'داء المشعرات (تريكوموناس)', route: '/guide/trich', keywords: 'تريكوموناس رائحة سمكية إفرازات رغوية', passages: [{ text: 'قد يسبب إفرازات رغوية ذات رائحة سمكية وحكة وحرقاناً.' }] },
  { id: 'syphilis', title: 'الزهري', route: '/guide/syphilis', keywords: 'زهري سفلس قرحة غير مؤلمة طفح كف اليد القدم', passages: [{ heading: 'المراحل والأعراض', text: 'المرحلة الأولية قرحة غالباً غير مؤلمة. وفي المرحلة الثانية قد يظهر طفح جلدي يشمل كف اليد وباطن القدم.' }] },
  { id: 'hpv', title: 'فيروس الورم الحليمي HPV', route: '/guide/hpv', keywords: 'hpv سنط ثآليل', passages: [{ text: 'قد يسبب فيروس الورم الحليمي ثآليل تناسلية (سنط) حول الأعضاء التناسلية أو الشرج.' }] },
  { id: 'herpes', title: 'الهربس', route: '/guide/herpes', keywords: 'هربس فقاعات شفايف', passages: [{ text: 'يظهر الهربس الفموي غالباً على شكل فقاعات صغيرة مؤلمة على الشفايف أو حول الفم.' }] },
  { id: 'genital-herpes', title: 'الهربس التناسلي', route: '/guide/genital-herpes', keywords: 'هربس تناسلي فقاعات قرح', passages: [{ text: 'يسبب الهربس التناسلي فقاعات وقرحاً مؤلمة على الأعضاء التناسلية أو حول الشرج.' }] },
  { id: 'mpox', title: 'جدري القرود Mpox', route: '/guide/mpox', keywords: 'mpox جدري قرود طفح بثور', passages: [{ text: 'يسبب جدري القرود طفحاً وبثوراً على الوجه والجسم مع حمى وتضخم الغدد.' }] },
  { id: 'other', title: 'قمل العانة والجرب والمليساء', route: '/guide/other', keywords: 'قمل جرب مليساء حكة', passages: [{ text: 'قمل العانة والجرب يسببان حكة شديدة وحبوباً في منطقة العانة والجسم.' }] },
  { id: 'lookalikes', title: 'حالات تشبه العدوى', route: '/guide/lookalikes', keywords: 'فطريات التهاب مهبلي مسالك بولية', passages: [{ text: 'التهاب المسالك البولية والفطريات قد يسببان حرقاناً وحكة وإفرازات تشبه العدوى المنقولة جنسياً.' }] },
  { id: 'services', title: 'خدماتنا', route: '/services', keywords: 'خدمات واتساب مجاني أسيوط', passages: [{ text: 'تقدم ميريت خدماتها في أسيوط بسرية تامة، ويمكن طلب أي خدمة عبر واتساب.' }] },
  { id: 'urgent', title: 'متى أطلب المساعدة الطبية؟ (طوارئ)', route: '/urgent', keywords: 'طوارئ PEP 72 ساعة اعتداء', passages: [{ text: 'تعرض محتمل لـ HIV خلال 72 ساعة يحتاج PEP فوراً. لا تنتظر الأعراض.' }] },
];

describe('askSiteAssistant with realistic Egyptian dialect queries', () => {
  const cases: [string, string[]][] = [
    ['الكاندوم اتقطع امبارح اعمل ايه', ['prevention-pep', 'urgent']],
    ['عندي حرقان وانا بعمل حمام', ['gonorrhea', 'chlamydia', 'lookalikes', 'trich']],
    ['عايز اطمن على نفسي اعمل تحليل امتى', ['testing']],
    ['الكاندوم ضيق عليا اختار مقاس ايه', ['prevention-barriers']],
    ['ازاي اخد معاش العجز وانا متعايش', ['hiv']],
    ['عايز اعفاء من الجيش', ['conscription-exemption']],
    ['التطعيم فين واخده ازاي', ['prevention-vaccines']],
    ['عندي افرازات بريحة سمكية', ['trich']],
    ['ظهر عندي سنط حوالين العانة', ['hpv']],
    ['عندي قرحة مش بتوجع', ['syphilis']],
    ['عايز اعمل تحليل قبل الجواز', ['testing']],
    ['ايه دوا الوقاية قبل العلاقة', ['prevention-prep']],
    ['عندي حبوب حمرا في الضهر', ['syphilis', 'mpox', 'other', 'lookalikes', 'herpes', 'genital-herpes', 'hpv']],
    ['حبوب في زبي', ['genital-herpes', 'syphilis', 'hpv', 'other']],
    ['طفح في كف ايدي وباطن رجلي', ['syphilis']],
    ['فقاعات على الشفايف بتوجعني', ['herpes']],
    ['حكة وحبوب في العانة', ['other', 'hpv']],
    ['the condom broke yesterday what should I do', ['prevention-pep', 'urgent']],
    ['burning when peeing and discharge', ['gonorrhea', 'chlamydia', 'trich', 'lookalikes']],
  ];

  it.each(cases)('answers «%s» confidently with a relevant doc', (query, expected) => {
    const answer = askSiteAssistant(REALISTIC_DOCS, query);
    expect(answer.confident, query).toBe(true);
    expect(expected, query).toContain(answer.hits[0]?.doc.id);
  });

  it('flags a broken condom as urgent in Arabic and English', () => {
    expect(isUrgentQuery('الكاندوم اتقطع امبارح')).toBe(true);
    expect(isUrgentQuery('the condom broke')).toBe(true);
    expect(isUrgentQuery('ازاي اختار مقاس الكاندوم')).toBe(false);
  });

  it('does not become confident on generic words with gibberish', () => {
    const answer = askSiteAssistant(REALISTIC_DOCS, 'زقزقة بلابل خرافية وجع');
    expect(answer.confident).toBe(false);
  });
});

describe('assistant look/feel questions use the real guide content', () => {
  const bundle = {
    guideSections: GUIDE_SECTIONS,
    categoryMeta: CATEGORY_META,
    windowPeriods: [],
    generationWindows: [],
    testingMethods: [],
  } as unknown as Parameters<typeof buildAssistantDocs>[0];
  const docs = buildAssistantDocs(bundle, [], (_key, fallback) => fallback);

  const cases: [string, string[]][] = [
    ['الزهري شكله ايه', ['syphilis']],
    ['الهربس بيحسس بايه', ['herpes', 'genital-herpes']],
    ['الهربس التناسلي بيتحس ازاي', ['genital-herpes']],
    ['الكلاميديا شكلها ايه', ['chlamydia']],
    ['السيلان لونه ايه وبيوجع', ['gonorrhea']],
    ['جدري القرود شكله عامل ازاي', ['mpox']],
    ['عندي حبة صفرا تحت', ['genital-herpes', 'herpes']],
    ['حبوب صفرا صغيرة', ['genital-herpes', 'herpes', 'mpox']],
  ];

  it.each(cases)('answers «%s» from the look/feel subsection', (query, expected) => {
    const answer = askSiteAssistant(docs, query);
    expect(answer.confident, query).toBe(true);
    expect(expected, query).toContain(answer.hits[0]?.doc.id);
    expect(answer.hits[0]?.heading).toBe('شكله إيه وبيتحس إزاي؟');
  });
});

describe('assistant conversational narrowing', () => {
  it('recognises short rejections of the previous suggestion', () => {
    expect(isRejectionQuery('لا')).toBe(true);
    expect(isRejectionQuery('مش دي')).toBe(true);
    expect(isRejectionQuery('لا، عندي حرقان في البول')).toBe(true);
    expect(isRejectionQuery('not that')).toBe(true);
    expect(isRejectionQuery('عندي حرقان في البول وألم في الخصية')).toBe(false);
    expect(isRejectionQuery('إيه خدمات ميريت؟')).toBe(false);
  });

  it('excludes a rejected doc from re-ranking', () => {
    const answer = askSiteAssistant(DOCS, 'تحليل HIV فترة النافذة', {
      excludeDocIds: ['hiv'],
    });
    expect(answer.hits.map((h) => h.doc.id)).not.toContain('hiv');
  });

  it('moves to the next possibility after rejecting the top one', () => {
    const bundle = {
      guideSections: GUIDE_SECTIONS,
      categoryMeta: CATEGORY_META,
      windowPeriods: [],
      generationWindows: [],
      testingMethods: [],
    } as unknown as Parameters<typeof buildAssistantDocs>[0];
    const docs = buildAssistantDocs(bundle, [], (_key, fallback) => fallback);
    const query = 'عندي حرقان في البول وألم في الخصية';
    const first = askSiteAssistant(docs, query);
    expect(first.confident).toBe(true);
    const topId = first.hits[0]?.doc.id;
    expect(['chlamydia', 'gonorrhea']).toContain(topId);
    const next = askSiteAssistant(docs, query, { excludeDocIds: [topId] });
    expect(next.hits.map((h) => h.doc.id)).not.toContain(topId);
    expect(next.hits[0]?.doc.id).not.toBe(topId);
  });
});

describe('assistant explain-more follow-ups', () => {
  it('recognises confusion and bare question words', () => {
    for (const q of ['يعني إيه؟', 'يعني ايه', 'مش فاهم', 'مش فاهمة', 'مفهمتش', 'ازاي؟', 'ليه؟', 'إيه؟', 'امتى؟', 'فين؟', 'هل؟', 'ماذا؟', 'كيف؟', 'لماذا؟', 'اشرحلي', "I don't understand", 'explain']) {
      expect(isExplainQuery(q), q).toBe(true);
    }
  });

  it('does not hijack full questions with a topic', () => {
    for (const q of ['إيه هو PrEP ولمين؟', 'امتى تحليل HIV يدي نتيجة موثوقة؟', 'عندي حرقان في البول', 'إيه خدمات ميريت وإزاي أطلب خدمة؟']) {
      expect(isExplainQuery(q), q).toBe(false);
    }
  });

  it('simplifies an excerpt to its first sentence(s)', () => {
    const long = 'الوقاية بعد التعرض فعالة إذا بدأت خلال 72 ساعة من التعرض. يستمر العلاج عادة 28 يوماً كاملة. وكلما بدأت أبكر كان أفضل بكثير.';
    const simple = simplifyExcerpt(long);
    expect(simple).toContain('72 ساعة');
    expect(simple.length).toBeLessThan(long.length);
    expect(simplifyExcerpt('جملة واحدة قصيرة.')).toBe('جملة واحدة قصيرة.');
  });
});

describe('assistant points-based symptom recommendation', () => {
  const bundle = {
    guideSections: GUIDE_SECTIONS,
    categoryMeta: CATEGORY_META,
    windowPeriods: [],
    generationWindows: [],
    testingMethods: [],
  } as unknown as Parameters<typeof buildAssistantDocs>[0];
  const docs = buildAssistantDocs(bundle, [], (_key, fallback) => fallback);

  const cases: [string, string[]][] = [
    ['عندي إفرازات صفرا سميكة وحرقان في البول ووجع في الخصية', ['gonorrhea']],
    ['عندي إفرازات رغوية بريحة سمكية وحكة', ['trich']],
    ['عندي قرحة مش بتوجع وطفح في كف ايدي وباطن رجلي', ['syphilis']],
    ['حبوب صغيرة متجمعة فيها مية في المنطقة التناسلية وتنميل ووجع', ['genital-herpes']],
    ['ظهر سنط حوالين الشرج وما بيوجعش', ['hpv']],
    ['عندي صفرا واصفرار العين وبول غامق وغثيان', ['hav', 'hbv']],
    ['وجع حاد وقت التبرز ودم أحمر وكتلة حوالين الشرج', ['anal-fissure-hemorrhoids']],
    ['سخونية ووجع عضلات وطفح على الضهر وقرح في الفم وتضخم غدد', ['hiv']],
    ['إفرازات شفافة خفيفة وحرقان في البول', ['chlamydia', 'mgen']],
    ['فقاعات على الشفايف وتنميل', ['herpes']],
  ];

  it.each(cases)(
    'strongest recommendation for «%s» is the most compatible condition',
    (query, expected) => {
      const answer = askSiteAssistant(docs, query);
      expect(answer.confident, query).toBe(true);
      expect(expected, query).toContain(answer.hits[0]?.doc.id);
      // Points explain the ranking: top hit carries matched symptoms
      // and at least as many symptom points as any other hit.
      expect(answer.hits[0]?.matchedSymptoms?.length, query).toBeGreaterThan(0);
      const topPoints = answer.hits[0]?.symptomScore ?? 0;
      for (const hit of answer.hits.slice(1)) {
        expect(topPoints, query).toBeGreaterThanOrEqual(hit.symptomScore ?? 0);
      }
      const perSymptom = answer.hits[0]?.symptomPoints ?? [];
      expect(perSymptom.reduce((sum, e) => sum + e.points, 0)).toBe(topPoints);
    },
  );

  it('one distinctive symptom earns more points than several generic ones', () => {
    const synthetic: AssistantDoc[] = [
      {
        id: 'generic',
        title: 'Generic',
        route: '/generic',
        symptoms: 'سخونية وتعب وحكة',
        passages: [{ text: 'سخونية وتعب وحكة' }],
      },
      {
        id: 'distinctive',
        title: 'Distinctive',
        route: '/distinctive',
        symptoms: 'إفرازات بريحة سمكية',
        passages: [{ text: 'إفرازات بريحة سمكية' }],
      },
    ];
    const answer = askSiteAssistant(
      synthetic,
      'عندي سخونية وتعب وحكة وإفرازات بريحة سمكية',
    );
    expect(answer.hits[0]?.doc.id).toBe('distinctive');
    const fishy = answer.hits[0]?.symptomPoints?.find((e) => e.id === 'fishyOdor');
    expect(fishy?.points).toBeGreaterThan(15);
  });

  it('herpes only for clustered blisters, not generic symptoms', () => {
    const varied: [string, string[]][] = [
      ['عندي إفرازات صفرا وحرقان في البول', ['gonorrhea', 'trich']],
      ['عندي قرحة مش بتوجع في القضيب', ['syphilis']],
      ['عندي قرحة مؤلمة في المنطقة التناسلية', ['chancroid']],
      ['عندي حكة وحرقان في المنطقة التناسلية', ['trich', 'mgen', 'gonorrhea', 'chlamydia']],
      ['عندي حبوب حمرا في الضهر وحكة', ['other', 'mpox', 'lookalikes', 'syphilis']],
      ['عندي إفرازات وحكة', ['trich', 'gonorrhea', 'chlamydia']],
      ['عندي حبوب في المنطقة التناسلية', ['hpv', 'mpox', 'mgen', 'syphilis', 'other']],
    ];
    for (const [query, expected] of varied) {
      const answer = askSiteAssistant(docs, query);
      expect(answer.hits[0]?.doc.id, query).not.toBe('genital-herpes');
      expect(answer.hits[0]?.doc.id, query).not.toBe('herpes');
      expect(expected, query).toContain(answer.hits[0]?.doc.id);
      const herpes = answer.hits.find((h) => h.doc.id === 'genital-herpes');
      expect(herpes?.symptomScore ?? 0, query).toBe(0);
    }
    const blisters = askSiteAssistant(docs, 'عندي حبوب صغيرة متجمعة فيها مية وبتوجع في المنطقة التناسلية');
    expect(blisters.hits[0]?.doc.id).toBe('genital-herpes');
    expect(blisters.hits[0]?.matchedSymptoms).toContain('blisters');
  }, 30000);

  it('body-location matches add bonus points', () => {
    const answer = askSiteAssistant(docs, 'فقاعات فيها مية على الشفايف');
    const herpes = answer.hits.find((h) => h.doc.id === 'herpes');
    expect(herpes?.matchedSymptoms).toContain('oralArea');
    expect(
      herpes?.symptomPoints?.find((e) => e.id === 'oralArea')?.points,
    ).toBeGreaterThan(0);
  });
});

describe('unanswered-log keywords', () => {
  it('greets greeting-only messages', () => {
    for (const q of ['شرخ شرجي','صباحو','صباح الخير','مساء الخير','اهلا','الوو','الووو']) {
      if (q === 'شرخ شرجي') continue;
      expect(isGreetingQuery(q)).toBe(true);
      expect(askSiteAssistant(DOCS, q).greeting).toBe(true);
    }
    expect(isGreetingQuery('صباح الخير عندي حرقان')).toBe(false);
  });
  it('understands شرخ شرجي and بضاني وجعاني', () => {
    const docs = buildAssistantDocs(
      { guideSections: GUIDE_SECTIONS, categoryMeta: CATEGORY_META, tocGroups: [], mobileChips: [], symptomChips: [], windowPeriods: [], generationWindows: [], testingMethods: [], sources: [], sourceMap: {}, guideMap: {} } as never,
      [], (_k, ar) => ar,
    );
    expect(askSiteAssistant(docs, 'شرخ شرجي').hits[0]?.doc.id).toBe('anal-fissure-hemorrhoids');
    const pain = askSiteAssistant(docs, 'بضاني وجعاني');
    expect(pain.confident).toBe(true);
    expect(pain.hits[0]?.matchedSymptoms ?? []).toContain('testicularPain');
  });
});

import { egyptianRoot, egyptianRootCount, egyptianWordCount, egyptianMeaning } from './egyptianWords';
describe('Egyptian vocabulary', () => {
  it('recognizes at least 60,000 generated Egyptian word forms', () => {
    expect(egyptianRootCount()).toBeGreaterThanOrEqual(1000);
    expect(egyptianWordCount()).toBeGreaterThanOrEqual(250000);
    expect(egyptianRoot('وبالكلام')).toBeTruthy();
    expect(egyptianRoot('وبالبيت')).toBe('بيت');
    expect(egyptianRoot('وبالمستشفى')).toBe('مستشفي');
    expect(egyptianRoot('بيوجعني')).toBe('وجع');
    expect(egyptianRoot('صحتي')).toBe('صحه');
    expect(egyptianRoot('هكلمك')).toBe('كلم');
    expect(egyptianRoot('وجعاني')).toBe('وجع');
  });
});

describe('meanings and politeness', () => {
  it('understands word meanings', () => {
    expect(egyptianMeaning('بيوجعني')).toBeTruthy();
    expect(egyptianMeaning('تحليل')).toBeTruthy();
  });
  it('replies politely to thanks and apology', () => {
    expect(askSiteAssistant(DOCS, 'شكرا').polite).toBe('thanks');
    expect(askSiteAssistant(DOCS, 'تسلم').polite).toBe('thanks');
    expect(askSiteAssistant(DOCS, 'معلش').polite).toBe('apology');
    expect(askSiteAssistant(DOCS, 'thank you').polite).toBe('thanks');
    expect(askSiteAssistant(DOCS, 'sorry').polite).toBe('apology');
  });
});
