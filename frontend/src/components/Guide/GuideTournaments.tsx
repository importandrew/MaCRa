import { useTranslation } from 'react-i18next';
import {
  GuideBlocks,
  GuideContents,
  GuidePage,
  GuidePicture,
  GuideSection,
} from './GuidePage';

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

  const content = {
    format: (
      <GuideBlocks
        intro={t('guide.tournaments.format.intro')}
        bullets={[
          t('guide.tournaments.format.bullet1'),
          t('guide.tournaments.format.bullet2'),
          t('guide.tournaments.format.bullet3'),
          t('guide.tournaments.format.bullet4'),
        ]}
      />
    ),
    participants: (
      <GuideBlocks
        intro={t('guide.tournaments.participants.intro')}
        bullets={[
          t('guide.tournaments.participants.bullet1'),
          t('guide.tournaments.participants.bullet2'),
          t('guide.tournaments.participants.bullet3'),
          t('guide.tournaments.participants.bullet4'),
        ]}
      />
    ),
    seating: (
      <GuideBlocks
        intro={t('guide.tournaments.seating.intro')}
        bullets={[
          t('guide.tournaments.seating.bullet1'),
          t('guide.tournaments.seating.bullet2'),
          t('guide.tournaments.seating.bullet3'),
          t('guide.tournaments.seating.bullet4'),
        ]}
      />
    ),
    tourFlow: (
      <>
        <GuideBlocks
          steps={[
            t('guide.tournaments.tourFlow.step1'),
            t('guide.tournaments.tourFlow.step2'),
            t('guide.tournaments.tourFlow.step3'),
            t('guide.tournaments.tourFlow.step4'),
            t('guide.tournaments.tourFlow.step5'),
          ]}
          note={t('guide.tournaments.tourFlow.note')}
        />
        <GuidePicture name="tournament-desk" />
      </>
    ),
    timer: (
      <GuideBlocks
        intro={t('guide.tournaments.timer.intro')}
        bullets={[
          t('guide.tournaments.timer.bullet1'),
          t('guide.tournaments.timer.bullet2'),
          t('guide.tournaments.timer.bullet3'),
        ]}
      />
    ),
    playing: (
      <>
        <GuideBlocks
          intro={t('guide.tournaments.playing.intro')}
          bullets={[
            t('guide.tournaments.playing.bullet1'),
            t('guide.tournaments.playing.bullet2'),
            t('guide.tournaments.playing.bullet3'),
            t('guide.tournaments.playing.bullet4'),
          ]}
        />
        <GuidePicture name="tournament-table" />
      </>
    ),
    substitutes: (
      <GuideBlocks
        intro={t('guide.tournaments.substitutes.intro')}
        steps={[
          t('guide.tournaments.substitutes.step1'),
          t('guide.tournaments.substitutes.step2'),
          t('guide.tournaments.substitutes.step3'),
          t('guide.tournaments.substitutes.step4'),
        ]}
        note={t('guide.tournaments.substitutes.note')}
      />
    ),
    rating: (
      <GuideBlocks
        intro={t('guide.tournaments.rating.intro')}
        bullets={[
          t('guide.tournaments.rating.bullet1'),
          t('guide.tournaments.rating.bullet2'),
          t('guide.tournaments.rating.bullet3'),
          t('guide.tournaments.rating.bullet4'),
        ]}
      />
    ),
    screen: (
      <GuideBlocks
        intro={t('guide.tournaments.screen.intro')}
        bullets={[
          t('guide.tournaments.screen.bullet1'),
          t('guide.tournaments.screen.bullet2'),
          t('guide.tournaments.screen.bullet3'),
          t('guide.tournaments.screen.bullet4'),
        ]}
      />
    ),
    lifecycle: (
      <GuideBlocks
        intro={t('guide.tournaments.lifecycle.intro')}
        steps={[
          t('guide.tournaments.lifecycle.step1'),
          t('guide.tournaments.lifecycle.step2'),
          t('guide.tournaments.lifecycle.step3'),
          t('guide.tournaments.lifecycle.step4'),
        ]}
      />
    ),
  };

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
        >
          {content[id]}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
