import { useTranslation } from 'react-i18next';
import {
  GuideBlocks,
  GuideContents,
  GuidePage,
  GuidePicture,
  GuideSection,
} from './GuidePage';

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

  const content = {
    gameActions: (
      <>
        <GuideBlocks
          intro={t('guide.referees.gameActions.intro')}
          bullets={[
            t('guide.referees.gameActions.bullet1'),
            t('guide.referees.gameActions.bullet2'),
            t('guide.referees.gameActions.bullet3'),
            t('guide.referees.gameActions.bullet4'),
          ]}
          note={t('guide.referees.gameActions.note')}
        />
        <GuidePicture name="menu" />
      </>
    ),
    penalties: (
      <GuideBlocks
        intro={t('guide.referees.penalties.intro')}
        steps={[
          t('guide.referees.penalties.step1'),
          t('guide.referees.penalties.step2'),
          t('guide.referees.penalties.step3'),
          t('guide.referees.penalties.step4'),
        ]}
        note={t('guide.referees.penalties.note')}
      />
    ),
    log: (
      <GuideBlocks
        intro={t('guide.referees.log.intro')}
        bullets={[
          t('guide.referees.log.bullet1'),
          t('guide.referees.log.bullet2'),
          t('guide.referees.log.bullet3'),
          t('guide.referees.log.bullet4'),
        ]}
      />
    ),
    desk: (
      <>
        <GuideBlocks
          intro={t('guide.referees.desk.intro')}
          bullets={[
            t('guide.referees.desk.bullet1'),
            t('guide.referees.desk.bullet2'),
            t('guide.referees.desk.bullet3'),
            t('guide.referees.desk.bullet4'),
          ]}
          note={t('guide.referees.desk.note')}
        />
        <GuidePicture name="tournament-desk" />
      </>
    ),
    tours: (
      <GuideBlocks
        intro={t('guide.referees.tours.intro')}
        steps={[
          t('guide.referees.tours.step1'),
          t('guide.referees.tours.step2'),
          t('guide.referees.tours.step3'),
          t('guide.referees.tours.step4'),
          t('guide.referees.tours.step5'),
        ]}
        note={t('guide.referees.tours.note')}
      />
    ),
    timer: (
      <GuideBlocks
        intro={t('guide.referees.timer.intro')}
        bullets={[
          t('guide.referees.timer.bullet1'),
          t('guide.referees.timer.bullet2'),
          t('guide.referees.timer.bullet3'),
          t('guide.referees.timer.bullet4'),
        ]}
      />
    ),
    substitutes: (
      <GuideBlocks
        intro={t('guide.referees.substitutes.intro')}
        steps={[
          t('guide.referees.substitutes.step1'),
          t('guide.referees.substitutes.step2'),
          t('guide.referees.substitutes.step3'),
          t('guide.referees.substitutes.step4'),
        ]}
        note={t('guide.referees.substitutes.note')}
      />
    ),
    screen: (
      <GuideBlocks
        intro={t('guide.referees.screen.intro')}
        bullets={[
          t('guide.referees.screen.bullet1'),
          t('guide.referees.screen.bullet2'),
          t('guide.referees.screen.bullet3'),
          t('guide.referees.screen.bullet4'),
        ]}
      />
    ),
    visibility: (
      <GuideBlocks
        intro={t('guide.referees.visibility.intro')}
        bullets={[
          t('guide.referees.visibility.bullet1'),
          t('guide.referees.visibility.bullet2'),
          t('guide.referees.visibility.bullet3'),
        ]}
      />
    ),
  };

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
        >
          {content[id]}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
