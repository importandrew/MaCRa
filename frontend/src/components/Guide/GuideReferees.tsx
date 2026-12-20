import { useTranslation } from 'react-i18next';
import { GuideContents, GuidePage, GuideSection } from './GuidePage';

const SECTION_IDS = [
  'gameActions',
  'penalties',
  'log',
  'desk',
  'tours',
  'timer',
  'substitutes',
  'screen',
  'visibility',
] as const;

export default function GuideReferees() {
  const { t } = useTranslation();

  return (
    <GuidePage
      title={t('guide.referees.title')}
      intro={t('guide.referees.intro')}
    >
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.referees.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection
          key={id}
          id={id}
          title={t(`guide.referees.sections.${id}`)}
        />
      ))}
    </GuidePage>
  );
}
