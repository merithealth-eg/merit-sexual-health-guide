import { Link } from 'react-router-dom';
import { ForwardArrow } from '../components/ui/DirIcon';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';

const INTRO = [
  'ميريت للصحة والتنمية (Merit Health) مبادرة مجتمعية، ميريت معاكم في كل مكان، تهدف إلى تعزيز الصحة العامة وتحسين الوصول إلى المعلومات والخدمات الصحية، مع التركيز على الصحة الجنسية والإنجابية والوقاية من العدوى المنقولة جنسيًا، بما في ذلك فيروس نقص المناعة البشرية (HIV).',
  'نعمل على توفير محتوى صحي موثوق ومبسط، ونشر الوعي الصحي، وتسهيل الوصول إلى خدمات الفحص والإحالة الطبية والدعم الصحي، مع مراعاة خصوصية الأفراد وكرامتهم وحقهم في الحصول على الرعاية دون وصم أو تمييز.',
  'نؤمن بأن المعرفة الصحية حق للجميع، وأن المجتمعات الأكثر وعيًا وقدرة على الوصول إلى الخدمات الصحية هي مجتمعات أكثر صحة وأمانًا.',
];

const VISION =
  'أن نساهم في بناء مجتمع يتمتع بوعي صحي أفضل، وتتاح لجميع أفراده فرص عادلة للوصول إلى المعلومات والخدمات الصحية الموثوقة، في بيئة تحترم الخصوصية والكرامة الإنسانية، وتخلو من الوصم والتمييز.';

const MISSION_INTRO = 'نعمل على تعزيز الصحة العامة من خلال:';

const MISSION = [
  'التوعية الصحية: تقديم معلومات طبية دقيقة ومبسطة تستند إلى الأدلة العلمية.',
  'الوقاية والكشف المبكر: تعزيز الوعي بأهمية الفحوصات الدورية والكشف المبكر عن العدوى المنقولة جنسيًا.',
  'تسهيل الوصول للخدمات: ربط الأفراد بمراكز الفحص والخدمات الطبية المناسبة، وتقديم الإرشاد بشأن خيارات الوقاية والرعاية.',
  'حماية الخصوصية: التعامل مع المستفيدين باحترام وسرية، وتقليل جمع البيانات الشخصية إلى الحد الضروري.',
  'مناهضة الوصم والتمييز: تعزيز ثقافة صحية قائمة على حقوق الإنسان والمساواة وعدم إصدار الأحكام.',
  'تمكين المجتمع: دعم الأفراد بالمعرفة والأدوات اللازمة لاتخاذ قرارات صحية واعية.',
];

const VALUES = [
  'الخصوصية والسرية: حماية معلومات المستفيدين واحترام خصوصيتهم.',
  'المساواة وعدم التمييز: تقديم الدعم دون تمييز بسبب الخلفية الاجتماعية أو الاقتصادية أو أي اختلاف شخصي.',
  'المصداقية العلمية: الاعتماد على المعلومات الطبية الموثوقة والمراجع العلمية المعتمدة.',
  'الكرامة الإنسانية: احترام كل شخص وتقديم الدعم دون وصم أو أحكام مسبقة.',
  'المشاركة المجتمعية: إشراك المجتمع في نشر الوعي وتحسين الوصول إلى الرعاية الصحية.',
];

const MOTTO = 'إنشاء مجتمع يمكنه الوصول إلى حقوقه الصحية والقانونية.';

