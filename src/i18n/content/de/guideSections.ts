import type { GuideCategory, GuideSection } from '../../../data/types';

export const CATEGORY_META_DE: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'Grundlagen',
    shortLabel: 'Basis',
    colorVar: 'var(--cat-basics)',
    description:
      'Die Einleitung, die Definition sexueller Gesundheit und der Unterschied zwischen einer Infektion und einer Krankheit (STI / STD).',
  },
  viral: {
    label: 'Virale Infektionen',
    shortLabel: 'Viral',
    colorVar: 'var(--cat-viral)',
    description:
      'HIV, Hepatitis A, B und C, Mpox, HPV und Herpes simplex.',
  },
  bacterial: {
    label: 'Bakterielle Infektionen',
    shortLabel: 'Bakteriell',
    colorVar: 'var(--cat-bacterial)',
    description:
      'Syphilis, Chlamydien, Gonorrhoe, Mykoplasmen, weicher Schanker und LGV.',
  },
  parasitic: {
    label: 'Parasitäre und Hautinfektionen',
    shortLabel: 'Parasitär / Haut',
    colorVar: 'var(--cat-parasitic)',
    description: 'Trichomonaden, Filzläuse, Krätze und Molluscum contagiosum.',
  },
  lookalikes: {
    label: 'Erkrankungen, die Infektionen ähneln',
    shortLabel: 'Ähnliche Erkrankungen',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'Bakterielle Vaginose, Candidose und Harnwegsinfekt (nicht zwingend sexuell übertragbar).',
  },
};

export const SYMPTOM_FILTER_CHIPS_DE = [
  { id: 'burning-urine', label: 'Brennen beim Wasserlassen' },
  { id: 'discharge', label: 'Ausfluss' },
  { id: 'ulcers-blisters', label: 'Geschwüre / Bläschen' },
  { id: 'rash', label: 'Hautausschlag' },
  { id: 'pain', label: 'Schmerz' },
  { id: 'asymptomatic', label: 'Ohne Symptome' },
] as const;

