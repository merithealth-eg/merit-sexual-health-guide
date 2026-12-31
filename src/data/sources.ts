import { SourceItem } from './types';

// Optional `lastReviewed` (ISO YYYY-MM-DD) is left unset until verified by a reviewer.
export const SOURCES: SourceItem[] = [
  // WHO (4)
  {
    id: 'who-sti',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: العدوى المنقولة جنسياً (STIs)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-%28stis%29',
  },
  {
    id: 'cdc-oral-sex',
    org: 'CDC',
    title: 'CDC: About STI Risk and Oral Sex',
    url: 'https://www.cdc.gov/sti/about/about-sti-risk-and-oral-sex.html',
  },
  {
    id: 'who-syphilis',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: الزهري (Syphilis)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/syphilis',
  },
  {
    id: 'who-hcv',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: التهاب الكبد C (Hepatitis C)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/hepatitis-c',
  },
  {
    id: 'who-mpox',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: جدري القرود (Mpox)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/mpox',
  },
  {
    id: 'who-hbv-treatment',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: التهاب الكبد B — العلاج',
    url: 'https://www.who.int/news-room/fact-sheets/detail/hepatitis-b',
  },
  {
    id: 'who-hbv-2024',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: إرشادات 2024 لالتهاب الكبد B المزمن',
    url: 'https://www.who.int/news/item/29-03-2024-who-publishes-updated-guidelines-on-hepatitis-b',
  },
  {
    id: 'who-hav',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: التهاب الكبد A (Hepatitis A)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/hepatitis-a',
  },

  // aidsmap + CDC
  {
    id: 'aidsmap-hiv-testing',
    org: 'aidsmap',
    title: 'aidsmap: فحص HIV ومتى يجب الفحص',
    url: 'https://aidsmap.com/about-hiv/testing-health-monitoring/what-is-the-window-period-for-hiv-testing/',
  },
  {
    id: 'aidsmap-pep',
    org: 'aidsmap',
    title: 'aidsmap: الوقاية بعد التعرض (PEP)',
    url: 'https://aidsmap.com/about-hiv/transmission-prevention/post-exposure-prophylaxis-pep/',
  },
  {
    id: 'aidsmap-prep',
    org: 'aidsmap',
    title: 'aidsmap: الوقاية قبل التعرض (PrEP)',
    url: 'https://aidsmap.com/about-hiv/prep/pre-exposure-prophylaxis-prep/',
  },
  {
    id: 'aidsmap-uu',
    org: 'aidsmap',
    title: 'aidsmap: غير قابل للكشف = غير قابل للانتقال (U=U)',
    url: 'https://aidsmap.com/about-hiv/transmission-prevention/basics-undetectable-untransmittable-u-u/',
  },
  {
    id: 'cdc-pep-2025',
    org: 'CDC',
    title: 'CDC: إرشادات PEP المحدثة لعام 2025 (MMWR)',
    url: 'https://www.cdc.gov/mmwr/volumes/74/rr/rr7401a1.htm',
  },
  {
    id: 'aidsmap-chlamydia',
    org: 'aidsmap',
    title: 'aidsmap: الكلاميديا (Chlamydia)',
    url: 'https://aidsmap.com/about-hiv/sexual-health/chlamydia/',
  },
  {
    id: 'aidsmap-gonorrhoea',
    org: 'aidsmap',
    title: 'aidsmap: السيلان (Gonorrhoea)',
    url: 'https://aidsmap.com/about-hiv/sexual-health/gonorrhoea/',
  },
  {
    id: 'aidsmap-herpes',
    org: 'aidsmap',
    title: 'aidsmap: الهربس (Herpes)',
    url: 'https://aidsmap.com/about-hiv/sexual-health/herpes/',
  },
  {
    id: 'aidsmap-hpv',
    org: 'aidsmap',
    title: 'aidsmap: فيروس الورم الحليمي البشري (HPV) والثآليل التناسلية',
    url: 'https://aidsmap.com/about-hiv/sexual-health/human-papillomavirus-hpv-and-genital-warts/',
  },
  {
    id: 'cdc-hbv-symptoms',
    org: 'CDC',
    title: 'CDC: أعراض التهاب الكبد B',
    url: 'https://www.cdc.gov/hepatitis-b/signs-symptoms/index.html',
  },
  {
    id: 'cdc-hepatitis-sex',
    org: 'CDC',
    title: 'CDC: التهاب الكبد الفيروسي والنشاط الجنسي',
    url: 'https://www.cdc.gov/hepatitis/hcp/populations-settings/sexually-active.html',
  },
  {
    id: 'cdc-hav',
    org: 'CDC',
    title: 'CDC: التهاب الكبد A (Hepatitis A)',
    url: 'https://www.cdc.gov/hepatitis-a/about/index.html',
  },
  {
    id: 'cdc-mpox',
    org: 'CDC',
    title: 'CDC: جدري القرود (Mpox)',
    url: 'https://www.cdc.gov/monkeypox/about/index.html',
  },
  {
    id: 'cdc-trich',
    org: 'CDC',
    title: 'CDC: التريكوموناس (Trichomoniasis)',
    url: 'https://www.cdc.gov/trichomoniasis/about/index.html',
  },
  {
    id: 'cdc-mgen',
    org: 'CDC',
    title: 'CDC: الميكوبلازما التناسلية (Mycoplasma genitalium)',
    url: 'https://www.cdc.gov/mgen/about/index.html',
  },
  
  {
    "id": "who-fgm",
    "org": "WHO",
    "title": "منظمة الصحة العالمية: تشويه الأعضاء التناسلية الأنثوية (FGM)",
    "url": "https://www.who.int/news-room/fact-sheets/detail/female-genital-mutilation"
  },
  {
    "id": "transat-myths",
    "org": "ترانسات Transat",
    "title": "ترانسات: خرافات حول الأشخاص الترانس",
    "url": "https://transatmena.org/%d8%ae%d8%b1%d8%a7%d9%81%d8%a7%d8%aa-%d8%ad%d9%88%d9%84-%d8%a7%d9%84%d8%a3%d8%b4%d8%ae%d8%a7%d8%b5-%d8%a7%d9%84%d8%aa%d8%b1%d8%a7%d9%86%d8%b3/"
  },
  {
    "id": "transat-ally",
    "org": "ترانسات Transat",
    "title": "ترانسات: كيف تكون داعمًا للترانس",
    "url": "https://transatmena.org/productions/%d9%83%d9%8a%d9%81-%d8%aa%d9%83%d9%88%d9%86-%d8%af%d8%a7%d8%b9%d9%85%d9%8b%d8%a7-%d9%84%d9%84%d8%aa%d8%b1%d8%a7%d9%86%d8%b3/"
  },
  {
    "id": "transat-identity",
    "org": "ترانسات Transat",
    "title": "ترانسات: دوامات الهوية",
    "url": "https://transatmena.org/%d8%af%d9%88%d8%a7%d9%85%d8%a7%d8%aa-%d8%a7%d9%84%d9%87%d9%88%d9%8a%d8%a9/"
  },
{
  "id": "sex-talk-contraception-choices",
  "org": "The Sex Talk بالعربي",
  "title": "The Sex Talk بالعربي: وسائل منع الحمل",
  "url": "https://www.instagram.com/thesextalkarabic/"
},
{
  "id": "sex-talk-gynecologist-visit",
  "org": "The Sex Talk بالعربي",
  "title": "The Sex Talk بالعربي: زيارة طبيب/ة النسا",
  "url": "https://www.instagram.com/thesextalkarabic/"
},
{
  "id": "sex-talk-child-marriage",
  "org": "The Sex Talk بالعربي",
  "title": "The Sex Talk بالعربي: زواج الأطفال",
  "url": "https://www.instagram.com/thesextalkarabic/"
},
];

export const SOURCE_MAP: Record<string, SourceItem> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s]),
);
