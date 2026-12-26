import type { WindowPeriodItem } from '../../../data/types';

export const HIV_WINDOW_PERIODS_TR: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'PCR testi (polimeraz zincir reaksiyonu)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 gün',
    minDays: 10,
    maxDays: 33,
    description:
      'Virüsün genetik materyalini doğrudan kanda arar ve yeni bir enfeksiyonu genellikle en hızlı saptayan testtir. Nesil sınıflandırmasına girmeyen farklı bir test türüdür.',
  },
];

// Test nesline göre pencere dönemleri — girişim ekibinin verdiği sayılar, gün olarak.
export const GENERATION_WINDOWS_TR = [
  {
    id: 'rapid-4th',
    name: 'Dördüncü nesil hızlı test',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 gün',
  },
  {
    id: 'gen-3',
    name: 'Üçüncü nesil test',
    englishName: '3rd generation',
    daysLabel: '28 gün',
  },
  {
    id: 'gen-2',
    name: 'İkinci nesil test',
    englishName: '2nd generation',
    daysLabel: '56 gün',
  },
];

export const TESTING_METHODS_TR = [
  {
    id: 'blood',
    title: 'Kan testleri',
    description:
      'Genellikle HIV, sifiliz ve viral hepatitleri (B ve C) taramak için kullanılır.',
    copyValue: 'HIV / Sifiliz (RPR, VDRL) / HBsAg / Anti-HCV',
  },
  {
    id: 'naat',
    title: 'NAAT testleri (nükleik asit amplifikasyonu)',
    description:
      'Klamidya, gonore ve diğer enfeksiyonlar için idrarda veya maruz kalınan bölgeden (genital bölge, boğaz veya makat) sürüntüyle yapılır. Oral veya anal maruz kalmada tek başına idrar testi her zaman yeterli olmaz.',
    copyValue: 'NAAT (Chlamydia / Gonorrhea)',
  },
  {
    id: 'swab',
    title: 'Etkin ülserden doğrudan sürüntü (PCR)',
    description:
      'Ülser veya etkin su toplaması varken herpes simpleks (HSV) tanısını doğrulamanın en önemli yollarından biri; mpox durumunda da benzer bir test istenebilir.',
    copyValue: 'HSV PCR (sürüntü)',
  },
  {
    id: 'retest',
    title: 'Pencere döneminden sonra tekrar test',
    description:
      'Bir kişi bu test türünün pencere dönemi bittikten sonra testi tekrarlamak zorunda kalabilir; çünkü erken negatif sonuç enfeksiyonu her zaman dışlamaz.',
  },
];
