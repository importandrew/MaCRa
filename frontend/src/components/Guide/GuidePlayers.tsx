import { useTranslation } from 'react-i18next';
import {
  GuideContents,
  GuideImage,
  GuideNote,
  GuidePage,
  GuideRelated,
  GuideSection,
  GuideSteps,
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
      <GuideSteps
        steps={[
          t('guide.players.tableSample.step1'),
          t('guide.players.tableSample.step2'),
          t('guide.players.tableSample.step3'),
          t('guide.players.tableSample.step4'),
        ]}
      />
      <GuideNote>{t('guide.players.tableSample.note')}</GuideNote>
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
      <GuideSteps
        steps={[
          t('guide.players.enterRoundSample.step1'),
          t('guide.players.enterRoundSample.step2'),
          t('guide.players.enterRoundSample.step3'),
          t('guide.players.enterRoundSample.step4'),
        ]}
      />
      <GuideNote>{t('guide.players.enterRoundSample.note')}</GuideNote>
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
          {id === 'table' ? (
            <TableSample />
          ) : id === 'enterRound' ? (
            <EnterRoundSample />
          ) : undefined}
        </GuideSection>
      ))}
    </GuidePage>
  );
}
