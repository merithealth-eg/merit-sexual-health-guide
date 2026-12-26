import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_FR: TocGroup[] = [
  {
    id: 'basics',
    title: 'Notions de base',
    items: [
      { id: 'intro', label: 'Introduction', route: '/guide/intro', anchorId: 'intro', keywords: 'introduction initiative merit' },
      { id: 'sexual-health', label: 'Qu\u2019est-ce que la santé sexuelle ?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'santé sexuelle OMS' },
      { id: 'sti-std', label: 'Infection ou maladie ?', tag: 'IST/MST', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'infection maladie IST MST différence' },
    ],
  },
  {
    id: 'viral',
    title: 'Infections virales',
    items: [
      { id: 'hiv', label: 'VIH', tag: 'VIH', route: '/guide/hiv', anchorId: 'hiv', keywords: 'VIH sida CD4 PrEP PEP fenêtre I=I' },
      { id: 'hav', label: 'Hépatite A', tag: 'VHA', route: '/guide/hav', anchorId: 'hav', keywords: 'VHA foie féco-oral vaccin' },
      { id: 'hbv', label: 'Hépatite B', tag: 'VHB', route: '/guide/hbv', anchorId: 'hbv', keywords: 'VHB jaunisse vaccin HBsAg' },
      { id: 'hcv', label: 'Hépatite C', tag: 'VHC', route: '/guide/hcv', anchorId: 'hcv', keywords: 'VHC sang Anti-VHC ARN' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox vésicules éruption vaccin' },
      { id: 'hpv', label: 'HPV', tag: 'HPV', route: '/guide/hpv', anchorId: 'hpv', keywords: 'HPV verrues Gardasil col' },
      { id: 'herpes', label: 'Herpès simplex', tag: 'HSV', route: '/guide/herpes', anchorId: 'herpes', keywords: 'HSV herpès vésicules ulcères PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Infections bactériennes',
    items: [
      { id: 'syphilis', label: 'Syphilis', tag: 'Syphilis', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'syphilis ulcère indolore RPR VDRL' },
      { id: 'chlamydia', label: 'Chlamydia', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'chlamydia écoulements brûlures NAAT' },
      { id: 'gonorrhea', label: 'Gonorrhée', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonorrhée écoulements brûlures NAAT' },
      { id: 'mgen', label: 'Mycoplasme génital', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'mycoplasme écoulements résistance' },
      { id: 'chancroid', label: 'Chancre mou', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'chancre mou ulcère douloureux ganglions' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV chlamydia rectum ganglions' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Affections parasitaires, cutanées et similaires',
    items: [
      { id: 'trich', label: 'Trichomonase', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parasite écoulements démangeaisons' },
      { id: 'other', label: 'Poux du pubis, gale et molluscum', route: '/guide/other', anchorId: 'other', keywords: 'poux du pubis gale molluscum' },
      { id: 'lookalikes', label: 'Affections ressemblant à des infections', tag: 'VB/IU', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'VB mycose IU urinaire' },
    ],
  },
  {
    id: 'help',
    title: 'Dépistage, prévention et aide',
    items: [
      { id: 'testing', label: 'Dépistage et période fenêtre', route: '/testing', isPage: true, keywords: 'test dépistage fenêtre NAT NAAT rapide domicile' },
      { id: 'prevention', label: 'Prévention et vaccins', route: '/prevention', isPage: true, keywords: 'prévention préservatif vaccin PrEP PEP I=I' },
      { id: 'urgent', label: 'Quand consulter ?', route: '/urgent', isPage: true, keywords: 'urgence 72 heures agression douleur testiculaire' },
      { id: 'contact', label: 'Nous contacter', route: '/contact', isPage: true, keywords: 'whatsapp appel gratuit consultation X' },
      { id: 'privacy', label: 'Politique de confidentialité', route: '/privacy', isPage: true, keywords: 'confidentialité vie privée données' },
      { id: 'sources', label: 'Références médicales', route: '/sources', isPage: true, keywords: 'OMS CDC références' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_FR = [
  { id: 'intro', label: 'Intro' },
  { id: 'hiv', label: 'VIH' },
  { id: 'hav', label: 'Hép. A' },
  { id: 'hbv', label: 'Hép. B' },
  { id: 'hcv', label: 'Hép. C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Syphilis' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'Herpès' },
  { id: 'chlamydia', label: 'Chlamydia' },
  { id: 'gonorrhea', label: 'Gonorrhée' },
  { id: 'mgen', label: 'Mycoplasme' },
  { id: 'chancroid', label: 'Chancre' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Autres' },
  { id: 'lookalikes', label: 'Similaires' },
];