// This editorial page has two editions, like the news articles.
const english = {
  intro: [
    'Merit Health and Development (Merit Health) is a community initiative with you everywhere. We work to improve public health and access to health information and services, with a focus on sexual and reproductive health and the prevention of sexually transmitted infections, including HIV.',
    'We provide reliable, easy-to-understand health information, raise awareness and help people access testing, medical referrals and health support. We respect each person’s privacy, dignity and right to care without stigma or discrimination.',
    'We believe everyone has a right to health information. Communities are healthier and safer when people are well informed and can access health services.',
  ],
  vision: 'We want to help build a better-informed community where everyone has a fair chance to access reliable health information and services, in an environment that respects privacy and human dignity and is free from stigma and discrimination.',
  mission: [
    'Health education: We explain accurate, evidence-based medical information in plain language.',
    'Prevention and early detection: We raise awareness of regular testing and early detection of sexually transmitted infections.',
    'Access to services: We connect people with testing centres and appropriate medical services, and explain their options for prevention and care.',
    'Privacy: We treat everyone with respect and confidentiality, collecting only essential personal information.',
    'Challenging stigma and discrimination: We promote a culture of health based on human rights, equality and care without judgement.',
    'Community empowerment: We give people the knowledge and tools to make informed health decisions.',
  ],
  values: [
    'Privacy and confidentiality: We protect people’s information and respect their privacy.',
    'Equality and non-discrimination: We support everyone regardless of social or economic background or personal differences.',
    'Scientific credibility: We draw on reliable medical information and recognised scientific sources.',
    'Human dignity: We respect each person and offer support without stigma or prejudice.',
    'Community participation: We involve the community in raising awareness and improving access to healthcare.',
  ],
};

function LabeledItem({ text }: { text: string }) {
  const idx = text.indexOf(':');
  if (idx === -1) return <span>{text}</span>;
  return (
    <>
      <strong className="font-bold text-text">{text.slice(0, idx + 1)}</strong>{' '}
      <span className="text-text-muted">{text.slice(idx + 1).trimStart()}</span>
    </>
  );
}

export default function AboutPage() {
  const { t, lang } = useI18n();
  const ar = lang === 'ar';
  usePageMeta({
    title: t('about.title', 'إحنا مين؟'),
    description: t(
      'about.metaDescription',
      'ميريت للصحة والتنمية (Merit Health) مبادرة مجتمعية، ميريت معاكم في كل مكان، لتعزيز الصحة العامة والوصول إلى المعلومات والخدمات الصحية.',
    ),
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 py-6 sm:py-8 space-y-7">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('about.title', 'إحنا مين؟') },
        ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <img src="./images/merit/logo-96.png" className="w-5 h-5" alt="" />
          <span>{t('about.kicker', 'عن المبادرة')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('about.title', 'إحنا مين؟')}
        </h1>
      </div>

      <div className="about-story space-y-6" lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'}>
        <section className="space-y-4 text-base leading-[1.95] text-text">
          {(ar ? INTRO : english.intro).map((paragraph) => (
            <p key={paragraph} className="m-0">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="space-y-3 border-t border-border pt-6">
          <h2 className="text-xl font-bold text-text m-0">{ar ? 'رؤيتنا' : 'Our Vision'}</h2>
          <p className="m-0 text-base leading-[1.95] text-text">{ar ? VISION : english.vision}</p>
        </section>

        <section className="space-y-3 border-t border-border pt-6">
          <h2 className="text-xl font-bold text-text m-0">{ar ? 'رسالتنا' : 'Our Mission'}</h2>
          <p className="m-0 text-base leading-[1.95] text-text">{ar ? MISSION_INTRO : 'Our work to improve public health covers six areas.'}</p>
          <ul className="list-disc ps-6 m-0 space-y-2 text-base leading-[1.9]">
            {(ar ? MISSION : english.mission).map((item) => (
              <li key={item}>
                <LabeledItem text={item} />
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-border pt-6">
          <h2 className="text-xl font-bold text-text m-0">{ar ? 'قيمنا' : 'Our Values'}</h2>
          <ul className="list-disc ps-6 m-0 space-y-2 text-base leading-[1.9]">
            {(ar ? VALUES : english.values).map((item) => (
              <li key={item}>
                <LabeledItem text={item} />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border border-border bg-surface p-5 sm:p-6 space-y-2">
          <h2 className="text-sm font-bold tracking-wide text-text-muted m-0 font-latin">
            {ar ? 'شعارنا' : 'Our motto'}
          </h2>
          <p className="m-0 text-lg font-bold leading-[1.8] text-text">{ar ? MOTTO : 'Building a community that can access its health and legal rights.'}</p>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-primary-ink text-sm font-bold hover:bg-primary-hover transition"
        >
          <span>{t('about.contactCta', 'تواصل معانا بسرية')}</span>
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
        <Link
          to="/privacy"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border bg-surface text-text text-sm font-bold hover:border-primary transition"
        >
          <span>{t('about.privacyCta', 'سياسة الخصوصية')}</span>
        </Link>
      </div>
    </div>
  );
}
