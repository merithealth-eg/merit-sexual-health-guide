export interface SynonymEntry {
  terms: string[];
  targetIds: string[];
}

export const SEARCH_SYNONYMS: SynonymEntry[] = [
  {
    terms: ['ايدز', 'aids', 'cd4', 'prep', 'pep', 'بريب', 'بيب', '72 ساعة', 'u=u', '2-1-1', 'ناقص المناعة', 'نقص المناعة'],
    targetIds: ['hiv', 'testing', 'prevention', 'urgent'],
  },
  {
    terms: ['فيروس بي', 'الصفراء', 'يرقان', 'hbsag', 'anti-hbc', 'anti-hbs', 'hbv', 'كبد ب'],
    targetIds: ['hbv', 'prevention'],
  },
  {
    terms: ['فيروس سي', 'anti-hcv', 'hcv rna', 'hcv', 'كبد س', 'كبد ج'],
    targetIds: ['hcv'],
  },
  {
    terms: ['فيروس الف', 'كبد ا', 'hav', 'برازي فموي', 'لقاح كبد'],
    targetIds: ['hav'],
  },
  {
    terms: ['سفلس', 'السفلس', 'rpr', 'vdrl', 'قرحة غير مؤلمة', 'كف اليد', 'syphilis', 'treponema'],
    targetIds: ['syphilis'],
  },
  {
    terms: ['سنط', 'ثآليل', 'ثالول', 'قرنبيط', 'جارداسيل', 'gardasil', 'عنقي', 'عنق الرحم', 'hpv'],
    targetIds: ['hpv', 'prevention'],
  },
  {
    terms: ['فقاعات', 'بثور', 'hsv', 'قروح فموية', 'قروح تناسلية', 'herpes', 'acyclovir', 'valacyclovir'],
    targetIds: ['herpes'],
  },
  {
    terms: ['mpox', 'جدري', 'قرود', 'جدري القرود', 'monkeypox', 'طفح بثور'],
    targetIds: ['mpox'],
  },
  {
    terms: ['حرقان البول', 'حرقان التبول', 'إفرازات', 'افرازات', 'مجرى البول', 'التهاب بول'],
    targetIds: ['chlamydia', 'gonorrhea', 'trich', 'mgen', 'herpes', 'lookalikes', 'urgent'],
  },
  {
    terms: ['رغوية', 'رائحة سمكية', 'طفيلي', 'trichomoniasis', 'تريكوموناس'],
    targetIds: ['trich'],
  },
  {
    terms: ['قمل', 'قمل العانة', 'جرب', 'الجرب', 'مليساء', 'molluscum', 'حكة ليلاً'],
    targetIds: ['other'],
  },
  {
    terms: ['قرحة لينة', 'القرحة اللينة', 'chancroid', 'haemophilus', 'قرحة مؤلمة'],
    targetIds: ['chancroid'],
  },
  {
    terms: ['lgv', 'حبيبي لمفي', 'ورم حبيبي'],
    targetIds: ['lgv'],
  },
  {
    terms: ['bv', 'التهاب بكتيري مهبلي', 'فطريات', 'مبيضات', 'كانديدا', 'candida', 'مسالك بولية', 'uti', 'تشبه العدوى'],
    targetIds: ['lookalikes'],
  },
  {
    terms: ['تحليل', 'فحص', 'نافذة', 'window period', 'nat', 'naat', 'منزلي', 'سريع', 'pcr'],
    targetIds: ['testing', 'hiv'],
  },
  {
    terms: ['واقي', 'كوندوم', 'تطعيم', 'لقاح', 'الوقاية'],
    targetIds: ['prevention'],
  },
  {
    terms: ['طوارئ', 'عاجل', 'اعتداء', 'اغتصاب', 'ألم خصية', 'الم خصية', 'فوراً', 'فورا'],
    targetIds: ['urgent'],
  },
];
