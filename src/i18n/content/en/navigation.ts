import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_EN: TocGroup[] = [
  {
    id: 'basics',
    title: 'Basic concepts',
    items: [
      { id: 'intro', label: 'Introduction', route: '/guide/intro', anchorId: 'intro', keywords: 'introduction merit initiative' },
      { id: 'sexual-health', label: 'What is sexual health?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'sexual health WHO' },
      { id: 'sti-std', label: 'Infection or disease?', tag: 'STI/STD', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'infection disease STI STD difference' },
    ],
  },
  {
    id: 'viral',
    title: 'Viral infections',
    items: [
      { id: 'hiv', label: 'HIV', tag: 'HIV', route: '/guide/hiv', anchorId: 'hiv', keywords: 'HIV AIDS CD4 PrEP PEP window U=U' },
      { id: 'hav', label: 'Hepatitis A', tag: 'HAV', route: '/guide/hav', anchorId: 'hav', keywords: 'HAV liver faecal-oral vaccine' },
      { id: 'hbv', label: 'Hepatitis B', tag: 'HBV', route: '/guide/hbv', anchorId: 'hbv', keywords: 'HBV jaundice vaccine HBsAg' },
      { id: 'hcv', label: 'Hepatitis C', tag: 'HCV', route: '/guide/hcv', anchorId: 'hcv', keywords: 'HCV blood Anti-HCV RNA' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox blisters rash vaccine' },
      { id: 'hpv', label: 'HPV', tag: 'HPV', route: '/guide/hpv', anchorId: 'hpv', keywords: 'HPV warts Gardasil cervix' },
      { id: 'herpes', label: 'Herpes simplex', tag: 'HSV', route: '/guide/herpes', anchorId: 'herpes', keywords: 'HSV herpes blisters ulcers PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Bacterial infections',
    items: [
      { id: 'syphilis', label: 'Syphilis', tag: 'Syphilis', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'syphilis painless ulcer RPR VDRL' },
      { id: 'chlamydia', label: 'Chlamydia', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'chlamydia discharge burning urine NAAT' },
      { id: 'gonorrhea', label: 'Gonorrhoea', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonorrhoea discharge burning urine NAAT' },
      { id: 'mgen', label: 'Genital mycoplasma', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'mycoplasma discharge resistance' },
      { id: 'chancroid', label: 'Chancroid', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'chancroid painful ulcer glands' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV chlamydia rectum glands' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Parasitic, skin and look-alike conditions',
    items: [
      { id: 'trich', label: 'Trichomoniasis', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parasite discharge itching' },
      { id: 'other', label: 'Pubic lice, scabies and molluscum', route: '/guide/other', anchorId: 'other', keywords: 'pubic lice scabies molluscum' },
      { id: 'lookalikes', label: 'Conditions resembling infections', tag: 'BV/UTI', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'BV yeast UTI urinary' },
    ],
  },
  {
    id: 'help',
    title: 'Testing, prevention and help',
    items: [
      { id: 'testing', label: 'Testing and the window period', route: '/testing', isPage: true, keywords: 'test window NAT NAAT rapid home' },
      { id: 'prevention', label: 'Prevention and vaccines', route: '/prevention', isPage: true, keywords: 'prevention condom vaccine PrEP PEP U=U' },
      { id: 'urgent', label: 'When should I get help?', route: '/urgent', isPage: true, keywords: 'urgent 72 hours assault testicular pain' },
      { id: 'contact', label: 'Contact us', route: '/contact', isPage: true, keywords: 'whatsapp call free consultation X' },
      { id: 'privacy', label: 'Privacy policy', route: '/privacy', isPage: true, keywords: 'privacy confidentiality data' },
      { id: 'sources', label: 'Medical references', route: '/sources', isPage: true, keywords: 'WHO CDC references' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_EN = [
  { id: 'intro', label: 'Intro' },
  { id: 'hiv', label: 'HIV' },
  { id: 'hav', label: 'Hep A' },
  { id: 'hbv', label: 'Hep B' },
  { id: 'hcv', label: 'Hep C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Syphilis' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'Herpes' },
  { id: 'chlamydia', label: 'Chlamydia' },
  { id: 'gonorrhea', label: 'Gonorrhoea' },
  { id: 'mgen', label: 'Mycoplasma' },
  { id: 'chancroid', label: 'Chancroid' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Other skin' },
  { id: 'lookalikes', label: 'Look-alikes' },
];
