import type { GuideCategory, GuideSection } from '../../../data/types';
import { oralSectionFr } from './oral';

export const CATEGORY_META_FR: Record<
  GuideCategory,
  { label: string; shortLabel: string; colorVar: string; description: string }
> = {
  basics: {
    label: 'Notions de base',
    shortLabel: 'Bases',
    colorVar: 'var(--cat-basics)',
    description:
      'L\u2019introduction, la définition de la santé sexuelle, et la différence entre une infection et une maladie (IST / MST).',
  },
  viral: {
    label: 'Infections virales',
    shortLabel: 'Virales',
    colorVar: 'var(--cat-viral)',
    description:
      'VIH, hépatites A, B et C, mpox, HPV et herpès simplex.',
  },
  bacterial: {
    label: 'Infections bactériennes',
    shortLabel: 'Bactériennes',
    colorVar: 'var(--cat-bacterial)',
    description:
      'Syphilis, chlamydia, gonorrhée, mycoplasme génital, chancre mou et LGV.',
  },
  parasitic: {
    label: 'Infections parasitaires et cutanées',
    shortLabel: 'Parasitaires / cutanées',
    colorVar: 'var(--cat-parasitic)',
    description: 'Trichomonase, poux du pubis, gale et molluscum contagiosum.',
  },
  lookalikes: {
    label: 'Affections qui ressemblent à des infections',
    shortLabel: 'Affections similaires',
    colorVar: 'var(--cat-lookalikes)',
    description:
      'Vaginose bactérienne, candidose et infection urinaire (pas nécessairement sexuellement transmissibles).',
  },
};

export const SYMPTOM_FILTER_CHIPS_FR = [
  { id: 'burning-urine', label: 'Brûlures en urinant' },
  { id: 'discharge', label: 'Écoulements' },
  { id: 'ulcers-blisters', label: 'Ulcères / vésicules' },
  { id: 'rash', label: 'Éruption cutanée' },
  { id: 'pain', label: 'Douleur' },
  { id: 'asymptomatic', label: 'Sans symptômes' },
] as const;

