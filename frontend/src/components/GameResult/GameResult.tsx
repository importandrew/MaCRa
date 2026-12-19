import { useTranslation } from 'react-i18next';
import { Button } from '@heroui/react';
import { useCallback, useContext, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useRouteIds } from '../../hooks/useRouteIds';
import { AuthContext } from '../../providers/auth/authConstants';
import { useEvent } from '../../providers/event/eventConstants';
import { useEventCapabilities } from '../../providers/event/useEventCapabilities';
import { useGameCapabilities } from '../../providers/game/useGameCapabilities';
import {
  useFetchGameLogsData,
  useFetchGameResultData,
  useFetchPlayerStatus,
} from '../../providers/game/gameDataApi';
import LoadingTemplate from '../LoadingTemplate/LoadingTemplate';
import LogsMenu from '../GameMenu/LogsMenu';
import GameLogs from './GameLogs';
import GameResultTable from './GameResultTable';

export default function GameResult({
  onGameRevived,
}: {
  // onGameRevived: for a game on the event's page (/event/N/game/M), reloads
  // its status: an undo makes it live again, and the page shows the table.
  onGameRevived?: () => void;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  // The result of a game in the URL (/event/N/game/M), or of the user's last
  // game in the selected event (/last).
  const route = useRouteIds();
  const { selectedEventId } = useEvent();
  const isEventGameRoute = route.eventId != null && route.gameId != null;
  const eventId = isEventGameRoute ? route.eventId : selectedEventId;
  const { hasCapability } = useEventCapabilities(eventId);
  const canCreateGame = hasCapability('create_game');

  const { data, isError, isForbidden, isNotFound, isLoading, fetchData } =
    useFetchGameResultData(
      isEventGameRoute && route.eventId && route.gameId
        ? { eventId: route.eventId, gameId: route.gameId }
        : undefined
    );
  // /last with no ended game to show: the player may have a current game
  // (their last game was undone while it ended) or none at all.
  const lastMissing = !isEventGameRoute && isNotFound;
  const playerStatus = useFetchPlayerStatus(!isEventGameRoute);
  const { fetchData: fetchPlayerStatus } = playerStatus;
  // undo_round of the game shown: a referee, within an hour of its end.
  const gameCaps = useGameCapabilities(eventId, data?.id ?? null);
  const canUndoLastRound = gameCaps.hasCapability('undo_round');
  const [isChartVisible, setIsChartVisible] = useState(false);
  const [isLogsVisible, setIsLogsVisible] = useState(false);
  // The log is loaded once, when the chart or the log is first shown, and
  // serves both: a finished game's log doesn't change (an undo leaves the
  // page).
  const [isLogWanted, setIsLogWanted] = useState(false);
  const logs = useFetchGameLogsData(
    isLogWanted && data ? data.id : null,
    eventId
  );

  const showChart = () => {
    setIsChartVisible(!isChartVisible);
    setIsLogsVisible(false);
    setIsLogWanted(true);
  };
  const showLogs = () => {
    setIsLogsVisible(!isLogsVisible);
    setIsChartVisible(false);
    setIsLogWanted(true);
  };

  const onRefresh = useCallback(() => {
    fetchData();
    fetchPlayerStatus();
    onGameRevived?.();
  }, [fetchData, fetchPlayerStatus, onGameRevived]);

  const playAgain = () => {
    if (data) {
      const playerIds = data.player_results.map((player) => player.id);
      navigate('/new', { state: { playerIds } });
    }
  };

  // The last game is live again (it is the player's current game): show the
  // table. On the event's page the undo itself reloads the status above.
  if (lastMissing && playerStatus.data?.has_current) {
    return <Navigate to="/now" replace />;
  }

  return (
    <LoadingTemplate
      isLoading={isLoading || (lastMissing && playerStatus.isLoading)}
      isError={isError || (lastMissing && playerStatus.isError)}
      isForbidden={isForbidden}
      subject="game"
      onRefresh={onRefresh}
      onGoHome={() => navigate('/')}
    >
      {lastMissing ? (
        <div className="flex flex-col h-full w-auto my-auto justify-center items-center gap-4 px-6 text-center">
          <p className="text-3xl">{t('result.noGamesYet')}</p>
          <Button
            type="button"
            variant="secondary"
            onPress={() => navigate('/')}
          >
            {t('common.goHome')}
          </Button>
        </div>
      ) : data ? (
        <div className="flex flex-col grow justify-center w-screen sm:max-w-[600px] h-full px-3 gap-3">
          <GameResultTable data={data} />
          <div className="flex flex-wrap gap-3 [&>*]:flex-1 [&>*]:basis-[calc(50%-0.375rem)] sm:[&>*]:basis-0">
            <Button
              type="button"
              onPress={showChart}
              variant="tertiary"
              fullWidth
            >
              {isChartVisible ? t('result.hideChart') : t('result.showChart')}
            </Button>
            <Button
              type="button"
              onPress={showLogs}
              variant="tertiary"
              fullWidth
            >
              {isLogsVisible ? t('result.hideLogs') : t('result.showLogs')}
            </Button>
            {!isEventGameRoute && isAuthenticated && canCreateGame && (
              <Button
                type="button"
                onPress={playAgain}
                variant="primary"
                fullWidth
              >
                {t('result.playAgain')}
              </Button>
            )}
          </div>
          {isLogsVisible && (
            <LogsMenu
              gameId={data.id}
              eventId={eventId}
              canUndoLastRound={canUndoLastRound}
              onUndoSuccess={() => {
                if (isEventGameRoute) {
                  // The game is live again: ViewGame reloads its status and
                  // shows the table.
                  onGameRevived?.();
                  return;
                }
                navigate('/now');
              }}
              logs={logs}
              onStale={logs.fetchData}
            />
          )}
          {isChartVisible && (
            <GameLogs isChartVisible={true} isLogVisible={false} logs={logs} />
          )}
        </div>
      ) : null}
    </LoadingTemplate>
  );
}
