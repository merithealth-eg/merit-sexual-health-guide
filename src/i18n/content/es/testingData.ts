import type { WindowPeriodItem } from '../../../data/types';

export const HIV_WINDOW_PERIODS_ES: WindowPeriodItem[] = [
  {
    id: 'nat',
    name: 'Prueba PCR (reacción en cadena de la polimerasa)',
    englishName: 'PCR (NAT)',
    rangeLabel: '10–33 días',
    minDays: 10,
    maxDays: 33,
    description:
      'Busca directamente el material genético del virus en la sangre, y suele ser la más rápida en detectar una infección reciente. Es un tipo de prueba diferente, que no entra en la clasificación por generaciones.',
  },
];

// Periodos ventana según la generación de la prueba — cifras facilitadas por el equipo de la iniciativa, expresadas en días.
export const GENERATION_WINDOWS_ES = [
  {
    id: 'rapid-4th',
    name: 'Prueba rápida de cuarta generación',
    englishName: 'Rapid 4th generation',
    daysLabel: '14 días',
  },
  {
    id: 'gen-3',
    name: 'Prueba de tercera generación',
    englishName: '3rd generation',
    daysLabel: '28 días',
  },
  {
    id: 'gen-2',
    name: 'Prueba de segunda generación',
    englishName: '2nd generation',
    daysLabel: '56 días',
  },
];

export const TESTING_METHODS_ES = [
  {
    id: 'blood',
    title: 'Análisis de sangre',
    description:
      'Se usan generalmente para detectar el VIH, la sífilis y las hepatitis virales (B y C).',
    copyValue: 'VIH / Sífilis (RPR, VDRL) / HBsAg / Anti-VHC',
  },
  {
    id: 'naat',
    title: 'Pruebas NAAT (amplificación de ácidos nucleicos)',
    description:
      'Se realizan en la orina o con hisopado en el lugar de la exposición (genitales, garganta o recto) para la clamidia, la gonorrea y otras infecciones. Una simple prueba de orina no siempre basta si la exposición fue bucal o anal.',
    copyValue: 'NAAT (Chlamydia / Gonorrhea)',
  },
  {
    id: 'swab',
    title: 'Hisopado directo (PCR) de una úlcera activa',
    description:
      'Uno de los medios más importantes para confirmar un diagnóstico de herpes simple (VHS / HSV) cuando hay una úlcera o una ampolla activa; también puede pedirse una prueba similar en caso de mpox.',
    copyValue: 'PCR VHS (hisopo)',
  },
  {
    id: 'retest',
    title: 'Repetición de la prueba tras el periodo ventana',
    description:
      'Una persona puede necesitar repetir la prueba después de que termine el periodo ventana de ese tipo de prueba, porque un resultado negativo temprano no siempre descarta la infección.',
  },
];
