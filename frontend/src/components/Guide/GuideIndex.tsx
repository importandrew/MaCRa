import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const GUIDE_PARTS = [
  'start',
  'players',
  'referees',
  'organizers',
  'tournaments',
] as const;

// GuideIndex is /guide: the entry points into the guide, one card per part.
export default function GuideIndex() {
  const { t } = useTranslation();

  return (
    <div className="flex w-full max-w-[760px] flex-col gap-6 px-4 py-6 pb-16 text-left md:px-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">{t('guide.title')}</h1>
        <p className="text-muted">{t('guide.subtitle')}</p>
        <p className="text-sm text-muted">{t('guide.numberHint')}</p>
      </div>
      <nav aria-label={t('guide.title')} className="grid gap-3 md:grid-cols-2">
        {GUIDE_PARTS.map((part) => (
          <Link
            key={part}
            to={`/guide/${part}`}
            className="flex flex-col gap-1 rounded-2xl border border-border bg-default/40 p-4 transition-colors hover:bg-default"
          >
            <span className="text-lg font-medium">
              {t(`guide.parts.${part}.title`)}
            </span>
            <span className="text-sm text-muted">
              {t(`guide.parts.${part}.description`)}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