export const GUIDE_SECTIONS_FR: GuideSection[] = [
  {
    id: 'intro',
    slug: 'intro',
    category: 'basics',
    kicker: 'À propos de ce guide',
    title: 'Introduction',
    shortLabel: 'Introduction',
    icon: 'file-text',
    summary:
      'Après avoir reçu des questions répétées sur ce que sont les infections sexuellement transmissibles, leurs modes de transmission et la différence entre une infection et une maladie, l\u2019Initiative Merit a préparé ce guide en langage simple, afin que l\u2019information de santé soit plus facile d\u2019accès et de compréhension.',
    paragraphs: [
      'Ce guide vise à fournir un savoir initial fiable qui aide le lecteur à comprendre les infections, à reconnaître des symptômes possibles et à savoir quand un dépistage ou un avis médical est nécessaire, sans discours alarmiste ni stigmatisation.',
    ],
    callout: {
      tone: 'note',
      title: 'Remarque',
      text: 'Ce guide sert à l\u2019éducation sanitaire et ne remplace ni le médecin ni un test. Une infection ne peut pas être diagnostiquée à partir des seuls symptômes, et ne commencez pas un traitement ou des antibiotiques de vous-même.',
    },
    readingMinutes: 1,
    searchKeywords: 'introduction initiative merit guide dernière mise à jour révision médicale',
  },
  {
    id: 'sexual-health',
    slug: 'sexual-health',
    category: 'basics',
    kicker: 'Définition de l\u2019Organisation mondiale de la Santé',
    title: 'Qu\u2019est-ce que la santé sexuelle ?',
    shortLabel: 'Santé sexuelle',
    icon: 'heart-pulse',
    summary:
      'L\u2019Organisation mondiale de la Santé définit la santé sexuelle comme un état de bien-être physique, émotionnel, mental et social en lien avec la sexualité, et non la simple absence de maladie ou de dysfonctionnement.',
    subsections: [
      {
        title: 'Ce que cela signifie concrètement',
        bullets: [
          'Une information exacte : elle aide à prendre des décisions éclairées.',
          'Le respect et la sécurité : sans contrainte, violence ni discrimination.',
          'Des soins de santé : des services accessibles qui respectent la vie privée.',
          'La prévention : des infections et des grossesses non désirées.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'santé sexuelle définition OMS bien-être physique émotionnel mental social',
  },
  {
    id: 'sti-std',
    slug: 'sti-std',
    category: 'basics',
    kicker: 'Termes médicaux',
    title: 'Infection ou maladie ?',
    englishTag: 'IST / MST',
    shortLabel: 'Infection ou maladie ?',
    icon: 'scale',
    summary:
      'Une infection sexuellement transmissible (IST) : la présence d\u2019un agent infectieux dans le corps, parfois sans aucun symptôme.',
    paragraphs: [
      'Maladie sexuellement transmissible (MST) : le terme est généralement employé lorsque l\u2019infection provoque des symptômes ou des complications médicales. L\u2019usage médical moderne préfère le terme IST, car il inclut les cas sans symptômes.',
    ],
    callout: {
      tone: 'info',
      text: 'Dans ce guide, nous employons le terme « infection sexuellement transmissible » pour éviter la stigmatisation, et parce qu\u2019il décrit plus exactement les cas sans symptômes.',
    },
    sourceIds: ['who-sti'],
    readingMinutes: 1,
    searchKeywords: 'infection maladie IST MST différence terminologie stigmatisation',
  },
  {
    id: 'conscription-exemption',
    slug: 'conscription-exemption',
    category: 'basics',
    kicker: 'Droits et démarches en Égypte',
    title: 'Service militaire obligatoire pour les personnes vivant avec le VIH',
    englishTag: 'Conscription exemption — Egypt',
    shortLabel: 'Service militaire et exemption',
    icon: 'scale',
    summary:
      'Les démarches d’exemption du service militaire obligatoire pour les personnes vivant avec le VIH en Égypte, étape par étape telles qu’elles sont présentées dans une affiche de sensibilisation communautaire, avec des conseils pour protéger votre vie privée pendant les examens et les tests. Les démarches peuvent changer, vérifiez donc les étapes actuelles avant de commencer.',
    subsections: [
      {
        title: 'Les démarches d’exemption, étape par étape',
        bullets: [
          'Orientation vers une commission supérieure et examen par un médecin ; vous pouvez parler de votre situation au médecin, tout en protégeant votre vie privée lorsque le résultat de votre test est présenté.',
          'Un prélèvement de sang est effectué pour le test du virus.',
          'Signature dans un registre, et votre document est tamponné en rouge.',
          'Examen dans toutes les autres cliniques.',
          'Remise du Form 110 et de la carte pour la commission supérieure de médecine interne, ainsi que de deux copies de votre carte d’identité (recto et verso de la carte sur la même face).',
          'Réception d’un formulaire bleu indiquant votre état de santé.',
          'Aller au Kobri El-Qobba Hospital pour le test.',
          'Réception d’une carte verte « inapte au service pour raisons médicales » lors de la conscription ; demandez que la mention « incapable de gagner sa vie » soit modifiée si elle y figure.',
          'Acheter un formulaire médical et le remplir.',
        ],
        note: {
          tone: 'info',
          text: 'Ces étapes sont celles présentées dans une affiche de sensibilisation partagée par des personnes vivant avec le VIH à partir de leur propre expérience ; il ne s’agit pas d’un avis juridique et elles ne garantissent pas un résultat particulier.',
        },
      },
      {
        title: 'Conseils pour protéger votre vie privée',
        bullets: [
          'Ne lisez pas le résultat du test à voix haute devant le personnel infirmier.',
          'Vous n’avez pas besoin d’aller auprès de l’autorité si vous êtes désigné comme officier, puisque vous avez déjà été examiné par la commission supérieure.',
          'Vous pouvez demander à parler au médecin en privé lorsque le résultat de votre test est présenté, afin de protéger votre vie privée.',
        ],
      },
      {
        title: 'Avant de commencer',
        paragraphs: [
          'Les démarches de conscription et d’exemption peuvent changer de temps à autre, et les détails peuvent varier d’un lieu à l’autre. Vérifiez les étapes actuelles auprès de l’autorité de conscription ou d’une organisation de confiance avant de commencer, et si vous avez besoin de conseils ou d’accompagnement, Merit peut vous aider sur WhatsApp.',
        ],
      },
    ],
    symptomTags: [],
    readingMinutes: 3,
    searchKeywords:
      'conscription exemption service militaire Égypte personnes vivant avec le VIH commission supérieure Kobri El-Qobba inapte Form 110 carte verte military Egypt HIV تجنيد إعفاء متعايشين',
  },
  {
    id: 'hiv',
    slug: 'hiv',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Virus de l\u2019immunodéficience humaine (VIH)',
    englishTag: 'VIH',
    shortLabel: 'VIH',
    icon: 'ribbon',
    isInfection: true,
    summary:
      'Le VIH cible les cellules immunitaires, en particulier les cellules CD4, et sans traitement il affaiblit la capacité du système immunitaire à combattre certaines infections et maladies. Le sida est un stade tardif de l\u2019infection, et non un autre nom du virus.',
    transmitYes: [
      'Rapports vaginaux ou anaux sans moyen de barrière adapté, lorsque le virus est présent à un niveau transmissible.',
      'Partage d\u2019aiguilles, de seringues ou de matériel d\u2019injection contaminé par du sang.',
      'De la mère à l\u2019enfant pendant la grossesse, l\u2019accouchement ou l\u2019allaitement ; le risque peut être fortement réduit par le suivi et le traitement.',
      'Transfusion de sang contaminé, très rare dans les systèmes qui contrôlent le sang.',
    ],
    transmitNo: [
      'Se serrer la main ou se prendre dans les bras.',
      'Partager la nourriture, les boissons ou les toilettes.',
      'Les piqûres d\u2019insectes.',
      'La salive ordinaire.',
    ],
    subsections: [
      {
        title: 'Un peu d\u2019histoire',
        paragraphs: [
          'Des échantillons conservés montrent la présence du VIH chez l\u2019humain depuis au moins la fin des années 1950. Le sida a été reconnu médicalement en 1981, puis le virus a été isolé et décrit au début des années 1980.',
        ],
      },
      {
        title: 'Symptômes possibles',
        paragraphs: [
          'Il peut n\u2019y avoir aucun symptôme pendant des années. Certaines personnes développent, quelques semaines après l\u2019infection, des symptômes proches de la grippe, comme :',
        ],
        bullets: [
          'Fièvre ou frissons.',
          'Mal de gorge.',
          'Éruption cutanée.',
          'Ganglions lymphatiques gonflés.',
          'Maux de tête et douleurs musculaires ou articulaires.',
          'Sueurs nocturnes ou fatigue.',
          'Parfois des ulcères de la bouche ou des organes génitaux.',
        ],
        note: {
          tone: 'info',
          text: 'Ces symptômes ne sont pas spécifiques au VIH et ne prouvent pas l\u2019infection. Seul le dépistage permet de savoir.',
        },
      },
      {
        title: 'Quand faut-il se faire dépister ?',
        paragraphs: [
          'La période fenêtre est le délai entre l\u2019exposition et le moment où un test donné peut détecter l\u2019infection. Ce n\u2019est pas une période fixe de 72 heures, et elle varie selon le type de test :',
        ],
        bullets: [
          'Test PCR (NAT) : généralement 10 à 33 jours.',
          'Test rapide de quatrième génération : 14 jours.',
          'Test de troisième génération : 28 jours.',
          'Test de deuxième génération : 56 jours.',
        ],
        note: {
          tone: 'note',
          text: 'La fenêtre dépend du type de test et du prélèvement, et un résultat négatif avant la fin de la fenêtre n\u2019est pas définitif ; refaites le test une fois la période adaptée à ce test passée, et suivez le calendrier de recontrôle fixé par votre soignant, selon la date de l\u2019exposition et le type de test.',
        },
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Ce guide ne détaille pas le traitement médicamenteux du VIH ; il indique qu\u2019un traitement régulier peut réduire la charge virale à un niveau indétectable (I=I).',
        ],
        note: {
          tone: 'note',
          text: 'Le choix du traitement et son suivi se font avec un soignant.',
        },
      },
      {
        title: 'Prévention : PrEP, PEP et le principe I=I',
        bullets: [
          'PrEP : des médicaments préventifs pris avant une exposition possible au VIH par les personnes qui peuvent en bénéficier. Il existe des schémas quotidiens, et des schémas qui dépendent du médicament, du type d\u2019exposition et des recommandations. Le schéma 2-1-1 ne convient pas à tout le monde ni à tous les types d\u2019exposition, et ne doit pas être utilisé sans avis spécialisé.',
          'PEP : un traitement préventif d\u2019urgence après une exposition possible. Il faut consulter immédiatement et commencer le traitement le plus tôt possible ; selon les recommandations, le début ne doit pas dépasser 72 heures après l\u2019exposition, et la cure dure généralement 28 jours.',
          'PrEP injectable à action prolongée : une forme s\u2019administre toutes les deux mois (cabotégravir), une autre en deux injections par an (lénacapavir) ; l\u2019OMS recommande les deux comme options supplémentaires de prévention pré-exposition. Leur disponibilité en Égypte est limitée ou incertaine à ce jour ; demandez à votre médecin ou au programme du ministère de la Santé ce qui est réellement disponible.',
          'I=I : un traitement régulier chez une personne vivant avec le VIH peut réduire la charge virale à un niveau indétectable ; tant que l\u2019indétectabilité persiste, le virus ne se transmet pas sexuellement.',
        ],
      },
      {
        title: 'Pension d\u2019invalidité et soutien social',
        paragraphs: [
          'Si votre état de santé signifie qu\u2019il n\u2019y a aucun travail qui vous convienne, des procédures partagées par la communauté en Égypte décrivent deux voies d\u2019aide financière. Il s\u2019agit d\u2019informations générales, et non d\u2019un avis juridique.',
        ],
        bullets: [
          'Si vous avez un dossier d\u2019assurance : rendez-vous au district d\u2019assurance qui détient le dossier de la personne assurée et déposez une demande pour être présenté à la commission de cinq membres, en joignant un rapport d\u2019un hôpital des fièvres indiquant l\u2019infection au VIH.',
          'Si vous n\u2019avez pas de dossier d\u2019assurance, ou si vous recevez une pension en tant que bénéficiaire d\u2019un parent décédé : vous pouvez demander la pension Takaful wa Karama pour les personnes atteintes de maladies chroniques auprès de l\u2019unité sociale de votre lieu de résidence, avec des copies d\u2019une carte d\u2019identité nationale valide, d\u2019un rapport d\u2019un hôpital des fièvres indiquant l\u2019infection au VIH, et les informations demandées par le programme sur la situation sociale de la famille. La famille ou la personne doit être en dessous du seuil de pauvreté et ne pas avoir de revenu mensuel fixe, de pension d\u2019assurance ou d\u2019aide mensuelle de sécurité sociale.',
        ],
        note: {
          tone: 'note',
          text: 'Les procédures et les conditions peuvent changer ; vérifiez donc les étapes et les documents actuels auprès du district d\u2019assurance ou de l\u2019unité sociale avant de faire une demande. Merit peut vous conseiller et vous orienter dans la bonne direction sur WhatsApp.',
        },
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Exposition possible au cours des 72 dernières heures ?',
      text: 'Rendez-vous tout de suite au centre médical le plus proche qui peut évaluer la nécessité d’une PEP, sans attendre l’apparition de symptômes ou d’un résultat de test, et écrivez-nous en même temps sur WhatsApp au 01155890128, car Merit fournit la PEP gratuitement et chaque heure compte.',
    },
    testNameCopy: [
      { label: 'Test d\u2019acide nucléique', value: 'VIH NAT' },
      { label: 'Test antigène/anticorps en laboratoire', value: 'VIH Ag/Ab (4e gén.)' },
    ],
    sourceIds: ['aidsmap-hiv-testing', 'aidsmap-pep', 'aidsmap-prep', 'aidsmap-uu', 'cdc-pep-2025'],
    symptomTags: ['rash', 'ulcers-blisters', 'asymptomatic'],
    readingMinutes: 4,
    searchKeywords:
      'VIH virus immunodéficience humaine sida immunité CD4 fièvre éruption ganglions sueurs nocturnes perte de poids PrEP PEP 2-1-1 I=I fenêtre 10 33 14 28 56 NAT PCR test rapide pension invalidité Takaful wa Karama soutien social',
  },
  {
    id: 'hav',
    slug: 'hav',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Hépatite A',
    englishTag: 'VHA',
    shortLabel: 'Hépatite A',
    icon: 'activity',
    isInfection: true,
    summary:
      'Une infection virale du foie qui se transmet par voie féco-orale, notamment lors de certaines pratiques sexuelles (comme le contact bucco-anal) ou par la consommation d\u2019aliments ou d\u2019eau contaminés par le virus.',
    subsections: [
      {
        title: 'Symptômes possibles',
        paragraphs: [
          'Certaines personnes n\u2019ont aucun symptôme, ou bien des symptômes peuvent apparaître :',
        ],
        bullets: [
          'Fatigue et faiblesse générale.',
          'Nausées, vomissements ou perte d\u2019appétit.',
          'Douleur ou gêne abdominale.',
          'Fièvre.',
          'Urines foncées ou jaunissement de la peau et des yeux (jaunisse).',
        ],
      },
      {
        title: 'Dépistage',
        paragraphs: [
          'L\u2019hépatite A ne peut pas être distinguée des autres hépatites virales par les seuls symptômes, et le diagnostic nécessite une prise de sang.',
        ],
        bullets: [
          'IgM anti-VHA : leur présence dans le sang indique une infection récente ou en cours.',
          'Total anti-VHA : leur présence sans IgM anti-VHA indique une immunité due à une infection ancienne ou à la vaccination, et non une infection en cours.',
          'Le vaccin est recommandé aux personnes à risque élevé : hommes ayant des rapports avec des hommes, personnes usant de drogues, personnes atteintes de maladie hépatique chronique ou de VIH, voyageurs vers des zones de circulation du virus et proches d\'une personne infectée. Deux doses sur 6 mois.',
        ],
        note: {
          tone: 'note',
          text: 'Le médecin peut aussi demander les enzymes hépatiques et la bilirubine, et dans certains cas un test PCR du virus ; le résultat s\u2019interprète avec l\u2019historique d\u2019exposition et les symptômes.',
        },
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Il n\u2019existe pas de traitement antiviral spécifique de l\u2019hépatite A ; le traitement est symptomatique : repos, apports hydriques suffisants et alimentation équilibrée.',
        ],
        bullets: [
          'Éviter les médicaments inutiles pouvant affecter le foie, dont le paracétamol (acétaminophène) ; un foie enflammé le transforme différemment, il ne doit donc être pris que sur avis médical.',
          'La guérison peut prendre des semaines ou des mois ; la plupart des personnes guérissent complètement et acquièrent une immunité à vie.',
          'Une hospitalisation n\u2019est nécessaire qu\u2019en cas de maladie sévère ou d\u2019insuffisance hépatique aiguë.',
        ],
        note: {
          tone: 'note',
          text: 'Les personnes contacts peuvent avoir besoin d\u2019une prévention après exposition (vaccin et/ou immunoglobulines) administrée dans les deux semaines suivant l\u2019exposition ; à voir avec un soignant.',
        },
      },
      {
        title: 'Prévention',
        paragraphs: [
          'Un vaccin efficace protège contre l\u2019hépatite A. La vaccination, un bon lavage des mains et l\u2019usage de barrières adaptées comptent parmi les moyens de protection les plus importants.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Test de l\u2019hépatite A', value: 'Anti-VHA IgM / Total' }],
    sourceIds: ['who-hav', 'cdc-hav', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hépatite A VHA virus féco-oral jaunisse urines foncées nausées vaccin',
  },
  {
    id: 'hbv',
    slug: 'hbv',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Hépatite B',
    englishTag: 'VHB',
    shortLabel: 'Hépatite B',
    icon: 'activity',
    isInfection: true,
    summary:
      'Un virus qui infecte le foie ; l\u2019infection peut être aiguë ou chronique. Il se transmet par le sang, le sperme et certains liquides corporels, notamment lors de rapports sexuels, et peut aussi passer de la mère à l\u2019enfant à la naissance.',
    subsections: [
      {
        title: 'Symptômes possibles',
        paragraphs: [
          'Beaucoup de personnes infectées, en phase aiguë comme en phase chronique, n\u2019ont aucun symptôme. Si des symptômes aigus apparaissent, ils peuvent inclure :',
        ],
        bullets: [
          'Jaunissement de la peau ou du blanc des yeux (jaunisse).',
          'Urines foncées et selles décolorées.',
          'Fatigue intense et faiblesse générale.',
          'Perte d\u2019appétit.',
          'Nausées ou vomissements.',
          'Douleur ou gêne abdominale, surtout en haut à droite.',
          'Fièvre et douleurs articulaires.',
        ],
      },
      {
        title: 'Dépistage et vaccination',
        paragraphs: [
          'Le diagnostic repose sur une prise de sang adaptée, et le médecin peut demander des marqueurs comme HBsAg, anti-HBc et anti-HBs pour déterminer l\u2019état de l\u2019infection et de l\u2019immunité.',
          'L\u2019absence de symptômes n\u2019empêche pas la transmission du virus ; c\u2019est pourquoi le dépistage et la vaccination sont importants.',
        ],
        bullets: [
          'Le vaccin est disponible pour les adultes : 3 doses sur 6 mois (0, 1 et 6) avec la plupart des vaccins, certains n\'en nécessitent que deux ; suivez le schéma de votre médecin.',
          'Une femme enceinte doit faire un test AgHBs, et le bébé d\'une mère porteuse du virus reçoit le vaccin avec des immunoglobulines dans les premières heures après la naissance.',
          'Un partenaire non vacciné exposé sexuellement à une personne infectée a besoin d\'une vaccination rapide et parfois d\'immunoglobulines, selon l\'évaluation médicale.',
          'L\'incubation dure en moyenne 90 jours (60 à 150), donc un test très précoce peut ne pas montrer l\'infection ; le médecin fixe quand refaire le test.',
        ],
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Il n\u2019existe pas de traitement spécifique de l\u2019hépatite B aiguë. L\u2019infection chronique peut être traitée par des antiviraux oraux, comme le ténofovir ou l\u2019entécavir, et le médecin décide de leur nécessité et de leur durée.',
        ],
        bullets: [
          'La plupart des personnes qui commencent un traitement de l\u2019infection chronique le poursuivent à vie.',
          'Les recommandations de l\u2019OMS de 2024 ont élargi les indications de traitement ; les estimations suggèrent que plus de la moitié des personnes atteintes d\u2019infection chronique pourraient relever des critères de traitement.',
          'En Égypte, le traitement de l\u2019hépatite B est fourni gratuitement dans les centres du Comité national de lutte contre les hépatites virales (NCCVH), sans participation financière du patient.',
        ],
        note: {
          tone: 'note',
          text: 'Le traitement n\u2019élimine généralement pas le virus, mais il réduit les lésions du foie et leurs complications ; il ne se commence ni ne s\u2019arrête sans suivi médical.',
        },
      },
    ],
    callout: {
      tone: 'safe',
      title: 'La prévention essentielle : la vaccination',
      text: 'Un vaccin sûr et efficace protège contre l\u2019hépatite B ; c\u2019est le principal moyen de prévention, avec le fait de ne pas partager les aiguilles et le matériel contaminé et l\u2019usage de moyens de protection.',
    },
    testNameCopy: [{ label: 'Bilan des marqueurs de l\u2019hépatite B', value: 'HBsAg / anti-HBc / anti-HBs' }],
    sourceIds: ['cdc-hbv-symptoms', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hépatite B VHB symptômes jaunisse urines foncées selles décolorées nausées vomissements douleur abdominale fatigue articulations fièvre vaccin HBsAg anti-HBc anti-HBs',
  },
  {
    id: 'hcv',
    slug: 'hcv',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Hépatite C',
    englishTag: 'VHC',
    shortLabel: 'Hépatite C',
    icon: 'activity',
    isInfection: true,
    summary:
      'Un virus qui infecte le foie et se transmet principalement par du sang contaminé, comme le partage de matériel d\u2019injection ou d\u2019instruments tranchants non stériles. La transmission sexuelle est possible mais moins fréquente que pour l\u2019hépatite B.',
    subsections: [
      {
        title: 'Symptômes possibles',
        paragraphs: [
          'La plupart des personnes ne ressentent aucun symptôme pendant des années. Lorsque des symptômes aigus apparaissent, ils peuvent inclure :',
        ],
        bullets: [
          'Fatigue ou faiblesse générale.',
          'Perte d\u2019appétit, nausées ou vomissements.',
          'Douleur abdominale.',
          'Fièvre ou douleurs articulaires.',
          'Urines foncées ou selles décolorées.',
          'Jaunissement de la peau et des yeux.',
        ],
      },
      {
        title: 'Dépistage, traitement et prévention',
        paragraphs: [
          'Le dépistage commence généralement par les anticorps anti-VHC ; s\u2019ils sont positifs, un test ARN du VHC est utilisé pour savoir s\u2019il existe une infection active.',
          'Des traitements oraux modernes guérissent plus de 95 % des cas dans de nombreux contextes. Il n\u2019existe pas encore de vaccin approuvé contre l\u2019hépatite C ; la prévention consiste à éviter le partage de matériel d\u2019injection et d\u2019instruments contaminés par du sang.',
        ],
        bullets: [
          'Période fenêtre : l\'ARN du VHC apparaît environ 1 à 2 semaines après l\'exposition, tandis que les anticorps anti-VHC peuvent demander 8 à 11 semaines ; un négatif précoce n\'exclut pas l\'infection.',
          'En Égypte, la campagne « 100 millions de Seha » a élargi le dépistage et le traitement gratuits de l\'hépatite C, et l\'Organisation mondiale de la santé a validé l\'Égypte comme premier pays à atteindre le « niveau or » sur la voie de l\'élimination du virus (2023).',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Une remarque sur la transmission sexuelle',
      text: 'La probabilité de transmission sexuelle de l\u2019hépatite C augmente avec les pratiques impliquant une exposition au sang (comme les plaies, les saignements ou certaines autres infections).',
    },
    testNameCopy: [
      { label: 'Test des anticorps', value: 'Anti-VHC' },
      { label: 'Confirmation d\u2019une infection active', value: 'ARN du VHC' },
    ],
    sourceIds: ['who-hcv', 'cdc-hepatitis-sex'],
    symptomTags: ['pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'hépatite C VHC symptômes fatigue nausées douleur abdominale urines foncées selles décolorées jaunisse sang aiguilles partagées Anti-VHC ARN VHC',
  },
  {
    id: 'mpox',
    slug: 'mpox',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Mpox (variole du singe)',
    englishTag: 'Mpox',
    shortLabel: 'Mpox',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Une infection virale qui se transmet par contact cutané intime direct avec l\u2019éruption, les vésicules ou les liquides d\u2019une personne infectée, y compris lors de rapports sexuels.',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Éruption cutanée, vésicules ou ulcères (pouvant apparaître autour des organes génitaux, de l\u2019anus, du visage, des mains ou du thorax).',
          'Fièvre (température élevée).',
          'Ganglions lymphatiques gonflés.',
          'Parfois maux de tête, douleurs musculaires et fatigue.',
        ],
      },
      {
        title: 'Dépistage et prévention',
        paragraphs: [
          'Le diagnostic se fait généralement par un écouvillonnage direct d\u2019une vésicule ou de l\u2019éruption pour analyse en laboratoire. Un vaccin contre le mpox existe pour certains groupes à risque.',
        ],
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Il n\u2019existe pas encore de traitement antiviral d\u2019efficacité prouvée contre le mpox ; le traitement essentiel est symptomatique : contrôler la douleur et la fièvre, assurer une alimentation et des apports hydriques suffisants, soigner la peau, prévenir une infection bactérienne secondaire et traiter toute infection associée.',
        ],
        bullets: [
          'Des antalgiques et antipyrétiques comme le paracétamol ou l\u2019ibuprofène peuvent être utilisés si nécessaire, sauf en cas d\u2019hépatite ou de maladie du foie, où il faut suivre l\u2019avis du médecin.',
          'Certains antiviraux ont obtenu des autorisations d\u2019usage d\u2019urgence dans certains pays et sont évalués dans des études ; ils sont utilisés dans les cas sévères ou à haut risque sous supervision médicale.',
          'Les cas sévères, comme une atteinte de l\u2019œil, du cerveau ou du cœur, ou une éruption étendue ou croissante, ou une immunité fortement affaiblie ou un VIH avancé, nécessitent des soins hospitaliers.',
          'La vaccination réduit le risque d\u2019infection avant l\u2019exposition, et peut être administrée aux personnes contacts après exposition dans les premiers jours (jusqu\u2019à 14 jours en l\u2019absence de symptômes).',
        ],
        note: {
          tone: 'note',
          text: 'Il est préférable de consulter un médecin spécialiste pour le diagnostic et le suivi du traitement, surtout en cas d\u2019éruption étendue, de douleur intense ou de signes d\u2019infection bactérienne.',
        },
      },
    ],
    callout: {
      tone: 'note',
      text: 'Évitez le contact cutané direct avec toute éruption ou vésicule inexpliquée, et consultez un soignant pour une évaluation.',
    },
    sourceIds: ['who-mpox', 'cdc-mpox'],
    symptomTags: ['rash', 'ulcers-blisters', 'pain'],
    readingMinutes: 2,
    searchKeywords: 'mpox variole du singe éruption vésicules fièvre ganglions vaccin contact cutané',
  },
  {
    id: 'syphilis',
    slug: 'syphilis',
    category: 'bacterial',
    kicker: 'Infection bactérienne',
    title: 'Syphilis',
    englishTag: 'Syphilis',
    shortLabel: 'Syphilis',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une infection bactérienne causée par Treponema pallidum. Elle se transmet surtout par contact direct avec un chancre syphilitique lors de rapports vaginaux, anaux ou buccaux, et peut passer de la mère au fœtus pendant la grossesse.',
    subsections: [
      {
        title: 'Stades et symptômes',
        bullets: [
          'Stade primaire : un ulcère généralement indolore et relativement induré au point d\u2019entrée de la bactérie, pouvant siéger sur les organes génitaux, l\u2019anus ou la bouche. L\u2019ulcère peut disparaître seul, ce qui ne signifie pas la guérison.',
          'Stade secondaire : une éruption pouvant apparaître sur les paumes et les plantes, parfois accompagnée de ganglions gonflés, de fièvre, de mal de gorge, de fatigue ou d\u2019une chute de cheveux en plaques.',
          'Stade latent : aucun symptôme visible, mais les tests indiquent toujours l\u2019infection.',
          'Stade tardif : peut survenir des années plus tard sans traitement, et toucher le cœur, les vaisseaux ou le système nerveux.',
        ],
      },
      {
        title: 'Diagnostic et traitement',
        paragraphs: [
          'Le diagnostic repose généralement sur des analyses de sang comme RPR ou VDRL, associées à un test de confirmation adapté ; le médecin détermine le stade et le traitement. La pénicilline est le traitement principal, et le schéma varie selon le stade, la grossesse et l\u2019état de santé. L\u2019infection est curable, mais les dommages survenus avant le traitement peuvent ne pas régresser complètement.',
          'Le traitement et le suivi se font de préférence avec un médecin spécialiste, car une allergie à la pénicilline est possible ; dans ce cas, le médecin prescrit une alternative adaptée.',
        ],
        bullets: [
          'Pendant la grossesse, la pénicilline est le seul traitement d\'efficacité démontrée ; en cas d\'allergie, une désensibilisation est réalisée à l\'hôpital puis la pénicilline est administrée. Elle n\'est pas remplacée par un autre médicament pendant la grossesse.',
          'Dans la syphilis primaire, le test sanguin peut être négatif les premiers jours du chancre ; si le chancre est suspect et le test négatif, le médecin refait le test ou s\'appuie sur l\'examen clinique.',
        ],
      },
    ],
    callout: {
      tone: 'urgent',
      title: 'Avertissement important : yeux, oreilles et nerfs',
      text: 'La syphilis peut toucher l\u2019œil, l\u2019oreille ou le système nerveux à n\u2019importe quel stade, et provoquer une modification soudaine de la vue ou de l\u2019audition, un mal de tête intense ou des symptômes neurologiques — ces situations exigent une évaluation médicale immédiate.',
    },
    testNameCopy: [{ label: 'Test de la syphilis', value: 'RPR / VDRL' }],
    sourceIds: ['who-syphilis'],
    symptomTags: ['ulcers-blisters', 'rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'syphilis Treponema ulcère indolore éruption paumes plantes ganglions stade latent nerfs œil audition RPR VDRL pénicilline',
  },
  {
    id: 'hpv',
    slug: 'hpv',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Papillomavirus humain (HPV)',
    englishTag: 'HPV',
    shortLabel: 'HPV',
    icon: 'dna',
    isInfection: true,
    summary:
      'Un vaste groupe de virus dont certains types se transmettent par contact sexuel et cutané intime. La plupart des infections ne provoquent aucun symptôme et disparaissent ou deviennent indétectables d\u2019elles-mêmes en deux ans au plus dans la majorité des cas.',
    subsections: [
      {
        title: 'Symptômes et signes',
        bullets: [
          'La plupart des infections n\u2019ont ni symptômes ni signes visibles.',
          'De petites verrues génitales, isolées ou multiples, plates ou en relief, parfois en forme de chou-fleur, peuvent apparaître.',
          'Les verrues peuvent siéger autour des organes génitaux ou de l\u2019anus, et parfois dans la bouche ou la gorge.',
          'D\u2019autres types à haut risque peuvent provoquer des modifications cellulaires susceptibles d\u2019évoluer en cancers, comme le cancer du col de l\u2019utérus, le cancer anal et certains cancers de la bouche et de la gorge ; ces modifications ne donnent souvent aucun symptôme précoce.',
        ],
        note: {
          tone: 'safe',
          text: 'Avoir des verrues génitales ne signifie pas nécessairement avoir un type à haut risque cancérogène ; les types responsables des verrues sont généralement différents des types à haut risque.',
        },
      },
      {
        title: 'Traitement et prévention',
        paragraphs: [
          'Aucun médicament n\u2019élimine directement le virus. Les verrues peuvent être traitées par cryothérapie, cautérisation ou médicaments locaux prescrits par un médecin, et elles peuvent réapparaître après le traitement. Le vaccin, comme Gardasil, protège contre des types importants du HPV mais ne traite pas une infection existante. Il n\u2019existe pas de test unique approuvé détectant tous les types de HPV chez tout le monde ; le dépistage du col de l\u2019utérus se fait selon l\u2019âge et les recommandations locales.',
        ],
        bullets: [
          'Un dépistage régulier du col est recommandé de 21 à 65 ans : frottis tous les 3 ans, ou test HPV tous les 5 ans, selon les recommandations locales.',
          'Le vaccin est recommandé pour les filles et les garçons à 11-12 ans, peut commencer à 9 ans et reste disponible jusqu\'à 26 ans pour ceux qui ne l\'ont pas eu plus tôt ; après 26 ans, la décision se prend avec le médecin.',
        ],
      },
    ],
    sourceIds: ['aidsmap-hpv'],
    symptomTags: ['rash', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'HPV papillomavirus humain verrues génitales chou-fleur vaccin Gardasil cancer du col',
  },
  {
    id: 'herpes',
    slug: 'herpes',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Herpès simplex',
    englishTag: 'HSV-1 / HSV-2',
    shortLabel: 'Herpès',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Un virus courant à deux types principaux : le HSV-1 est surtout lié à l\u2019herpès buccal et le HSV-2 à l\u2019herpès génital, mais l\u2019un ou l\u2019autre peut infecter la bouche ou les organes génitaux. Le virus reste latent dans les nerfs et peut se réactiver. Pour l\u2019herpès génital en particulier, consultez l\u2019article séparé du guide « Herpès génital ».',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Petits groupes de vésicules douloureuses autour de la bouche, des organes génitaux ou de l\u2019anus.',
          'Les vésicules se transforment en ulcères superficiels puis guérissent.',
          'Démangeaisons, picotements ou brûlures avant l\u2019apparition des ulcères.',
          'Douleur en urinant si les lésions sont proches du méat urinaire.',
          'Lors du premier épisode, il peut y avoir de la fièvre, des courbatures, des maux de tête et des ganglions gonflés.',
          'Les épisodes peuvent récidiver, et ils deviennent souvent plus courts ou moins sévères avec le temps.',
        ],
        note: {
          tone: 'info',
          text: 'Beaucoup de personnes n\u2019ont pas de symptômes nets, et le virus peut se transmettre même sans ulcères visibles, bien que le risque de transmission soit plus élevé pendant un épisode.',
        },
      },
      {
        title: 'Diagnostic, traitement et prévention',
        paragraphs: [
          'Un écouvillonnage PCR réalisé directement sur un ulcère ou une vésicule active est l\u2019un des moyens les plus importants de confirmer un diagnostic d\u2019herpès.',
          'Les antiviraux comme l\u2019aciclovir ou le valaciclovir peuvent réduire la durée et la fréquence des épisodes et le risque de transmission, mais ils n\u2019éliminent pas le virus. Évitez les contacts sexuels ou buccaux en présence de lésions ou de symptômes annonciateurs, et utilisez des moyens de barrière en sachant qu\u2019ils ne couvrent pas toute la peau susceptible de porter le virus.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Écouvillonnage d\u2019herpès sur un ulcère actif', value: 'PCR HSV (écouvillon)' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 3,
    searchKeywords:
      'herpès HSV herpès simplex buccal génital ulcères vésicules douleur démangeaisons brûlures fièvre ganglions PCR aciclovir valaciclovir',
  },
  {
    id: 'genital-herpes',
    slug: 'genital-herpes',
    category: 'viral',
    kicker: 'Infection virale',
    title: 'Herpès génital',
    englishTag: 'Genital HSV-1 / HSV-2',
    shortLabel: 'Herpès génital',
    icon: 'circle-dot',
    isInfection: true,
    summary:
      'Une infection virale courante des organes génitaux, de l\u2019anus et de la peau environnante, causée par les virus de l\u2019herpès simplex HSV-1 et HSV-2 ; l\u2019un ou l\u2019autre type peut provoquer un herpès génital. Le virus reste latent dans les nerfs et les épisodes peuvent récidiver de temps à autre, et beaucoup de personnes n\u2019ont pas de symptômes nets. Pour l\u2019herpès en général, et l\u2019herpès buccal en particulier, consultez l\u2019article séparé du guide « Herpès simplex ».',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Petits groupes de vésicules douloureuses sur les organes génitaux, l\u2019anus, les fesses ou le haut des cuisses, qui se transforment en ulcères superficiels puis guérissent.',
          'Démangeaisons, picotements, brûlures ou douleur dans la zone avant l\u2019apparition des vésicules ; ces symptômes annonciateurs précèdent souvent un épisode.',
          'Douleur ou brûlures en urinant si les lésions sont proches du méat urinaire, et parfois des écoulements inhabituels.',
          'Lors du premier épisode, les symptômes peuvent être plus sévères : fièvre, maux de tête, courbatures et ganglions douloureux et gonflés dans l\u2019aine.',
          'Les épisodes récurrents sont généralement plus courts et plus légers que le premier épisode, et peuvent s\u2019atténuer avec le temps.',
        ],
        note: {
          tone: 'info',
          text: 'Beaucoup de personnes n\u2019ont jamais de symptômes nets, ou ils sont trop légers pour être remarqués, et le virus peut se transmettre même sans lésions visibles, bien que le risque de transmission soit plus élevé pendant un épisode.',
        },
      },
      {
        title: 'Diagnostic et prévention',
        paragraphs: [
          'Un écouvillonnage PCR réalisé directement sur une vésicule ou une lésion active est l\u2019un des moyens les plus importants de confirmer un herpès génital et d\u2019en identifier le type ; il vaut donc mieux consulter tôt pendant un épisode. Les analyses de sang ne sont généralement pas utilisées en routine, et un dépistage de routine des infections sexuellement transmissibles peut ne pas inclure l\u2019herpès si vous ne mentionnez pas de symptômes.',
          'Évitez les rapports vaginaux, anaux et buccaux pendant les symptômes annonciateurs et les lésions jusqu\u2019à leur guérison complète. Les préservatifs réduisent le risque de transmission mais ne l\u2019éliminent pas, car ils ne couvrent pas toute la peau susceptible de porter le virus.',
        ],
      },
      {
        title: 'L\u2019infection',
        paragraphs: [
          'L\u2019herpès génital se transmet par contact avec la peau ou les muqueuses portant le virus, lors de rapports vaginaux, anaux ou buccaux ; l\u2019herpès buccal d\u2019un partenaire peut passer aux organes génitaux lors de rapports buccaux, et l\u2019inverse est aussi possible. Le virus peut être excrété par la peau sans lésions visibles et être transmis sans qu\u2019aucune des deux personnes le sache, mais le risque de transmission est beaucoup plus élevé pendant un épisode ou lorsque des picotements et des brûlures sont ressentis au préalable.',
        ],
        bullets: [
          'Beaucoup de personnes n\u2019ont jamais de symptômes ; chez certaines, le premier épisode apparaît dans les jours suivant l\u2019infection, et chez d\u2019autres, le premier épisode perceptible survient des années plus tard ; le moment et la source de l\u2019infection ne peuvent donc généralement pas être déterminés, et un épisode ne signifie pas nécessairement une infection récente ni une infidélité du partenaire.',
          'Le virus reste latent dans les nerfs toute la vie et peut se réactiver de temps à autre ; l\u2019herpès génital dû au HSV-2 récidive généralement plus souvent que l\u2019herpès génital dû au HSV-1.',
          'La maladie peut être plus sévère en cas d\u2019immunité affaiblie, avec des lésions étendues, à guérison lente ou qui s\u2019étendent. Le virus peut passer à un nouveau-né pendant l\u2019accouchement, surtout en cas de première infection proche de l\u2019accouchement ou de lésions actives, et cela peut être dangereux pour le bébé.',
          'Consultez rapidement dès les premières vésicules ou lésions douloureuses afin qu\u2019un écouvillonnage puisse être réalisé pendant qu\u2019elles sont actives, et dites au médecin si vous êtes enceinte ou si votre immunité est affaiblie.',
        ],
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Aucun traitement n\u2019élimine définitivement le virus, mais les médicaments antiviraux comme l\u2019aciclovir ou le valaciclovir aident à gérer les épisodes. Ils peuvent être pris au début de chaque épisode pour le raccourcir et en réduire la sévérité, ou chaque jour en traitement suppressif lorsque les épisodes sont fréquents ou sévères, ou pour réduire le risque de transmettre le virus à un partenaire.',
        ],
        bullets: [
          'Commencez le traitement dès les premiers picotements, brûlures ou l\u2019apparition de vésicules, selon le plan du médecin ; plus il commence tôt, plus il aide. N\u2019attendez pas s\u2019il s\u2019agit d\u2019un premier épisode ou d\u2019un épisode sévère, ou en cas d\u2019immunité affaiblie ou de grossesse.',
          'Les antalgiques, des vêtements amples, une hygiène douce et le fait de boire suffisamment de liquides aident, et verser de l\u2019eau sur la zone en urinant peut réduire la douleur causée par les lésions. Ne percez pas les vésicules, lavez-vous les mains après avoir touché la zone et ne vous touchez pas les yeux.',
          'Évitez les rapports buccaux, vaginaux et anaux pendant les symptômes annonciateurs et les lésions jusqu\u2019à leur guérison complète ; les préservatifs réduisent le risque mais ne l\u2019éliminent pas.',
          'Informez votre partenaire afin qu\u2019il sache à quoi être attentif et puisse consulter si des symptômes apparaissent ; un partenaire sans symptômes n\u2019a généralement pas besoin d\u2019un traitement préventif de routine, et un traitement suppressif quotidien peut être envisagé si le partenaire n\u2019est pas infecté ou si l\u2019anxiété liée à la transmission est élevée.',
        ],
      },
      {
        title: 'Après l\u2019infection',
        paragraphs: [
          'L\u2019herpès génital est très courant et gérable, et il ne diminue pas votre valeur ni ne signifie la fin de votre vie sexuelle. Informer un partenaire avant les rapports renforce la confiance et vous permet de prendre ensemble des décisions sur la prévention et le traitement.',
        ],
        bullets: [
          'Les épisodes deviennent souvent moins fréquents ou plus légers avec le temps. Certaines personnes remarquent des déclencheurs comme la maladie, la fatigue, le stress, les frottements ou les règles ; les remarquer aide à s\u2019organiser et n\u2019est pas une raison de se blâmer.',
          'Si les épisodes sont fréquents, sévères ou affectent votre vie émotionnelle ou sexuelle, discutez d\u2019un traitement suppressif quotidien avec un médecin et réévaluez-le de temps à autre.',
          'Informez la personne qui suit votre grossesse d\u2019antécédents d\u2019herpès génital, même s\u2019ils remontent à longtemps, et contactez-la immédiatement si un premier épisode survient pendant la grossesse ou si des symptômes apparaissent près de l\u2019accouchement, afin que le traitement et l\u2019accouchement puissent être planifiés si nécessaire.',
          'Consultez en urgence si vous ne pouvez pas uriner, ou en cas de douleur ou de rougeur oculaire, de sensibilité à la lumière ou de changement de vision, de maux de tête sévères, de raideur de la nuque ou de confusion, de lésions qui s\u2019étendent ou ne guérissent pas, ou de toute vésicule ou fièvre chez un nouveau-né.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Écouvillonnage d\u2019herpès sur une lésion génitale active', value: 'HSV PCR Swab' }],
    sourceIds: ['aidsmap-herpes'],
    symptomTags: ['ulcers-blisters', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 5,
    searchKeywords:
      'herpès génital HSV-2 HSV-1 ulcères génitaux vésicules douleur démangeaisons brûlures picotements épisode récurrent PCR aciclovir valaciclovir partenaire grossesse nouveau-né',
  },
  {
    id: 'chlamydia',
    slug: 'chlamydia',
    category: 'bacterial',
    kicker: 'Infection bactérienne',
    title: 'Chlamydia',
    englishTag: 'Chlamydia',
    shortLabel: 'Chlamydia',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une infection bactérienne causée par Chlamydia trachomatis, pouvant toucher le col de l\u2019utérus, l\u2019urètre, le rectum ou la gorge. Beaucoup de personnes n\u2019ont aucun symptôme.',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Chez la femme : écoulements vaginaux inhabituels, brûlures en urinant, saignements entre les règles ou après les rapports, douleur du bas-ventre ou douleur pendant les rapports.',
          'Chez l\u2019homme : écoulement pénien, brûlures en urinant, douleur ou gonflement d\u2019un ou des deux testicules, plus rarement.',
          'Infection rectale : douleur, écoulement ou saignement de l\u2019anus, parfois sans symptôme.',
          'Infection de la gorge : souvent sans symptôme, parfois mal de gorge.',
        ],
        note: {
          tone: 'note',
          text: 'Sans traitement, elle peut provoquer une inflammation pelvienne et des complications de fertilité chez certaines femmes, et une épididymite chez l\u2019homme.',
        },
      },
      {
        title: 'Diagnostic et traitement',
        paragraphs: [
          'On utilise généralement un test d\u2019amplification des acides nucléiques (NAAT). Le prélèvement doit être fait au site de l\u2019exposition (organes génitaux, rectum ou gorge), car un simple test urinaire ne suffit pas toujours en cas d\u2019exposition buccale ou anale.',
          'La chlamydia se traite par des antibiotiques choisis par le médecin. Les partenaires doivent être évalués et traités si nécessaire, et les rapports sexuels doivent être évités jusqu\u2019à la fin du traitement selon les consignes du médecin.',
        ],
        bullets: [
          'Refaire le test environ 3 mois après le traitement, même si le partenaire a été traité.',
          'Les partenaires des 60 derniers jours ont besoin d\'un test et d\'un traitement préventif, et doivent éviter les rapports jusqu\'à la fin de leur traitement.',
          'Au moment du diagnostic, le VIH, la gonorrhée et la syphilis sont aussi testés.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Test de la chlamydia', value: 'Chlamydia NAAT' }],
    sourceIds: ['aidsmap-chlamydia'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'chlamydia trachomatis écoulements brûlures urinaires douleur testiculaire douleur pelvienne saignements entre les règles douleur rectale NAAT prélèvement',
  },
  {
    id: 'gonorrhea',
    slug: 'gonorrhea',
    category: 'bacterial',
    kicker: 'Infection bactérienne',
    title: 'Gonorrhée',
    englishTag: 'Gonorrhea',
    shortLabel: 'Gonorrhée',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une infection bactérienne causée par Neisseria gonorrhoeae, pouvant toucher les organes génitaux, le rectum, la gorge et les yeux. Elle peut être sans symptômes, en particulier certaines infections du col ou de la gorge.',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Chez l\u2019homme : écoulement pénien blanc, jaune ou verdâtre, brûlures ou douleur en urinant, parfois douleur ou gonflement testiculaire.',
          'Chez la femme : écoulements vaginaux augmentés ou modifiés, brûlures en urinant, saignements entre les règles ou après les rapports, douleur du bas-ventre ou pelvienne.',
          'Rectum : écoulement, démangeaisons, douleur, saignement ou douleur à la selle.',
          'Gorge : inflammation ou mal de gorge possibles, mais l\u2019infection est souvent sans symptôme.',
        ],
        note: {
          tone: 'note',
          text: 'Une infection non traitée peut entraîner une inflammation pelvienne ou des complications de fertilité, et plus rarement une diffusion au sang ou aux articulations. La résistance aux antibiotiques augmente, donc n\u2019utilisez pas d\u2019antibiotique de vous-même.',
        },
      },
      {
        title: 'Diagnostic et traitement',
        paragraphs: [
          'Le diagnostic repose généralement sur un NAAT au site de l\u2019exposition (organes génitaux, gorge ou rectum) ; un simple test urinaire ne suffit pas toujours. Le médecin détermine le traitement selon les recommandations les plus récentes et la résistance, et un dépistage de la chlamydia peut aussi être nécessaire.',
        ],
        bullets: [
          'Refaire le test environ 3 mois après le traitement, même si le partenaire a été traité.',
          'Les partenaires des 60 derniers jours ont besoin d\'un test et d\'un traitement préventif, et doivent éviter les rapports jusqu\'à la fin de leur traitement.',
          'Au moment du diagnostic, le VIH, la chlamydia et la syphilis sont aussi testés.',
        ],
      },
    ],
    testNameCopy: [{ label: 'Test de la gonorrhée', value: 'Gonorrhea NAAT' }],
    sourceIds: ['aidsmap-gonorrhoea'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'gonorrhée Neisseria écoulement purulent jaune vert brûlures urinaires testicule bassin saignement rectal mal de gorge œil résistance antibiotiques NAAT',
  },
  {
    id: 'mgen',
    slug: 'mgen',
    category: 'bacterial',
    kicker: 'Infection bactérienne',
    title: 'Mycoplasme génital',
    englishTag: 'Mycoplasma genitalium',
    shortLabel: 'Mycoplasme',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une bactérie pouvant toucher le col de l\u2019utérus ou l\u2019urètre, et parfois le rectum. Elle se transmet surtout par rapports vaginaux ou anaux, et le rôle de la transmission buccale n\u2019est pas encore tranché.',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Écoulements vaginaux ou pénien.',
          'Brûlures ou douleur en urinant.',
          'Saignements après les rapports ou entre les règles chez certaines femmes.',
          'Douleur pelvienne ou signes de cervicite dans certains cas.',
          'Beaucoup d\u2019infections ne provoquent aucun symptôme.',
        ],
      },
    ],
    callout: {
      tone: 'note',
      title: 'Remarque importante sur le dépistage et le traitement',
      text: 'Un test moléculaire est utilisé lorsqu\u2019il existe une raison médicale. La bactérie peut être résistante à certains antibiotiques ; le médecin doit donc déterminer le traitement, et un dépistage au hasard ou un auto-traitement n\u2019est pas conseillé.',
    },
    testNameCopy: [{ label: 'Test du mycoplasme', value: 'M. genitalium NAAT' }],
    sourceIds: ['cdc-mgen'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'mycoplasme génital Mycoplasma genitalium Mgen écoulements brûlures urinaires saignements après les rapports col urètre résistance antibiotiques',
  },
  {
    id: 'chancroid',
    slug: 'chancroid',
    category: 'bacterial',
    kicker: 'Infection bactérienne plus rare',
    title: 'Chancre mou',
    englishTag: 'Chancroid',
    shortLabel: 'Chancre mou',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une infection bactérienne plus rare, transmise par contact sexuel, généralement marquée par un ulcère génital douloureux, parfois accompagné d\u2019un gonflement douloureux des ganglions inguinaux.',
    callout: {
      tone: 'info',
      text: 'Tout ulcère génital nécessite une évaluation médicale et des tests, car l\u2019aspect de l\u2019ulcère seul ne permet pas de distinguer le chancre mou de la syphilis et de l\u2019herpès.',
    },
    sourceIds: ['who-sti'],
    symptomTags: ['ulcers-blisters', 'pain'],
    readingMinutes: 1,
    searchKeywords: 'chancre mou ulcère douloureux ganglions gonflés ulcère génital',
  },
  {
    id: 'lgv',
    slug: 'lgv',
    category: 'bacterial',
    kicker: 'Infection bactérienne plus rare',
    title: 'Lymphogranulome vénérien (LGV)',
    englishTag: 'LGV',
    shortLabel: 'LGV',
    icon: 'circle-dot-dashed',
    isInfection: true,
    summary:
      'Une infection bactérienne causée par certains types de chlamydia. Elle peut provoquer un petit ulcère génital transitoire, ou un gonflement douloureux des ganglions, ou une inflammation, une douleur ou des écoulements au rectum.',
    callout: {
      tone: 'info',
      text: 'Toute douleur anale persistante ou tout gonflement des ganglions nécessite une évaluation médicale et des tests spécialisés, car l\u2019aspect et les symptômes seuls n\u2019identifient pas la cause.',
    },
    sourceIds: ['who-sti', 'aidsmap-chlamydia'],
    symptomTags: ['ulcers-blisters', 'pain', 'discharge'],
    readingMinutes: 1,
    searchKeywords: 'LGV lymphogranulome vénérien chlamydia rectite douleur anale ganglions',
  },
  {
    id: 'trich',
    slug: 'trich',
    category: 'parasitic',
    kicker: 'Infection parasitaire',
    title: 'Trichomonase',
    englishTag: 'Trichomoniasis',
    shortLabel: 'Trichomonase',
    icon: 'bug',
    isInfection: true,
    summary:
      'Une infection parasitaire causée par Trichomonas vaginalis, transmise surtout par contact sexuel. La plupart des personnes n\u2019ont aucun symptôme.',
    subsections: [
      {
        title: 'Symptômes possibles',
        bullets: [
          'Chez la femme : écoulements vaginaux augmentés, fluides, jaunes ou verdâtres, parfois nettement malodorants ; démangeaisons, rougeurs ou douleurs de la région génitale ; brûlures en urinant ou douleur pendant les rapports.',
          'Chez l\u2019homme : démangeaisons ou irritation à l\u2019intérieur du pénis, brûlures après avoir uriné ou éjaculé, ou écoulement pénien.',
        ],
      },
      {
        title: 'Dépistage',
        paragraphs: [
          'Le diagnostic repose sur un examen de laboratoire d\u2019un prélèvement ou d\u2019un écouvillonnage (comme un NAAT), et un dépistage simultané d\u2019autres infections sexuellement transmissibles peut aussi être réalisé.',
        ],
        bullets: [
          'Chez les femmes, le test est refait environ 3 mois après le traitement.',
          'Chez les femmes, la dose multiple (métronidazole 500 mg deux fois par jour pendant 7 jours) est meilleure qu\'une dose unique.',
          'La trichomonase multiplie le risque de VIH d\'environ 1,5.',
        ],
      },
      {
        title: 'Traitement',
        paragraphs: [
          'Les symptômes peuvent aller et venir, et l\u2019infection peut persister sans traitement. Elle se traite par un antiparasitaire prescrit par un médecin, et le ou les partenaires doivent être évalués pour éviter une réinfection.',
        ],
      },
    ],
    sourceIds: ['cdc-trich'],
    symptomTags: ['discharge', 'burning-urine', 'pain', 'asymptomatic'],
    readingMinutes: 2,
    searchKeywords:
      'trichomonase trichomonas parasite écoulements mousseux odeur démangeaisons rougeurs brûlures urinaires douleur éjaculation',
  },
  {
    id: 'other',
    slug: 'other',
    category: 'parasitic',
    kicker: 'Infections parasitaires et cutanées',
    title: 'Autres infections liées au contact sexuel',
    englishTag: 'Poux / Gale / Molluscum',
    shortLabel: 'Autres infections cutanées',
    icon: 'bug',
    isInfection: true,
    summary:
      'Outre les infections principales, il existe des parasites et des affections cutanées qui peuvent se transmettre lors de contacts cutanés intimes, même si elles ne sont pas toutes limitées à la transmission sexuelle.',
    subsections: [
      {
        title: 'Poux du pubis',
        paragraphs: [
          'De petits insectes qui vivent dans les poils pubiens et peuvent se transmettre par contact corporel intime ou parfois par le partage de vêtements et de literie. Les principaux symptômes sont des démangeaisons intenses et la présence d\u2019insectes ou de petits œufs fixés aux poils. Le traitement nécessite une préparation spécifique et le lavage des vêtements et de la literie selon les consignes du pharmacien ou du médecin.',
        ],
      },
      {
        title: 'Gale',
        paragraphs: [
          'Provoquée par un minuscule acarien qui creuse la couche superficielle de la peau. Elle se transmet surtout par contact cutané direct et prolongé, et peut survenir lors de rapports sexuels. Elle provoque des démangeaisons intenses, plus fortes la nuit, et une éruption ou des sillons fins entre les doigts ou autour du poignet, de la taille et des organes génitaux. La personne atteinte et les contacts proches doivent être évalués et traités en même temps.',
        ],
      },
      {
        title: 'Molluscum contagiosum',
        paragraphs: [
          'Une infection virale cutanée qui provoque de petites bosses rondes et lisses, souvent avec une dépression centrale. Elle peut se transmettre par contact cutané direct, y compris sexuel, mais elle n\u2019est pas limitée à la transmission sexuelle.',
        ],
      },
    ],
    sourceIds: ['who-sti'],
    symptomTags: ['rash'],
    readingMinutes: 2,
    searchKeywords:
      'autres infections poux du pubis gale molluscum contagiosum démangeaisons nocturnes bosses lisses',
  },
  {
    id: 'lookalikes',
    slug: 'lookalikes',
    category: 'lookalikes',
    kicker: 'Pas nécessairement sexuellement transmissibles',
    title: 'Affections qui ressemblent à des IST',
    englishTag: 'VB / Candidose / IU',
    shortLabel: 'Affections similaires',
    icon: 'stethoscope',
    summary:
      'Certains symptômes courants comme des écoulements, des démangeaisons ou des brûlures en urinant peuvent venir d\u2019affections qui ne sont pas nécessairement sexuellement transmissibles. L\u2019évaluation médicale est le moyen fiable de les distinguer.',
    subsections: [
      {
        title: 'Vaginose bactérienne (VB)',
        paragraphs: [
          'Due à un déséquilibre des bactéries naturellement présentes dans le vagin, et non à une IST au sens classique. Elle peut provoquer des écoulements ou une odeur inhabituels, et parfois ne donner aucun symptôme.',
        ],
      },
      {
        title: 'Candidose (mycose)',
        paragraphs: [
          'Une infection fongique courante qui peut provoquer des démangeaisons, des rougeurs ou des écoulements inhabituels. Elle n\u2019est pas nécessairement sexuellement transmissible et peut être liée à plusieurs facteurs comme les antibiotiques ou les changements hormonaux.',
        ],
      },
      {
        title: 'Infection urinaire (IU)',
        paragraphs: [
          'Peut provoquer des brûlures en urinant, un besoin fréquent d\u2019uriner ou une douleur du bas-ventre, des symptômes qui ressemblent à la chlamydia ou à la gonorrhée. Elle n\u2019est pas nécessairement sexuellement transmissible et nécessite généralement un examen d\u2019urine et une évaluation médicale.',
        ],
      },
    ],
    callout: {
      tone: 'safe',
      title: 'Un rappel rassurant',
      text: 'Des brûlures, des démangeaisons ou des écoulements ne signifient pas automatiquement une IST. Un examen médical serein aide à identifier la vraie cause et à recevoir le traitement adapté.',
    },
    symptomTags: ['discharge', 'burning-urine', 'pain'],
    readingMinutes: 2,
    searchKeywords:
      'affections similaires vaginose bactérienne VB candidose mycose infection urinaire IU brûlures urinaires démangeaisons écoulements',
  },
  { ...oralSectionFr, slug: 'oral' },
  {
    id: "anal-fissure-hemorrhoids",
    slug: "anal-fissure-hemorrhoids",
    category: "lookalikes",
    kicker: "Pas une infection sexuellement transmissible",
    title: "Fissure anale et hémorroïdes",
    englishTag: "Anal fissure / Haemorrhoids",
    shortLabel: "Fissure et hémorroïdes",
    icon: "stethoscope",
    summary: "La fissure anale est une petite déchirure de la muqueuse de l’anus et les hémorroïdes sont des veines gonflées autour ou dans l’anus. Fréquentes et non sexuellement transmissibles, elles peuvent être confondues avec des IST ; l’examen médical fait la différence.",
    subsections: [
      {
        title: "Aspect et sensations",
        bullets: [
          "Fissure : petite coupure, sang rouge vif sur le papier, douleur vive ou brûlure pendant et après les selles. Hémorroïdes : gonflement ou boule molle, saignement parfois sans douleur, ou très douloureuse si un caillot se forme. Les hémorroïdes ressemblent parfois au HPV et peuvent être confondues avec les verrues génitales ; l’examen du médecin les distingue. L’aspect seul ne suffit pas au diagnostic."
        ]
      },
      {
        title: "Causes et risque",
        bullets: [
          "La fissure vient surtout de selles dures, constipation et efforts, diarrhées répétées ou frottements ; le sexe anal sans assez de lubrifiant peut blesser. Les hémorroïdes s’aggravent avec constipation, efforts, longues stations aux toilettes, grossesse et surpoids. Une fissure anale peut augmenter le risque d’infection par le VIH : peau ouverte et sang facilitent l’entrée du virus, surtout lors de sexe anal sans préservatif. Reportez le sexe anal jusqu’à guérison."
        ]
      },
      {
        title: "Traitement et soins",
        bullets: [
          "Selles molles sans forcer : fibres, eau, mouvement. Bains d’eau tiède et nettoyage doux à l’eau aident. N’utilisez pas crèmes, suppositoires ou laxatifs longtemps sans avis ; le médecin choisit le traitement, parfois un geste ou une chirurgie. Nous recommandons un médecin dermatologue-vénéréologue pour confirmer et écarter verrues, herpès, syphilis ou autre infection."
        ]
      },
      {
        title: "Après, et quand consulter vite",
        bullets: [
          "Une petite fissure guérit souvent en quelques semaines ; les hémorroïdes peuvent revenir si la constipation revient. Consultez vite si saignement important ou persistant, douleur forte, fièvre avec gonflement (abcès possible), boule irréductible, selles noires, perte de poids, ou fissure sans amélioration après des semaines. Exposition possible au VIH : demandez la PEP immédiatement, limite 72 heures."
        ]
      },
      {
        title: "Visite chez notre médecin",
        bullets: [
          "Nous recommandons le dermatologue-vénéréologue ; notre clinique de dermatologie est le dimanche — demandez le Dr Ali. Adresse : Faisal, rue El Eshreen, Borg El Nour, premier étage supérieur, près de la bijouterie Al Taym, face à la pharmacie El Wakeel ; détails et carte sur la page des lieux de dépistage (/testing). Écoute, questions, examen externe simple, tests si besoin, en confidentialité et sans jugement. Dépistage VIH et syphilis tous les jours."
        ]
      }
    ],
    symptomTags: [
      "pain"
    ],
    readingMinutes: 4,
    searchKeywords: "fissure anale hémorroïdes saignement rectal douleur selles verrues HPV dermatologie anal fissure hemorrhoids"
  },
  {
    id: "living-with-hiv-uu",
    slug: "living-with-hiv-uu",
    category: "viral",
    kicker: "Vivre avec le VIH",
    title: "Après l’infection et U=U",
    englishTag: "Viral load / U=U",
    shortLabel: "Après l’infection et U=U",
    icon: "ribbon",
    summary: "Charge virale, principe U=U — indétectable signifie intransmissible sexuellement — et vie en bonne santé après le VIH, au même endroit.",
    subsections: [
      {
        title: "Charge virale : ce que signifie le nombre de copies dans le sang",
        bullets: [
          "La charge virale est la quantité de VIH dans le sang, en copies par millilitre (copies/ml). Élevée, le virus se multiplie activement, affaiblit l’immunité et augmente le risque de transmission. Basse, le traitement contrôle le virus ; avec un traitement régulier elle devient « indétectable », en général moins de 200 copies/ml. Indétectable ne veut pas dire guéri : le traitement doit continuer. C’est la mesure principale du succès du traitement ; les CD4 mesurent la force immunitaire."
        ]
      },
      {
        title: "U=U : indétectable = intransmissible",
        bullets: [
          "U=U : une personne vivant avec le VIH, charge virale indétectable et sous traitement, ne transmet pas le VIH sexuellement. Condition : suppression durable, en général moins de 200 copies/ml depuis au moins 6 mois, traitement quotidien et suivi régulier. U=U concerne la transmission sexuelle seulement, pas le partage de seringues ni la grossesse et l’allaitement, et ne protège pas des autres IST ni d’une grossesse."
        ]
      },
      {
        title: "Après l’infection : bien vivre",
        bullets: [
          "Avec traitement régulier et suivi, la plupart des personnes vivant avec le VIH vivent longtemps et en bonne santé. Suivi de la charge virale et des CD4, vaccins adaptés — vaccin hépatite B gratuit dans les hôpitaux des fièvres pour les personnes vivant avec le VIH — soutien psychologique et social. Consultez vite en cas de fièvre persistante, perte de poids, toux ou diarrhée qui ne s’améliore pas, essoufflement ou infection grave."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 4,
    searchKeywords: "charge virale copies indétectable intransmissible u=u après infection viral load"
  },
  {
    id: "hormones-transgender",
    slug: "hormones-transgender",
    category: "basics",
    kicker: "Santé transgenre",
    title: "Hormones et santé transgenre",
    englishTag: "Hormones / Transgender health",
    shortLabel: "Hormones",
    icon: "heart-pulse",
    summary: "Les hormones sont une décision médicale personnelle. Ici, nous ne dirons pas quoi prendre — seulement les précautions à connaître. Surtout : ne prenez aucune hormone sans médecin spécialiste.",
    subsections: [
      {
        title: "À surveiller :",
        bullets: [
          "1) Suivi et analyses : suivi médical et bilans réguliers (foie, lipides, glycémie, tension, hémoglobine), car les effets et risques varient selon la personne.",
          "2) Risques : certaines hormones peuvent augmenter le risque de caillot ou épaissir le sang, ou affecter tension, lipides et humeur, surtout en cas de tabac ou d’antécédents.",
          "3) Interactions : possibles avec d’autres médicaments, dont certains traitements VIH, PrEP et PEP ; dites tout au médecin.",
          "4) Fertilité : elle peut diminuer durablement ; parlez-en avant toute démarche.",
          "5) Injections et source : ne partagez jamais le matériel ; les sources inconnues sont dangereuses. Dites-le honnêtement au médecin, sans jugement.",
          "6) Santé mentale : soutien, acceptation et protection contre la violence font partie de la santé ; en cas de détresse, demandez de l’aide spécialisée."
        ]
      },
      {
        title: "Conseil important",
        bullets: [
          "Ne prenez aucune hormone sans médecin spécialiste, et n’augmentez jamais une dose seul. Consultez vite en cas de douleur ou gonflement d’une jambe, douleur thoracique, essoufflement, mal de tête brutal, jaunisse ou changement d’humeur sévère. Les hormones ne protègent ni du VIH ni des IST."
        ]
      },
      {
        title: "Pour plus d’informations",
        bullets: [
          "Nous recommandons la page Transat (ترانسات) : plateforme arabe par et pour les personnes trans au Moyen-Orient et en Afrique du Nord. Cherchez « Transat ترانسات » sur Facebook ou Instagram, ou contactez Merit sur WhatsApp en toute confidentialité."
        ]
      }
    ],
    symptomTags: [
      "asymptomatic"
    ],
    readingMinutes: 5,
    searchKeywords: "hormones transgenre œstrogène testostérone hormonothérapie transgender"
  },
{
  id: "vaginal-health",
  slug: "vaginal-health",
  "category": "basics",
  "kicker": "Santé vaginale",
  "title": "Personnes avec un vagin : santé sexuelle vaginale",
  "englishTag": "Vaginal health",
  "shortLabel": "Vagin",
  "icon": "heart-pulse",
  "summary": "Le vagin se nettoie seul et les pertes font partie de sa santé. Pour toutes les personnes avec un vagin, quelle que soit leur identité.",
  "subsections": [
    {
      "title": "Aspect et sensations",
      "bullets": [
        "La vulve est l’extérieur ; le vagin est un canal interne souple. Formes et couleurs varient beaucoup, c’est normal.",
        "Normalement pas de démangeaisons, brûlures ou douleurs persistantes. Un lubrifiant à base d’eau ou de silicone réduit les frottements.",
        "Pertes normales : claires, blanches ou crémeuses, odeur légère, variables selon le cycle. L’aspect seul ne diagnostique pas — le test confirme."
      ]
    },
    {
      "title": "Pertes normales ou non",
      "bullets": [
        "Normal : pertes claires/blanches sans démangeaison ni odeur forte.",
        "À vérifier : odeur de poisson, pertes grises, blanches épaisses avec fortes démangeaisons, jaunes/vertes, ou saignements hors règles.",
        "Vaginose bactérienne : déséquilibre, odeur de poisson. Mycose : démangeaisons et pertes blanches épaisses. Les symptômes se ressemblent : évitez les traitements répétés sans diagnostic."
      ]
    },
    {
      "title": "Soins sans douche vaginale",
      "bullets": [
        "Ne mettez ni douche, ni savon, ni produits parfumés dans le vagin : cela perturbe les bonnes bactéries.",
        "Lavez la vulve à l’eau tiède, séchez bien, sous-vêtements en coton.",
        "Ne mettez jamais ail, vinaigre ou herbes dans le vagin."
      ]
    },
    {
      "title": "Règles, contraception, IST",
      "bullets": [
        "Changez protections/cup régulièrement et lavez-vous les mains.",
        "Seul le préservatif protège aussi des IST ; les autres méthodes préviennent la grossesse. Choisissez avec un médecin.",
        "Sexe vaginal : VIH, chlamydia, gonorrhée, syphilis, HPV, herpès, trichomonase possibles, souvent sans symptômes. Préservatif, lubrifiant et dépistage régulier. Après un rapport sans préservatif, la PEP anti-VIH doit débuter sous 72 h."
      ]
    },
    {
      "title": "Quand consulter — chez Merit",
      "bullets": [
        "Douleur pelvienne forte, fièvre, saignements après rapport, plaies douloureuses, brûlures persistantes ou symptômes pendant une grossesse : consultez vite.",
        "Chez Merit : dépistage VIH et syphilis chaque jour, dermatologie/vénéréologie le dimanche, demandez le Dr Ali à Faisal, rue El Eshreen. Détails sur la page dépistage.",
        "Soins respectueux, confidentiels, sans jugement."
      ]
    }
  ],
  "symptomTags": [
    "discharge",
    "pain"
  ],
  "readingMinutes": 6,
  "searchKeywords": "vagin santé vaginale pertes démangeaisons vaginose mycose douche vaginale règles contraception"
},

{
  "id": "positive-sexual-health",
  slug: "positive-sexual-health",
  "category": "basics",
  "kicker": "Santé sexuelle positive",
  "title": "Santé sexuelle positive",
  "englishTag": "Positive sexual health",
  "shortLabel": "Santé positive",
  "icon": "heart-pulse",
  "summary": "La santé sexuelle, c'est consentement, plaisir, communication, sécurité et acceptation du corps, sans coercition ni stigmatisation.",
  "subsections": [
    {
      "title": "Consentement",
      "bullets": [
        "Accord libre, clair et enthousiaste à chaque étape ; le silence n'est pas un accord.",
        "On peut dire non ou arrêter à tout moment, même en couple ou marié."
      ]
    },
    {
      "title": "Plaisir",
      "bullets": [
        "Le plaisir est pour toutes et tous ; l'orgasme peut arriver ou non, sans échec.",
        "La douleur n'est pas normale : ralentir, lubrifiant, consulter si ça se répète."
      ]
    },
    {
      "title": "Communication",
      "bullets": [
        "Parler limites, préservatif, dépistage et contraception avant.",
        "Contrôle, jalousie et pression sont des signes d'insécurité."
      ]
    },
    {
      "title": "Corps et sécurité",
      "bullets": [
        "Tous les corps méritent respect, plaisir et soins.",
        "Préservatif, dépistage et vaccins sont des outils de sécurité."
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
  "kicker": "Corps et droits",
  "title": "Mutilations génitales féminines",
  "englishTag": "FGM",
  "shortLabel": "Excision",
  "icon": "scale",
  "summary": "Couper ou blesser les organes génitaux des filles sans raison médicale est nocif et criminalisé en Égypte, sans aucun bénéfice pour la santé.",
  "subsections": [
    {
      "title": "Ce que c'est",
      "bullets": [
        "Ablation partielle ou totale du clitoris et/ou des lèvres, ou autre blessure, sans besoin médical ; quatre types selon l'OMS, tous nocifs.",
        "Même faite par un médecin avec anesthésie, ce n'est ni sûr ni légal : le mal est la coupure elle-même."
      ]
    },
    {
      "title": "Conséquences",
      "bullets": [
        "Douleur, hémorragie, infection, problèmes urinaires, parfois décès ; à long terme douleur chronique, infections, problèmes menstruels, sexuels et obstétricaux.",
        "Traumatisme, anxiété et dépression sont possibles ; il n'existe pas de « petite » excision sûre."
      ]
    },
    {
      "title": "Mythes et loi",
      "bullets": [
        "L'excision ne protège ni la chasteté ni la propreté et n'est pas une condition de mariage ou de religion.",
        "Elle est criminalisée en Égypte même à la demande des parents ou par un médecin ; une fille en danger doit être protégée tôt."
      ]
    },
    {
      "title": "Soutien",
      "bullets": [
        "La personne excisée n'est pas fautive et mérite soins médicaux et psychologiques respectueux.",
        "Douleur, infections ou difficultés sexuelles : consulter un médecin respectueux ou contacter Merit sur WhatsApp."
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
  "kicker": "Corps et santé",
  "title": "Cycle menstruel et humeur",
  "englishTag": "Period and mood",
  "shortLabel": "Règles et humeur",
  "icon": "activity",
  "summary": "Les hormones du cycle peuvent affecter humeur, énergie, désir et douleur ; comprendre aide à distinguer le normal de ce qui nécessite un médecin.",
  "subsections": [
    {
      "title": "Le cycle",
      "bullets": [
        "En général 21 à 35 jours, saignement de deux à sept jours ; les variations sont normales.",
        "Le désir varie avec les hormones, la fatigue et le stress ; personne ne doit le sexe par peur de déplaire."
      ]
    },
    {
      "title": "SPM et TDPM",
      "bullets": [
        "Le syndrome prémenstruel cause irritabilité, tristesse, ballonnements et fatigue avant les règles.",
        "Le trouble dysphorique prémenstruel est plus grave et mérite diagnostic et traitement, pas de moquerie."
      ]
    },
    {
      "title": "Alertes",
      "bullets": [
        "Douleur qui empêche de vivre, saignement très abondant, plus d'une semaine, fièvre ou saignement entre les règles : consulter.",
        "Une douleur intense peut signaler endométriose, fibromes ou infection ; un saignement abondant peut causer une anémie."
      ]
    },
    {
      "title": "Respect",
      "bullets": [
        "« Tu as tes règles ? » ne doit pas annuler une colère légitime ; les sentiments méritent d'être entendus.",
        "Les règles ne sont ni honteuses ni impures ; en parler avec respect facilite les soins."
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
  "kicker": "Corps et image",
  "title": "Standards de beauté",
  "englishTag": "Beauty standards",
  "shortLabel": "Beauté",
  "icon": "info",
  "summary": "Les standards changent selon l'époque et le lieu, et l'industrie cosmétique profite du sentiment de ne pas être assez.",
  "subsections": [
    {
      "title": "Un marché",
      "bullets": [
        "Poids, couleur, cheveux et traits « beaux » changent : c'est mode et marché, pas nature.",
        "Publicités et filtres ne sont pas des visages réels ni des conseils médicaux."
      ]
    },
    {
      "title": "Peau, cheveux, poids",
      "bullets": [
        "La couleur de peau ne mesure ni valeur ni propreté ; les crèmes éclaircissantes peuvent être dangereuses.",
        "Les poils sont naturels ; le poids dépend aussi de la génétique, des hormones, du sommeil et du stress."
      ]
    },
    {
      "title": "Image corporelle",
      "bullets": [
        "L'obsession du miroir, de la nourriture ou la haine de soi mérite un soutien psychologique.",
        "Troubles alimentaires, vomissements provoqués ou évanouissements : aide médicale tôt, sans honte."
      ]
    },
    {
      "title": "Acceptation",
      "bullets": [
        "Votre valeur et vos droits au respect, au plaisir et aux soins ne dépendent pas d'une apparence.",
        "Choisissez librement maquillage, cheveux, vêtements et sport pour le plaisir, pas par peur du rejet."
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
  "title": "Contraception : comment choisir",
  "englishTag": "contraception-choices",
  "shortLabel": "Contraception",
  "icon": "info",
  "summary": "Article de The Sex Talk بالعربي. Aucune méthode ne convient à tout le monde : le choix dépend de votre santé, de votre rythme et de vos projets, sans pression.",
  "subsections": [
    {
      "title": "Long-acting methods",
      "bullets": [
        "Article de The Sex Talk بالعربي. Aucune méthode ne convient à tout le monde : le choix dépend de votre santé, de votre rythme et de vos projets, sans pression."
      ]
    },
    {
      "title": "Daily and monthly methods",
      "bullets": [
        "Article de The Sex Talk بالعربي. Aucune méthode ne convient à tout le monde : le choix dépend de votre santé, de votre rythme et de vos projets, sans pression."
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
  "title": "Consulter un·e gynécologue sans peur",
  "englishTag": "gynecologist-visit",
  "shortLabel": "Gynécologue",
  "icon": "info",
  "summary": "Article de The Sex Talk بالعربي. C’est un soin, pas un test de morale : intimité, explications et consentement avant tout examen.",
  "subsections": [
    {
      "title": "Before the visit",
      "bullets": [
        "Article de The Sex Talk بالعربي. C’est un soin, pas un test de morale : intimité, explications et consentement avant tout examen."
      ]
    },
    {
      "title": "During the exam",
      "bullets": [
        "Article de The Sex Talk بالعربي. C’est un soin, pas un test de morale : intimité, explications et consentement avant tout examen."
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
  "title": "Mariage d’enfants : pourquoi il nuit",
  "englishTag": "child-marriage",
  "shortLabel": "Mariage d’enfants",
  "icon": "info",
  "summary": "Article de The Sex Talk بالعربي. Ce n’est pas une protection : éducation interrompue, violences, grossesse précoce, et pas de consentement libre.",
  "subsections": [
    {
      "title": "Health and mental-health risks",
      "bullets": [
        "Article de The Sex Talk بالعربي. Ce n’est pas une protection : éducation interrompue, violences, grossesse précoce, et pas de consentement libre."
      ]
    },
    {
      "title": "Consent and rights",
      "bullets": [
        "Article de The Sex Talk بالعربي. Ce n’est pas une protection : éducation interrompue, violences, grossesse précoce, et pas de consentement libre."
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
