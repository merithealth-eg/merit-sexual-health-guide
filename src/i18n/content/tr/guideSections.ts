import type { GuideCategory, GuideSection } from '../../../data/types';

export const CATEGORY_META_TR: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'Temel bilgiler',
    shortLabel: 'Temel',
    colorVar: 'var(--cat-basics)',
    description:
      'Giriş, cinsel sağlığın tanımı ve enfeksiyon ile hastalık arasındaki fark (CYBE / CYBH).',
  },
  viral: {
    label: 'Viral enfeksiyonlar',
    shortLabel: 'Viral',
    colorVar: 'var(--cat-viral)',
    description:
      'HIV, hepatit A, B ve C, mpox, HPV ve herpes simpleks.',
  },
  bacterial: {
    label: 'Bakteriyel enfeksiyonlar',
    shortLabel: 'Bakteriyel',
    colorVar: 'var(--cat-bacterial)',
    description:
      'Sifiliz, klamidya, gonore, genital mikoplazma, yumuşak şankr ve LGV.',
  },
  parasitic: {
    label: 'Paraziter ve deri enfeksiyonları',
    shortLabel: 'Paraziter / deri',
    colorVar: 'var(--cat-parasitic)',
    description: 'Trikomoniyaz, kasık biti, uyuz ve molluskum kontagiozum.',
  },
  lookalikes: {
    label: 'Enfeksiyona benzeyen durumlar',
    shortLabel: 'Benzer durumlar',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'Bakteriyel vajinoz, kandidiyaz ve idrar yolu enfeksiyonu (her zaman cinsel yolla bulaşmaz).',
  },
};

export const SYMPTOM_FILTER_CHIPS_TR = [
  { id: 'burning-urine', label: 'İdrar yaparken yanma' },
  { id: 'discharge', label: 'Akıntı' },
  { id: 'ulcers-blisters', label: 'Ülser / su toplaması' },
  { id: 'rash', label: 'Deri döküntüsü' },
  { id: 'pain', label: 'Ağrı' },
  { id: 'asymptomatic', label: 'Belirtisiz' },
] as const;

