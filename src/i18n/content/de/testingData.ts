import type { WindowPeriodItem } from '../../../data/types';

export const HIV_WINDOW_PERIODS_DE: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'PCR-Test (Polymerase-Kettenreaktion)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 Tage',
    minDays: 10,
    maxDays: 33,
    description:
      'Er sucht das Erbgut des Virus direkt im Blut und erkennt eine frische Infektion in der Regel am schnellsten. Es ist eine andere Testart, die nicht zur Einteilung nach Generationen gehört.',
  },
];

// Fensterphasen nach Testgeneration — Zahlen des Initiative-Teams, in Tagen.
export const GENERATION_WINDOWS_DE = [
  {
    id: 'rapid-4th',
    name: 'Schnelltest der vierten Generation',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 Tage',
  },
  {
    id: 'gen-3',
    name: 'Test der dritten Generation',
    englishName: '3rd generation',
    daysLabel: '28 Tage',
  },
  {
    id: 'gen-2',
    name: 'Test der zweiten Generation',
    englishName: '2nd generation',
    daysLabel: '56 Tage',
  },
];

export const TESTING_METHODS_DE = [
  {
    id: 'blood',
    title: 'Blutuntersuchungen',
    description:
      'Sie werden meist zum Nachweis von HIV, Syphilis und Virushepatitiden (B und C) verwendet.',
    copyValue: 'HIV / Syphilis (RPR, VDRL) / HBsAg / Anti-HCV',
  },
  {
    id: 'naat',
    title: 'NAAT-Tests (Nukleinsäure-Amplifikation)',
    description:
      'Sie werden im Urin oder per Abstrich an der Stelle der Exposition (Genitalbereich, Rachen oder Enddarm) auf Chlamydien, Gonorrhoe und andere Infektionen durchgeführt. Ein einfacher Urintest reicht bei oraler oder analer Exposition nicht immer aus.',
    copyValue: 'NAAT (Chlamydia / Gonorrhea)',
  },
  {
    id: 'swab',
    title: 'Direkter Abstrich (PCR) eines aktiven Geschwürs',
    description:
      'Eines der wichtigsten Mittel, um eine Herpes-simplex-Diagnose (HSV) bei einem Geschwür oder einem aktiven Bläschen zu bestätigen; ein ähnlicher Test kann auch bei Mpox angefordert werden.',
    copyValue: 'HSV-PCR (Abstrich)',
  },
  {
    id: 'retest',
    title: 'Nachtest nach der Fensterphase',
    description:
      'Eine Person kann den Test nach dem Ende der Fensterphase dieser Testart wiederholen müssen, weil ein frühes negatives Ergebnis die Infektion nicht immer ausschließt.',
  },
];
