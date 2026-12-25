import { TocGroup } from '../data/types';

export interface TopNavItem {
  to: string;
  label: string;
  shortLabel?: string;
  end?: boolean;
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { to: '/', label: 'الرئيسية', shortLabel: 'الرئيسية', end: true },
  { to: '/guide', label: 'العدوى', shortLabel: 'العدوى' },
  { to: '/testing', label: 'الفحوصات', shortLabel: 'الفحوصات' },
  { to: '/prevention', label: 'الوقاية', shortLabel: 'الوقاية' },
  { to: '/urgent', label: 'الطوارئ', shortLabel: 'الطوارئ' },
  { to: '/contact', label: 'تواصل معنا', shortLabel: 'تواصل معنا' },
  { to: '/about', label: 'من نحن', shortLabel: 'من نحن' },
];

export const MOBILE_FLOAT_NAV_ITEMS: TopNavItem[] = [
  { to: '/', label: 'الرئيسية', shortLabel: 'الرئيسية', end: true },
  { to: '/urgent', label: 'الطوارئ', shortLabel: 'الطوارئ' },
  { to: '/contact', label: 'تواصل معنا', shortLabel: 'تواصل معنا' },
  { to: '/prevention', label: 'الوقاية', shortLabel: 'الوقاية' },
];

