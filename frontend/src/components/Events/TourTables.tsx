import { useTranslation } from 'react-i18next';
import { Button } from '@heroui/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { TourState, TourTable } from '../../models/Tour';
import AddTimeModal from './AddTimeModal';
import SeatModal from './SeatModal';
import RefreshButton from '../RefreshButton';
import { CheckInCircleIcon } from '../Icons/CheckInCircleIcon';
import { SubstituteIcon } from '../Icons/SubstituteIcon';
import { TimeIcon } from '../Icons/TimeIcon';

// WIND_KANJI: the starting seats as the table shows them.
const WIND_KANJI = { east: '東', south: '南', west: '西', north: '北' };

// TourTables is the Tables block of the tournament's desk: the current (or
// last) tour's tables with who sits at each seat, how the game stands (the
// round, or a check when it has ended) and, for a referee, the icons for
// seating a substitute and adding time. A live or ended table opens its
// game; a table that hasn't started (a draft or a published seating) is not
// clickable yet.
export default function TourTables({
  eventId,
  state,
  canRun,
  onChanged,
  onRefresh,
}: {
  eventId: number;
  state: TourState;
  canRun: boolean;
  // onChanged reloads the whole desk after an action (a substitute, time).
  onChanged: () => Promise<unknown>;
  // onRefresh reloads only the tours and tables (the row's refresh button).
  onRefresh: () => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const [seatTableNumber, setSeatTableNumber] = useState<number | null>(null);
  const [timeFor, setTimeFor] = useState<{
    gameId: number;
    number: number;
  } | null>(null);
  const tables = state.tables;
  const ended = tables.filter((table) => table.status === 'ended').length;
  const isPublished = state.current?.status === 'published';
  const isLive = state.current?.status === 'live';
  // canSeat: a referee changes who sits at a table of a published or live
  // tour whose game isn't over.
  const canSeat = (table: TourTable) =>
    canRun &&
    (isPublished || isLive) &&
    (table.status === 'created' || table.status === 'live');
  const seatTable =
    tables.find((table) => table.table === seatTableNumber) ?? null;

  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          {tables.length > 0 ? (
            <p className="text-sm text-muted">
              {t('tables.summary', { done: ended, total: tables.length })}
            </p>
          ) : (
            <span />
          )}
          <RefreshButton
            onRefresh={onRefresh}
            className="h-11 w-11 min-h-11 min-w-11"
          />
        </div>
        {tables.length === 0 ? (
          <p className="text-sm text-muted">{t('tables.notSeated')}</p>
        ) : (
          <ul aria-label={t('tours.tables')} className="flex flex-col gap-3">
            {tables.map((table) => {
              const clickable =
                table.status === 'live' || table.status === 'ended';
              const content = (
                <>
                  <p className="mb-1 flex justify-between gap-2 text-sm font-medium">
                    <span>
                      {t('tours.table', { n: table.table })}
                      {table.places && (
                        <span className="font-normal text-muted">
                          {' · '}
                          {t('tours.places', {
                            from: table.places.from,
                            to: table.places.to,
                          })}
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1 font-normal text-muted">
                      {table.status === 'ended' ? (
                        <span
                          role="img"
                          aria-label={t('tables.ended')}
                          title={t('tables.ended')}
                        >
                          <CheckInCircleIcon className="h-5 w-5 text-success" />
                        </span>
                      ) : table.status === 'live' && table.round ? (
                        <span className="tabular-nums">
                          {table.round.kanji}
                        </span>
                      ) : (
                        t(`tours.tableStatus.${table.status}`)
                      )}
                      {table.extra_minutes > 0 &&
                        ` · ${t('tours.extra', { n: table.extra_minutes })}`}
                    </span>
                  </p>
                  <ul>
                    {table.seats.map((seat) => (
                      <li
                        key={seat.user_id}
                        className="flex items-center gap-2"
                      >
                        <span className="w-5 shrink-0 text-center">
                          {WIND_KANJI[seat.wind]}
                        </span>
                        <span className="w-7 shrink-0 text-end tabular-nums text-muted">
                          {seat.substitute ? '—' : seat.number}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">
                            {seat.sitter ? seat.sitter.name : seat.name}
                          </span>
                          {/* A substitute's seat: whose it is, and whether the
                              player gets 0 / 0. */}
                          {(seat.sitter || seat.forfeit) && (
                            <span className="block truncate text-xs text-muted">
                              {[
                                seat.sitter &&
                                  t('seat.for', { name: seat.name }),
                                // A substitute's own seat: "substitute", not
                                // "0 / 0" (it counts for nobody anyway).
                                seat.substitute
                                  ? t('seat.substitute')
                                  : seat.forfeit && t('seat.forfeitMark'),
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              );
              return (
                <li
                  key={table.table}
                  className="flex gap-2 rounded-xl bg-default/50 p-2"
                >
                  {clickable ? (
                    <Link
                      to={`/event/${eventId}/game/${table.game_id}`}
                      className="min-w-0 flex-1"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="min-w-0 flex-1">{content}</div>
                  )}
                  <div className="flex w-11 shrink-0 flex-col items-center gap-1">
                    {canSeat(table) && (
                      <Button
                        isIconOnly
                        variant="tertiary"
                        className="h-11 w-11 min-h-11 min-w-11"
                        aria-label={t('tables.seat', { table: table.table })}
                        onPress={() => setSeatTableNumber(table.table)}
                      >
                        <SubstituteIcon className="h-6 w-6" />
                      </Button>
                    )}
                    {canRun && isLive && table.status === 'live' && (
                      <Button
                        isIconOnly
                        variant="tertiary"
                        className="h-11 w-11 min-h-11 min-w-11"
                        aria-label={t('tables.addTime', {
                          table: table.table,
                        })}
                        onPress={() =>
                          setTimeFor({
                            gameId: table.game_id,
                            number: table.table,
                          })
                        }
                      >
                        <TimeIcon className="h-6 w-6" />
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <SeatModal
        eventId={eventId}
        table={seatTable}
        substitutes={state.substitutes}
        onClose={() => setSeatTableNumber(null)}
        onDone={onChanged}
      />
      <AddTimeModal
        eventId={eventId}
        table={timeFor}
        onClose={() => setTimeFor(null)}
        onAdded={onChanged}
      />
    </>
  );
}
