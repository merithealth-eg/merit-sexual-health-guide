import { Link } from 'react-router-dom';
import { BookOpen, Compass, Home, Search } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../i18n/I18nProvider';

export default function NotFoundPage({
  onOpenSearch,
}: {
  onOpenSearch: (q?: string) => void;
}) {
  const { t } = useI18n();
  usePageMeta({
    title: t('nf.title', 'الصفحة غير موجودة'),
  });

  return (
    <div className="max-w-[680px] mx-auto px-4 py-20 text-center space-y-5">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-soft text-primary flex items-center justify-center">
        <Compass className="w-8 h-8" strokeWidth={2} aria-hidden="true" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
        {t('nf.heading', 'الصفحة التي تبحث عنها غير موجودة')}
      </h1>
      <p className="text-[15.5px] text-text-muted m-0">
        {t(
          'nf.body',
          'ربما تغيّر الرابط أو كان غير مكتمل. يمكنك البحث في الدليل أو العودة إلى الصفحة الرئيسية.',
        )}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-ink text-sm font-bold hover:bg-primary-hover transition"
        >
          <Home className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('nf.home', 'العودة للرئيسية')}</span>
        </Link>
        <Link
          to="/guide"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface text-text text-sm font-bold hover:border-primary transition"
        >
          <BookOpen className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('crumb.guide', 'دليل العدوى')}</span>
        </Link>
        <button
          type="button"
          onClick={() => onOpenSearch('')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface-muted text-primary text-sm font-bold hover:bg-accent-soft transition"
        >
          <Search className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>{t('nf.search', 'البحث')}</span>
        </button>
      </div>
    </div>
  );
}
