export interface SynonymEntry {
  terms: string[];
  targetIds: string[];
}

export const SEARCH_SYNONYMS: SynonymEntry[] = [
  {
    terms: ['ختان', 'ختان البنات', 'تشويه الأعضاء التناسلية', 'طهور البنات', 'fgm', 'female genital mutilation', 'genital cutting'],
    targetIds: ['female-genital-mutilation', 'vaginal-health'],
  },
  {
    terms: ['دورة شهرية', 'الدورة الشهرية', 'بيريود', 'حيض', 'مزاج قبل الدورة', 'ألم الدورة', 'وجع الدورة', 'pms', 'pmdd', 'period mood', 'menstrual cycle'],
    targetIds: ['menstrual-cycle-mood', 'vaginal-health'],
  },
  {
    terms: ['معايير الجمال', 'صورة الجسم', 'تفتيح البشرة', 'كريم تفتيح', 'عدم رضا عن الجسم', 'beauty standards', 'body image', 'skin lightening'],
    targetIds: ['beauty-standards', 'positive-sexual-health'],
  },
  {
    terms: ['ترانسات', 'transat', 'خرافات حول الترانس', 'دعم الترانس', 'حليف الترانس', 'الانزعاج الجندري', 'ديسفوريا', 'gender dysphoria', 'trans ally'],
    targetIds: ['hormones-transgender'],
  },
  {
    terms: ['نسوية', 'نسوي', 'حقوق النساء', 'حقوق المرأة', 'عنف جنسي', 'اغتصاب', 'إكراه', 'اكراه', 'تفاوض على الواقي', 'مسحة عنق الرحم', 'فحص عنق الرحم', 'عذرية', 'feminist', 'women rights', 'sexual violence', 'rape', 'coercion', 'cervical screening', 'virginity'],
    targetIds: ['hiv', 'hpv', 'vaginal-health', 'positive-sexual-health'],
  },
  {
    terms: ['إجهاض آمن', 'اجهاض امن', 'إجهاض', 'اجهاض', 'إنهاء حمل', 'انهاء حمل', 'حمل غير مرغوب', 'حبوب إجهاض', 'safe abortion', 'abortion', 'unwanted pregnancy'],
    targetIds: ['vaginal-health'],
  },
  {
    terms: ['صحة جنسية إيجابية', 'صحه جنسيه ايجابيه', 'رضا', 'الرضا', 'موافقة', 'متعة', 'المتعة', 'حدود', 'قبول الجسم', 'positive sexual health', 'consent', 'pleasure'],
    targetIds: ['positive-sexual-health'],
  },
  {
    terms: ['مهبل', 'المهبل', 'إفرازات مهبلية', 'افرازات مهبلية', 'حكة مهبلية', 'حكه مهبليه', 'صحة المهبل', 'ذوات المهبل', 'ذوي المهبل', 'غسول مهبلي', 'دش مهبلي', 'vaginal health', 'vagina', 'vaginal discharge', 'vaginal itching', 'people with a vagina'],
    targetIds: ['vaginal-health', 'lookalikes', 'trich'],
  },
  {
    terms: ['هرمونات', 'الهرمونات', 'ترانسجندر', 'ترانس', 'متحول', 'متحولة', 'استروجين', 'إستروجين', 'تستوستيرون', 'علاج هرموني', 'transgender', 'hormones', 'estrogen', 'testosterone', 'hormone therapy'],
    targetIds: ['hormones-transgender'],
  },
  {
    terms: ['الحمل الفيروسي', 'عدد النسخ', 'عدد نسخ الفيروس', 'copies', 'viral load', 'u=u', 'غير قابل للكشف', 'غير قابل للانتقال', 'undetectable', 'untransmittable', 'ما بعد الإصابة'],
    targetIds: ['living-with-hiv-uu', 'hiv'],
  },
  {
    terms: ['شرخ شرجي', 'الشرخ', 'بواسير', 'البواسير', 'نزيف من الشرج', 'دم من الشرج', 'ألم عند التبرز', 'وجع عند التبرز', 'anal fissure', 'hemorrhoids', 'haemorrhoids', 'piles', 'rectal bleeding'],
    targetIds: ['anal-fissure-hemorrhoids', 'hpv', 'lookalikes'],
  },
  {
    terms: ['الايدز بيظهر امتى', 'الإيدز بيظهر إمتى', 'مسبب الايدز', 'مسبب الإيدز', 'الفرق بين hiv والايدز', 'الفرق بين HIV والإيدز', 'when does aids develop', 'hiv vs aids'],
    targetIds: ['hiv'],
  },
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
    targetIds: ['genital-herpes', 'herpes'],
  },
  {
    terms: ['mpox', 'جدري', 'قرود', 'جدري القرود', 'monkeypox', 'طفح بثور'],
    targetIds: ['mpox'],
  },
  {
    terms: ['حرقان البول', 'حرقان التبول', 'إفرازات', 'افرازات', 'مجرى البول', 'التهاب بول'],
    targetIds: ['chlamydia', 'gonorrhea', 'trich', 'mgen', 'genital-herpes', 'herpes', 'lookalikes', 'urgent'],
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
    targetIds: ['lookalikes', 'vaginal-health'],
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
    terms: ['تجنيد', 'إعفاء', 'اعفاء', 'متعايشين', 'لجنة عليا', 'كوبري القبة', 'غير لائق', 'conscription', 'exemption', 'military'],
    targetIds: ['conscription-exemption'],
  },
  {
    terms: ['طوارئ', 'عاجل', 'اعتداء', 'اغتصاب', 'ألم خصية', 'الم خصية', 'فوراً', 'فورا'],
    targetIds: ['urgent'],
  },
  {
    terms: ['اطمن على نفسي', 'أطمن على نفسي', 'عايز اطمن', 'عاوز اطمن', 'اعمل تحليل', 'أعمل تحليل', 'اعمل فحص', 'اتطمن', 'اطمنان', 'خايف يكون عندي', 'خايفة يكون عندي', 'قلقان', 'شاكك', 'شك في', 'احتمال اصابة', 'احتمال إصابة', 'اتعرضت ل', 'حصلت علاقة', 'علاقة بدون واقي', 'علاقة من غير واقي', 'جنس بدون واقي', 'من غير كاندوم', 'بدون كاندوم', 'نمت مع', 'علاقة مع', 'صاحبي', 'شريكي', 'شريكتي', 'مراتي', 'جوزي', 'خطيبي', 'خطيبتي'],
    targetIds: ['testing', 'hiv', 'prevention-pep', 'urgent'],
  },
  {
    terms: ['كاندوم اتقطع', 'الكاندوم اتقطع', 'واقي اتقطع', 'الواقي اتمزق', 'اتمزق الواقي', 'كاندوم اتخرم', 'اتخرم الكاندوم', 'كاندوم وقع', 'الكاندوم وقع', 'كاندوم انزلق', 'انزلق الكاندوم', 'كاندوم زحلق', 'زحلق الكاندوم', 'condom broke', 'condom slipped', 'condom torn', 'broken condom', 'unprotected sex'],
    targetIds: ['urgent', 'prevention-pep', 'testing'],
  },
  {
    terms: ['حرقان وانا بعمل حمام', 'حرقان وأنا بعمل حمام', 'حرقان في الحمام', 'حرقان بول', 'بيحرقني وانا بتبول', 'وجع وانا بتبول', 'الم عند التبول', 'ألم عند التبول', 'burning when peeing', 'burning pee', 'painful urination', 'burning urination'],
    targetIds: ['gonorrhea', 'chlamydia', 'trich', 'mgen', 'lookalikes', 'urgent'],
  },
  {
    terms: ['افراز ابيض', 'إفراز أبيض', 'افرازات بيضا', 'إفرازات بيضاء', 'افراز اصفر', 'إفراز أصفر', 'افرازات صفرا', 'افراز اخضر', 'إفراز أخضر', 'افرازات خضرا', 'صديد', 'نزول صديد', 'افرازات من القضيب', 'إفرازات من القضيب', 'افرازات من المهبل', 'إفرازات من المهبل', 'افرازات مهبلية', 'discharge', 'white discharge', 'yellow discharge', 'green discharge'],
    targetIds: ['gonorrhea', 'chlamydia', 'trich', 'mgen', 'lookalikes'],
  },
  {
    terms: ['ريحة وحشة', 'رائحة كريهة', 'ريحة سمكية', 'رائحة سمكية', 'ريحة سمك', 'افرازات بريحة', 'fishy smell', 'bad smell discharge'],
    targetIds: ['trich', 'lookalikes'],
  },
  {
    terms: ['حكة', 'هرش', 'بيهرش', 'حكه', 'itchy', 'itching', 'itch'],
    targetIds: ['other', 'trich', 'lookalikes', 'genital-herpes'],
  },
  {
    terms: ['بضاني وجعاني', 'بضاني', 'وجع البضان', 'بيضي وجعاني', 'وجع خصية', 'وجع الخصية', 'الم الخصية', 'ألم الخصية', 'وجع البيض', 'تورم الخصية', 'الخصية وارمة', 'testicle pain', 'testicular pain'],
    targetIds: ['urgent', 'gonorrhea', 'chlamydia'],
  },
  {
    terms: ['وجع بطن', 'وجع البطن', 'الم اسفل البطن', 'ألم أسفل البطن', 'وجع في الحوض', 'الم الحوض', 'pelvic pain', 'lower abdominal pain'],
    targetIds: ['urgent', 'chlamydia', 'gonorrhea', 'lookalikes'],
  },
  {
    terms: ['دم في البول', 'دم مع البول', 'بول فيه دم', 'دم في المني', 'دم مع المني', 'blood in urine', 'blood in semen'],
    targetIds: ['urgent', 'lookalikes', 'gonorrhea', 'chlamydia'],
  },
  {
    terms: ['تاخر الدورة', 'تأخر الدورة', 'الدورة اتاخرت', 'الدورة اتأخرت', 'حامل', 'الحمل', 'رضاعة', 'الرضاعة', 'pregnant', 'pregnancy', 'breastfeeding'],
    targetIds: ['testing', 'hiv', 'syphilis', 'prevention-vaccines'],
  },
  {
    terms: ['حبوب', 'حباية', 'حبوب حمرا', 'حبوب حمراء', 'نقط حمرا', 'نقط حمراء', 'بقع حمرا', 'بقع حمراء', 'طفح جلدي', 'بثرة', 'بثور حمرا', 'قشرة', 'تقشير الجلد', 'كلكعة', 'كتلة', 'pimples', 'red pimples', 'red spots', 'rash', 'bumps', 'sore', 'sores'],
    targetIds: ['syphilis', 'mpox', 'herpes', 'genital-herpes', 'hpv', 'other', 'lookalikes'],
  },
  {
    terms: ['حبوب حمرا في الضهر', 'حبوب في الضهر', 'حبوب في الظهر', 'طفح في الضهر', 'حبوب في الصدر', 'حبوب في البطن', 'حبوب في الرقبة', 'بثور في الوش', 'حبوب في الوش', 'بثور في الجسم', 'طفح في الجسم', 'حبوب في الجسم', 'red pimples on back', 'pimples on my back'],
    targetIds: ['syphilis', 'mpox', 'other', 'lookalikes'],
  },
  {
    terms: ['طفح في كف الايد', 'طفح كف اليد', 'طفح باطن القدم', 'طفح باطن الرجل', 'حبوب كف الايد', 'حبوب باطن الرجل', 'طفح اليدين والقدمين', 'rash on palms', 'rash on soles', 'palms and soles'],
    targetIds: ['syphilis'],
  },
  {
    terms: ['حبوب في زبي', 'حبوب على القضيب', 'حبوب القضيب', 'قرحة على القضيب', 'جرح على القضيب', 'فقاعات على القضيب', 'بثور على القضيب', 'حبوب راس القضيب', 'حبوب القلفة', 'تورم القضيب', 'pimples on penis', 'sore on penis', 'bump on penis'],
    targetIds: ['genital-herpes', 'syphilis', 'hpv', 'chancroid', 'other'],
  },
  {
    terms: ['حبوب على المهبل', 'قرحة على المهبل', 'حبوب الفرج', 'فقاعات المهبل', 'حبوب الشفرين', 'تورم الشفرين', 'sore on vagina', 'bumps on vagina'],
    targetIds: ['genital-herpes', 'syphilis', 'hpv', 'chancroid', 'lookalikes'],
  },
  {
    terms: ['حبوب حوالين الشرج', 'حبوب حول الشرج', 'سنط حوالين الشرج', 'سنط حول الشرج', 'قرحة الشرج', 'حبوب المؤخرة', 'حبوب في المؤخرة', 'وجع الشرج', 'الم الشرج', 'ألم الشرج', 'نزيف شرجي', 'افرازات شرجية', 'إفرازات شرجية', 'anal sore', 'anal discharge', 'anal pain'],
    targetIds: ['hpv', 'genital-herpes', 'syphilis', 'lgv', 'gonorrhea', 'chlamydia'],
  },
  {
    terms: ['فقاعات على الشفايف', 'فقاعات الشفايف', 'قرحة الشفايف', 'حبوب الشفايف', 'قرحة الفم', 'قرح الفم', 'حبوب اللسان', 'وجع الحلق', 'التهاب الحلق', 'cold sore', 'cold sores', 'mouth sore', 'sore throat'],
    targetIds: ['herpes', 'oral', 'syphilis', 'gonorrhea', 'chlamydia'],
  },
  {
    terms: ['سنط حوالين العانة', 'سنط العانة', 'حكة وحبوب العانة', 'حكة العانة', 'حبوب العانة', 'قمل العانة', 'pubic lice', 'itchy pubic'],
    targetIds: ['other', 'hpv'],
  },
  {
    terms: ['قرحة مش بتوجع', 'قرحة لا تؤلم', 'قرحة غير مؤلمة', 'قرحة بدون الم', 'painless sore', 'painless ulcer'],
    targetIds: ['syphilis'],
  },
  {
    terms: ['قرحة بتوجع', 'قرحة مؤلمة', 'جرح بيوجع', 'painful sore', 'painful ulcer'],
    targetIds: ['chancroid', 'genital-herpes'],
  },
  {
    terms: ['احمرار العين', 'وجع العين', 'افرازات العين', 'إفرازات العين', 'التهاب العين', 'eye discharge', 'red eye'],
    targetIds: ['chlamydia', 'gonorrhea', 'urgent'],
  },
  {
    terms: ['الايدز', 'الإيدز', 'اتش اي في', 'اتش اى فى', 'فيروس الايدز', 'hiv test', 'aids test', 'المناعة المكتسبة'],
    targetIds: ['hiv', 'testing'],
  },
  {
    terms: ['سيلان', 'السيلان', 'gonorrhoea', 'gonorrhea', 'clap'],
    targetIds: ['gonorrhea'],
  },
  {
    terms: ['الزهري', 'الزهرى', 'زهري', 'زهرى'],
    targetIds: ['syphilis'],
  },
  {
    terms: ['كلاميديا', 'الكلاميديا', 'chlamydia'],
    targetIds: ['chlamydia'],
  },
  {
    terms: ['هربس', 'الهربس', 'هيربس', 'الهيربس', 'هربس تناسلي', 'الهربس التناسلي'],
    targetIds: ['herpes', 'genital-herpes'],
  },
  {
    terms: ['سنط', 'السنط', 'ثؤلول', 'الثؤلول', 'ثآليل تناسلية', 'wart', 'warts', 'genital warts'],
    targetIds: ['hpv'],
  },
  {
    terms: ['جدري القرود', 'امبوكس', 'إمبوكس', 'mpox'],
    targetIds: ['mpox', 'prevention-vaccines'],
  },
  {
    terms: ['التهاب كبدي', 'التهاب الكبد', 'فيروس الكبد', 'الكبد الوبائي', 'hepatitis'],
    targetIds: ['hbv', 'hcv', 'hav'],
  },
  {
    terms: ['ميكوبلازما', 'الميكوبلازما', 'mycoplasma', 'mgen'],
    targetIds: ['mgen'],
  },
  {
    terms: ['تريكوموناس', 'التريكوموناس', 'trich'],
    targetIds: ['trich'],
  },
  {
    terms: ['قرحة لينة', 'القرحة اللينة'],
    targetIds: ['chancroid'],
  },
  {
    terms: ['ورم حبيبي لمفي', 'الورم الحبيبي الليمفي', 'حبيبي لمفي'],
    targetIds: ['lgv'],
  },
  {
    terms: ['جنس فموي', 'علاقة فموية', 'مص', 'لحس', 'بوس', 'تقبيل', 'قبلة', 'blowjob', 'oral sex', 'kissing'],
    targetIds: ['oral', 'gonorrhea', 'chlamydia', 'syphilis', 'herpes', 'hpv'],
  },
  {
    terms: ['جنس شرجي', 'علاقة شرجية', 'من ورا', 'anal sex', 'anal'],
    targetIds: ['prevention-barriers', 'hiv', 'gonorrhea', 'chlamydia', 'syphilis', 'lgv'],
  },
  {
    terms: ['جنس مهبلي', 'علاقة مهبلية', 'vaginal sex'],
    targetIds: ['prevention-barriers', 'hiv', 'chlamydia', 'gonorrhea'],
  },
  {
    terms: ['استمناء', 'الاستمناء', 'عادة سرية', 'العادة السرية', 'masturbation'],
    targetIds: ['sexual-health'],
  },
  {
    terms: ['انتصاب', 'ضعف انتصاب', 'قذف', 'سرعة القذف', 'المني', 'erection', 'ejaculation', 'semen'],
    targetIds: ['sexual-health'],
  },
  {
    terms: ['بريب', 'بري ب', 'بري-ب', 'prep pill', 'حبوب الوقاية قبل', 'دوا الوقاية قبل العلاقة', 'دواء الوقاية قبل العلاقة', 'وقاية قبل العلاقة', 'قبل العلاقة'],
    targetIds: ['prevention-prep'],
  },
  {
    terms: ['بيب', 'وقاية بعد العلاقة', 'دوا بعد العلاقة', 'دواء بعد العلاقة', 'بعد العلاقة بدون واقي', 'pep pill'],
    targetIds: ['prevention-pep', 'urgent'],
  },
  {
    terms: ['دوكسي', 'دوكسيسيكلين', 'doxycycline', 'doxy pep'],
    targetIds: ['prevention-doxy-pep'],
  },
  {
    terms: ['مضاد حيوي', 'المضاد الحيوي', 'antibiotic', 'antibiotics'],
    targetIds: ['gonorrhea', 'chlamydia', 'syphilis', 'prevention-doxy-pep'],
  },
  {
    terms: ['حقنة شهرية', 'حقنة كل شهر', 'حقنة كل شهرين', 'حقن وقاية', 'monthly injection', 'lenacapavir', 'ليناكابافير', 'cabotegravir', 'كابوتيجرافير'],
    targetIds: ['prevention-prep', 'news-lenacapavir-twice-yearly-injection', 'news-cabotegravir-injectable-treatment-adolescents'],
  },
  {
    terms: ['اللمس', 'ملامسة الجلد', 'جلد لجلد', 'من غير إيلاج', 'بدون إيلاج', 'skin-to-skin', 'skin to skin'],
    targetIds: ['prevention-barriers', 'herpes', 'genital-herpes', 'syphilis', 'hpv'],
  },
  {
    terms: ['لقاح hpv بيحمي امتى', 'لقاح HPV بيحمي امتى', 'تطعيم hpv بيحمي امتى', 'لقاح الورم الحليمي بيحمي امتى', 'hpv vaccine when protect'],
    targetIds: ['prevention-vaccines', 'hpv'],
  },
  {
    terms: ['تطعيم فين', 'اللقاح فين', 'فين اتطعم', 'فين أتطعم', 'اماكن التطعيم', 'أماكن التطعيم', 'مصل', 'vaccine where', 'where vaccine', 'vaccination'],
    targetIds: ['prevention-vaccines'],
  },
  {
    terms: ['مزلق', 'المزلق', 'جل مزلق', 'زيت مع الكاندوم', 'فازلين', 'lubricant', 'lube'],
    targetIds: ['prevention-barriers'],
  },
  {
    terms: ['كون دوم', 'واقي ذكري', 'الواقي الذكري', 'مقاس الكاندوم', 'كاندوم ضيق', 'كاندوم واسع', 'اختيار الكاندوم', 'اختار كاندوم', 'condom size', 'condom fit', 'tight condom', 'loose condom'],
    targetIds: ['prevention-barriers'],
  },
  {
    terms: ['علاج', 'العلاج', 'دوا', 'دواء', 'حبوب العلاج', 'بيتعالج', 'يتعالج', 'شفاء', 'cure', 'treatment', 'medicine'],
    targetIds: ['hiv', 'syphilis', 'gonorrhea', 'chlamydia'],
  },
  {
    terms: ['ابرة', 'إبرة', 'سرنجة', 'حقنة مشتركة', 'مشاركة الابر', 'مشاركة الإبر', 'نقل دم', 'تبرع بالدم', 'تاتو', 'وشم', 'ثقب', 'حلاقة', 'موس حلاقة', 'شفرة حلاقة', 'needle', 'syringe', 'tattoo', 'piercing', 'blood transfusion', 'razor'],
    targetIds: ['prevention-needles', 'hiv', 'hbv', 'hcv'],
  },
  {
    terms: ['مجاني', 'مجانا', 'ببلاش', 'فلوس', 'تكلفة', 'سعر', 'بكام', 'free test', 'free', 'cost', 'price'],
    targetIds: ['services', 'testing'],
  },
  {
    terms: ['فين اعمل تحليل', 'فين أعمل تحليل', 'مكان التحليل', 'العنوان', 'عنوان', 'فيصل', 'شارع العشرين', 'الدكتور علي', 'دكتور علي', 'المواعيد', 'مواعيدكم', 'عيادة الجلدية', 'عيادة الباطنة', 'عيادة النفسية', 'أقرب مكان للفحص', 'مكان الفحص', 'اسيوط', 'أسيوط', 'الصعيد', 'test near me', 'where test', 'near me', 'clinic address', 'opening hours'],
    targetIds: ['services', 'testing'],
  },
  {
    terms: ['واتساب', 'تليفون', 'رقم التليفون', 'رقم التواصل', 'تواصل', 'اكلمكم', 'whatsapp', 'phone number', 'contact'],
    targetIds: ['services', 'about'],
  },
  {
    terms: ['سرية', 'السرية', 'خصوصية', 'الخصوصية', 'حد هيعرف', 'حد يعرف', 'من غير اسم', 'بدون اسم', 'confidential', 'privacy', 'anonymous'],
    targetIds: ['services', 'about', 'testing'],
  },
  {
    terms: ['معاش', 'المعاش', 'معاش العجز', 'عجز', 'تكافل وكرامة', 'تكافل', 'تأمينات', 'التأمينات', 'لجنة خماسية', 'مستشفى الحميات', 'pension', 'disability pension', 'social support'],
    targetIds: ['hiv'],
  },
  {
    terms: ['تجنيد', 'الجيش', 'اعفاء الجيش', 'إعفاء الجيش', 'اعفاء من الجيش', 'لجنة عليا', 'كوبري القبة', 'army exemption', 'military exemption'],
    targetIds: ['conscription-exemption'],
  },
  {
    terms: ['تحليل الشغل', 'تحليل للشغل', 'وظيفة', 'الشغل', 'تحليل السفر', 'السفر', 'job test', 'work test', 'travel test'],
    targetIds: ['testing', 'hiv'],
  },
  {
    terms: ['جواز', 'زواج', 'فحص قبل الجواز', 'تحليل قبل الجواز', 'فحص قبل الزواج', 'premarital', 'before marriage'],
    targetIds: ['testing', 'hiv', 'hbv', 'hcv', 'syphilis'],
  },
  {
    terms: ['اعراض', 'الأعراض', 'اعراض ايه', 'symptoms', 'signs'],
    targetIds: ['sti-std', 'testing'],
  },
  {
    // Look/feel questions («شكله ايه؟» / «بيتحس ازاي؟»): boost every disease
    // article equally so the disease named in the question decides, and the
    // hint tokens steer the excerpt to «شكله إيه وبيتحس إزاي؟».
    terms: ['شكله ايه', 'شكلها ايه', 'شكله عامل ازاي', 'شكلها عامل ازاي', 'بيتحس ازاي', 'بيحسس بايه', 'احساسه ايه', 'لونه ايه', 'لونها ايه', 'بيوجع ولا لا', 'what does it look like', 'what does it feel like', 'look and feel'],
    targetIds: ['hiv', 'hav', 'hbv', 'hcv', 'mpox', 'syphilis', 'hpv', 'herpes', 'genital-herpes', 'chlamydia', 'gonorrhea', 'mgen', 'chancroid', 'lgv', 'trich'],
  },
  {
    terms: ['حبة صفرا', 'حبوب صفرا', 'حبه صفرا', 'حبوب فيها مية', 'حبة فيها مية', 'فقاعات صفرا', 'yellow blister', 'yellow pimples'],
    targetIds: ['genital-herpes', 'herpes', 'mpox'],
  },
];
