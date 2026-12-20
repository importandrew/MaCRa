import { useTranslation } from 'react-i18next';
import { GuideContents, GuidePage, GuideSection } from './GuidePage';

const SECTION_IDS = [
  'format',
  'participants',
  'seating',
  'tourFlow',
  'timer',
  'playing',
  'substitutes',
  'rating',
  'screen',
  'lifecycle',
] as const;

export default function GuideTournaments() {
  const { t } = useTranslation();

  return (
    <GuidePage
      title={t('guide.tournaments.title')}
      intro={t('guide.tournaments.intro')}
    >
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.tournaments.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection
          key={id}
          id={id}
          title={t(`guide.tournaments.sections.${id}`)}
        />
      ))}
    </GuidePage>
  );
}
