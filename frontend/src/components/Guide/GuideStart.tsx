import { useTranslation } from 'react-i18next';
import {
  GuideBlocks,
  GuideContents,
  GuidePage,
  GuidePicture,
  GuideRelated,
  GuideSection,
} from './GuidePage';

const SECTION_IDS = [
  'account',
  'resetPassword',
  'profile',
  'settings',
  'navigation',
] as const;

export default function GuideStart() {
  const { t } = useTranslation();

  const content = {
    account: (
      <>
        <GuideBlocks
          intro={t('guide.start.account.intro')}
          steps={[
            t('guide.start.account.step1'),
            t('guide.start.account.step2'),
            t('guide.start.account.step3'),
          ]}
          note={t('guide.start.account.note')}
        />
        <GuidePicture name="login" />
      </>
    ),
    resetPassword: (
      <GuideBlocks
        intro={t('guide.start.resetPassword.intro')}
        steps={[
          t('guide.start.resetPassword.step1'),
          t('guide.start.resetPassword.step2'),
          t('guide.start.resetPassword.step3'),
        ]}
        note={t('guide.start.resetPassword.note')}
      />
    ),
    profile: (
      <GuideBlocks
        intro={t('guide.start.profile.intro')}
        bullets={[
          t('guide.start.profile.bullet1'),
          t('guide.start.profile.bullet2'),
          t('guide.start.profile.bullet3'),
        ]}
      />
    ),
    settings: (
      <GuideBlocks
        intro={t('guide.start.settings.intro')}
        bullets={[
          t('guide.start.settings.bullet1'),
          t('guide.start.settings.bullet2'),
        ]}
        note={t('guide.start.settings.note')}
      />
    ),
    navigation: (
      <>
        <GuideBlocks
          intro={t('guide.start.navigation.intro')}
          bullets={[
            t('guide.start.navigation.bullet1'),
            t('guide.start.navigation.bullet2'),
            t('guide.start.navigation.bullet3'),
            t('guide.start.navigation.bullet4'),
            t('guide.start.navigation.bullet5'),
          ]}
        />
        <GuideRelated
          links={[
            {
              href: '/guide/players#events',
              label: t('guide.players.sections.events'),
            },
            {
              href: '/guide/players#newGame',
              label: t('guide.players.sections.newGame'),
            },
            {
              href: '/guide/players#watching',
              label: t('guide.players.sections.watching'),
            },
            {
              href: '/guide/organizers#createEvent',
              label: t('guide.organizers.sections.createEvent'),
            },
          ]}
        />
      </>
    ),
  };

  return (
    <GuidePage title={t('guide.start.title')} intro={t('guide.start.intro')}>
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.start.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection key={id} id={id} title={t(`guide.start.sections.${id}`)}>
          {content[id]}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
