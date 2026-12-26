import type { QuickSummary } from '../../../data/quickSummaries';

export const QUICK_SUMMARIES_DE: Record<string, QuickSummary> = {
  hiv: {
    symptoms:
      'Es kann jahrelang keine Symptome geben; einige Wochen nach der Infektion können grippeähnliche Beschwerden auftreten, etwa Fieber, Ausschlag und geschwollene Lymphknoten.',
    testing:
      'Eine Blutuntersuchung; die Fensterphase hängt von der Testart ab: 10 bis 33 Tage für PCR (NAT), 14 Tage für den Schnelltest der 4. Generation, 28 Tage für die 3. Generation und 56 Tage für die 2. Generation.',
    treatmentLabel: 'Vorbeugung',
    treatment:
      'PrEP ist ein vorbeugendes Medikament, das vor einer möglichen Exposition von Menschen eingenommen wird, die davon profitieren können (es gibt langwirksame Injektionen), während PEP eine vorbeugende Notfallbehandlung ist, die nach einer möglichen Exposition innerhalb von 72 Stunden beginnt. Der Unterschied ist der Zeitpunkt: PrEP vor der Exposition, PEP danach.',
  },
  hav: {
    symptoms:
      'Müdigkeit, Übelkeit, Bauchschmerzen, Fieber, Gelbsucht und dunkler Urin; die Infektion verläuft meist vorübergehend und bessert sich in den meisten Fällen.',
    testing:
      'Eine Blutuntersuchung: Anti-HAV-IgM bedeutet eine frische oder bestehende Infektion, und Anti-HAV-Gesamtantikörper ohne IgM bedeuten Immunität durch eine frühere Infektion oder eine Impfung.',
    treatment:
      'Es gibt keine spezifische antivirale Behandlung; die Behandlung ist symptomatisch (Ruhe, Flüssigkeit und Ernährung), wobei leberbelastende Medikamente wie Paracetamol zu vermeiden sind, und ein Krankenhaus ist nur bei schweren Fällen nötig.',
    vaccine:
      'Es gibt eine wirksame Impfung, und die Impfung gehört neben Händehygiene und Schutzmethoden zu den wichtigsten Schutzmaßnahmen.',
  },
  hbv: {
    symptoms:
      'Viele Menschen haben keine Symptome; treten sie auf, können sie Gelbfärbung der Augen, dunklen Urin, Müdigkeit, Übelkeit und Bauchschmerzen umfassen.',
    testing:
      'Eine Blutuntersuchung mit Markern wie HBsAg, Anti-HBc und Anti-HBs, um den Stand der Infektion und der Immunität zu klären.',
    treatment:
      'Keine spezifische Behandlung der akuten Infektion; die chronische Infektion wird mit oralen Medikamenten wie Tenofovir oder Entecavir behandelt, und die Behandlung ist in Ägypten in den NCCVH-Zentren kostenlos.',
    vaccine: 'Eine sichere und wirksame Impfung und der wichtigste Schutz.',
  },
  hcv: {
    symptoms:
      'Die meisten Menschen spüren jahrelang keine Symptome; treten sie auf: Müdigkeit, Übelkeit, Bauchschmerzen und Gelbfärbung von Haut und Augen.',
    testing:
      'Begonnen wird mit Antikörpern gegen HCV; sind sie positiv, zeigt ein HCV-RNA-Test, ob eine aktive Infektion vorliegt.',
    treatment:
      'Moderne orale Behandlungen heilen in vielen Settings mehr als 95 % der Fälle.',
  },
  mpox: {
    symptoms:
      'Ein Ausschlag, der an der Kontaktstelle beginnt und sich dann in Bläschen umwandelt, mit Fieber und geschwollenen Lymphknoten.',
    testing: 'Ein direkter Abstrich eines Bläschens oder des Ausschlags zur Laboruntersuchung.',
    treatment:
      'Kein Virostatikum hat seine Wirksamkeit belegt; die Behandlung ist symptomatisch bei einer Fachärztin oder einem Facharzt, und schwere Fälle werden im Krankenhaus behandelt.',
    vaccine: 'Für bestimmte Risikogruppen gibt es eine Impfung.',
  },
  syphilis: {
    symptoms:
      'Zunächst ein meist schmerzloses Geschwür, dann ein Ausschlag, der auch an Handflächen und Fußsohlen auftreten kann; das Latenzstadium kann ohne Symptome verlaufen.',
    testing: 'Blutuntersuchungen wie RPR oder VDRL mit einem geeigneten Bestätigungstest.',
    treatment:
      'Penicillin ist die Hauptbehandlung, und das Schema hängt von Stadium, Schwangerschaft und Gesundheitszustand ab; eine Fachärztin oder ein Facharzt ist wegen einer möglichen Penicillin-Allergie vorzuziehen, in diesem Fall wird eine Alternative verwendet.',
  },
  hpv: {
    symptoms:
      'Die meisten Infektionen haben keine Symptome; es können Genitalwarzen auftreten, und bestimmte Hochrisikotypen können zu Krebs führen.',
    testing:
      'Es gibt keinen einzelnen zugelassenen Test für alle Typen; die Untersuchung des Gebärmutterhalses richtet sich nach Alter und Empfehlungen.',
    treatment:
      'Kein Medikament beseitigt das Virus direkt; Warzen werden mit Kryotherapie, Kauterisation oder von einer Ärztin oder einem Arzt verordneten lokalen Medikamenten behandelt.',
    vaccine:
      'Die Impfung, etwa Gardasil, schützt vor wichtigen Typen, behandelt aber keine bestehende Infektion.',
  },
  herpes: {
    symptoms:
      'Kleine Gruppen schmerzhafter Bläschen, die zu Geschwüren werden, und Episoden können wiederkehren; viele Menschen haben keine deutlichen Symptome.',
    testing:
      'Ein PCR-Abstrich von einem Geschwür oder einem aktiven Bläschen ist eines der wichtigsten Mittel zur Bestätigung der Diagnose.',
    treatment:
      'Virostatika wie Aciclovir oder Valaciclovir verkürzen Dauer und Häufigkeit der Episoden, beseitigen das Virus aber nicht.',
  },
  chlamydia: {
    symptoms:
      'Viele Menschen haben keine Symptome; sie können Ausfluss, Brennen beim Wasserlassen und Unterbauchschmerzen umfassen, und die Infektion kann Enddarm oder Rachen betreffen.',
    testing:
      'Ein NAAT an der Stelle der Exposition; ein einfacher Urintest reicht nicht immer.',
    treatment:
      'Antibiotika, die die Ärztin oder der Arzt auswählt, mit Untersuchung der Partner und Enthaltsamkeit bis zum Ende der Behandlung.',
  },
  gonorrhea: {
    symptoms:
      'Ausfluss und Brennen beim Wasserlassen und manchmal keine Symptome, vor allem im Rachen.',
    testing:
      'Ein NAAT an der Stelle der Exposition; ein einfacher Urintest reicht nicht immer.',
    treatment:
      'Die Ärztin oder der Arzt legt sie nach den neuesten Empfehlungen und der Resistenzlage fest, und auch ein Chlamydien-Test kann nötig sein.',
  },
  mgen: {
    symptoms:
      'Ausfluss und Brennen oder Schmerzen beim Wasserlassen sowie Beckenschmerzen; viele Infektionen verlaufen ohne Symptome.',
    testing:
      'Ein molekularer Test, wenn es einen medizinischen Grund gibt; ein Test auf gut Glück ist nicht ratsam.',
    treatment:
      'Die Ärztin oder der Arzt legt sie wegen möglicher Resistenzen fest; eine Selbstbehandlung ist nicht ratsam.',
  },
  chancroid: {
    symptoms:
      'Ein schmerzhaftes Genitalgeschwür, manchmal mit schmerzhafter Schwellung der Leistenlymphknoten.',
    testing:
      'Medizinische Abklärung und Tests; das Aussehen des Geschwürs allein unterscheidet es nicht von Syphilis und Herpes.',
    treatment: 'Bitte suchen Sie eine Fachärztin oder einen Facharzt auf.',
  },
  lgv: {
    symptoms:
      'Ein kleines vorübergehendes Geschwür, eine schmerzhafte Lymphknotenschwellung oder Entzündung, Schmerzen oder Ausfluss im Enddarm.',
    testing: 'Medizinische Abklärung und spezielle Tests.',
    treatment: 'Bitte suchen Sie eine Fachärztin oder einen Facharzt auf.',
  },
  trich: {
    symptoms:
      'Ausfluss, Juckreiz und Brennen beim Wasserlassen; die meisten Menschen haben keine Symptome.',
    testing: 'Eine Laboruntersuchung einer Probe oder eines Abstrichs (etwa NAAT).',
    treatment:
      'Ein von der Ärztin oder dem Arzt verordnetes Antiparasitikum, mit Untersuchung der Partnerin oder des Partners beziehungsweise der Partner.',
  },
  other: {
    symptoms:
      'Das hängt von der Erkrankung ab: starker Juckreiz, kleine Knötchen oder Hautwucherungen.',
    testing: 'Medizinische Abklärung.',
    treatment:
      'Ein spezielles Präparat oder eine gleichzeitige Behandlung der Kontaktpersonen, je nach Erkrankung.',
  },
  lookalikes: {
    symptoms:
      'Ausfluss, Juckreiz, Brennen beim Wasserlassen oder Unterbauchschmerzen.',
    testing: 'Medizinische Abklärung, und eine Urinuntersuchung kann nötig sein.',
    treatment:
      'Die Ärztin oder der Arzt legt sie je nach Ursache fest (bakteriell oder Pilz).',
  },
};
