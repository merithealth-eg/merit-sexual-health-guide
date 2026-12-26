import type { WindowPeriodItem } from '../../../data/types';

export const HIV_WINDOW_PERIODS_EN: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'PCR test (polymerase chain reaction)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 days',
    minDays: 10,
    maxDays: 33,
    description:
      'It looks directly for the genetic material of the virus in the blood, and is usually the fastest at detecting a recent infection. It is a different type of test, not part of the generation classification.',
  },
];

// Window periods by test generation — figures provided by the initiative team, written in days.
export const GENERATION_WINDOWS_EN = [
  {
    id: 'rapid-4th',
    name: 'Fourth-generation rapid test',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 days',
  },
  {
    id: 'gen-3',
    name: 'Third-generation test',
    englishName: '3rd generation',
    daysLabel: '28 days',
  },
  {
    id: 'gen-2',
    name: 'Second-generation test',
    englishName: '2nd generation',
    daysLabel: '56 days',
  },
];

export const TESTING_METHODS_EN = [
  {
    id: 'blood',
    title: 'Blood tests',
    description:
      'Usually used to test for HIV, syphilis and viral hepatitis (B and C).',
    copyValue: 'HIV / Syphilis (RPR, VDRL) / HBsAg / Anti-HCV',
  },
  {
    id: 'naat',
    title: 'NAAT tests (nucleic acid amplification)',
    description:
      'Taken from urine or swabs from the site of exposure (genitals, throat or rectum) for chlamydia, gonorrhoea and other infections. A urine test alone is not always enough if the exposure was oral or anal.',
    copyValue: 'NAAT (Chlamydia / Gonorrhea)',
  },
  {
    id: 'swab',
    title: 'A direct swab (PCR) from an active ulcer',
    description:
      'One of the most important ways to confirm a herpes simplex (HSV) diagnosis when an active ulcer or blister is present; a similar test may also be requested in cases of mpox.',
    copyValue: 'HSV PCR Swab',
  },
  {
    id: 'retest',
    title: 'Retesting after the window period',
    description:
      'A person may need to retest after the window period of that test type ends, because an early negative result does not always rule out infection.',
  },
];