export const TOC_GROUPS: TocGroup[] = [
  {
    id: 'basics',
    title: 'مفاهيم أساسية',
    items: [
      {
        id: 'intro',
        label: 'المقدمة',
        route: '/guide/intro',
        anchorId: 'intro',
        keywords: 'مقدمة علي همام مؤسس مبادرة ميريت',
      },
      {
        id: 'sexual-health',
        label: 'ما الصحة الجنسية؟',
        route: '/guide/sexual-health',
        anchorId: 'sexual-health',
        keywords: 'الصحة الجنسية منظمة الصحة العالمية',
      },
      {
        id: 'sti-std',
        label: 'عدوى أم مرض؟',
        tag: 'STI/STD',
        route: '/guide/sti-std',
        anchorId: 'sti-std',
        keywords: 'عدوى مرض STI STD الفرق',
      },
    ],
  },
  {
    id: 'viral',
    title: 'عدوى فيروسية',
    items: [
      {
        id: 'hiv',
        label: 'فيروس نقص المناعة البشرية',
        tag: 'HIV',
        route: '/guide/hiv',
        anchorId: 'hiv',
        keywords: 'HIV ايدز AIDS CD4 PrEP PEP نافذة U=U',
      },
      {
        id: 'hav',
        label: 'التهاب الكبد A',
        tag: 'HAV',
        route: '/guide/hav',
        anchorId: 'hav',
        keywords: 'HAV كبد الف برازي فموي لقاح',
      },
      {
        id: 'hbv',
        label: 'التهاب الكبد B',
        tag: 'HBV',
        route: '/guide/hbv',
        anchorId: 'hbv',
        keywords: 'HBV فيروس بي يرقان لقاح HBsAg',
      },
      {
        id: 'hcv',
        label: 'التهاب الكبد C',
        tag: 'HCV',
        route: '/guide/hcv',
        anchorId: 'hcv',
        keywords: 'HCV فيروس سي دم Anti-HCV RNA',
      },
      {
        id: 'mpox',
        label: 'جدري القرود',
        tag: 'Mpox',
        route: '/guide/mpox',
        anchorId: 'mpox',
        keywords: 'Mpox جدري القرود بثور طفح لقاح',
      },
      {
        id: 'hpv',
        label: 'الورم الحليمي البشري',
        tag: 'HPV',
        route: '/guide/hpv',
        anchorId: 'hpv',
        keywords: 'HPV سنط ثآليل جارداسيل عنق الرحم',
      },
      {
        id: 'herpes',
        label: 'الهربس البسيط',
        tag: 'HSV',
        route: '/guide/herpes',
        anchorId: 'herpes',
        keywords: 'HSV هربس فقاعات بثور قروح PCR',
      },
    ],
  },
  {
    id: 'bacterial',
    title: 'عدوى بكتيرية',
    items: [
      {
        id: 'syphilis',
        label: 'الزهري',
        tag: 'Syphilis',
        route: '/guide/syphilis',
        anchorId: 'syphilis',
        keywords: 'الزهري سفلس قرحة غير مؤلمة RPR VDRL',
      },
      {
        id: 'chlamydia',
        label: 'الكلاميديا',
        tag: 'Chlamydia',
        route: '/guide/chlamydia',
        anchorId: 'chlamydia',
        keywords: 'كلاميديا افرازات حرقان البول NAAT',
      },
      {
        id: 'gonorrhea',
        label: 'السيلان',
        tag: 'Gonorrhea',
        route: '/guide/gonorrhea',
        anchorId: 'gonorrhea',
        keywords: 'سيلان افرازات صفراء خضراء حرقان البول NAAT',
      },
      {
        id: 'mgen',
        label: 'الميكوبلازما التناسلية',
        tag: 'Mgen',
        route: '/guide/mgen',
        anchorId: 'mgen',
        keywords: 'ميكوبلازما إفرازات حرقان البول مقاومة',
      },
      {
        id: 'chancroid',
        label: 'القرحة اللينة',
        tag: 'Chancroid',
        route: '/guide/chancroid',
        anchorId: 'chancroid',
        keywords: 'قرحة لينة مؤلمة غدد',
      },
      {
        id: 'lgv',
        label: 'الورم الحبيبي الليمفي',
        tag: 'LGV',
        route: '/guide/lgv',
        anchorId: 'lgv',
        keywords: 'LGV كلاميديا مستقيم غدد',
      },
    ],
  },
  {
    id: 'parasitic',
    title: 'طفيلية وجلدية وحالات مشابهة',
    items: [
      {
        id: 'trich',
        label: 'التريكوموناس',
        tag: 'Trich',
        route: '/guide/trich',
        anchorId: 'trich',
        keywords: 'تريكوموناس طفيلي رغوية رائحة حكة',
      },
      {
        id: 'other',
        label: 'قمل العانة والجرب والمليساء',
        route: '/guide/other',
        anchorId: 'other',
        keywords: 'قمل العانة الجرب المليساء المعدية',
      },
      {
        id: 'lookalikes',
        label: 'حالات تشبه العدوى',
        tag: 'BV/UTI',
        route: '/guide/lookalikes',
        anchorId: 'lookalikes',
        keywords: 'BV فطريات مبيضات مسالك بولية UTI',
      },
    ],
  },
  {
    id: 'help',
    title: 'الفحص والوقاية والمساعدة',
    items: [
      {
        id: 'testing',
        label: 'الفحص وفترة النافذة',
        route: '/testing',
        isPage: true,
        keywords: 'تحليل فحص فترة النافذة NAT NAAT منزلي سريع',
      },
      {
        id: 'prevention',
        label: 'الوقاية واللقاحات',
        route: '/prevention',
        isPage: true,
        keywords: 'وقاية واقي لقاح PrEP PEP U=U',
      },
      {
        id: 'urgent',
        label: 'متى أطلب المساعدة؟',
        route: '/urgent',
        isPage: true,
        keywords: 'طوارئ عاجل 72 ساعة اعتداء ألم خصية',
      },
      {
        id: 'contact',
        label: 'تواصل معنا',
        route: '/contact',
        isPage: true,
        keywords: 'واتساب اتصال مجاني استشارة X',
      },
      {
        id: 'privacy',
        label: 'سياسة الخصوصية',
        route: '/privacy',
        isPage: true,
        keywords: 'خصوصية سرية بيانات',
      },
      {
        id: 'sources',
        label: 'المراجع الطبية',
        route: '/sources',
        isPage: true,
        keywords: 'WHO CDC منظمة الصحة العالمية مراجع',
      },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS = [
  { id: 'intro', label: 'المقدمة' },
  { id: 'hiv', label: 'HIV' },
  { id: 'hav', label: 'الكبد A' },
  { id: 'hbv', label: 'الكبد B' },
  { id: 'hcv', label: 'الكبد C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'الزهري' },
  { id: 'hpv', label: 'HPV' },
  { id: 'herpes', label: 'الهربس' },
  { id: 'chlamydia', label: 'الكلاميديا' },
  { id: 'gonorrhea', label: 'السيلان' },
  { id: 'mgen', label: 'الميكوبلازما' },
  { id: 'chancroid', label: 'القرحة اللينة' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'التريكوموناس' },
  { id: 'other', label: 'جلدية أخرى' },
  { id: 'lookalikes', label: 'حالات مشابهة' },
];
