import type { WindowPeriodItem } from '../../../data/types';

export const HIV_WINDOW_PERIODS_FR: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'Test PCR (réaction de polymérisation en chaîne)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 jours',
    minDays: 10,
    maxDays: 33,
    description:
      'Il recherche directement le matériel génétique du virus dans le sang, et c\u2019est généralement le plus rapide à détecter une infection récente. C\u2019est un type de test différent, qui ne relève pas de la classification par générations.',
  },
];

// Périodes fenêtres selon la génération du test — chiffres fournis par l'équipe de l'initiative, exprimés en jours.
export const GENERATION_WINDOWS_FR = [
  {
    id: 'rapid-4th',
    name: 'Test rapide de quatrième génération',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 jours',
  },
  {
    id: 'gen-3',
    name: 'Test de troisième génération',
    englishName: '3rd generation',
    daysLabel: '28 jours',
  },
  {
    id: 'gen-2',
    name: 'Test de deuxième génération',
    englishName: '2nd generation',
    daysLabel: '56 jours',
  },
];

export const TESTING_METHODS_FR = [
  {
    id: 'blood',
    title: 'Analyses de sang',
    description:
      'Généralement utilisées pour dépister le VIH, la syphilis et les hépatites virales (B et C).',
    copyValue: 'VIH / Syphilis (RPR, VDRL) / HBsAg / Anti-VHC',
  },
  {
    id: 'naat',
    title: 'Tests NAAT (amplification des acides nucléiques)',
    description:
      'Réalisés sur les urines ou par écouvillonnage au site de l\u2019exposition (organes génitaux, gorge ou rectum) pour la chlamydia, la gonorrhée et d\u2019autres infections. Un simple test urinaire ne suffit pas toujours si l\u2019exposition était buccale ou anale.',
    copyValue: 'NAAT (Chlamydia / Gonorrhée)',
  },
  {
    id: 'swab',
    title: 'Écouvillonnage direct (PCR) d\u2019un ulcère actif',
    description:
      'L\u2019un des moyens les plus importants de confirmer un diagnostic d\u2019herpès simplex (HSV) en présence d\u2019un ulcère ou d\u2019une vésicule active ; un test similaire peut aussi être demandé en cas de mpox.',
    copyValue: 'PCR HSV (écouvillon)',
  },
  {
    id: 'retest',
    title: 'Recontrôle après la période fenêtre',
    description:
      'Une personne peut avoir besoin de refaire le test après la fin de la période fenêtre de ce type de test, car un résultat négatif précoce n\u2019exclut pas toujours l\u2019infection.',
  },
];
