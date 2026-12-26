import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_TR: TocGroup[] = [
  {
    id: 'basics',
    title: 'Temel bilgiler',
    items: [
      { id: 'intro', label: 'Giriş', route: '/guide/intro', anchorId: 'intro', keywords: 'giriş merit girişimi' },
      { id: 'sexual-health', label: 'Cinsel sağlık nedir?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'cinsel sağlık DSÖ' },
      { id: 'sti-std', label: 'Enfeksiyon mu, hastalık mı?', tag: 'CYBE/CYBH', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'enfeksiyon hastalık CYBE CYBH fark' },
    ],
  },
  {
    id: 'viral',
    title: 'Viral enfeksiyonlar',
    items: [
      { id: 'hiv', label: 'HIV', tag: 'HIV', route: '/guide/hiv', anchorId: 'hiv', keywords: 'HIV AIDS CD4 PrEP PEP pencere I=I' },
      { id: 'hav', label: 'Hepatit A', tag: 'HAV', route: '/guide/hav', anchorId: 'hav', keywords: 'HAV karaciğer dışkı-ağız aşı' },
      { id: 'hbv', label: 'Hepatit B', tag: 'HBV', route: '/guide/hbv', anchorId: 'hbv', keywords: 'HBV sarılık aşı HBsAg' },
      { id: 'hcv', label: 'Hepatit C', tag: 'HCV', route: '/guide/hcv', anchorId: 'hcv', keywords: 'HCV kan Anti-HCV RNA' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox su toplaması döküntü aşı' },
      { id: 'hpv', label: 'HPV', tag: 'HPV', route: '/guide/hpv', anchorId: 'hpv', keywords: 'HPV siğil Gardasil rahim ağzı' },
      { id: 'herpes', label: 'Herpes simpleks', tag: 'HSV', route: '/guide/herpes', anchorId: 'herpes', keywords: 'HSV herpes su toplaması ülser PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Bakteriyel enfeksiyonlar',
    items: [
      { id: 'syphilis', label: 'Sifiliz', tag: 'Sifiliz', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'sifiliz ülser RPR VDRL' },
      { id: 'chlamydia', label: 'Klamidya', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'klamidya akıntı yanma NAAT' },
      { id: 'gonorrhea', label: 'Gonore', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonore bel soğukluğu akıntı yanma NAAT' },
      { id: 'mgen', label: 'Genital mikoplazma', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'mikoplazma akıntı direnç' },
      { id: 'chancroid', label: 'Yumuşak şankr', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'yumuşak şankr ağrılı ülser lenf düğümü' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV klamidya makat lenf düğümü' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Paraziter, deri ve benzer durumlar',
    items: [
      { id: 'trich', label: 'Trikomoniyaz', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parazit akıntı kaşıntı' },
      { id: 'other', label: 'Kasık biti, uyuz ve molluskum', route: '/guide/other', anchorId: 'other', keywords: 'kasık biti uyuz molluskum' },
      { id: 'lookalikes', label: 'Enfeksiyona benzeyen durumlar', tag: 'BV/İYE', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'BV mantar İYE idrar' },
    ],
  },
  {
    id: 'help',
    title: 'Testler, korunma ve yardım',
    items: [
      { id: 'testing', label: 'Testler ve pencere dönemi', route: '/testing', isPage: true, keywords: 'test tarama pencere NAT NAAT hızlı evde' },
      { id: 'prevention', label: 'Korunma ve aşılar', route: '/prevention', isPage: true, keywords: 'korunma prezervatif aşı PrEP PEP I=I' },
      { id: 'urgent', label: 'Ne zaman hekime gitmeli?', route: '/urgent', isPage: true, keywords: 'acil 72 saat saldırı testis ağrısı' },
      { id: 'contact', label: 'İletişim', route: '/contact', isPage: true, keywords: 'whatsapp telefon ücretsiz danışmanlık X' },
      { id: 'privacy', label: 'Gizlilik politikası', route: '/privacy', isPage: true, keywords: 'gizlilik özel hayat veriler' },
      { id: 'sources', label: 'Tıbbi kaynaklar', route: '/sources', isPage: true, keywords: 'DSÖ WHO CDC kaynaklar' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_TR = [
  { id: 'intro', label: 'Giriş' },
  { id: 'hiv', label: 'HIV' },
  { id: 'hav', label: 'Hep. A' },
  { id: 'hbv', label: 'Hep. B' },
  { id: 'hcv', label: 'Hep. C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Sifiliz' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'Herpes' },
  { id: 'chlamydia', label: 'Klamidya' },
  { id: 'gonorrhea', label: 'Gonore' },
  { id: 'mgen', label: 'Mikoplazma' },
  { id: 'chancroid', label: 'Şankr' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Diğer' },
  { id: 'lookalikes', label: 'Benzer' },
];
