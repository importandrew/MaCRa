import { useTranslation } from 'react-i18next';
import { GuideContents, GuidePage, GuideSection } from './GuidePage';

const SECTION_IDS = [
  'createEvent',
  'eventSettings',
  'rules',
  'permissions',
  'members',
  'invite',
  'finishEvent',
  'tournamentSettings',
  'seating',
  'lifecycle',
] as const;

export default function GuideOrganizers() {
  const { t } = useTranslation();

  return (
    <GuidePage
      title={t('guide.organizers.title')}
      intro={t('guide.organizers.intro')}
    >
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.organizers.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection
          key={id}
          id={id}
          title={t(`guide.organizers.sections.${id}`)}
        />
      ))}
    </GuidePage>
  );
}
