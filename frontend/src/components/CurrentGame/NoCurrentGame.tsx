import { useTranslation } from 'react-i18next';
import { Button } from '@heroui/react';
import { useEventCapabilities } from '../../providers/event/useEventCapabilities';
import { useFetchPlayerStatus } from '../../providers/game/gameDataApi';
import { LinkButton } from '../LinkButton';
import LoadingSpinner from '../LoadingTemplate/LoadingSpinner';

// NoCurrentGame is the player's home page with no table to play at: a
// neutral state instead of an error. In a tournament the server says why
// there is none (no_game in GET /event/:id/main); a regular event has no
// reason to give, so it offers a new game or the last one.
export default function NoCurrentGame({
  eventId,
  onRefresh,
}: {
  eventId: number | null;
  onRefresh: () => void;
}) {
  const { t } = useTranslation();
  const status = useFetchPlayerStatus(eventId != null);
  const { me, hasCapability } = useEventCapabilities(eventId);

  if (status.isLoading) {
    return (
      <div className="flex flex-col h-full w-auto my-auto justify-center items-center">
        <LoadingSpinner label={t('common.loading')} />
      </div>
    );
  }

  const data = status.data;
  const base = eventId != null ? `/event/${eventId}` : '';
  const refresh = (
    <Button type="button" variant="tertiary" onPress={onRefresh}>
      {t('common.refresh')}
    </Button>
  );

  let title: string;
  let text: string | null = null;
  let main: React.ReactNode = null;
  let secondary: React.ReactNode = null;

  switch (data?.no_game) {
    case 'replaced':
      title = t('noGame.replacedTitle');
      text = t('noGame.replacedText', { name: data.sitter ?? '' });
      if (data.game_id) {
        main = (
          <LinkButton
            to={`${base}/game/${data.game_id}`}
            variant="primary"
            fullWidth
          >
            {t('noGame.openTable')}
          </LinkButton>
        );
      }
      break;
    case 'game_ended':
      title = t('noGame.gameOverTitle');
      text = t('noGame.gameOverText');
      if (data.has_last) {
        secondary = (
          <LinkButton to="/last" variant="secondary" fullWidth>
            {t('landing.lastGame')}
          </LinkButton>
        );
      }
      break;
    case 'between_tours':
      title = t('noGame.betweenToursTitle');
      text = t('noGame.betweenToursText');
      break;
    case 'all_tours':
      title = t('noGame.allToursTitle');
      text = t('noGame.allToursText');
      secondary = (
        <LinkButton to={`${base}/rating`} variant="secondary" fullWidth>
          {t('landing.rating')}
        </LinkButton>
      );
      break;
    case 'withdrawn':
      title = t('noGame.withdrawnTitle');
      text = t('noGame.withdrawnText');
      secondary = (
        <LinkButton to={`${base}/rating`} variant="secondary" fullWidth>
          {t('landing.rating')}
        </LinkButton>
      );
      break;
    case 'finished':
      title = t('noGame.finishedTitle');
      text = t('noGame.finishedText');
      secondary = (
        <LinkButton to={`${base}/rating`} variant="secondary" fullWidth>
          {t('landing.rating')}
        </LinkButton>
      );
      break;
    case 'not_player':
      title = t('landing.notAPlayer');
      break;
    case 'waiting':
      title = t('noGame.waitingTitle');
      text = t('noGame.waitingText');
      break;
    default:
      if (me && !me.roles.includes('player')) {
        title = t('landing.notAPlayer');
      } else {
        title = t('noGame.noneTitle');
        text = t('noGame.noneText');
        if (hasCapability('create_game')) {
          main = (
            <LinkButton to="/new" variant="primary" fullWidth>
              {t('landing.newGame')}
            </LinkButton>
          );
        }
        if (data?.has_last) {
          secondary = (
            <LinkButton to="/last" variant="secondary" fullWidth>
              {t('landing.lastGame')}
            </LinkButton>
          );
        }
      }
  }

  return (
    <div className="flex flex-col h-full w-auto max-w-[600px] mx-auto my-auto justify-center items-center gap-4 px-6 text-center">
      <p className="text-3xl">{title}</p>
      {text && <p className="text-muted text-lg">{text}</p>}
      <div className="flex flex-col w-full max-w-xs gap-3">
        {main}
        {secondary}
        {refresh}
      </div>
    </div>
  );
}
