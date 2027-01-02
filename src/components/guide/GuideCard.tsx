import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Copy, Link2, Share2 } from 'lucide-react';
import { ForwardArrow } from '../ui/DirIcon';
import { GuideSection } from '../../data/types';
import { SITE_CONFIG } from '../../config/siteConfig';
import {
  type AnswerBlock,
  getCleanSiteAddress,
  renderAnswerCardBlob,
  shareOrDownloadImage,
} from '../../utils/shareAnswerImage';
import { ShareImageModal } from './ShareImageModal';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { useToast } from '../../hooks/useToast';
import { GuideIcon } from '../ui/GuideIcon';
import { ArticleEyeMark } from '../ui/EgyptianMotifs';
import { Callout } from './Callout';
import { HivWindowPeriods } from './HivWindowPeriods';
import { TransmissionGrid } from './TransmissionGrid';
import { DiseaseImage } from './DiseaseImage';
import { IllustrativeFigure } from '../ui/IllustrativeFigure';
import {
  HIV_TREATMENT_FORM_IMAGE,
} from '../../data/illustrativeImages';

// Treatment subsection titles across the 9 content languages, used to
// place the illustrative HIV treatment-form photo inside that subsection.
const TREATMENT_TITLES = new Set([
  'العلاج',
  'Treatment',
  'Traitement',
  'Tratamiento',
  'Behandlung',
  'Tedavi',
  'उपचार',
  'Matibabu',
  'علاج',
  '治疗',
]);

// Per Ali: hide the «العلاج / الفحص / الأعراض» headings everywhere
// (headings only — content, anchors, share and assistant indexing stay).
const HIDDEN_HEADING_TITLES = new Set([
  ...TREATMENT_TITLES,
  // Testing / الفحص
  'الفحص',
  'الفحص والوقاية',
  'Testing',
  'Testing and prevention',
  'Tests',
  'Dépistage',
  'Diagnostic et traitement',
  'Diagnóstico y tratamiento',
  'Diagnose und Behandlung',
  'Tanı ve tedavi',
  'Testler',
  'Pruebas',
  'जाँच',
  'परीक्षण',
  'Uchunguzi',
  'Vipimo',
  'ٹیسٹ',
  'جانچ',
  '检测',
  '检查',
  // Symptoms / الأعراض
  'الأعراض',
  'الأعراض المحتملة',
  'الأعراض والعلامات',
  'المراحل والأعراض',
  'Possible symptoms',
  'Symptoms',
  'Symptômes possibles',
  'Síntomas posibles',
  'Mögliche Symptome',
  'Olası belirtiler',
  'संभावित लक्षण',
  'लक्षण',
  'Dalili zinazowezekana',
  'Dalili',
  'ممکنہ علامات',
  'علامات',
  '可能的症状',
  '症状',
]);

interface GuideCardProps {
  section: GuideSection;
  standalone?: boolean;
}

