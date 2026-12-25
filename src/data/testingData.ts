import { WindowPeriodItem } from './types';

export const HIV_WINDOW_PERIODS: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'اختبار الحمض النووي',
    englishName: 'NAT',
    rangeLabel: '10–33 يوماً',
    minDays: 10,
    maxDays: 33,
    description:
      'يبحث مباشرة عن المادة الوراثية للفيروس في الدم، وعادةً ما يكون الأسرع في الكشف عن العدوى الحديثة.',
  },
  {
    id: 'lab-ag-ab',
    name: 'مستضد / أجسام مضادة مخبري من الوريد',
    englishName: 'Lab Ag/Ab (4th Gen)',
    rangeLabel: '18–45 يوماً',
    minDays: 18,
    maxDays: 45,
    description:
      'يكشف عن الأجسام المضادة ومستضد p24 معاً عبر عينة دم تُسحب من الوريد وتُحلل في المختبر.',
  },
  {
    id: 'rapid-ag-ab',
    name: 'الاختبار السريع المشترك من الإصبع',
    englishName: 'Rapid Ag/Ab',
    rangeLabel: '18–90 يوماً',
    minDays: 18,
    maxDays: 90,
    description:
      'اختبار سريع من وخز الإصبع يكشف المستضد والأجسام المضادة، لكنه يحتاج فترة أطول من المخبري للاستبعاد الكامل.',
  },
  {
    id: 'antibody-home',
    name: 'الأجسام المضادة (ومنها أغلب الاختبارات المنزلية)',
    englishName: 'Antibody / Self-test',
    rangeLabel: '23–90 يوماً',
    minDays: 23,
    maxDays: 90,
    description:
      'تبحث عن الأجسام المضادة فقط (من الدم أو مسحة الفم في بعض الاختبارات المنزلية)، وقد تحتاج حتى 90 يوماً لإعطاء نتيجة قطعية.',
  },
];

export const TESTING_METHODS = [
  {
    id: 'blood',
    title: 'تحاليل الدم',
    description:
      'تُستخدم عادة لفحص فيروس نقص المناعة البشرية (HIV)، والزهري، والتهاب الكبد الفيروسي (B وC).',
    copyValue: 'HIV / Syphilis (RPR, VDRL) / HBsAg / Anti-HCV',
  },
  {
    id: 'naat',
    title: 'اختبارات NAAT (تضخيم الحمض النووي)',
    description:
      'تؤخذ من البول أو مسحات من موضع التعرض (الأعضاء التناسلية أو الحلق أو المستقيم) للكلاميديا والسيلان وعدوى أخرى. تحليل البول وحده لا يكفي دائماً إذا كان التعرض فموياً أو شرجياً.',
    copyValue: 'NAAT (Chlamydia / Gonorrhea)',
  },
  {
    id: 'swab',
    title: 'مسحة مباشرة (PCR) من قرحة نشطة',
    description:
      'من أهم وسائل تأكيد تشخيص الهربس البسيط (HSV) عندما توجد قرحة أو فقاعة نشطة؛ كما قد يُطلب فحص مماثل في حالات جدري القرود (Mpox).',
    copyValue: 'HSV PCR Swab',
  },
  {
    id: 'retest',
    title: 'إعادة الفحص بعد فترة النافذة',
    description:
      'قد يحتاج الشخص إلى إعادة الفحص بعد انتهاء فترة النافذة الخاصة بنوع الاختبار؛ فالنتيجة السلبية المبكرة لا تستبعد دائماً العدوى.',
  },
];
