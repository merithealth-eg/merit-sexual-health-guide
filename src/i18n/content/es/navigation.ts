import type { TocGroup } from '../../../data/types';

export const TOC_GROUPS_ES: TocGroup[] = [
  {
    id: 'basics',
    title: 'Conceptos básicos',
    items: [
      { id: 'intro', label: 'Introducción', route: '/guide/intro', anchorId: 'intro', keywords: 'introducción iniciativa merit' },
      { id: 'sexual-health', label: '¿Qué es la salud sexual?', route: '/guide/sexual-health', anchorId: 'sexual-health', keywords: 'salud sexual OMS' },
      { id: 'sti-std', label: '¿Infección o enfermedad?', tag: 'ITS/ETS', route: '/guide/sti-std', anchorId: 'sti-std', keywords: 'infección enfermedad ITS ETS diferencia' },
    ],
  },
  {
    id: 'viral',
    title: 'Infecciones virales',
    items: [
      { id: 'hiv', label: 'VIH', tag: 'VIH', route: '/guide/hiv', anchorId: 'hiv', keywords: 'VIH sida CD4 PrEP PEP ventana I=I' },
      { id: 'hav', label: 'Hepatitis A', tag: 'VHA', route: '/guide/hav', anchorId: 'hav', keywords: 'VHA hígado fecal-oral vacuna' },
      { id: 'hbv', label: 'Hepatitis B', tag: 'VHB', route: '/guide/hbv', anchorId: 'hbv', keywords: 'VHB ictericia vacuna HBsAg' },
      { id: 'hcv', label: 'Hepatitis C', tag: 'VHC', route: '/guide/hcv', anchorId: 'hcv', keywords: 'VHC sangre Anti-VHC ARN' },
      { id: 'mpox', label: 'Mpox', tag: 'Mpox', route: '/guide/mpox', anchorId: 'mpox', keywords: 'Mpox ampollas erupción vacuna' },
      { id: 'hpv', label: 'VPH (HPV)', tag: 'VPH', route: '/guide/hpv', anchorId: 'hpv', keywords: 'VPH verrugas Gardasil cuello uterino' },
      { id: 'herpes', label: 'Herpes simple', tag: 'VHS', route: '/guide/herpes', anchorId: 'herpes', keywords: 'VHS herpes ampollas úlceras PCR' },
    ],
  },
  {
    id: 'bacterial',
    title: 'Infecciones bacterianas',
    items: [
      { id: 'syphilis', label: 'Sífilis', tag: 'Sífilis', route: '/guide/syphilis', anchorId: 'syphilis', keywords: 'sífilis úlcera indolora RPR VDRL' },
      { id: 'chlamydia', label: 'Clamidia', tag: 'Chlamydia', route: '/guide/chlamydia', anchorId: 'chlamydia', keywords: 'clamidia flujo ardor NAAT' },
      { id: 'gonorrhea', label: 'Gonorrea', tag: 'Gonorrhea', route: '/guide/gonorrhea', anchorId: 'gonorrhea', keywords: 'gonorrea flujo ardor NAAT' },
      { id: 'mgen', label: 'Micoplasma genital', tag: 'Mgen', route: '/guide/mgen', anchorId: 'mgen', keywords: 'micoplasma flujo resistencia' },
      { id: 'chancroid', label: 'Chancro blando', tag: 'Chancroid', route: '/guide/chancroid', anchorId: 'chancroid', keywords: 'chancro blando úlcera dolorosa ganglios' },
      { id: 'lgv', label: 'LGV', tag: 'LGV', route: '/guide/lgv', anchorId: 'lgv', keywords: 'LGV clamidia recto ganglios' },
    ],
  },
  {
    id: 'parasitic',
    title: 'Afecciones parasitarias, cutáneas y similares',
    items: [
      { id: 'trich', label: 'Tricomoniasis', tag: 'Trich', route: '/guide/trich', anchorId: 'trich', keywords: 'trichomonas parásito flujo picor' },
      { id: 'other', label: 'Piojos del pubis, sarna y molusco', route: '/guide/other', anchorId: 'other', keywords: 'piojos del pubis sarna molusco' },
      { id: 'lookalikes', label: 'Afecciones parecidas a infecciones', tag: 'VB/IU', route: '/guide/lookalikes', anchorId: 'lookalikes', keywords: 'VB hongos IU urinaria' },
    ],
  },
  {
    id: 'help',
    title: 'Pruebas, prevención y ayuda',
    items: [
      { id: 'testing', label: 'Pruebas y periodo ventana', route: '/testing', isPage: true, keywords: 'prueba pruebas ventana NAT NAAT rápida casa' },
      { id: 'prevention', label: 'Prevención y vacunas', route: '/prevention', isPage: true, keywords: 'prevención preservativo vacuna PrEP PEP I=I' },
      { id: 'urgent', label: '¿Cuándo consultar?', route: '/urgent', isPage: true, keywords: 'urgencia 72 horas agresión dolor testicular' },
      { id: 'contact', label: 'Contacto', route: '/contact', isPage: true, keywords: 'whatsapp llamada gratis consulta X' },
      { id: 'privacy', label: 'Política de privacidad', route: '/privacy', isPage: true, keywords: 'confidencialidad privacidad datos' },
      { id: 'sources', label: 'Referencias médicas', route: '/sources', isPage: true, keywords: 'OMS CDC referencias' },
    ],
  },
];

export const MOBILE_GUIDE_CHIPS_ES = [
  { id: 'intro', label: 'Intro' },
  { id: 'hiv', label: 'VIH' },
  { id: 'hav', label: 'Hep. A' },
  { id: 'hbv', label: 'Hep. B' },
  { id: 'hcv', label: 'Hep. C' },
  { id: 'mpox', label: 'Mpox' },
  { id: 'syphilis', label: 'Sífilis' },
  { id: 'hpv', label: 'VPH' },
  { id: 'herpes', label: 'Herpes' },
  { id: 'chlamydia', label: 'Clamidia' },
  { id: 'gonorrhea', label: 'Gonorrea' },
  { id: 'mgen', label: 'Micoplasma' },
  { id: 'chancroid', label: 'Chancro' },
  { id: 'lgv', label: 'LGV' },
  { id: 'trich', label: 'Trich' },
  { id: 'other', label: 'Otras' },
  { id: 'lookalikes', label: 'Similares' },
];
