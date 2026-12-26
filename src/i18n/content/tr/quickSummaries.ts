import type { QuickSummary } from '../../../data/quickSummaries';

export const QUICK_SUMMARIES_TR: Record<string, QuickSummary> = {
  hiv: {
    symptoms:
      'Yıllarca hiç belirti olmayabilir; enfeksiyondan birkaç hafta sonra ateş, döküntü ve şişmiş lenf düğümleri gibi grip benzeri belirtiler görülebilir.',
    testing:
      'Bir kan testi; pencere dönemi test türüne göre değişir: PCR (NAT) için 10 ile 33 gün, 4. nesil hızlı test için 14 gün, 3. nesil için 28 gün ve 2. nesil için 56 gün.',
    treatmentLabel: 'Korunma',
    treatment:
      'PrEP, olası bir maruziyetten önce bundan yararlanabilecek kişilerin aldığı koruyucu ilaçtır (uzun etkili enjeksiyonlar vardır); PEP ise olası maruziyetten sonra 72 saat içinde başlanan acil koruyucu tedavidir. Fark zamanlamadır: PrEP maruziyetten önce, PEP sonra.',
  },
  hav: {
    symptoms:
      'Yorgunluk, bulantı, karın ağrısı, ateş, sarılık ve koyu idrar; enfeksiyon genellikle geçicidir ve çoğu vakada iyileşir.',
    testing:
      'Bir kan testi: anti-HAV IgM yeni veya süregelen enfeksiyon anlamına gelir; IgM olmadan toplam anti-HAV antikorları geçirilmiş enfeksiyon veya aşıya bağlı bağışıklık anlamına gelir.',
    treatment:
      'Özgül antiviral tedavi yoktur; tedavi belirtilere yöneliktir (dinlenme, sıvı ve beslenme), parasetamol gibi karaciğeri etkileyen ilaçlardan kaçınılır ve hastane yalnızca ağır vakalarda gerekir.',
    vaccine:
      'Etkili bir aşı vardır ve aşılanma, el hijyeni ve bariyerlerle birlikte en önemli korunma yollarından biridir.',
  },
  hbv: {
    symptoms:
      'Birçok kişide hiç belirti yoktur; görüldüğünde gözlerde sararma, koyu idrar, yorgunluk, bulantı ve karın ağrısı olabilir.',
    testing:
      'Enfeksiyonun ve bağışıklığın durumunu belirlemek için HBsAg, anti-HBc ve anti-HBs gibi belirteçlerle kan testi.',
    treatment:
      'Akut enfeksiyonun özgül tedavisi yoktur; kronik enfeksiyon tenofovir veya entekavir gibi ağızdan ilaçlarla tedavi edilir ve tedavi Mısır’da NCCVH merkezlerinde ücretsizdir.',
    vaccine: 'Güvenli ve etkili bir aşı ve en önemli korunma yolu.',
  },
  hcv: {
    symptoms:
      'Çoğu kişi yıllarca hiç belirti hissetmez; görüldüğünde: yorgunluk, bulantı, karın ağrısı ve deri ile gözlerde sararma.',
    testing:
      'Anti-HCV antikorlarıyla başlanır; pozitifse HCV RNA testi aktif enfeksiyon olup olmadığını gösterir.',
    treatment:
      'Modern ağızdan tedaviler birçok ortamda vakaların %95’inden fazlasını iyileştirir.',
  },
  mpox: {
    symptoms:
      'Temas noktasında başlayıp su toplamalarına dönüşen bir döküntü; ateş ve şişmiş lenf düğümleriyle birlikte.',
    testing: 'Bir su toplamasından veya döküntüden alınan doğrudan sürüntünün laboratuvarda incelenmesi.',
    treatment:
      'Etkinliği kanıtlanmış bir antiviral yoktur; tedavi bir uzman hekimle belirtilere yöneliktir ve ağır vakalar hastanede tedavi edilir.',
    vaccine: 'Bazı risk grupları için bir aşı vardır.',
  },
  syphilis: {
    symptoms:
      'Başlangıçta genellikle ağrısız bir ülser, sonra avuç içi ve ayak tabanlarında da görülebilen bir döküntü; gizli evre belirtisiz olabilir.',
    testing: 'RPR veya VDRL gibi kan testleri ve uygun bir doğrulama testi.',
    treatment:
      'Pensilin esas tedavidir ve şema evreye, gebeliğe ve sağlık durumuna göre değişir; olası pensilin alerjisi nedeniyle uzman hekim tercih edilir, bu durumda alternatif kullanılır.',
  },
  hpv: {
    symptoms:
      'Enfeksiyonların çoğunda belirti yoktur; genital siğiller çıkabilir ve bazı yüksek riskli tipler kansere dönüşebilir.',
    testing:
      'Tüm tipler için tek bir onaylı test yoktur; rahim ağzı taraması yaşa ve önerilere göre yapılır.',
    treatment:
      'Hiçbir ilaç virüsü doğrudan ortadan kaldırmaz; siğiller kriyoterapi, koterizasyon veya hekimin yazdığı yerel ilaçlarla tedavi edilir.',
    vaccine:
      'Gardasil gibi aşı önemli tiplere karşı korur ama var olan enfeksiyonu tedavi etmez.',
  },
  herpes: {
    symptoms:
      'Ülserlere dönüşen küçük, ağrılı su toplaması grupları ve ataklar yineleyebilir; birçok kişide belirgin belirti yoktur.',
    testing:
      'Bir ülserden veya etkin su toplamasından alınan PCR sürüntüsü tanıyı doğrulamanın en önemli yollarından biridir.',
    treatment:
      'Asiklovir veya valasiklovir gibi antiviraller atakların süresini ve sıklığını azaltır, ancak virüsü ortadan kaldırmaz.',
  },
  chlamydia: {
    symptoms:
      'Birçok kişide hiç belirti yoktur; akıntı, idrar yaparken yanma ve alt karın ağrısı olabilir ve enfeksiyon makatı veya boğazı etkileyebilir.',
    testing:
      'Maruz kalınan bölgede NAAT; tek başına idrar testi her zaman yeterli olmaz.',
    treatment:
      'Hekimin seçtiği antibiyotikler; partnerlerin değerlendirilmesi ve tedavi bitene kadar ilişkiden kaçınma.',
  },
  gonorrhea: {
    symptoms:
      'Akıntı ve idrar yaparken yanma, bazen hiç belirti, özellikle boğazda.',
    testing:
      'Maruz kalınan bölgede NAAT; tek başına idrar testi her zaman yeterli olmaz.',
    treatment:
      'Hekim en yeni önerilere ve dirence göre belirler; ayrıca klamidya testi de gerekebilir.',
  },
  mgen: {
    symptoms:
      'Akıntı ile idrar yaparken yanma veya ağrı, ve pelvik ağrı; enfeksiyonların çoğu belirtisizdir.',
    testing:
      'Tıbbi bir gerekçe olduğunda moleküler test; rastgele test önerilmez.',
    treatment:
      'Olası direnç nedeniyle hekim belirler; kendi kendine tedavi önerilmez.',
  },
  chancroid: {
    symptoms:
      'Ağrılı bir genital ülser, bazen kasık lenf düğümlerinde ağrılı şişlikle.',
    testing:
      'Tıbbi değerlendirme ve testler; yalnızca ülserin görünümü sifiliz ve herpesten ayırmaz.',
    treatment: 'Lütfen bir uzman hekime başvurun.',
  },
  lgv: {
    symptoms:
      'Küçük ve geçici bir ülser, ağrılı lenf düğümü şişliği ya da makatta iltihap, ağrı veya akıntı.',
    testing: 'Tıbbi değerlendirme ve özel testler.',
    treatment: 'Lütfen bir uzman hekime başvurun.',
  },
  trich: {
    symptoms:
      'Akıntı, kaşıntı ve idrar yaparken yanma; kişilerin çoğunda hiç belirti yoktur.',
    testing: 'Bir örnek veya sürüntü üzerinde laboratuvar incelemesi (NAAT gibi).',
    treatment:
      'Hekimin yazdığı antiparaziter ilaç; partner veya partnerlerin değerlendirilmesi.',
  },
  other: {
    symptoms:
      'Duruma göre değişir: şiddetli kaşıntı, küçük kabarcıklar veya deri çıkıntıları.',
    testing: 'Tıbbi değerlendirme.',
    treatment:
      'Duruma göre özel bir ilaç veya temaslıların eşzamanlı tedavisi.',
  },
  lookalikes: {
    symptoms:
      'Akıntı, kaşıntı, idrar yaparken yanma veya alt karın ağrısı.',
    testing: 'Tıbbi değerlendirme; idrar incelemesi gerekebilir.',
    treatment:
      'Hekim nedene göre belirler (bakteriyel veya mantar).',
  },
};
