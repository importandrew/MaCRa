import { useTranslation } from 'react-i18next';
import {
  Button,
  ToggleButton,
  ToggleButtonGroup,
  useOverlayState,
} from '@heroui/react';
import { useState } from 'react';
import type { Seating, TourState, TourTable } from '../../models/Tour';
import SeatingFields from './SeatingFields';
import { seatingLabel } from './seatingLabel';
import { useSubmitOnce } from '../../hooks/useSubmitOnce';
import {
  cancelTour,
  generateTour,
  tourAction,
} from '../../providers/event/tournamentApi';
import Confirm from '../Confirm';
import PendingButton from '../PendingButton';
import { showToast } from '../Toast';
import { getTimeFormatted } from '../../utils/date-tools';

// seatName is the name of a player at the table.
function seatName(table: TourTable, userId: number): string {
  return table.seats.find((seat) => seat.user_id === userId)?.name ?? '?';
}

// ToursCard is the seating and tours part of the tournament's desk: the
// current tour and, for a referee, generating the next tour's seating by the
// method picked (or from the seating prepared for all tours), publishing it,
// and running the tour. The tables themselves are in TourTables.
export default function ToursCard({
  eventId,
  state,
  isDrawn,
  canRun,
  onChanged,
}: {
  eventId: number;
  state: TourState;
  // isDrawn: the participant numbers are drawn for the current players.
  isDrawn: boolean;
  canRun: boolean;
  onChanged: () => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const { isPending: isGenerating, run: runGenerate } = useSubmitOnce();
  const { isPending: isCancelling, run: runCancel } = useSubmitOnce();
  const cancelConfirm = useOverlayState();
  const current = state.current;
  const isDraft = current?.status === 'draft';
  const isPublished = current?.status === 'published';
  const isLive = current?.status === 'live';
  // playing: the live tour's tables whose game hasn't ended.
  const playing = state.tables.filter(
    (table) => table.status !== 'ended'
  ).length;
  const { isPending: isActing, run: runAct } = useSubmitOnce();
  const finishConfirm = useOverlayState();
  const abortConfirm = useOverlayState();
  // isRepeatsOpen: the repeat meetings shown table by table.
  const [isRepeatsOpen, setIsRepeatsOpen] = useState(false);

  // tourEnds: when the live tour's time is up, before time added to a
  // table.
  const tourEnds =
    isLive && current?.started_at && current.minutes
      ? new Date(
          new Date(current.started_at).getTime() + current.minutes * 60_000
        ).toISOString()
      : null;

  const act = (action: 'publish' | 'start' | 'finish' | 'abort') =>
    runAct(async () => {
      finishConfirm.close();
      abortConfirm.close();
      if (await tourAction(eventId, action)) {
        showToast({
          title: t(`tours.done.${action}`, { n: current?.number ?? 0 }),
          variant: 'success',
        });
      }
      await onChanged();
    });

  // nextPlan: the plan of the tour to seat next, if any.
  const nextPlan = state.plan.find((plan) => plan.number === state.next);
  const hasFile = (nextPlan?.file_tables ?? 0) > 0;
  // tableCount: the tables the tour will have; substitutes complete the
  // missing seats (7 players and one substitute make two tables).
  const tableCount = Math.max(1, Math.ceil(state.active / 4));
  // picked: the seating the referee picked for the next tour; null until
  // they do: the plan's then (fixed only while the tour has tables from a
  // file).
  const [picked, setPicked] = useState<Seating | null>(null);
  const planned: Seating = nextPlan
    ? {
        seating: nextPlan.seating,
        step: nextPlan.seating_step ?? undefined,
        avoid_repeats: nextPlan.avoid_repeats,
      }
    : { seating: 'random', avoid_repeats: false };
  const chosen = picked ?? planned;
  const seating: Seating =
    chosen.seating === 'fixed' && !hasFile
      ? { seating: 'random', avoid_repeats: false }
      : chosen;
  const methodPicker = (
    <SeatingFields
      value={seating}
      onChange={setPicked}
      tableCount={tableCount}
      hasFile={hasFile}
    />
  );

  const generate = () =>
    runGenerate(async () => {
      // An interval step is always explicit (the number of tables unless
      // chosen); never more than the tour's tables.
      const step =
        seating.seating === 'interval'
          ? Math.min(seating.step ?? tableCount, tableCount)
          : undefined;
      if (
        await generateTour(eventId, { ...seating, step }, chosenSubstitutes)
      ) {
        showToast({
          title: t('tours.generated', { n: state.next }),
          variant: 'success',
        });
      }
      // The next tour starts from its plan again.
      setPicked(null);
      setPickedSubstitutes(null);
      await onChanged();
    });

  const cancel = () =>
    runCancel(async () => {
      cancelConfirm.close();
      if (await cancelTour(eventId)) {
        showToast({ title: t('tours.cancelled'), variant: 'success' });
      }
      await onChanged();
    });

  // Substitutes complete the tables when players are missing: those who
  // sit nowhere, or at a table of the draft (generating again replaces it).
  const inDraft = new Set(
    isDraft
      ? state.tables.flatMap((table) => table.seats.map((s) => s.user_id))
      : []
  );
  const freeSubstitutes = state.substitutes.filter(
    (sub) => sub.table === 0 || inDraft.has(sub.id)
  );
  // pickedSubstitutes: the referee's choice; null until they choose: the
  // draft's substitutes then.
  const [pickedSubstitutes, setPickedSubstitutes] = useState<number[] | null>(
    null
  );
  const chosenSubstitutes = (
    pickedSubstitutes ??
    freeSubstitutes.map((sub) => sub.id).filter((id) => inDraft.has(id))
  )
    .filter((id) => freeSubstitutes.some((sub) => sub.id === id))
    .slice(0, state.missing);

  // Why the next tour can't be seated yet, if it can't: no draw, or fewer
  // players and free substitutes than whole tables need.
  const blocker = !isDrawn
    ? t('tours.needsDraw')
    : state.missing > freeSubstitutes.length
      ? t('tours.missing', { count: state.missing - freeSubstitutes.length })
      : null;
  // Still to pick: substitutes for the missing players.
  const toPick = blocker == null ? state.missing - chosenSubstitutes.length : 0;
  const substitutePicker = blocker == null && state.missing > 0 && (
    <>
      <p className="text-sm">{t('tours.substitutesLabel')}</p>
      <ToggleButtonGroup
        aria-label={t('tours.substitutesLabel')}
        selectionMode="multiple"
        orientation="vertical"
        fullWidth
        className="w-full"
        selectedKeys={chosenSubstitutes.map(String)}
        onSelectionChange={(keys) =>
          setPickedSubstitutes([...keys].map(Number).slice(0, state.missing))
        }
      >
        {freeSubstitutes.map((sub, i) => (
          <ToggleButton
            key={sub.id}
            id={String(sub.id)}
            isDisabled={toPick === 0 && !chosenSubstitutes.includes(sub.id)}
            className="h-auto min-h-11 w-full py-2 not-data-selected:text-foreground"
          >
            {i > 0 && <ToggleButtonGroup.Separator />}
            {sub.name}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <p className={`text-sm ${toPick > 0 ? 'text-warning' : 'text-muted'}`}>
        {toPick > 0
          ? t('tours.pickSubstitutes', { count: toPick })
          : t('tours.substitutesHint')}
      </p>
    </>
  );

  // The current tour's interval step: the stored one, or the tables it has
  // for a plan made before steps were explicit.
  const currentStep =
    current?.seating_step ??
    (current?.seating === 'interval'
      ? state.tables.length || tableCount
      : null);
  const tablesWithRepeats = state.tables.filter((table) => table.repeats > 0);

  return (
    <>
      <div className="flex flex-col gap-3">
        <h2 className="font-medium">
          {current
            ? t('tours.current', {
                n: current.number,
                status: t(`tours.status.${current.status}`),
              })
            : t('tours.title')}
        </h2>
        {current && current.status !== 'finished' && (
          <div className="flex flex-col gap-2 text-sm">
            <p>
              {t('tours.methodUsed', {
                method: seatingLabel(
                  t,
                  current.seating,
                  currentStep,
                  current.avoid_repeats
                ),
              })}
            </p>
            <p className={state.repeats > 0 ? 'text-warning' : 'text-muted'}>
              {state.repeats > 0
                ? t('tours.repeatsSummary', {
                    count: state.repeats,
                    maxMet: state.max_met,
                    players: state.players_with_repeats,
                  })
                : t('tours.noRepeats')}
            </p>
            {state.repeats > 0 && tablesWithRepeats.length > 0 && (
              <>
                <Button
                  type="button"
                  variant="tertiary"
                  size="sm"
                  className="self-start"
                  aria-expanded={isRepeatsOpen}
                  onPress={() => setIsRepeatsOpen(!isRepeatsOpen)}
                >
                  {isRepeatsOpen
                    ? t('tours.hideByTables')
                    : t('tours.showByTables')}
                </Button>
                {isRepeatsOpen && (
                  <ul
                    aria-label={t('tours.byTables')}
                    className="flex flex-col gap-2"
                  >
                    {tablesWithRepeats.map((table) => (
                      <li key={table.table} className="text-sm">
                        <span className="font-medium">
                          {t('tours.table', { n: table.table })}
                        </span>
                        <span className="text-warning">
                          {' — '}
                          {t('tours.metBefore', {
                            pairs: table.repeat_pairs
                              .map((pair) =>
                                t('tours.pair', {
                                  a: seatName(table, pair.a),
                                  b: seatName(table, pair.b),
                                  count: pair.met,
                                })
                              )
                              .join(', '),
                          })}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        )}

        {canRun && state.next > 0 && !isDraft && (
          <>
            {blocker == null && methodPicker}
            {substitutePicker}
            <p className="text-sm text-muted">
              {blocker ??
                t(`tours.methodHint.${seating.seating}`, {
                  players: state.active,
                  n: state.next,
                })}
            </p>
            <PendingButton
              variant="primary"
              isPending={isGenerating}
              isDisabled={blocker != null || toPick > 0}
              onPress={generate}
              className="w-3/4 self-center"
            >
              {t('tours.generate', { n: state.next })}
            </PendingButton>
          </>
        )}

        {canRun && isDraft && (
          <>
            <p className="text-sm text-muted">{t('tours.draftHint')}</p>
            {methodPicker}
            {substitutePicker}
            <PendingButton
              variant="primary"
              isPending={isActing}
              onPress={() => act('publish')}
              className="w-3/4 self-center"
            >
              {t('tours.publish')}
            </PendingButton>
            <PendingButton
              variant="secondary"
              isPending={isGenerating}
              isDisabled={blocker != null || toPick > 0}
              onPress={generate}
              className="w-3/4 self-center"
            >
              {t('tours.regenerate')}
            </PendingButton>
            <PendingButton
              variant="danger-soft"
              isPending={isCancelling}
              onPress={cancelConfirm.open}
              className="w-3/4 self-center"
            >
              {t('tours.cancel')}
            </PendingButton>
          </>
        )}

        {canRun && isPublished && (
          <>
            <PendingButton
              variant="primary"
              isPending={isActing}
              onPress={() => act('start')}
              className="w-3/4 self-center"
            >
              {t('tours.start', { n: current.number })}
            </PendingButton>
            <PendingButton
              variant="danger-soft"
              isPending={isCancelling}
              onPress={cancelConfirm.open}
              className="w-3/4 self-center"
            >
              {t('tours.cancel')}
            </PendingButton>
          </>
        )}

        {canRun && isLive && (
          <>
            {tourEnds && (
              <p className="text-sm">
                {t('tours.endsAt', { time: getTimeFormatted(tourEnds) })}
              </p>
            )}
            <p className="text-sm text-muted">
              {playing > 0
                ? t('tours.playing', { count: playing })
                : t('tours.allEnded')}
            </p>
            <PendingButton
              variant="primary"
              isPending={isActing}
              isDisabled={playing > 0}
              onPress={finishConfirm.open}
              className="w-3/4 self-center"
            >
              {t('tours.finish', { n: current.number })}
            </PendingButton>
            <PendingButton
              variant="danger-soft"
              isPending={isActing}
              onPress={abortConfirm.open}
              className="w-3/4 self-center"
            >
              {t('tours.abort')}
            </PendingButton>
          </>
        )}
      </div>
      <Confirm
        isOpen={finishConfirm.isOpen}
        onClose={finishConfirm.close}
        onConfirm={() => act('finish')}
        headerText={t('tours.finishTitle')}
        prompt={t('tours.finishPrompt')}
        cancelText={t('common.cancel')}
        confirmText={t('tours.finish', { n: current?.number ?? 0 })}
        confirmVariant="primary"
      />
      <Confirm
        isOpen={abortConfirm.isOpen}
        onClose={abortConfirm.close}
        onConfirm={() => act('abort')}
        headerText={t('tours.abortTitle')}
        prompt={t('tours.abortPrompt')}
        cancelText={t('common.cancel')}
        confirmText={t('tours.abort')}
        confirmVariant="danger"
      />
      <Confirm
        isOpen={cancelConfirm.isOpen}
        onClose={cancelConfirm.close}
        onConfirm={cancel}
        headerText={t('tours.cancelTitle')}
        prompt={t('tours.cancelPrompt')}
        cancelText={t('common.cancel')}
        confirmText={t('tours.cancel')}
        confirmVariant="danger"
      />
    </>
  );
}
