import type { GuideCategory, GuideSection } from '../../../data/types';
import { oralSectionEn } from './oral';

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
    id: 'conscription-exemption',
    slug: 'conscription-exemption',
    category: 'basics',
    kicker: 'Rights and procedures in Egypt',
    title: 'Compulsory conscription for people living with HIV',
    englishTag: 'Conscription exemption — Egypt',
    shortLabel: 'Conscription & exemption',
    icon: 'scale',
    summary:
      'The procedures for exemption from compulsory military conscription for people living with HIV in Egypt, step by step as set out in a community awareness poster, with tips for protecting your privacy during examinations and tests. Procedures can change, so check the current steps before you start.',
    subsections: [
      {
        title: 'Exemption procedures, step by step',
        bullets: [
          'Referral to a higher committee and examination by a doctor; you can tell the doctor about your condition, while keeping your privacy when your test result is shown.',
          'A blood sample is taken for virus testing.',
          'Signing in a register, and your paper is stamped in red.',
          'Examination at all the other clinics.',
          'Handing in Form 110 and the card for the higher internal-medicine committee, plus two copies of your ID card (both sides of the card on the same side).',
          'Receiving a blue form stating your health condition.',
          'Going to Kobri El-Qobba Hospital for the test.',
          'Receiving a green “medically unfit” card at conscription; ask for the phrase “unable to earn a living” to be changed if it appears.',
          'Buying a medical form and filling it in.',
        ],
        note: {
          tone: 'info',
          text: 'These steps are as set out in an awareness poster shared by people living with HIV from their own experience; they are not legal advice and do not guarantee a particular outcome.',
        },
      },
      {
        title: 'Privacy tips',
        bullets: [
          'Do not read the test result aloud in front of the nurse.',
          'You do not need to go to the authority if you are nominated as an officer, since you have already been examined by the higher committee.',
          'You can ask to speak to the doctor in private when your test result is shown, so you can protect your privacy.',
        ],
      },
      {
        title: 'Before you start',
        paragraphs: [
          'Conscription and exemption procedures can change from time to time, and details may differ from place to place. Check the current steps with the conscription authority or a trusted organisation before you start, and if you need advice or guidance, Merit can help you on WhatsApp.',
        ],
      },
    ],
    symptomTags: [],
    readingMinutes: 3,
    searchKeywords:
      'conscription exemption military Egypt people living with HIV higher committee Kobri El-Qobba medically unfit Form 110 green card تجنيد إعفاء متعايشين',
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
      'Sex with a person living with HIV who is on effective treatment and has had an undetectable viral load for at least six months, while taking treatment as prescribed.',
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
        title: 'When should you test?',
        paragraphs: [
          'The time between exposure and the point at which a particular test can detect the infection differs by test type. It is not a fixed 72-hour dormancy, and it differs by test type:',
        ],
        bullets: [
          'PCR test (NAT): usually 10 to 33 days.',
          'Fourth-generation rapid test: 14 days.',
          'Third-generation test: 28 days.',
          'Second-generation test: 56 days.',
        ],
        note: {
          tone: 'note',
          text: 'The window differs by test type and sample, and a negative result before the window ends is not final; retest once the right period for that test has passed, and follow the retesting timing your service provider sets, based on the date of exposure and the type of test.',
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
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: HIV itself has no distinctive look on the skin or genitals, and there is no sign you can see and call an infection. In the first weeks, some people get a flu-like illness: fever, sore throat, a red rash often on the chest and back, small mouth ulcers, and swollen lymph glands.',
          'What it feels like: early on you may feel generally unwell, with muscle and joint aches and headache — or feel nothing at all. Then comes a long stage with no symptoms, where the person looks completely healthy while living with HIV.',
          'Its forms: acute infection (the first illness), then a silent chronic stage for years, then — without treatment — an advanced stage where immunity weakens and opportunistic infections appear, such as pneumonia, thrush of the mouth or gullet, or severe weight loss. With modern treatment, people can live a normal life.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Infection happens in practice when the virus reaches the blood or mucous membranes: during vaginal or anal sex without a condom with a partner living with HIV whose viral load is not suppressed, when sharing injecting equipment contaminated with blood, or from mother to child during pregnancy, birth or breastfeeding. Once inside, the virus targets CD4 immune cells and multiplies within them.',
          'The first weeks may pass with no symptoms at all, or with flu-like symptoms as in the symptoms section above. After that, a person may live for years without symptoms while the virus gradually weakens the immune system. Without treatment, susceptibility to opportunistic infections and some cancers increases; that is the advanced stage called AIDS.',
        ],
        bullets: [
          'Get tested after any possible exposure, keeping the timing mentioned above in mind; and if the exposure was very recent, ask for a PEP assessment immediately without waiting for a test result.',
          'Get tested if a sexual partner or injecting partner has been diagnosed with HIV, or when another sexually transmitted infection is diagnosed.',
          'Testing also matters during pregnancy or when planning one, because care and treatment greatly reduce the chance of the virus passing to the baby.',
          'Even without symptoms, testing is the only way to know your status, and early diagnosis allows treatment to start before the immune system is damaged.',
        ],
      },
      {
        title: 'HIV versus AIDS, and when does AIDS develop?',
        paragraphs: [
          'HIV (human immunodeficiency virus) is the virus that causes AIDS. HIV is the infection itself; AIDS is not another virus or another name for HIV — AIDS is the advanced stage of the infection, when the immune system is severely damaged and can no longer fight infections and illnesses it once could.',
        ],
        bullets: [
          'Without treatment, AIDS usually develops years after HIV infection — often 8 to 10 years or more, and the timing varies from person to person; some progress faster, some slower.',
          'At this stage the CD4 immune cell count falls very low, and opportunistic infections or certain cancers appear, which define the AIDS stage.',
          'Not everyone with HIV has AIDS: most people who start treatment early and stay on it never develop AIDS and live a near-normal lifespan.',
          'Early treatment prevents AIDS: the sooner HIV treatment starts and the viral load stays suppressed, the more the immune system is protected and progression is prevented.',
          'An anal fissure can increase the risk of acquiring HIV, because broken skin and blood make it easier for the virus to enter, especially during anal sex without a condom.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is still no treatment that cures HIV completely, but the infection can be controlled to a great extent with antiretroviral therapy. This guide does not set out specific drug regimens; the doctor chooses the regimen that suits each person, and treatment is usually started as soon as possible after diagnosis, without waiting for symptoms or for CD4 cells to fall.',
        ],
        bullets: [
          'Taking treatment every day as prescribed is essential; missing doses can let the virus multiply again and develop resistance that makes later treatment harder.',
          'Response is followed with viral load and CD4 count tests, to confirm the virus is suppressed and to check the state of the immune system.',
          'Tell your doctor about every medicine and supplement you take, as some interact with HIV treatment. Do not stop or change treatment on your own even if side effects are troublesome; there are usually better-suited alternatives.',
          'Treatment continues for life, and while the viral load stays suppressed the virus is not passed on sexually, as explained in the U=U section at the top of this page.',
          'Sexual partners should be tested, and should ask a doctor which pre- or post-exposure prevention options suit them.',
        ],
        note: {
          tone: 'note',
          text: 'Deciding on treatment and following it up are done with a medical care provider, and treatment is not started or changed without their advice.',
        },
      },
      {
        title: 'After infection and U=U',
        paragraphs: [
          'Viral load and the number of virus copies in the blood, the U=U principle (undetectable = untransmittable), and healthy life after infection are all in their own guide article: “After infection and U=U” (/guide/living-with-hiv-uu).',
        ],
      },
      {
        title: 'Women, people with a vagina, and HIV: your rights and health',
        paragraphs: [
          'HIV is not a “men’s disease” and not a moral stigma. Women and people with a vagina can acquire HIV, and can live full, healthy lives with treatment. An infection says nothing about your behaviour, and nobody has the right to judge or blame you — your health and rights matter more than gossip.',
        ],
        bullets: [
          'You have the right to insist on a condom and to refuse any sex without your full consent. Negotiating condom use is a right; a partner who refuses or pressures you is using coercion, not love — your safety comes first.',
          'After violence, rape or forced sex, seek a PEP assessment immediately within 72 hours, HIV and other STI testing, and emergency contraception if needed — without blame, and without being forced to share details you do not want to share.',
          'In pregnancy, testing and treatment greatly reduce the chance of HIV passing to the baby. You have the right to respectful, confidential care and to make pregnancy, birth and breastfeeding decisions with clear information and no coercion.',
          'Hormonal contraception prevents pregnancy but does not protect against HIV; internal or external condoms protect against infection. Ask about PrEP if your risk is high — prevention is your right, not a privilege.',
          'Stigma and fear of family or partner reactions stop many people testing and treating. Testing and treatment are confidential, and Merit offers HIV and syphilis testing every day in complete privacy — ask for Dr Ali there.',
          'If you live with HIV, you have the right to safe, pleasurable sex: with consistent treatment and an undetectable viral load, HIV is not passed on sexually (U=U). Your sexual health is part of your health, not a luxury.',
        ],
      },
      {
        title: 'Disability pension and social support',
        paragraphs: [
          'If your health condition means there is no work that suits you, community-shared procedures in Egypt describe two routes to financial support. This is general information, not legal advice.',
        ],
        bullets: [
          'If you have an insurance file: go to the insurance district that holds the insured person’s file and submit a request to be presented to the five-member committee, attaching a report from a fever hospital stating the HIV infection.',
          'If you have no insurance file, or you receive a pension as a beneficiary of a deceased parent: you may apply for the Takaful wa Karama pension for people with chronic diseases through the social unit for your place of residence, with copies of a valid national ID card, a fever-hospital report stating the HIV infection, and the programme’s application details about the family’s social circumstances. The family or individual must be below the poverty line and have no fixed monthly income, insurance pension, or monthly social-security assistance.',
        ],
        note: {
          tone: 'note',
          text: 'Procedures and conditions can change, so check the current steps and documents with the insurance district or social unit before applying. Merit can advise and point you in the right direction on WhatsApp.',
        },
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Possible exposure in the last 72 hours?',
      text: 'Go now to the nearest medical facility that can assess whether you need PEP, without waiting for symptoms or a test result, and message us on WhatsApp 01155890128 at the same time, because Merit provides PEP free of charge and every hour counts.',
    },
    testNameCopy: [
      { label: 'Nucleic acid test', value: 'HIV NAT' },
      { label: 'Laboratory antigen/antibody test', value: 'HIV Ag/Ab (4th Gen)' },
    ],
    sourceIds: ['aidsmap-hiv-testing', 'aidsmap-pep', 'aidsmap-prep', 'aidsmap-uu', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 7,
    searchKeywords:
      'HIV human immunodeficiency virus AIDS immunity CD4 fever rash swollen glands night sweats weight loss PrEP PEP 2-1-1 U=U undetectable untransmittable window 10 33 14 28 56 NAT PCR rapid home test disability pension Takaful Karama social support',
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
          'The vaccine is recommended for those at higher risk: men who have sex with men, people who use drugs, people with chronic liver disease or HIV, travellers to areas where the virus spreads, and household contacts of an infected person. Two doses over 6 months.',
        ],
        note: {
          tone: 'note',
          text: 'The doctor may also request liver enzymes and bilirubin, and in some cases a PCR test for the virus; the result is interpreted together with the exposure history and symptoms.',
        },
      },
      {
        title: 'Prevention',
        paragraphs: [
          'An effective vaccine prevents hepatitis A. Vaccination, good handwashing and using suitable barriers are among the most important means of protection.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: the standout sign is jaundice — yellowing of the whites of the eyes and the skin — with dark, tea-coloured urine and pale stools. Some people also get a mild rash or skin redness.',
          'What it feels like: tiredness and sluggishness, nausea and loss of appetite, an ache or heaviness in the upper right abdomen where the liver is, and mild fever. Some people itch as the jaundice appears.',
          'Its forms: children often have no obvious symptoms, while adults usually feel it more clearly. Hepatitis A is always acute and never becomes chronic; very rarely it can be severe and affect liver function.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'The virus leaves the body in the stool of an infected person, and infection happens when a tiny amount of it reaches the mouth: through hands not washed well after the toilet, contaminated food or water, close household contact, or oral-anal contact during sex. The incubation period is usually 14 to 28 days before symptoms appear, and a person can pass the infection to others before feeling ill.',
          'The infection may pass with no symptoms, especially in children, while adults usually show symptoms more clearly, as in the symptoms section above. Hepatitis A does not turn into chronic liver disease, but it can rarely cause acute liver failure, and that risk rises with older age or pre-existing liver disease.',
        ],
        bullets: [
          'Get tested if the eyes or skin turn yellow, or if dark urine comes with fatigue and nausea, as symptoms alone cannot tell it apart from other types of hepatitis.',
          'Get tested or see a doctor if you are a close household contact or a sexual partner of a confirmed case, even if no symptoms have appeared yet.',
          'Anyone who has never been infected and has not had the vaccine can catch it; someone who has recovered from the infection or completed vaccination usually has immunity.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is no specific antiviral treatment for hepatitis A, and the vaccine is a means of prevention, not a treatment for an existing infection. Treatment is supportive: rest, enough fluids, balanced nutrition, and medical follow-up until the liver recovers.',
        ],
        bullets: [
          'Avoid unnecessary medicines that can affect the liver, including paracetamol (acetaminophen); an inflamed liver handles it differently, so it should only be used under medical advice. Avoid alcohol while ill.',
          'While infectious: wash your hands well after the toilet and before eating, do not prepare food for others, and avoid sex until your doctor tells you that you are no longer infectious.',
          'Close contacts and partners may need post-exposure prevention (vaccine and/or immunoglobulin) given within two weeks of exposure; see a care provider quickly and do not wait for symptoms.',
          'Hospital care is needed only in severe illness, such as persistent vomiting, dehydration, or signs of acute liver failure.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Most people recover fully, although fatigue and loss of appetite may take weeks or months to fade. After recovery, a person usually gains lifelong immunity, so they do not catch hepatitis A again, and the virus does not stay in the body as a chronic infection.',
        ],
        bullets: [
          'In some people symptoms return in a milder form after an initial improvement and then go away; tell your doctor if that happens, or if recovery takes longer than you expected.',
          'Your doctor may repeat liver enzymes and bilirubin to confirm improvement; ask about when you can fully return to work or study, or to preparing food for others.',
          'Tell your household contacts and your partner so they can see a doctor about testing or post-exposure prevention, without embarrassment; the infection spreads easily in daily life and does not mean poor personal hygiene.',
          'Seek urgent care for worsening yellowing, confusion or unusual sleepiness, persistent vomiting that stops you drinking fluids, severe abdominal pain, or unexplained bleeding or bruising.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hepatitis A test', value: 'Anti-HAV IgM / Total' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 4,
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
        bullets: [
          'Vaccination is available for adults: 3 doses over 6 months (0, 1 and 6) with most vaccines, and some vaccines need only two doses; follow your doctor\'s schedule.',
          'A pregnant woman needs an HBsAg test, and a baby born to a mother carrying the virus receives the vaccine with immunoglobulin in the first hours after birth.',
          'An unvaccinated partner exposed sexually to someone with the infection needs prompt vaccination, and sometimes immunoglobulin, as the doctor assesses.',
          'Incubation averages 90 days (60 to 150), so a very early test may not show the infection; the doctor sets when to retest.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: most people have no visible sign at all. Those who do get symptoms show jaundice (yellowing of the eyes and skin), dark urine and pale stools — like other forms of hepatitis.',
          'What it feels like: general tiredness, nausea, loss of appetite, and a mild ache in the upper right abdomen. Chronic infection is usually silent for years and the person feels normal.',
          'Its forms: an acute infection that clears in most adults, or a chronic infection that stays in the body and can, over years, cause liver scarring or liver cancer without you feeling it. In advanced stages, swelling of the abdomen or legs and obvious yellowing can appear.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Infection happens when blood, semen or vaginal fluids from a person with hepatitis B reach the body of someone who is not immune: during sex without a condom, when sharing injecting equipment or sharp instruments contaminated with blood such as razors, or from a mother to her baby at birth. Symptoms may take months to appear, as in the testing and vaccination section above, and many people feel nothing at all.',
          'In most adults the body clears the acute infection and gains immunity, but in some people — and far more often when infection happens at birth or in early childhood — the infection persists and becomes chronic. Without follow-up or treatment, chronic inflammation can over the years lead to liver cirrhosis, liver failure or liver cancer, even with no clear symptoms along the way.',
        ],
        bullets: [
          'Get tested if you are unvaccinated and have had sex without a condom with a partner whose status you do not know, have shared injecting equipment or sharp instruments, or your partner or a household contact has the infection.',
          'Testing matters in pregnancy, before any treatment that weakens the immune system, and when liver enzymes are raised without a clear cause.',
          'Having no symptoms does not mean having no infection, and does not prevent transmission; only a blood test can show whether you are infected, immune, or in need of vaccination.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is no specific treatment for acute hepatitis B; care is supportive, with monitoring of the liver until the body clears the virus. Chronic infection, on the other hand, can be controlled but usually not cured completely: oral antiviral medicines, such as tenofovir or entecavir, suppress the virus multiplying and reduce liver damage and its complications, but in most cases they do not eliminate it for good. The vaccine is a means of prevention, not a treatment for an existing infection.',
          'Not everyone with chronic infection starts treatment straight away; the doctor assesses the viral load, liver enzymes and degree of liver scarring to decide whether treatment is needed and when, with follow-up continuing even if medication has not started yet.',
        ],
        bullets: [
          'Most people who start treatment for chronic infection stay on it for life, and it is not stopped or changed without medical follow-up, because stopping suddenly can cause a severe flare of liver inflammation.',
          'The 2024 WHO guidelines widened who needs treatment; estimates suggest more than half of people with chronic infection may meet the treatment criteria.',
          'In Egypt, hepatitis B treatment is provided free of charge at the treatment centres of the National Committee for Control of Viral Hepatitis (NCCVH), with no cost sharing by the patient.',
          'Sexual partners and household contacts should be tested and those who are not immune vaccinated, and condoms used until the partner\'s immunity is confirmed. Avoid alcohol and sharing sharp instruments.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Someone whose body has cleared the acute infection usually gains immunity that protects them from a new infection. Chronic infection, however, needs long-term follow-up even when you feel completely well, because the state of the liver can change silently over time.',
        ],
        bullets: [
          'Regular follow-up includes liver enzymes, viral load and assessment of liver scarring, plus periodic screening for early detection of liver cancer for those at higher risk, as your doctor advises.',
          'Tell any doctor treating you that you have, or have had, hepatitis B before immune-suppressing treatments, because the virus can become active again with them and needs special prevention.',
          'Ask your doctor about vaccination against hepatitis A if you are not immune, as an added infection in an already inflamed liver can be more severe.',
          'Tell your partner and household contacts so they can be tested and vaccinated if needed; this protects them, and having hepatitis B is common and no cause for embarrassment.',
          'Seek urgent care for worsening yellowing, confusion or unusual sleepiness, swelling of the abdomen or legs, vomiting blood or black stool, or severe abdominal pain.',
        ],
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
    readingMinutes: 4,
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
        title: 'Testing and prevention',
        paragraphs: [
          'Testing usually starts with anti-HCV antibodies, and if positive an HCV RNA test is used to show whether there is an active infection.',
          'There is no approved vaccine for hepatitis C yet; prevention means avoiding shared injecting equipment and blood-contaminated instruments.',
        ],
        bullets: [
          'Window period: HCV RNA shows up about 1 to 2 weeks after exposure, while anti-HCV antibodies can take 8 to 11 weeks; an early negative does not rule out infection.',
          'In Egypt the "100 Million Seha" campaign expanded free hepatitis C testing and treatment, and the World Health Organization validated Egypt as the first country to reach the "gold tier" on the path to eliminating the virus (2023).',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: hepatitis C usually has no look and no visible sign; jaundice is uncommon. You can live with it for years and look completely normal.',
          'What it feels like: most people feel nothing. Some notice general tiredness or sluggishness with no clear cause — a non-specific feeling that happens with many other things too.',
          'Its forms: an acute infection that is usually silent, which in most people becomes a chronic infection that slowly damages the liver over years and can lead to scarring or liver cancer. That is why testing is the only way to know.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Infection happens when blood contaminated with the virus reaches another person\'s blood: most often when sharing injecting equipment or its accessories, or using unsterile sharp instruments in medical or cosmetic procedures such as tattooing and piercing. Sexual transmission is less common, and its likelihood rises with practices that involve blood exposure; the virus can also pass from a mother to her baby in less common cases.',
          'Acute infection usually has no symptoms, and some people\'s bodies clear the virus on their own. In many people, though, the infection persists and becomes chronic silently for years, and untreated chronic inflammation can lead to liver cirrhosis, liver failure or liver cancer.',
        ],
        bullets: [
          'Get tested if you have ever injected or shared injecting equipment, had a procedure with unsterile instruments, have a partner with the infection, or your liver enzymes are raised without a clear cause.',
          'Testing also matters for people living with HIV and in pregnancy, because finding the infection early allows treatment before the liver is damaged.',
          'Keep the window period mentioned above in mind when timing a test after a recent exposure, and ask your doctor about when to retest.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Hepatitis C can be cured in most cases: modern oral direct-acting antiviral treatments cure more than 95% of cases in many settings. The doctor chooses the right treatment after confirming active infection with an HCV RNA test and assessing the state of the liver; there are no doses or course lengths to prescribe for yourself.',
        ],
        bullets: [
          'Taking treatment consistently and completing it as your doctor prescribed is essential for cure, and tell your doctor about every medicine and supplement you take, because some interact with hepatitis C treatment.',
          'Avoid alcohol during and after treatment, as it adds to liver damage, and ask your doctor about any new medicine before taking it.',
          'There is no vaccine that protects against hepatitis C, so prevention means not sharing injecting equipment or sharp instruments, and using condoms especially where blood exposure is possible until your doctor confirms cure.',
          'People who shared injecting equipment with you or were exposed to your blood, and your sexual partner, should be tested, so that anyone who needs treatment gets it early.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Your doctor confirms cure with an HCV RNA test after treatment ends; ask about the right timing for retesting in your case. Cure does not give immunity: you can be infected again if you are exposed to contaminated blood once more, and a new infection can then be treated too.',
        ],
        bullets: [
          'Anti-HCV antibodies usually stay positive even after cure, and on their own they do not mean an active infection; if a new infection is suspected, the test needed is HCV RNA.',
          'If you had advanced scarring or cirrhosis of the liver before treatment, liver follow-up and periodic screening for early detection of liver cancer continue even after cure, as your doctor advises.',
          'Ask your doctor about vaccination against hepatitis A and B if you are not immune, keep a healthy weight, and avoid alcohol to protect the liver.',
          'Tell people who shared injecting equipment with you or were exposed to your blood so they can be tested; asking for a test is a step to protect them, and having hepatitis C is no cause for embarrassment.',
          'Seek urgent care for worsening yellowing, confusion or unusual sleepiness, swelling of the abdomen or legs, vomiting blood or black stool, or severe abdominal pain.',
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
    readingMinutes: 4,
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
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: a rash that goes through stages — red spots, raised bumps, fluid-filled blisters, then pus-filled spots often with a small dent in the middle, then scabs that fall off. Spots can appear on the face, palms and soles, or around the genitals and anus, ranging from a single spot to a widespread rash.',
          'What it feels like: the spots are often painful or tender to touch, sometimes with fever, muscle aches and painful swollen glands. Anal pain or trouble swallowing can happen depending on where the spots are.',
          'Its forms: some people get only a few spots in one place (such as the genital area), others a rash over the whole body. Spots in the same area are usually at the same stage, which helps tell it apart from chickenpox, where spots at different stages appear together.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Infection mainly happens through close direct contact with the rash, blisters, scabs or body fluids of a person with mpox, including during sex, kissing or prolonged hugging, and it can also spread through sharing contaminated bedding, towels or clothing. Condoms reduce some sexual risks, but they do not cover all the skin that can pass on the virus.',
        ],
        bullets: [
          'Symptoms usually begin within a week of exposure, and can start from 1 to 21 days afterwards; some people have no symptoms.',
          'A person can pass on the infection from the start of symptoms until all blisters have healed, the scabs have fallen off and a new layer of skin has formed, including blisters in the mouth, eyes, genitals and anus.',
          'Most people recover within weeks, but the illness can be more severe in young children, pregnant people and people with weakened immunity, especially with uncontrolled HIV; complications can include bacterial skin infection, eye or lung problems, or painful inflammation of the rectum or genitals.',
          'Seek testing and assessment if a new rash or blisters appear after close or sexual contact, especially with anal or genital pain, fever or swollen glands, and tell the care provider before you arrive so others are less exposed.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'There is as yet no antiviral treatment proven effective for mpox; the main treatment is supportive: controlling pain and fever, adequate nutrition and fluids, skin care, preventing secondary bacterial infection and treating any accompanying infection.',
        ],
        bullets: [
          'Painkillers and fever reducers such as paracetamol or ibuprofen can be used as needed, unless there is hepatitis or liver disease, in which case follow the doctor’s advice. Keep the skin clean and dry, and do not pop blisters or scratch scabs.',
          'Isolate from close and sexual contact until all blisters have fully healed, cover the rash and wear a well-fitting mask around others if you must be with them, and do not share bedding, towels or eating utensils.',
          'Some antivirals have received emergency use authorisations in some countries and are being assessed in studies; they are used in severe or high-risk cases under medical supervision. Severe cases, such as eye, brain or heart involvement, or widespread or growing rash, or severely weakened immunity or advanced HIV, need hospital care.',
          'Vaccination lowers the risk of infection before exposure, and can be given to contacts after exposure in the first days (up to 14 days if no symptoms have appeared).',
        ],
        note: {
          tone: 'note',
          text: 'It is preferable to see a specialist doctor for diagnosis and to follow up treatment, especially with a widespread rash, severe pain or signs of bacterial infection.',
        },
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Once all scabs have fallen off, new skin has formed and blisters in the mouth, eyes, genitals and anus have healed, a person is usually no longer considered infectious. Marks, changes in skin colour or scars may remain and usually improve gradually over time; protect new skin from friction and sun, and do not shave over areas that have not fully healed.',
        ],
        bullets: [
          'Tell close contacts and sexual partners so they can watch for symptoms, seek assessment, and ask a doctor whether post-exposure vaccination is suitable for them.',
          'A previous infection probably gives some protection, but it does not guarantee you cannot get mpox again; discuss with a doctor whether vaccination would help if you are in a group at risk. Using condoms is advised as a precaution for up to 12 weeks after recovery.',
          'Seek urgent care for eye pain or a change in vision, difficulty breathing, rapidly spreading blisters or severe pain, increasing redness, pus or returning fever, or difficulty urinating or swallowing.',
        ],
        note: {
          tone: 'safe',
          text: 'The isolation period can be hard emotionally and socially, and that is normal. Ask people you trust for support, and remember that this is an infection needing care, not a reason for shame or blame.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Avoid direct skin contact with any unexplained rash or blisters, and consult a health care provider for assessment.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 4,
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
        title: 'Diagnosis',
        paragraphs: [
          'Diagnosis usually relies on blood tests such as RPR or VDRL together with a suitable confirmatory test, and the doctor determines the stage from the results, the examination and your health history.',
        ],
        bullets: [
          'In primary syphilis the blood test can be negative in the first days of the sore; if the sore is suspicious and the test negative, the doctor repeats the test or relies on the clinical exam.',
          'When syphilis is diagnosed, testing for HIV and other sexually transmitted infections is also recommended.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: in the primary stage, usually a single ulcer — round, with slightly firm edges and a clean base, small to medium in size, where the bacteria entered (genitals, anus or mouth). In the secondary stage, a body rash that shows especially on the palms and soles, sometimes with flat moist growths around the anus and genitals, white patches in the mouth, and patchy hair loss.',
          'What it feels like: the first ulcer usually does not hurt at all — which is why many people never notice it. The secondary rash usually does not itch, and may come with mild fever, tiredness and swollen glands.',
          'Its forms: primary (ulcer), secondary (widespread rash), latent (no symptoms, only tests show it), and late, which after years without treatment can affect the heart, blood vessels and nerves. The ulcer and rash disappear on their own, and their disappearance does not mean cure.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Infection happens through direct contact with an infectious sore or lesion during vaginal, anal or oral sex. The sore may be hidden inside the vagina, rectum or mouth and is often painless, so the person may not notice it. Condoms reduce the risk, but they do not cover every area where a sore may be. Skin-to-skin contact can transmit skin viruses and bacteria such as herpes, syphilis and HPV, even without penetration; condoms reduce the risk but do not cover all the skin.',
        ],
        bullets: [
          'The sore usually appears weeks after exposure and may disappear on its own without the infection clearing; many people have no symptoms or do not notice them, and in the latent stage there are no symptoms but a blood test detects the infection.',
          'Without treatment, syphilis can affect the heart, blood vessels, brain and nerves years later, and it can affect the eye or ear at any stage of infection.',
          'In pregnancy, untreated syphilis can pass to the fetus and cause miscarriage, stillbirth or premature birth, or a baby may be born with congenital syphilis, which can cause long-term health problems.',
          'Get tested if a sore or rash appears, especially on the palms or soles, if a partner has syphilis, during pregnancy, or as part of routine sexually transmitted infection screening even without symptoms.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Syphilis is curable, and penicillin is the main treatment; the plan differs by stage, pregnancy and health status. However, damage that occurred before treatment may not fully reverse. Treatment and follow-up are best done with a specialist doctor, because penicillin allergy is possible; in that case the doctor prescribes a suitable alternative.',
        ],
        bullets: [
          'In pregnancy, penicillin is the only treatment with proven efficacy, and if there is a penicillin allergy, desensitisation is done in hospital and then penicillin is given; it is not replaced with another drug in pregnancy.',
          'Telling sexual partners, and assessing and treating them if needed, is essential even if they have no symptoms, to prevent reinfection and spread; the doctor will advise which partners need this based on the stage of infection.',
          'Avoid sex until treatment is complete, any sores have healed and the doctor says you can resume; the same applies to partners until they have been assessed and treated if needed.',
          'After starting treatment, fever, chills, headache or muscle aches may appear within the first day, or a rash may temporarily worsen; this is a known reaction called Jarisch-Herxheimer, it usually settles quickly and is not a drug allergy. Seek urgent care for difficulty breathing, swelling or a severe rash.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Follow-up after treatment is part of the cure, even if symptoms have completely disappeared. Telling partners is a step to protect them and to protect you from reinfection, not a matter of blame.',
        ],
        bullets: [
          'Keep the blood test appointments the doctor sets to confirm that infection markers are falling and treatment is working. Some confirmatory tests can stay positive after successful treatment, so do not interpret results on your own without the doctor.',
          'Treatment does not give lasting immunity; reinfection is possible if you are exposed again. Condoms, routine screening and partner treatment reduce this risk.',
          'If you are pregnant or planning pregnancy, tell the doctor about the past infection and treatment so you can be followed up and the newborn tested if needed.',
          'Seek urgent care for a change in vision or hearing, eye pain, severe headache, weakness, numbness or balance problems, or a returning sore or rash.',
        ],
        note: {
          tone: 'safe',
          text: 'Syphilis is a common, treatable infection; it does not define your worth and is no cause for shame. What matters is completing treatment and follow-up and protecting partners.',
        },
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
    readingMinutes: 5,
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
        title: 'Testing and prevention',
        paragraphs: [
          'There is no single approved test that detects all HPV types in everyone; cervical screening is used according to age and local guidelines.',
        ],
        bullets: [
          'Regular cervical screening is recommended from age 21 to 65: a smear every 3 years, or an HPV test every 5 years, according to local guidance.',
          'Vaccination is recommended for girls and boys at 11-12, can start from age 9, and is available up to 26 for those who did not have it younger; above 26 the decision is made with the doctor.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: genital warts look like small skin-coloured or pink growths, flat or raised and rough like tiny cauliflowers, single or in clusters around the genitals and anus. Other types of the virus cause changes in cervical cells that cannot be seen with the naked eye.',
          'What it feels like: warts usually do not hurt; they may itch slightly or bleed a little if rubbed. Cervical changes cannot be felt at all, which is why regular screening matters.',
          'Its forms: a silent infection the body clears on its own in most people, visible warts, or pre-cancerous changes in the cervix, anus or throat that only screening detects. Not everyone with HPV develops warts.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'HPV spreads mainly through intimate skin-to-skin contact in the genital area, including vaginal and anal sex and sometimes oral sex, and it can spread through sharing sex toys without cleaning or covering them. Condoms reduce the risk but do not cover all the skin. Skin-to-skin contact can transmit skin viruses and bacteria such as herpes, syphilis and HPV, even without penetration; condoms reduce the risk but do not cover all the skin. Because infection usually has no symptoms and warts may appear months later, it is usually impossible to know when infection happened or which partner it came from.',
        ],
        bullets: [
          'Most infections have no symptoms and are cleared by the immune system or become undetectable over time; high-risk types are usually silent and do not cause visible warts.',
          'If a high-risk type persists for years, it can cause precancerous cell changes that may develop into cancer of the cervix, anus, genitals, mouth or throat; regular screening detects cervical changes early so they can be treated before they become cancer.',
          'Weakened immunity can make persistent infection or returning warts more likely, and calls for closer follow-up with a doctor.',
          'There is no routine general HPV test for every person or every partner; seek assessment if new warts or growths appear, keep up regular cervical screening if you have a cervix, and test for other sexually transmitted infections when needed.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'No medicine removes the virus directly or cures the infection itself; the immune system clears most infections over time. Treatment deals with what the virus causes: warts can be treated by freezing, cautery or topical medicines prescribed by a doctor, and they may return after treatment. The vaccine, such as Gardasil, protects against important HPV types but does not treat an existing infection. The HPV vaccine prevents and protects against future infection, but protection is not immediate: it builds over time, at least 3 months after starting vaccination and completing the doses on schedule, and the vaccine does not treat an existing infection.',
        ],
        bullets: [
          'Do not use ordinary wart treatments or home remedies on the genitals; the doctor chooses the method based on the site and size of the warts, pregnancy and immune status, and treatment may need to be repeated.',
          'If cervical screening shows cell changes, follow-up or treatment depends on their grade, and treating precancerous changes is effective, especially when they are found early.',
          'A partner usually needs neither preventive treatment nor routine HPV testing; assessment helps if they develop warts, along with discussing vaccination and cervical screening if it applies to them.',
          'Avoid direct skin contact with visible warts and use condoms, and follow the doctor’s advice after removal or topical treatment before resuming sex if the skin is irritated or broken.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'HPV is very common, and most people acquire a type of it at some point in their lives. A diagnosis is no cause for shame and does not prove a partner has been unfaithful; the infection may be old and have been silent for years.',
        ],
        bullets: [
          'Warts may return months after treatment, because treatment removes visible warts and does not remove the virus immediately; a return does not necessarily mean a new partner.',
          'Keep up regular cervical screening even after vaccination, wart treatment or a previous reassuring result, at the intervals the doctor sets.',
          'Infection with one HPV type does not prevent infection with other types; vaccination may still help protect against types you have not been exposed to, depending on age and medical advice, and the same applies to partners.',
          'See a doctor if a growth grows quickly, bleeds or does not heal, or with pain or bleeding after sex, unusual bleeding or discharge, difficulty urinating, or widespread warts with weakened immunity or during pregnancy.',
        ],
      },
      {
        title: 'Women, people with a vagina, and HPV: your body, your rights',
        paragraphs: [
          'HPV is extremely common — not a shame, not proof of infidelity, and not “poor hygiene”. Most people acquire a type of it in their lifetime, usually without knowing. The real problem is not stigma; it is that cervical cancer is preventable with vaccination and screening, yet many women still cannot access either.',
        ],
        bullets: [
          'Cervical cancer is one of the most preventable cancers: the HPV vaccine plus regular cervical screening protect people with a cervix. You have the right to know where to get both and to ask for them without shame or anyone’s permission.',
          'A smear test is not a virginity test or a moral judgement, and no examination reveals your “sexual history”. You may refuse any examination, ask for every step to be explained, bring a companion, and ask for a female doctor if that helps.',
          'The vaccine does not “encourage sex” and is not only for girls: boys and men also acquire and pass on HPV and develop cancers from it. Protecting girls and boys together is health justice, not a burden on women alone.',
          'Warts or an abnormal smear do not mean a partner cheated: HPV can stay silent for years. Blame and violence are not treatment — medical follow-up is, and if there is violence or threats, seek safe support.',
          'In pregnancy, warts can grow faster, so follow-up with a doctor matters. Decisions about your body and pregnancy are yours, with clear information and no pressure.',
          'You have the right to sex with your consent and with a condom if you want one, even if you are married. Marriage is not permanent consent, and your sexual health, pleasure and safety matter as much as anyone’s.',
        ],
      },
    ],
    sourceIds: ['aidsmap-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'HPV human papillomavirus genital warts cauliflower bumps vaccine Gardasil cervical cancer women feminist screening rights virginity pregnancy violence',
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
      'A common virus with two main types: HSV-1 is mostly linked to oral herpes, and HSV-2 mostly to genital herpes, but either can infect the mouth or the genitals. The virus stays dormant in the nerves and may reactivate. For genital herpes specifically, see the separate guide article “Genital herpes”.',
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
        title: 'Diagnosis and prevention',
        paragraphs: [
          'A PCR swab taken directly from an active ulcer or blister is among the most important ways to confirm a herpes diagnosis, so it is best to seek assessment early during an outbreak. Blood tests are not usually used routinely, and a routine sexually transmitted infection check may not include herpes unless you mention symptoms.',
          'Avoid sexual or oral contact while sores or warning symptoms are present, and use barrier methods knowing that they do not cover all the skin that may carry the virus. Skin-to-skin contact can transmit skin viruses and bacteria such as herpes, syphilis and HPV, even without penetration; condoms reduce the risk but do not cover all the skin.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: small clustered pimples — blisters filled with clear fluid at first, which can turn yellowish — on a red base, usually at the lip border or around the mouth; they then break, form a yellow or brown crust, and heal usually without a mark.',
          'What it feels like: a day or two before, you may feel tingling, burning or itching in the spot, then pain or stinging, especially when eating and drinking. The first episode is the worst and may come with fever and swollen glands.',
          'Its forms: episodes that come and go, each usually milder than the last. It can appear inside the mouth or on the nose, and sometimes is just redness or a small crack with no clear blisters. The virus stays dormant in the nerves between episodes.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Herpes spreads through contact with skin or mucous membranes carrying the virus in the mouth, genitals or anus, through kissing or oral, vaginal or anal sex. The virus can shed from the skin without visible sores and be passed on without either person knowing, but the risk of transmission is much higher during an outbreak or when tingling and burning are felt beforehand.',
        ],
        bullets: [
          'Many people never have symptoms; in some people the first outbreak appears within days of infection, and in others the first noticeable outbreak comes years later, so the timing and source of infection usually cannot be pinpointed.',
          'The virus stays dormant in the nerves for life and may reactivate from time to time; genital herpes from HSV-2 usually recurs more often than genital herpes from HSV-1.',
          'The illness can be more severe with weakened immunity, with widespread, slow-healing or spreading sores. The virus can pass to a newborn during birth, especially with a first infection close to delivery or active sores, and this can be dangerous for the baby.',
          'Seek assessment quickly at the first painful blisters or sores so a swab can be taken while they are active, and tell the doctor if you are pregnant, have weakened immunity, or have sores near the eye.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'No treatment removes the virus for good, but antiviral medicines such as acyclovir or valacyclovir help manage outbreaks. They can be taken at the start of each outbreak to shorten it and reduce its severity, or daily as suppressive therapy when outbreaks are frequent or severe, or to reduce the chance of passing the virus to a partner.',
        ],
        bullets: [
          'Start treatment at the first tingling, burning or appearance of blisters, following the doctor’s plan; the earlier it starts, the more it helps. Do not wait if it is a first or severe outbreak, or with weakened immunity or pregnancy.',
          'Painkillers, loose clothing, gentle hygiene and drinking enough fluids help, and pouring water over the area while urinating can reduce pain from sores. Do not pop blisters, wash your hands after touching the area and do not touch your eyes.',
          'Avoid oral, vaginal and anal sex, and kissing if sores are in the mouth, during warning symptoms and sores until they have fully healed; condoms reduce the risk but do not eliminate it.',
          'Tell your partner so they know what to watch for and can seek assessment if symptoms appear; a partner without symptoms usually needs no routine preventive treatment, and daily suppressive therapy can be discussed if the partner is not infected or anxiety about transmission is high.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Herpes is very common and manageable, and it does not lessen your worth. Telling a partner before sex builds trust and lets you make shared decisions about prevention and treatment.',
        ],
        bullets: [
          'Outbreaks often become less frequent or milder over time. Some people notice triggers such as illness, tiredness, stress, friction or menstruation, and sunlight for oral herpes; noticing them helps with planning and is no reason to blame yourself.',
          'If outbreaks are frequent, severe or affecting your emotional or sex life, discuss daily suppressive therapy with a doctor and review it from time to time.',
          'Tell your pregnancy care provider about a history of genital herpes even if it was long ago, and contact them immediately if a first outbreak happens during pregnancy or symptoms appear near delivery, so treatment and birth can be planned if needed.',
          'Seek urgent care if you cannot urinate, or with eye pain or redness, sensitivity to light or a change in vision, severe headache, neck stiffness or confusion, spreading or non-healing sores, or any blisters or fever in a newborn.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Herpes swab from an active ulcer', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'herpes HSV herpes simplex oral genital ulcers blisters pain itching burning tingling fever glands PCR acyclovir valacyclovir',
  },
  {
    id: 'genital-herpes',
    slug: 'genital-herpes',
    category: 'viral',
    kicker: 'Viral infection',
    title: 'Genital herpes',
    englishTag: 'Genital HSV-1 / HSV-2',
    shortLabel: 'Genital herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'A common viral infection of the genitals, anus and surrounding skin, caused by herpes simplex viruses HSV-1 and HSV-2; either type can cause genital herpes. The virus stays dormant in the nerves and outbreaks may recur from time to time, and many people have no clear symptoms. For herpes in general, and oral herpes in particular, see the separate guide article “Herpes simplex”.',
    subsections: [
      {
        title: 'Possible symptoms',
        bullets: [
          'Small, painful clusters of blisters on the genitals, anus, buttocks or upper thighs, which turn into shallow ulcers and then heal.',
          'Itching, tingling, burning or pain in the area before the blisters appear; these warning symptoms often precede an outbreak.',
          'Pain or burning when urinating if the sores are near the opening of the urethra, and sometimes unusual discharge.',
          'In the first episode symptoms may be more severe: fever, headache, body aches and painful swollen lymph nodes in the groin.',
          'Recurrent outbreaks are usually shorter and milder than the first episode, and may lessen over time.',
        ],
        note: {
          tone: 'info',
          text: 'Many people never have clear symptoms, or they are too mild to notice, and the virus can be transmitted even without visible sores, although the risk of transmission is higher during an outbreak.',
        },
      },
      {
        title: 'Diagnosis and prevention',
        paragraphs: [
          'A PCR swab taken directly from an active blister or sore is among the most important ways to confirm genital herpes and identify its type, so seek assessment early during an outbreak. Blood tests are not usually used routinely, and a routine sexually transmitted infection check may not include herpes unless you mention symptoms.',
          'Avoid vaginal, anal and oral sex during warning symptoms and sores until they have fully healed. Condoms reduce the risk of transmission but do not eliminate it, because they do not cover all the skin that may carry the virus. Skin-to-skin contact can transmit skin viruses and bacteria such as herpes, syphilis and HPV, even without penetration; condoms reduce the risk but do not cover all the skin.',
        ],
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: small clustered pimples — blisters filled with clear fluid at first, which can turn cloudy or yellowish — on a red base in the genital area, around the anus or on the upper thigh; they break quickly into small shallow ulcers, then dry, crust and heal. It can also be a single spot, small cracks, or just redness.',
          'What it feels like: usually painful — soreness, burning or itching, and burning when peeing if ulcers are near the urethra. Before an episode you may feel tingling or prickling in the area. The first episode is the most severe and may come with fever and muscle aches.',
          'Its forms: recurring episodes that become milder over time for many people, with normal skin between episodes. Some people never show a clear sign despite being infected and able to pass the virus on.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Genital herpes spreads through contact with skin or mucous membranes carrying the virus, through vaginal, anal or oral sex; oral herpes in a partner can pass to the genitals through oral sex, and the reverse is also possible. The virus can shed from the skin without visible sores and be passed on without either person knowing, but the risk of transmission is much higher during an outbreak or when tingling and burning are felt beforehand.',
        ],
        bullets: [
          'Many people never have symptoms; in some people the first outbreak appears within days of infection, and in others the first noticeable outbreak comes years later, so the timing and source of infection usually cannot be pinpointed, and an outbreak does not necessarily mean a recent infection or a partner’s infidelity.',
          'The virus stays dormant in the nerves for life and may reactivate from time to time; genital herpes from HSV-2 usually recurs more often than genital herpes from HSV-1.',
          'The illness can be more severe with weakened immunity, with widespread, slow-healing or spreading sores. The virus can pass to a newborn during birth, especially with a first infection close to delivery or active sores, and this can be dangerous for the baby.',
          'Seek assessment quickly at the first painful blisters or sores so a swab can be taken while they are active, and tell the doctor if you are pregnant or have weakened immunity.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'No treatment removes the virus for good, but antiviral medicines such as acyclovir or valacyclovir help manage outbreaks. They can be taken at the start of each outbreak to shorten it and reduce its severity, or daily as suppressive therapy when outbreaks are frequent or severe, or to reduce the chance of passing the virus to a partner.',
        ],
        bullets: [
          'Start treatment at the first tingling, burning or appearance of blisters, following the doctor’s plan; the earlier it starts, the more it helps. Do not wait if it is a first or severe outbreak, or with weakened immunity or pregnancy.',
          'Painkillers, loose clothing, gentle hygiene and drinking enough fluids help, and pouring water over the area while urinating can reduce pain from sores. Do not pop blisters, wash your hands after touching the area and do not touch your eyes.',
          'Avoid oral, vaginal and anal sex during warning symptoms and sores until they have fully healed; condoms reduce the risk but do not eliminate it.',
          'Tell your partner so they know what to watch for and can seek assessment if symptoms appear; a partner without symptoms usually needs no routine preventive treatment, and daily suppressive therapy can be discussed if the partner is not infected or anxiety about transmission is high.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Genital herpes is very common and manageable, and it does not lessen your worth or mean your sex life is over. Telling a partner before sex builds trust and lets you make shared decisions about prevention and treatment.',
        ],
        bullets: [
          'Outbreaks often become less frequent or milder over time. Some people notice triggers such as illness, tiredness, stress, friction or menstruation; noticing them helps with planning and is no reason to blame yourself.',
          'If outbreaks are frequent, severe or affecting your emotional or sex life, discuss daily suppressive therapy with a doctor and review it from time to time.',
          'Tell your pregnancy care provider about a history of genital herpes even if it was long ago, and contact them immediately if a first outbreak happens during pregnancy or symptoms appear near delivery, so treatment and birth can be planned if needed.',
          'Seek urgent care if you cannot urinate, or with eye pain or redness, sensitivity to light or a change in vision, severe headache, neck stiffness or confusion, spreading or non-healing sores, or any blisters or fever in a newborn.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Herpes swab from an active genital sore', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'genital herpes HSV-2 HSV-1 genital ulcers blisters pain itching burning tingling recurrent outbreak PCR acyclovir valacyclovir partner pregnancy newborn',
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
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: usually there is no look and no visible sign at all — chlamydia is famously silent. When symptoms do appear: clear or milky discharge from the penis or vagina, and slight redness at the urethral opening.',
          'What it feels like: most people feel nothing. Those who do may notice mild burning when peeing, slight itching, pain in a testicle or the lower abdomen, or light bleeding between periods or after sex in women.',
          'Its forms: infection of the urethra or cervix, or of the rectum or throat — usually completely silent — or of the eye (redness and discharge) if it reaches it. Untreated, it can cause pelvic inflammation or epididymitis in some people.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Chlamydia usually spreads during vaginal, anal or oral sex without a condom with a person who has it, even if they have no symptoms. The infection can settle in the cervix, urethra, rectum or throat depending on the site of exposure, and having no symptoms does not mean there is no infection or that it cannot pass to a partner.',
          'If left untreated, the infection can move up in some women to the uterus and fallopian tubes and cause pelvic inflammatory disease, which can be linked to chronic pelvic pain, difficulty getting pregnant, or pregnancy outside the uterus. In men it can cause epididymitis, inflammation of the tube near the testicle. These complications are not inevitable, and early testing and treatment lower the chance of them.',
        ],
        bullets: [
          'Get tested if symptoms appear, if a partner tells you they have it, or if you had sex without a condom with a new partner or more than one partner.',
          'A nucleic acid amplification test (NAAT) is usually used, and the sample should be taken from the site of exposure; a urine test alone is not always enough if there was anal or oral exposure.',
          'At diagnosis, HIV, gonorrhoea and syphilis are tested too, because more than one infection can be present together.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Chlamydia is a bacterial infection that can be cured with antibiotics chosen by the doctor according to the site of infection, pregnancy and general health. Complete the treatment as prescribed even if symptoms improve quickly, and do not take leftover antibiotics of your own or someone else\'s on your own; they may not suit the infection or its site, and may delay the right diagnosis.',
        ],
        bullets: [
          'Partners from the last 60 days need prompt assessment, testing and preventive treatment when needed, even if they have no symptoms.',
          'Avoid sex until your treatment is complete, partners have been treated and symptoms have resolved, as the doctor instructs, so the infection does not pass back and forth.',
          'Tell the doctor about pregnancy or possible pregnancy, or drug allergies, before starting treatment.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Being cured of chlamydia does not give lasting immunity, and getting it again is common, especially if a partner was not treated or there is a new exposure. That is why retesting still matters after symptoms go away. It is normal for a diagnosis to cause worry or embarrassment; this is a common, treatable infection, and seeking care is a step to protect your health and your partners\', not a reason to blame yourself.',
        ],
        bullets: [
          'Retest about 3 months after treatment to check for a new infection, even if the partner was treated.',
          'An early test to confirm cure is not usually needed unless the doctor asks for one, for example in pregnancy or if symptoms persist.',
          'Tell the partners concerned calmly and clearly so they can test and get treated, and use condoms regularly to lower the chance of getting it again.',
          'Seek urgent assessment for severe or worsening pelvic or lower abdominal pain, fever, testicular pain or swelling, or symptoms during pregnancy.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Chlamydia test', value: 'Chlamydia NAAT' }],
    sourceIds: ['aidsmap-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 4,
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
      },
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: thick yellow or green pus-like discharge from the penis, or heavier-than-usual vaginal discharge possibly with light bleeding. The urethral opening may look red and slightly swollen.',
          'What it feels like: clear burning when peeing and aching or heaviness in a testicle in men. In women, lower abdominal pain is possible. Rectal infection can cause discharge, itching and pain when passing stool; throat infection usually causes nothing or a mild sore throat.',
          'Its forms: genital, rectal or throat infection, the last two often silent. Rarely it spreads into the blood, causing joint pain and small pus spots on the skin — that needs urgent care.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Gonorrhoea usually spreads during vaginal, anal or oral sex without a condom with a person who has it. The bacterium can infect the genitals, rectum or throat, and sometimes the eyes. Many infections, especially in the throat or cervix, pass without clear symptoms, but they can still be transmitted and can cause complications.',
          'If the infection is left untreated, it can cause pelvic inflammatory disease in women, with its possible links to chronic pain, difficulty getting pregnant, or pregnancy outside the uterus, and in men it can cause epididymitis, inflammation near the testicle. Rarely, the bacterium can spread to the blood, joints and skin, which needs urgent care.',
        ],
        bullets: [
          'Get tested if symptoms appear, if a partner tells you they have it, or if you had sex without a condom with a new partner or more than one partner.',
          'It is usually diagnosed with a NAAT from the site of exposure; a urine test alone is not always enough if there was anal or oral exposure.',
          'At diagnosis, HIV, chlamydia and syphilis are tested too, because a co-infection is not uncommon.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Gonorrhoea is a bacterial infection that can be cured, but treating it has become harder as the bacterium\'s resistance to antibiotics increases. The doctor therefore chooses treatment according to the latest guidelines and resistance patterns, and treatment may be given at the health facility. Do not use leftover antibiotics or treatment advised by a non-specialist; it may not work against this bacterium, may delay cure, and may add to resistance.',
        ],
        bullets: [
          'Partners from the last 60 days need prompt assessment, testing and preventive treatment when needed, even if they have no symptoms.',
          'Avoid sex until your treatment is complete, partners have been treated and symptoms have resolved, as the doctor instructs.',
          'If symptoms persist after treatment, the doctor may request a culture and antibiotic sensitivity testing to check for resistance or treatment failure, instead of repeating an antibiotic on your own.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Being cured of gonorrhoea does not leave lasting immunity, and getting it again is common, especially with an untreated partner or a new exposure. A diagnosis may cause stress or embarrassment, but it is a common, treatable medical infection, and follow-up and telling partners protect you and others without any need for blame or stigma.',
        ],
        bullets: [
          'Retest about 3 months after treatment to check for a new infection, even if the partner was treated.',
          'A test to confirm cure may be needed for throat infection, in pregnancy, or if symptoms persist; the doctor decides its timing and type.',
          'Tell the partners concerned so they can test and get treated, and use condoms regularly to lower the chance of it happening again.',
          'Seek urgent assessment for pelvic pain with fever, testicular pain or swelling, painful swollen joints with a rash or fever, a painful red eye with discharge, or symptoms during pregnancy.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonorrhoea test', value: 'Gonorrhea NAAT' }],
    sourceIds: ['aidsmap-gonorrhoea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 4,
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
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: usually no visible sign. When it shows: clear or milky discharge from the penis, especially in the morning, or vaginal discharge and light bleeding after sex in women.',
          'What it feels like: burning or stinging when peeing and mild itching in the urethra, sometimes testicular or lower abdominal pain. Symptoms are often milder than gonorrhoea and resemble chlamydia.',
          'Its forms: urethritis in men, cervicitis or pelvic inflammation in women, and it can also be rectal. Many people carry it with no symptoms at all.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Genital mycoplasma usually spreads during vaginal or anal sex without a condom, and can infect the urethra or cervix, and sometimes the rectum. Many people feel nothing, while in others it causes urethritis or cervicitis, and symptoms may persist or come back after treatment for another infection.',
          'In women this bacterium has been associated with cervicitis, pelvic inflammatory disease and some pregnancy and fertility problems, but having it does not mean a complication will inevitably happen. Because it is common without symptoms and some strains are hard to treat, random testing of everyone without symptoms is not usually advised; testing is done when there is a medical reason.',
        ],
        bullets: [
          'Testing is considered especially when urethritis or cervicitis persists or keeps coming back, with pelvic inflammatory disease, or if an ongoing partner is confirmed to have it.',
          'A molecular NAAT test is used on a sample the doctor specifies, and routine throat or rectal testing for this bacterium is not usually advised.',
          'Testing for chlamydia, gonorrhoea and other infections is also done as the case requires, because symptoms can look alike or more than one infection can be present.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Genital mycoplasma is a bacterial infection that can be treated with antibiotics, but choosing the medicine is more delicate than with many other infections: the bacterium has no cell wall, so some common antibiotics do not work on it, and its resistance to some medicines, including the macrolide group, is a growing problem. The doctor may therefore rely on a resistance test, if available, to guide treatment, and the plan may be in stages depending on the result and the case.',
          'Do not take leftover antibiotics or repeat a previous treatment on your own; it may not clear the bacterium, may make its resistance stronger, and may make later treatment harder.',
        ],
        bullets: [
          'Ongoing partners need medical assessment, and may be advised to test and to treat those who test positive, so the infection does not come back.',
          'Avoid sex until treatment is complete, the partners concerned have been treated and symptoms have resolved, as the doctor instructs.',
          'Tell the doctor about any antibiotics taken recently, drug allergies, or pregnancy or possible pregnancy.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Symptoms may come back either because of a new infection from a partner who was not assessed, or because the bacterium did not respond to the first treatment due to resistance, and telling the two apart needs medical follow-up, not guesswork. Being cured does not give lasting immunity. If the journey of symptoms and tests drags on, it is understandable to feel frustrated or anxious; ask for a clear explanation of the follow-up plan, and remember that needing another treatment does not mean you did something wrong.',
        ],
        bullets: [
          'The doctor may request a test after treatment to confirm cure, especially if symptoms persist or no resistance test was available, and will set its suitable timing.',
          'If discharge, burning or pelvic pain persists, go back to the doctor instead of repeating antibiotics yourself.',
          'Tell ongoing partners so they can be assessed, and use condoms regularly to lower the chance of getting it again.',
          'Seek urgent assessment for severe pelvic or lower abdominal pain, fever, testicular pain or swelling, or bleeding or pain during pregnancy.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Mycoplasma test', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 4,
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
    subsections: [
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: one or more genital ulcers with irregular, ragged edges and a grey or yellow-coated base that bleeds easily when touched. Ulcers may appear opposite each other on facing skin.',
          'What it feels like: unlike a syphilis ulcer, a chancroid ulcer is clearly painful. It may come with a painful swollen gland in the groin, usually on one side.',
          'Its forms: a single ulcer or several, and the inflamed gland can enlarge, break open and drain pus if untreated. It can be confused with herpes and syphilis, so testing matters.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Chancroid is caused by the bacterium Haemophilus ducreyi and is passed on through direct sexual contact with the ulcer or its discharge. Symptoms usually appear a few days after exposure (around 4 to 10 days), and may start as a small painful bump or pustule that then breaks open to form an ulcer.',
        ],
        bullets: [
          'One or more ulcers on the genitals or around the anus, usually clearly painful, with irregular edges and a soft base, which may bleed easily when touched.',
          'The lymph nodes in the groin may swell and become tender, usually on one side, and may fill with pus and form an abscess (a bubo) that can break open through the skin if untreated.',
          'An open ulcer increases the chance of acquiring or passing on HIV, and another sexually transmitted infection is often present at the same time.',
          'Diagnosis is usually clinical, because direct tests for this bacterium are of limited availability; the clinician examines the ulcer, rules out syphilis and herpes, and tests for HIV and other accompanying infections.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Chancroid can be cured with antibiotics prescribed by a clinician, and starting treatment early eases the pain and reduces complications in the lymph nodes. Do not take an antibiotic on your own, because the choice of medicine is affected by allergies, pregnancy, and having HIV or another infection.',
        ],
        bullets: [
          'Avoid sex until the ulcer has fully healed and your clinician tells you it is safe to resume, so you do not pass on the infection or delay healing.',
          'Sexual partners from the 10 days before symptoms began need examination and treatment, even if they have no symptoms.',
          'If a lymph node fills with pus, it may need to be aspirated or opened and drained by a clinician; do not squeeze it or try to open it yourself.',
          'At the time of diagnosis, HIV, syphilis, and other sexually transmitted infections are also tested for, and anything found is treated.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Follow up with your clinician until the ulcer heals and the swollen nodes settle; the nodes may take longer than the ulcer to calm down, and a scar may remain where the ulcer or node was after healing. Being cured does not give immunity, and you can be infected again if exposed again.',
        ],
        bullets: [
          'Tell sexual partners so they can get tested and treated, and use condoms in future sex; they reduce the risk but may not cover all infected skin.',
          'Your clinician may ask you to repeat HIV and syphilis testing after an interval they set, because some tests may not show positive in the first days.',
          'Seek urgent care if groin swelling grows quickly or pain becomes severe, if you develop a fever, if pus drains from a node, or if the ulcer does not improve with treatment.',
        ],
        note: {
          tone: 'note',
          text: 'It is normal to feel anxious or embarrassed, but this is a treatable medical infection and it does not define your worth. Seeking care early and calmly telling partners are steps that protect your health and the health of those around you.',
        },
      },
    ],
    callout: {
      tone: 'info',
      text: 'Any genital ulcer needs medical assessment and tests, because the appearance of the ulcer alone cannot distinguish chancroid from syphilis and herpes.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 3,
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
    subsections: [
      {
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: it starts as a small bump or shallow ulcer where the bacteria entered, which disappears quickly and may go unnoticed. Weeks later, swollen glands appear in the groin, usually on one side, sometimes with red skin over them.',
          'What it feels like: the first ulcer usually does not hurt. The swollen glands that follow are painful and may come with fever and tiredness. The rectal form causes pain, discharge and bleeding when passing stool, and a constant feeling of needing the toilet.',
          'Its forms: a genital form with groin glands, or a rectal form with proctitis that is sometimes confused with inflammatory bowel disease. Untreated, advanced cases can cause fistulas, narrowing, or chronic genital swelling.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'LGV is caused by invasive types of the bacterium Chlamydia trachomatis (types L1, L2, and L3), which differ from ordinary chlamydia because they spread to the lymph nodes and deeper tissues. The infection is passed on through sexual contact, and symptoms may develop in stages.',
        ],
        bullets: [
          'First stage: a small bump or ulcer, usually painless, where the bacteria entered, which may disappear quickly without being noticed; its disappearance does not mean the infection is gone.',
          'After that, the lymph nodes in the groin may swell and become painful, usually on one side, and may fill with pus and form an abscess (a bubo). Sometimes the swelling appears both above and below the groin crease, with a groove-like fold between the two.',
          'Rectal infection, especially after receptive anal sex: pain in the anus or rectum, mucus or pus discharge, bleeding, constipation, and a repeated feeling of needing to pass stool, sometimes with fever. Rectal infection can sometimes cause no symptoms.',
          'If not treated early, it can lead to chronic inflammation, scarring, fistulas, narrowing (stricture) of the rectum or colon, and damage to the lymphatic vessels.',
          'Diagnosis relies on a NAAT test for chlamydia from the site of symptoms (a swab from the rectum, ulcer, or node), with LGV typing where that specialised test is available. Where it is not available, the clinician relies on the clinical picture, the chlamydia test result, and ruling out other causes; anyone with rectal inflammation or painful nodes after sexual exposure needs testing.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'LGV can be cured with antibiotics prescribed by a clinician, and it usually needs a longer course of treatment than ordinary chlamydia because the bacteria reach deeper tissues. Complete the treatment as prescribed even if symptoms improve early, and do not start or stop an antibiotic on your own.',
        ],
        bullets: [
          'Avoid sex until you have completed treatment, symptoms have resolved, and your clinician tells you it is safe to resume.',
          'Sexual partners from the 60 days before symptoms began need evaluation and testing based on the site of exposure, and treatment as the clinician decides for their situation, even if they have no symptoms.',
          'If a lymph node fills with pus, it may need to be aspirated or drained by a clinician to reduce the chance of it breaking open and leaving scars; do not squeeze it or try to open it yourself.',
          'At the time of diagnosis, HIV, syphilis, gonorrhoea, and other sexually transmitted infections are also tested for, and anything found is treated.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Follow up with your clinician until symptoms resolve and the swollen nodes settle; the inflammation may take time to calm down completely. Treatment stops the infection, but it may not remove scarring or narrowing that happened before treatment began, and those complications may need specialist follow-up. Being cured does not give immunity, and you can be infected again if exposed again.',
        ],
        bullets: [
          'Tell sexual partners so they can get tested and treated, and use condoms in future sex to reduce the risk of infection again.',
          'Your clinician may ask you to repeat chlamydia testing after an interval they set (usually around 3 months), and to repeat HIV and other infection testing as needed.',
          'Seek urgent care if groin swelling grows quickly or pain becomes severe, if you develop a fever, if there is rectal bleeding or severe anal pain, if a node breaks open and drains pus, or if symptoms do not improve with treatment.',
        ],
        note: {
          tone: 'note',
          text: 'It is normal to feel anxious or embarrassed, but this is a treatable medical infection and it does not define your worth. Seeking care early and calmly telling partners are steps that protect your health and the health of those around you.',
        },
      },
    ],
    callout: {
      tone: 'info',
      text: 'Any persistent anal pain or swelling of the lymph nodes needs medical assessment and specialist tests, because the appearance and symptoms alone do not identify the cause.',
    },
    sourceIds: ['who-sti', 'aidsmap-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 3,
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
        title: 'What it looks and feels like',
        bullets: [
          'What it looks like: in women, frothy yellow or green vaginal discharge with a bad smell, and vaginal redness. In men, usually nothing visible, or a slight clear discharge from the penis.',
          'What it feels like: vaginal itching and burning, and pain when peeing or during sex in women. Men usually feel nothing, or mild burning and slight itching inside the urethra.',
          'Its forms: vaginal infection in women is the commonest; in men it is usually a silent urethral infection. Its symptoms resemble other vaginal infections, so testing is what tells them apart.',
          'Appearance and sensation vary from person to person and by body site, and other conditions can look similar. Appearance alone is not enough to diagnose — testing is what confirms it.',
        ],
      },
      {
        title: 'The infection',
        paragraphs: [
          'Trichomoniasis usually spreads during vaginal sex without a condom with a person who has it. The parasite infects the vagina in women and the urethra in men, and most people have no symptoms; symptoms may go away and come back while the infection continues untreated and can still pass to a partner.',
          'Having trichomoniasis can increase susceptibility to HIV if exposed to it, and in pregnancy it is associated with some unwanted outcomes such as preterm birth. Testing and treatment therefore deserve attention even if symptoms are mild, especially in pregnancy or with other risk factors.',
        ],
        bullets: [
          'Get tested if discharge, itching or burning appears, if a partner tells you they have it, or if the doctor requests testing as part of assessing a sexually transmitted infection.',
          'It is diagnosed with a laboratory test on a sample or swab, such as a NAAT, and chlamydia, gonorrhoea, syphilis and HIV may be tested at the same time as the case requires.',
          'A partner having no symptoms does not rule out infection, especially in men.',
        ],
      },
      {
        title: 'Treatment',
        paragraphs: [
          'Trichomoniasis is a parasitic infection that can be cured with an antiparasitic medicine prescribed by the doctor, and the treatment regimen differs according to sex, pregnancy and general health. Complete the treatment as prescribed, and do not take leftover medicine or your partner\'s treatment on your own; the regimen may not suit you, and an insufficient course may hide symptoms without clearing the infection.',
        ],
        bullets: [
          'Treating all current partners at the same time is essential, even if they have no symptoms, because most repeat infections come from an untreated partner.',
          'Avoid sex until your treatment is complete, all partners have been treated and symptoms have resolved, as the doctor instructs.',
          'Tell the doctor about pregnancy or possible pregnancy, or drug allergies, before starting treatment.',
        ],
      },
      {
        title: 'After the infection',
        paragraphs: [
          'Being cured of trichomoniasis does not give lasting immunity, and repeat infection is common, usually because of an untreated partner or a new exposure. A diagnosis may cause embarrassment or worry about a partner, but it is a common, treatable infection, and telling partners calmly is a practical step to protect everyone, not an accusation against anyone.',
        ],
        bullets: [
          'In women, the test is repeated about 3 months after treatment, because getting it again is common even after the partner was treated.',
          'If symptoms persist or come back, go back to the doctor to assess possible reinfection or non-response to treatment, instead of repeating the medicine yourself.',
          'Use condoms regularly to lower the chance of getting it again, and tell any current partner so they are treated at the same time.',
          'Seek urgent assessment for severe pelvic or lower abdominal pain, fever, testicular pain or swelling, or discharge, bleeding or pain during pregnancy.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 4,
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
  { ...oralSectionEn, slug: 'oral' },
  {
    id: "anal-fissure-hemorrhoids",
    slug: "anal-fissure-hemorrhoids",
    category: "lookalikes",
    kicker: "Not a sexually transmitted infection",
    title: "Anal fissure and haemorrhoids",
    englishTag: "Anal fissure / Haemorrhoids",
    shortLabel: "Fissure & piles",
    icon: "stethoscope",
    summary: "An anal fissure is a small tear in the lining of the anus, and haemorrhoids (piles) are swollen veins around or inside the anus. Both are common and are not sexually transmitted infections, but their symptoms can be confused with STIs, and a doctor’s examination is what tells them apart.",
    subsections: [
      {
        title: "What it looks and feels like",
        bullets: [
          "Fissure — look: a small cut or split in the skin of the anus, sometimes with a small skin tag beside it. You may see bright red blood on the paper or on the stool.",
          "Fissure — feel: sharp pain or burning during and after passing stool, sometimes lasting hours, with itching and fear of going to the toilet because of the pain.",
          "Haemorrhoids — look: swelling or a soft lump around or coming out of the anus; they may bleed bright red blood without pain, or hurt a lot if a clot forms and the lump becomes hard and painful.",
          "Haemorrhoids can sometimes look similar to HPV and be confused with genital warts, because both can appear as growths or lumps around the anus; a doctor’s examination is what tells them apart.",
          "Appearance alone is not enough for diagnosis — fissures, haemorrhoids, warts, herpes and syphilis can look alike, and examination confirms it."
        ]
      },
      {
        title: "Causes and risk",
        bullets: [
          "A fissure usually comes from hard, large stools with constipation and straining, repeated diarrhoea, or friction and irritation. Anal sex without enough lubricant or too roughly can injure the area and make it worse.",
          "Haemorrhoids are made worse by constipation, straining, sitting long on the toilet, pregnancy and excess weight.",
          "An anal fissure can increase the risk of acquiring HIV: broken skin and blood make it easier for the virus to enter the body if exposure happens, especially during anal sex without a condom. Treating the fissure and using condoms and lubricant matter.",
          "Fissures and haemorrhoids themselves do not pass from person to person, but an open wound makes infection easier, so it is best to postpone anal sex until it heals."
        ]
      },
      {
        title: "Treatment and care",
        bullets: [
          "The key step: soft stools without straining — enough fibre and water, movement, not delaying the toilet and not sitting long on it.",
          "Warm water baths (sitting in warm water) and gentle cleaning with water, without perfumed soap or irritating wipes, help healing and ease pain.",
          "Do not use creams, suppositories or laxatives on your own for long periods; the doctor chooses the right treatment for your case, and some chronic or severe cases may need a small procedure or surgery.",
          "We recommend seeing a dermatology and venereology (skin and sexual health) doctor to confirm the diagnosis and rule out warts, herpes, syphilis or other infections, especially with sores, discharge or new lumps."
        ]
      },
      {
        title: "Afterwards, and when to seek care quickly",
        bullets: [
          "With the right care a small fissure usually heals within weeks; haemorrhoids may settle and return if constipation recurs, so preventing constipation is part of treatment.",
          "Seek care quickly for heavy or ongoing bleeding, severe pain, fever with swelling and redness (possible abscess), a lump that will not go back in, black stools, weight loss, or a fissure not improving after weeks.",
          "If a possible HIV exposure happened while a fissure was present or sex was without a condom, ask about PEP immediately — every hour counts and the limit is 72 hours."
        ]
      },
      {
        title: "Visiting our doctor",
        bullets: [
          "We recommend a dermatology and venereology visit; our dermatology clinic is on Sunday — ask for Dr Ali there.",
          "We are in Faisal, El Eshreen Street, Borg El Nour, first upper floor, next to Al Taym jewellery, opposite El Wakeel pharmacy. Details and map are on the “Find your nearest testing place” page (/testing).",
          "At the visit: the doctor listens to your complaint and asks about symptoms, constipation and bleeding, then a simple external examination, and may request tests if needed to rule out STIs. All confidential and without judgment.",
          "We offer HIV and syphilis testing every day, so you can test at the same visit if you want reassurance."
        ]
      }
    ],
    symptomTags: [
      "pain"
    ],
    readingMinutes: 4,
    searchKeywords: "anal fissure hemorrhoids haemorrhoids piles rectal bleeding pain passing stool blood stool warts HPV dermatology"
  },
  {
    id: "living-with-hiv-uu",
    slug: "living-with-hiv-uu",
    category: "viral",
    kicker: "Living with HIV",
    title: "After infection and U=U",
    englishTag: "Viral load / U=U",
    shortLabel: "After infection & U=U",
    icon: "ribbon",
    summary: "Everything about viral load (the number of virus copies in the blood), the U=U principle — undetectable means untransmittable sexually — and healthy life after HIV infection, in one place.",
    subsections: [
      {
        title: "Viral load: what the number of copies in the blood means",
        bullets: [
          "Viral load is the amount of HIV in the blood, measured as the number of virus copies per millilitre of blood (copies/ml). The number shows how actively the virus is multiplying in your body right now.",
          "A high viral load (thousands, hundreds of thousands of copies or more) means the virus is multiplying actively, which weakens immunity over time and increases the chance of passing HIV on.",
          "A low viral load means treatment is working and controlling the virus. With regular treatment the viral load falls until it is “undetectable” — below the test’s measurement limit, usually under 200 copies/ml.",
          "“Undetectable” does not mean the virus has left the body or that you are cured; it means the amount in blood is too small for the test to measure, and treatment must continue to keep it that way.",
          "Viral load testing is the main way to monitor treatment success: the doctor orders it regularly, and if the number rises after being suppressed, adherence and possible drug resistance are reviewed.",
          "The CD4 count is something else: it measures the strength of the immune system itself, and while viral load stays suppressed, CD4 cells improve or remain stable."
        ]
      },
      {
        title: "U=U: undetectable = untransmittable",
        bullets: [
          "U=U stands for Undetectable = Untransmittable: a person living with HIV whose viral load is undetectable and who stays on treatment does not pass HIV on sexually to their partner. Large studies of thousands of couples recorded not a single transmission from a partner with a suppressed viral load.",
          "The key condition: a sustained suppressed viral load — usually under 200 copies/ml for at least 6 months — with daily treatment adherence and regular monitoring tests.",
          "U=U concerns sexual transmission only; it does not apply to sharing needles and injecting equipment, or to pregnancy, birth and breastfeeding, which have their own precautions with the doctor.",
          "U=U does not protect against other sexually transmitted infections such as syphilis, gonorrhoea and chlamydia, or against pregnancy; condoms still matter for those.",
          "If treatment stops or many doses are missed, viral load can rise again and transmission becomes possible again, so adherence is the secret of U=U."
        ]
      },
      {
        title: "After infection: living well",
        bullets: [
          "With regular treatment and follow-up, most people living with HIV live long, healthy lives with near-normal lifespan. A diagnosis is not a judgment on a person or their worth, and psychological and social support is an essential part of care.",
          "Keep regular follow-up visits including viral load and CD4, liver, kidney and heart health checks as the doctor advises, and STI and hepatitis testing when needed.",
          "Ask the doctor about vaccines suitable for you — the hepatitis B vaccine is available free of charge at fever hospitals for people living with HIV.",
          "Ask the doctor about pregnancy planning if relevant; modern care makes pregnancy and birth much safer.",
          "Telling partners is a personal, sensitive decision; you can ask your care provider for support on how to tell safely and choose the right time and way for you.",
          "Anxiety or depression after diagnosis are common and not a sign of weakness; seek psychological support or trusted support groups if you need.",
          "See a doctor urgently for persistent fever, clear weight loss, cough or diarrhoea that does not improve, breathlessness, or any severe or unusual infection."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 4,
    searchKeywords: "viral load copies ml undetectable untransmittable u=u after infection living with hiv cd4"
  },
  {
    id: "hormones-transgender",
    slug: "hormones-transgender",
    category: "basics",
    kicker: "Transgender health",
    title: "Hormones and transgender health",
    englishTag: "Hormones / Transgender health",
    shortLabel: "Hormones",
    icon: "heart-pulse",
    summary: "Hormones are a personal medical decision. Here we will not tell you what to use — only what to watch out for, for your safety. Most importantly: do not take any hormones without a specialist doctor.",
    subsections: [
      {
        title: "Things to watch out for:",
        bullets: [
          "1) Monitoring and tests: any hormones need medical follow-up and regular blood tests (such as liver function, lipids, glucose, blood pressure and haemoglobin), because effects and risks differ from person to person.",
          "2) Health risks: some hormones can raise the risk of clots or blood thickness, or affect blood pressure, lipids and mood, especially with smoking or a medical history. Monitoring matters more than speed of results.",
          "3) Interactions: hormones can interact with other medicines, including some HIV, PrEP and PEP medicines. Tell the doctor about everything you take so no treatment loses effectiveness.",
          "4) Fertility: hormones can reduce fertility, and the effect may not fully reverse. If having children later matters to you, discuss it with a doctor before any step.",
          "5) Injections and source: never share injections or equipment, and unknown sources are dangerous because you do not know what you are really taking. If you use something from a non-medical source, tell the doctor honestly — the goal is your safety, not judgement.",
          "6) Mental health and support: support, acceptance and protection from violence and discrimination are part of health. With depression, anxiety or thoughts of self-harm, seek specialist support immediately."
        ]
      },
      {
        title: "Important advice",
        bullets: [
          "Do not take any hormones without a specialist doctor, and do not raise any dose on your own for faster results.",
          "Seek care quickly for pain or swelling in one leg, chest pain or breathlessness, sudden severe headache, yellowing eyes or skin, or severe mood change.",
          "Hormones do not protect against HIV or sexually transmitted infections; condoms and regular testing still matter. You have the right to respectful, confidential care without judgement."
        ]
      },
      {
        title: "Identity and support: myths and facts",
        bullets: [
          "Gender identity is not sexual orientation: a trans person may be gay, straight, bisexual or otherwise, because identity is about who I am and orientation is about who I am drawn to.",
          "Being trans is not a mental illness or a hormone disorder. Much psychological distress comes from rejection, violence and discrimination; gender dysphoria is distress from mismatch between body or social perception and identity, physically or socially.",
          "As Transat puts it, there is no single path to transition. Some people choose medical interventions, some do not need them or cannot access them, and identity is not determined by surgery, hormones or body shape.",
          "Practical support: use the name and pronouns the person chooses, do not ask curious questions about their body or surgery, and never out them without permission. Respect and confidentiality are real protection, especially where safety is uncertain.",
          "This content mixes Transat material with general medical guidance; our sources are listed on the sources page. And still: do not take any hormones without a specialist doctor."
        ]
      },
      {
        title: "For more information",
        bullets: [
          "We recommend the Transat page (ترانسات) for more information — an Arabic platform by and for trans people in the Middle East and North Africa, with articles, support and information on gender identity. Search for “Transat ترانسات” on Facebook or Instagram.",
          "If you need help or a referral to an understanding doctor, contact Merit on WhatsApp and we will help confidentially."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 5,
    searchKeywords: "hormones transgender trans estrogen testosterone hormone therapy feminizing masculinizing"
  },
{
  id: "vaginal-health",
  slug: "vaginal-health",
  "category": "basics",
  "kicker": "Vaginal health",
  "title": "People with a vagina: vaginal sexual health",
  "englishTag": "Vaginal health",
  "shortLabel": "Vaginal health",
  "icon": "heart-pulse",
  "summary": "The vagina cleans itself, and discharge is a normal part of its health. This page is for everyone with a vagina, whatever their identity: what is normal, when a change matters, and care without internal washing.",
  "subsections": [
    {
      "title": "What it looks and feels like",
      "bullets": [
        "Look: the vulva is the outside; the vagina is a flexible internal canal. Vulva shape, colour and labia size vary a lot from person to person — that variation is normal and needs no fixing.",
        "Feel: normally no persistent itching, burning or pain. Lubrication increases with arousal; dryness can happen with stress, medicines or hormonal changes, and water- or silicone-based lubricant reduces friction and pain.",
        "Forms: normal discharge is clear, white or creamy, with a mild or no strong smell, changing with the cycle — thinner and stretchier around ovulation, thicker at other times. Appearance alone is not a diagnosis — testing confirms."
      ]
    },
    {
      "title": "Discharge: normal and not normal",
      "bullets": [
        "Usually normal: clear or white discharge with no itching, burning or strong smell, even if the amount changes during the month, with arousal, pregnancy or hormonal contraception.",
        "Needs a check: a strong fishy smell especially after sex, thin grey discharge, white clumpy cottage-cheese-like discharge with severe itching, yellow/green or frothy discharge, or bleeding unrelated to a period.",
        "Bacterial vaginosis (BV) is an imbalance of vaginal bacteria, often grey discharge and a fishy smell. Yeast (candida) often causes itching, burning and thick white discharge. Symptoms overlap, so repeated pharmacy treatment without diagnosis can delay the right treatment."
      ]
    },
    {
      "title": "Daily care without douching",
      "bullets": [
        "The vagina cleans itself with discharge; do not use internal douches, washes, soap or scented products inside it — they disturb healthy bacteria and raise inflammation.",
        "Wash the vulva outside gently with warm water, dry well, and wear cotton underwear and not-too-tight clothes. Avoid scented wipes and sprays if they irritate.",
        "Never put garlic, vinegar, herbs or anything else inside the vagina to treat or clean it; it can burn, irritate and make things worse."
      ]
    },
    {
      "title": "Periods and contraception",
      "bullets": [
        "Periods vary in length, amount and pain. Change pads, tampons or a cup regularly, wash hands before and after, and clean a reusable cup as instructed.",
        "Contraception options include external/internal condoms, pills, injections, IUDs and implants. Only condoms also protect against sexually transmitted infections; other methods prevent pregnancy only. Choose with a doctor based on health and preference.",
        "A late period with possible pregnancy, heavy bleeding, severe pain or dizziness needs prompt medical assessment."
      ]
    },
    {
      "title": "Sex, infections and pain",
      "bullets": [
        "Vaginal sex can transmit HIV, chlamydia, gonorrhoea, syphilis, HPV, herpes and trichomoniasis, often with no symptoms. Condoms, lubricant and regular testing reduce risk; HPV, herpes and syphilis can also pass by skin contact.",
        "Pain during sex is not something to endure: it may be dryness, infection, pelvic-floor spasm or another cause. Stop if it hurts, use lubricant, and get checked if it repeats.",
        "After condomless sex or a broken condom: HIV PEP must start within 72 hours and every hour counts — go to the nearest medical facility and message Merit on WhatsApp at the same time. Ask about emergency contraception and testing times."
      ]
    },
    {
      "title": "When to see a doctor — and at Merit",
      "bullets": [
        "Seek care soon for severe pelvic pain or fever, bleeding after sex or between periods, painful sores or bumps, persistent burning when peeing, strong-smelling or changed discharge, or symptoms in pregnancy.",
        "At Merit we offer HIV and syphilis testing every day, and a dermatology/venereology clinic on Sunday. Ask for Dr Ali there, in Faisal, El Eshreen Street. Details and map are on the testing page.",
        "You have the right to respectful, confidential care without judgement, whatever your identity, appearance or sex life."
      ]
    }
  ,
{
      "title": "More: your body and rights",
      "bullets": [
            "The vulva and vagina are not a measure of worth or “virginity”, and no examination can prove sexual history. Hymens vary in shape and stretch; bleeding may not happen at all.",
            "Itching, odour or changed discharge is not shameful and need not be endured silently; it deserves respectful diagnosis. Do not keep repeating vaginal treatments yourself if symptoms return.",
            "You may ask why any examination is needed, refuse an uncomfortable examination, request a trusted person present, and ask for explanation before any procedure."
      ]
}
    ,
{
      "title": "More precautions to keep in mind:",
      "bullets": [
            "7) Privacy and safety: plan who knows your health information and store medicines and reports safely if home is not safe. Do not share photos or data with unknown sources.",
            "8) Pregnancy and prevention: hormones are not reliable contraception and do not protect against infections. If pregnancy is possible or sex was condomless, ask about contraception, testing and PEP in time.",
            "9) Mental and physical follow-up: changes in mood, sleep or appetite, or new pain, deserve a doctor conversation, not silent endurance. Trusted community support can help.",
            "Again: do not take any hormones without a specialist doctor; if you already obtain them non-medically, honesty with a doctor is safer than hiding it."
      ]
}
    ],
  "symptomTags": [
    "discharge",
    "pain"
  ],
  "readingMinutes": 6,
  "searchKeywords": "vagina vaginal health discharge itching BV yeast candida douching period contraception people with a vagina"
},

{
  "id": "positive-sexual-health",
  slug: "positive-sexual-health",
  "category": "basics",
  "kicker": "Positive sexual health",
  "title": "Positive sexual health",
  "englishTag": "Positive sexual health",
  "shortLabel": "Positive health",
  "icon": "heart-pulse",
  "summary": "Sexual health is not only absence of disease or pregnancy: it is consent, pleasure, communication, safety, body acceptance and respectful relationships without coercion, fear or stigma.",
  "subsections": [
    {
      "title": "Consent first, always",
      "bullets": [
        "Consent is free, clear and enthusiastic agreement to each step, from someone able to agree, without pressure, threats, or intoxication preventing a decision. Silence is not consent, and agreeing once is not agreeing always.",
        "Anyone may say no or stop at any moment, even after starting, agreeing before, or being in a relationship or marriage. Respecting refusal is central to pleasure and safety.",
        "Ask and listen: “Is this okay?”, “Shall we continue?”, “What feels good?” These questions build trust."
      ]
    },
    {
      "title": "Pleasure is for everyone",
      "bullets": [
        "Pleasure is not one partner's goal or a performance to prove something. Many bodies need foreplay, time and communication; orgasm may or may not happen, and that is not failure.",
        "Exploring your body alone or with a consenting partner can help you learn what feels good. There is no single “normal” desire or pleasure.",
        "Pain is not the price of pleasure. If there is pain, dryness or fear, stop or slow down, use lubricant, and seek care if it repeats."
      ]
    },
    {
      "title": "Communication and boundaries",
      "bullets": [
        "Talk about boundaries, desires, condoms, testing and contraception before sex, not under pressure in the moment. Clear talk reduces anxiety and misunderstanding.",
        "Jealousy, control, phone monitoring and pressure for condomless sex are signs of an unsafe relationship. Healthy relationships include respect, privacy and room to refuse.",
        "If boundaries are broken or there is violence or coercion, it is not your fault. Seek trusted medical, psychological and legal support, and HIV PEP within 72 hours if there is HIV risk."
      ]
    },
    {
      "title": "Body acceptance and difference",
      "bullets": [
        "Bodies, genitals, desires and identities vary. Shape, weight, disability, gender identity or orientation do not reduce your right to respect, pleasure and care.",
        "Myths that pleasure is only for men, or that worth depends on a hymen or sexual experience, cause fear and stigma and are not medical information.",
        "Compare yourself with your needs, not films or social media. What suits others need not suit you."
      ]
    },
    {
      "title": "Safety without fear",
      "bullets": [
        "Condoms and suitable lubricant, regular testing, vaccines, and PrEP/PEP when needed are safety tools, not signs of distrust.",
        "Agree testing and results honestly, remembering many infections have no symptoms. Testing is a shared responsibility.",
        "For non-judgemental talk about consent, pleasure, relationships or safety, message Merit on WhatsApp in complete privacy."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 6,
  "searchKeywords": "positive sexual health consent pleasure communication boundaries body acceptance relationships"
},
{
  "id": "female-genital-mutilation",
  slug: "female-genital-mutilation",
  "category": "basics",
  "kicker": "Body and rights",
  "title": "Female genital mutilation (FGM)",
  "englishTag": "FGM",
  "shortLabel": "FGM",
  "icon": "scale",
  "summary": "FGM is cutting or injuring girls' and women's external genitals for no medical reason. It is harmful and criminalised in Egypt, has no health benefit, and every girl has the right to bodily integrity.",
  "subsections": [
    {
      "title": "What FGM is and its types",
      "bullets": [
        "Female genital mutilation is partial or total removal of the clitoris and/or labia, or other injury to external genitals, with no medical need. WHO classifies four types by what is cut or stitched; all are harmful.",
        "It usually happens in childhood or adolescence, sometimes by a doctor or nurse — called medicalised FGM — but that is neither safe nor legal, because the harm is the cutting itself, not only the instruments.",
        "FGM is not male circumcision and not cosmetic surgery freely chosen by an adult; it usually happens to a child unable to consent or refuse."
      ]
    },
    {
      "title": "Short- and long-term harms",
      "bullets": [
        "Immediately: severe pain, bleeding, shock, infection, difficulty or retention of urine, and sometimes death, plus injury to nearby tissue.",
        "Long term: chronic pain, repeated urinary and vaginal infections, menstrual problems, scars and cysts, painful or difficult sex and reduced sensation, and pregnancy and childbirth complications.",
        "Psychologically: fear, trauma, anxiety, depression and problems with trust and body image; the memory can stay painful for years. There is no guaranteed 'minor' safe cut."
      ]
    },
    {
      "title": "Myths and facts",
      "bullets": [
        "Myth: FGM protects chastity or reduces 'excess' desire. Fact: desire and behaviour are not controlled by cutting an organ; upbringing, consent and boundaries matter, not injury.",
        "Myth: FGM is cleanliness, a religious duty or a condition for marriage. Fact: there is no health benefit, official religious institutions in Egypt have rejected it, and a girl's worth is not tied to cutting her body.",
        "Myth: 'A doctor with anaesthesia means no harm.' Fact: anaesthesia may reduce pain at the moment but cannot restore cut tissue or prevent physical, psychological and sexual complications."
      ]
    },
    {
      "title": "Egyptian law and your rights",
      "bullets": [
        "FGM is criminalised in Egypt even if parents request it and even if a doctor performs it, with severe penalties that increase if disability or death results. This is general information, not legal advice.",
        "If a girl is at risk, early action protects her: tell a trusted person, child helpline or rights organisation, or message Merit on WhatsApp in complete privacy. Immediate danger needs urgent reporting and protection.",
        "Someone who was cut is not at fault and lacks nothing. She deserves respectful medical and psychological care without judgement, and may refuse unnecessary examination or ask for explanation and a companion."
      ]
    },
    {
      "title": "Care and support",
      "bullets": [
        "For pain, repeated infections, urinary or menstrual problems, painful sex, or pregnancy and birth complications, seek assessment from a respectful gynaecologist or dermatology/venereology doctor, stating your concerns and examination boundaries clearly.",
        "Psychological support matters as much as medical care: trauma, fear, anger or grief are understandable. A specialist or safe support group can help, and nobody may pressure you to share details before you are ready.",
        "Pleasure and consent remain your right after FGM. Many bodies can still feel sensation and pleasure in different ways; partner communication, lubricant and stopping anything painful are basics. Message Merit on WhatsApp for support or referral."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 7,
  "searchKeywords": "female genital mutilation FGM cutting girls Egypt law"
},
{
  "id": "menstrual-cycle-mood",
  slug: "menstrual-cycle-mood",
  "category": "basics",
  "kicker": "Body and health",
  "title": "Menstrual cycle and mood",
  "englishTag": "Period and mood",
  "shortLabel": "Period & mood",
  "icon": "activity",
  "summary": "A period is not only a few days of bleeding: hormonal changes across the month can affect mood, energy, desire and pain. Understanding them helps distinguish normal from needing a doctor, without stigma or mockery.",
  "subsections": [
    {
      "title": "How the cycle works",
      "bullets": [
        "A cycle runs from the first day of bleeding to the first day of the next. For most adults it is 21–35 days, bleeding usually lasts two to seven days, and variation between people is normal.",
        "Hormones rise and fall across the month: oestrogen rises before ovulation, progesterone after, and without pregnancy hormones fall and bleeding begins. This can affect sleep, appetite, concentration, desire and mood.",
        "Desire is not constant: it may rise around ovulation for some and fall before a period or with tiredness, stress, poor sleep and medicines. That does not mean love has faded, and nobody owes sex from fear of upsetting a partner."
      ]
    },
    {
      "title": "Mood before a period: PMS and PMDD",
      "bullets": [
        "Premenstrual syndrome (PMS) brings physical and emotional symptoms in the days before bleeding: irritability, sadness, anxiety, bloating, breast pain, headache and tiredness, usually easing as bleeding starts.",
        "Premenstrual dysphoric disorder (PMDD) is more severe: collapsed mood, intense anger or crying, feeling out of control, affecting work and relationships. It is a medical condition deserving diagnosis and treatment, not 'drama' or weak character.",
        "Tracking cycle and mood for a few months helps you notice patterns and talk to a doctor with clear information. Sleep, balanced food, movement and less caffeine may ease symptoms for some."
      ]
    },
    {
      "title": "Pain and bleeding: when to worry",
      "bullets": [
        "Mild to moderate cramps in the first days are common; heat, movement and pain relief as medically advised may help. Pain that stops your life every month should not be endured in silence.",
        "See a doctor for very heavy bleeding or large clots, periods longer than a week, bleeding between periods or after sex, severe or worsening pain, fever, foul discharge, or a late period with possible pregnancy.",
        "Severe period pain can signal endometriosis, fibroids or infection, and heavy bleeding can cause anaemia. Early diagnosis matters, and you deserve respectful examination, explanation and refusal of any touch without consent."
      ]
    },
    {
      "title": "'Are you on your period?'",
      "bullets": [
        "Asked during an argument, this often cancels anger instead of hearing it, as if feelings were 'hormones' and therefore unreal. Hormones can affect mood, but anger can still have a real cause that deserves listening.",
        "You may say: 'Hear the issue itself; do not explain my feelings by my period.' If you notice mood is harder before bleeding, that is body information to plan and rest around, not a stigma.",
        "Periods are not shameful, impure or a disgraceful secret. Respectful talk at home, work and in relationships reduces fear and makes care easier to seek."
      ]
    },
    {
      "title": "Care and support",
      "bullets": [
        "Choose the bleeding product that suits you — pads, tampons, menstrual cup or period underwear — change regularly and wash hands before and after. No product is morally cleaner than another.",
        "If mood, pain or bleeding affect your life, seek medical and psychological care. For non-judgemental talk or referral to a respectful doctor, message Merit on WhatsApp in complete privacy."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 7,
  "searchKeywords": "menstrual cycle period mood PMS PMDD period pain bleeding"
},
{
  "id": "beauty-standards",
  slug: "beauty-standards",
  "category": "basics",
  "kicker": "Body and image",
  "title": "Beauty standards",
  "englishTag": "Beauty standards",
  "shortLabel": "Beauty standards",
  "icon": "info",
  "summary": "Beauty standards are not natural facts: images change by time and place, and cosmetic companies and social media profit when we feel not enough. Your body is not a permanent repair project.",
  "subsections": [
    {
      "title": "Standards change and are sold",
      "bullets": [
        "What counts as 'beautiful' has changed across eras and countries: weight, colour, hair, facial features and body size. If a standard changes, it is taste, fashion and market, not a law of nature.",
        "Cosmetic companies sell the solution after creating the problem: lightening and tanning, slimming and sculpting, hair removal and hair transplant, filler, Botox and 'anti-flaw' products. Advertising is not medical advice, and a filter is not a real face.",
        "Social media shows selected moments, angles, lighting and edits, then we compare our ordinary day with them. That comparison raises anxiety and dissatisfaction even for people close to the standard."
      ]
    },
    {
      "title": "Skin, hair and weight",
      "bullets": [
        "Skin colour is not a measure of worth or cleanliness. Lightening creams may contain harmful mercury or strong steroids and cause inflammation, skin thinning and worse; ask a dermatologist before any colour-changing product.",
        "Body hair is natural, and removing it is a personal choice, not a condition of cleanliness, femininity or acceptance. If you choose removal, dye or straightening, use safer methods and watch for allergy and burns.",
        "Weight and shape are affected by genetics, hormones, medicines, sleep, stress and circumstances, not only 'willpower'. Health is energy, movement, tests, sleep and mood, not a scale number or clothing size."
      ]
    },
    {
      "title": "Body image and mental health",
      "bullets": [
        "Body dissatisfaction is common, but obsession with mirrors, photos or food, or intense self-hatred, deserves psychological support. Eating disorders are serious medical conditions, not successful dieting.",
        "Warning signs: starving or deliberate vomiting, compulsive exercise, intense fear of weight gain, dizziness or fainting, or repeated cosmetic procedures despite harm. Seek medical and psychological help early, without shame.",
        "Comments about people's weight, colour, hair and features can wound and stigmatise. Boundaries are a right: 'No comments on my body' is a complete sentence."
      ]
    },
    {
      "title": "Body acceptance without pressure",
      "bullets": [
        "Acceptance does not mean loving everything about yourself daily, nor forbidding care for your appearance. It means worth and rights to respect, pleasure and care are not conditional on one look.",
        "Choose what suits you: make-up or none, long or short hair, loose or fitted clothes, exercise for pleasure and health not punishment. Free choice differs from fear of rejection.",
        "Reduce content that makes you feel lacking and follow diverse, real bodies and faces. For supportive, non-judgemental talk, message Merit on WhatsApp in complete privacy."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 7,
  "searchKeywords": "beauty standards body image skin lightening weight hair cosmetics"
},
{
  "id": "contraception-choices",
  slug: "contraception-choices",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Contraception: how to choose",
  "englishTag": "contraception-choices",
  "shortLabel": "Contraception",
  "icon": "info",
  "summary": "This article is from The Sex Talk بالعربي. There is no one right method for everyone: the choice depends on your health, routine, pregnancy plans and comfort, and the decision is yours after a clear explanation without pressure.",
  "subsections": [
    {
      "title": "Long-acting methods",
      "bullets": [
        "The copper IUD has no hormones and the hormonal IUD releases hormone locally; both are highly effective for years with no daily reminder, and are fitted and removed by a clinician.",
        "The implant under the skin of the arm is effective for years and removable, and may change bleeding patterns."
      ]
    },
    {
      "title": "Daily and monthly methods",
      "bullets": [
        "Pills, patch, ring and injection are hormonal methods with different schedules; missed or late doses reduce effectiveness, and some are unsuitable with high blood pressure, clot history or migraine with visual symptoms.",
        "External and internal condoms prevent pregnancy and reduce many infections — the only choice that does both."
      ]
    },
    {
      "title": "Your decision and rights",
      "bullets": [
        "You may ask about effectiveness, side effects, cost and how to stop, and refuse any method that does not suit you.",
        "Emergency contraception is for after unprotected sex or method failure and works best early; it is not a regular method — ask a pharmacist or clinician quickly."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "contraception-choices The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
{
  "id": "gynecologist-visit",
  slug: "gynecologist-visit",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Seeing a gynecologist without fear",
  "englishTag": "gynecologist-visit",
  "shortLabel": "Gynecologist visit",
  "icon": "info",
  "summary": "This article is from The Sex Talk بالعربي. A gynecology visit is healthcare, not a morality test: you have the right to privacy, explanation and consent before any examination, and to refuse anything unexplained or painful.",
  "subsections": [
    {
      "title": "Before the visit",
      "bullets": [
        "Write down questions, symptoms, your last period and any medicines or contraception, and bring someone you trust if that helps.",
        "You do not need to be married to get care; pain, bleeding or unusual discharge are reason enough."
      ]
    },
    {
      "title": "During the exam",
      "bullets": [
        "The clinician should explain each step and ask permission before touching or using a speculum, and you may stop the exam at any moment.",
        "Virginity testing is not medical and proves nothing about your sex life; you may refuse it. Comments about your body or life, or scare tactics, are medical violence, not care."
      ]
    },
    {
      "title": "After the visit",
      "bullets": [
        "Ask for a clear diagnosis, written plan, alternatives and cost, and when to return or seek urgent care.",
        "If you felt humiliated, ignored or pressured, you may change clinician and seek a second opinion, or contact Merit privately for support."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "gynecologist-visit The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
{
  "id": "child-marriage",
  slug: "child-marriage",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Child marriage: why it harms",
  "englishTag": "child-marriage",
  "shortLabel": "Child marriage",
  "icon": "info",
  "summary": "This article is from The Sex Talk بالعربي. Marrying off a girl is not protection: it cuts education and childhood and exposes her to violence, early pregnancy and health risks, and a child cannot give free, full consent.",
  "subsections": [
    {
      "title": "Health and mental-health risks",
      "bullets": [
        "Early pregnancy raises risks of anemia, pre-eclampsia, preterm birth and complications for mother and baby.",
        "Child marriage is linked to partner violence, depression, isolation and leaving school, reducing later work and independence."
      ]
    },
    {
      "title": "Consent and rights",
      "bullets": [
        "Real consent needs maturity, information and freedom to refuse without fear or pressure; a child is not in that position.",
        "Education, health, play and safety are rights, not rewards withdrawn for marriage."
      ]
    },
    {
      "title": "If a child is at risk",
      "bullets": [
        "Listen without blame and avoid violent confrontation; look for a child-protection body, trusted association or child helpline in your country.",
        "If you are threatened yourself, seek a safe person or contact Merit on WhatsApp privately to think through safe steps."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "child-marriage The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
];