export const GUIDE_SECTIONS_TR: GuideSection[] = [
  {
    id: 'intro',
    slug: 'intro',
    category: 'basics',
    kicker: 'Bu rehber hakkında',
    title: 'Giriş',
    shortLabel: 'Giriş',
    icon: 'file-text',
    summary:
      'Cinsel yolla bulaşan enfeksiyonların ne olduğu, nasıl bulaştığı ve enfeksiyon ile hastalık arasındaki fark hakkında tekrarlanan sorular üzerine Merit Girişimi bu rehberi sade bir dille hazırladı; böylece sağlık bilgisine ulaşmak ve onu anlamak kolaylaşsın.',
    paragraphs: [
      'Bu rehber, okuyanın enfeksiyonları anlamasına, olası belirtileri fark etmesine ve ne zaman teste veya hekim görüşüne ihtiyaç olduğunu bilmesine yardımcı olacak güvenilir bir başlangıç bilgisi sunmayı amaçlar; korku dili ve damgalamadan uzak durur.',
    ],
    callout: {
      tone: 'note',
      title: 'Not',
      text: 'Bu rehber sağlık eğitimi içindir; ne hekimin ne de testin yerini tutar. Bir enfeksiyon yalnızca belirtilere bakılarak teşhis edilemez; kendi başınıza tedaviye veya antibiyotiğe başlamayın.',
    },
    readingMinutes: 1,
    searchKeywords: 'giriş merit girişimi rehber son güncelleme tıbbi inceleme',
  },
  {
    id: 'sexual-health',
    slug: 'sexual-health',
    category: 'basics',
    kicker: 'Dünya Sağlık Örgütü tanımı',
    title: 'Cinsel sağlık nedir?',
    shortLabel: 'Cinsel sağlık',
    icon: 'heart-pulse',
    summary:
      'Dünya Sağlık Örgütü cinsel sağlığı, cinsellikle ilgili bedensel, duygusal, zihinsel ve toplumsal iyilik hali olarak tanımlar; hastalık veya işlev bozukluğunun yokluğu değil.',
    subsections: [
      {
        title: 'Bunun pratikte anlamı',
        bullets: [
          'Doğru bilgi: bilinçli karar vermeye yardımcı olur.',
          'Saygı ve güvenlik: baskı, şiddet ve ayrımcılık olmadan.',
          'Sağlık hizmeti: gizliliğe saygı gösteren erişilebilir hizmetler.',
          'Korunma: enfeksiyonlardan ve istenmeyen gebeliklerden.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'cinsel sağlık tanım dünya sağlık örgütü bedensel duygusal zihinsel toplumsal iyilik',
  },
  {
    id: 'sti-std',
    slug: 'sti-std',
    category: 'basics',
    kicker: 'Tıbbi terimler',
    title: 'Enfeksiyon mu, hastalık mı?',
    englishTag: 'STI / STD',
    shortLabel: 'Enfeksiyon mu, hastalık mı?',
    icon: 'scale',
    summary:
      'Cinsel yolla bulaşan enfeksiyon (CYBE): etkenin bedende bulunması; bazen hiç belirti olmadan.',
    paragraphs: [
      'Cinsel yolla bulaşan hastalık (CYBH): terim genellikle enfeksiyonun belirti veya tıbbi komplikasyon yaptığı durumlarda kullanılır. Modern tıbbi kullanım CYBE terimini tercih eder, çünkü belirtisiz durumları da kapsar.',
    ],
    callout: {
      tone: 'info',
      text: 'Bu rehberde damgalamayı önlemek ve belirtisiz durumları daha doğru anlatmak için «cinsel yolla bulaşan enfeksiyon» terimini kullanıyoruz.',
    },
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'enfeksiyon hastalık cybe cybh fark terminoloji damgalama',
  },
  {
    id: 'hiv',
    slug: 'hiv',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'İnsan bağışıklık yetmezliği virüsü (HIV)',
    englishTag: 'HIV',
    shortLabel: 'HIV',
    icon: 'ribbon',
    isInfection: true,
    summary:
      'HIV bağışıklık hücrelerini, özellikle CD4 hücrelerini hedef alır ve tedavi olmadan bağışıklık sisteminin bazı enfeksiyon ve hastalıklarla savaşma gücünü zayıflatır. AIDS, enfeksiyonun geç bir evresidir ve virüsün başka bir adı değildir.',
    transmitYes: [
      'Virüs bulaştırıcı düzeyde bulunduğunda uygun bariyer yöntemi olmadan vajinal veya anal ilişki.',
      'Kanla bulaşmış iğne, enjektör veya enjeksiyon malzemesinin paylaşılması.',
      'Gebelik, doğum veya emzirme sırasında anneden bebeğe geçiş; risk takip ve tedaviyle büyük ölçüde azaltılabilir.',
      'Kan kontrolü yapılan sistemlerde çok nadir olmakla birlikte bulaşmış kan nakli.',
    ],
    transmitNo: [
      'El sıkışmak veya sarılmak.',
      'Yemek, içecek veya tuvaleti paylaşmak.',
      'Böcek ısırmaları.',
      'Normal tükürük.',
    ],
    subsections: [
      {
        title: 'Kısa bir tarih',
        paragraphs: [
          'Saklanan örnekler, HIV’in insanda en az 1950’lerin sonundan beri bulunduğunu gösteriyor. AIDS 1981’de tıbben tanımlandı ve virüs 1980’lerin başında izole edilip tanımlandı.',
        ],
      },
      {
        title: 'Olası belirtiler',
        paragraphs: [
          'Yıllarca hiç belirti olmayabilir. Bazı kişilerde enfeksiyondan birkaç hafta sonra grip benzeri belirtiler görülür:',
        ],
        bullets: [
          'Ateş veya titreme.',
          'Boğaz ağrısı.',
          'Deri döküntüsü.',
          'Şişmiş lenf düğümleri.',
          'Baş ağrısı ile kas veya eklem ağrıları.',
          'Gece terlemesi veya yorgunluk.',
          'Bazen ağızda veya genital bölgede ülserler.',
        ],
        note: {
          tone: 'info',
          text: 'Bu belirtiler HIV’e özgü değildir ve enfeksiyonu kanıtlamaz. Bunu yalnızca test gösterebilir.',
        },
      },
      {
        title: 'Testler ve pencere dönemi',
        paragraphs: [
          'Pencere dönemi, maruz kalma ile belirli bir testin enfeksiyonu saptayabildiği an arasındaki süredir. Sabit bir 72 saat değildir ve test türüne göre değişir:',
        ],
        bullets: [
          'PCR testi (NAT): genellikle 10 ile 33 gün.',
          'Dördüncü nesil hızlı test: 14 gün.',
          'Üçüncü nesil test: 28 gün.',
          'İkinci nesil test: 56 gün.',
        ],
        note: {
          tone: 'note',
          text: 'Maruz kalma tarihine ve test türüne göre sağlık uzmanınızın belirlediği tekrar test takvimini izleyin.',
        },
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Bu rehber HIV’in ilaçla tedavisini ayrıntılandırmaz; düzenli tedavinin viral yükü saptanamayan düzeye indirebildiğini belirtir (I=I).',
        ],
        note: {
          tone: 'note',
          text: 'Tedavinin seçimi ve takibi bir sağlık uzmanıyla birlikte yapılır.',
        },
      },
      {
        title: 'Korunma: PrEP, PEP ve I=I ilkesi',
        bullets: [
          'PrEP: olası bir HIV maruziyetinden önce, bundan yararlanabilecek kişilerin aldığı koruyucu ilaçlar. Günlük şemalar ve ilaca, maruz kalma türüne ve önerilere bağlı şemalar vardır. 2-1-1 şeması herkese ve her maruziyet türüne uygun değildir ve uzman görüşü olmadan kullanılmamalıdır.',
          'PEP: olası maruz kalmadan sonra acil koruyucu tedavi. Hemen hekime başvurulmalı ve tedaviye mümkün olan en kısa sürede başlanmalıdır; önerilere göre başlangıç maruz kalmadan sonraki 72 saati geçmemelidir ve tedavi genellikle 28 gün sürer.',
          'Uzun etkili enjeksiyonlu PrEP: Bir biçim iki ayda bir uygulanır (kabotegravir), bir diğeri yılda iki enjeksiyonla (lenakapavir); DSÖ ikisini de ek maruziyet öncesi korunma seçeneği olarak öneriyor. Mısır’da bulunabilirliği bugün için sınırlı veya belirsizdir; hekiminize veya Sağlık Bakanlığı programına gerçekte neyin mevcut olduğunu sorun.',
          'I=I: HIV ile yaşayan bir kişide düzenli tedavi viral yükü saptanamayan düzeye indirebilir; saptanamazlık sürdüğü sürece virüs cinsel yolla bulaşmaz.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Son 72 saat içinde olası maruz kalma mı oldu?',
      text: 'Belirtilerin veya test sonucunun çıkmasını beklemeyin; PEP gerekip gerekmediğinin değerlendirilmesi için hemen bir sağlık kuruluşuna gidin. Her saat önemlidir.',
    },
    testNameCopy: [
      { label: 'Nükleik asit testi', value: 'HIV NAT' },
      { label: 'Laboratuvar antijen/antikor testi', value: 'HIV Ag/Ab (4. nesil)' },
    ],
    sourceIds: ['cdc-hiv-testing', 'cdc-pep', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'HIV bağışıklık yetmezliği aids bağışıklık CD4 ateş döküntü lenf düğümü gece terlemesi kilo kaybı PrEP PEP 2-1-1 I=I pencere 10 33 14 28 56 NAT PCR hızlı test',
  },
  {
    id: 'hav',
    slug: 'hav',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Hepatit A',
    englishTag: 'HAV',
    shortLabel: 'Hepatit A',
    icon: 'activity',
    isInfection: true,
    summary:
      'Karaciğerin, dışkı-ağız yoluyla bulaşan viral enfeksiyonu; özellikle bazı cinsel pratiklerde (oral-anal temas gibi) veya virüsle bulaşmış yiyecek ya da su tüketimiyle geçer.',
    subsections: [
      {
        title: 'Olası belirtiler',
        paragraphs: [
          'Bazı kişilerde hiç belirti olmaz veya şu belirtiler görülebilir:',
        ],
        bullets: [
          'Yorgunluk ve genel halsizlik.',
          'Bulantı, kusma veya iştah kaybı.',
          'Karın ağrısı veya karında rahatsızlık.',
          'Ateş.',
          'Koyu idrar ya da deri ve gözlerde sararma (sarılık).',
        ],
      },
      {
        title: 'Testler',
        paragraphs: [
          'Hepatit A, yalnızca belirtilere bakılarak diğer viral hepatitlerden ayırt edilemez ve tanı için kan testi gerekir.',
        ],
        bullets: [
          'Anti-HAV IgM: kandaki varlığı yeni veya süregelen bir enfeksiyona işaret eder.',
          'Toplam anti-HAV: IgM olmadan varlığı, geçirilmiş enfeksiyon veya aşıya bağlı bağışıklığa işaret eder, süregelen enfeksiyona değil.',
        ],
        note: {
          tone: 'note',
          text: 'Hekim ayrıca karaciğer enzimlerini ve bilirubini, bazı durumlarda virüs için PCR testini isteyebilir; sonuç maruz kalma öyküsü ve belirtilerle birlikte değerlendirilir.',
        },
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Hepatit A’nın özgül antiviral tedavisi yoktur; tedavi belirtilere yöneliktir: dinlenme, yeterli sıvı alımı ve dengeli beslenme.',
        ],
        bullets: [
          'Karaciğeri etkileyebilecek gereksiz ilaçlardan, parasetamol (asetaminofen) dahil, kaçının.',
          'İyileşme haftalar veya aylar sürebilir; çoğu kişi tamamen iyileşir ve ömür boyu bağışıklık kazanır.',
          'Hastaneye yatış yalnızca ağır hastalık veya akut karaciğer yetmezliğinde gerekir.',
        ],
        note: {
          tone: 'note',
          text: 'Temaslı kişiler maruz kalmadan sonraki iki hafta içinde verilen korunmaya (aşı ve/veya immünglobulin) ihtiyaç duyabilir; bunu bir sağlık uzmanıyla konuşun.',
        },
      },
      {
        title: 'Korunma',
        paragraphs: [
          'Etkili bir aşı hepatit A’ya karşı korur. Aşılanma, iyi el yıkama ve uygun bariyer kullanımı en önemli korunma yolları arasındadır.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hepatit A testi', value: 'Anti-HAV IgM / toplam' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords: 'hepatit A HAV virüs dışkı-ağız sarılık koyu idrar bulantı aşı',
  },
  {
    id: 'hbv',
    slug: 'hbv',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Hepatit B',
    englishTag: 'HBV',
    shortLabel: 'Hepatit B',
    icon: 'activity',
    isInfection: true,
    summary:
      'Karaciğeri enfekte eden bir virüs; enfeksiyon akut veya kronik olabilir. Kan, meni ve bazı vücut sıvılarıyla, özellikle cinsel ilişki sırasında bulaşır ve doğumda anneden bebeğe de geçebilir.',
    subsections: [
      {
        title: 'Olası belirtiler',
        paragraphs: [
          'Enfekte kişilerin çoğunda akut dönemde de kronik dönemde de belirti yoktur. Akut belirtiler görülürse şunları içerebilir:',
        ],
        bullets: [
          'Deride veya göz akında sararma (sarılık).',
          'Koyu idrar ve açık renkli dışkı.',
          'Şiddetli yorgunluk ve genel halsizlik.',
          'İştah kaybı.',
          'Bulantı veya kusma.',
          'Karın ağrısı veya rahatsızlık, özellikle sağ üst tarafta.',
          'Ateş ve eklem ağrıları.',
        ],
      },
      {
        title: 'Testler ve aşılanma',
        paragraphs: [
          'Tanı uygun bir kan testine dayanır; hekim enfeksiyonun ve bağışıklığın durumunu belirlemek için HBsAg, anti-HBc ve anti-HBs gibi belirteçleri isteyebilir.',
          'Belirti olmaması virüsün bulaşmasını engellemez; bu yüzden testler ve aşılanma önemlidir.',
        ],
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Akut hepatit B’nin özgül tedavisi yoktur. Kronik enfeksiyon tenofovir veya entekavir gibi ağızdan alınan antivirallerle tedavi edilebilir; gerekliliğine ve süresine hekim karar verir.',
        ],
        bullets: [
          'Kronik enfeksiyon tedavisine başlayan kişilerin çoğu tedaviyi ömür boyu sürdürür.',
          'DSÖ’nün 2024 önerileri tedavi endikasyonlarını genişletti; tahminler kronik enfeksiyonu olan kişilerin yarısından fazlasının tedavi kriterlerini karşılayabileceğini gösteriyor.',
          'Mısır’da hepatit B tedavisi, Viral Hepatitlerle Mücadele Ulusal Komitesi (NCCVH) merkezlerinde hastadan katkı alınmadan ücretsiz sunulur.',
        ],
        note: {
          tone: 'note',
          text: 'Tedavi genellikle virüsü ortadan kaldırmaz, ancak karaciğer hasarını ve komplikasyonlarını azaltır; tıbbi takip olmadan başlanmaz veya kesilmez.',
        },
      },
    ],
    callout: {
      tone: 'safe',
      title: 'En önemli korunma: aşılanma',
      text: 'Güvenli ve etkili bir aşı hepatit B’ye karşı korur; iğneleri ve bulaşmış malzemeyi paylaşmamak ve korunma yöntemleriyle birlikte en önemli korunma yoludur.',
    },
    testNameCopy: [{ label: 'Hepatit B belirteç profili', value: 'HBsAg / anti-HBc / anti-HBs' }],
    sourceIds: ['cdc-hbv-symptoms', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatit B HBV belirtiler sarılık koyu idrar açık dışkı bulantı kusma karın ağrısı yorgunluk eklem ateş aşı HBsAg anti-HBc anti-HBs',
  },
  {
    id: 'hcv',
    slug: 'hcv',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Hepatit C',
    englishTag: 'HCV',
    shortLabel: 'Hepatit C',
    icon: 'activity',
    isInfection: true,
    summary:
      'Karaciğeri enfekte eden ve başlıca bulaşmış kan yoluyla, örneğin enjeksiyon malzemesinin veya steril olmayan kesici aletlerin paylaşılmasıyla bulaşan bir virüs. Cinsel bulaşma mümkündür ama hepatit B’ye göre daha az sıktır.',
    subsections: [
      {
        title: 'Olası belirtiler',
        paragraphs: [
          'Çoğu kişi yıllarca hiç belirti hissetmez. Akut belirtiler görülürse şunları içerebilir:',
        ],
        bullets: [
          'Yorgunluk veya genel halsizlik.',
          'İştah kaybı, bulantı veya kusma.',
          'Karın ağrısı.',
          'Ateş veya eklem ağrıları.',
          'Koyu idrar veya açık renkli dışkı.',
          'Deri ve gözlerde sararma.',
        ],
      },
      {
        title: 'Testler, tedavi ve korunma',
        paragraphs: [
          'Testler genellikle anti-HCV antikorlarıyla başlar; pozitifse, aktif enfeksiyon olup olmadığını göstermek için HCV RNA testi yapılır.',
          'Modern ağızdan tedaviler birçok ortamda vakaların %95’inden fazlasını iyileştirir. Hepatit C’ye karşı onaylanmış bir aşı henüz yoktur; korunma, enjeksiyon malzemesini ve kanla bulaşmış aletleri paylaşmamaktır.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Cinsel bulaşma hakkında bir not',
      text: 'Hepatit C’nin cinsel yolla bulaşma olasılığı, kana maruz kalan pratiklerle (yaralar, kanamalar veya bazı başka enfeksiyonlar gibi) artar.',
    },
    testNameCopy: [
      { label: 'Antikor testi', value: 'Anti-HCV' },
      { label: 'Aktif enfeksiyonun doğrulanması', value: 'HCV RNA' },
    ],
    sourceIds: ['who-hcv', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatit C HCV belirtiler yorgunluk bulantı karın ağrısı koyu idrar açık dışkı sarılık kan paylaşılan iğneler Anti-HCV HCV RNA',
  },
  {
    id: 'mpox',
    slug: 'mpox',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Mpox (maymun çiçeği)',
    englishTag: 'Mpox',
    shortLabel: 'Mpox',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Enfekte bir kişinin döküntüsü, su toplamaları veya sıvılarıyla yakın doğrudan deri teması yoluyla, cinsel ilişki dahil, bulaşan viral bir enfeksiyon.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Deri döküntüsü, su toplamaları veya ülserler (genital bölge, makat çevresi, yüz, eller veya göğüste görülebilir).',
          'Ateş (yüksek vücut ısısı).',
          'Şişmiş lenf düğümleri.',
          'Bazen baş ağrısı, kas ağrıları ve yorgunluk.',
        ],
      },
      {
        title: 'Testler ve korunma',
        paragraphs: [
          'Tanı genellikle bir su toplamasından veya döküntüden alınan doğrudan sürüntünün laboratuvarda incelenmesiyle konur. Bazı risk grupları için mpox aşısı vardır.',
        ],
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Mpox’a karşı etkinliği kanıtlanmış bir antiviral tedavi henüz yoktur; esas tedavi belirtilere yöneliktir: ağrıyı ve ateşi kontrol etmek, yeterli beslenme ve sıvı alımını sağlamak, deriyi bakım altında tutmak, ikincil bakteriyel enfeksiyonu önlemek ve eşlik eden enfeksiyonu tedavi etmek.',
        ],
        bullets: [
          'Gerektiğinde parasetamol veya ibuprofen gibi ağrı ve ateş düşürücüler kullanılabilir.',
          'Bazı antiviraller kimi ülkelerde acil kullanım izni aldı ve çalışmalarda değerlendiriliyor; ağır veya yüksek riskli vakalarda tıbbi gözetim altında kullanılır.',
          'Göz, beyin veya kalp tutulumu ya da yaygın veya büyüyen döküntü, ya da çok zayıflamış bağışıklık veya ileri HIV gibi ağır vakalar hastanede tedavi gerektirir.',
          'Aşılanma maruz kalmadan önce enfeksiyon riskini azaltır ve maruz kalmadan sonraki ilk günlerde temaslı kişilere uygulanabilir (belirti yoksa 14 güne kadar).',
        ],
        note: {
          tone: 'note',
          text: 'Tanı ve tedavi takibi için, özellikle yaygın döküntü, şiddetli ağrı veya bakteriyel enfeksiyon belirtileri varsa, bir uzman hekime başvurmak daha iyidir.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Açıklanamayan her döküntü veya su toplamasıyla doğrudan deri temasından kaçının ve değerlendirme için bir sağlık uzmanına başvurun.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 2,
    searchKeywords: 'mpox maymun çiçeği döküntü su toplaması ateş lenf düğümü aşı deri teması',
  },
  {
    id: 'syphilis',
    slug: 'syphilis',
    category: 'bacterial',
    kicker: 'Bakteriyel enfeksiyon',
    title: 'Sifiliz',
    englishTag: 'Syphilis',
    shortLabel: 'Sifiliz',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Treponema pallidum bakterisinin yol açtığı bakteriyel enfeksiyon. Başlıca vajinal, anal veya oral ilişki sırasında sifiliz yarasıyla doğrudan temasla bulaşır ve gebelikte anneden bebeğe geçebilir.',
    subsections: [
      {
        title: 'Evreler ve belirtiler',
        bullets: [
          'Birincil evre: bakterinin giriş noktasında genellikle ağrısız ve görece sert bir ülser; genital bölgede, makatta veya ağızda olabilir. Ülser kendiliğinden kaybolabilir, bu iyileşme anlamına gelmez.',
          'İkincil evre: avuç içleri ve ayak tabanlarında da görülebilen bir döküntü; bazen şişmiş lenf düğümleri, ateş, boğaz ağrısı, yorgunluk veya bölgesel saç dökülmesi eşlik eder.',
          'Gizli evre: görünür belirti yoktur, ancak testler enfeksiyonu göstermeye devam eder.',
          'Geç evre: tedavi olmadan yıllar sonra ortaya çıkabilir ve kalbi, damarları veya sinir sistemini etkileyebilir.',
        ],
      },
      {
        title: 'Tanı ve tedavi',
        paragraphs: [
          'Tanı genellikle RPR veya VDRL gibi kan testlerine ve uygun bir doğrulama testine dayanır; evreyi ve tedaviyi hekim belirler. Pensilin esas tedavidir ve şema evreye, gebeliğe ve sağlık durumuna göre değişir. Enfeksiyon iyileştirilebilir, ancak tedaviden önce oluşan hasar her zaman tam gerilemeyebilir.',
          'Tedavi ve takip, pensilin alerjisi olasılığı nedeniyle tercihen bir uzman hekimle yapılır; bu durumda hekim uygun bir alternatif yazar.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Önemli uyarı: gözler, kulaklar ve sinirler',
      text: 'Sifiliz her evrede gözü, kulağı veya sinir sistemini etkileyebilir ve görme ya da işitmede ani değişiklik, şiddetli baş ağrısı veya nörolojik belirtiler yapabilir — bu durumlar derhal tıbbi değerlendirme gerektirir.',
    },
    testNameCopy: [{ label: 'Sifiliz testi', value: 'RPR / VDRL' }],
    sourceIds: ['who-syphilis'],
    symptomTags: ['ulcers-blisters', 'rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'sifiliz treponema ağrısız ülser döküntü avuç içi ayak tabanı lenf düğümü gizli evre sinirler göz kulak RPR VDRL pensilin',
  },
  {
    id: 'hpv',
    slug: 'hpv',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'İnsan papilloma virüsü (HPV)',
    englishTag: 'HPV',
    shortLabel: 'HPV',
    icon: 'dna',
    isInfection: true,
    summary:
      'Bazı tipleri cinsel ve yakın deri temasıyla bulaşan geniş bir virüs grubu. Enfeksiyonların çoğu belirti vermez ve vakaların büyük bölümünde en fazla iki yıl içinde kendiliğinden kaybolur veya saptanamaz hale gelir.',
    subsections: [
      {
        title: 'Belirtiler ve işaretler',
        bullets: [
          'Enfeksiyonların çoğunda belirti veya görünür işaret yoktur.',
          'Tek veya çok sayıda, düz ya da kabarık, bazen karnabahar biçiminde küçük genital siğiller çıkabilir.',
          'Siğiller genital bölge veya makat çevresinde, bazen ağız veya boğazda yerleşebilir.',
          'Bazı yüksek riskli tipler, rahim ağzı kanseri, anal kanser ve bazı ağız ve boğaz kanserleri gibi kanserlere dönüşebilecek hücre değişikliklerine yol açabilir; bu değişiklikler çoğu zaman erken belirti vermez.',
        ],
        note: {
          tone: 'safe',
          text: 'Genital siğil olması, mutlaka kanserojen yüksek riskli bir tip olduğu anlamına gelmez; siğile yol açan tipler genellikle yüksek riskli tiplerden farklıdır.',
        },
      },
      {
        title: 'Tedavi ve korunma',
        paragraphs: [
          'Hiçbir ilaç virüsü doğrudan ortadan kaldırmaz. Siğiller kriyoterapi, koterizasyon veya hekimin yazdığı yerel ilaçlarla tedavi edilebilir ve tedaviden sonra yeniden çıkabilir. Gardasil gibi aşı önemli HPV tiplerine karşı korur ama var olan enfeksiyonu tedavi etmez. Herkeste tüm HPV tiplerini saptayan tek bir onaylı test yoktur; rahim ağzı taraması yaşa ve yerel önerilere göre yapılır.',
        ],
      },
    ],
    sourceIds: ['cdc-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'HPV papilloma virüsü genital siğil karnabahar aşı Gardasil rahim ağzı kanseri',
  },
  {
    id: 'herpes',
    slug: 'herpes',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Herpes simpleks',
    englishTag: 'HSV-1 / HSV-2',
    shortLabel: 'Herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'İki ana tipi olan yaygın bir virüs: HSV-1 daha çok ağız çevresi herpesiyle, HSV-2 genital herpesle ilişkilendirilir; ancak ikisi de ağzı veya genital bölgeyi enfekte edebilir. Virüs sinirlerde gizli kalır ve yeniden etkinleşebilir.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Ağız çevresi, genital bölge veya makat çevresinde küçük, ağrılı su toplamaları.',
          'Su toplamaları yüzeysel ülserlere dönüşür ve sonra iyileşir.',
          'Ülserler çıkmadan önce kaşıntı, karıncalanma veya yanma.',
          'Lezyonlar idrar deliğine yakınsa idrar yaparken ağrı.',
          'İlk atakta ateş, kas ağrıları, baş ağrısı ve şişmiş lenf düğümleri olabilir.',
          'Ataklar yineleyebilir ve zamanla genellikle kısalır veya hafifler.',
        ],
        note: {
          tone: 'info',
          text: 'Birçok kişide belirgin belirti olmaz ve virüs görünür ülser olmadan da bulaşabilir; bulaşma riski bir atak sırasında daha yüksektir.',
        },
      },
      {
        title: 'Tanı, tedavi ve korunma',
        paragraphs: [
          'Doğrudan bir ülserden veya etkin su toplamasından alınan PCR sürüntüsü, herpes tanısını doğrulamanın en önemli yollarından biridir.',
          'Asiklovir veya valasiklovir gibi antiviraller atakların süresini ve sıklığını ve bulaşma riskini azaltabilir, ancak virüsü ortadan kaldırmaz. Lezyon veya öncü belirti varken cinsel ya da oral temastan kaçının ve virüsü taşıyabilecek derinin tamamını örtmediklerini bilerek bariyer yöntemleri kullanın.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Etkin ülserden herpes sürüntüsü', value: 'HSV PCR (sürüntü)' }],
    sourceIds: ['cdc-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes HSV herpes simpleks ağız genital ülser su toplaması ağrı kaşıntı yanma ateş lenf düğümü PCR asiklovir valasiklovir',
  },
  {
    id: 'chlamydia',
    slug: 'chlamydia',
    category: 'bacterial',
    kicker: 'Bakteriyel enfeksiyon',
    title: 'Klamidya',
    englishTag: 'Chlamydia',
    shortLabel: 'Klamidya',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Chlamydia trachomatis bakterisinin yol açtığı, rahim ağzını, üretrayı, makatı veya boğazı etkileyebilen bakteriyel enfeksiyon. Birçok kişide hiç belirti yoktur.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Kadınlarda: olağandışı vajinal akıntı, idrar yaparken yanma, adet aralarında veya ilişki sonrası kanama, alt karın ağrısı ya da ilişki sırasında ağrı.',
          'Erkeklerde: penisten akıntı, idrar yaparken yanma, daha seyrek olarak bir veya iki testiste ağrı ya da şişlik.',
          'Makat enfeksiyonu: ağrı, akıntı veya makattan kanama, bazen belirtisiz.',
          'Boğaz enfeksiyonu: çoğu zaman belirtisiz, bazen boğaz ağrısı.',
        ],
        note: {
          tone: 'note',
          text: 'Tedavi edilmezse bazı kadınlarda pelvik iltihap ve doğurganlık komplikasyonlarına, erkeklerde epididimite yol açabilir.',
        },
      },
      {
        title: 'Tanı ve tedavi',
        paragraphs: [
          'Genellikle nükleik asit amplifikasyon testi (NAAT) kullanılır. Örnek, maruz kalınan bölgeden (genital bölge, makat veya boğaz) alınmalıdır; çünkü oral veya anal maruz kalmada tek başına idrar testi her zaman yeterli olmaz.',
          'Klamidya hekimin seçtiği antibiyotiklerle tedavi edilir. Partnerler değerlendirilmeli ve gerekirse tedavi edilmeli; hekimin önerisine göre tedavi bitene kadar cinsel ilişkiden kaçınılmalıdır.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Klamidya testi', value: 'Chlamydia NAAT' }],
    sourceIds: ['cdc-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'klamidya chlamydia trachomatis akıntı idrar yaparken yanma testis ağrısı pelvik ağrı adet arası kanama makat ağrısı NAAT örnek',
  },
  {
    id: 'gonorrhea',
    slug: 'gonorrhea',
    category: 'bacterial',
    kicker: 'Bakteriyel enfeksiyon',
    title: 'Gonore (bel soğukluğu)',
    englishTag: 'Gonorrhea',
    shortLabel: 'Gonore',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Neisseria gonorrhoeae bakterisinin yol açtığı, genital bölgeyi, makatı, boğazı ve gözleri etkileyebilen bakteriyel enfeksiyon. Özellikle bazı rahim ağzı veya boğaz enfeksiyonları belirtisiz olabilir.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Erkeklerde: beyaz, sarı veya yeşilimsi penil akıntı, idrar yaparken yanma veya ağrı, bazen testis ağrısı ya da şişliği.',
          'Kadınlarda: artmış veya değişmiş vajinal akıntı, idrar yaparken yanma, adet aralarında veya ilişki sonrası kanama, alt karın ya da pelvik ağrı.',
          'Makat: akıntı, kaşıntı, ağrı, kanama veya dışkılarken ağrı.',
          'Boğaz: iltihap veya boğaz ağrısı olabilir, ancak enfeksiyon çoğu zaman belirtisizdir.',
        ],
        note: {
          tone: 'note',
          text: 'Tedavi edilmeyen enfeksiyon pelvik iltihaba veya doğurganlık komplikasyonlarına, daha seyrek olarak kana veya eklemlere yayılmaya yol açabilir. Antibiyotik direnci artıyor; bu yüzden kendi başınıza antibiyotik kullanmayın.',
        },
      },
      {
        title: 'Tanı ve tedavi',
        paragraphs: [
          'Tanı genellikle maruz kalınan bölgede (genital bölge, boğaz veya makat) yapılan NAAT ile konur; tek başına idrar testi her zaman yeterli olmaz. Tedaviyi hekim en yeni önerilere ve dirence göre belirler; ayrıca klamidya testi de gerekebilir.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonore testi', value: 'Gonorrhea NAAT' }],
    sourceIds: ['cdc-gonorrhea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'gonore bel soğukluğu neisseria iltihaplı akıntı sarı yeşil idrar yaparken yanma testis pelvis makat kanaması boğaz ağrısı göz direnç antibiyotik NAAT',
  },
  {
    id: 'mgen',
    slug: 'mgen',
    category: 'bacterial',
    kicker: 'Bakteriyel enfeksiyon',
    title: 'Genital mikoplazma',
    englishTag: 'Mycoplasma genitalium',
    shortLabel: 'Mikoplazma',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Rahim ağzını veya üretrayı, bazen makatı etkileyebilen bir bakteri. Başlıca vajinal veya anal ilişkiyle bulaşır ve oral bulaşmanın rolü henüz netleşmemiştir.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Vajinal akıntı veya penil akıntı.',
          'İdrar yaparken yanma veya ağrı.',
          'Bazı kadınlarda ilişki sonrası veya adet aralarında kanama.',
          'Bazı durumlarda pelvik ağrı veya servisit belirtileri.',
          'Enfeksiyonların çoğu hiç belirti vermez.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Test ve tedavi hakkında önemli not',
      text: 'Tıbbi bir gerekçe varsa moleküler test kullanılır. Bakteri bazı antibiyotiklere dirençli olabilir; bu yüzden tedaviyi hekim belirlemelidir ve rastgele test ya da kendi kendine tedavi önerilmez.',
    },
    testNameCopy: [{ label: 'Mikoplazma testi', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'genital mikoplazma mycoplasma genitalium Mgen akıntı idrar yaparken yanma ilişki sonrası kanama rahim ağzı üretra direnç antibiyotik',
  },
  {
    id: 'chancroid',
    slug: 'chancroid',
    category: 'bacterial',
    kicker: 'Daha seyrek bakteriyel enfeksiyon',
    title: 'Yumuşak şankr',
    englishTag: 'Chancroid',
    shortLabel: 'Yumuşak şankr',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Cinsel temasla bulaşan, daha seyrek görülen bakteriyel bir enfeksiyon; genellikle ağrılı bir genital ülserle, bazen kasık lenf düğümlerinde ağrılı şişlikle kendini gösterir.',
    callout: {
      tone: 'info',
      text: 'Her genital ülser tıbbi değerlendirme ve test gerektirir; çünkü yalnızca ülserin görünümü yumuşak şankrı sifiliz ve herpesten ayırmaya yetmez.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 1,
    searchKeywords: 'yumuşak şankr ağrılı ülser şişmiş kasık lenf düğümü genital ülser',
  },
  {
    id: 'lgv',
    slug: 'lgv',
    category: 'bacterial',
    kicker: 'Daha seyrek bakteriyel enfeksiyon',
    title: 'Lenfogranüloma venereum (LGV)',
    englishTag: 'LGV',
    shortLabel: 'LGV',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Bazı klamidya tiplerinin yol açtığı bakteriyel enfeksiyon. Küçük ve geçici bir genital ülser, ağrılı lenf düğümü şişliği ya da makatta iltihap, ağrı veya akıntı yapabilir.',
    callout: {
      tone: 'info',
      text: 'Sürekli makat ağrısı veya lenf düğümü şişliği tıbbi değerlendirme ve özel testler gerektirir; çünkü görünüm ve belirtiler tek başına nedeni tanımlamaz.',
    },
    sourceIds: ['who-sti', 'cdc-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 1,
    searchKeywords: 'LGV lenfogranüloma venereum klamidya proktit makat ağrısı lenf düğümü',
  },
  {
    id: 'trich',
    slug: 'trich',
    category: 'parasitic',
    kicker: 'Paraziter enfeksiyon',
    title: 'Trikomoniyaz',
    englishTag: 'Trichomoniasis',
    shortLabel: 'Trikomoniyaz',
    icon: 'bug',
    isInfection: true,
    summary:
      'Trichomonas vaginalis parazitinin yol açtığı, başlıca cinsel temasla bulaşan paraziter enfeksiyon. Kişilerin çoğunda hiç belirti yoktur.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Kadınlarda: artmış, akıcı, sarı veya yeşilimsi vajinal akıntı, bazen belirgin kötü koku; genital bölgede kaşıntı, kızarıklık veya ağrı; idrar yaparken yanma ya da ilişki sırasında ağrı.',
          'Erkeklerde: penisin içinde kaşıntı veya tahriş, idrar yaptıktan veya boşaldıktan sonra yanma ya da penil akıntı.',
        ],
      },
      {
        title: 'Testler',
        paragraphs: [
          'Tanı, bir örneğin veya sürüntünün (NAAT gibi) laboratuvarda incelenmesine dayanır; aynı zamanda diğer cinsel yolla bulaşan enfeksiyonlar için de test yapılabilir.',
        ],
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Belirtiler gelip geçebilir ve enfeksiyon tedavi olmadan sürebilir. Hekimin yazdığı bir antiparaziter ilaçla tedavi edilir; yeniden enfeksiyonu önlemek için partner veya partnerler değerlendirilmelidir.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'trikomoniyaz trichomonas parazit köpüklü akıntı koku kaşıntı kızarıklık idrar yaparken yanma ağrı boşalma',
  },
  {
    id: 'other',
    slug: 'other',
    category: 'parasitic',
    kicker: 'Paraziter ve deri enfeksiyonları',
    title: 'Cinsel temasla ilişkili diğer enfeksiyonlar',
    englishTag: 'Kasık biti / Uyuz / Molluskum',
    shortLabel: 'Diğer deri enfeksiyonları',
    icon: 'bug',
    isInfection: true,
    summary:
      'Başlıca enfeksiyonların yanında, yakın deri temasıyla bulaşabilen parazitler ve deri durumları vardır; ancak hepsi yalnızca cinsel bulaşmayla sınırlı değildir.',
    subsections: [
      {
        title: 'Kasık biti',
        paragraphs: [
          'Kasık kıllarında yaşayan ve yakın beden temasıyla, bazen giysi ve yatak takımı paylaşımıyla bulaşan küçük böcekler. Başlıca belirtiler şiddetli kaşıntı ile kıllara tutunmuş böcekler veya küçük yumurtalardır. Tedavi özel bir ilaç ve giysilerin, yatak takımının eczacı veya hekim önerisine göre yıkanmasını gerektirir.',
        ],
      },
      {
        title: 'Uyuz',
        paragraphs: [
          'Derinin üst katmanında tünel açan küçük bir akarın yol açtığı durum. Başlıca doğrudan ve uzun süreli deri temasıyla bulaşır ve cinsel ilişki sırasında görülebilir. Gece daha güçlü olan şiddetli kaşıntıya ve parmak aralarında, bilek, bel ve genital bölge çevresinde döküntü veya ince tünellere yol açar. Etkilenen kişi ve yakın temaslılar aynı anda değerlendirilmeli ve tedavi edilmelidir.',
        ],
      },
      {
        title: 'Molluskum kontagiozum',
        paragraphs: [
          'Küçük, yuvarlak, düzgün kabarcıklar, çoğu zaman ortası çökük, yapan viral bir deri enfeksiyonu. Cinsel temas dahil doğrudan deri temasıyla bulaşabilir, ancak yalnızca cinsel bulaşmayla sınırlı değildir.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    symptomTags: ['rash'],
    readingMinutes: 2,
    searchKeywords:
      'diğer enfeksiyonlar kasık biti uyuz molluskum kontagiozum gece kaşıntısı düzgün kabarcık',
  },
  {
    id: 'lookalikes',
    slug: 'lookalikes',
    category: 'lookalikes',
    kicker: 'Her zaman cinsel yolla bulaşmaz',
    title: 'CYBE’ye benzeyen durumlar',
    englishTag: 'BV / Kandidiyaz / İYE',
    shortLabel: 'Benzer durumlar',
    icon: 'stethoscope',
    summary:
      'Akıntı, kaşıntı veya idrar yaparken yanma gibi bazı yaygın belirtiler, her zaman cinsel yolla bulaşmayan durumlardan kaynaklanabilir. Bunları ayırmanın güvenilir yolu tıbbi değerlendirmedir.',
    subsections: [
      {
        title: 'Bakteriyel vajinoz (BV)',
        paragraphs: [
          'Vajinada doğal olarak bulunan bakterilerin dengesinin bozulmasından kaynaklanır, klasik anlamda bir CYBE değildir. Olağandışı akıntı veya koku yapabilir, bazen hiç belirti vermez.',
        ],
      },
      {
        title: 'Kandidiyaz (mantar)',
        paragraphs: [
          'Kaşıntı, kızarıklık veya olağandışı akıntı yapabilen yaygın bir mantar enfeksiyonu. Her zaman cinsel yolla bulaşmaz ve antibiyotikler veya hormonal değişimler gibi çeşitli etkenlerle ilişkili olabilir.',
        ],
      },
      {
        title: 'İdrar yolu enfeksiyonu (İYE)',
        paragraphs: [
          'İdrar yaparken yanma, sık idrara çıkma veya alt karın ağrısı yapabilir; bu belirtiler klamidya veya gonoreye benzer. Her zaman cinsel yolla bulaşmaz ve genellikle idrar incelemesi ile tıbbi değerlendirme gerektirir.',
        ],
      },
    ],
    callout: {
      tone: 'safe',
      title: 'Rahatlatıcı bir hatırlatma',
      text: 'Yanma, kaşıntı veya akıntı otomatik olarak CYBE anlamına gelmez. Sakin bir tıbbi değerlendirme gerçek nedeni bulmaya ve uygun tedaviyi almaya yardımcı olur.',
    },
    symptomTags: ['discharge', 'burning-urine', 'pain'],
    readingMinutes: 2,
    searchKeywords:
      'benzer durumlar bakteriyel vajinoz BV kandidiyaz mantar idrar yolu enfeksiyonu İYE idrar yaparken yanma kaşıntı akıntı',
  },
];
