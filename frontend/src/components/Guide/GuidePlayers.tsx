import { useTranslation } from 'react-i18next';
import {
  GuideBlocks,
  GuideContents,
  GuideImage,
  GuidePage,
  GuidePicture,
  GuideRelated,
  GuideSection,
} from './GuidePage';

const SECTION_IDS = [
  'events',
  'join',
  'newGame',
  'table',
  'enterRound',
  'penalty',
  'undo',
  'finish',
  'results',
  'watching',
  'rating',
  'tournament',
] as const;

// TableSample is the worked example of /now: an annotated phone screenshot
// and the steps that explain its badges.
function TableSample() {
  const { t } = useTranslation();

  return (
    <>
      <p>{t('guide.players.tableSample.intro')}</p>
      <GuideImage
        name="table"
        alt={t('guide.players.tableSample.alt')}
        caption={t('guide.players.tableSample.caption')}
      />
      <GuideBlocks
        steps={[
          t('guide.players.tableSample.step1'),
          t('guide.players.tableSample.step2'),
          t('guide.players.tableSample.step3'),
          t('guide.players.tableSample.step4'),
        ]}
        note={t('guide.players.tableSample.note')}
      />
    </>
  );
}

function EnterRoundSample() {
  const { t } = useTranslation();

  return (
    <>
      <p>{t('guide.players.enterRoundSample.intro')}</p>
      <GuideImage
        name="enter-round"
        alt={t('guide.players.enterRoundSample.alt')}
        caption={t('guide.players.enterRoundSample.caption')}
      />
      <GuideBlocks
        steps={[
          t('guide.players.enterRoundSample.step1'),
          t('guide.players.enterRoundSample.step2'),
          t('guide.players.enterRoundSample.step3'),
          t('guide.players.enterRoundSample.step4'),
        ]}
        note={t('guide.players.enterRoundSample.note')}
      />
      <GuideRelated
        links={[
          {
            href: '#penalty',
            label: t('guide.players.enterRoundSample.related'),
          },
        ]}
      />
    </>
  );
}

export default function GuidePlayers() {
  const { t } = useTranslation();

  const content = {
    events: (
      <>
        <GuideBlocks
          intro={t('guide.players.events.intro')}
          steps={[
            t('guide.players.events.step1'),
            t('guide.players.events.step2'),
            t('guide.players.events.step3'),
          ]}
        />
        <GuidePicture name="events" />
      </>
    ),
    join: (
      <>
        <GuideBlocks
          intro={t('guide.players.join.intro')}
          steps={[
            t('guide.players.join.step1'),
            t('guide.players.join.step2'),
            t('guide.players.join.step3'),
            t('guide.players.join.step4'),
          ]}
        />
        <GuidePicture name="join" />
      </>
    ),
    newGame: (
      <>
        <GuideBlocks
          intro={t('guide.players.newGame.intro')}
          steps={[
            t('guide.players.newGame.step1'),
            t('guide.players.newGame.step2'),
            t('guide.players.newGame.step3'),
            t('guide.players.newGame.step4'),
          ]}
        />
        <GuidePicture name="new-game" />
      </>
    ),
    table: <TableSample />,
    enterRound: <EnterRoundSample />,
    penalty: (
      <>
        <GuideBlocks
          intro={t('guide.players.penalty.intro')}
          steps={[
            t('guide.players.penalty.step1'),
            t('guide.players.penalty.step2'),
            t('guide.players.penalty.step3'),
            t('guide.players.penalty.step4'),
            t('guide.players.penalty.step5'),
          ]}
          note={t('guide.players.penalty.note')}
        />
        <GuidePicture name="penalty" />
      </>
    ),
    undo: (
      <GuideBlocks
        intro={t('guide.players.undo.intro')}
        steps={[
          t('guide.players.undo.step1'),
          t('guide.players.undo.step2'),
          t('guide.players.undo.step3'),
        ]}
        note={t('guide.players.undo.note')}
      />
    ),
    finish: (
      <>
        <GuideBlocks
          intro={t('guide.players.finish.intro')}
          bullets={[
            t('guide.players.finish.bullet1'),
            t('guide.players.finish.bullet2'),
            t('guide.players.finish.bullet3'),
            t('guide.players.finish.bullet4'),
          ]}
        />
        <GuidePicture name="menu" />
      </>
    ),
    results: (
      <>
        <GuideBlocks
          intro={t('guide.players.results.intro')}
          bullets={[
            t('guide.players.results.bullet1'),
            t('guide.players.results.bullet2'),
            t('guide.players.results.bullet3'),
            t('guide.players.results.bullet4'),
          ]}
          note={t('guide.players.results.note')}
        />
        <GuidePicture name="result" />
      </>
    ),
    watching: (
      <GuideBlocks
        intro={t('guide.players.watching.intro')}
        bullets={[
          t('guide.players.watching.bullet1'),
          t('guide.players.watching.bullet2'),
          t('guide.players.watching.bullet3'),
          t('guide.players.watching.bullet4'),
        ]}
        note={t('guide.players.watching.note')}
      />
    ),
    rating: (
      <>
        <GuideBlocks
          intro={t('guide.players.rating.intro')}
          bullets={[
            t('guide.players.rating.bullet1'),
            t('guide.players.rating.bullet2'),
            t('guide.players.rating.bullet3'),
            t('guide.players.rating.bullet4'),
          ]}
        />
        <GuidePicture name="rating" />
      </>
    ),
    tournament: (
      <>
        <GuideBlocks
          intro={t('guide.players.tournament.intro')}
          bullets={[
            t('guide.players.tournament.bullet1'),
            t('guide.players.tournament.bullet2'),
            t('guide.players.tournament.bullet3'),
            t('guide.players.tournament.bullet4'),
          ]}
        />
        <GuideRelated
          links={[
            {
              href: '/guide/tournaments',
              label: t('guide.players.tournament.related'),
            },
          ]}
        />
      </>
    ),
  };

  return (
    <GuidePage
      title={t('guide.players.title')}
      intro={t('guide.players.intro')}
    >
      <GuideContents
        items={SECTION_IDS.map((id) => ({
          id,
          label: t(`guide.players.sections.${id}`),
        }))}
      />
      {SECTION_IDS.map((id) => (
        <GuideSection
          key={id}
          id={id}
          title={t(`guide.players.sections.${id}`)}
        >
          {content[id]}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
