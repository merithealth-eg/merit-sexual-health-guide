import { SourceItem } from './types';

export const SOURCES: SourceItem[] = [
  // WHO (4)
  {
    id: 'who-sti',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: العدوى المنقولة جنسياً (STIs)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-%28stis%29',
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
    url: 'https://www.who.int/publications/i/item/9789240087645',
  },
  {
    id: 'who-hav',
    org: 'WHO',
    title: 'منظمة الصحة العالمية: التهاب الكبد A (Hepatitis A)',
    url: 'https://www.who.int/news-room/fact-sheets/detail/hepatitis-a',
  },

  // CDC (13)
  {
    id: 'cdc-hiv-testing',
    org: 'CDC',
    title: 'CDC: فحوصات HIV وفترة النافذة',
    url: 'https://www.cdc.gov/hiv/testing/index.html',
  },
  {
    id: 'cdc-pep',
    org: 'CDC',
    title: 'CDC: الوقاية بعد التعرض PEP',
    url: 'https://www.cdc.gov/hiv/prevention/pep.html',
  },
  {
    id: 'cdc-pep-2025',
    org: 'CDC',
    title: 'CDC: إرشادات PEP المحدثة لعام 2025 (MMWR)',
    url: 'https://www.cdc.gov/mmwr/volumes/74/rr/rr7401a1.htm',
  },
  {
    id: 'cdc-chlamydia',
    org: 'CDC',
    title: 'CDC: الكلاميديا (Chlamydia)',
    url: 'https://www.cdc.gov/chlamydia/about/index.html',
  },
  {
    id: 'cdc-gonorrhea',
    org: 'CDC',
    title: 'CDC: السيلان (Gonorrhea)',
    url: 'https://www.cdc.gov/gonorrhea/about/index.html',
  },
  {
    id: 'cdc-herpes',
    org: 'CDC',
    title: 'CDC: الهربس (Herpes)',
    url: 'https://www.cdc.gov/herpes/about/index.html',
  },
  {
    id: 'cdc-hpv',
    org: 'CDC',
    title: 'CDC: فيروس الورم الحليمي البشري (HPV)',
    url: 'https://www.cdc.gov/sti/about/about-genital-hpv-infection.html',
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
];

export const SOURCE_MAP: Record<string, SourceItem> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s]),
);
