import { useTranslation } from 'react-i18next';
import { GuideContents, GuidePage, GuideSection } from './GuidePage';

const SECTION_IDS = [
  'account',
  'resetPassword',
  'profile',
  'settings',
  'navigation',
] as const;

export default function GuideStart() {
  const { t } = useTranslation();

  return (
    <GuidePage title={t('guide.start.title')} intro={t('guide.start.intro')}>
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.start.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection
          key={id}
          id={id}
          title={t(`guide.start.sections.${id}`)}
        />
      ))}
    </GuidePage>
  );
}
