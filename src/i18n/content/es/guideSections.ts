import type { GuideCategory, GuideSection } from '../../../data/types';
import { oralSectionEs } from './oral';

export const CATEGORY_META_ES: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'Conceptos básicos',
    shortLabel: 'Básicos',
    colorVar: 'var(--cat-basics)',
    description:
      'La introducción, la definición de salud sexual, y la diferencia entre una infección y una enfermedad (ITS / ETS).',
  },
  viral: {
    label: 'Infecciones virales',
    shortLabel: 'Virales',
    colorVar: 'var(--cat-viral)',
    description:
      'VIH, hepatitis A, B y C, mpox, VPH (HPV) y herpes simple.',
  },
  bacterial: {
    label: 'Infecciones bacterianas',
    shortLabel: 'Bacterianas',
    colorVar: 'var(--cat-bacterial)',
    description:
      'Sífilis, clamidia, gonorrea, micoplasma genital, chancro blando y LGV.',
  },
  parasitic: {
    label: 'Infecciones parasitarias y cutáneas',
    shortLabel: 'Parasitarias / cutáneas',
    colorVar: 'var(--cat-parasitic)',
    description: 'Tricomoniasis, piojos del pubis, sarna y molusco contagioso.',
  },
  lookalikes: {
    label: 'Afecciones que se parecen a las infecciones',
    shortLabel: 'Afecciones similares',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'Vaginosis bacteriana, candidiasis e infección urinaria (no necesariamente de transmisión sexual).',
  },
};

export const SYMPTOM_FILTER_CHIPS_ES = [
  { id: 'burning-urine', label: 'Ardor al orinar' },
  { id: 'discharge', label: 'Flujo' },
  { id: 'ulcers-blisters', label: 'Úlceras / ampollas' },
  { id: 'rash', label: 'Erupción cutánea' },
  { id: 'pain', label: 'Dolor' },
  { id: 'asymptomatic', label: 'Sin síntomas' },
] as const;

