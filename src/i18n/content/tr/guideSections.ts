import type { GuideCategory, GuideSection } from '../../../data/types';
import { oralSectionTr } from './oral';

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
    id: 'conscription-exemption',
    slug: 'conscription-exemption',
    category: 'basics',
    kicker: 'Mısır’da haklar ve işlemler',
    title: 'HIV ile yaşayanlar için zorunlu askerlik',
    englishTag: 'Conscription exemption — Egypt',
    shortLabel: 'Askerlik ve muafiyet',
    icon: 'scale',
    summary:
      'Mısır’da HIV ile yaşayanlar için zorunlu askerlikten muafiyet işlemleri, topluluk farkındalık afişinde anlatıldığı şekliyle adım adım, muayene ve testler sırasında gizliliğinizi korumaya yönelik ipuçlarıyla birlikte. İşlemler değişebilir, bu yüzden başlamadan önce güncel adımları kontrol edin.',
    subsections: [
      {
        title: 'Muafiyet işlemleri, adım adım',
        bullets: [
          'Üst kurula sevk ve bir doktor tarafından muayene; test sonucunuz gösterilirken gizliliğinizi koruyarak durumunuzu doktora anlatabilirsiniz.',
          'Virüs testi için kan örneği alınır.',
          'Bir deftere imza atılır ve belgenize kırmızı damga vurulur.',
          'Diğer tüm kliniklerde muayene.',
          'Form 110’un ve üst iç hastalıkları kurulu kartının, ayrıca kimlik kartınızın iki kopyasının teslim edilmesi (kartın her iki yüzü aynı tarafta).',
          'Sağlık durumunuzu belirten mavi bir formun alınması.',
          'Test için Kobri El-Qobba Hospital’a gidilmesi.',
          'Askerlikte yeşil «sağlık nedeniyle elverişsiz» kartının alınması; üzerinde «geçimini sağlayamaz» ifadesi varsa değiştirilmesini isteyin.',
          'Tıbbi bir form satın alınması ve doldurulması.',
        ],
        note: {
          tone: 'info',
          text: 'Bu adımlar, HIV ile yaşayanların kendi deneyimlerinden paylaştığı bir farkındalık afişinde anlatılanlardır; hukuki tavsiye değildir ve belirli bir sonucu garanti etmez.',
        },
      },
      {
        title: 'Gizlilik ipuçları',
        bullets: [
          'Test sonucunu hemşirenin önünde yüksek sesle okumayın.',
          'Subay olarak aday gösterilirseniz kuruma gitmenize gerek yoktur, çünkü üst kurul tarafından zaten muayene edildiniz.',
          'Gizliliğinizi korumak için test sonucunuz gösterilirken doktorla özel olarak konuşmayı isteyebilirsiniz.',
        ],
      },
      {
        title: 'Başlamadan önce',
        paragraphs: [
          'Askerlik ve muafiyet işlemleri zaman zaman değişebilir ve ayrıntılar yerden yere farklılık gösterebilir. Başlamadan önce güncel adımları askerlik kurumu veya güvenilir bir kuruluşla kontrol edin; tavsiye veya yönlendirmeye ihtiyacınız olursa Merit size WhatsApp üzerinden yardımcı olabilir.',
        ],
      },
    ],
    symptomTags: [],
    readingMinutes: 3,
    searchKeywords:
      'askerlik muafiyet zorunlu askerlik Mısır HIV ile yaşayanlar üst kurul Kobri El-Qobba elverişsiz Form 110 yeşil kart conscription exemption military Egypt HIV تجنيد إعفاء متعايشين',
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
        title: 'Ne zaman test yaptırmalı?',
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
          text: 'Pencere test türüne ve örneğe göre değişir; pencere tamamlanmadan alınan negatif sonuç kesin değildir, o testin uygun süresi dolduktan sonra tekrar test yapın ve maruz kalma tarihine ve test türüne göre sağlık uzmanınızın belirlediği tekrar test takvimini izleyin.',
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
      {
        title: 'Malullük aylığı ve sosyal destek',
        paragraphs: [
          'Sağlık durumunuz size uygun hiçbir iş olmadığı anlamına geliyorsa, Mısır’da topluluk içinde paylaşılan işlemler mali desteğe giden iki yolu anlatır. Bu genel bilgidir, hukuki tavsiye değildir.',
        ],
        bullets: [
          'Sigorta dosyanız varsa: sigortalı kişinin dosyasını tutan sigorta bölgesine gidin ve HIV enfeksiyonunu belirten bir humma hastanesi raporu ekleyerek beş üyeli kurula çıkarılmak için bir başvuru sunun.',
          'Sigorta dosyanız yoksa veya vefat etmiş bir ebeveynin hak sahibi olarak aylık alıyorsanız: ikamet yerinizin sosyal birimi aracılığıyla, geçerli ulusal kimlik kartının kopyaları, HIV enfeksiyonunu belirten bir humma hastanesi raporu ve programın ailenin sosyal durumuna ilişkin başvuru bilgileriyle, kronik hastalığı olan kişiler için Takaful wa Karama aylığına başvurabilirsiniz. Aile veya kişi yoksulluk sınırının altında olmalı ve sabit aylık geliri, sigorta aylığı veya aylık sosyal güvenlik yardımı olmamalıdır.',
        ],
        note: {
          tone: 'note',
          text: 'İşlemler ve koşullar değişebilir, bu yüzden başvurmadan önce güncel adımları ve belgeleri sigorta bölgesi veya sosyal birimle kontrol edin. Merit WhatsApp üzerinden size tavsiye verebilir ve doğru yöne yönlendirebilir.',
        },
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Son 72 saat içinde olası maruz kalma mı oldu?',
      text: 'Belirtileri veya test sonucunu beklemeden, PEP gerekip gerekmediğini değerlendirebilecek en yakın sağlık kuruluşuna hemen gidin ve aynı anda WhatsApp’tan 01155890128 numarasına yazın, çünkü Merit PEP’i ücretsiz sağlıyor ve her saat önemlidir.',
    },
    testNameCopy: [
      { label: 'Nükleik asit testi', value: 'HIV NAT' },
      { label: 'Laboratuvar antijen/antikor testi', value: 'HIV Ag/Ab (4. nesil)' },
    ],
    sourceIds: ['aidsmap-hiv-testing', 'aidsmap-pep', 'aidsmap-prep', 'aidsmap-uu', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'HIV bağışıklık yetmezliği aids bağışıklık CD4 ateş döküntü lenf düğümü gece terlemesi kilo kaybı PrEP PEP 2-1-1 I=I pencere 10 33 14 28 56 NAT PCR hızlı test malullük aylığı Takaful wa Karama sosyal destek',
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
          'Aşı daha yüksek risk altındakilere önerilir: erkeklerle seks yapan erkekler, uyuşturucu kullananlar, kronik karaciğer hastalığı veya HIV olanlar, virüsün yaygın olduğu bölgelere seyahat edenler ve enfekte kişinin ev arkadaşları. 6 ay boyunca iki doz.',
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
          'Karaciğeri etkileyebilecek gereksiz ilaçlardan, parasetamol (asetaminofen) dahil, kaçının; iltihaplı karaciğer bunu farklı işler, bu yüzden yalnızca hekim önerisiyle kullanılmalıdır.',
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
        bullets: [
          'Aşı yetişkinler için mevcuttur: çoğu aşıda 6 ay boyunca 3 doz (0, 1 ve 6), bazı aşılarda yalnızca iki doz gerekir; hekiminizin şemasını izleyin.',
          'Gebe bir kadın HBsAg testi yaptırmalıdır; virüs taşıyıcısı annenin bebeğine doğumdan sonraki ilk saatlerde aşı ile birlikte immünglobulin verilir.',
          'Enfekte bir kişiyle cinsel teması olan aşısız partner, hekim değerlendirmesine göre hızlı aşılamaya ve bazen immünglobuline ihtiyaç duyar.',
          'Kuluçka ortalama 90 gündür (60 ila 150), bu yüzden çok erken bir test enfeksiyonu göstermeyebilir; tekrar test zamanını hekim belirler.',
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
        bullets: [
          'Pencere dönemi: HCV RNA maruziyetten yaklaşık 1–2 hafta sonra görünür, anti-HCV antikorları ise 8–11 hafta sürebilir; erken negatif sonuç enfeksiyonu dışlamaz.',
          'Mısır\'da "100 Milyon Seha" kampanyası hepatit C için ücretsiz test ve tedaviyi genişletti ve Dünya Sağlık Örgütü Mısır\'ı virüsün eliminasyonu yolunda "altın seviyeye" ulaşan ilk ülke olarak onayladı (2023).',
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
          'Gerektiğinde parasetamol veya ibuprofen gibi ağrı ve ateş düşürücüler kullanılabilir; ancak hepatit veya karaciğer hastalığı varsa hekimin önerisine uyulmalıdır.',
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
        bullets: [
          'Gebelikte penisilin, etkinliği kanıtlanmış tek tedavidir; penisilin alerjisi varsa hastanede duyarsızlaştırma yapılır ve ardından penisilin verilir. Gebelikte başka bir ilaçla değiştirilmez.',
          'Primer sifilizde kan testi yaranın ilk günlerinde negatif olabilir; yara şüpheli ve test negatifse hekim testi tekrarlar veya klinik muayeneye dayanır.',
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
        bullets: [
          'Düzenli rahim ağzı taraması 21-65 yaş arası önerilir: 3 yılda bir smear veya 5 yılda bir HPV testi, yerel öneriye göre.',
          'Aşı kız ve erkek çocuklara 11-12 yaşta önerilir, 9 yaşında başlayabilir ve daha önce yaptırmayanlar için 26 yaşına kadar mevcuttur; 26 yaşından sonra hekimle birlikte karar verilir.',
        ],
      },
    ],
    sourceIds: ['aidsmap-hpv'],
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
      'İki ana tipi olan yaygın bir virüs: HSV-1 daha çok ağız çevresi herpesiyle, HSV-2 genital herpesle ilişkilendirilir; ancak ikisi de ağzı veya genital bölgeyi enfekte edebilir. Virüs sinirlerde gizli kalır ve yeniden etkinleşebilir. Özellikle genital herpes için rehberdeki ayrı «Genital herpes» yazısına bakın.',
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
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes HSV herpes simpleks ağız genital ülser su toplaması ağrı kaşıntı yanma ateş lenf düğümü PCR asiklovir valasiklovir',
  },
  {
    id: 'genital-herpes',
    slug: 'genital-herpes',
    category: 'viral',
    kicker: 'Viral enfeksiyon',
    title: 'Genital herpes',
    englishTag: 'Genital HSV-1 / HSV-2',
    shortLabel: 'Genital herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'HSV-1 ve HSV-2 herpes simpleks virüslerinin yol açtığı, genital bölgeyi, makatı ve çevresindeki deriyi etkileyen yaygın bir viral enfeksiyon; iki tip de genital herpese yol açabilir. Virüs sinirlerde gizli kalır ve ataklar zaman zaman yineleyebilir; birçok kişide belirgin belirti yoktur. Genel olarak herpes ve özellikle ağız çevresi herpesi için rehberdeki ayrı «Herpes simpleks» yazısına bakın.',
    subsections: [
      {
        title: 'Olası belirtiler',
        bullets: [
          'Genital bölgede, makatta, kalçalarda veya üst uyluklarda, yüzeysel ülserlere dönüşüp sonra iyileşen küçük, ağrılı su toplaması kümeleri.',
          'Su toplamaları çıkmadan önce bölgede kaşıntı, karıncalanma, yanma veya ağrı; bu öncü belirtiler çoğu zaman bir ataktan önce gelir.',
          'Lezyonlar idrar deliğine yakınsa idrar yaparken ağrı veya yanma ve bazen olağandışı akıntı.',
          'İlk atakta belirtiler daha şiddetli olabilir: ateş, baş ağrısı, kas ağrıları ve kasıkta ağrılı, şişmiş lenf düğümleri.',
          'Yineleyen ataklar genellikle ilk ataktan daha kısa ve hafiftir ve zamanla azalabilir.',
        ],
        note: {
          tone: 'info',
          text: 'Birçok kişide hiç belirgin belirti olmaz ya da belirtiler fark edilemeyecek kadar hafiftir ve virüs görünür lezyon olmadan da bulaşabilir; bulaşma riski bir atak sırasında daha yüksektir.',
        },
      },
      {
        title: 'Tanı ve korunma',
        paragraphs: [
          'Doğrudan etkin bir su toplamasından veya lezyondan alınan PCR sürüntüsü, genital herpesi doğrulamanın ve tipini belirlemenin en önemli yollarından biridir; bu yüzden bir atak sırasında erken başvurun. Kan testleri genellikle rutin olarak kullanılmaz ve belirtilerden söz etmezseniz rutin cinsel yolla bulaşan enfeksiyon kontrolü herpesi kapsamayabilir.',
          'Öncü belirtiler ve lezyonlar varken, tamamen iyileşene kadar vajinal, anal ve oral ilişkiden kaçının. Kondomlar bulaşma riskini azaltır ancak ortadan kaldırmaz, çünkü virüsü taşıyabilecek derinin tamamını örtmezler.',
        ],
      },
      {
        title: 'Enfeksiyon',
        paragraphs: [
          'Genital herpes, vajinal, anal veya oral ilişki sırasında virüsü taşıyan deri ya da mukozayla temas yoluyla bulaşır; partnerdeki ağız çevresi herpesi oral ilişki sırasında genital bölgeye geçebilir ve tersi de mümkündür. Virüs, görünür lezyon olmadan deriden saçılabilir ve iki taraf da bilmeden bulaşabilir; ancak bulaşma riski bir atak sırasında ya da öncesinde karıncalanma ve yanma hissedildiğinde çok daha yüksektir.',
        ],
        bullets: [
          'Birçok kişide hiç belirti olmaz; bazılarında ilk atak enfeksiyondan sonraki günler içinde ortaya çıkar, bazılarında ise ilk fark edilen atak yıllar sonra gelir; bu yüzden enfeksiyonun zamanı ve kaynağı genellikle belirlenemez ve bir atak mutlaka yakın zamanda olmuş bir enfeksiyon ya da partnerin sadakatsizliği anlamına gelmez.',
          'Virüs ömür boyu sinirlerde gizli kalır ve zaman zaman yeniden etkinleşebilir; HSV-2 kaynaklı genital herpes genellikle HSV-1 kaynaklı genital herpesten daha sık yineler.',
          'Bağışıklık zayıflamışsa hastalık daha şiddetli olabilir; yaygın, yavaş iyileşen veya yayılan lezyonlar görülebilir. Virüs doğum sırasında yenidoğana geçebilir; özellikle doğuma yakın ilk enfeksiyonda veya etkin lezyonlar varken bu, bebek için tehlikeli olabilir.',
          'İlk ağrılı su toplamalarında veya lezyonlarda, etkin durumdayken sürüntü alınabilmesi için hızla başvurun ve hamileyseniz ya da bağışıklığınız zayıflamışsa hekime söyleyin.',
        ],
      },
      {
        title: 'Tedavi',
        paragraphs: [
          'Hiçbir tedavi virüsü kalıcı olarak ortadan kaldırmaz; ancak asiklovir veya valasiklovir gibi antiviral ilaçlar atakların yönetilmesine yardımcı olur. Her atağın başlangıcında atağı kısaltmak ve şiddetini azaltmak için ya da ataklar sık veya şiddetli olduğunda, veya virüsün partnere geçme olasılığını azaltmak için günlük baskılayıcı tedavi olarak alınabilirler.',
        ],
        bullets: [
          'Tedaviye ilk karıncalanma, yanma veya su toplamalarının ortaya çıkmasında, hekimin planına göre başlayın; ne kadar erken başlarsa o kadar çok yardımcı olur. İlk veya şiddetli bir ataksa ya da bağışıklık zayıflığı veya hamilelik varsa beklemeyin.',
          'Ağrı kesiciler, bol giysiler, nazik hijyen ve yeterli sıvı içmek yardımcı olur; idrar yaparken bölgeye su dökmek lezyonlardan kaynaklanan ağrıyı azaltabilir. Su toplamalarını patlatmayın, bölgeye dokunduktan sonra ellerinizi yıkayın ve gözlerinize dokunmayın.',
          'Öncü belirtiler ve lezyonlar varken, tamamen iyileşene kadar oral, vajinal ve anal ilişkiden kaçının; kondomlar riski azaltır ancak ortadan kaldırmaz.',
          'Partnerinize söyleyin; böylece nelere dikkat edeceğini bilir ve belirtiler ortaya çıkarsa başvurabilir. Belirtisiz bir partnerin genellikle rutin koruyucu tedaviye ihtiyacı yoktur; partner enfekte değilse veya bulaşma kaygısı yüksekse günlük baskılayıcı tedavi konuşulabilir.',
        ],
      },
      {
        title: 'Enfeksiyondan sonra',
        paragraphs: [
          'Genital herpes çok yaygındır ve yönetilebilir; değerinizi azaltmaz ve cinsel yaşamınızın sona erdiği anlamına gelmez. İlişkiden önce partnere söylemek güven oluşturur ve korunma ile tedavi hakkında ortak kararlar almanızı sağlar.',
        ],
        bullets: [
          'Ataklar zamanla genellikle daha seyrek veya hafif olur. Bazı kişiler hastalık, yorgunluk, stres, sürtünme veya adet gibi tetikleyiciler fark eder; bunları fark etmek planlamaya yardımcı olur ve kendinizi suçlamanız için bir neden değildir.',
          'Ataklar sık veya şiddetliyse ya da duygusal veya cinsel yaşamınızı etkiliyorsa, günlük baskılayıcı tedaviyi bir hekimle konuşun ve zaman zaman gözden geçirin.',
          'Çok önce olmuş olsa bile genital herpes geçmişinizi hamilelik bakımınızı üstlenen kişiye söyleyin; hamilelik sırasında ilk atak olursa veya doğuma yakın belirtiler ortaya çıkarsa hemen ona ulaşın, böylece gerekirse tedavi ve doğum planlanabilir.',
          'İdrar yapamıyorsanız ya da göz ağrısı veya kızarıklığı, ışığa duyarlılık veya görmede değişiklik, şiddetli baş ağrısı, boyun sertliği veya kafa karışıklığı, yayılan veya iyileşmeyen lezyonlar, ya da yenidoğanda herhangi bir su toplaması veya ateş varsa acil bakıma başvurun.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Etkin genital lezyondan herpes sürüntüsü', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'genital herpes HSV-2 HSV-1 genital ülser su toplaması ağrı kaşıntı yanma karıncalanma yineleyen atak PCR asiklovir valasiklovir partner hamilelik yenidoğan',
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
        bullets: [
          'Partner tedavi edilmiş olsa bile tedaviden yaklaşık 3 ay sonra testi tekrarlayın.',
          'Son 60 gün içindeki partnerler test ve koruyucu tedaviye ihtiyaç duyar ve tedavileri tamamlanana kadar cinsel ilişkiden kaçınmalıdır.',
          'Tanı sırasında HIV, gonore ve sifiliz de test edilir.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Klamidya testi', value: 'Chlamydia NAAT' }],
    sourceIds: ['aidsmap-chlamydia'],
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
        bullets: [
          'Partner tedavi edilmiş olsa bile tedaviden yaklaşık 3 ay sonra testi tekrarlayın.',
          'Son 60 gün içindeki partnerler test ve koruyucu tedaviye ihtiyaç duyar ve tedavileri tamamlanana kadar cinsel ilişkiden kaçınmalıdır.',
          'Tanı sırasında HIV, klamidya ve sifiliz de test edilir.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonore testi', value: 'Gonorrhea NAAT' }],
    sourceIds: ['aidsmap-gonorrhoea'],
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
    sourceIds: ['who-sti', 'aidsmap-chlamydia'],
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
        bullets: [
          'Kadınlarda test, tedaviden yaklaşık 3 ay sonra tekrarlanır.',
          'Kadınlarda çok dozlu rejim (metronidazol 500 mg günde iki kez, 7 gün) tek dozdan daha iyidir.',
          'Trikomoniyaz HIV riskini yaklaşık 1,5 kat artırır.',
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
  { ...oralSectionTr, slug: 'oral' },
  {
    id: "anal-fissure-hemorrhoids",
    slug: "anal-fissure-hemorrhoids",
    category: "lookalikes",
    kicker: "Cinsel yolla bulaşan bir enfeksiyon değil",
    title: "Anal fissür ve hemoroid",
    englishTag: "Anal fissure / Haemorrhoids",
    shortLabel: "Fissür ve hemoroid",
    icon: "stethoscope",
    summary: "Anal fissür, anüs iç yüzeyinde küçük bir yırtık; hemoroid, anüs çevresinde veya içinde şişmiş damarlardır. İkisi de yaygındır ve cinsel yolla bulaşan enfeksiyon değildir, ancak onlarla karıştırılabilir; ayırt eden doktor muayenesidir.",
    subsections: [
      {
        title: "Görünümü ve hissi",
        bullets: [
          "Fissür: küçük kesik, kâğıtta parlak kırmızı kan, dışkılama sırasında ve sonrasında keskin ağrı veya yanma. Hemoroid: şişlik veya yumuşak kitle, bazen ağrısız kanama, pıhtı oluşursa çok ağrılı olabilir. Hemoroid bazen HPV’ye benzer ve genital siğillerle karıştırılabilir; ayırt eden doktor muayenesidir. Görünüm tek başına tanı için yetmez."
        ]
      },
      {
        title: "Nedenleri ve risk",
        bullets: [
          "Fissür çoğunlukla sert dışkı, kabızlık ve ıkınma, tekrarlayan ishal veya sürtünmeden olur; yeterli kayganlaştırıcı olmadan anal seks yaralayabilir. Hemoroid kabızlık, ıkınma, tuvalette uzun oturma, gebelik ve fazla kiloyla kötüleşir. Anal fissür HIV edinme riskini artırabilir: açık deri ve kan virüsün girişini kolaylaştırır, özellikle kondomsuz anal sekste. İyileşene kadar anal seksi erteleyin."
        ]
      },
      {
        title: "Tedavi ve bakım",
        bullets: [
          "Ikınmadan yumuşak dışkı: lif, su, hareket. Ilık su banyoları ve suyla nazik temizlik yardımcı olur. Kremleri, fitilleri veya müshilleri uzun süre kendi kendinize kullanmayın; tedaviyi doktor seçer, bazı vakalarda küçük işlem veya ameliyat gerekebilir. Tanıyı doğrulamak ve siğil, herpes, sifiliz veya başka enfeksiyonu dışlamak için dermatoloji-venereoloji doktorunu öneririz."
        ]
      },
      {
        title: "Sonrası ve ne zaman hızla başvurmalı",
        bullets: [
          "Küçük fissür genellikle haftalar içinde iyileşir; kabızlık dönerse hemoroid dönebilir. Yoğun veya süren kanama, şiddetli ağrı, şişlikle ateş (olası apse), içeri girmeyen kitle, siyah dışkı, kilo kaybı veya haftalarca iyileşmeyen fissürde hızla başvurun. Olası HIV maruziyeti: hemen PEP sorun, sınır 72 saat."
        ]
      },
      {
        title: "Doktorumuza ziyaret",
        bullets: [
          "Dermatoloji-venereoloji öneririz; dermatoloji kliniğimiz pazar günü — Dr. Ali’yi sorun. Adres: Faisal, El Eshreen Caddesi, Borg El Nour, birinci üst kat, Al Taym kuyumcusunun yanı, El Wakeel eczanesinin karşısı; ayrıntılar ve harita test yerleri sayfasında (/testing). Dinleme, sorular, basit dış muayene, gerekirse testler; gizli ve yargısız. Her gün HIV ve sifiliz testi."
        ]
      }
    ],
    symptomTags: [
      "pain"
    ],
    readingMinutes: 4,
    searchKeywords: "anal fissür hemoroid rektal kanama dışkılama ağrısı siğil HPV dermatoloji anal fissure hemorrhoids"
  },
  {
    id: "living-with-hiv-uu",
    slug: "living-with-hiv-uu",
    category: "viral",
    kicker: "HIV ile yaşamak",
    title: "Enfeksiyon sonrası ve U=U",
    englishTag: "Viral load / U=U",
    shortLabel: "Enfeksiyon sonrası ve U=U",
    icon: "ribbon",
    summary: "Viral yük, U=U ilkesi — belirlenemeyen cinsel yolla bulaştırmaz demektir — ve HIV sonrası sağlıklı yaşam, tek yerde.",
    subsections: [
      {
        title: "Viral yük: kandaki kopya sayısı ne anlama gelir",
        bullets: [
          "Viral yük kandaki HIV miktarıdır, mililitre başına kopya (copies/ml) ile ölçülür. Yüksekse virüs aktif çoğalır, bağışıklığı zayıflatır ve bulaşma riskini artırır. Düşükse tedavi virüsü kontrol eder; düzenli tedaviyle «belirlenemeyen» olur, genellikle 200 kopya/ml altında. Belirlenemeyen iyileşmek demek değildir: tedavi sürmelidir. Tedavi başarısının ana ölçüsüdür; CD4 bağışıklık gücünü ölçer."
        ]
      },
      {
        title: "U=U: belirlenemeyen = bulaştırmayan",
        bullets: [
          "U=U: viral yükü belirlenemeyen ve tedavide olan HIV’li kişi HIV’i cinsel yolla bulaştırmaz. Koşul: kalıcı baskılanma, genellikle en az 6 ay 200 kopya/ml altında, günlük tedavi ve düzenli takip. U=U yalnızca cinsel bulaşmayı ilgilendirir; şırınga paylaşımı, gebelik ve emzirmeyi değil, diğer CYBE’lerden ve gebelikten korumaz."
        ]
      },
      {
        title: "Enfeksiyon sonrası: iyi yaşamak",
        bullets: [
          "Düzenli tedavi ve takiple HIV’li çoğu kişi uzun ve sağlıklı yaşar. Viral yük ve CD4 takibi, uygun aşılar — hepatit B aşısı HIV’li kişiler için humma hastanelerinde ücretsiz — psikolojik ve sosyal destek. Süren ateş, kilo kaybı, iyileşmeyen öksürük veya ishal, nefes darlığı veya ağır enfeksiyonda hızla doktora gidin."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 4,
    searchKeywords: "viral yük kopya belirlenemeyen bulaştırmayan u=u enfeksiyon sonrası viral load"
  },
  {
    id: "hormones-transgender",
    slug: "hormones-transgender",
    category: "basics",
    kicker: "Transgender sağlığı",
    title: "Hormonlar ve transgender sağlığı",
    englishTag: "Hormones / Transgender health",
    shortLabel: "Hormonlar",
    icon: "heart-pulse",
    summary: "Hormonlar kişisel bir tıbbi karardır. Burada ne alınacağını söylemeyeceğiz, sadece dikkat edilecekleri. En önemlisi: uzman doktorsuz hiçbir hormon almayın.",
    subsections: [
      {
        title: "Dikkat edilecekler:",
        bullets: [
          "1) Takip ve testler: doktor takibi ve düzenli testler (karaciğer, lipidler, şeker, tansiyon, hemoglobin), çünkü etkiler ve riskler kişiye göre değişir.",
          "2) Riskler: bazı hormonlar pıhtı riskini veya kan koyuluğunu artırabilir, tansiyon, lipid ve ruh halini etkileyebilir; özellikle sigara veya hastalık öyküsünde.",
          "3) Etkileşimler: HIV, PrEP ve PEP dahil başka ilaçlarla olabilir; doktora her şeyi söyleyin.",
          "4) Doğurganlık: kalıcı olarak azalabilir; başlamadan önce konuşun.",
          "5) Enjeksiyon ve kaynak: malzemeyi asla paylaşmayın; bilinmeyen kaynaklar tehlikelidir. Yargısızca doktora dürüst olun.",
          "6) Ruh sağlığı: destek, kabul ve şiddetten korunma sağlığın parçasıdır; sıkıntıda uzman yardımı alın."
        ]
      },
      {
        title: "Önemli tavsiye",
        bullets: [
          "Uzman doktorsuz hormon almayın, dozu kendiniz artırmayın. Bacak ağrısı/şişliği, göğüs ağrısı, nefes darlığı, ani şiddetli baş ağrısı, sarılık veya ciddi ruh hali değişiminde hızlı başvurun. Hormonlar HIV veya CYBE'lerden korumaz."
        ]
      },
      {
        title: "Daha fazla bilgi",
        bullets: [
          "Transat (ترانسات) sayfasını öneriyoruz: Orta Doğu ve Kuzey Afrika'da trans kişiler tarafından ve onlar için Arapça bir platform. Facebook veya Instagram'da “Transat ترانسات” arayın ya da Merit'e WhatsApp'tan gizlice ulaşın."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 5,
    searchKeywords: "hormonlar transgender östrojen testosteron hormon tedavisi trans"
  },
{
  id: "vaginal-health",
  slug: "vaginal-health",
  "category": "basics",
  "kicker": "Vajinal sağlık",
  "title": "Vajinası olanlar: vajinal cinsel sağlık",
  "englishTag": "Vaginal health",
  "shortLabel": "Vajina",
  "icon": "heart-pulse",
  "summary": "Vajina kendini temizler; akıntı sağlığının parçasıdır. Kimliği ne olursa olsun vajinası olan herkes için.",
  "subsections": [
    {
      "title": "Görünüm ve his",
      "bullets": [
        "Vulva dış kısımdır; vajina esnek iç kanaldır. Şekil ve renk çok değişir, normaldir.",
        "Normalde kalıcı kaşıntı, yanma veya ağrı olmaz. Su/silikon bazlı kayganlaştırıcı sürtünmeyi azaltır.",
        "Normal akıntı: şeffaf, beyaz veya krem, hafif koku, döngüyle değişir. Görünüm tek başına tanı koymaz — test doğrular."
      ]
    },
    {
      "title": "Akıntı normal mi?",
      "bullets": [
        "Normal: kaşıntısız, güçlü kokusuz şeffaf/beyaz akıntı.",
        "Kontrol gerekir: balık kokusu, gri akıntı, yoğun kaşıntıyla beyaz topaklı akıntı, sarı/yeşil akıntı veya adet dışı kanama.",
        "Bakteriyel vajinoz: dengesizlik, balık kokusu. Mantar: kaşıntı, kalın beyaz akıntı. Belirtiler benzer; tanısız tekrar tedaviden kaçının."
      ]
    },
    {
      "title": "Duşsuz bakım",
      "bullets": [
        "Vajina içine duş, sabun veya kokulu ürün koymayın; sağlıklı bakterileri bozar.",
        "Vulvayı ılık suyla nazikçe yıkayın, iyi kurulayın, pamuklu iç çamaşırı giyin.",
        "Vajinaya asla sarımsak, sirke veya ot koymayın."
      ]
    },
    {
      "title": "Adet, doğum kontrolü, CYBE",
      "bullets": [
        "Ped/tampon/kabı düzenli değiştirin, ellerinizi yıkayın.",
        "CYBE'den de koruyan tek yöntem kondomdur; diğerleri gebeliği önler. Doktorla seçin.",
        "Vajinal seks: HIV, klamidya, bel soğukluğu, frengi, HPV, herpes, trikomonas olabilir, çoğu kez belirtisiz. Kondom, kayganlaştırıcı, düzenli test. Kondomsuz seksten sonra PEP 72 saat içinde başlamalı."
      ]
    },
    {
      "title": "Ne zaman doktora — Merit'te",
      "bullets": [
        "Şiddetli kasık ağrısı, ateş, seks sonrası kanama, ağrılı yaralar, kalıcı yanma veya gebelikte belirtiler: hızlı başvurun.",
        "Merit'te her gün HIV ve frengi testi, pazar dermatoloji/zührevi, Faisal El Eshreen Caddesi'nde Dr. Ali'yi sorun. Ayrıntılar test sayfasında.",
        "Saygılı, gizli, yargısız bakım."
      ]
    }
  ],
  "symptomTags": [
    "discharge",
    "pain"
  ],
  "readingMinutes": 6,
  "searchKeywords": "vajina vajinal sağlık akıntı kaşıntı vajinoz mantar vajinal duş adet doğum kontrolü"
},

{
  "id": "positive-sexual-health",
  slug: "positive-sexual-health",
  "category": "basics",
  "kicker": "Pozitif cinsel sağlık",
  "title": "Pozitif cinsel sağlık",
  "englishTag": "Positive sexual health",
  "shortLabel": "Pozitif sağlık",
  "icon": "heart-pulse",
  "summary": "Cinsel sağlık; rıza, haz, iletişim, güvenlik ve beden kabulüdür, zorlama ve damga olmadan.",
  "subsections": [
    {
      "title": "Rıza",
      "bullets": [
        "Her adımda özgür, açık, istekli onay; sessizlik onay değildir.",
        "İlişkide veya evlilikte bile her an hayır denebilir, durulabilir."
      ]
    },
    {
      "title": "Haz",
      "bullets": [
        "Haz herkes içindir; orgazm olabilir ya da olmayabilir, başarısızlık değildir.",
        "Ağrı normal değildir: durun, kayganlaştırıcı kullanın, tekrarlarsa yardım alın."
      ]
    },
    {
      "title": "İletişim",
      "bullets": [
        "Sınırları, kondomu, testleri ve korunmayı önceden konuşun.",
        "Kontrol, kıskançlık ve baskı güvensizlik işaretidir."
      ]
    },
    {
      "title": "Beden ve güvenlik",
      "bullets": [
        "Tüm bedenler saygı, haz ve bakımı hak eder.",
        "Kondom, test ve aşılar güvenlik araçlarıdır."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "positive sexual health consent pleasure"
},
{
  "id": "female-genital-mutilation",
  slug: "female-genital-mutilation",
  "category": "basics",
  "kicker": "Beden ve haklar",
  "title": "Kadın genital mutilasyonu",
  "englishTag": "FGM",
  "shortLabel": "FGM",
  "icon": "scale",
  "summary": "Kızların genitalini tıbbi neden olmadan kesmek zararlıdır ve Mısır'da suçtur; sağlık yararı yoktur.",
  "subsections": [
    {
      "title": "Nedir",
      "bullets": [
        "Klitoris ve/veya labiaların kısmen veya tamamen alınması ya da başka yaralanma; DSÖ'nün dört tipi de zararlıdır.",
        "Doktor ve anesteziyle de güvenli veya yasal değildir: zarar kesmenin kendisidir."
      ]
    },
    {
      "title": "Zararlar",
      "bullets": [
        "Ağrı, kanama, enfeksiyon, idrar sorunları, bazen ölüm; uzun vadede kronik ağrı, enfeksiyonlar, adet, cinsel ve doğum sorunları.",
        "Travma, kaygı ve depresyon olabilir; güvenli «küçük» kesik yoktur."
      ]
    },
    {
      "title": "Mitler ve yasa",
      "bullets": [
        "Namusu veya temizliği korumaz, evlilik ya da din şartı değildir.",
        "Mısır'da ebeveyn istese veya doktor yapsa da suçtur; riskteki kızı erken koruyun."
      ]
    },
    {
      "title": "Destek",
      "bullets": [
        "Kesilen kişi suçlu değildir; saygılı tıbbi ve psikolojik bakımı hak eder.",
        "Ağrı, enfeksiyon veya cinsel zorlukta saygılı doktora gidin ya da Merit'e WhatsApp'tan yazın."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "ختان ختان البنات FGM female genital mutilation"
},
{
  "id": "menstrual-cycle-mood",
  slug: "menstrual-cycle-mood",
  "category": "basics",
  "kicker": "Beden ve sağlık",
  "title": "Adet döngüsü ve ruh hali",
  "englishTag": "Period and mood",
  "shortLabel": "Adet ve ruh hali",
  "icon": "activity",
  "summary": "Döngü hormonları ruh halini, enerjiyi, isteği ve ağrıyı etkileyebilir; anlamak normali doktora gidilecekten ayırır.",
  "subsections": [
    {
      "title": "Döngü",
      "bullets": [
        "Genellikle 21–35 gün, kanama iki-yedi gün; farklılık normaldir.",
        "İstek hormonlar, yorgunluk ve stresle değişir; kimse kızdırmamak için seks borçlu değildir."
      ]
    },
    {
      "title": "PMS ve PMDD",
      "bullets": [
        "Premenstrüel sendrom adet öncesi sinirlilik, üzüntü, şişkinlik ve yorgunluk yapar.",
        "Premenstrüel disforik bozukluk daha ağırdır; tanı ve tedaviyi hak eder, alayı değil."
      ]
    },
    {
      "title": "Uyarılar",
      "bullets": [
        "Hayatı durduran ağrı, çok yoğun kanama, bir haftadan uzun, ateş veya ara kanama: doktora gidin.",
        "Şiddetli ağrı endometriozis, miyom veya enfeksiyon olabilir; yoğun kanama kansızlık yapabilir."
      ]
    },
    {
      "title": "Saygı",
      "bullets": [
        "«Adetin mi var?» haklı öfkeyi silmemeli; duygular dinlenmeyi hak eder.",
        "Adet utanç verici veya kirli değildir; saygılı konuşmak bakımı kolaylaştırır."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "دورة شهرية بيريود مزاج PMS PMDD period mood"
},
{
  "id": "beauty-standards",
  slug: "beauty-standards",
  "category": "basics",
  "kicker": "Beden ve imge",
  "title": "Güzellik standartları",
  "englishTag": "Beauty standards",
  "shortLabel": "Güzellik",
  "icon": "info",
  "summary": "Standartlar zaman ve yere göre değişir; kozmetik endüstrisi yetersiz hissetmemizden kazanır.",
  "subsections": [
    {
      "title": "Bir pazar",
      "bullets": [
        "«Güzel» kilo, renk, saç ve yüz özellikleri değişir: moda ve pazardır, doğa değil.",
        "Reklam ve filtreler gerçek yüz veya tıbbi tavsiye değildir."
      ]
    },
    {
      "title": "Cilt, saç, kilo",
      "bullets": [
        "Cilt rengi değer veya temizlik ölçmez; beyazlatıcı kremler tehlikeli olabilir.",
        "Vücut kılı doğaldır; kilo genetik, hormon, uyku ve stresten de etkilenir."
      ]
    },
    {
      "title": "Beden imgesi",
      "bullets": [
        "Ayna, yemek takıntısı veya kendinden nefret psikolojik desteği hak eder.",
        "Yeme bozukluğu, kendini kusturma veya bayılma: erken tıbbi yardım, utanç olmadan."
      ]
    },
    {
      "title": "Kabul",
      "bullets": [
        "Değeriniz ve saygı, haz, bakım haklarınız bir görünüme bağlı değildir.",
        "Makyaj, saç, kıyafet ve sporu reddedilme korkusuyla değil özgürce ve zevkle seçin."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "معايير الجمال صورة الجسم beauty standards body image"
},
{
  "id": "contraception-choices",
  slug: "contraception-choices",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Doğum kontrolü: nasıl seçilir?",
  "englishTag": "contraception-choices",
  "shortLabel": "Doğum kontrolü",
  "icon": "info",
  "summary": "Makale The Sex Talk بالعربي kaynağındandır. Herkese uyan tek yöntem yok; sağlık, düzen ve planlar önemlidir, baskı olmadan.",
  "subsections": [
    {
      "title": "Long-acting methods",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Herkese uyan tek yöntem yok; sağlık, düzen ve planlar önemlidir, baskı olmadan."
      ]
    },
    {
      "title": "Daily and monthly methods",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Herkese uyan tek yöntem yok; sağlık, düzen ve planlar önemlidir, baskı olmadan."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "contraception-choices The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
{
  "id": "gynecologist-visit",
  slug: "gynecologist-visit",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Korkmadan jinekolog ziyareti",
  "englishTag": "gynecologist-visit",
  "shortLabel": "Jinekolog",
  "icon": "info",
  "summary": "Makale The Sex Talk بالعربي kaynağındandır. Bu bir ahlak sınavı değil sağlık hizmetidir: mahremiyet, açıklama ve onay hakkınız var.",
  "subsections": [
    {
      "title": "Before the visit",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Bu bir ahlak sınavı değil sağlık hizmetidir: mahremiyet, açıklama ve onay hakkınız var."
      ]
    },
    {
      "title": "During the exam",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Bu bir ahlak sınavı değil sağlık hizmetidir: mahremiyet, açıklama ve onay hakkınız var."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "gynecologist-visit The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
{
  "id": "child-marriage",
  slug: "child-marriage",
  "category": "basics",
  "kicker": "The Sex Talk بالعربي",
  "title": "Çocuk evliliği neden zararlı?",
  "englishTag": "child-marriage",
  "shortLabel": "Çocuk evliliği",
  "icon": "info",
  "summary": "Makale The Sex Talk بالعربي kaynağındandır. Koruma değildir: eğitim ve çocukluk kesilir, şiddet ve erken gebelik riski artar.",
  "subsections": [
    {
      "title": "Health and mental-health risks",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Koruma değildir: eğitim ve çocukluk kesilir, şiddet ve erken gebelik riski artar."
      ]
    },
    {
      "title": "Consent and rights",
      "bullets": [
        "Makale The Sex Talk بالعربي kaynağındandır. Koruma değildir: eğitim ve çocukluk kesilir, şiddet ve erken gebelik riski artar."
      ]
    }
  ],
  "symptomTags": [
    "asymptomatic"
  ],
  "readingMinutes": 5,
  "searchKeywords": "child-marriage The Sex Talk contraception gynecologist child marriage منع حمل لولب نسا زواج أطفال"
},
];
