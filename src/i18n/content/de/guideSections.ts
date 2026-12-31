import type { GuideCategory, GuideSection } from '../../../data/types';
import { oralSectionDe } from './oral';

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
    id: 'conscription-exemption',
    slug: 'conscription-exemption',
    category: 'basics',
    kicker: 'Rechte und Verfahren in Ägypten',
    title: 'Wehrpflicht für Menschen mit HIV',
    englishTag: 'Conscription exemption — Egypt',
    shortLabel: 'Wehrpflicht und Befreiung',
    icon: 'scale',
    summary:
      'Die Verfahren zur Befreiung von der Wehrpflicht für Menschen mit HIV in Ägypten, Schritt für Schritt, wie sie auf einem Aufklärungsplakat aus der Community dargestellt sind, mit Tipps zum Schutz Ihrer Privatsphäre bei Untersuchungen und Tests. Die Verfahren können sich ändern, prüfen Sie daher vor Beginn die aktuellen Schritte.',
    subsections: [
      {
        title: 'Das Befreiungsverfahren Schritt für Schritt',
        bullets: [
          'Überweisung an eine höhere Kommission und Untersuchung durch einen Arzt; Sie können mit dem Arzt über Ihre Situation sprechen und dabei Ihre Privatsphäre wahren, wenn Ihr Testergebnis gezeigt wird.',
          'Es wird eine Blutprobe für den Virustest entnommen.',
          'Unterschrift in einem Register, und Ihr Papier wird rot gestempelt.',
          'Untersuchung in allen anderen Kliniken.',
          'Abgabe des Form 110 und der Karte für die höhere Kommission für Innere Medizin sowie zweier Kopien Ihres Personalausweises (beide Seiten der Karte auf derselben Seite).',
          'Erhalt eines blauen Formulars, das Ihren Gesundheitszustand angibt.',
          'Zum Kobri El-Qobba Hospital für den Test gehen.',
          'Erhalt einer grünen Karte „aus medizinischen Gründen untauglich“ bei der Einberufung; bitten Sie darum, dass der Satz „unfähig, seinen Lebensunterhalt zu verdienen“ geändert wird, wenn er darauf steht.',
          'Ein medizinisches Formular kaufen und ausfüllen.',
        ],
        note: {
          tone: 'info',
          text: 'Diese Schritte entsprechen einem Aufklärungsplakat, das Menschen mit HIV aus eigener Erfahrung geteilt haben; sie sind keine Rechtsberatung und garantieren kein bestimmtes Ergebnis.',
        },
      },
      {
        title: 'Tipps zum Schutz der Privatsphäre',
        bullets: [
          'Lesen Sie das Testergebnis nicht laut vor dem Pflegepersonal vor.',
          'Sie müssen nicht zur Behörde gehen, wenn Sie als Offizier nominiert werden, da Sie bereits von der höheren Kommission untersucht wurden.',
          'Sie können darum bitten, unter vier Augen mit dem Arzt zu sprechen, wenn Ihr Testergebnis gezeigt wird, um Ihre Privatsphäre zu schützen.',
        ],
      },
      {
        title: 'Bevor Sie beginnen',
        paragraphs: [
          'Die Verfahren zur Einberufung und Befreiung können sich von Zeit zu Zeit ändern, und Einzelheiten können von Ort zu Ort unterschiedlich sein. Prüfen Sie vor Beginn die aktuellen Schritte bei der Einberufungsbehörde oder einer vertrauenswürdigen Organisation, und wenn Sie Rat oder Orientierung brauchen, kann Merit Ihnen über WhatsApp helfen.',
        ],
      },
    ],
    symptomTags: [],
    readingMinutes: 3,
    searchKeywords:
      'wehrpflicht befreiung militär Ägypten menschen mit HIV höhere kommission Kobri El-Qobba untauglich Form 110 grüne karte conscription exemption military Egypt HIV تجنيد إعفاء متعايشين',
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
        title: 'Wann sollte man sich testen lassen?',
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
          text: 'Das Zeitfenster hängt von Testart und Probe ab, und ein negatives Ergebnis vor Ablauf des Fensters ist nicht endgültig; testen Sie erneut, sobald der passende Zeitraum für diesen Test vorbei ist, und folgen Sie dem Nachtest-Zeitplan Ihrer Ärztin oder Ihres Arztes, abhängig vom Datum der Exposition und der Testart.',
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
      {
        title: 'Erwerbsunfähigkeitsrente und soziale Unterstützung',
        paragraphs: [
          'Wenn Ihr Gesundheitszustand bedeutet, dass es keine Arbeit gibt, die zu Ihnen passt, beschreiben in der Community in Ägypten geteilte Verfahren zwei Wege zu finanzieller Unterstützung. Dies ist eine allgemeine Information und keine Rechtsberatung.',
        ],
        bullets: [
          'Wenn Sie eine Versicherungsakte haben: Gehen Sie zum Versicherungsbezirk, der die Akte der versicherten Person führt, und reichen Sie einen Antrag ein, der fünfköpfigen Kommission vorgestellt zu werden, und fügen Sie einen Bericht eines Fieberkrankenhauses bei, der die HIV-Infektion ausweist.',
          'Wenn Sie keine Versicherungsakte haben oder als Begünstigter eines verstorbenen Elternteils eine Rente erhalten: Sie können die Takaful-wa-Karama-Rente für Menschen mit chronischen Krankheiten über die Sozialeinheit Ihres Wohnorts beantragen, mit Kopien eines gültigen nationalen Personalausweises, eines Berichts eines Fieberkrankenhauses, der die HIV-Infektion ausweist, und den Antragsangaben des Programms zu den sozialen Verhältnissen der Familie. Die Familie oder die Person muss unter der Armutsgrenze liegen und darf kein festes monatliches Einkommen, keine Versicherungsrente und keine monatliche Sozialhilfe erhalten.',
        ],
        note: {
          tone: 'note',
          text: 'Verfahren und Bedingungen können sich ändern; prüfen Sie daher vor der Antragstellung die aktuellen Schritte und Unterlagen beim Versicherungsbezirk oder bei der Sozialeinheit. Merit kann Sie beraten und Ihnen über WhatsApp den richtigen Weg weisen.',
        },
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Mögliche Exposition in den letzten 72 Stunden?',
      text: 'Gehen Sie jetzt zur nächsten medizinischen Einrichtung, die abklären kann, ob Sie eine PEP brauchen, ohne auf Symptome oder ein Testergebnis zu warten, und schreiben Sie uns gleichzeitig per WhatsApp an 01155890128, denn Merit stellt PEP kostenlos bereit und jede Stunde zählt.',
    },
    testNameCopy: [
      { label: 'Nukleinsäuretest', value: 'HIV NAT' },
      { label: 'Labor-Antigen-/Antikörpertest', value: 'HIV Ag/Ab (4. Gen.)' },
    ],
    sourceIds: ['aidsmap-hiv-testing', 'aidsmap-pep', 'aidsmap-prep', 'aidsmap-uu', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'HIV immundefizienz aids immunität CD4 fieber ausschlag lymphknoten nachtschweiß gewichtsverlust PrEP PEP 2-1-1 I=I fenster 10 33 14 28 56 NAT PCR schnelltest erwerbsunfähigkeitsrente Takaful wa Karama soziale unterstützung',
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
          'Die Impfung wird für Menschen mit höherem Risiko empfohlen: Männer, die Sex mit Männern haben, Menschen, die Drogen injizieren, Menschen mit chronischer Lebererkrankung oder HIV, Reisende in Gebiete mit Verbreitung des Virus und Haushaltskontakte einer infizierten Person. Zwei Dosen über 6 Monate.',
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
          'Vermeiden Sie unnötige Medikamente, die die Leber belasten können, darunter Paracetamol (Acetaminophen); eine entzündete Leber verarbeitet es anders, daher nur nach ärztlichem Rat einnehmen.',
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
        bullets: [
          'Die Impfung ist für Erwachsene verfügbar: 3 Dosen über 6 Monate (0, 1 und 6) bei den meisten Impfstoffen, manche brauchen nur zwei Dosen; folgen Sie dem Schema Ihrer Ärztin oder Ihres Arztes.',
          'Eine Schwangere braucht einen HBsAg-Test, und ein Baby einer Virusträgerin erhält die Impfung zusammen mit Immunglobulin in den ersten Stunden nach der Geburt.',
          'Ein ungeimpfter Partner, der sexuell einer infizierten Person ausgesetzt war, braucht eine rasche Impfung und manchmal Immunglobulin, je nach ärztlicher Einschätzung.',
          'Die Inkubation dauert im Mittel 90 Tage (60 bis 150), daher kann ein sehr früher Test die Infektion nicht zeigen; wann erneut getestet wird, legt die Ärztin oder der Arzt fest.',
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
        bullets: [
          'Fensterperiode: HCV-RNA ist etwa 1 bis 2 Wochen nach der Exposition nachweisbar, Antikörper gegen HCV können 8 bis 11 Wochen brauchen; ein frühes negatives Ergebnis schließt eine Infektion nicht aus.',
          'In Ägypten hat die Kampagne "100 Millionen Seha" kostenlose Tests und Behandlung von Hepatitis C ausgeweitet, und die Weltgesundheitsorganisation hat Ägypten als erstes Land in der "Gold-Stufe" auf dem Weg zur Eliminierung des Virus anerkannt (2023).',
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
          'Schmerz- und fiebersenkende Mittel wie Paracetamol oder Ibuprofen können bei Bedarf verwendet werden, außer bei Hepatitis oder einer Lebererkrankung; dann gelten die Anweisungen der Ärztin oder des Arztes.',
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
        bullets: [
          'In der Schwangerschaft ist Penicillin die einzige Therapie mit belegter Wirksamkeit; bei einer Penicillinallergie wird im Krankenhaus eine Desensibilisierung durchgeführt und dann Penicillin gegeben. Es wird in der Schwangerschaft nicht durch ein anderes Medikament ersetzt.',
          'Bei primärer Syphilis kann der Bluttest in den ersten Tagen des Geschwürs negativ sein; ist das Geschwür verdächtig und der Test negativ, wiederholt die Ärztin oder der Arzt den Test oder stützt sich auf die klinische Untersuchung.',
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
        bullets: [
          'Eine regelmäßige Vorsorge am Gebärmutterhals wird von 21 bis 65 Jahren empfohlen: Abstrich alle 3 Jahre oder HPV-Test alle 5 Jahre, je nach lokaler Empfehlung.',
          'Die Impfung wird für Mädchen und Jungen mit 11-12 Jahren empfohlen, kann ab 9 beginnen und ist bis 26 verfügbar für alle, die sie früher nicht hatten; ab 26 entscheidet man gemeinsam mit der Ärztin oder dem Arzt.',
        ],
      },
    ],
    sourceIds: ['aidsmap-hpv'],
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
      'Ein verbreitetes Virus mit zwei Haupttypen: HSV-1 wird vor allem mit Lippenherpes und HSV-2 mit Genitalherpes in Verbindung gebracht, aber beide können Mund oder Genitalbereich infizieren. Das Virus bleibt in den Nerven latent und kann reaktiviert werden. Speziell zum Genitalherpes siehe den separaten Leitfadenartikel „Genitalherpes“.',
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
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpes HSV herpes simplex lippenherpes genitalherpes geschwüre bläschen schmerz juckreiz brennen fieber lymphknoten PCR aciclovir valaciclovir',
  },
  {
    id: 'genital-herpes',
    slug: 'genital-herpes',
    category: 'viral',
    kicker: 'Virale Infektion',
    title: 'Genitalherpes',
    englishTag: 'Genital HSV-1 / HSV-2',
    shortLabel: 'Genitalherpes',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Eine verbreitete Virusinfektion der Genitalien, des Afters und der umliegenden Haut, verursacht durch die Herpes-simplex-Viren HSV-1 und HSV-2; beide Typen können Genitalherpes verursachen. Das Virus bleibt in den Nerven latent und Ausbrüche können von Zeit zu Zeit wiederkehren, und viele Menschen haben keine deutlichen Symptome. Zum Herpes im Allgemeinen und zum Lippenherpes im Besonderen siehe den separaten Leitfadenartikel „Herpes simplex“.',
    subsections: [
      {
        title: 'Mögliche Symptome',
        bullets: [
          'Kleine Gruppen schmerzhafter Bläschen an den Genitalien, am After, am Gesäß oder an den oberen Oberschenkeln, die zu oberflächlichen Geschwüren werden und dann abheilen.',
          'Juckreiz, Kribbeln, Brennen oder Schmerzen in dem Bereich, bevor die Bläschen erscheinen; diese Vorboten gehen einem Ausbruch oft voraus.',
          'Schmerzen oder Brennen beim Wasserlassen, wenn die Läsionen nahe der Harnröhrenöffnung liegen, und manchmal ungewöhnlicher Ausfluss.',
          'Beim ersten Ausbruch können die Symptome schwerer sein: Fieber, Kopfschmerzen, Gliederschmerzen und schmerzhaft geschwollene Lymphknoten in der Leiste.',
          'Wiederkehrende Ausbrüche sind meist kürzer und milder als der erste Ausbruch und können mit der Zeit nachlassen.',
        ],
        note: {
          tone: 'info',
          text: 'Viele Menschen haben nie deutliche Symptome, oder sie sind zu mild, um bemerkt zu werden, und das Virus kann auch ohne sichtbare Läsionen übertragen werden, wobei das Übertragungsrisiko während eines Ausbruchs höher ist.',
        },
      },
      {
        title: 'Diagnose und Vorbeugung',
        paragraphs: [
          'Ein PCR-Abstrich direkt von einem aktiven Bläschen oder einer aktiven Läsion ist eines der wichtigsten Mittel, um Genitalherpes zu bestätigen und seinen Typ zu bestimmen; suchen Sie daher früh während eines Ausbruchs eine Abklärung auf. Bluttests werden meist nicht routinemäßig eingesetzt, und eine routinemäßige Untersuchung auf sexuell übertragbare Infektionen umfasst Herpes möglicherweise nicht, wenn Sie keine Symptome erwähnen.',
          'Vermeiden Sie vaginalen, analen und oralen Sex während der Vorboten und Läsionen, bis sie vollständig abgeheilt sind. Kondome senken das Übertragungsrisiko, beseitigen es aber nicht, weil sie nicht die gesamte Haut abdecken, die das Virus tragen kann.',
        ],
      },
      {
        title: 'Die Infektion',
        paragraphs: [
          'Genitalherpes wird durch Kontakt mit Haut oder Schleimhäuten übertragen, die das Virus tragen, bei vaginalem, analem oder oralem Sex; Lippenherpes bei einer Partnerin oder einem Partner kann beim Oralsex auf die Genitalien übergehen, und auch das Umgekehrte ist möglich. Das Virus kann von der Haut ohne sichtbare Läsionen ausgeschieden und übertragen werden, ohne dass es eine der beiden Personen weiß, aber das Übertragungsrisiko ist während eines Ausbruchs oder wenn vorher Kribbeln und Brennen gespürt werden, viel höher.',
        ],
        bullets: [
          'Viele Menschen haben nie Symptome; bei manchen erscheint der erste Ausbruch innerhalb von Tagen nach der Infektion, bei anderen kommt der erste wahrnehmbare Ausbruch Jahre später, sodass Zeitpunkt und Quelle der Infektion meist nicht bestimmt werden können, und ein Ausbruch bedeutet nicht unbedingt eine kürzliche Infektion oder Untreue der Partnerin oder des Partners.',
          'Das Virus bleibt lebenslang in den Nerven latent und kann von Zeit zu Zeit reaktiviert werden; Genitalherpes durch HSV-2 kehrt meist häufiger wieder als Genitalherpes durch HSV-1.',
          'Die Erkrankung kann bei geschwächter Immunität schwerer verlaufen, mit ausgedehnten, langsam heilenden oder sich ausbreitenden Läsionen. Das Virus kann während der Geburt auf ein Neugeborenes übergehen, besonders bei einer Erstinfektion kurz vor der Entbindung oder aktiven Läsionen, und das kann für das Baby gefährlich sein.',
          'Suchen Sie schnell eine Abklärung bei den ersten schmerzhaften Bläschen oder Läsionen auf, damit ein Abstrich genommen werden kann, solange sie aktiv sind, und sagen Sie der Ärztin oder dem Arzt, wenn Sie schwanger sind oder eine geschwächte Immunität haben.',
        ],
      },
      {
        title: 'Behandlung',
        paragraphs: [
          'Keine Behandlung beseitigt das Virus endgültig, aber Virostatika wie Aciclovir oder Valaciclovir helfen, Ausbrüche zu bewältigen. Sie können zu Beginn jedes Ausbruchs eingenommen werden, um ihn zu verkürzen und seine Schwere zu verringern, oder täglich als Suppressionstherapie, wenn Ausbrüche häufig oder schwer sind, oder um die Wahrscheinlichkeit zu senken, das Virus an eine Partnerin oder einen Partner weiterzugeben.',
        ],
        bullets: [
          'Beginnen Sie die Behandlung beim ersten Kribbeln, Brennen oder Erscheinen von Bläschen nach dem ärztlichen Plan; je früher sie beginnt, desto mehr hilft sie. Warten Sie nicht, wenn es ein erster oder schwerer Ausbruch ist oder bei geschwächter Immunität oder Schwangerschaft.',
          'Schmerzmittel, lockere Kleidung, sanfte Hygiene und genügend Flüssigkeit helfen, und Wasser über den Bereich zu gießen, während Sie Wasser lassen, kann Schmerzen durch Läsionen verringern. Platzen Sie Bläschen nicht auf, waschen Sie sich nach dem Berühren des Bereichs die Hände und berühren Sie Ihre Augen nicht.',
          'Vermeiden Sie oralen, vaginalen und analen Sex während der Vorboten und Läsionen, bis sie vollständig abgeheilt sind; Kondome senken das Risiko, beseitigen es aber nicht.',
          'Sagen Sie es Ihrer Partnerin oder Ihrem Partner, damit sie oder er weiß, worauf zu achten ist, und eine Abklärung aufsuchen kann, wenn Symptome auftreten; eine Partnerin oder ein Partner ohne Symptome braucht meist keine routinemäßige vorbeugende Behandlung, und eine tägliche Suppressionstherapie kann besprochen werden, wenn die Partnerin oder der Partner nicht infiziert ist oder die Angst vor Übertragung groß ist.',
        ],
      },
      {
        title: 'Nach der Infektion',
        paragraphs: [
          'Genitalherpes ist sehr verbreitet und bewältigbar, und er mindert Ihren Wert nicht und bedeutet nicht, dass Ihr Sexleben vorbei ist. Es einer Partnerin oder einem Partner vor dem Sex zu sagen, schafft Vertrauen und ermöglicht gemeinsame Entscheidungen über Vorbeugung und Behandlung.',
        ],
        bullets: [
          'Ausbrüche werden mit der Zeit oft seltener oder milder. Manche Menschen bemerken Auslöser wie Krankheit, Müdigkeit, Stress, Reibung oder Menstruation; sie zu bemerken hilft bei der Planung und ist kein Grund, sich selbst die Schuld zu geben.',
          'Wenn Ausbrüche häufig oder schwer sind oder Ihr Gefühls- oder Sexleben beeinträchtigen, besprechen Sie eine tägliche Suppressionstherapie mit einer Ärztin oder einem Arzt und überprüfen Sie sie von Zeit zu Zeit.',
          'Sagen Sie Ihrer Schwangerschaftsbetreuung von einer früheren Genitalherpes-Erkrankung, auch wenn sie lange zurückliegt, und kontaktieren Sie sie sofort, wenn ein erster Ausbruch während der Schwangerschaft auftritt oder Symptome nahe der Entbindung erscheinen, damit Behandlung und Geburt bei Bedarf geplant werden können.',
          'Suchen Sie dringend Hilfe auf, wenn Sie kein Wasser lassen können, oder bei Augenschmerzen oder -rötung, Lichtempfindlichkeit oder einer Sehveränderung, starken Kopfschmerzen, Nackensteifigkeit oder Verwirrtheit, sich ausbreitenden oder nicht heilenden Läsionen oder jeglichen Bläschen oder Fieber bei einem Neugeborenen.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Herpes-Abstrich von einer aktiven Genitalläsion', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'genitalherpes HSV-2 HSV-1 genitalgeschwüre bläschen schmerz juckreiz brennen kribbeln wiederkehrender ausbruch PCR aciclovir valaciclovir partner schwangerschaft neugeborenes',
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
        bullets: [
          'Etwa 3 Monate nach der Behandlung erneut testen, auch wenn der Partner behandelt wurde.',
          'Partner der letzten 60 Tage brauchen Test und vorbeugende Behandlung und sollten bis zum Abschluss der Behandlung keinen Sex haben.',
          'Bei der Diagnose werden auch HIV, Gonorrhoe und Syphilis getestet.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Chlamydien-Test', value: 'Chlamydia NAAT' }],
    sourceIds: ['aidsmap-chlamydia'],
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
        bullets: [
          'Etwa 3 Monate nach der Behandlung erneut testen, auch wenn der Partner behandelt wurde.',
          'Partner der letzten 60 Tage brauchen Test und vorbeugende Behandlung und sollten bis zum Abschluss der Behandlung keinen Sex haben.',
          'Bei der Diagnose werden auch HIV, Chlamydien und Syphilis getestet.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Gonorrhoe-Test', value: 'Gonorrhea NAAT' }],
    sourceIds: ['aidsmap-gonorrhoea'],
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
    sourceIds: ['who-sti', 'aidsmap-chlamydia'],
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
        bullets: [
          'Bei Frauen wird der Test etwa 3 Monate nach der Behandlung wiederholt.',
          'Bei Frauen ist die Mehrfachdosis (Metronidazol 500 mg zweimal täglich über 7 Tage) besser als eine Einzeldosis.',
          'Trichomoniasis erhöht das HIV-Risiko etwa um das 1,5-Fache.',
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
  { ...oralSectionDe, slug: 'oral' },
  {
    id: "anal-fissure-hemorrhoids",
    slug: "anal-fissure-hemorrhoids",
    category: "lookalikes",
    kicker: "Keine sexuell übertragbare Infektion",
    title: "Analfissur und Hämorrhoiden",
    englishTag: "Anal fissure / Haemorrhoids",
    shortLabel: "Fissur & Hämorrhoiden",
    icon: "stethoscope",
    summary: "Eine Analfissur ist ein kleiner Riss in der Schleimhaut des Afters, Hämorrhoiden sind geschwollene Venen um oder im After. Beide sind häufig und keine sexuell übertragbaren Infektionen, können aber damit verwechselt werden; die ärztliche Untersuchung unterscheidet sie.",
    subsections: [
      {
        title: "Aussehen und Gefühl",
        bullets: [
          "Fissur: kleiner Schnitt, hellrotes Blut auf dem Papier, stechender Schmerz oder Brennen beim und nach dem Stuhlgang. Hämorrhoiden: Schwellung oder weicher Knoten, Blutung manchmal ohne Schmerz, oder sehr schmerzhaft bei einem Blutgerinnsel. Hämorrhoiden sehen manchmal HPV ähnlich und können mit Genitalwarzen verwechselt werden; die Untersuchung unterscheidet sie. Das Aussehen allein reicht nicht zur Diagnose."
        ]
      },
      {
        title: "Ursachen und Risiko",
        bullets: [
          "Eine Fissur entsteht meist durch harten Stuhl, Verstopfung und Pressen, wiederholten Durchfall oder Reibung; Analsex ohne genug Gleitgel kann verletzen. Hämorrhoiden verschlimmern sich durch Verstopfung, Pressen, langes Sitzen auf der Toilette, Schwangerschaft und Übergewicht. Eine Analfissur kann das HIV-Risiko erhöhen: offene Haut und Blut erleichtern dem Virus den Eintritt, besonders bei Analsex ohne Kondom. Analsex bis zur Heilung aufschieben."
        ]
      },
      {
        title: "Behandlung und Pflege",
        bullets: [
          "Weicher Stuhl ohne Pressen: Ballaststoffe, Wasser, Bewegung. Warme Sitzbäder und sanfte Reinigung mit Wasser helfen. Cremes, Zäpfchen oder Abführmittel nicht lange selbst anwenden; der Arzt wählt die Behandlung, manche Fälle brauchen einen Eingriff oder Operation. Wir empfehlen einen Haut- und Geschlechtsarzt zur Bestätigung und zum Ausschluss von Warzen, Herpes, Syphilis oder anderen Infektionen."
        ]
      },
      {
        title: "Danach, und wann schnell zum Arzt",
        bullets: [
          "Eine kleine Fissur heilt meist in Wochen; Hämorrhoiden können bei erneuter Verstopfung wiederkommen. Schnell zum Arzt bei starker oder anhaltender Blutung, starkem Schmerz, Fieber mit Schwellung (möglicher Abszess), nicht zurückschiebbarem Knoten, schwarzem Stuhl, Gewichtsverlust oder Fissur ohne Besserung nach Wochen. Mögliche HIV-Exposition: sofort nach PEP fragen, Grenze 72 Stunden."
        ]
      },
      {
        title: "Besuch bei unserem Arzt",
        bullets: [
          "Wir empfehlen Dermatologie/Venerologie; unsere Hautklinik ist sonntags — fragen Sie nach Dr. Ali. Adresse: Faisal, El-Eshreen-Straße, Borg El Nour, erstes Obergeschoss, neben Al-Taym-Schmuck, gegenüber El-Wakeel-Apotheke; Details und Karte auf der Teststellen-Seite (/testing). Zuhören, Fragen, einfache äußere Untersuchung, Tests bei Bedarf, vertraulich und ohne Urteil. HIV- und Syphilis-Tests jeden Tag."
        ]
      }
    ],
    symptomTags: [
      "pain"
    ],
    readingMinutes: 4,
    searchKeywords: "Analfissur Hämorrhoiden rektale Blutung Schmerz Stuhlgang Warzen HPV Dermatologie anal fissure hemorrhoids"
  },
  {
    id: "living-with-hiv-uu",
    slug: "living-with-hiv-uu",
    category: "viral",
    kicker: "Leben mit HIV",
    title: "Nach der Infektion und U=U",
    englishTag: "Viral load / U=U",
    shortLabel: "Nach der Infektion & U=U",
    icon: "ribbon",
    summary: "Viruslast, U=U-Prinzip — nicht nachweisbar bedeutet sexuell nicht übertragbar — und gesundes Leben nach HIV, an einem Ort.",
    subsections: [
      {
        title: "Viruslast: was die Kopienzahl im Blut bedeutet",
        bullets: [
          "Die Viruslast ist die HIV-Menge im Blut, in Kopien pro Milliliter (copies/ml). Hoch bedeutet aktive Vermehrung, Schwächung der Immunität und höheres Übertragungsrisiko. Niedrig bedeutet, die Behandlung kontrolliert das Virus; mit regelmäßiger Behandlung wird sie „nicht nachweisbar“, meist unter 200 Kopien/ml. Nicht nachweisbar heißt nicht geheilt: die Behandlung muss weitergehen. Sie ist das Hauptmaß für Behandlungserfolg; CD4 misst die Immunstärke."
        ]
      },
      {
        title: "U=U: nicht nachweisbar = nicht übertragbar",
        bullets: [
          "U=U: Eine Person mit HIV, nicht nachweisbarer Viruslast und unter Behandlung überträgt HIV sexuell nicht. Bedingung: anhaltende Unterdrückung, meist unter 200 Kopien/ml seit mindestens 6 Monaten, tägliche Behandlung und regelmäßige Kontrollen. U=U betrifft nur sexuelle Übertragung, nicht Spritzentausch oder Schwangerschaft und Stillen, und schützt nicht vor anderen STI oder Schwangerschaft."
        ]
      },
      {
        title: "Nach der Infektion: gut leben",
        bullets: [
          "Mit regelmäßiger Behandlung und Nachsorge leben die meisten Menschen mit HIV lang und gesund. Kontrollen von Viruslast und CD4, passende Impfungen — Hepatitis-B-Impfung kostenlos in Fieberkrankenhäusern für Menschen mit HIV — psychologische und soziale Unterstützung. Schnell zum Arzt bei anhaltendem Fieber, Gewichtsverlust, nicht besserndem Husten oder Durchfall, Atemnot oder schwerer Infektion."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 4,
    searchKeywords: "Viruslast Kopien nicht nachweisbar nicht übertragbar u=u nach Infektion viral load"
  },
  {
    id: "hormones-transgender",
    slug: "hormones-transgender",
    category: "basics",
    kicker: "Transgender-Gesundheit",
    title: "Hormone und Transgender-Gesundheit",
    englishTag: "Hormones / Transgender health",
    shortLabel: "Hormone",
    icon: "heart-pulse",
    summary: "Hormone sind eine persönliche medizinische Entscheidung. Hier sagen wir nicht, was zu nehmen ist — nur die Vorsichtsmaßnahmen. Vor allem: Nehmen Sie keine Hormone ohne Facharzt oder Fachärztin.",
    subsections: [
      {
        title: "Darauf achten:",
        bullets: [
          "1) Kontrolle und Labor: ärztliche Begleitung und regelmäßige Tests (Leber, Lipide, Zucker, Blutdruck, Hämoglobin), da Wirkungen und Risiken individuell sind.",
          "2) Risiken: Manche Hormone können Thromboserisiko oder Blutdicke erhöhen oder Blutdruck, Lipide und Stimmung beeinflussen, besonders bei Rauchen oder Vorerkrankungen.",
          "3) Wechselwirkungen: möglich mit anderen Medikamenten, auch HIV-, PrEP- und PEP-Mitteln; nennen Sie dem Arzt alles.",
          "4) Fruchtbarkeit: Sie kann dauerhaft sinken; besprechen Sie das vorher.",
          "5) Spritzen und Quelle: Spritzbesteck nie teilen; unbekannte Quellen sind gefährlich. Sagen Sie es ehrlich, ohne Urteil.",
          "6) Psychische Gesundheit: Unterstützung, Akzeptanz und Schutz vor Gewalt gehören zur Gesundheit; bei Belastung spezialisierte Hilfe suchen."
        ]
      },
      {
        title: "Wichtiger Rat",
        bullets: [
          "Nehmen Sie keine Hormone ohne Facharzt/Fachärztin und erhöhen Sie keine Dosis eigenmächtig. Schnell Hilfe bei Beinschmerz/-schwellung, Brustschmerz, Atemnot, plötzlichem starkem Kopfschmerz, Gelbsucht oder schwerer Stimmungsänderung. Hormone schützen nicht vor HIV oder STI."
        ]
      },
      {
        title: "Mehr Informationen",
        bullets: [
          "Wir empfehlen die Seite Transat (ترانسات): arabische Plattform von und für trans Personen im Nahen Osten und Nordafrika. Suchen Sie „Transat ترانسات“ auf Facebook oder Instagram oder kontaktieren Sie Merit vertraulich per WhatsApp."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 5,
    searchKeywords: "Hormone transgender Östrogen Testosteron Hormontherapie trans"
  },
{
  id: "vaginal-health",
  slug: "vaginal-health",
  "category": "basics",
  "kicker": "Vaginale Gesundheit",
  "title": "Menschen mit Vagina: vaginale sexuelle Gesundheit",
  "englishTag": "Vaginal health",
  "shortLabel": "Vagina",
  "icon": "heart-pulse",
  "summary": "Die Vagina reinigt sich selbst; Ausfluss gehört zu ihrer Gesundheit. Für alle Menschen mit Vagina, unabhängig von der Identität.",
  "subsections": [
    {
      "title": "Aussehen und Gefühl",
      "bullets": [
        "Die Vulva ist außen, die Vagina ein flexibler innerer Kanal. Formen und Farben variieren stark — das ist normal.",
        "Normalerweise kein anhaltender Juckreiz, Brennen oder Schmerz. Gleitmittel auf Wasser-/Silikonbasis mindert Reibung.",
        "Normaler Ausfluss: klar, weiß oder cremig, milder Geruch, zyklusabhängig. Aussehen allein diagnostiziert nicht — Tests bestätigen."
      ]
    },
    {
      "title": "Ausfluss normal oder nicht",
      "bullets": [
        "Normal: klarer/weißer Ausfluss ohne Juckreiz oder starken Geruch.",
        "Prüfen lassen: Fischgeruch, grauer Ausfluss, weiß-klumpiger Ausfluss mit starkem Juckreiz, gelb/grün oder Blutungen außerhalb der Periode.",
        "Bakterielle Vaginose: Ungleichgewicht, Fischgeruch. Pilz: Juckreiz, dicker weißer Ausfluss. Symptome ähneln sich; keine wiederholte Selbstbehandlung ohne Diagnose."
      ]
    },
    {
      "title": "Pflege ohne Scheidenspülung",
      "bullets": [
        "Keine Spülungen, Seife oder Duftprodukte in der Vagina — sie stören gesunde Bakterien.",
        "Vulva sanft mit warmem Wasser waschen, gut trocknen, Baumwollunterwäsche.",
        "Niemals Knoblauch, Essig oder Kräuter in die Vagina geben."
      ]
    },
    {
      "title": "Periode, Verhütung, STI",
      "bullets": [
        "Binden/Tampons/Cup regelmäßig wechseln, Hände waschen.",
        "Nur Kondome schützen auch vor STI; andere Methoden verhindern Schwangerschaft. Auswahl mit Ärztin/Arzt.",
        "Vaginalsex: HIV, Chlamydien, Gonorrhö, Syphilis, HPV, Herpes, Trichomoniasis möglich, oft ohne Symptome. Kondom, Gleitmittel, regelmäßige Tests. Nach Sex ohne Kondom PEP innerhalb von 72 Std. beginnen."
      ]
    },
    {
      "title": "Wann zum Arzt — bei Merit",
      "bullets": [
        "Starker Beckenschmerz, Fieber, Blutung nach Sex, schmerzhafte Wunden, anhaltendes Brennen oder Symptome in der Schwangerschaft: schnell abklären.",
        "Bei Merit: HIV- und Syphilis-Tests täglich, Dermatologie/Venerologie sonntags, nach Dr. Ali fragen, Faisal, El-Eshreen-Straße. Details auf der Testseite.",
        "Respektvolle, vertrauliche Versorgung ohne Urteil."
      ]
    }
  ],
  "symptomTags": [
    "discharge",
    "pain"
  ],
  "readingMinutes": 6,
  "searchKeywords": "Vagina vaginale Gesundheit Ausfluss Juckreiz Vaginose Pilz Scheidenspülung Periode Verhütung"
},

{
  "id": "positive-sexual-health",
  slug: "positive-sexual-health",
  "category": "basics",
  "kicker": "Positive sexuelle Gesundheit",
  "title": "Positive sexuelle Gesundheit",
  "englishTag": "Positive sexual health",
  "shortLabel": "Positive Gesundheit",
  "icon": "heart-pulse",
  "summary": "Sexuelle Gesundheit heißt Einwilligung, Lust, Kommunikation, Sicherheit und Körperakzeptanz ohne Zwang oder Stigma.",
  "subsections": [
    {
      "title": "Einwilligung",
      "bullets": [
        "Freie, klare, begeisterte Zustimmung zu jedem Schritt; Schweigen ist keine Zustimmung.",
        "Nein sagen oder stoppen geht jederzeit, auch in Beziehung oder Ehe."
      ]
    },
    {
      "title": "Lust",
      "bullets": [
        "Lust ist für alle; Orgasmus kann kommen oder nicht, kein Versagen.",
        "Schmerz ist nicht normal: stoppen, Gleitmittel, bei Wiederholung Hilfe suchen."
      ]
    },
    {
      "title": "Kommunikation",
      "bullets": [
        "Grenzen, Kondom, Tests und Verhütung vorher besprechen.",
        "Kontrolle, Eifersucht und Druck sind Warnzeichen."
      ]
    },
    {
      "title": "Körper und Sicherheit",
      "bullets": [
        "Alle Körper verdienen Respekt, Lust und Versorgung.",
        "Kondom, Tests und Impfungen sind Sicherheitswerkzeuge."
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
  "kicker": "Körper und Rechte",
  "title": "Weibliche Genitalverstümmelung",
  "englishTag": "FGM",
  "shortLabel": "FGM",
  "icon": "scale",
  "summary": "Genitalien von Mädchen ohne medizinischen Grund zu schneiden ist schädlich und in Ägypten strafbar, ohne Gesundheitsnutzen.",
  "subsections": [
    {
      "title": "Was es ist",
      "bullets": [
        "Teilweise oder vollständige Entfernung von Klitoris und/oder Labien oder andere Verletzung ohne medizinische Notwendigkeit; vier WHO-Typen, alle schädlich.",
        "Auch durch Ärzte mit Betäubung ist es weder sicher noch legal: Der Schaden ist der Schnitt selbst."
      ]
    },
    {
      "title": "Schäden",
      "bullets": [
        "Schmerz, Blutung, Infektion, Harnprobleme, manchmal Tod; langfristig chronische Schmerzen, Infektionen sowie Menstruations-, Sexual- und Geburtsprobleme.",
        "Trauma, Angst und Depression sind möglich; es gibt keinen sicheren „kleinen“ Schnitt."
      ]
    },
    {
      "title": "Mythen und Recht",
      "bullets": [
        "Es schützt weder Keuschheit noch Sauberkeit und ist keine Ehe- oder Religionsbedingung.",
        "In Ägypten strafbar, auch auf Elternwunsch oder durch Ärzte; gefährdete Mädchen früh schützen."
      ]
    },
    {
      "title": "Unterstützung",
      "bullets": [
        "Betroffene sind nicht schuld und verdienen respektvolle medizinische und psychologische Hilfe.",
        "Bei Schmerz, Infektionen oder sexuellen Problemen respektvolle Ärztin/Arzt suchen oder Merit per WhatsApp kontaktieren."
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
  "kicker": "Körper und Gesundheit",
  "title": "Menstruationszyklus und Stimmung",
  "englishTag": "Period and mood",
  "shortLabel": "Periode & Stimmung",
  "icon": "activity",
  "summary": "Zyklushormone können Stimmung, Energie, Lust und Schmerz beeinflussen; Verständnis hilft, Normalem von Behandlungsbedarf zu unterscheiden.",
  "subsections": [
    {
      "title": "Der Zyklus",
      "bullets": [
        "Meist 21–35 Tage, Blutung zwei bis sieben Tage; Unterschiede sind normal.",
        "Lust schwankt mit Hormonen, Müdigkeit und Stress; niemand schuldet Sex aus Angst vor Ärger."
      ]
    },
    {
      "title": "PMS und PMDD",
      "bullets": [
        "Prämenstruelles Syndrom verursacht Reizbarkeit, Traurigkeit, Blähungen und Müdigkeit vor der Periode.",
        "Prämenstruelle dysphorische Störung ist schwerer und verdient Diagnose und Behandlung, keinen Spott."
      ]
    },
    {
      "title": "Warnzeichen",
      "bullets": [
        "Schmerz, der das Leben stoppt, sehr starke Blutung, über eine Woche, Fieber oder Zwischenblutung: ärztlich abklären.",
        "Starker Schmerz kann Endometriose, Myome oder Infektion anzeigen; starke Blutung kann Anämie verursachen."
      ]
    },
    {
      "title": "Respekt",
      "bullets": [
        "„Hast du deine Periode?“ darf berechtigte Wut nicht löschen; Gefühle verdienen Gehör.",
        "Perioden sind nicht beschämend oder unrein; respektvolles Sprechen erleichtert Hilfe."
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
  "kicker": "Körper und Bild",
  "title": "Schönheitsstandards",
  "englishTag": "Beauty standards",
  "shortLabel": "Schönheit",
  "icon": "info",
  "summary": "Standards ändern sich mit Zeit und Ort, und die Kosmetikindustrie profitiert vom Gefühl, nicht genug zu sein.",
  "subsections": [
    {
      "title": "Ein Markt",
      "bullets": [
        "„Schönes“ Gewicht, Farbe, Haar und Gesichtszüge ändern sich: Mode und Markt, nicht Natur.",
        "Werbung und Filter sind keine echten Gesichter oder medizinischer Rat."
      ]
    },
    {
      "title": "Haut, Haar, Gewicht",
      "bullets": [
        "Hautfarbe misst weder Wert noch Sauberkeit; Aufhellungscremes können gefährlich sein.",
        "Körperhaar ist natürlich; Gewicht hängt auch von Genetik, Hormonen, Schlaf und Stress ab."
      ]
    },
    {
      "title": "Körperbild",
      "bullets": [
        "Besessenheit von Spiegel, Essen oder Selbsthass verdient psychologische Unterstützung.",
        "Essstörungen, selbst ausgelöstes Erbrechen oder Ohnmacht: früh medizinische Hilfe, ohne Scham."
      ]
    },
    {
      "title": "Akzeptanz",
      "bullets": [
        "Wert und Rechte auf Respekt, Lust und Versorgung hängen nicht von einem Aussehen ab.",
        "Make-up, Haar, Kleidung und Sport frei und aus Freude wählen, nicht aus Angst vor Ablehnung."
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
  "title": "Verhütung: wie wählen?",
  "englishTag": "contraception-choices",
  "shortLabel": "Verhütung",
  "icon": "info",
  "summary": "Artikel von The Sex Talk بالعربي. Keine Methode passt für alle: Gesundheit, Alltag und Pläne zählen, ohne Druck.",
  "subsections": [
    {
      "title": "Long-acting methods",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Keine Methode passt für alle: Gesundheit, Alltag und Pläne zählen, ohne Druck."
      ]
    },
    {
      "title": "Daily and monthly methods",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Keine Methode passt für alle: Gesundheit, Alltag und Pläne zählen, ohne Druck."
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
  "title": "Gynäkologie ohne Angst",
  "englishTag": "gynecologist-visit",
  "shortLabel": "Gynäkologie",
  "icon": "info",
  "summary": "Artikel von The Sex Talk بالعربي. Versorgung, kein Moraltest: Privatsphäre, Erklärung und Einwilligung vor jeder Untersuchung.",
  "subsections": [
    {
      "title": "Before the visit",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Versorgung, kein Moraltest: Privatsphäre, Erklärung und Einwilligung vor jeder Untersuchung."
      ]
    },
    {
      "title": "During the exam",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Versorgung, kein Moraltest: Privatsphäre, Erklärung und Einwilligung vor jeder Untersuchung."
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
  "title": "Kinderehe: warum sie schadet",
  "englishTag": "child-marriage",
  "shortLabel": "Kinderehe",
  "icon": "info",
  "summary": "Artikel von The Sex Talk بالعربي. Kein Schutz: Bildung und Kindheit werden abgebrochen, Gewalt und frühe Schwangerschaft drohen.",
  "subsections": [
    {
      "title": "Health and mental-health risks",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Kein Schutz: Bildung und Kindheit werden abgebrochen, Gewalt und frühe Schwangerschaft drohen."
      ]
    },
    {
      "title": "Consent and rights",
      "bullets": [
        "Artikel von The Sex Talk بالعربي. Kein Schutz: Bildung und Kindheit werden abgebrochen, Gewalt und frühe Schwangerschaft drohen."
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
