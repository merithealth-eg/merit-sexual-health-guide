import { Link, useParams } from 'react-router-dom';
import { CalendarDays, ExternalLink, MapPin } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';
import { usePageMeta } from '../hooks/usePageMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Callout } from '../components/guide/Callout';
import { ForwardArrow } from '../components/ui/DirIcon';
import { formatNewsDate, useNewsArticles } from './NewsPage';
import { ArticleEyeMark } from '../components/ui/EgyptianMotifs';

export default function NewsArticlePage() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const { articles, isFallback } = useNewsArticles();
  const story = isFallback ? { lang: 'en', dir: 'ltr' } : {};
  const article = articles.find((item) => item.slug === slug);
  const others = [...articles]
    .filter((item) => item.slug !== slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  usePageMeta({
    title: article ? article.title : t('news.title', 'الأخبار'),
    description: article?.summary,
  });

  if (!article) {
    return (
      <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-4">
        <Breadcrumb
          items={[
            { label: t('crumb.home', 'الرئيسية'), to: '/' },
            { label: t('news.title', 'الأخبار'), to: '/news' },
          ]}
        />
        <p className="text-base text-text-muted m-0">
          {t('news.notFound', 'الخبر ده مش موجود أو اتنقل.')}
        </p>
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
        >
          {t('news.backToList', 'رجوع لكل الأخبار')}
          <ForwardArrow className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('news.title', 'الأخبار'), to: '/news' },
          { label: article.title, ...story },
        ]}
      />

      <article className="space-y-5">
        <div className="page-intro space-y-3">
          <ArticleEyeMark />
          <div className="flex flex-wrap items-center gap-2 text-xs text-text-subtle">
            <span className="inline-flex items-center gap-1.5 font-bold text-primary">
              <CalendarDays className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <time dateTime={article.date}>{formatNewsDate(article.date, lang)}</time>
            </span>
            <span aria-hidden="true">·</span>
            <span {...story}>{article.tag}</span>
            {article.notYetInEgypt && (
              <span className="rounded-full bg-urgent-soft text-urgent-text px-2.5 py-0.5 font-bold">
                {t('news.notYetInEgypt', 'غير متاح في مصر بعد')}
              </span>
            )}
          </div>
          <h1 {...story} className="text-2xl sm:text-3xl font-bold text-text m-0 leading-snug">
            {article.title}
          </h1>
          <p {...story} className="text-base text-text-muted leading-relaxed m-0">{article.summary}</p>
          <p className="text-xs text-text-subtle m-0">
            {t('news.source', 'المصدر')}:{' '}
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
            >
              {article.source}
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </a>{' '}
            · {formatNewsDate(article.date, lang)}
          </p>
        </div>

        {isFallback && (
          <p className="text-sm text-text-muted bg-surface-muted border border-border rounded-xl px-4 py-3 m-0">
            {t(
              'news.fallbackNotice',
              'المقالات الإخبارية متاحة حالياً بالعربية والإنجليزية، وتُعرض هنا بالإنجليزية.',
            )}
          </p>
        )}

        {article.image && (
          <figure {...story} className="m-0 space-y-1.5">
            <img
              src={article.image}
              alt={article.imageAlt ?? ''}
              className="w-full max-h-[360px] object-cover rounded-2xl border border-border"
              loading="lazy"
            />
            {article.imageCredit && (
              <figcaption className="text-xs text-text-subtle">
                {article.imageCredit}
              </figcaption>
            )}
          </figure>
        )}

        <div {...story} className="space-y-4 max-w-[70ch] mx-auto">
          {article.body.map((paragraph, i) => (
            <p key={i} className="text-base text-text-muted leading-[1.85] m-0">
              {paragraph}
            </p>
          ))}
          {article.bullets && article.bullets.length > 0 && (
            <ul className="m-0 ps-5 list-disc space-y-1.5 text-base text-text-muted leading-relaxed">
              {article.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>

        <Callout
          tone="safe"
          title={t('news.egyptBoxTitle', 'يعني إيه لينا في مصر؟')}
        >
          <span className="inline-flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 mt-1" strokeWidth={2} aria-hidden="true" />
            <span {...story}>{article.egyptBox}</span>
          </span>
        </Callout>

        {article.related && article.related.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-base font-bold text-text m-0">
              {t('news.relatedTitle', 'اقرأ كمان في الدليل')}
            </h2>
            <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
              {article.related.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-bold text-primary hover:bg-surface-muted transition"
                  >
                    <bdi {...story}>{link.label}</bdi>
                    <ForwardArrow className="w-3.5 h-3.5" strokeWidth={2} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      {others.length > 0 && (
        <section className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-text m-0">
            {t('news.moreTitle', 'أخبار تانية')}
          </h2>
          <div className="grid gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}`}
                className="merit-card p-4 sm:p-5 block hover:bg-surface-muted transition space-y-1"
              >
                <span className="text-xs text-text-subtle">
                  <time dateTime={item.date}>{formatNewsDate(item.date, lang)}</time>
                  {' · '}
                  {item.source}
                </span>
                <span {...story} className="block text-base font-bold text-text leading-snug">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