export const GUIDE_SECTIONS_ES: GuideSection[] = [
  {
    id: 'intro',
    slug: 'intro',
    category: 'basics',
    kicker: 'Acerca de esta guía',
    title: 'Introducción',
    shortLabel: 'Introducción',
    icon: 'file-text',
    summary:
      'Tras recibir preguntas repetidas sobre qué son las infecciones de transmisión sexual, cómo se transmiten y la diferencia entre una infección y una enfermedad, la Iniciativa Merit preparó esta guía en lenguaje sencillo, para que la información de salud sea más fácil de acceder y de entender.',
    paragraphs: [
      'Esta guía busca ofrecer un conocimiento inicial fiable que ayude a quien la lee a entender las infecciones, a reconocer posibles síntomas y a saber cuándo hacen falta pruebas o una opinión médica, sin discurso alarmista ni estigma.',
    ],
    callout: {
      tone: 'note',
      title: 'Nota',
      text: 'Esta guía sirve para educación sanitaria y no sustituye al médico ni a una prueba. Una infección no puede diagnosticarse solo por los síntomas, y no empiece un tratamiento ni antibióticos por su cuenta.',
    },
    readingMinutes: 1,
    searchKeywords: 'introducción iniciativa merit guía última actualización revisión médica',
  },
  {
    id: 'sexual-health',
    slug: 'sexual-health',
    category: 'basics',
    kicker: 'Definición de la Organización Mundial de la Salud',
    title: '¿Qué es la salud sexual?',
    shortLabel: 'Salud sexual',
    icon: 'heart-pulse',
    summary:
      'La Organización Mundial de la Salud define la salud sexual como un estado de bienestar físico, emocional, mental y social relacionado con la sexualidad, y no la simple ausencia de enfermedad o de disfunción.',
    subsections: [
      {
        title: 'Qué significa en la práctica',
        bullets: [
          'Información exacta: ayuda a tomar decisiones informadas.',
          'Respeto y seguridad: sin coacción, violencia ni discriminación.',
          'Atención sanitaria: servicios accesibles que respetan la privacidad.',
          'Prevención: de infecciones y de embarazos no deseados.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'salud sexual definición OMS bienestar físico emocional mental social',
  },
  {
    id: 'sti-std',
    slug: 'sti-std',
    category: 'basics',
    kicker: 'Términos médicos',
    title: '¿Infección o enfermedad?',
    englishTag: 'ITS / ETS',
    shortLabel: '¿Infección o enfermedad?',
    icon: 'scale',
    summary:
      'Una infección de transmisión sexual (ITS): la presencia de un agente infeccioso en el cuerpo, a veces sin ningún síntoma.',
    paragraphs: [
      'Enfermedad de transmisión sexual (ETS): el término se usa generalmente cuando la infección provoca síntomas o complicaciones médicas. El uso médico moderno prefiere el término ITS, porque incluye los casos sin síntomas.',
    ],
    callout: {
      tone: 'info',
      text: 'En esta guía usamos el término «infección de transmisión sexual» para evitar el estigma, y porque describe con más exactitud los casos sin síntomas.',
    },
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'infección enfermedad ITS ETS diferencia terminología estigma',
  },
  {
    id: 'conscription-exemption',
    slug: 'conscription-exemption',
    category: 'basics',
    kicker: 'Derechos y trámites en Egipto',
    title: 'Servicio militar obligatorio para las personas que viven con el VIH',
    englishTag: 'Conscription exemption — Egypt',
    shortLabel: 'Servicio militar y exención',
    icon: 'scale',
    summary:
      'Los trámites para la exención del servicio militar obligatorio para las personas que viven con el VIH en Egipto, paso a paso tal como se exponen en un cartel comunitario de sensibilización, con consejos para proteger tu privacidad durante los exámenes y las pruebas. Los trámites pueden cambiar, así que comprueba los pasos actuales antes de empezar.',
    subsections: [
      {
        title: 'Trámites de exención, paso a paso',
        bullets: [
          'Derivación a una comisión superior y examen por un médico; puedes hablar de tu situación con el médico, protegiendo tu privacidad cuando se muestre el resultado de tu prueba.',
          'Se toma una muestra de sangre para la prueba del virus.',
          'Firma en un registro, y tu documento se sella en rojo.',
          'Examen en todas las demás clínicas.',
          'Entrega del Form 110 y de la tarjeta para la comisión superior de medicina interna, además de dos copias de tu documento de identidad (ambas caras de la tarjeta en el mismo lado).',
          'Recepción de un formulario azul que indica tu estado de salud.',
          'Ir al Kobri El-Qobba Hospital para la prueba.',
          'Recepción de una tarjeta verde de «no apto por motivos médicos» en el reclutamiento; pide que se cambie la frase «incapaz de ganarse la vida» si aparece.',
          'Comprar un formulario médico y rellenarlo.',
        ],
        note: {
          tone: 'info',
          text: 'Estos pasos son los que se exponen en un cartel de sensibilización compartido por personas que viven con el VIH a partir de su propia experiencia; no constituyen asesoramiento jurídico ni garantizan un resultado concreto.',
        },
      },
      {
        title: 'Consejos de privacidad',
        bullets: [
          'No leas el resultado de la prueba en voz alta delante del personal de enfermería.',
          'No necesitas acudir a la autoridad si eres designado como oficial, ya que ya has sido examinado por la comisión superior.',
          'Puedes pedir hablar con el médico en privado cuando se muestre el resultado de tu prueba, para proteger tu privacidad.',
        ],
      },
      {
        title: 'Antes de empezar',
        paragraphs: [
          'Los trámites de reclutamiento y exención pueden cambiar de vez en cuando, y los detalles pueden variar de un lugar a otro. Comprueba los pasos actuales con la autoridad de reclutamiento o una organización de confianza antes de empezar, y si necesitas asesoramiento u orientación, Merit puede ayudarte por WhatsApp.',
        ],
      },
    ],
    symptomTags: [],
    readingMinutes: 3,
    searchKeywords:
      'reclutamiento exención servicio militar Egipto personas que viven con el VIH comisión superior Kobri El-Qobba no apto Form 110 tarjeta verde conscription exemption military Egypt HIV تجنيد إعفاء متعايشين',
  },
  {
    id: 'hiv',
    slug: 'hiv',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Virus de la inmunodeficiencia humana (VIH)',
    englishTag: 'VIH',
    shortLabel: 'VIH',
    icon: 'ribbon',
    isInfection: true,
    summary:
      'El VIH ataca a las células inmunitarias, en particular a las células CD4, y sin tratamiento debilita la capacidad del sistema inmunitario de combatir ciertas infecciones y enfermedades. El sida es una fase tardía de la infección, y no otro nombre del virus.',
    transmitYes: [
      'Relaciones vaginales o anales sin un método de barrera adecuado, cuando el virus está presente a un nivel transmisible.',
      'Compartir agujas, jeringas o material de inyección contaminado con sangre.',
      'De la madre al hijo durante el embarazo, el parto o la lactancia; el riesgo puede reducirse mucho con el seguimiento y el tratamiento.',
      'Transfusión de sangre contaminada, muy rara en los sistemas que controlan la sangre.',
    ],
    transmitNo: [
      'Darse la mano o abrazarse.',
      'Compartir comida, bebidas o el baño.',
      'Las picaduras de insectos.',
      'La saliva normal.',
    ],
    subsections: [
      {
        title: 'Un poco de historia',
        paragraphs: [
          'Muestras conservadas muestran la presencia del VIH en humanos desde al menos finales de los años 1950. El sida se reconoció médicamente en 1981, y el virus se aisló y describió a principios de los años 1980.',
        ],
      },
      {
        title: 'Síntomas posibles',
        paragraphs: [
          'Puede no haber ningún síntoma durante años. Algunas personas desarrollan, unas semanas después de la infección, síntomas parecidos a la gripe, como:',
        ],
        bullets: [
          'Fiebre o escalofríos.',
          'Dolor de garganta.',
          'Erupción cutánea.',
          'Ganglios linfáticos inflamados.',
          'Dolores de cabeza y dolores musculares o articulares.',
          'Sudores nocturnos o fatiga.',
          'A veces úlceras en la boca o en los genitales.',
        ],
        note: {
          tone: 'info',
          text: 'Estos síntomas no son específicos del VIH y no prueban la infección. Solo las pruebas permiten saberlo.',
        },
      },
      {
        title: '¿Cuándo hay que hacerse la prueba?',
        paragraphs: [
          'El periodo ventana es el tiempo entre la exposición y el momento en que una prueba concreta puede detectar la infección. No es un periodo fijo de 72 horas, y varía según el tipo de prueba:',
        ],
        bullets: [
          'Prueba PCR (NAT): generalmente de 10 a 33 días.',
          'Prueba rápida de cuarta generación: 14 días.',
          'Prueba de tercera generación: 28 días.',
          'Prueba de segunda generación: 56 días.',
        ],
        note: {
          tone: 'note',
          text: 'La ventana varía según el tipo de prueba y la muestra, y un resultado negativo antes de que termine la ventana no es definitivo; repite la prueba cuando haya pasado el periodo adecuado para ese test, y sigue el calendario de repetición que indique tu profesional sanitario, según la fecha de la exposición y el tipo de prueba.',
        },
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'Esta guía no detalla el tratamiento farmacológico del VIH; indica que un tratamiento regular puede reducir la carga viral a un nivel indetectable (I=I).',
        ],
        note: {
          tone: 'note',
          text: 'La elección del tratamiento y su seguimiento se hacen con un profesional sanitario.',
        },
      },
      {
        title: 'Prevención: PrEP, PEP y el principio I=I',
        bullets: [
          'PrEP: medicamentos preventivos que toman antes de una posible exposición al VIH las personas que pueden beneficiarse de ellos. Existen pautas diarias, y pautas que dependen del medicamento, del tipo de exposición y de las recomendaciones. La pauta 2-1-1 no sirve para todas las personas ni para todos los tipos de exposición, y no debe usarse sin indicación de un especialista.',
          'PEP: un tratamiento preventivo de urgencia tras una posible exposición. Hay que consultar de inmediato y empezar el tratamiento lo antes posible; según las recomendaciones, el inicio no debe superar las 72 horas tras la exposición, y la pauta suele durar 28 días.',
          'PrEP inyectable de acción prolongada: una forma se administra cada dos meses (cabotegravir), y otra en dos inyecciones al año (lenacapavir); la OMS recomienda ambas como opciones adicionales de prevención preexposición. Su disponibilidad en Egipto es limitada o incierta a día de hoy; pregunta a tu médico o al programa del Ministerio de Salud qué hay realmente disponible.',
          'I=I: un tratamiento regular en una persona que vive con el VIH puede reducir la carga viral a un nivel indetectable; mientras se mantiene la indetectabilidad, el virus no se transmite sexualmente.',
        ],
      },
      {
        title: 'Pensión por discapacidad y apoyo social',
        paragraphs: [
          'Si tu estado de salud significa que no hay ningún trabajo adecuado para ti, los procedimientos compartidos por la comunidad en Egipto describen dos vías de apoyo económico. Es información general, no asesoramiento jurídico.',
        ],
        bullets: [
          'Si tienes un expediente de seguro: acude al distrito de seguros que guarda el expediente de la persona asegurada y presenta una solicitud para ser presentado ante la comisión de cinco miembros, adjuntando un informe de un hospital de enfermedades febriles que indique la infección por el VIH.',
          'Si no tienes un expediente de seguro, o recibes una pensión como beneficiario de un progenitor fallecido: puedes solicitar la pensión Takaful wa Karama para personas con enfermedades crónicas a través de la unidad social de tu lugar de residencia, con copias de un documento nacional de identidad válido, un informe de un hospital de enfermedades febriles que indique la infección por el VIH, y los datos de la solicitud del programa sobre la situación social de la familia. La familia o la persona debe estar por debajo del umbral de pobreza y no tener ingresos mensuales fijos, pensión del seguro ni ayuda mensual de la seguridad social.',
        ],
        note: {
          tone: 'note',
          text: 'Los procedimientos y las condiciones pueden cambiar, así que comprueba los pasos y documentos actuales con el distrito de seguros o la unidad social antes de solicitarla. Merit puede asesorarte y orientarte en la dirección adecuada por WhatsApp.',
        },
      },
    ],
    callout: {
      tone: 'urgent',
      title: '¿Exposición posible en las últimas 72 horas?',
      text: 'Ve ahora al centro médico más cercano que pueda evaluar si necesitas una PEP, sin esperar a que aparezcan síntomas ni a un resultado de prueba, y escríbenos al mismo tiempo por WhatsApp al 01155890128, porque Merit ofrece la PEP de forma gratuita y cada hora cuenta.',
    },
    testNameCopy: [
      { label: 'Prueba de ácido nucleico', value: 'VIH NAT' },
      { label: 'Prueba de antígeno/anticuerpo de laboratorio', value: 'VIH Ag/Ab (4.ª gen.)' },
    ],
    sourceIds: ['aidsmap-hiv-testing', 'aidsmap-pep', 'aidsmap-prep', 'aidsmap-uu', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'VIH virus inmunodeficiencia humana sida inmunidad CD4 fiebre erupción ganglios sudores nocturnos pérdida de peso PrEP PEP 2-1-1 I=I ventana 10 33 14 28 56 NAT PCR prueba rápida pensión por discapacidad Takaful wa Karama apoyo social',
  },
  {
    id: 'hav',
    slug: 'hav',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Hepatitis A',
    englishTag: 'VHA',
    shortLabel: 'Hepatitis A',
    icon: 'activity',
    isInfection: true,
    summary:
      'Una infección viral del hígado que se transmite por vía fecal-oral, en particular en ciertas prácticas sexuales (como el contacto bucal-anal) o por el consumo de alimentos o agua contaminados por el virus.',
    subsections: [
      {
        title: 'Síntomas posibles',
        paragraphs: [
          'Algunas personas no tienen ningún síntoma, o bien pueden aparecer síntomas:',
        ],
        bullets: [
          'Fatiga y debilidad general.',
          'Náuseas, vómitos o pérdida de apetito.',
          'Dolor o molestia abdominal.',
          'Fiebre.',
          'Orina oscura o coloración amarilla de la piel y los ojos (ictericia).',
        ],
      },
      {
        title: 'Pruebas',
        paragraphs: [
          'La hepatitis A no puede distinguirse de otras hepatitis virales solo por los síntomas, y el diagnóstico requiere un análisis de sangre.',
        ],
        bullets: [
          'IgM anti-VHA: su presencia en la sangre indica una infección reciente o en curso.',
          'Anti-VHA total: su presencia sin IgM anti-VHA indica inmunidad por una infección antigua o por la vacunación, y no una infección en curso.',
          'La vacuna se recomienda a las personas con mayor riesgo: hombres que tienen sexo con hombres, personas que usan drogas, personas con enfermedad hepática crónica o VIH, viajeros a zonas donde circula el virus y convivientes de una persona infectada. Dos dosis en 6 meses.',
        ],
        note: {
          tone: 'note',
          text: 'El médico también puede pedir enzimas hepáticas y bilirrubina, y en algunos casos una prueba PCR del virus; el resultado se interpreta junto con el historial de exposición y los síntomas.',
        },
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'No existe un tratamiento antiviral específico para la hepatitis A; el tratamiento es sintomático: reposo, aporte suficiente de líquidos y alimentación equilibrada.',
        ],
        bullets: [
          'Evitar medicamentos innecesarios que puedan afectar al hígado, incluido el paracetamol (acetaminofén); un hígado inflamado lo procesa de otra manera, así que solo debe usarse con indicación médica.',
          'La curación puede tardar semanas o meses; la mayoría de las personas se curan por completo y adquieren inmunidad de por vida.',
          'La hospitalización solo es necesaria en caso de enfermedad grave o de insuficiencia hepática aguda.',
        ],
        note: {
          tone: 'note',
          text: 'Los contactos pueden necesitar una prevención tras la exposición (vacuna y/o inmunoglobulinas) administrada en las dos semanas siguientes a la exposición; conviene hablarlo con un profesional sanitario.',
        },
      },
      {
        title: 'Prevención',
        paragraphs: [
          'Una vacuna eficaz protege contra la hepatitis A. La vacunación, un buen lavado de manos y el uso de barreras adecuadas están entre los medios de protección más importantes.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Prueba de la hepatitis A', value: 'Anti-VHA IgM / Total' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis A VHA virus fecal-oral ictericia orina oscura náuseas vacuna',
  },
  {
    id: 'hbv',
    slug: 'hbv',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Hepatitis B',
    englishTag: 'VHB',
    shortLabel: 'Hepatitis B',
    icon: 'activity',
    isInfection: true,
    summary:
      'Un virus que infecta el hígado; la infección puede ser aguda o crónica. Se transmite por la sangre, el semen y algunos líquidos corporales, en particular en las relaciones sexuales, y también puede pasar de la madre al hijo en el parto.',
    subsections: [
      {
        title: 'Síntomas posibles',
        paragraphs: [
          'Muchas personas infectadas, tanto en fase aguda como en fase crónica, no tienen ningún síntoma. Si aparecen síntomas agudos, pueden incluir:',
        ],
        bullets: [
          'Coloración amarilla de la piel o del blanco de los ojos (ictericia).',
          'Orina oscura y heces de color claro.',
          'Fatiga intensa y debilidad general.',
          'Pérdida de apetito.',
          'Náuseas o vómitos.',
          'Dolor o molestia abdominal, sobre todo en la parte alta derecha.',
          'Fiebre y dolores articulares.',
        ],
      },
      {
        title: 'Pruebas y vacunación',
        paragraphs: [
          'El diagnóstico se basa en un análisis de sangre adecuado, y el médico puede pedir marcadores como HBsAg, anti-HBc y anti-HBs para determinar el estado de la infección y de la inmunidad.',
          'La ausencia de síntomas no impide la transmisión del virus; por eso son importantes las pruebas y la vacunación.',
        ],
        bullets: [
          'La vacuna está disponible para adultos: 3 dosis en 6 meses (0, 1 y 6) con la mayoría de las vacunas, y algunas solo necesitan dos dosis; sigue el esquema de tu médico.',
          'Una embarazada necesita una prueba de HBsAg, y el bebé de una madre portadora del virus recibe la vacuna junto con inmunoglobulina en las primeras horas tras el nacimiento.',
          'Una pareja no vacunada expuesta sexualmente a una persona infectada necesita vacunación rápida y, a veces, inmunoglobulina, según la valoración médica.',
          'La incubación dura de media 90 días (60 a 150), así que una prueba muy temprana puede no mostrar la infección; el médico decide cuándo repetirla.',
        ],
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'No existe un tratamiento específico para la hepatitis B aguda. La infección crónica puede tratarse con antivirales orales, como tenofovir o entecavir, y el médico decide su necesidad y su duración.',
        ],
        bullets: [
          'La mayoría de las personas que empiezan un tratamiento de la infección crónica lo siguen de por vida.',
          'Las recomendaciones de la OMS de 2024 ampliaron las indicaciones de tratamiento; las estimaciones sugieren que más de la mitad de las personas con infección crónica podrían cumplir criterios de tratamiento.',
          'En Egipto, el tratamiento de la hepatitis B se ofrece gratis en los centros del Comité Nacional para el Control de las Hepatitis Virales (NCCVH), sin participación económica del paciente.',
        ],
        note: {
          tone: 'note',
          text: 'El tratamiento generalmente no elimina el virus, pero reduce el daño hepático y sus complicaciones; no se empieza ni se interrumpe sin seguimiento médico.',
        },
      },
    ],
    callout: {
      tone: 'safe',
      title: 'La prevención esencial: la vacunación',
      text: 'Una vacuna segura y eficaz protege contra la hepatitis B; es el principal medio de prevención, junto con no compartir agujas ni material contaminado y el uso de métodos de protección.',
    },
    testNameCopy: [{ label: 'Perfil de marcadores de la hepatitis B', value: 'HBsAg / anti-HBc / anti-HBs' }],
    sourceIds: ['cdc-hbv-symptoms', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis B VHB síntomas ictericia orina oscura heces claras náuseas vómitos dolor abdominal fatiga articulaciones fiebre vacuna HBsAg anti-HBc anti-HBs',
  },
  {
    id: 'hcv',
    slug: 'hcv',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Hepatitis C',
    englishTag: 'VHC',
    shortLabel: 'Hepatitis C',
    icon: 'activity',
    isInfection: true,
    summary:
      'Un virus que infecta el hígado y se transmite principalmente por sangre contaminada, como compartir material de inyección o instrumentos cortantes no estériles. La transmisión sexual es posible pero menos frecuente que en la hepatitis B.',
    subsections: [
      {
        title: 'Síntomas posibles',
        paragraphs: [
          'La mayoría de las personas no sienten ningún síntoma durante años. Cuando aparecen síntomas agudos, pueden incluir:',
        ],
        bullets: [
          'Fatiga o debilidad general.',
          'Pérdida de apetito, náuseas o vómitos.',
          'Dolor abdominal.',
          'Fiebre o dolores articulares.',
          'Orina oscura o heces de color claro.',
          'Coloración amarilla de la piel y los ojos.',
        ],
      },
      {
        title: 'Pruebas, tratamiento y prevención',
        paragraphs: [
          'Las pruebas suelen empezar con los anticuerpos anti-VHC; si son positivos, se usa una prueba de ARN del VHC para saber si hay una infección activa.',
          'Los tratamientos orales modernos curan más del 95 % de los casos en muchos contextos. Todavía no existe una vacuna aprobada contra la hepatitis C; la prevención consiste en evitar compartir material de inyección e instrumentos contaminados con sangre.',
        ],
        bullets: [
          'Periodo ventana: el ARN del VHC aparece alrededor de 1 a 2 semanas después de la exposición, mientras que los anticuerpos anti-VHC pueden tardar de 8 a 11 semanas; un negativo temprano no descarta la infección.',
          'En Egipto, la campaña "100 millones de Seha" amplió las pruebas y el tratamiento gratuitos de la hepatitis C, y la Organización Mundial de la Salud validó a Egipto como el primer país en alcanzar el "nivel oro" en el camino hacia la eliminación del virus (2023).',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Una nota sobre la transmisión sexual',
      text: 'La probabilidad de transmisión sexual de la hepatitis C aumenta con las prácticas que implican exposición a sangre (como heridas, sangrados o ciertas otras infecciones).',
    },
    testNameCopy: [
      { label: 'Prueba de anticuerpos', value: 'Anti-VHC' },
      { label: 'Confirmación de una infección activa', value: 'ARN del VHC' },
    ],
    sourceIds: ['who-hcv', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis C VHC síntomas fatiga náuseas dolor abdominal orina oscura heces claras ictericia sangre agujas compartidas Anti-VHC ARN VHC',
  },
  {
    id: 'mpox',
    slug: 'mpox',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Mpox (viruela del mono)',
    englishTag: 'Mpox',
    shortLabel: 'Mpox',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Una infección viral que se transmite por contacto cutáneo íntimo directo con la erupción, las ampollas o los líquidos de una persona infectada, incluso durante las relaciones sexuales.',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'Erupción cutánea, ampollas o úlceras (pueden aparecer alrededor de los genitales, el ano, la cara, las manos o el tórax).',
          'Fiebre (temperatura alta).',
          'Ganglios linfáticos inflamados.',
          'A veces dolores de cabeza, dolores musculares y fatiga.',
        ],
      },
      {
        title: 'Pruebas y prevención',
        paragraphs: [
          'El diagnóstico se hace generalmente con un hisopado directo de una ampolla o de la erupción para su análisis en laboratorio. Existe una vacuna contra el mpox para algunos grupos de riesgo.',
        ],
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'Todavía no existe un tratamiento antiviral de eficacia probada contra el mpox; el tratamiento esencial es sintomático: controlar el dolor y la fiebre, asegurar una alimentación y un aporte de líquidos suficientes, cuidar la piel, prevenir una infección bacteriana secundaria y tratar cualquier infección asociada.',
        ],
        bullets: [
          'Se pueden usar analgésicos y antipiréticos como el paracetamol o el ibuprofeno si es necesario, salvo que haya hepatitis o una enfermedad hepática, en cuyo caso hay que seguir las indicaciones del médico.',
          'Algunos antivirales han obtenido autorizaciones de uso de emergencia en algunos países y se evalúan en estudios; se usan en los casos graves o de alto riesgo bajo supervisión médica.',
          'Los casos graves, como una afectación del ojo, del cerebro o del corazón, o una erupción extensa o creciente, o una inmunidad muy debilitada o un VIH avanzado, requieren atención hospitalaria.',
          'La vacunación reduce el riesgo de infección antes de la exposición, y puede administrarse a los contactos tras la exposición en los primeros días (hasta 14 días si no hay síntomas).',
        ],
        note: {
          tone: 'note',
          text: 'Es preferible consultar a un médico especialista para el diagnóstico y el seguimiento del tratamiento, sobre todo en caso de erupción extensa, dolor intenso o signos de infección bacteriana.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Evita el contacto cutáneo directo con cualquier erupción o ampolla inexplicada, y consulta a un profesional sanitario para una evaluación.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 2,
    searchKeywords: 'mpox viruela del mono erupción ampollas fiebre ganglios vacuna contacto cutáneo',
  },
  {
    id: 'syphilis',
    slug: 'syphilis',
    category: 'bacterial',
    kicker: 'Infección bacteriana',
    title: 'Sífilis',
    englishTag: 'Syphilis',
    shortLabel: 'Sífilis',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una infección bacteriana causada por Treponema pallidum. Se transmite sobre todo por contacto directo con un chancro sifilítico durante relaciones vaginales, anales o bucales, y puede pasar de la madre al feto durante el embarazo.',
    subsections: [
      {
        title: 'Fases y síntomas',
        bullets: [
          'Fase primaria: una úlcera generalmente indolora y relativamente indurada en el punto de entrada de la bacteria, que puede estar en los genitales, el ano o la boca. La úlcera puede desaparecer sola, lo que no significa curación.',
          'Fase secundaria: una erupción que puede aparecer en las palmas de las manos y las plantas de los pies, a veces acompañada de ganglios inflamados, fiebre, dolor de garganta, fatiga o caída del cabello en placas.',
          'Fase latente: ningún síntoma visible, pero las pruebas siguen indicando la infección.',
          'Fase tardía: puede aparecer años después sin tratamiento, y afectar al corazón, a los vasos sanguíneos o al sistema nervioso.',
        ],
      },
      {
        title: 'Diagnóstico y tratamiento',
        paragraphs: [
          'El diagnóstico se basa generalmente en análisis de sangre como RPR o VDRL, junto con una prueba de confirmación adecuada; el médico determina la fase y el tratamiento. La penicilina es el tratamiento principal, y la pauta varía según la fase, el embarazo y el estado de salud. La infección es curable, pero el daño ocurrido antes del tratamiento puede no revertir del todo.',
          'El tratamiento y el seguimiento se hacen preferiblemente con un médico especialista, porque es posible una alergia a la penicilina; en ese caso, el médico prescribe una alternativa adecuada.',
        ],
        bullets: [
          'En el embarazo, la penicilina es el único tratamiento con eficacia demostrada; si hay alergia a la penicilina se realiza desensibilización en el hospital y después se administra penicilina. No se sustituye por otro fármaco en el embarazo.',
          'En la sífilis primaria, la prueba de sangre puede ser negativa en los primeros días de la úlcera; si la úlcera es sospechosa y la prueba negativa, el médico repite la prueba o se apoya en la exploración clínica.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Aviso importante: ojos, oídos y nervios',
      text: 'La sífilis puede afectar al ojo, al oído o al sistema nervioso en cualquier fase, y provocar un cambio súbito de la vista o del oído, un dolor de cabeza intenso o síntomas neurológicos — estas situaciones exigen una evaluación médica inmediata.',
    },
    testNameCopy: [{ label: 'Prueba de la sífilis', value: 'RPR / VDRL' }],
    sourceIds: ['who-syphilis'],
    symptomTags: ['ulcers-blisters', 'rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'sífilis Treponema úlcera indolora erupción palmas plantas ganglios fase latente nervios ojo oído RPR VDRL penicilina',
  },
  {
    id: 'hpv',
    slug: 'hpv',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Virus del papiloma humano (VPH)',
    englishTag: 'HPV',
    shortLabel: 'VPH (HPV)',
    icon: 'dna',
    isInfection: true,
    summary:
      'Un grupo amplio de virus, algunos de cuyos tipos se transmiten por contacto sexual y cutáneo íntimo. La mayoría de las infecciones no provocan ningún síntoma y desaparecen o se vuelven indetectables por sí solas en un plazo máximo de dos años en la mayoría de los casos.',
    subsections: [
      {
        title: 'Síntomas y signos',
        bullets: [
          'La mayoría de las infecciones no tienen síntomas ni signos visibles.',
          'Pueden aparecer verrugas genitales pequeñas, aisladas o múltiples, planas o en relieve, a veces en forma de coliflor.',
          'Las verrugas pueden estar alrededor de los genitales o del ano, y a veces en la boca o la garganta.',
          'Otros tipos de alto riesgo pueden provocar cambios celulares que pueden evolucionar a cánceres, como el cáncer de cuello uterino, el cáncer anal y algunos cánceres de boca y garganta; estos cambios a menudo no dan ningún síntoma temprano.',
        ],
        note: {
          tone: 'safe',
          text: 'Tener verrugas genitales no significa necesariamente tener un tipo de alto riesgo cancerígeno; los tipos que causan verrugas son generalmente distintos de los tipos de alto riesgo.',
        },
      },
      {
        title: 'Tratamiento y prevención',
        paragraphs: [
          'Ningún medicamento elimina directamente el virus. Las verrugas pueden tratarse con crioterapia, cauterización o medicamentos locales recetados por un médico, y pueden reaparecer después del tratamiento. La vacuna, como Gardasil, protege contra tipos importantes del VPH (HPV) pero no trata una infección existente. No existe una prueba única aprobada que detecte todos los tipos de VPH (HPV) en todas las personas; las pruebas del cuello uterino se hacen según la edad y las recomendaciones locales.',
        ],
        bullets: [
          'Se recomienda el cribado cervical regular de los 21 a los 65 años: citología cada 3 años o prueba de VPH cada 5 años, según la recomendación local.',
          'La vacuna se recomienda para niñas y niños a los 11-12 años, puede empezar a los 9 y está disponible hasta los 26 para quienes no la recibieron antes; a partir de 26 se decide con el médico.',
        ],
      },
    ],
    sourceIds: ['aidsmap-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'VPH HPV papiloma humano verrugas genitales coliflor vacuna Gardasil cáncer de cuello uterino',
  },
  {
    id: 'herpes',
    slug: 'herpes',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Herpes simple',
    englishTag: 'VHS-1 / VHS-2 (HSV)',
    shortLabel: 'Herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Un virus común con dos tipos principales: el VHS-1 (HSV-1) se relaciona sobre todo con el herpes bucal y el VHS-2 (HSV-2) con el herpes genital, pero uno u otro puede infectar la boca o los genitales. El virus permanece latente en los nervios y puede reactivarse. Para el herpes genital en concreto, consulta el artículo separado de la guía «Herpes genital».',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'Pequeños grupos de ampollas dolorosas alrededor de la boca, los genitales o el ano.',
          'Las ampollas se convierten en úlceras superficiales y luego curan.',
          'Picor, hormigueo o ardor antes de que aparezcan las úlceras.',
          'Dolor al orinar si las lesiones están cerca del meato urinario.',
          'En el primer episodio puede haber fiebre, dolores musculares, dolores de cabeza y ganglios inflamados.',
          'Los episodios pueden repetirse, y suelen volverse más cortos o menos graves con el tiempo.',
        ],
        note: {
          tone: 'info',
          text: 'Muchas personas no tienen síntomas claros, y el virus puede transmitirse incluso sin úlceras visibles, aunque el riesgo de transmisión es mayor durante un episodio.',
        },
      },
      {
        title: 'Diagnóstico, tratamiento y prevención',
        paragraphs: [
          'Un hisopado PCR tomado directamente de una úlcera o de una ampolla activa es uno de los medios más importantes para confirmar un diagnóstico de herpes.',
          'Los antivirales como el aciclovir o el valaciclovir pueden reducir la duración y la frecuencia de los episodios y el riesgo de transmisión, pero no eliminan el virus. Evita el contacto sexual o bucal cuando haya lesiones o síntomas previos, y usa métodos de barrera sabiendo que no cubren toda la piel que puede portar el virus.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hisopado de herpes en una úlcera activa', value: 'PCR VHS (hisopo)' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes VHS HSV herpes simple bucal genital úlceras ampollas dolor picor ardor fiebre ganglios PCR aciclovir valaciclovir',
  },
  {
    id: 'genital-herpes',
    slug: 'genital-herpes',
    category: 'viral',
    kicker: 'Infección viral',
    title: 'Herpes genital',
    englishTag: 'VHS-1 / VHS-2 genital (HSV)',
    shortLabel: 'Herpes genital',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Una infección viral común de los genitales, el ano y la piel de alrededor, causada por los virus del herpes simple VHS-1 y VHS-2; uno u otro tipo puede causar herpes genital. El virus permanece latente en los nervios y los brotes pueden repetirse de vez en cuando, y muchas personas no tienen síntomas claros. Para el herpes en general, y el herpes bucal en particular, consulta el artículo separado de la guía «Herpes simple».',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'Pequeños grupos de ampollas dolorosas en los genitales, el ano, las nalgas o la parte superior de los muslos, que se convierten en úlceras superficiales y luego curan.',
          'Picor, hormigueo, ardor o dolor en la zona antes de que aparezcan las ampollas; estos síntomas previos suelen preceder a un brote.',
          'Dolor o ardor al orinar si las lesiones están cerca del meato urinario, y a veces flujo inusual.',
          'En el primer episodio los síntomas pueden ser más graves: fiebre, dolores de cabeza, dolores musculares y ganglios dolorosos e inflamados en la ingle.',
          'Los brotes recurrentes suelen ser más cortos y leves que el primer episodio, y pueden atenuarse con el tiempo.',
        ],
        note: {
          tone: 'info',
          text: 'Muchas personas nunca tienen síntomas claros, o son demasiado leves para notarlos, y el virus puede transmitirse incluso sin lesiones visibles, aunque el riesgo de transmisión es mayor durante un brote.',
        },
      },
      {
        title: 'Diagnóstico y prevención',
        paragraphs: [
          'Un hisopado PCR tomado directamente de una ampolla o lesión activa es uno de los medios más importantes para confirmar el herpes genital e identificar su tipo, así que busca atención pronto durante un brote. Los análisis de sangre no suelen usarse de forma rutinaria, y una revisión rutinaria de infecciones de transmisión sexual puede no incluir el herpes si no mencionas síntomas.',
          'Evita el sexo vaginal, anal y oral durante los síntomas previos y las lesiones hasta que hayan curado por completo. Los condones reducen el riesgo de transmisión pero no lo eliminan, porque no cubren toda la piel que puede portar el virus.',
        ],
      },
      {
        title: 'La infección',
        paragraphs: [
          'El herpes genital se transmite por contacto con la piel o las mucosas que portan el virus, durante el sexo vaginal, anal u oral; el herpes bucal de una pareja puede pasar a los genitales durante el sexo oral, y lo contrario también es posible. El virus puede desprenderse de la piel sin lesiones visibles y transmitirse sin que ninguna de las dos personas lo sepa, pero el riesgo de transmisión es mucho mayor durante un brote o cuando antes se siente hormigueo y ardor.',
        ],
        bullets: [
          'Muchas personas nunca tienen síntomas; en algunas, el primer brote aparece a los pocos días de la infección, y en otras, el primer brote perceptible llega años después, así que por lo general no se puede determinar el momento ni la fuente de la infección, y un brote no significa necesariamente una infección reciente ni una infidelidad de la pareja.',
          'El virus permanece latente en los nervios de por vida y puede reactivarse de vez en cuando; el herpes genital por VHS-2 suele repetirse con más frecuencia que el herpes genital por VHS-1.',
          'La enfermedad puede ser más grave con la inmunidad debilitada, con lesiones extendidas, de curación lenta o que se propagan. El virus puede pasar a un recién nacido durante el parto, sobre todo con una primera infección cercana al parto o lesiones activas, y esto puede ser peligroso para el bebé.',
          'Busca atención rápidamente ante las primeras ampollas o lesiones dolorosas para que se pueda tomar un hisopado mientras están activas, y dile al médico si estás embarazada o tienes la inmunidad debilitada.',
        ],
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'Ningún tratamiento elimina el virus para siempre, pero los medicamentos antivirales como el aciclovir o el valaciclovir ayudan a controlar los brotes. Pueden tomarse al inicio de cada brote para acortarlo y reducir su gravedad, o a diario como terapia supresora cuando los brotes son frecuentes o graves, o para reducir la probabilidad de transmitir el virus a una pareja.',
        ],
        bullets: [
          'Empieza el tratamiento ante el primer hormigueo, ardor o aparición de ampollas, según el plan del médico; cuanto antes empiece, más ayuda. No esperes si es un primer brote o un brote grave, o con inmunidad debilitada o embarazo.',
          'Los analgésicos, la ropa holgada, una higiene suave y beber suficientes líquidos ayudan, y verter agua sobre la zona al orinar puede reducir el dolor de las lesiones. No revientes las ampollas, lávate las manos después de tocar la zona y no te toques los ojos.',
          'Evita el sexo oral, vaginal y anal durante los síntomas previos y las lesiones hasta que hayan curado por completo; los condones reducen el riesgo pero no lo eliminan.',
          'Cuéntaselo a tu pareja para que sepa a qué estar atenta y pueda buscar atención si aparecen síntomas; una pareja sin síntomas por lo general no necesita tratamiento preventivo rutinario, y la terapia supresora diaria puede comentarse si la pareja no está infectada o la ansiedad por la transmisión es alta.',
        ],
      },
      {
        title: 'Después de la infección',
        paragraphs: [
          'El herpes genital es muy común y manejable, y no disminuye tu valor ni significa que tu vida sexual haya terminado. Contárselo a una pareja antes del sexo genera confianza y les permite tomar decisiones compartidas sobre prevención y tratamiento.',
        ],
        bullets: [
          'Los brotes suelen volverse menos frecuentes o más leves con el tiempo. Algunas personas notan desencadenantes como enfermedad, cansancio, estrés, fricción o menstruación; notarlos ayuda a planificar y no es motivo para culparte.',
          'Si los brotes son frecuentes, graves o afectan tu vida emocional o sexual, comenta la terapia supresora diaria con un médico y revísala de vez en cuando.',
          'Cuéntale a quien lleva tu embarazo los antecedentes de herpes genital aunque fueran hace mucho, y contáctale de inmediato si ocurre un primer brote durante el embarazo o aparecen síntomas cerca del parto, para que el tratamiento y el parto puedan planificarse si hace falta.',
          'Busca atención urgente si no puedes orinar, o con dolor o enrojecimiento en los ojos, sensibilidad a la luz o un cambio en la visión, dolor de cabeza grave, rigidez en el cuello o confusión, lesiones que se propagan o no curan, o cualquier ampolla o fiebre en un recién nacido.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hisopado de herpes en una lesión genital activa', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'herpes genital VHS-2 VHS-1 HSV úlceras genitales ampollas dolor picor ardor hormigueo brote recurrente PCR aciclovir valaciclovir pareja embarazo recién nacido',
  },
  {
    id: 'chlamydia',
    slug: 'chlamydia',
    category: 'bacterial',
    kicker: 'Infección bacteriana',
    title: 'Clamidia',
    englishTag: 'Chlamydia',
    shortLabel: 'Clamidia',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una infección bacteriana causada por Chlamydia trachomatis, que puede afectar al cuello uterino, la uretra, el recto o la garganta. Muchas personas no tienen ningún síntoma.',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'En la mujer: flujo vaginal inusual, ardor al orinar, sangrado entre reglas o después de las relaciones, dolor en la parte baja del abdomen o dolor durante las relaciones.',
          'En el hombre: flujo por el pene, ardor al orinar, dolor o inflamación de uno o de ambos testículos, con menos frecuencia.',
          'Infección rectal: dolor, flujo o sangrado por el ano, a veces sin síntomas.',
          'Infección de garganta: a menudo sin síntomas, a veces dolor de garganta.',
        ],
        note: {
          tone: 'note',
          text: 'Sin tratamiento, puede provocar una inflamación pélvica y complicaciones de fertilidad en algunas mujeres, y una epididimitis en el hombre.',
        },
      },
      {
        title: 'Diagnóstico y tratamiento',
        paragraphs: [
          'Generalmente se usa una prueba de amplificación de ácidos nucleicos (NAAT). La muestra debe tomarse en el lugar de la exposición (genitales, recto o garganta), porque una simple prueba de orina no siempre basta en caso de exposición bucal o anal.',
          'La clamidia se trata con antibióticos elegidos por el médico. Las parejas deben ser evaluadas y tratadas si es necesario, y hay que evitar las relaciones sexuales hasta terminar el tratamiento según las indicaciones del médico.',
        ],
        bullets: [
          'Repetir la prueba unos 3 meses después del tratamiento, aunque la pareja se haya tratado.',
          'Las parejas de los últimos 60 días necesitan prueba y tratamiento preventivo, y deben evitar el sexo hasta completar su tratamiento.',
          'En el diagnóstico también se prueba el VIH, la gonorrea y la sífilis.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Prueba de la clamidia', value: 'Chlamydia NAAT' }],
    sourceIds: ['aidsmap-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'clamidia Chlamydia trachomatis flujo ardor urinario dolor testicular dolor pélvico sangrado entre reglas dolor rectal NAAT muestra',
  },
  {
    id: 'gonorrhea',
    slug: 'gonorrhea',
    category: 'bacterial',
    kicker: 'Infección bacteriana',
    title: 'Gonorrea',
    englishTag: 'Gonorrhea',
    shortLabel: 'Gonorrea',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una infección bacteriana causada por Neisseria gonorrhoeae, que puede afectar a los genitales, el recto, la garganta y los ojos. Puede no dar síntomas, en particular algunas infecciones del cuello uterino o de la garganta.',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'En el hombre: flujo por el pene blanco, amarillo o verdoso, ardor o dolor al orinar, a veces dolor o inflamación testicular.',
          'En la mujer: flujo vaginal aumentado o modificado, ardor al orinar, sangrado entre reglas o después de las relaciones, dolor en la parte baja del abdomen o pélvico.',
          'Recto: flujo, picor, dolor, sangrado o dolor al defecar.',
          'Garganta: inflamación o dolor de garganta posibles, pero la infección a menudo no da síntomas.',
        ],
        note: {
          tone: 'note',
          text: 'Una infección no tratada puede causar una inflamación pélvica o complicaciones de fertilidad, y con menos frecuencia una diseminación a la sangre o a las articulaciones. La resistencia a los antibióticos aumenta, así que no use antibióticos por su cuenta.',
        },
      },
      {
        title: 'Diagnóstico y tratamiento',
        paragraphs: [
          'El diagnóstico se basa generalmente en un NAAT en el lugar de la exposición (genitales, garganta o recto); una simple prueba de orina no siempre basta. El médico determina el tratamiento según las recomendaciones más recientes y la resistencia, y también puede ser necesaria una prueba de clamidia.',
        ],
        bullets: [
          'Repetir la prueba unos 3 meses después del tratamiento, aunque la pareja se haya tratado.',
          'Las parejas de los últimos 60 días necesitan prueba y tratamiento preventivo, y deben evitar el sexo hasta completar su tratamiento.',
          'En el diagnóstico también se prueba el VIH, la clamidia y la sífilis.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Prueba de la gonorrea', value: 'Gonorrhea NAAT' }],
    sourceIds: ['aidsmap-gonorrhoea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'gonorrea Neisseria flujo purulento amarillo verde ardor urinario testículo pelvis sangrado rectal dolor de garganta ojo resistencia antibióticos NAAT',
  },
  {
    id: 'mgen',
    slug: 'mgen',
    category: 'bacterial',
    kicker: 'Infección bacteriana',
    title: 'Micoplasma genital',
    englishTag: 'Mycoplasma genitalium',
    shortLabel: 'Micoplasma',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una bacteria que puede afectar al cuello uterino o a la uretra, y a veces al recto. Se transmite sobre todo por relaciones vaginales o anales, y el papel de la transmisión bucal aún no está resuelto.',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'Flujo vaginal o por el pene.',
          'Ardor o dolor al orinar.',
          'Sangrado después de las relaciones o entre reglas en algunas mujeres.',
          'Dolor pélvico o signos de cervicitis en algunos casos.',
          'Muchas infecciones no provocan ningún síntoma.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Nota importante sobre las pruebas y el tratamiento',
      text: 'Se usa una prueba molecular cuando existe una razón médica. La bacteria puede ser resistente a algunos antibióticos; por eso el médico debe determinar el tratamiento, y no se recomienda una prueba al azar ni el autotratamiento.',
    },
    testNameCopy: [{ label: 'Prueba del micoplasma', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'micoplasma genital Mycoplasma genitalium Mgen flujo ardor urinario sangrado después de las relaciones cuello uterino uretra resistencia antibióticos',
  },
  {
    id: 'chancroid',
    slug: 'chancroid',
    category: 'bacterial',
    kicker: 'Infección bacteriana más rara',
    title: 'Chancro blando',
    englishTag: 'Chancroid',
    shortLabel: 'Chancro blando',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una infección bacteriana más rara, transmitida por contacto sexual, generalmente marcada por una úlcera genital dolorosa, a veces acompañada de una inflamación dolorosa de los ganglios inguinales.',
    callout: {
      tone: 'info',
      text: 'Toda úlcera genital requiere una evaluación médica y pruebas, porque el aspecto de la úlcera por sí solo no permite distinguir el chancro blando de la sífilis y del herpes.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 1,
    searchKeywords: 'chancro blando úlcera dolorosa ganglios inflamados úlcera genital',
  },
  {
    id: 'lgv',
    slug: 'lgv',
    category: 'bacterial',
    kicker: 'Infección bacteriana más rara',
    title: 'Linfogranuloma venéreo (LGV)',
    englishTag: 'LGV',
    shortLabel: 'LGV',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Una infección bacteriana causada por ciertos tipos de clamidia. Puede provocar una pequeña úlcera genital pasajera, o una inflamación dolorosa de los ganglios, o inflamación, dolor o flujo en el recto.',
    callout: {
      tone: 'info',
      text: 'Todo dolor anal persistente o toda inflamación de los ganglios requiere una evaluación médica y pruebas especializadas, porque el aspecto y los síntomas por sí solos no identifican la causa.',
    },
    sourceIds: ['who-sti', 'aidsmap-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 1,
    searchKeywords: 'LGV linfogranuloma venéreo clamidia proctitis dolor anal ganglios',
  },
  {
    id: 'trich',
    slug: 'trich',
    category: 'parasitic',
    kicker: 'Infección parasitaria',
    title: 'Tricomoniasis',
    englishTag: 'Trichomoniasis',
    shortLabel: 'Tricomoniasis',
    icon: 'bug',
    isInfection: true,
    summary:
      'Una infección parasitaria causada por Trichomonas vaginalis, transmitida sobre todo por contacto sexual. La mayoría de las personas no tienen ningún síntoma.',
    subsections: [
      {
        title: 'Síntomas posibles',
        bullets: [
          'En la mujer: flujo vaginal aumentado, líquido, amarillo o verdoso, a veces claramente maloliente; picor, enrojecimiento o dolor en la zona genital; ardor al orinar o dolor durante las relaciones.',
          'En el hombre: picor o irritación dentro del pene, ardor después de orinar o de eyacular, o flujo por el pene.',
        ],
      },
      {
        title: 'Pruebas',
        paragraphs: [
          'El diagnóstico se basa en un examen de laboratorio de una muestra o de un hisopado (como un NAAT), y también puede hacerse una prueba simultánea de otras infecciones de transmisión sexual.',
        ],
        bullets: [
          'En las mujeres, la prueba se repite unos 3 meses después del tratamiento.',
          'En las mujeres, la pauta de varias dosis (metronidazol 500 mg dos veces al día durante 7 días) es mejor que una dosis única.',
          'La tricomoniasis aumenta el riesgo de VIH aproximadamente 1,5 veces.',
        ],
      },
      {
        title: 'Tratamiento',
        paragraphs: [
          'Los síntomas pueden ir y venir, y la infección puede persistir sin tratamiento. Se trata con un antiparasitario recetado por un médico, y la pareja o las parejas deben ser evaluadas para evitar una reinfección.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'tricomoniasis trichomonas parásito flujo espumoso olor picor enrojecimiento ardor urinario dolor eyaculación',
  },
  {
    id: 'other',
    slug: 'other',
    category: 'parasitic',
    kicker: 'Infecciones parasitarias y cutáneas',
    title: 'Otras infecciones relacionadas con el contacto sexual',
    englishTag: 'Piojos / Sarna / Molusco',
    shortLabel: 'Otras infecciones cutáneas',
    icon: 'bug',
    isInfection: true,
    summary:
      'Además de las infecciones principales, existen parásitos y afecciones cutáneas que pueden transmitirse en contactos cutáneos íntimos, aunque no todas se limitan a la transmisión sexual.',
    subsections: [
      {
        title: 'Piojos del pubis',
        paragraphs: [
          'Pequeños insectos que viven en el vello púbico y pueden transmitirse por contacto corporal íntimo o, a veces, al compartir ropa y ropa de cama. Los síntomas principales son un picor intenso y la presencia de insectos o de pequeños huevos adheridos al vello. El tratamiento requiere una preparación específica y el lavado de la ropa y de la ropa de cama según las indicaciones del farmacéutico o del médico.',
        ],
      },
      {
        title: 'Sarna',
        paragraphs: [
          'Provocada por un ácaro diminuto que excava la capa superficial de la piel. Se transmite sobre todo por contacto cutáneo directo y prolongado, y puede aparecer en las relaciones sexuales. Provoca un picor intenso, más fuerte por la noche, y una erupción o surcos finos entre los dedos o alrededor de la muñeca, la cintura y los genitales. La persona afectada y los contactos cercanos deben ser evaluados y tratados al mismo tiempo.',
        ],
      },
      {
        title: 'Molusco contagioso',
        paragraphs: [
          'Una infección viral cutánea que provoca pequeños bultos redondos y lisos, a menudo con una depresión central. Puede transmitirse por contacto cutáneo directo, incluido el sexual, pero no se limita a la transmisión sexual.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    symptomTags: ['rash'],
    readingMinutes: 2,
    searchKeywords:
      'otras infecciones piojos del pubis sarna molusco contagioso picor nocturno bultos lisos',
  },
  {
    id: 'lookalikes',
    slug: 'lookalikes',
    category: 'lookalikes',
    kicker: 'No necesariamente de transmisión sexual',
    title: 'Afecciones que se parecen a las ITS',
    englishTag: 'VB / Candidiasis / IU',
    shortLabel: 'Afecciones similares',
    icon: 'stethoscope',
    summary:
      'Algunos síntomas comunes como el flujo, el picor o el ardor al orinar pueden venir de afecciones que no son necesariamente de transmisión sexual. La evaluación médica es el medio fiable de distinguirlas.',
    subsections: [
      {
        title: 'Vaginosis bacteriana (VB)',
        paragraphs: [
          'Se debe a un desequilibrio de las bacterias que están de forma natural en la vagina, y no a una ITS en el sentido clásico. Puede provocar flujo u olor inusuales, y a veces no dar ningún síntoma.',
        ],
      },
      {
        title: 'Candidiasis (hongos)',
        paragraphs: [
          'Una infección fúngica común que puede provocar picor, enrojecimiento o flujo inusual. No es necesariamente de transmisión sexual y puede estar relacionada con varios factores, como los antibióticos o los cambios hormonales.',
        ],
      },
      {
        title: 'Infección urinaria (IU)',
        paragraphs: [
          'Puede provocar ardor al orinar, necesidad frecuente de orinar o dolor en la parte baja del abdomen, síntomas que se parecen a la clamidia o a la gonorrea. No es necesariamente de transmisión sexual y generalmente requiere un análisis de orina y una evaluación médica.',
        ],
      },
    ],
    callout: {
      tone: 'safe',
      title: 'Un recordatorio tranquilizador',
      text: 'El ardor, el picor o el flujo no significan automáticamente una ITS. Una revisión médica serena ayuda a identificar la causa real y a recibir el tratamiento adecuado.',
    },
    symptomTags: ['discharge', 'burning-urine', 'pain'],
    readingMinutes: 2,
    searchKeywords:
      'afecciones similares vaginosis bacteriana VB candidiasis hongos infección urinaria IU ardor urinario picor flujo',
  },
  { ...oralSectionEs, slug: 'oral' },
  {
    id: "anal-fissure-hemorrhoids",
    slug: "anal-fissure-hemorrhoids",
    category: "lookalikes",
    kicker: "No es una infección de transmisión sexual",
    title: "Fisura anal y hemorroides",
    englishTag: "Anal fissure / Haemorrhoids",
    shortLabel: "Fisura y hemorroides",
    icon: "stethoscope",
    summary: "La fisura anal es un pequeño desgarro en el revestimiento del ano y las hemorroides son venas hinchadas alrededor o dentro del ano. Son frecuentes y no son infecciones de transmisión sexual, pero pueden confundirse con ellas; el examen médico las distingue.",
    subsections: [
      {
        title: "Aspecto y sensación",
        bullets: [
          "Fisura: pequeño corte, sangre roja brillante en el papel, dolor agudo o ardor durante y después de evacuar. Hemorroides: hinchazón o bulto blando, sangrado a veces sin dolor, o muy doloroso si se forma un coágulo. Las hemorroides a veces se parecen al VPH y pueden confundirse con verrugas genitales; el examen del médico las distingue. El aspecto solo no basta para diagnosticar."
        ]
      },
      {
        title: "Causas y riesgo",
        bullets: [
          "La fisura suele venir de heces duras, estreñimiento y esfuerzo, diarrea repetida o fricción; el sexo anal sin suficiente lubricante puede lesionar. Las hemorroides empeoran con estreñimiento, esfuerzo, estar mucho en el inodoro, embarazo y sobrepeso. Una fisura anal puede aumentar el riesgo de adquirir VIH: la piel abierta y la sangre facilitan la entrada del virus, sobre todo en sexo anal sin condón. Pospone el sexo anal hasta que sane."
        ]
      },
      {
        title: "Tratamiento y cuidado",
        bullets: [
          "Heces blandas sin esfuerzo: fibra, agua y movimiento. Baños de agua tibia y limpieza suave con agua ayudan. No uses cremas, supositorios o laxantes por tu cuenta durante mucho tiempo; el médico elige el tratamiento y algunos casos necesitan un procedimiento o cirugía. Recomendamos un médico dermatólogo-venereólogo para confirmar y descartar verrugas, herpes, sífilis u otra infección."
        ]
      },
      {
        title: "Después, y cuándo consultar rápido",
        bullets: [
          "Una fisura pequeña suele sanar en semanas; las hemorroides pueden volver si vuelve el estreñimiento. Consulta rápido si el sangrado es abundante o persistente, dolor intenso, fiebre con hinchazón (posible absceso), bulto que no entra, heces negras, pérdida de peso o fisura sin mejoría tras semanas. Posible exposición al VIH: pregunta por PEP de inmediato, límite 72 horas."
        ]
      },
      {
        title: "Visita a nuestro médico",
        bullets: [
          "Recomendamos dermatología-venereología; nuestra clínica de dermatología es el domingo: pregunta por el Dr. Ali. Estamos en Faisal, calle El Eshreen, Borg El Nour, primer piso superior, junto a joyería Al Taym, frente a farmacia El Wakeel; detalles y mapa en la página de lugares de prueba (/testing). Escucha, preguntas, examen externo simple y pruebas si hacen falta, con confidencialidad y sin juicios. Pruebas de VIH y sífilis todos los días."
        ]
      }
    ],
    symptomTags: [
      "pain"
    ],
    readingMinutes: 4,
    searchKeywords: "fisura anal hemorroides sangrado rectal dolor evacuar verrugas VPH dermatología anal fissure hemorrhoids"
  },
  {
    id: "living-with-hiv-uu",
    slug: "living-with-hiv-uu",
    category: "viral",
    kicker: "Vivir con VIH",
    title: "Después de la infección y U=U",
    englishTag: "Viral load / U=U",
    shortLabel: "Después de la infección y U=U",
    icon: "ribbon",
    summary: "Carga viral, principio U=U — indetectable significa intransmisible sexualmente — y vida saludable después del VIH, en un solo lugar.",
    subsections: [
      {
        title: "Carga viral: qué significa el número de copias en la sangre",
        bullets: [
          "La carga viral es la cantidad de VIH en la sangre, en copias por mililitro (copias/ml). Alta, el virus se multiplica activamente, debilita la inmunidad y aumenta el riesgo de transmisión. Baja, el tratamiento controla el virus; con tratamiento regular se vuelve «indetectable», normalmente menos de 200 copias/ml. Indetectable no significa curado: el tratamiento debe continuar. Es la medida principal del éxito del tratamiento; los CD4 miden la fuerza inmunitaria."
        ]
      },
      {
        title: "U=U: indetectable = intransmisible",
        bullets: [
          "U=U: una persona con VIH, carga viral indetectable y en tratamiento, no transmite el VIH sexualmente. Condición: supresión sostenida, normalmente menos de 200 copias/ml durante al menos 6 meses, tratamiento diario y seguimiento regular. U=U se refiere solo a la transmisión sexual, no a compartir jeringas ni embarazo y lactancia, y no protege de otras ITS ni del embarazo."
        ]
      },
      {
        title: "Después de la infección: vivir bien",
        bullets: [
          "Con tratamiento regular y seguimiento, la mayoría de las personas con VIH viven vidas largas y saludables. Seguimiento de carga viral y CD4, vacunas adecuadas — vacuna de hepatitis B gratuita en hospitales de fiebres para personas con VIH — apoyo psicológico y social. Consulta rápido ante fiebre persistente, pérdida de peso, tos o diarrea que no mejora, falta de aire o infección grave."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 4,
    searchKeywords: "carga viral copias indetectable intransmisible u=u después infección viral load"
  },
  {
    id: "hormones-transgender",
    slug: "hormones-transgender",
    category: "basics",
    kicker: "Salud transgénero",
    title: "Hormonas y salud transgénero",
    englishTag: "Hormones / Transgender health",
    shortLabel: "Hormonas",
    icon: "heart-pulse",
    summary: "Las hormonas son una decisión médica personal. Aquí no diremos qué tomar, solo las precauciones. Sobre todo: no tomes ninguna hormona sin un médico especialista.",
    subsections: [
      {
        title: "Ten en cuenta:",
        bullets: [
          "1) Seguimiento y análisis: control médico y análisis periódicos (hígado, lípidos, glucosa, presión arterial, hemoglobina), porque efectos y riesgos varían.",
          "2) Riesgos: algunas hormonas pueden aumentar el riesgo de coágulos o espesar la sangre, o afectar presión, lípidos y ánimo, sobre todo con tabaco o antecedentes.",
          "3) Interacciones: posibles con otros medicamentos, incluidos algunos de VIH, PrEP y PEP; cuenta todo al médico.",
          "4) Fertilidad: puede reducirse de forma duradera; háblalo antes de cualquier paso.",
          "5) Inyecciones y fuente: nunca compartas material; las fuentes desconocidas son peligrosas. Dilo con honestidad al médico, sin juicio.",
          "6) Salud mental: apoyo, aceptación y protección frente a la violencia son parte de la salud; ante angustia, busca ayuda especializada."
        ]
      },
      {
        title: "Consejo importante",
        bullets: [
          "No tomes ninguna hormona sin un médico especialista ni aumentes dosis por tu cuenta. Busca atención rápida ante dolor o hinchazón en una pierna, dolor en el pecho, falta de aire, dolor de cabeza brusco, ictericia o cambio grave de ánimo. Las hormonas no protegen del VIH ni de las ITS."
        ]
      },
      {
        title: "Más información",
        bullets: [
          "Recomendamos la página Transat (ترانسات): plataforma árabe por y para personas trans en Oriente Medio y Norte de África. Busca «Transat ترانسات» en Facebook o Instagram, o contacta a Merit por WhatsApp con confidencialidad."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 5,
    searchKeywords: "hormonas transgénero estrógeno testosterona terapia hormonal transgender"
  },
{
  id: "vaginal-health",
  slug: "vaginal-health",
  "category": "basics",
  "kicker": "Salud vaginal",
  "title": "Personas con vagina: salud sexual vaginal",
  "englishTag": "Vaginal health",
  "shortLabel": "Vagina",
  "icon": "heart-pulse",
  "summary": "La vagina se limpia sola y el flujo es parte de su salud. Para todas las personas con vagina, sea cual sea su identidad.",
  "subsections": [
    {
      "title": "Aspecto y sensaciones",
      "bullets": [
        "La vulva es el exterior; la vagina es un canal interno flexible. Formas y colores varían mucho y es normal.",
        "Normalmente sin picor, ardor ni dolor persistente. Lubricante de agua o silicona reduce la fricción.",
        "Flujo normal: transparente, blanco o cremoso, olor leve, cambia con el ciclo. El aspecto solo no diagnostica: la prueba confirma."
      ]
    },
    {
      "title": "Flujo normal o no",
      "bullets": [
        "Normal: flujo claro/blanco sin picor ni olor fuerte.",
        "Revisar: olor a pescado, flujo gris, blanco grumoso con picor intenso, amarillo/verde o sangrado fuera de la regla.",
        "Vaginosis bacteriana: desequilibrio y olor a pescado. Hongos: picor y flujo blanco espeso. Los síntomas se parecen; evita tratamientos repetidos sin diagnóstico."
      ]
    },
    {
      "title": "Cuidado sin duchas vaginales",
      "bullets": [
        "Nada de duchas, jabón ni productos perfumados dentro de la vagina: alteran las bacterias sanas.",
        "Lava la vulva con agua tibia, seca bien, ropa interior de algodón.",
        "Nunca pongas ajo, vinagre ni hierbas dentro de la vagina."
      ]
    },
    {
      "title": "Regla, anticoncepción e ITS",
      "bullets": [
        "Cambia compresas/tampones/copa con regularidad y lávate las manos.",
        "Solo el condón protege también de las ITS; otros métodos previenen el embarazo. Elige con un médico.",
        "Sexo vaginal: VIH, clamidia, gonorrea, sífilis, VPH, herpes y tricomoniasis, a menudo sin síntomas. Condón, lubricante y pruebas regulares. Tras sexo sin condón, la PEP debe empezar en 72 h."
      ]
    },
    {
      "title": "Cuándo consultar — en Merit",
      "bullets": [
        "Dolor pélvico fuerte, fiebre, sangrado tras sexo, llagas dolorosas, ardor persistente o síntomas en embarazo: consulta pronto.",
        "En Merit: pruebas de VIH y sífilis cada día, dermatología/venereología el domingo, pregunta por el Dr. Ali en Faisal, calle El Eshreen. Detalles en la página de pruebas.",
        "Atención respetuosa, confidencial y sin juicio."
      ]
    }
  ],
  "symptomTags": [
    "discharge",
    "pain"
  ],
  "readingMinutes": 6,
  "searchKeywords": "vagina salud vaginal flujo picor vaginosis hongos ducha vaginal regla anticoncepción"
},

{
  "id": "positive-sexual-health",
  slug: "positive-sexual-health",
  "category": "basics",
  "kicker": "Salud sexual positiva",
  "title": "Salud sexual positiva",
  "englishTag": "Positive sexual health",
  "shortLabel": "Salud positiva",
  "icon": "heart-pulse",
  "summary": "La salud sexual es consentimiento, placer, comunicación, seguridad y aceptación del cuerpo, sin coerción ni estigma.",
  "subsections": [
    {
      "title": "Consentimiento",
      "bullets": [
        "Acuerdo libre, claro y entusiasta en cada paso; el silencio no es acuerdo.",
        "Se puede decir no o parar en cualquier momento, también en pareja o matrimonio."
      ]
    },
    {
      "title": "Placer",
      "bullets": [
        "El placer es para todas las personas; el orgasmo puede llegar o no, sin fracaso.",
        "El dolor no es normal: parar, lubricante y consultar si se repite."
      ]
    },
    {
      "title": "Comunicación",
      "bullets": [
        "Hablar límites, condón, pruebas y anticoncepción antes.",
        "Control, celos y presión son señales de inseguridad."
      ]
    },
    {
      "title": "Cuerpo y seguridad",
      "bullets": [
        "Todos los cuerpos merecen respeto, placer y atención.",
        "Condón, pruebas y vacunas son herramientas de seguridad."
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
  "kicker": "Cuerpo y derechos",
  "title": "Mutilación genital femenina",
  "englishTag": "FGM",
  "shortLabel": "MGF",
  "icon": "scale",
  "summary": "Cortar o lesionar los genitales de niñas sin motivo médico es dañino y está criminalizado en Egipto, sin beneficio para la salud.",
  "subsections": [
    {
      "title": "Qué es",
      "bullets": [
        "Extirpación parcial o total del clítoris y/o labios, u otra lesión, sin necesidad médica; cuatro tipos según la OMS, todos dañinos.",
        "Aunque lo haga un médico con anestesia, no es seguro ni legal: el daño es el corte mismo."
      ]
    },
    {
      "title": "Daños",
      "bullets": [
        "Dolor, hemorragia, infección, problemas urinarios y a veces muerte; a largo plazo dolor crónico, infecciones y problemas menstruales, sexuales y obstétricos.",
        "Puede causar trauma, ansiedad y depresión; no existe un corte «menor» seguro."
      ]
    },
    {
      "title": "Mitos y ley",
      "bullets": [
        "No protege la castidad ni la limpieza ni es condición de matrimonio o religión.",
        "Está criminalizada en Egipto incluso si lo piden los padres o lo hace un médico; protege pronto a una niña en riesgo."
      ]
    },
    {
      "title": "Apoyo",
      "bullets": [
        "La persona mutilada no tiene la culpa y merece atención médica y psicológica respetuosa.",
        "Dolor, infecciones o dificultades sexuales: busca un médico respetuoso o escribe a Merit por WhatsApp."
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
  "kicker": "Cuerpo y salud",
  "title": "Ciclo menstrual y estado de ánimo",
  "englishTag": "Period and mood",
  "shortLabel": "Regla y ánimo",
  "icon": "activity",
  "summary": "Las hormonas del ciclo pueden afectar ánimo, energía, deseo y dolor; entenderlo ayuda a distinguir lo normal de lo que necesita médico.",
  "subsections": [
    {
      "title": "El ciclo",
      "bullets": [
        "Generalmente 21 a 35 días, sangrado de dos a siete días; la variación es normal.",
        "El deseo varía con hormonas, cansancio y estrés; nadie debe sexo por miedo a molestar."
      ]
    },
    {
      "title": "SPM y TDPM",
      "bullets": [
        "El síndrome premenstrual causa irritabilidad, tristeza, hinchazón y cansancio antes de la regla.",
        "El trastorno disfórico premenstrual es más grave y merece diagnóstico y tratamiento, no burla."
      ]
    },
    {
      "title": "Alertas",
      "bullets": [
        "Dolor que impide vivir, sangrado muy abundante, más de una semana, fiebre o sangrado entre reglas: consulta.",
        "El dolor intenso puede indicar endometriosis, fibromas o infección; sangrar mucho puede causar anemia."
      ]
    },
    {
      "title": "Respeto",
      "bullets": [
        "«¿Tienes la regla?» no debe anular un enfado legítimo; los sentimientos merecen escucha.",
        "La regla no es vergonzosa ni impura; hablar con respeto facilita la atención."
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
  "kicker": "Cuerpo e imagen",
  "title": "Estándares de belleza",
  "englishTag": "Beauty standards",
  "shortLabel": "Belleza",
  "icon": "info",
  "summary": "Los estándares cambian según época y lugar, y la industria cosmética gana cuando sentimos que no somos suficientes.",
  "subsections": [
    {
      "title": "Un mercado",
      "bullets": [
        "Peso, color, pelo y rasgos «bellos» cambian: es moda y mercado, no naturaleza.",
        "Publicidad y filtros no son rostros reales ni consejo médico."
      ]
    },
    {
      "title": "Piel, pelo, peso",
      "bullets": [
        "El color de piel no mide valor ni limpieza; las cremas blanqueadoras pueden ser peligrosas.",
        "El vello es natural; el peso también depende de genética, hormonas, sueño y estrés."
      ]
    },
    {
      "title": "Imagen corporal",
      "bullets": [
        "Obsesión con espejo, comida u odio a una misma merece apoyo psicológico.",
        "Trastornos alimentarios, vómitos provocados o desmayos: ayuda médica pronto, sin vergüenza."
      ]
    },
    {
      "title": "Aceptación",
      "bullets": [
        "Tu valor y derechos al respeto, placer y atención no dependen de una apariencia.",
        "Elige libremente maquillaje, pelo, ropa y ejercicio por placer, no por miedo al rechazo."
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
  "title": "Anticoncepción: cómo elegir",
  "englishTag": "contraception-choices",
  "shortLabel": "Anticoncepción",
  "icon": "info",
  "summary": "Artículo de The Sex Talk بالعربي. No hay un método único: depende de tu salud, rutina y planes, sin presión.",
  "subsections": [
    {
      "title": "Long-acting methods",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. No hay un método único: depende de tu salud, rutina y planes, sin presión."
      ]
    },
    {
      "title": "Daily and monthly methods",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. No hay un método único: depende de tu salud, rutina y planes, sin presión."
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
  "title": "Visita ginecológica sin miedo",
  "englishTag": "gynecologist-visit",
  "shortLabel": "Ginecología",
  "icon": "info",
  "summary": "Artículo de The Sex Talk بالعربي. Es atención sanitaria, no un examen moral: privacidad, explicación y consentimiento.",
  "subsections": [
    {
      "title": "Before the visit",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. Es atención sanitaria, no un examen moral: privacidad, explicación y consentimiento."
      ]
    },
    {
      "title": "During the exam",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. Es atención sanitaria, no un examen moral: privacidad, explicación y consentimiento."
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
  "title": "Matrimonio infantil: por qué daña",
  "englishTag": "child-marriage",
  "shortLabel": "Matrimonio infantil",
  "icon": "info",
  "summary": "Artículo de The Sex Talk بالعربي. No es protección: corta educación e infancia y expone a violencia y embarazo temprano.",
  "subsections": [
    {
      "title": "Health and mental-health risks",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. No es protección: corta educación e infancia y expone a violencia y embarazo temprano."
      ]
    },
    {
      "title": "Consent and rights",
      "bullets": [
        "Artículo de The Sex Talk بالعربي. No es protección: corta educación e infancia y expone a violencia y embarazo temprano."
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
