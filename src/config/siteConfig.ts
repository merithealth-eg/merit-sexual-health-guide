export const SITE_CONFIG = {
  /** Canonical public address, printed on shared images. */
  siteUrl: 'https://merithealth-eg.github.io/merit-sexual-health-guide/',
  brandName: 'ميريت',
  initiativeName: 'مبادرة ميريت',
  guideTitle: 'دليل الصحة',
  slogan: 'إنشاء مجتمع يمكنه الوصول إلى حقوقه الصحية والقانونية',
  statusBadge: 'محتوى تثقيفي — تمت المراجعة الطبية',
  lastPrepared: 'ديسمبر 2026',
  lastMedicalReview: '', // يُترك فارغاً حتى تتم المراجعة الطبية الفعلية
  whatsappNumber: '201155890128',
  phoneDisplay: '01155890128',
  phoneHref: 'tel:01155890128',
  xHandle: '@XErinW1',
  xUrl: 'https://x.com/XErinW1',
  xNeedsConfirmation: false,
  defaultWhatsappMessage:
    'مرحباً، أريد التواصل بخصوص دليل الصحة لمبادرة ميريت.',
  freeServices: [
    'الوقاية بعد التعرض (PEP)',
    'الوقاية قبل التعرض (PrEP)',
    'واقيات ذكرية (كوندوم)',
    'مزلق (لوبريكانت)',
    'تحليل HIV',
    'تحليل الزهري',
    'استشارة سرية',
    'طبيب جلدية',
    'طبيب باطنة',
    'معالج نفسي',
  ],
  /** Discount that applies to labs Merit does not run itself. Not a free service. */
  labDiscountNote:
    'خصم يصل إلى 60% على أي تحليل معمل تجريه في معمل خارجي.',
  privacySummary:
    'كل خدمات ميريت مجانية بالكامل. تُقدَّم الخدمات مع الالتزام التام بالسرية وحماية خصوصية المستفيدين، ولا تُشارك بياناتهم أو تفاصيل تواصلهم دون موافقتهم.',
  disclaimer:
    'هذا الدليل للتثقيف الصحي الأولي فقط وليس بديلاً عن الطبيب أو التحليل. لا يمكن تشخيص عدوى من الأعراض وحدها، ولا تبدأ علاجاً أو مضاداً حيوياً من تلقاء نفسك.',
  footerDisclaimer:
    'هذا الموقع مادة تثقيفية أولية ولا يُستخدم للتشخيص الذاتي أو لوصف العلاج. في حالة الطوارئ أو التعرض الحديث، اطلب الرعاية الطبية مباشرة.',
} as const;
