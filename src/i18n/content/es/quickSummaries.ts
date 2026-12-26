import type { QuickSummary } from '../../../data/quickSummaries';

export const QUICK_SUMMARIES_ES: Record<string, QuickSummary> = {
  hiv: {
    symptoms:
      'Puede no haber ningún síntoma durante años; unas semanas después de la infección pueden aparecer síntomas parecidos a la gripe, como fiebre, erupción y ganglios inflamados.',
    testing:
      'Un análisis de sangre; el periodo ventana varía según el tipo de prueba: 10 a 33 días para la PCR (NAT), 14 días para la prueba rápida de 4.ª generación, 28 días para la 3.ª generación y 56 días para la 2.ª generación.',
    treatmentLabel: 'Prevención',
    treatment:
      'La PrEP es un medicamento preventivo que se toma antes de una posible exposición por las personas que pueden beneficiarse de él (existen inyecciones de acción prolongada), mientras que la PEP es un tratamiento preventivo de urgencia que se empieza después de una posible exposición, dentro de las 72 horas. La diferencia es el momento: la PrEP antes de la exposición, la PEP después.',
  },
  hav: {
    symptoms:
      'Fatiga, náuseas, dolor abdominal, fiebre, ictericia y orina oscura; la infección suele ser pasajera y mejora en la mayoría de los casos.',
    testing:
      'Un análisis de sangre: las IgM anti-VHA significan una infección reciente o en curso, y los anticuerpos anti-VHA totales sin IgM significan inmunidad por una infección antigua o por la vacunación.',
    treatment:
      'No existe un tratamiento antiviral específico; el tratamiento es sintomático (reposo, hidratación y alimentación), evitando los medicamentos que afectan al hígado como el paracetamol, y el hospital solo es necesario en los casos graves.',
    vaccine:
      'Existe una vacuna eficaz, y la vacunación es uno de los medios de protección más importantes junto con la higiene de manos y las barreras.',
  },
  hbv: {
    symptoms:
      'Muchas personas no tienen ningún síntoma; cuando aparecen, pueden incluir coloración amarilla de los ojos, orina oscura, fatiga, náuseas y dolor abdominal.',
    testing:
      'Un análisis de sangre con marcadores como HBsAg, anti-HBc y anti-HBs para determinar el estado de la infección y de la inmunidad.',
    treatment:
      'Ningún tratamiento específico de la infección aguda; la infección crónica se trata con medicamentos orales como tenofovir o entecavir, y el tratamiento es gratuito en Egipto en los centros del NCCVH.',
    vaccine: 'Una vacuna segura y eficaz, y el principal medio de prevención.',
  },
  hcv: {
    symptoms:
      'La mayoría de las personas no sienten ningún síntoma durante años; cuando aparecen: fatiga, náuseas, dolor abdominal y coloración amarilla de la piel y los ojos.',
    testing:
      'Se empieza por los anticuerpos anti-VHC; si son positivos, una prueba de ARN del VHC muestra si existe una infección activa.',
    treatment:
      'Los tratamientos orales modernos curan más del 95 % de los casos en muchos contextos.',
  },
  mpox: {
    symptoms:
      'Una erupción que empieza en el punto de contacto y luego se convierte en ampollas, con fiebre y ganglios inflamados.',
    testing: 'Un hisopado directo de una ampolla o de la erupción para su análisis en laboratorio.',
    treatment:
      'Ningún antiviral ha demostrado eficacia; el tratamiento es sintomático con un médico especialista, y los casos graves se tratan en el hospital.',
    vaccine: 'Existe una vacuna para algunos grupos de riesgo.',
  },
  syphilis: {
    symptoms:
      'Una úlcera generalmente indolora al principio, y luego una erupción que puede aparecer en las palmas de las manos y las plantas de los pies; la fase latente puede no dar síntomas.',
    testing: 'Análisis de sangre como RPR o VDRL con una prueba de confirmación adecuada.',
    treatment:
      'La penicilina es el tratamiento principal, y la pauta varía según la fase, el embarazo y el estado de salud; es preferible un médico especialista por una posible alergia a la penicilina, en cuyo caso se usa una alternativa.',
  },
  hpv: {
    symptoms:
      'La mayoría de las infecciones no tienen síntomas; pueden aparecer verrugas genitales, y algunos tipos de alto riesgo pueden evolucionar a cánceres.',
    testing:
      'No existe una prueba única aprobada para todos los tipos; las pruebas del cuello uterino se hacen según la edad y las recomendaciones.',
    treatment:
      'Ningún medicamento elimina directamente el virus; las verrugas se tratan con crioterapia, cauterización o medicamentos locales recetados por un médico.',
    vaccine:
      'La vacuna, como Gardasil, protege contra tipos importantes pero no trata una infección existente.',
  },
  herpes: {
    symptoms:
      'Pequeños grupos de ampollas dolorosas que se convierten en úlceras, y los episodios pueden repetirse; muchas personas no tienen síntomas claros.',
    testing:
      'Un hisopado PCR tomado de una úlcera o de una ampolla activa es uno de los medios más importantes para confirmar el diagnóstico.',
    treatment:
      'Los antivirales como el aciclovir o el valaciclovir reducen la duración y la frecuencia de los episodios, pero no eliminan el virus.',
  },
  chlamydia: {
    symptoms:
      'Muchas personas no tienen ningún síntoma; pueden incluir flujo, ardor al orinar y dolor en la parte baja del abdomen, y la infección puede afectar al recto o a la garganta.',
    testing:
      'Un NAAT en el lugar de la exposición; una simple prueba de orina no siempre basta.',
    treatment:
      'Antibióticos elegidos por el médico, con evaluación de las parejas y abstinencia hasta terminar el tratamiento.',
  },
  gonorrhea: {
    symptoms:
      'Flujo y ardor al orinar, y a veces ningún síntoma, sobre todo en la garganta.',
    testing:
      'Un NAAT en el lugar de la exposición; una simple prueba de orina no siempre basta.',
    treatment:
      'El médico lo determina según las recomendaciones más recientes y la resistencia, y también puede ser necesaria una prueba de clamidia.',
  },
  mgen: {
    symptoms:
      'Flujo y ardor o dolor al orinar, y dolor pélvico; muchas infecciones no dan síntomas.',
    testing:
      'Una prueba molecular cuando existe una razón médica, y no se recomienda una prueba al azar.',
    treatment:
      'El médico lo determina por una posible resistencia; no se recomienda el autotratamiento.',
  },
  chancroid: {
    symptoms:
      'Una úlcera genital dolorosa, a veces con una inflamación dolorosa de los ganglios inguinales.',
    testing:
      'Evaluación médica y pruebas; el aspecto de la úlcera por sí solo no permite distinguirla de la sífilis y del herpes.',
    treatment: 'Por favor, visite a un médico especialista.',
  },
  lgv: {
    symptoms:
      'Una pequeña úlcera pasajera, o una inflamación dolorosa de los ganglios, o inflamación, dolor o flujo en el recto.',
    testing: 'Evaluación médica y pruebas especializadas.',
    treatment: 'Por favor, visite a un médico especialista.',
  },
  trich: {
    symptoms:
      'Flujo, picor y ardor al orinar; la mayoría de las personas no tienen ningún síntoma.',
    testing: 'Un examen de laboratorio sobre una muestra o un hisopado (como un NAAT).',
    treatment:
      'Un antiparasitario recetado por el médico, con evaluación de la pareja o las parejas.',
  },
  other: {
    symptoms:
      'Varía según la afección: picor intenso, pequeños bultos o excrecencias cutáneas.',
    testing: 'Evaluación médica.',
    treatment:
      'Una preparación específica o un tratamiento simultáneo de los contactos, según la afección.',
  },
  lookalikes: {
    symptoms:
      'Flujo, picor, ardor al orinar o dolor en la parte baja del abdomen.',
    testing: 'Evaluación médica, y puede ser necesario un análisis de orina.',
    treatment:
      'El médico lo determina según la causa (bacteriana o fúngica).',
  },
};
