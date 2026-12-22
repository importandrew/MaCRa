import { useTranslation } from 'react-i18next';
import {
  GuideBlocks,
  GuideContents,
  GuidePage,
  GuidePicture,
  GuideSection,
} from './GuidePage';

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

  const content = {
    createEvent: (
      <GuideBlocks
        intro={t('guide.organizers.createEvent.intro')}
        steps={[
          t('guide.organizers.createEvent.step1'),
          t('guide.organizers.createEvent.step2'),
          t('guide.organizers.createEvent.step3'),
        ]}
        note={t('guide.organizers.createEvent.note')}
      />
    ),
    eventSettings: (
      <>
        <GuideBlocks
          intro={t('guide.organizers.eventSettings.intro')}
          bullets={[
            t('guide.organizers.eventSettings.bullet1'),
            t('guide.organizers.eventSettings.bullet2'),
            t('guide.organizers.eventSettings.bullet3'),
            t('guide.organizers.eventSettings.bullet4'),
          ]}
        />
        <GuidePicture name="manage" />
      </>
    ),
    rules: (
      <GuideBlocks
        intro={t('guide.organizers.rules.intro')}
        bullets={[
          t('guide.organizers.rules.bullet1'),
          t('guide.organizers.rules.bullet2'),
          t('guide.organizers.rules.bullet3'),
        ]}
        note={t('guide.organizers.rules.note')}
      />
    ),
    permissions: (
      <GuideBlocks
        intro={t('guide.organizers.permissions.intro')}
        bullets={[
          t('guide.organizers.permissions.bullet1'),
          t('guide.organizers.permissions.bullet2'),
          t('guide.organizers.permissions.bullet3'),
          t('guide.organizers.permissions.bullet4'),
        ]}
        note={t('guide.organizers.permissions.note')}
      />
    ),
    members: (
      <>
        <GuideBlocks
          intro={t('guide.organizers.members.intro')}
          bullets={[
            t('guide.organizers.members.bullet1'),
            t('guide.organizers.members.bullet2'),
            t('guide.organizers.members.bullet3'),
            t('guide.organizers.members.bullet4'),
          ]}
        />
        <GuidePicture name="members" />
      </>
    ),
    invite: (
      <GuideBlocks
        intro={t('guide.organizers.invite.intro')}
        steps={[
          t('guide.organizers.invite.step1'),
          t('guide.organizers.invite.step2'),
          t('guide.organizers.invite.step3'),
          t('guide.organizers.invite.step4'),
          t('guide.organizers.invite.step5'),
        ]}
      />
    ),
    finishEvent: (
      <GuideBlocks
        intro={t('guide.organizers.finishEvent.intro')}
        steps={[
          t('guide.organizers.finishEvent.step1'),
          t('guide.organizers.finishEvent.step2'),
          t('guide.organizers.finishEvent.step3'),
        ]}
      />
    ),
    tournamentSettings: (
      <GuideBlocks
        intro={t('guide.organizers.tournamentSettings.intro')}
        bullets={[
          t('guide.organizers.tournamentSettings.bullet1'),
          t('guide.organizers.tournamentSettings.bullet2'),
          t('guide.organizers.tournamentSettings.bullet3'),
          t('guide.organizers.tournamentSettings.bullet4'),
        ]}
      />
    ),
    seating: (
      <GuideBlocks
        intro={t('guide.organizers.seating.intro')}
        bullets={[
          t('guide.organizers.seating.bullet1'),
          t('guide.organizers.seating.bullet2'),
          t('guide.organizers.seating.bullet3'),
          t('guide.organizers.seating.bullet4'),
        ]}
      />
    ),
    lifecycle: (
      <GuideBlocks
        intro={t('guide.organizers.lifecycle.intro')}
        steps={[
          t('guide.organizers.lifecycle.step1'),
          t('guide.organizers.lifecycle.step2'),
          t('guide.organizers.lifecycle.step3'),
          t('guide.organizers.lifecycle.step4'),
        ]}
      />
    ),
  };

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
        >
          {content[id]}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
