import { WindowPeriodItem } from './types';

export const HIV_WINDOW_PERIODS: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'اختبار PCR (تفاعل البلمرة المتسلسل)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 يوماً',
    minDays: 10,
    maxDays: 33,
    description:
      'يبحث مباشرة عن المادة الوراثية للفيروس في الدم، وعادةً ما يكون الأسرع في الكشف عن العدوى الحديثة. وهو نوع اختبار مختلف، وليس من تقسيم الأجيال.',
  },
];

// فترات النافذة حسب جيل الاختبار — أرقام مقدَّمة من فريق المبادرة، مكتوبة بالأيام.
export const GENERATION_WINDOWS = [
  {
    id: 'rapid-4th',
    name: 'الاختبار السريع من الجيل الرابع',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 يومًا',
  },
  {
    id: 'gen-3',
    name: 'اختبار الجيل الثالث',
    englishName: '3rd generation',
    daysLabel: '28 يومًا',
  },
  {
    id: 'gen-2',
    name: 'اختبار الجيل الثاني',
    englishName: '2nd generation',
    daysLabel: '56 يومًا',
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
