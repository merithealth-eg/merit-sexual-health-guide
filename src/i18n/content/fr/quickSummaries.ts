import type { QuickSummary } from '../../../data/quickSummaries';

export const QUICK_SUMMARIES_FR: Record<string, QuickSummary> = {
  hiv: {
    symptoms:
      'Il peut n\u2019y avoir aucun symptôme pendant des années ; quelques semaines après l\u2019infection, des symptômes proches de la grippe peuvent apparaître, comme de la fièvre, une éruption et des ganglions gonflés.',
    testing:
      'Une prise de sang ; la période fenêtre varie selon le type de test : 10 à 33 jours pour la PCR (NAT), 14 jours pour le test rapide de 4e génération, 28 jours pour la 3e génération et 56 jours pour la 2e génération.',
    treatmentLabel: 'Prévention',
    treatment:
      'La PrEP est un médicament préventif pris avant une exposition possible par les personnes qui peuvent en bénéficier (des injections à action prolongée existent), tandis que la PEP est un traitement préventif d\u2019urgence commencé après une exposition possible dans les 72 heures. La différence est le moment : la PrEP avant l\u2019exposition, la PEP après.',
  },
  hav: {
    symptoms:
      'Fatigue, nausées, douleur abdominale, fièvre, jaunisse et urines foncées ; l\u2019infection est généralement temporaire et s\u2019améliore dans la plupart des cas.',
    testing:
      'Une prise de sang : les IgM anti-VHA signifient une infection récente ou en cours, et les anticorps totaux anti-VHA sans IgM signifient une immunité due à une infection ancienne ou à la vaccination.',
    treatment:
      'Il n\u2019existe pas de traitement antiviral spécifique ; le traitement est symptomatique (repos, hydratation et alimentation), en évitant les médicaments qui affectent le foie comme le paracétamol, et l\u2019hôpital n\u2019est nécessaire que dans les cas sévères.',
    vaccine:
      'Un vaccin efficace existe, et la vaccination est l\u2019un des moyens de protection les plus importants avec l\u2019hygiène des mains et les barrières.',
  },
  hbv: {
    symptoms:
      'Beaucoup de personnes n\u2019ont aucun symptôme ; lorsqu\u2019ils apparaissent, ils peuvent inclure un jaunissement des yeux, des urines foncées, de la fatigue, des nausées et une douleur abdominale.',
    testing:
      'Une prise de sang avec des marqueurs comme HBsAg, anti-HBc et anti-HBs pour déterminer l\u2019état de l\u2019infection et de l\u2019immunité.',
    treatment:
      'Aucun traitement spécifique de l\u2019infection aiguë ; l\u2019infection chronique se traite par des médicaments oraux comme le ténofovir ou l\u2019entécavir, et le traitement est gratuit en Égypte dans les centres NCCVH.',
    vaccine: 'Un vaccin sûr et efficace, et le principal moyen de prévention.',
  },
  hcv: {
    symptoms:
      'La plupart des personnes ne ressentent aucun symptôme pendant des années ; lorsqu\u2019ils apparaissent : fatigue, nausées, douleur abdominale et jaunissement de la peau et des yeux.',
    testing:
      'On commence par les anticorps anti-VHC ; s\u2019ils sont positifs, un test ARN du VHC montre s\u2019il existe une infection active.',
    treatment:
      'Des traitements oraux modernes guérissent plus de 95 % des cas dans de nombreux contextes.',
  },
  mpox: {
    symptoms:
      'Une éruption qui commence au point de contact puis se transforme en vésicules, avec fièvre et ganglions gonflés.',
    testing: 'Un écouvillonnage direct d\u2019une vésicule ou de l\u2019éruption pour analyse en laboratoire.',
    treatment:
      'Aucun antiviral n\u2019a prouvé son efficacité ; le traitement est symptomatique avec un médecin spécialiste, et les cas sévères sont traités à l\u2019hôpital.',
    vaccine: 'Un vaccin existe pour certains groupes à risque.',
  },
  syphilis: {
    symptoms:
      'Un ulcère généralement indolore au début, puis une éruption pouvant apparaître sur les paumes et les plantes ; le stade latent peut être sans symptômes.',
    testing: 'Des analyses de sang comme RPR ou VDRL avec un test de confirmation adapté.',
    treatment:
      'La pénicilline est le traitement principal, et le schéma varie selon le stade, la grossesse et l\u2019état de santé ; un médecin spécialiste est préférable en raison d\u2019une éventuelle allergie à la pénicilline, auquel cas une alternative est utilisée.',
  },
  hpv: {
    symptoms:
      'La plupart des infections n\u2019ont aucun symptôme ; des verrues génitales peuvent apparaître, et certains types à haut risque peuvent évoluer en cancers.',
    testing:
      'Il n\u2019existe pas de test unique approuvé pour tous les types ; le dépistage du col se fait selon l\u2019âge et les recommandations.',
    treatment:
      'Aucun médicament n\u2019élimine directement le virus ; les verrues se traitent par cryothérapie, cautérisation ou médicaments locaux prescrits par un médecin.',
    vaccine:
      'Le vaccin, comme Gardasil, protège contre des types importants mais ne traite pas une infection existante.',
  },
  herpes: {
    symptoms:
      'De petits groupes de vésicules douloureuses qui se transforment en ulcères, et les épisodes peuvent récidiver ; beaucoup de personnes n\u2019ont pas de symptômes nets.',
    testing:
      'Un écouvillonnage PCR réalisé sur un ulcère ou une vésicule active est l\u2019un des moyens les plus importants de confirmer le diagnostic.',
    treatment:
      'Les antiviraux comme l\u2019aciclovir ou le valaciclovir réduisent la durée et la fréquence des épisodes, mais n\u2019éliminent pas le virus.',
  },
  chlamydia: {
    symptoms:
      'Beaucoup de personnes n\u2019ont aucun symptôme ; ils peuvent inclure des écoulements, des brûlures en urinant et une douleur du bas-ventre, et l\u2019infection peut toucher le rectum ou la gorge.',
    testing:
      'Un NAAT au site de l\u2019exposition ; un simple test urinaire ne suffit pas toujours.',
    treatment:
      'Des antibiotiques choisis par le médecin, avec évaluation des partenaires et abstinence jusqu\u2019à la fin du traitement.',
  },
  gonorrhea: {
    symptoms:
      'Écoulements et brûlures en urinant, et parfois aucun symptôme, surtout dans la gorge.',
    testing:
      'Un NAAT au site de l\u2019exposition ; un simple test urinaire ne suffit pas toujours.',
    treatment:
      'Le médecin le détermine selon les recommandations les plus récentes et la résistance, et un dépistage de la chlamydia peut aussi être nécessaire.',
  },
  mgen: {
    symptoms:
      'Écoulements et brûlures ou douleur en urinant, et douleur pelvienne ; beaucoup d\u2019infections sont sans symptômes.',
    testing:
      'Un test moléculaire lorsqu\u2019il existe une raison médicale, et un dépistage au hasard n\u2019est pas conseillé.',
    treatment:
      'Le médecin le détermine en raison d\u2019une résistance possible ; l\u2019auto-traitement n\u2019est pas conseillé.',
  },
  chancroid: {
    symptoms:
      'Un ulcère génital douloureux, parfois avec un gonflement douloureux des ganglions inguinaux.',
    testing:
      'Évaluation médicale et tests ; l\u2019aspect de l\u2019ulcère seul ne permet pas de le distinguer de la syphilis et de l\u2019herpès.',
    treatment: 'Veuillez consulter un médecin spécialiste.',
  },
  lgv: {
    symptoms:
      'Un petit ulcère transitoire, ou un gonflement douloureux des ganglions, ou une inflammation, une douleur ou des écoulements au rectum.',
    testing: 'Évaluation médicale et tests spécialisés.',
    treatment: 'Veuillez consulter un médecin spécialiste.',
  },
  trich: {
    symptoms:
      'Écoulements, démangeaisons et brûlures en urinant ; la plupart des personnes n\u2019ont aucun symptôme.',
    testing: 'Un examen de laboratoire sur un prélèvement ou un écouvillonnage (comme un NAAT).',
    treatment:
      'Un antiparasitaire prescrit par le médecin, avec évaluation du ou des partenaires.',
  },
  other: {
    symptoms:
      'Cela varie selon l\u2019affection : démangeaisons intenses, petites bosses ou excroissances cutanées.',
    testing: 'Évaluation médicale.',
    treatment:
      'Une préparation spécifique ou un traitement simultané des contacts, selon l\u2019affection.',
  },
  lookalikes: {
    symptoms:
      'Écoulements, démangeaisons, brûlures en urinant ou douleur du bas-ventre.',
    testing: 'Évaluation médicale, et un examen d\u2019urine peut être nécessaire.',
    treatment:
      'Le médecin le détermine selon la cause (bactérienne ou fongique).',
  },
};