export function GuideCard({ section, standalone = false }: GuideCardProps) {
  const { showToast } = useToast();
  const { t, lang, dir } = useI18n();
  const { categoryMeta: CATEGORY_META, sectionFallbacks } = useContent();
  const fallback = sectionFallbacks?.[section.slug];
  const cat = CATEGORY_META[section.category];

  const FREE_BADGES: Record<string, { key: string; fallback: string }> = {
    hiv: { key: 'card.freeBadgeHiv', fallback: 'PEP وPrEP وتحليل HIV مجاناً من مبادرة ميريت' },
    syphilis: { key: 'card.freeBadgeSyphilis', fallback: 'تحليل الزهري مجاناً من مبادرة ميريت' },
  };
  const NO_SERVICE_SLUGS = new Set(['intro', 'sti-std', 'sexual-health', 'lookalikes', 'meta', 'other', 'positive-sexual-health', 'female-genital-mutilation', 'menstrual-cycle-mood', 'beauty-standards', 'contraception-choices', 'gynecologist-visit', 'child-marriage']);
  // Articles expanded from The Sex Talk بالعربي material get their own
  // purple/orange editorial styling; the rest of the site is unchanged.
  const SEX_TALK_SLUGS = new Set(['positive-sexual-health', 'vaginal-health', 'hormones-transgender', 'hiv', 'hpv', 'female-genital-mutilation', 'menstrual-cycle-mood', 'beauty-standards', 'contraception-choices', 'gynecologist-visit', 'child-marriage']);
  const freeBadge =
    FREE_BADGES[section.slug] ??
    (NO_SERVICE_SLUGS.has(section.slug)
      ? null
      : { key: 'card.freeBadgeTest', fallback: 'تحليل مجاني من مبادرة ميريت' });

  const [sharingKey, setSharingKey] = useState<string | null>(null);
  const [fallbackImage, setFallbackImage] = useState<{
    url: string;
    blob: Blob;
    filename: string;
    title: string;
  } | null>(null);

  const location = useLocation();

  useEffect(() => {
    const url = fallbackImage?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [fallbackImage]);

  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const el = document.getElementById(target);
    if (el) {
      const timer = window.setTimeout(
        () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        80,
      );
      return () => window.clearTimeout(timer);
    }
  }, [location.state]);

  const handleShareAnswer = async (opts: {
    key: string;
    question: string;
    answerBlocks: AnswerBlock[];
    sectionName: string;
  }) => {
    if (sharingKey) return;
    setSharingKey(opts.key);
    try {
      const blob = await renderAnswerCardBlob({
        question: opts.question,
        answerBlocks: opts.answerBlocks,
        sectionName: opts.sectionName,
        initiativeName: t('site.initiativeName', SITE_CONFIG.initiativeName),
        siteAddress: getCleanSiteAddress(),
        disclaimer: t('site.disclaimer', SITE_CONFIG.disclaimer),
        accentColor: cat.colorVar,
        lang,
        dir,
      });
      // Neutral name: the file must not reveal the topic in chats or the gallery.
      const outcome = await shareOrDownloadImage(blob, 'merit-info.png');
      if (outcome.method === 'fallback' && outcome.objectUrl) {
        setFallbackImage({
          url: outcome.objectUrl,
          blob,
          filename: 'merit-info.png',
          title: opts.question,
        });
      }
    } catch {
      showToast(t('shareImage.error', 'تعذر إنشاء الصورة. حاول مرة أخرى.'));
    } finally {
      setSharingKey(null);
    }
  };

  /** Section body as image blocks, keeping the callout as a callout. */
  const sectionBlocks: AnswerBlock[] = [
    { type: 'paragraph', text: section.summary },
    ...(section.paragraphs ?? []).map((text) => ({ type: 'paragraph' as const, text })),
    ...(section.callout
      ? [
          {
            type: 'callout' as const,
            text: section.callout.text,
            tone: section.callout.tone,
            title: section.callout.title,
          },
        ]
      : []),
  ];

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/guide/${section.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(t('card.copiedLink', 'تم نسخ رابط القسم'));
    } catch {
      showToast(`${t('card.linkLabel', 'رابط القسم')}: /guide/${section.slug}`);
    }
  };

  const handleCopyTestName = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${t('card.copiedTestName', 'تم نسخ اسم التحليل')}: ${value}`);
    } catch {
      showToast(`${t('card.testName', 'اسم التحليل')}: ${value}`);
    }
  };

  return (
    <article
      id={section.id}
      lang={fallback}
      dir={fallback && (fallback === 'ar' ? 'rtl' : 'ltr')}
      className={`merit-card scroll-anchor p-5 sm:p-7 space-y-4 border-s-4 ${SEX_TALK_SLUGS.has(section.slug) ? 'sex-talk-article' : ''}`}
      style={{ borderInlineStartColor: cat.colorVar }}
    >
      {fallback && <p lang={lang} dir={dir} className="text-sm text-text-muted">
        {t('guide.fallbackNotice', 'بعض أقسام هذا الدليل لم تُترجم بعد.')} · <bdi>{fallback === 'ar' ? 'العربية' : 'English'}</bdi>
      </p>}
      {/* Eye of Horus (protection/healing) before each article */}
      <ArticleEyeMark />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className="w-10 h-10 rounded-md border border-border bg-surface-muted flex items-center justify-center shrink-0 mt-0.5"
            style={{ color: cat.colorVar }}
          >
            <GuideIcon name={section.icon} className="w-6 h-6" strokeWidth={2} />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="text-sm font-bold text-primary"
              >
                {cat.label}
              </span>
              {section.kicker && section.kicker !== cat.label && (
                <>
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[12px] text-text-muted font-semibold">
                    {section.kicker}
                  </span>
                </>
              )}
            </div>

            {standalone ? (
              <h1 className="text-2xl sm:text-3xl font-bold text-text m-0 flex flex-wrap items-center gap-2.5">
                <span>{section.title}</span>
                {section.englishTag && (
                  <span
                    lang="en" dir="ltr"
                    className="text-xs sm:text-sm font-bold font-latin px-3 py-0.5 rounded bg-accent-soft text-primary"
                  >
                    {section.englishTag}
                  </span>
                )}
              </h1>
            ) : (
              <h2 className="text-xl sm:text-[23px] font-bold text-text m-0 flex flex-wrap items-center gap-2.5">
                <span>{section.title}</span>
                {section.englishTag && (
                  <span
                    lang="en" dir="ltr"
                    className="text-xs font-bold font-latin px-2.5 py-0.5 rounded bg-accent-soft text-primary"
                  >
                    {section.englishTag}
                  </span>
                )}
              </h2>
            )}

            {freeBadge && (
              <span className="inline-flex mt-1.5 text-xs font-bold px-2.5 py-0.5 rounded bg-accent-soft text-primary">
                {t(freeBadge.key, freeBadge.fallback)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            disabled={sharingKey === 'main'}
            onClick={() =>
              handleShareAnswer({
                key: 'main',
                question: section.title,
                answerBlocks: sectionBlocks,
                sectionName: cat.label,
              })
            }
            aria-label={`${t('card.shareImageAria', 'مشاركة كصورة:')} ${section.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12.5px] font-bold transition disabled:opacity-60"
          >
            <Share2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{t('card.shareImage', 'مشاركة كصورة')}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`${t('card.copyLink', 'نسخ الرابط')} ${section.title}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12.5px] font-bold transition"
          >
            <Link2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{t('card.copyLink', 'نسخ الرابط')}</span>
          </button>

          {!standalone && (
            <Link
              to={`/guide/${section.slug}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-surface hover:border-primary text-primary text-[12.5px] font-bold transition"
            >
              <span>{t('card.standalone', 'صفحة مستقلة')}</span>
              <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>


      {/* Opt-in disease image (article page only, hidden until chosen) */}
      {standalone && <DiseaseImage key={section.slug} slug={section.slug} />}

      {/* Main summary & paragraphs */}
      <div className="space-y-3 text-base leading-[1.95] text-text max-w-[70ch]">
        <p className="m-0">{section.summary}</p>
        {section.paragraphs?.map((p, i) => (
          <p key={i} className="m-0">
            {p}
          </p>
        ))}
      </div>


      {/* Transmission comparison (HIV, etc.) */}
      {section.transmitYes && section.transmitNo && (
        <TransmissionGrid
          transmitYes={section.transmitYes}
          transmitNo={section.transmitNo}
          accentColor={cat.colorVar}
        />
      )}

      {/* Subsections */}
      {section.subsections?.map((sub, i) => (
        <div key={i} id={`sub-${i}`} className="space-y-2.5 max-w-[70ch] pt-1 scroll-anchor">
          <div className="flex items-start justify-between gap-2">
            {!HIDDEN_HEADING_TITLES.has(sub.title) ? (
              <h3 className="text-lg font-bold text-primary m-0 min-w-0">
                {sub.title}
              </h3>
            ) : (
              <span aria-hidden="true" />
            )}
            <button
              type="button"
              disabled={sharingKey === `sub-${i}`}
              onClick={() =>
                handleShareAnswer({
                  key: `sub-${i}`,
                  question: sub.title,
                  sectionName: section.title,
                  answerBlocks: [
                    ...(sub.paragraphs ?? []).map((text) => ({
                      type: 'paragraph' as const,
                      text,
                    })),
                    ...(sub.bullets ?? []).map((text) => ({
                      type: 'bullet' as const,
                      text,
                    })),
                    ...(sub.note
                      ? [
                          {
                            type: 'callout' as const,
                            text: sub.note.text,
                            tone: sub.note.tone,
                            title: sub.note.title,
                          },
                        ]
                      : []),
                  ],
                })
              }
              aria-label={`${t('card.shareImageAria', 'مشاركة كصورة:')} ${sub.title}`}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-surface-muted hover:bg-accent-soft text-text-muted hover:text-primary text-[12px] font-bold transition disabled:opacity-60"
            >
              <Share2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{t('card.shareImage', 'مشاركة كصورة')}</span>
            </button>
          </div>
          {sub.paragraphs?.map((p, idx) =>
            /^\d+\.\s/.test(p) ? (
              <strong key={idx} className="block text-[15.5px] font-bold text-text mt-1">
                {p}
              </strong>
            ) : (
              <p key={idx} className="m-0 text-base leading-[1.9] text-text">
                {p}
              </p>
            ),
          )}
          {standalone && section.slug === 'hiv' && TREATMENT_TITLES.has(sub.title) && (
            <IllustrativeFigure
              image={HIV_TREATMENT_FORM_IMAGE}
              alt={t(
                'guide.hivTreatmentPhotoAlt',
                'أقراص بيضاء كبيرة في شريط فضي (بليستر)',
              )}
              caption={t(
                'guide.hivTreatmentPhotoCaption',
                'شكل توضيحي لأقراص علاج HIV — قد يختلف شكل القرص والعبوة حسب الدواء والشركة.',
              )}
            />
          )}
          {sub.bullets && (
            <ul className="list-disc ps-6 m-0 space-y-1.5 text-base leading-[1.85] text-text">
              {sub.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}
          {sub.table && (
            <div className="pt-1">
              {/* Mobile: one labelled block per row so nothing scrolls sideways */}
              <ul className="sm:hidden list-none p-0 m-0 space-y-2">
                {sub.table.rows.map((row, r) => (
                  <li key={r} className="rounded-md border border-border bg-surface p-3">
                    <strong className="block text-[14px] font-bold text-text mb-1">
                      {row[0]}
                    </strong>
                    <span className="block text-[13.5px] leading-relaxed text-text-muted">
                      {row[1]}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="hidden sm:block overflow-x-auto rounded-md border border-border">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr className="bg-surface-muted">
                      {sub.table.headers.map((h, i) => (
                        <th
                          key={i}
                          scope="col"
                          className="text-start font-bold text-text px-3 py-2 border-b border-border"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sub.table.rows.map((row, r) => (
                      <tr key={r} className="border-b border-border last:border-0">
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            className={`px-3 py-2 align-top leading-relaxed ${
                              c === 0 ? 'font-bold text-text whitespace-nowrap' : 'text-text-muted'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {sub.note && (
            <Callout tone={sub.note.tone} title={sub.note.title} className="mt-2">
              {sub.note.text}
            </Callout>
          )}
        </div>
      ))}

      {standalone && section.slug === 'hiv' && <HivWindowPeriods standalone />}

      {/* Main Callout */}
      {section.callout && (
        <Callout
          tone={section.callout.tone}
          title={section.callout.title}
          className="max-w-[70ch]"
        >
          {section.callout.text}
        </Callout>
      )}

      {/* Copy Test Name Buttons (brief §6) */}
      {section.testNameCopy && section.testNameCopy.length > 0 && (
        <div className="pt-2 flex flex-wrap items-center gap-2 max-w-[70ch]">
          <span className="text-[13px] font-bold text-text-muted">
            {t('card.copyTestNameLabel', 'نسخ اسم التحليل:')}
          </span>
          {section.testNameCopy.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => handleCopyTestName(t.value)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-surface-muted hover:bg-accent-soft text-text hover:text-primary text-[12.5px] font-bold transition"
            >
              <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t.label}:</span>
              <bdi dir="ltr" className="font-latin">
                {t.value}
              </bdi>
            </button>
          ))}
        </div>
      )}

      <ShareImageModal
        imageUrl={fallbackImage?.url ?? null}
        blob={fallbackImage?.blob ?? null}
        filename={fallbackImage?.filename ?? 'merit-info.png'}
        title={fallbackImage?.title ?? ''}
        onClose={() => setFallbackImage(null)}
      />
    </article>
  );
}
