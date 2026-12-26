import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_DE: TocGroup[] = [
  {
    id: 'basics',
    title: 'Grundlagen',
    items: [
      { id: 'intro', label: 'Einleitung', route: '/guide/intro', anchorId: 'intro', keywords: 'einleitung merit-initiative' },
      { id: 'sexual-health', label: 'Was ist sexuelle Gesundheit?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'sexuelle gesundheit WHO' },
      { id: 'sti-std', label: 'Infektion oder Krankheit?', tag: 'STI/STD', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'infektion krankheit STI STD unterschied' },
    ],
  },
  {
    id: 'viral',
    title: 'Virale Infektionen',
    items: [
      { id: 'hiv', label: 'HIV', tag: 'HIV', route: '/guide/hiv', anchorId: 'hiv', keywords: 'HIV AIDS CD4 PrEP PEP fenster I=I' },
      { id: 'hav', label: 'Hepatitis A', tag: 'HAV', route: '/guide/hav', anchorId: 'hav', keywords: 'HAV leber fäkal-oral impfung' },
      { id: 'hbv', label: 'Hepatitis B', tag: 'HBV', route: '/guide/hbv', anchorId: 'hbv', keywords: 'HBV gelbsucht impfung HBsAg' },
      { id: 'hcv', label: 'Hepatitis C', tag: 'HCV', route: '/guide/hcv', anchorId: 'hcv', keywords: 'HCV blut Anti-HCV RNA' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox bläschen ausschlag impfung' },
      { id: 'hpv', label: 'HPV', tag: 'HPV', route: '/guide/hpv', anchorId: 'hpv', keywords: 'HPV warzen gardasil gebärmutterhals' },
      { id: 'herpes', label: 'Herpes simplex', tag: 'HSV', route: '/guide/herpes', anchorId: 'herpes', keywords: 'HSV herpes bläschen geschwüre PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Bakterielle Infektionen',
    items: [
      { id: 'syphilis', label: 'Syphilis', tag: 'Syphilis', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'syphilis geschwür RPR VDRL' },
      { id: 'chlamydia', label: 'Chlamydien', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'chlamydien ausfluss brennen NAAT' },
      { id: 'gonorrhea', label: 'Gonorrhoe', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonorrhoe tripper ausfluss brennen NAAT' },
      { id: 'mgen', label: 'Mycoplasma genitalium', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'mykoplasmen ausfluss resistenz' },
      { id: 'chancroid', label: 'Weicher Schanker', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'weicher schanker geschwür lymphknoten' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV chlamydien enddarm lymphknoten' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Parasitäre, Haut- und ähnliche Erkrankungen',
    items: [
      { id: 'trich', label: 'Trichomoniasis', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parasit ausfluss juckreiz' },
      { id: 'other', label: 'Filzläuse, Krätze und Molluscum', route: '/guide/other', anchorId: 'other', keywords: 'filzläuse krätze molluscum' },
      { id: 'lookalikes', label: 'Erkrankungen, die Infektionen ähneln', tag: 'BV/HWI', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'BV pilz HWI harnweg' },
    ],
  },
  {
    id: 'help',
    title: 'Tests, Vorbeugung und Hilfe',
    items: [
      { id: 'testing', label: 'Tests und Fensterphase', route: '/testing', isPage: true, keywords: 'test tests fenster NAT NAAT schnell zu hause' },
      { id: 'prevention', label: 'Vorbeugung und Impfungen', route: '/prevention', isPage: true, keywords: 'vorbeugung kondom impfung PrEP PEP I=I' },
      { id: 'urgent', label: 'Wann zum Arzt?', route: '/urgent', isPage: true, keywords: 'notfall 72 stunden gewalt hodenschmerz' },
      { id: 'contact', label: 'Kontakt', route: '/contact', isPage: true, keywords: 'whatsapp anruf kostenlos beratung X' },
      { id: 'privacy', label: 'Datenschutzerklärung', route: '/privacy', isPage: true, keywords: 'vertraulichkeit privatsphäre daten' },
      { id: 'sources', label: 'Medizinische Quellen', route: '/sources', isPage: true, keywords: 'WHO CDC quellen' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_DE = [
  { id: 'intro', label: 'Intro' },
  { id: 'hiv', label: 'HIV' },
  { id: 'hav', label: 'Hep. A' },
  { id: 'hbv', label: 'Hep. B' },
  { id: 'hcv', label: 'Hep. C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Syphilis' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'Herpes' },
  { id: 'chlamydia', label: 'Chlamydien' },
  { id: 'gonorrhea', label: 'Gonorrhoe' },
  { id: 'mgen', label: 'Mykoplasmen' },
  { id: 'chancroid', label: 'Schanker' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Weitere' },
  { id: 'lookalikes', label: 'Ähnliche' },
];
