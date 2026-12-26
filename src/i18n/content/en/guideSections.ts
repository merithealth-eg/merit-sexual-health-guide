import type { GuideCategory, GuideSection } from '../../../data/types';

export const CATEGORY_META_EN: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'Basics',
    shortLabel: 'Basics',
    colorVar: 'var(--cat-basics)',
    description:
      'The introduction, the definition of sexual health, and the difference between an infection and a disease (STI / STD).',
  },
  viral: {
    label: 'Viral infections',
    shortLabel: 'Viral',
    colorVar: 'var(--cat-viral)',
    description:
      'HIV, hepatitis A, B and C, mpox, HPV and herpes simplex.',
  },
  bacterial: {
    label: 'Bacterial infections',
    shortLabel: 'Bacterial',
    colorVar: 'var(--cat-bacterial)',
    description:
      'Syphilis, chlamydia, gonorrhoea, genital mycoplasma, chancroid and LGV.',
  },
  parasitic: {
    label: 'Parasitic and skin conditions',
    shortLabel: 'Parasitic / skin',
    colorVar: 'var(--cat-parasitic)',
    description: 'Trichomoniasis, pubic lice, scabies and molluscum contagiosum.',
  },
  lookalikes: {
    label: 'Conditions that resemble infections',
    shortLabel: 'Look-alikes',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'Bacterial vaginosis, candidiasis and urinary tract infection (not necessarily sexually transmitted).',
  },
};

export const SYMPTOM_FILTER_CHIPS_EN = [
  { id: 'burning-urine', label: 'Burning when urinating' },
  { id: 'discharge', label: 'Discharge' },
  { id: 'ulcers-blisters', label: 'Ulcers / blisters' },
  { id: 'rash', label: 'Rash' },
  { id: 'pain', label: 'Pain' },
  { id: 'asymptomatic', label: 'No symptoms' },
] as const;