export const GUIDE_SECTIONS_DE: GuideSection[] = [
  {
    id: 'intro',
    slug: 'intro',
    category: 'basics',
    kicker: 'Über diesen Leitfaden',
    title: 'Einleitung',
    shortLabel: 'Einleitung',
    icon: 'file-text',
    summary:
      'Nach wiederholten Fragen dazu, was sexuell übertragbare Infektionen sind, wie sie übertragen werden und worin der Unterschied zwischen einer Infektion und einer Krankheit besteht, hat die Merit-Initiative diesen Leitfaden in einfacher Sprache erstellt, damit Gesundheitsinformationen leichter zugänglich und verständlich sind.',
    paragraphs: [
      'Dieser Leitfaden soll verlässliches Grundwissen vermitteln, das Leserinnen und Lesern hilft, Infektionen zu verstehen, mögliche Symptome zu erkennen und zu wissen, wann ein Test oder eine ärztliche Beratung nötig ist — ohne Alarmismus und ohne Stigma.',
    ],
    callout: {
      tone: 'note',
      title: 'Hinweis',
      text: 'Dieser Leitfaden dient der Gesundheitsaufklärung und ersetzt weder den Arzt noch einen Test. Eine Infektion lässt sich nicht allein anhand von Symptomen feststellen, und beginnen Sie keine Behandlung oder Antibiotika auf eigene Faust.',
    },
    readingMinutes: 1,
    searchKeywords: 'einleitung merit-initiative leitfaden letzte aktualisierung medizinische prüfung',
  },
  {
    id: 'sexual-health',
    slug: 'sexual-health',
    category: 'basics',
    kicker: 'Definition der Weltgesundheitsorganisation',
    title: 'Was ist sexuelle Gesundheit?',
    shortLabel: 'Sexuelle Gesundheit',
    icon: 'heart-pulse',
    summary:
      'Die Weltgesundheitsorganisation definiert sexuelle Gesundheit als einen Zustand des körperlichen, emotionalen, geistigen und sozialen Wohlbefindens in Bezug auf Sexualität und nicht als bloße Abwesenheit von Krankheit oder Funktionsstörung.',
    subsections: [
      {
        title: 'Was das konkret bedeutet',
        bullets: [
          'Genaue Information: Sie hilft bei informierten Entscheidungen.',
          'Respekt und Sicherheit: ohne Zwang, Gewalt oder Diskriminierung.',
          'Gesundheitsversorgung: zugängliche Angebote, die die Privatsphäre achten.',
          'Vorbeugung: von Infektionen und ungewollten Schwangerschaften.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'sexuelle gesundheit definition who wohlbefinden körperlich emotional geistig sozial',
  },
  {
    id: 'sti-std',
    slug: 'sti-std',
    category: 'basics',
    kicker: 'Medizinische Begriffe',
    title: 'Infektion oder Krankheit?',
    englishTag: 'STI / STD',
    shortLabel: 'Infektion oder Krankheit?',
    icon: 'scale',
    summary:
      'Eine sexuell übertragbare Infektion (STI): das Vorhandensein eines Erregers im Körper, manchmal ohne jedes Symptom.',
    paragraphs: [
      'Sexuell übertragbare Krankheit (STD): Der Begriff wird meist verwendet, wenn die Infektion Symptome oder medizinische Komplikationen verursacht. Der moderne medizinische Sprachgebrauch bevorzugt den Begriff STI, weil er auch Fälle ohne Symptome einschließt.',
    ],
    callout: {
      tone: 'info',
      text: 'In diesem Leitfaden verwenden wir den Begriff „sexuell übertragbare Infektion“, um Stigma zu vermeiden und weil er Fälle ohne Symptome genauer beschreibt.',
    },
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'infektion krankheit sti std unterschied terminologie stigma',
  },
  {
    id: 'hiv',
    slug: 'hiv',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Humanes Immundefizienz-Virus (HIV)',
    englishTag: 'HIV',
    shortLabel: 'HIV',
    icon: 'ribbon',
    isInfection: true,
    summary:
      'HIV befällt Immunzellen, insbesondere CD4-Zellen, und schwächt ohne Behandlung die Fähigkeit des Immunsystems, bestimmte Infektionen und Krankheiten zu bekämpfen. AIDS ist ein spätes Stadium der Infektion und kein anderer Name für das Virus.',
    transmitYes: [
      'Vaginal- oder Analverkehr ohne geeignete Schutzmethode, wenn das Virus in übertragbarer Menge vorhanden ist.',
      'Gemeinsames Benutzen von Nadeln, Spritzen oder mit Blut verunreinigtem Injektionsmaterial.',
      'Von der Mutter auf das Kind während Schwangerschaft, Geburt oder Stillzeit; das Risiko lässt sich durch Betreuung und Behandlung stark senken.',
      'Transfusion von verunreinigtem Blut, sehr selten in Systemen mit Blutkontrollen.',
    ],
    transmitNo: [
      'Händeschütteln oder Umarmungen.',
      'Gemeinsames Essen, Trinken oder Benutzen der Toilette.',
      'Insektenstiche.',
      'Normales Speichel.',
    ],
    subsections: [
      {
        title: 'Ein wenig Geschichte',
        paragraphs: [
          'Konservierte Proben zeigen HIV beim Menschen mindestens seit Ende der 1950er-Jahre. AIDS wurde 1981 medizinisch anerkannt, und das Virus wurde Anfang der 1980er-Jahre isoliert und beschrieben.',
        ],
      },
      {
        title: 'Mögliche Symptome',
        paragraphs: [
          'Es kann jahrelang keine Symptome geben. Manche Menschen entwickeln einige Wochen nach der Infektion grippeähnliche Beschwerden, etwa:',
        ],
        bullets: [
          'Fieber oder Schüttelfrost.',
          'Halsschmerzen.',
          'Hautausschlag.',
          'Geschwollene Lymphknoten.',
          'Kopfschmerzen sowie Muskel- oder Gelenkschmerzen.',
          'Nachtschweiß oder Müdigkeit.',
          'Manchmal Geschwüre im Mund oder im Genitalbereich.',
        ],
        note: {
          tone: 'info',
          text: 'Diese Symptome sind nicht HIV-spezifisch und beweisen keine Infektion. Nur ein Test schafft Klarheit.',
        },
      },
      {
        title: 'Tests und Fensterphase',
        paragraphs: [
          'Die Fensterphase ist die Zeit zwischen der Exposition und dem Zeitpunkt, ab dem ein bestimmter Test die Infektion nachweisen kann. Sie ist keine feste Zeitspanne von 72 Stunden und hängt von der Testart ab:',
        ],
        bullets: [
          'PCR-Test (NAT): in der Regel 10 bis 33 Tage.',
          'Schnelltest der vierten Generation: 14 Tage.',
          'Test der dritten Generation: 28 Tage.',
          'Test der zweiten Generation: 56 Tage.',
        ],
        note: {
          tone: 'note',
          text: 'Folgen Sie dem Nachtest-Zeitplan Ihrer Ärztin oder Ihres Arztes, abhängig vom Datum der Exposition und der Testart.',
        },
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Dieser Leitfaden beschreibt die medikamentöse HIV-Behandlung nicht im Einzelnen; er hält fest, dass eine regelmäßige Behandlung die Viruslast auf ein nicht nachweisbares Niveau senken kann (I=I).',
        ],
        note: {
          tone: 'note',
          text: 'Die Wahl der Behandlung und ihre Begleitung erfolgen mit einer Ärztin oder einem Arzt.',
        },
      },
      {
        title: 'Vorbeugung: PrEP, PEP und das Prinzip I=I',
        bullets: [
          'PrEP: vorbeugende Medikamente, die vor einer möglichen HIV-Exposition von Menschen eingenommen werden, die davon profitieren können. Es gibt tägliche Schemata und Schemata, die vom Medikament, der Expositionsart und den Empfehlungen abhängen. Das 2-1-1-Schema passt nicht für alle Menschen und nicht für alle Expositionsarten und darf nicht ohne fachliche Beratung angewendet werden.',
          'PEP: eine vorbeugende Notfallbehandlung nach einer möglichen Exposition. Es ist sofort eine ärztliche Abklärung nötig, und die Behandlung sollte so früh wie möglich beginnen; nach den Empfehlungen darf der Beginn 72 Stunden nach der Exposition nicht überschreiten, und die Behandlung dauert in der Regel 28 Tage.',
          'Langwirksame injizierbare PrEP: Eine Form wird alle zwei Monate verabreicht (Cabotegravir), eine andere in zwei Injektionen pro Jahr (Lenacapavir); die WHO empfiehlt beide als zusätzliche Optionen der Präexpositionsprophylaxe. Die Verfügbarkeit in Ägypten ist derzeit begrenzt oder ungewiss; fragen Sie Ihre Ärztin, Ihren Arzt oder das Programm des Gesundheitsministeriums, was tatsächlich verfügbar ist.',
          'I=I: Eine regelmäßige Behandlung bei einer Person, die mit HIV lebt, kann die Viruslast auf ein nicht nachweisbares Niveau senken; solange die Nichtnachweisbarkeit besteht, wird das Virus sexuell nicht übertragen.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Mögliche Exposition in den letzten 72 Stunden?',
      text: 'Warten Sie nicht auf Symptome oder ein Testergebnis; gehen Sie sofort zu einer medizinischen Stelle, um abklären zu lassen, ob eine PEP nötig ist. Jede Stunde zählt.',
    },
    testNameCopy: [
      { label: 'Nukleinsäuretest', value: 'HIV NAT' },
      { label: 'Labor-Antigen-/Antikörpertest', value: 'HIV Ag/Ab (4. Gen.)' },
    ],
    sourceIds: ['cdc-hiv-testing', 'cdc-pep', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'HIV immundefizienz aids immunität CD4 fieber ausschlag lymphknoten nachtschweiß gewichtsverlust PrEP PEP 2-1-1 I=I fenster 10 33 14 28 56 NAT PCR schnelltest',
  },
  {
    id: 'hav',
    slug: 'hav',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Hepatitis A',
    englishTag: 'HAV',
    shortLabel: 'Hepatitis A',
    icon: 'activity',
    isInfection: true,
    summary:
      'Eine Virusinfektion der Leber, die fäkal-oral übertragen wird, insbesondere bei bestimmten sexuellen Praktiken (wie Oral-Anal-Kontakt) oder durch den Verzehr von mit dem Virus verunreinigten Lebensmitteln oder Wasser.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        paragraphs: [
          'Manche Menschen haben keine Symptome, oder es können Beschwerden auftreten:',
        ],
        bullets: [
          'Müdigkeit und allgemeine Schwäche.',
          'Übelkeit, Erbrechen oder Appetitlosigkeit.',
          'Bauchschmerzen oder Unbehagen im Bauch.',
          'Fieber.',
          'Dunkler Urin oder Gelbfärbung von Haut und Augen (Gelbsucht).',
        ],
      },
      {
        title: 'Tests',
        paragraphs: [
          'Hepatitis A lässt sich nicht allein anhand der Symptome von anderen Virushepatitiden unterscheiden, und die Diagnose erfordert eine Blutuntersuchung.',
        ],
        bullets: [
          'Anti-HAV-IgM: Ihr Vorhandensein im Blut weist auf eine frische oder bestehende Infektion hin.',
          'Anti-HAV gesamt: Ihr Vorhandensein ohne Anti-HAV-IgM weist auf Immunität durch eine frühere Infektion oder eine Impfung hin und nicht auf eine bestehende Infektion.',
        ],
        note: {
          tone: 'note',
          text: 'Die Ärztin oder der Arzt kann auch Leberenzyme und Bilirubin bestimmen und in manchen Fällen einen PCR-Test auf das Virus anfordern; das Ergebnis wird zusammen mit der Expositionsgeschichte und den Symptomen bewertet.',
        },
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Es gibt keine spezifische antivirale Behandlung der Hepatitis A; die Behandlung ist symptomatisch: Ruhe, ausreichende Flüssigkeitszufuhr und ausgewogene Ernährung.',
        ],
        bullets: [
          'Vermeiden Sie unnötige Medikamente, die die Leber belasten können, darunter Paracetamol (Acetaminophen).',
          'Die Genesung kann Wochen oder Monate dauern; die meisten Menschen genesen vollständig und erwerben lebenslange Immunität.',
          'Ein Krankenhausaufenthalt ist nur bei schwerer Erkrankung oder akutem Leberversagen nötig.',
        ],
        note: {
          tone: 'note',
          text: 'Kontaktpersonen können eine Vorbeugung nach Exposition benötigen (Impfung und/oder Immunglobuline), verabreicht innerhalb von zwei Wochen nach der Exposition; besprechen Sie das mit einer Ärztin oder einem Arzt.',
        },
      },
      {
        title: 'Vorbeugung',
        paragraphs: [
          'Eine wirksame Impfung schützt vor Hepatitis A. Impfung, gutes Händewaschen und die Verwendung geeigneter Schutzmethoden gehören zu den wichtigsten Schutzmaßnahmen.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Hepatitis-A-Test', value: 'Anti-HAV IgM / gesamt' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords: 'hepatitis A HAV virus fäkal-oral gelbsucht dunkler urin übelkeit impfung',
  },
  {
    id: 'hbv',
    slug: 'hbv',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Hepatitis B',
    englishTag: 'HBV',
    shortLabel: 'Hepatitis B',
    icon: 'activity',
    isInfection: true,
    summary:
      'Ein Virus, das die Leber infiziert; die Infektion kann akut oder chronisch verlaufen. Es wird über Blut, Sperma und bestimmte Körperflüssigkeiten übertragen, insbesondere beim Geschlechtsverkehr, und kann bei der Geburt von der Mutter auf das Kind übergehen.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        paragraphs: [
          'Viele infizierte Menschen haben weder in der akuten noch in der chronischen Phase Symptome. Treten akute Symptome auf, können sie umfassen:',
        ],
        bullets: [
          'Gelbfärbung der Haut oder des Augenweiß (Gelbsucht).',
          'Dunkler Urin und helle Stühle.',
          'Starke Müdigkeit und allgemeine Schwäche.',
          'Appetitlosigkeit.',
          'Übelkeit oder Erbrechen.',
          'Bauchschmerzen oder Unbehagen, vor allem rechts oben.',
          'Fieber und Gelenkschmerzen.',
        ],
      },
      {
        title: 'Tests und Impfung',
        paragraphs: [
          'Die Diagnose stützt sich auf eine geeignete Blutuntersuchung, und die Ärztin oder der Arzt kann Marker wie HBsAg, Anti-HBc und Anti-HBs bestimmen, um den Stand der Infektion und der Immunität zu klären.',
          'Das Fehlen von Symptomen verhindert die Übertragung des Virus nicht; deshalb sind Tests und Impfung wichtig.',
        ],
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Für die akute Hepatitis B gibt es keine spezifische Behandlung. Die chronische Infektion kann mit oralen Virostatika wie Tenofovir oder Entecavir behandelt werden, und die Ärztin oder der Arzt entscheidet über Notwendigkeit und Dauer.',
        ],
        bullets: [
          'Die meisten Menschen, die eine Behandlung der chronischen Infektion beginnen, führen sie lebenslang fort.',
          'Die WHO-Empfehlungen von 2024 haben die Behandlungsindikationen erweitert; Schätzungen zufolge könnten mehr als die Hälfte der Menschen mit chronischer Infektion die Behandlungskriterien erfüllen.',
          'In Ägypten wird die Hepatitis-B-Behandlung in den Zentren des Nationalen Komitees zur Bekämpfung von Virushepatitis (NCCVH) kostenlos angeboten, ohne Eigenanteil der Patientinnen und Patienten.',
        ],
        note: {
          tone: 'note',
          text: 'Die Behandlung beseitigt das Virus in der Regel nicht, senkt aber Leberschäden und ihre Komplikationen; sie wird nicht ohne ärztliche Begleitung begonnen oder abgesetzt.',
        },
      },
    ],
    callout: {
      tone: 'safe',
      title: 'Die wichtigste Vorbeugung: die Impfung',
      text: 'Eine sichere und wirksame Impfung schützt vor Hepatitis B; sie ist der wichtigste Schutz, zusammen damit, keine Nadeln und kein verunreinigtes Material zu teilen und Schutzmethoden zu verwenden.',
    },
    testNameCopy: [{ label: 'Profil der Hepatitis-B-Marker', value: 'HBsAg / Anti-HBc / Anti-HBs' }],
    sourceIds: ['cdc-hbv-symptoms', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis B HBV symptome gelbsucht dunkler urin helle stühle übelkeit erbrechen bauchschmerzen müdigkeit gelenke fieber impfung HBsAg anti-HBc anti-HBs',
  },
  {
    id: 'hcv',
    slug: 'hcv',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Hepatitis C',
    englishTag: 'HCV',
    shortLabel: 'Hepatitis C',
    icon: 'activity',
    isInfection: true,
    summary:
      'Ein Virus, das die Leber infiziert und vor allem über verunreinigtes Blut übertragen wird, etwa durch gemeinsames Injektionsmaterial oder nicht sterile scharfe Gegenstände. Eine sexuelle Übertragung ist möglich, aber seltener als bei Hepatitis B.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        paragraphs: [
          'Die meisten Menschen spüren jahrelang keine Symptome. Treten akute Symptome auf, können sie umfassen:',
        ],
        bullets: [
          'Müdigkeit oder allgemeine Schwäche.',
          'Appetitlosigkeit, Übelkeit oder Erbrechen.',
          'Bauchschmerzen.',
          'Fieber oder Gelenkschmerzen.',
          'Dunkler Urin oder helle Stühle.',
          'Gelbfärbung von Haut und Augen.',
        ],
      },
      {
        title: 'Tests, Behandlung und Vorbeugung',
        paragraphs: [
          'Tests beginnen in der Regel mit Antikörpern gegen HCV; sind sie positiv, zeigt ein HCV-RNA-Test, ob eine aktive Infektion vorliegt.',
          'Moderne orale Behandlungen heilen in vielen Settings mehr als 95 % der Fälle. Eine zugelassene Impfung gegen Hepatitis C gibt es noch nicht; die Vorbeugung besteht darin, kein Injektionsmaterial und keine mit Blut verunreinigten Gegenstände zu teilen.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Ein Hinweis zur sexuellen Übertragung',
      text: 'Die Wahrscheinlichkeit einer sexuellen Übertragung von Hepatitis C steigt bei Praktiken mit Blutkontakt (etwa Wunden, Blutungen oder bestimmte andere Infektionen).',
    },
    testNameCopy: [
      { label: 'Antikörpertest', value: 'Anti-HCV' },
      { label: 'Bestätigung einer aktiven Infektion', value: 'HCV-RNA' },
    ],
    sourceIds: ['who-hcv', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hepatitis C HCV symptome müdigkeit übelkeit bauchschmerzen dunkler urin helle stühle gelbsucht blut gemeinsame nadeln Anti-HCV HCV-RNA',
  },
  {
    id: 'mpox',
    slug: 'mpox',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Mpox (Affenpocken)',
    englishTag: 'Mpox',
    shortLabel: 'Mpox',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Eine Virusinfektion, die durch engen direkten Hautkontakt mit dem Ausschlag, den Bläschen oder den Flüssigkeiten einer infizierten Person übertragen wird, auch beim Geschlechtsverkehr.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Hautausschlag, Bläschen oder Geschwüre (können im Genitalbereich, am After, im Gesicht, an den Händen oder am Brustkorb auftreten).',
          'Fieber (erhöhte Temperatur).',
          'Geschwollene Lymphknoten.',
          'Manchmal Kopfschmerzen, Muskelschmerzen und Müdigkeit.',
        ],
      },
      {
        title: 'Tests und Vorbeugung',
        paragraphs: [
          'Die Diagnose erfolgt in der Regel über einen direkten Abstrich eines Bläschens oder des Ausschlags zur Laboruntersuchung. Für bestimmte Risikogruppen gibt es eine Impfung gegen Mpox.',
        ],
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Es gibt noch keine antivirale Behandlung mit nachgewiesener Wirksamkeit gegen Mpox; die wesentliche Behandlung ist symptomatisch: Schmerzen und Fieber lindern, ausreichende Ernährung und Flüssigkeitszufuhr sichern, die Haut pflegen, einer sekundären bakteriellen Infektion vorbeugen und eine begleitende Infektion behandeln.',
        ],
        bullets: [
          'Schmerz- und fiebersenkende Mittel wie Paracetamol oder Ibuprofen können bei Bedarf verwendet werden.',
          'Einige Virostatika haben in bestimmten Ländern Notfallzulassungen erhalten und werden in Studien geprüft; sie werden bei schweren oder Hochrisikofällen unter medizinischer Aufsicht eingesetzt.',
          'Schwere Fälle, etwa eine Beteiligung von Auge, Gehirn oder Herz, ein ausgedehnter oder zunehmender Ausschlag, eine stark geschwächte Immunabwehr oder fortgeschrittenes HIV, erfordern eine stationäre Behandlung.',
          'Eine Impfung senkt das Infektionsrisiko vor der Exposition und kann Kontaktpersonen in den ersten Tagen nach der Exposition verabreicht werden (bis zu 14 Tage, wenn keine Symptome bestehen).',
        ],
        note: {
          tone: 'note',
          text: 'Für Diagnose und Behandlungsbegleitung ist eine Fachärztin oder ein Facharzt vorzuziehen, besonders bei ausgedehntem Ausschlag, starken Schmerzen oder Anzeichen einer bakteriellen Infektion.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Vermeiden Sie direkten Hautkontakt mit jedem unerklärten Ausschlag oder Bläschen und suchen Sie eine medizinische Stelle zur Abklärung auf.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 2,
    searchKeywords: 'mpox affenpocken ausschlag bläschen fieber lymphknoten impfung hautkontakt',
  },
  {
    id: 'syphilis',
    slug: 'syphilis',
    category: 'bacterial',
    kicker: 'Bakterielle Infektion',
    title: 'Syphilis',
    englishTag: 'Syphilis',
    shortLabel: 'Syphilis',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Eine bakterielle Infektion durch Treponema pallidum. Sie wird vor allem durch direkten Kontakt mit einem Syphilis-Geschwür bei Vaginal-, Anal- oder Oralverkehr übertragen und kann in der Schwangerschaft von der Mutter auf das ungeborene Kind übergehen.',
    subsections: [
      {
        title: 'Stadien und Symptome',
        bullets: [
          'Primärstadium: ein meist schmerzloses, relativ verhärtetes Geschwür an der Eintrittsstelle der Bakterien, das im Genitalbereich, am After oder im Mund sitzen kann. Das Geschwür kann von selbst verschwinden, was keine Heilung bedeutet.',
          'Sekundärstadium: ein Ausschlag, der auch an Handflächen und Fußsohlen auftreten kann, manchmal mit geschwollenen Lymphknoten, Fieber, Halsschmerzen, Müdigkeit oder fleckigem Haarausfall.',
          'Latenzstadium: keine sichtbaren Symptome, aber die Tests zeigen die Infektion weiterhin an.',
          'Spätstadium: kann Jahre später ohne Behandlung auftreten und Herz, Gefäße oder Nervensystem betreffen.',
        ],
      },
      {
        title: 'Diagnose und Behandlung',
        paragraphs: [
          'Die Diagnose stützt sich in der Regel auf Blutuntersuchungen wie RPR oder VDRL zusammen mit einem geeigneten Bestätigungstest; die Ärztin oder der Arzt bestimmt Stadium und Behandlung. Penicillin ist die Hauptbehandlung, und das Schema hängt von Stadium, Schwangerschaft und Gesundheitszustand ab. Die Infektion ist heilbar, aber Schäden, die vor der Behandlung entstanden sind, können sich nicht immer vollständig zurückbilden.',
          'Behandlung und Nachsorge erfolgen am besten bei einer Fachärztin oder einem Facharzt, weil eine Penicillin-Allergie möglich ist; in diesem Fall wird eine geeignete Alternative verordnet.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Wichtiger Hinweis: Augen, Ohren und Nerven',
      text: 'Syphilis kann in jedem Stadium Auge, Ohr oder Nervensystem betreffen und plötzliche Veränderungen des Sehens oder Hörens, starke Kopfschmerzen oder neurologische Symptome verursachen — diese Situationen erfordern eine sofortige medizinische Abklärung.',
    },
    testNameCopy: [{ label: 'Syphilis-Test', value: 'RPR / VDRL' }],
    sourceIds: ['who-syphilis'],
    symptomTags: ['ulcers-blisters', 'rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'syphilis treponema schmerzloses geschwür ausschlag handflächen fußsohlen lymphknoten latenzstadium nerven auge ohr RPR VDRL penicillin',
  },
  {
    id: 'hpv',
    slug: 'hpv',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Humanes Papillomavirus (HPV)',
    englishTag: 'HPV',
    shortLabel: 'HPV',
    icon: 'dna',
    isInfection: true,
    summary:
      'Eine große Gruppe von Viren, von denen einige Typen durch sexuellen und engen Hautkontakt übertragen werden. Die meisten Infektionen verursachen keine Symptome und verschwinden oder werden in der Mehrzahl der Fälle innerhalb von höchstens zwei Jahren von selbst nicht mehr nachweisbar.',
    subsections: [
      {
        title: 'Symptome und Anzeichen',
        bullets: [
          'Die meisten Infektionen haben keine Symptome und keine sichtbaren Anzeichen.',
          'Es können kleine Genitalwarzen auftreten, einzeln oder mehrfach, flach oder erhaben, manchmal blumenkohlartig.',
          'Die Warzen können im Genitalbereich oder um den After sitzen und manchmal im Mund oder Rachen.',
          'Andere Hochrisikotypen können Zellveränderungen verursachen, aus denen Krebs entstehen kann, etwa Gebärmutterhalskrebs, Analkrebs und bestimmte Mund- und Rachenkrebsarten; diese Veränderungen verursachen oft früh keine Symptome.',
        ],
        note: {
          tone: 'safe',
          text: 'Genitalwarzen bedeuten nicht zwangsläufig einen krebserregenden Hochrisikotyp; die Typen, die Warzen verursachen, sind in der Regel andere als die Hochrisikotypen.',
        },
      },
      {
        title: 'Behandlung und Vorbeugung',
        paragraphs: [
          'Kein Medikament beseitigt das Virus direkt. Warzen können mit Kryotherapie, Kauterisation oder von einer Ärztin oder einem Arzt verordneten lokalen Medikamenten behandelt werden und können nach der Behandlung wieder auftreten. Die Impfung, etwa Gardasil, schützt vor wichtigen HPV-Typen, behandelt aber keine bestehende Infektion. Es gibt keinen einzelnen zugelassenen Test, der alle HPV-Typen bei allen Menschen erkennt; die Untersuchung des Gebärmutterhalses richtet sich nach Alter und lokalen Empfehlungen.',
        ],
      },
    ],
    sourceIds: ['cdc-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'HPV papillomavirus genitalwarzen blumenkohl impfung gardasil gebärmutterhalskrebs',
  },
  {
    id: 'herpes',
    slug: 'herpes',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Herpes simplex',
    englishTag: 'HSV-1 / HSV-2',
    shortLabel: 'Herpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Ein verbreitetes Virus mit zwei Haupttypen: HSV-1 wird vor allem mit Lippenherpes und HSV-2 mit Genitalherpes in Verbindung gebracht, aber beide können Mund oder Genitalbereich infizieren. Das Virus bleibt in den Nerven latent und kann reaktiviert werden.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Kleine Gruppen schmerzhafter Bläschen um den Mund, im Genitalbereich oder am After.',
          'Die Bläschen werden zu oberflächlichen Geschwüren und heilen dann ab.',
          'Juckreiz, Kribbeln oder Brennen, bevor die Geschwüre erscheinen.',
          'Schmerzen beim Wasserlassen, wenn die Läsionen nahe der Harnröhrenöffnung liegen.',
          'Beim ersten Episoden können Fieber, Gliederschmerzen, Kopfschmerzen und geschwollene Lymphknoten auftreten.',
          'Episoden können wiederkehren und werden mit der Zeit oft kürzer oder milder.',
        ],
        note: {
          tone: 'info',
          text: 'Viele Menschen haben keine deutlichen Symptome, und das Virus kann auch ohne sichtbare Geschwüre übertragen werden, wobei das Übertragungsrisiko während einer Episode höher ist.',
        },
      },
      {
        title: 'Diagnose, Behandlung und Vorbeugung',
        paragraphs: [
          'Ein PCR-Abstrich direkt von einem Geschwür oder einem aktiven Bläschen ist eines der wichtigsten Mittel, um eine Herpes-Diagnose zu bestätigen.',
          'Virostatika wie Aciclovir oder Valaciclovir können Dauer und Häufigkeit der Episoden und das Übertragungsrisiko senken, beseitigen das Virus aber nicht. Vermeiden Sie sexuellen oder oralen Kontakt bei Läsionen oder Vorboten und verwenden Sie Schutzmethoden, wohl wissend, dass sie nicht die gesamte Haut abdecken, die das Virus tragen kann.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Herpes-Abstrich von einem aktiven Geschwür', value: 'HSV-PCR (Abstrich)' }],
    sourceIds: ['cdc-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes HSV herpes simplex lippenherpes genitalherpes geschwüre bläschen schmerz juckreiz brennen fieber lymphknoten PCR aciclovir valaciclovir',
  },
  {
    id: 'chlamydia',
    slug: 'chlamydia',
    category: 'bacterial',
    kicker: 'Bakterielle Infektion',
    title: 'Chlamydien',
    englishTag: 'Chlamydia',
    shortLabel: 'Chlamydien',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Eine bakterielle Infektion durch Chlamydia trachomatis, die Gebärmutterhals, Harnröhre, Enddarm oder Rachen betreffen kann. Viele Menschen haben keine Symptome.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Bei Frauen: ungewöhnlicher vaginaler Ausfluss, Brennen beim Wasserlassen, Blutungen zwischen den Perioden oder nach dem Geschlechtsverkehr, Unterbauchschmerzen oder Schmerzen beim Geschlechtsverkehr.',
          'Bei Männern: Ausfluss aus dem Penis, Brennen beim Wasserlassen, seltener Schmerzen oder Schwellung eines oder beider Hoden.',
          'Enddarm-Infektion: Schmerzen, Ausfluss oder Blutungen aus dem After, manchmal ohne Symptome.',
          'Rachen-Infektion: oft ohne Symptome, manchmal Halsschmerzen.',
        ],
        note: {
          tone: 'note',
          text: 'Ohne Behandlung kann sie bei manchen Frauen eine Beckenentzündung und Fruchtbarkeitskomplikationen verursachen und bei Männern eine Nebenhodenentzündung.',
        },
      },
      {
        title: 'Diagnose und Behandlung',
        paragraphs: [
          'Meist wird ein Nukleinsäure-Amplifikationstest (NAAT) verwendet. Die Probe sollte an der Stelle der Exposition genommen werden (Genitalbereich, Enddarm oder Rachen), weil ein einfacher Urintest bei oraler oder analer Exposition nicht immer ausreicht.',
          'Chlamydien werden mit Antibiotika behandelt, die die Ärztin oder der Arzt auswählt. Partnerinnen und Partner sollten untersucht und bei Bedarf behandelt werden, und Geschlechtsverkehr sollte bis zum Ende der Behandlung nach ärztlicher Anweisung vermieden werden.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Chlamydien-Test', value: 'Chlamydia NAAT' }],
    sourceIds: ['cdc-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'chlamydien chlamydia trachomatis ausfluss brennen beim wasserlassen hodenschmerz beckenschmerz blutungen zwischen den perioden enddarm NAAT probe',
  },
  {
    id: 'gonorrhea',
    slug: 'gonorrhea',
    category: 'bacterial',
    kicker: 'Bakterielle Infektion',
    title: 'Gonorrhoe (Tripper)',
    englishTag: 'Gonorrhea',
    shortLabel: 'Gonorrhoe',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Eine bakterielle Infektion durch Neisseria gonorrhoeae, die Genitalbereich, Enddarm, Rachen und Augen betreffen kann. Sie kann symptomlos verlaufen, besonders bestimmte Infektionen des Gebärmutterhalses oder des Rachens.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Bei Männern: weißlicher, gelber oder grünlicher Ausfluss aus dem Penis, Brennen oder Schmerzen beim Wasserlassen, manchmal Hoden- oder Hodensackschmerzen.',
          'Bei Frauen: vermehrter oder veränderter vaginaler Ausfluss, Brennen beim Wasserlassen, Blutungen zwischen den Perioden oder nach dem Geschlechtsverkehr, Unterbauch- oder Beckenschmerzen.',
          'Enddarm: Ausfluss, Juckreiz, Schmerzen, Blutungen oder Schmerzen beim Stuhlgang.',
          'Rachen: Entzündung oder Halsschmerzen möglich, oft aber symptomlos.',
        ],
        note: {
          tone: 'note',
          text: 'Eine unbehandelte Infektion kann eine Beckenentzündung oder Fruchtbarkeitskomplikationen verursachen und seltener auf Blut oder Gelenke übergehen. Die Antibiotikaresistenz nimmt zu, deshalb keine Antibiotika auf eigene Faust.',
        },
      },
      {
        title: 'Diagnose und Behandlung',
        paragraphs: [
          'Die Diagnose stützt sich in der Regel auf einen NAAT an der Stelle der Exposition (Genitalbereich, Rachen oder Enddarm); ein einfacher Urintest reicht nicht immer. Die Ärztin oder der Arzt bestimmt die Behandlung nach den neuesten Empfehlungen und der Resistenzlage, und auch ein Chlamydien-Test kann nötig sein.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonorrhoe-Test', value: 'Gonorrhea NAAT' }],
    sourceIds: ['cdc-gonorrhea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'gonorrhoe tripper neisseria eitriger ausfluss gelb grün brennen beim wasserlassen hoden becken enddarm halsschmerzen auge resistenz antibiotika NAAT',
  },
  {
    id: 'mgen',
    slug: 'mgen',
    category: 'bacterial',
    kicker: 'Bakterielle Infektion',
    title: 'Mycoplasma genitalium',
    englishTag: 'Mycoplasma genitalium',
    shortLabel: 'Mykoplasmen',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Ein Bakterium, das Gebärmutterhals oder Harnröhre und manchmal den Enddarm betreffen kann. Es wird vor allem durch Vaginal- oder Analverkehr übertragen, und die Rolle der oralen Übertragung ist noch nicht geklärt.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Vaginaler Ausfluss oder Ausfluss aus dem Penis.',
          'Brennen oder Schmerzen beim Wasserlassen.',
          'Blutungen nach dem Geschlechtsverkehr oder zwischen den Perioden bei manchen Frauen.',
          'Beckenschmerzen oder Anzeichen einer Zervizitis in manchen Fällen.',
          'Viele Infektionen verursachen keine Symptome.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Wichtiger Hinweis zu Test und Behandlung',
      text: 'Ein molekularer Test wird eingesetzt, wenn es einen medizinischen Grund gibt. Das Bakterium kann gegen bestimmte Antibiotika resistent sein; deshalb muss die Ärztin oder der Arzt die Behandlung festlegen, und ein Test auf gut Glück oder eine Selbstbehandlung ist nicht ratsam.',
    },
    testNameCopy: [{ label: 'Mykoplasmen-Test', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'mycoplasma genitalium mykoplasmen ausfluss brennen beim wasserlassen blutungen nach dem geschlechtsverkehr gebärmutterhals harnröhre resistenz antibiotika',
  },
  {
    id: 'chancroid',
    slug: 'chancroid',
    category: 'bacterial',
    kicker: 'Seltenere bakterielle Infektion',
    title: 'Weicher Schanker',
    englishTag: 'Chancroid',
    shortLabel: 'Weicher Schanker',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Eine seltenere bakterielle Infektion, die durch sexuellen Kontakt übertragen wird und sich meist durch ein schmerzhaftes Genitalgeschwür zeigt, manchmal mit schmerzhafter Schwellung der Leistenlymphknoten.',
    callout: {
      tone: 'info',
      text: 'Jedes Genitalgeschwür erfordert eine medizinische Abklärung und Tests, weil das Aussehen des Geschwürs allein den weichen Schanker nicht von Syphilis und Herpes unterscheiden kann.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 1,
    searchKeywords: 'weicher schanker schmerzhaftes geschwür geschwollene leistenlymphknoten genitalgeschwür',
  },
  {
    id: 'lgv',
    slug: 'lgv',
    category: 'bacterial',
    kicker: 'Seltenere bakterielle Infektion',
    title: 'Lymphogranuloma venereum (LGV)',
    englishTag: 'LGV',
    shortLabel: 'LGV',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Eine bakterielle Infektion durch bestimmte Chlamydien-Typen. Sie kann ein kleines, vorübergehendes Genitalgeschwür, eine schmerzhafte Lymphknotenschwellung oder Entzündung, Schmerzen oder Ausfluss im Enddarm verursachen.',
    callout: {
      tone: 'info',
      text: 'Jeder anhaltende Analschmerz oder jede Lymphknotenschwellung erfordert eine medizinische Abklärung und spezielle Tests, weil Aussehen und Symptome allein die Ursache nicht erkennen lassen.',
    },
    sourceIds: ['who-sti', 'cdc-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 1,
    searchKeywords: 'LGV lymphogranuloma venereum chlamydien proktitis analschmerz lymphknoten',
  },
  {
    id: 'trich',
    slug: 'trich',
    category: 'parasitic',
    kicker: 'Parasitäre Infektion',
    title: 'Trichomoniasis',
    englishTag: 'Trichomoniasis',
    shortLabel: 'Trichomoniasis',
    icon: 'bug',
    isInfection: true,
    summary:
      'Eine parasitäre Infektion durch Trichomonas vaginalis, die vor allem durch sexuellen Kontakt übertragen wird. Die meisten Menschen haben keine Symptome.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Bei Frauen: vermehrter, dünnflüssiger, gelber oder grünlicher vaginaler Ausfluss, manchmal deutlich unangenehm riechend; Juckreiz, Rötung oder Schmerzen im Genitalbereich; Brennen beim Wasserlassen oder Schmerzen beim Geschlechtsverkehr.',
          'Bei Männern: Juckreiz oder Reizung im Penis, Brennen nach dem Wasserlassen oder nach der Ejakulation oder Ausfluss aus dem Penis.',
        ],
      },
      {
        title: 'Tests',
        paragraphs: [
          'Die Diagnose stützt sich auf eine Laboruntersuchung einer Probe oder eines Abstrichs (etwa NAAT), und es kann auch gleichzeitig auf andere sexuell übertragbare Infektionen getestet werden.',
        ],
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Die Symptome können kommen und gehen, und die Infektion kann ohne Behandlung bestehen bleiben. Sie wird mit einem von einer Ärztin oder einem Arzt verordneten Antiparasitikum behandelt, und die Partnerin oder der Partner beziehungsweise die Partner sollten untersucht werden, um eine erneute Infektion zu vermeiden.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'trichomoniasis trichomonas parasit schaumiger ausfluss geruch juckreiz rötung brennen beim wasserlassen schmerz ejakulation',
  },
  {
    id: 'other',
    slug: 'other',
    category: 'parasitic',
    kicker: 'Parasitäre und Hautinfektionen',
    title: 'Weitere Infektionen bei sexuellem Kontakt',
    englishTag: 'Filzläuse / Krätze / Molluscum',
    shortLabel: 'Weitere Hautinfektionen',
    icon: 'bug',
    isInfection: true,
    summary:
      'Neben den wichtigsten Infektionen gibt es Parasiten und Hauterkrankungen, die bei engem Hautkontakt übertragen werden können, auch wenn sie nicht alle auf sexuelle Übertragung beschränkt sind.',
    subsections: [
      {
        title: 'Filzläuse',
        paragraphs: [
          'Kleine Insekten, die in den Schamhaaren leben und durch engen Körperkontakt oder manchmal durch gemeinsame Kleidung und Bettwäsche übertragen werden. Die Hauptsymptome sind starker Juckreiz und das Vorhandensein von Insekten oder kleinen Eiern an den Haaren. Die Behandlung erfordert ein spezielles Präparat und das Waschen von Kleidung und Bettwäsche nach den Hinweisen der Apotheke oder der Ärztin beziehungsweise des Arztes.',
        ],
      },
      {
        title: 'Krätze',
        paragraphs: [
          'Verursacht von einer winzigen Milbe, die sich in die oberste Hautschicht gräbt. Sie wird vor allem durch direkten, längeren Hautkontakt übertragen und kann beim Geschlechtsverkehr auftreten. Sie verursacht starken Juckreiz, der nachts stärker ist, sowie einen Ausschlag oder feine Gänge zwischen den Fingern oder um das Handgelenk, die Taille und den Genitalbereich. Die betroffene Person und enge Kontaktpersonen sollten gleichzeitig untersucht und behandelt werden.',
        ],
      },
      {
        title: 'Molluscum contagiosum',
        paragraphs: [
          'Eine virale Hautinfektion, die kleine, runde, glatte Knötchen verursacht, oft mit einer zentralen Delle. Sie kann durch direkten Hautkontakt übertragen werden, auch beim Sex, ist aber nicht auf sexuelle Übertragung beschränkt.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    symptomTags: ['rash'],
    readingMinutes: 2,
    searchKeywords:
      'weitere infektionen filzläuse krätze molluscum contagiosum juckreiz nachts glatte knötchen',
  },
  {
    id: 'lookalikes',
    slug: 'lookalikes',
    category: 'lookalikes',
    kicker: 'Nicht zwingend sexuell übertragbar',
    title: 'Erkrankungen, die STIs ähneln',
    englishTag: 'BV / Candidose / HWI',
    shortLabel: 'Ähnliche Erkrankungen',
    icon: 'stethoscope',
    summary:
      'Manche häufigen Symptome wie Ausfluss, Juckreiz oder Brennen beim Wasserlassen können von Erkrankungen kommen, die nicht zwingend sexuell übertragbar sind. Die medizinische Abklärung ist der verlässliche Weg, sie zu unterscheiden.',
    subsections: [
      {
        title: 'Bakterielle Vaginose (BV)',
        paragraphs: [
          'Sie entsteht durch ein Ungleichgewicht der natürlicherweise in der Scheide vorhandenen Bakterien und nicht durch eine STI im klassischen Sinn. Sie kann ungewöhnlichen Ausfluss oder Geruch verursachen und manchmal gar keine Symptome.',
        ],
      },
      {
        title: 'Candidose (Pilzinfektion)',
        paragraphs: [
          'Eine häufige Pilzinfektion, die Juckreiz, Rötung oder ungewöhnlichen Ausfluss verursachen kann. Sie ist nicht zwingend sexuell übertragbar und kann mit verschiedenen Faktoren zusammenhängen, etwa Antibiotika oder hormonellen Veränderungen.',
        ],
      },
      {
        title: 'Harnwegsinfekt (HWI)',
        paragraphs: [
          'Kann Brennen beim Wasserlassen, häufigen Harndrang oder Unterbauchschmerzen verursachen — Symptome, die Chlamydien oder Gonorrhoe ähneln. Er ist nicht zwingend sexuell übertragbar und erfordert in der Regel eine Urinuntersuchung und eine medizinische Abklärung.',
        ],
      },
    ],
    callout: {
      tone: 'safe',
      title: 'Ein beruhigender Hinweis',
      text: 'Brennen, Juckreiz oder Ausfluss bedeuten nicht automatisch eine STI. Eine ruhige medizinische Untersuchung hilft, die tatsächliche Ursache zu finden und die passende Behandlung zu erhalten.',
    },
    symptomTags: ['discharge', 'burning-urine', 'pain'],
    readingMinutes: 2,
    searchKeywords:
      'ähnliche erkrankungen bakterielle vaginose BV candidose pilz harnwegsinfekt HWI brennen beim wasserlassen juckreiz ausfluss',
  },
];