export const GUIDE_SECTIONS_EN: GuideSection[] = [
  {
    id: 'intro',
    slug: 'intro',
    category: 'basics',
    kicker: 'About this guide',
    title: 'Introduction',
    shortLabel: 'Introduction',
    icon: 'file-text',
    summary:
      'After receiving repeated questions about what sexually transmitted infections are, how they spread and the difference between an infection and a disease, the Merit Initiative prepared this guide in plain language so that health information is easier to reach and understand.',
    paragraphs: [
      'This guide aims to provide reliable initial knowledge that helps the reader understand infections, recognise possible symptoms, and know when testing or medical advice is needed, without scare tactics or stigma.',
    ],
    callout: {
      tone: 'note',
      title: 'Note',
      text: 'This guide is for health education and is not a substitute for a doctor or a test. An infection cannot be diagnosed from symptoms alone, and do not start treatment or antibiotics on your own.',
    },
    readingMinutes: 1,
    searchKeywords: 'introduction merit initiative guide last updated medical review',
  },
  {
    id: 'sexual-health',
    slug: 'sexual-health',
    category: 'basics',
    kicker: 'World Health Organization definition',
    title: 'What is sexual health?',
    shortLabel: 'Sexual health',
    icon: 'heart-pulse',
    summary:
      'The World Health Organization defines sexual health as a state of physical, emotional, mental and social well-being in relation to sexuality, not merely the absence of disease or dysfunction.',
    subsections: [
      {
        title: 'What that means in practice',
        bullets: [
          'Accurate information: it helps you make informed decisions.',
          'Respect and safety: without coercion, violence or discrimination.',
          'Health care: services you can reach that respect privacy.',
          'Prevention: of infections and of unplanned pregnancy.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'sexual health definition WHO physical emotional mental social well-being',
  },
  {
    id: 'sti-std',
    slug: 'sti-std',
    category: 'basics',
    kicker: 'Medical terms',
    title: 'Infection or disease?',
    englishTag: 'STI / STD',
    shortLabel: 'Infection or disease?',
    icon: 'scale',
    summary:
      'A sexually transmitted infection (STI): the presence of an infectious agent in the body, and there may be no symptoms at all.',
    paragraphs: [
      'Sexually transmitted disease (STD): usually used when the infection causes symptoms or medical complications. Modern medical usage prefers the term STI because it includes cases with no symptoms.',
    ],
    callout: {
      tone: 'info',
      text: 'In this guide we use the term "sexually transmitted infection" to avoid stigma, and because it describes cases without symptoms more accurately.',
    },
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'infection disease STI STD difference terminology stigma',
  },
  {
    id: 'hiv',
    slug: 'hiv',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Human immunodeficiency virus (HIV)',
    englishTag: 'HIV',
    shortLabel: 'HIV',
    icon: 'ribbon',
    isInfection: true,
    summary:
      'HIV targets immune cells, most importantly CD4 cells, and without treatment it weakens the immune system\u2019s ability to fight some infections and diseases. AIDS is a late stage of the infection, not another name for the virus.',
    transmitYes: [
      'Vaginal or anal sex without a suitable barrier method, when the virus is present at a transmissible level.',
      'Sharing needles, syringes or injecting equipment contaminated with blood.',
      'From mother to child during pregnancy, birth or breastfeeding; the risk can be greatly reduced with care and treatment.',
      'Transfusion of contaminated blood, which is very rare in systems that screen blood.',
    ],
    transmitNo: [
      'Shaking hands or hugging.',
      'Sharing food, drink or toilets.',
      'Insect bites.',
      'Ordinary saliva.',
    ],
    subsections: [
      {
        title: 'A short history',
        paragraphs: [
          'Preserved samples show HIV in humans since at least the late 1950s. AIDS was recognised medically in 1981, and the virus was isolated and described in the early 1980s.',
        ],
      },
      {
        title: 'Possible symptoms',
        paragraphs: [
          'There may be no symptoms for years. Some people develop flu-like symptoms weeks after infection, such as:',
        ],
        bullets: [
          'Fever or chills.',
          'Sore throat.',
          'Rash.',
          'Swollen lymph nodes.',
          'Headache and muscle or joint pain.',
          'Night sweats or fatigue.',
          'Sometimes mouth or genital ulcers.',
        ],
        note: {
          tone: 'info',
          text: 'These symptoms are not specific to HIV and do not prove infection. Testing is the only way to know.',
        },
      },
      {
        title: 'Testing and the window period',
        paragraphs: [
          'The window period is the time between exposure and the point at which a particular test can detect the infection. It is not a fixed 72-hour dormancy, and it differs by test type:',
        ],
        bullets: [
          'PCR test (NAT): usually 10 to 33 days.',
          'Fourth-generation rapid test: 14 days.',
          'Third-generation test: 28 days.',
          'Second-generation test: 56 days.',
        ],
        note: {
          tone: 'note',
          text: 'Follow the retesting timing your service provider sets, based on the date of exposure and the type of test.',
        },
      },
      {
        title: 'Treatment',
        paragraphs: [
          'This guide does not set out HIV drug treatment details; it notes that consistent treatment can lower the viral load to an undetectable level (U=U).',
        ],
        note: {
          tone: 'note',
          text: 'Deciding on treatment and following it up are done with a medical care provider.',
        },
      },
      {
        title: 'Prevention: PrEP, PEP and U=U',
        bullets: [
          'PrEP: preventive medicines taken before a possible HIV exposure by people who may benefit from them. Daily regimens exist, and there are regimens that depend on the medicine, the type of exposure and the guidelines. The 2-1-1 regimen is not suitable for everyone or every type of exposure, and should not be used without specialist advice.',
          'PEP: emergency preventive treatment after a possible exposure. Seek care immediately and start treatment as soon as possible; per the guidelines, starting must not be later than 72 hours after exposure, and the course usually lasts 28 days.',
          'Long-acting injectable PrEP: there is a form given every two months (cabotegravir), and another given as two injections a year (lenacapavir); WHO recommends both as additional pre-exposure prevention options. Their availability in Egypt is limited or unclear so far; ask your doctor or the Ministry of Health programme about what is actually available.',
          'U=U: consistent treatment for a person living with HIV can lower the viral load to an undetectable level; while undetectability continues, the virus is not transmitted sexually.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Possible exposure in the last 72 hours?',
      text: 'Do not wait for symptoms or a test result; go to a medical service immediately to assess whether PEP is needed. Every hour counts.',
    },
    testNameCopy: [
      { label: 'Nucleic acid test', value: 'HIV NAT' },
      { label: 'Laboratory antigen/antibody test', value: 'HIV Ag/Ab (4th Gen)' },
    ],
    sourceIds: ['cdc-hiv-testing', 'cdc-pep', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'HIV human immunodeficiency virus AIDS immunity CD4 fever rash swollen glands night sweats weight loss PrEP PEP 2-1-1 U=U window 10 33 14 28 56 NAT PCR rapid home test',
  },
  {
    id: 'hav',
    slug: 'hav',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Hepatitis A',
    englishTag: 'HAV',
    shortLabel: 'Hepatitis A',
    icon: 'activity',
    isInfection: true,
    summary:
      'A viral infection of the liver that spreads by the faecal-oral route, including some sexual practices (such as oral-anal contact) or eating food or drinking water contaminated with the virus.',
    subsections: [
      {
        title: 'Possible symptoms',
        paragraphs: [
          'Some people have no symptoms at all, or symptoms may include:',
        ],
        bullets: [
          'Fatigue and general weakness.',
          'Nausea, vomiting or loss of appetite.',
          'Abdominal pain or discomfort.',
          'Fever.',
          'Dark urine or yellowing of the skin and eyes (jaundice).',
        ],
      },
      {
        title: 'Testing',
        paragraphs: [
          'Hepatitis A cannot be told apart from other viral hepatitis by symptoms alone, and diagnosis needs a blood test.',
        ],
        bullets: [
          'IgM anti-HAV: its presence in the blood means a recent or current infection.',
          'Total anti-HAV: its presence with no IgM anti-HAV means immunity from a past infection or from vaccination, not a current infection.',
        ],
        note: {
          tone: 'note',
          text: 'The doctor may also request liver enzymes and bilirubin, and in some cases a PCR test for the virus; the result is interpreted together with the exposure history and symptoms.',
        },
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is no specific antiviral treatment for hepatitis A; treatment is supportive: rest, enough fluids and balanced nutrition.',
        ],
        bullets: [
          'Avoid unnecessary medicines that can affect the liver, including paracetamol (acetaminophen).',
          'Recovery may take weeks or months; most people recover fully and gain lifelong immunity.',
          'Hospital care is needed only in severe illness or acute liver failure.',
        ],
        note: {
          tone: 'note',
          text: 'Contacts may need post-exposure prevention (vaccine and/or immunoglobulin) given within two weeks of exposure; check with a care provider.',
        },
      },
      {
        title: 'Prevention',
        paragraphs: [
          'An effective vaccine prevents hepatitis A. Vaccination, good handwashing and using suitable barriers are among the most important means of protection.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hepatitis A test', value: 'Anti-HAV IgM / Total' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis A HAV virus faecal-oral jaundice dark urine nausea vaccine',
  },
  {
    id: 'hbv',
    slug: 'hbv',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Hepatitis B',
    englishTag: 'HBV',
    shortLabel: 'Hepatitis B',
    icon: 'activity',
    isInfection: true,
    summary:
      'A virus that infects the liver; the infection can be acute or chronic. It spreads through blood, semen and some body fluids, including sexual contact, and can also pass from mother to child during birth.',
    subsections: [
      {
        title: 'Possible symptoms',
        paragraphs: [
          'Many people with either acute or chronic infection have no symptoms at all. If acute symptoms appear, they may include:',
        ],
        bullets: [
          'Yellowing of the skin or the whites of the eyes (jaundice).',
          'Dark urine and pale stool.',
          'Severe fatigue and general weakness.',
          'Loss of appetite.',
          'Nausea or vomiting.',
          'Abdominal pain or discomfort, especially in the upper right side.',
          'Fever and joint pain.',
        ],
      },
      {
        title: 'Testing and vaccination',
        paragraphs: [
          'It is diagnosed with an appropriate blood test, and the doctor may request markers such as HBsAg, anti-HBc and anti-HBs to determine the state of the infection and of immunity.',
          'Having no symptoms does not prevent transmission of the virus, which is why testing and vaccination matter.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is no specific treatment for acute hepatitis B. Chronic infection can be treated with oral antiviral medicines, such as tenofovir or entecavir, and the doctor decides whether they are needed and for how long.',
        ],
        bullets: [
          'Most people who start treatment for chronic infection stay on it for life.',
          'The 2024 WHO guidelines widened who needs treatment; estimates suggest more than half of people with chronic infection may meet the treatment criteria.',
          'In Egypt, hepatitis B treatment is provided free of charge at the treatment centres of the National Committee for Control of Viral Hepatitis (NCCVH), with no cost sharing by the patient.',
        ],
        note: {
          tone: 'note',
          text: 'Treatment does not usually eliminate the virus, but it reduces liver damage and its complications, and it is started or stopped only under medical follow-up.',
        },
      },
    ],
    callout: {
      tone: 'safe',
      title: 'The main prevention: vaccination',
      text: 'A safe and effective vaccine prevents hepatitis B, and it is the main means of prevention alongside avoiding shared needles and contaminated equipment and using barrier methods.',
    },
    testNameCopy: [{ label: 'Hepatitis B markers test', value: 'HBsAg / anti-HBc / anti-HBs' }],
    sourceIds: ['cdc-hbv-symptoms', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis B HBV symptoms jaundice dark urine pale stool nausea vomiting abdominal pain fatigue joints fever vaccine HBsAg anti-HBc anti-HBs',
  },
  {
    id: 'hcv',
    slug: 'hcv',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Hepatitis C',
    englishTag: 'HCV',
    shortLabel: 'Hepatitis C',
    icon: 'activity',
    isInfection: true,
    summary:
      'A virus that infects the liver and spreads mainly through contaminated blood, such as sharing injecting equipment or unsterile sharp instruments. Sexual transmission is possible but less common than with hepatitis B.',
    subsections: [
      {
        title: 'Possible symptoms',
        paragraphs: [
          'Most people feel no symptoms for years. When acute symptoms appear, they may include:',
        ],
        bullets: [
          'Fatigue or general weakness.',
          'Loss of appetite, nausea or vomiting.',
          'Abdominal pain.',
          'Fever or joint pain.',
          'Dark urine or pale stool.',
          'Yellowing of the skin and eyes.',
        ],
      },
      {
        title: 'Testing, treatment and prevention',
        paragraphs: [
          'Testing usually starts with anti-HCV antibodies, and if positive an HCV RNA test is used to show whether there is an active infection.',
          'Modern oral treatments cure more than 95% of cases in many settings. There is no approved vaccine for hepatitis C yet; prevention means avoiding shared injecting equipment and blood-contaminated instruments.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'A note on sexual transmission',
      text: 'The likelihood of sexual transmission of hepatitis C rises with practices that involve blood exposure (such as cuts, bleeding or certain other infections).',
    },
    testNameCopy: [
      { label: 'Antibody test', value: 'Anti-HCV' },
      { label: 'Confirmation of active infection', value: 'HCV RNA' },
    ],
    sourceIds: ['who-hcv', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis C HCV symptoms fatigue nausea abdominal pain dark urine pale stool jaundice blood shared needles Anti-HCV HCV RNA',
  },
  {
    id: 'mpox',
    slug: 'mpox',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Mpox',
    englishTag: 'Mpox',
    shortLabel: 'Mpox',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'A viral infection that spreads through direct intimate skin-to-skin contact with the rash, blisters or fluids of an infected person, including sexual contact.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'Rash, blisters or ulcers (they may appear around the genitals, anus, face, hands or chest).',
          'Fever (raised temperature).',
          'Swollen lymph nodes.',
          'Sometimes headache, muscle aches and fatigue.',
        ],
      },
      {
        title: 'Testing and prevention',
        paragraphs: [
          'It is usually diagnosed by taking a swab directly from a blister or the rash for laboratory testing. A vaccine against mpox exists for some groups at risk.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is as yet no antiviral treatment proven effective for mpox; the main treatment is supportive: controlling pain and fever, adequate nutrition and fluids, skin care, preventing secondary bacterial infection and treating any accompanying infection.',
        ],
        bullets: [
          'Painkillers and fever reducers such as paracetamol or ibuprofen can be used as needed.',
          'Some antivirals have received emergency use authorisations in some countries and are being assessed in studies; they are used in severe or high-risk cases under medical supervision.',
          'Severe cases, such as eye, brain or heart involvement, or widespread or growing rash, or severely weakened immunity or advanced HIV, need hospital care.',
          'Vaccination lowers the risk of infection before exposure, and can be given to contacts after exposure in the first days (up to 14 days if no symptoms have appeared).',
        ],
        note: {
          tone: 'note',
          text: 'It is preferable to see a specialist doctor for diagnosis and to follow up treatment, especially with a widespread rash, severe pain or signs of bacterial infection.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Avoid direct skin contact with any unexplained rash or blisters, and consult a health care provider for assessment.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 2,
    searchKeywords: 'mpox monkeypox rash blisters fever swollen lymph nodes vaccine skin contact',
  },
  {
    id: 'syphilis',
    slug: 'syphilis',
    category: 'bacterial',
    kicker: 'Bacterial infection',
    title: 'Syphilis',
    englishTag: 'Syphilis',
    shortLabel: 'Syphilis',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A bacterial infection caused by Treponema pallidum. It spreads mostly through direct contact with a syphilis ulcer during vaginal, anal or oral sex, and can pass from mother to fetus during pregnancy.',
    subsections: [
      {
        title: 'Stages and symptoms',
        bullets: [
          'Primary stage: a usually painless, relatively hard ulcer at the point where the bacteria entered, which may be on the genitals, anus or mouth. The ulcer may disappear on its own, and that does not mean the infection has cleared.',
          'Secondary stage: a rash that may appear on the palms and soles, sometimes with swollen glands, fever, sore throat, fatigue or patchy hair loss.',
          'Latent stage: no visible symptoms, but tests still indicate infection.',
          'Late stage: may occur years later without treatment, and may affect the heart, blood vessels or nervous system.',
        ],
      },
      {
        title: 'Diagnosis and treatment',
        paragraphs: [
          'Diagnosis usually relies on blood tests such as RPR or VDRL together with a suitable confirmatory test, and the doctor determines the stage and the treatment. Penicillin is the main treatment, and the plan differs by stage, pregnancy and health status. The infection is curable, but damage that occurred before treatment may not fully reverse.',
          'Treatment and follow-up are best done with a specialist doctor, because penicillin allergy is possible; in that case the doctor prescribes a suitable alternative.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Important warning: eyes, ears and nerves',
      text: 'Syphilis can affect the eye, ear or nervous system at any stage, and may cause a sudden change in vision or hearing, severe headache or neurological symptoms. These situations need immediate medical assessment.',
    },
    testNameCopy: [{ label: 'Syphilis test', value: 'RPR / VDRL' }],
    sourceIds: ['who-syphilis'],
    symptomTags: ['ulcers-blisters', 'rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'syphilis Treponema painless ulcer rash palms soles glands latent stage nerves eye hearing RPR VDRL penicillin',
  },
  {
    id: 'hpv',
    slug: 'hpv',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Human papillomavirus (HPV)',
    englishTag: 'HPV',
    shortLabel: 'HPV',
    icon: 'dna',
    isInfection: true,
    summary:
      'A large group of viruses, some types of which spread through sexual and intimate skin contact. Most infections cause no symptoms and clear or become undetectable on their own within up to two years in the majority of cases.',
    subsections: [
      {
        title: 'Symptoms and signs',
        bullets: [
          'Most infections have no symptoms or visible signs.',
          'Small or multiple genital warts may appear, flat or raised, sometimes cauliflower-shaped.',
          'Warts may appear around the genitals or anus, and sometimes in the mouth or throat.',
          'Other high-risk types can cause cell changes that may develop into cancers, such as cervical and anal cancer and some mouth and throat cancers; these changes often cause no early symptoms.',
        ],
        note: {
          tone: 'safe',
          text: 'Having genital warts does not necessarily mean having a high-risk cancer-causing type; wart-causing types are usually different from high-risk types.',
        },
      },
      {
        title: 'Treatment and prevention',
        paragraphs: [
          'No medicine removes the virus directly. Warts can be treated by freezing, cautery or topical medicines prescribed by a doctor, and they may return after treatment. The vaccine, such as Gardasil, protects against important HPV types but does not treat an existing infection. There is no single approved test that detects all HPV types in everyone; cervical screening is used according to age and local guidelines.',
        ],
      },
    ],
    sourceIds: ['cdc-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'HPV human papillomavirus genital warts cauliflower bumps vaccine Gardasil cervical cancer',
  },
  {
    id: 'herpes',
    slug: 'herpes',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Herpes simplex',
    englishTag: 'HSV-1 / HSV-2',
    shortLabel: 'Herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'A common virus with two main types: HSV-1 is mostly linked to oral herpes, and HSV-2 mostly to genital herpes, but either can infect the mouth or the genitals. The virus stays dormant in the nerves and may reactivate.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'Small, painful clusters of blisters around the mouth, genitals or anus.',
          'The blisters turn into shallow ulcers and then heal.',
          'Itching, tingling or burning before the ulcers appear.',
          'Pain when urinating if the sores are near the opening of the urethra.',
          'In the first episode there may be fever, body aches, headache and swollen lymph nodes.',
          'Episodes may recur, and they often become shorter or less severe over time.',
        ],
        note: {
          tone: 'info',
          text: 'Many people have no clear symptoms, and the virus can be transmitted even without visible ulcers, although the risk of transmission is higher during an episode.',
        },
      },
      {
        title: 'Diagnosis, treatment and prevention',
        paragraphs: [
          'A PCR swab taken directly from an active ulcer or blister is among the most important ways to confirm a herpes diagnosis.',
          'Antiviral medicines such as acyclovir or valacyclovir can reduce the length and frequency of episodes and the chance of transmission, but they do not eliminate the virus. Avoid sexual or oral contact while sores or warning symptoms are present, and use barrier methods knowing that they do not cover all the skin that may carry the virus.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Herpes swab from an active ulcer', value: 'HSV PCR Swab' }],
    sourceIds: ['cdc-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes HSV herpes simplex oral genital ulcers blisters pain itching burning tingling fever glands PCR acyclovir valacyclovir',
  },
  {
    id: 'chlamydia',
    slug: 'chlamydia',
    category: 'bacterial',
    kicker: 'Bacterial infection',
    title: 'Chlamydia',
    englishTag: 'Chlamydia',
    shortLabel: 'Chlamydia',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A bacterial infection caused by Chlamydia trachomatis, which may affect the cervix, urethra, rectum or throat. Many people have no symptoms.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'In women: unusual vaginal discharge, burning when urinating, bleeding between periods or after sex, lower abdominal pain or pain during sex.',
          'In men: discharge from the penis, burning when urinating, pain or swelling in one or both testicles, which is less common.',
          'Rectal infection: pain, discharge or bleeding from the anus, and it may cause no symptoms.',
          'Throat infection: often no symptoms, and sometimes a sore throat.',
        ],
        note: {
          tone: 'note',
          text: 'If left untreated, it can cause pelvic inflammatory disease and fertility complications in some women, and can cause epididymitis in men.',
        },
      },
      {
        title: 'Diagnosis and treatment',
        paragraphs: [
          'A nucleic acid amplification test (NAAT) is usually used. The sample should be taken from the site of exposure (genitals, rectum or throat), because a urine test alone is not always enough if there was oral or anal exposure.',
          'Chlamydia is treatable with antibiotics chosen by the doctor. Partners should be assessed and treated when needed, and sex should be avoided until treatment is completed as the doctor instructs.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Chlamydia test', value: 'Chlamydia NAAT' }],
    sourceIds: ['cdc-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'chlamydia trachomatis discharge burning urination testicular pain pelvic pain bleeding between periods rectal pain rectal bleeding NAAT swab',
  },
  {
    id: 'gonorrhea',
    slug: 'gonorrhea',
    category: 'bacterial',
    kicker: 'Bacterial infection',
    title: 'Gonorrhoea',
    englishTag: 'Gonorrhea',
    shortLabel: 'Gonorrhoea',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A bacterial infection caused by Neisseria gonorrhoeae, which may affect the genitals, rectum, throat and eyes. There may be no symptoms, especially in some cervical or throat infections.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'In men: discharge from the penis that may be white, yellow or green, burning or pain when urinating, and sometimes testicular pain or swelling.',
          'In women: increased or changed vaginal discharge, burning when urinating, bleeding between periods or after sex, and lower abdominal or pelvic pain.',
          'Rectum: discharge, itching, pain, bleeding, or pain when passing stool.',
          'Throat: there may be throat inflammation or pain, but the infection often has no symptoms.',
        ],
        note: {
          tone: 'note',
          text: 'Untreated infection can lead to pelvic inflammatory disease or fertility complications, and rarely can spread to the blood or joints. Antibiotic resistance is increasing, so do not use an antibiotic on your own.',
        },
      },
      {
        title: 'Diagnosis and treatment',
        paragraphs: [
          'It is usually diagnosed with a NAAT from the site of exposure (genitals, throat or rectum); a urine test alone is not always enough. The doctor determines treatment according to the latest guidelines and resistance patterns, and testing for chlamydia may also be needed.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonorrhoea test', value: 'Gonorrhea NAAT' }],
    sourceIds: ['cdc-gonorrhea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'gonorrhoea gonorrhea Neisseria purulent discharge yellow green burning urination testicle pelvis rectal bleeding sore throat eye antibiotic resistance NAAT',
  },
  {
    id: 'mgen',
    slug: 'mgen',
    category: 'bacterial',
    kicker: 'Bacterial infection',
    title: 'Genital mycoplasma',
    englishTag: 'Mycoplasma genitalium',
    shortLabel: 'Mycoplasma',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A bacterium that may affect the cervix or urethra, and may affect the rectum. It spreads mostly through vaginal or anal sex, and the role of oral transmission is not yet settled.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'Vaginal or penile discharge.',
          'Burning or pain when urinating.',
          'Bleeding after sex or between periods in some women.',
          'Pelvic pain or signs of cervicitis in some cases.',
          'Many infections cause no symptoms.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Important note on testing and treatment',
      text: 'A molecular test is used when there is a medical reason. The bacterium may be resistant to some antibiotics, so the doctor must determine treatment; random testing or self-treatment is not advised.',
    },
    testNameCopy: [{ label: 'Mycoplasma test', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'genital mycoplasma Mycoplasma genitalium Mgen discharge burning urination bleeding after sex cervix urethra antibiotic resistance',
  },
  {
    id: 'chancroid',
    slug: 'chancroid',
    category: 'bacterial',
    kicker: 'A less common bacterial infection',
    title: 'Chancroid',
    englishTag: 'Chancroid',
    shortLabel: 'Chancroid',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A less common bacterial infection spread by sexual contact, usually marked by a painful genital ulcer that may come with painful swelling of the inguinal lymph nodes.',
    callout: {
      tone: 'info',
      text: 'Any genital ulcer needs medical assessment and tests, because the appearance of the ulcer alone cannot distinguish chancroid from syphilis and herpes.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 1,
    searchKeywords: 'chancroid painful ulcer swollen lymph nodes genital ulcer',
  },
  {
    id: 'lgv',
    slug: 'lgv',
    category: 'bacterial',
    kicker: 'A less common bacterial infection',
    title: 'Lymphogranuloma venereum (LGV)',
    englishTag: 'LGV',
    shortLabel: 'LGV',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'A bacterial infection caused by certain types of chlamydia bacteria. It may cause a small transient genital ulcer, or swelling and pain in the lymph nodes, or inflammation, pain or discharge in the rectum.',
    callout: {
      tone: 'info',
      text: 'Any persistent anal pain or swelling of the lymph nodes needs medical assessment and specialist tests, because the appearance and symptoms alone do not identify the cause.',
    },
    sourceIds: ['who-sti', 'cdc-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 1,
    searchKeywords: 'LGV lymphogranuloma venereum chlamydia proctitis anal pain swollen glands',
  },
  {
    id: 'trich',
    slug: 'trich',
    category: 'parasitic',
    kicker: 'Parasitic infection',
    title: 'Trichomoniasis',
    englishTag: 'Trichomoniasis',
    shortLabel: 'Trichomoniasis',
    icon: 'bug',
    isInfection: true,
    summary:
      'A parasitic infection caused by Trichomonas vaginalis, spread mostly through sexual contact. Most people have no symptoms.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'In women: vaginal discharge that may be increased, thin, or yellow/green and sometimes noticeably odorous; itching, redness or pain in the genital area; burning when urinating or pain during sex.',
          'In men: itching or irritation inside the penis, burning after urinating or ejaculating, or discharge from the penis.',
        ],
      },
      {
        title: 'Testing',
        paragraphs: [
          'Trichomoniasis is diagnosed with a laboratory test on a sample or swab (such as NAAT), and testing for other sexually transmitted infections at the same time may also be done.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Symptoms may come and go, and the infection may persist without treatment. It can be treated with an antiparasitic medicine prescribed by a doctor, and the partner or partners should be assessed to avoid reinfection.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'trichomoniasis trichomonas parasite frothy discharge fishy odour itching redness burning urination pain ejaculation',
  },
  {
    id: 'other',
    slug: 'other',
    category: 'parasitic',
    kicker: 'Parasitic and skin infections',
    title: 'Other infections that may be linked to sexual contact',
    englishTag: 'Lice / Scabies / Molluscum',
    shortLabel: 'Other skin infections',
    icon: 'bug',
    isInfection: true,
    summary:
      'Alongside the main infections, there are parasites and skin conditions that can spread during intimate skin contact, although not all of them are limited to sexual transmission.',
    subsections: [
      {
        title: 'Pubic lice',
        paragraphs: [
          'Small insects that live in pubic hair and can spread through intimate body contact or sometimes by sharing clothes and bedding. The main symptoms are intense itching and the presence of insects or tiny eggs attached to the hair. Treatment needs a dedicated preparation and washing clothes and bedding as the pharmacist or doctor instructs.',
        ],
      },
      {
        title: 'Scabies',
        paragraphs: [
          'Caused by a tiny mite that burrows into the surface layer of the skin. It spreads mostly through direct, prolonged skin contact, and may occur during sex. It causes intense itching that is worse at night, and a rash or fine lines between the fingers or around the wrist, waist and genitals. The person affected and close contacts need assessment and treatment at the same time.',
        ],
      },
      {
        title: 'Molluscum contagiosum',
        paragraphs: [
          'A viral skin infection that causes small, round, smooth bumps, often with a central dimple. It can spread through direct skin contact, including sexual contact, but it is not limited to sexual transmission.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    symptomTags: ['rash'],
    readingMinutes: 2,
    searchKeywords:
      'other infections pubic lice scabies molluscum contagiosum night itching smooth bumps',
  },
  {
    id: 'lookalikes',
    slug: 'lookalikes',
    category: 'lookalikes',
    kicker: 'Not necessarily sexually transmitted',
    title: 'Conditions that resemble sexually transmitted infections',
    englishTag: 'BV / Candidiasis / UTI',
    shortLabel: 'Look-alike conditions',
    icon: 'stethoscope',
    summary:
      'Some common symptoms such as discharge, itching or burning when urinating may come from conditions that are not necessarily sexually transmitted. Medical assessment is the accurate way to tell them apart.',
    subsections: [
      {
        title: 'Bacterial vaginosis (BV)',
        paragraphs: [
          'Caused by a disturbance in the balance of the bacteria naturally present in the vagina, and not a sexually transmitted infection in the traditional sense. It may cause unusual discharge or odour, and may have no symptoms.',
        ],
      },
      {
        title: 'Candidiasis (yeast / thrush)',
        paragraphs: [
          'A common fungal infection that may cause itching, redness or unusual discharge. It is not necessarily a sexually transmitted infection, and may be linked to several factors such as antibiotics or hormonal changes.',
        ],
      },
      {
        title: 'Urinary tract infection (UTI)',
        paragraphs: [
          'May cause burning when urinating, a frequent urge to urinate or lower abdominal pain, symptoms that resemble chlamydia or gonorrhoea. It is not necessarily sexually transmitted, and usually needs a urine test and medical assessment.',
        ],
      },
    ],
    callout: {
      tone: 'safe',
      title: 'A reassuring reminder',
      text: 'Burning, itching or discharge does not automatically mean a sexually transmitted infection. A calm medical check helps identify the right cause and get the right treatment.',
    },
    symptomTags: ['discharge', 'burning-urine', 'pain'],
    readingMinutes: 2,
    searchKeywords:
      'look-alike conditions bacterial vaginosis BV candidiasis yeast thrush urinary tract infection UTI burning urine itching discharge',
  },
];
