import { useTranslation } from 'react-i18next';
import { Button } from '@heroui/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TourState } from '../../models/Tour';
import type { TourRating } from '../../models/TourRating';
import { useEventPage } from '../../providers/event/eventLayoutContext';
import { useFetchTours } from '../../providers/event/tournamentApi';
import { useFetchTourRating } from '../../providers/event/eventApi';
import LoadingTemplate from '../LoadingTemplate/LoadingTemplate';
import SegmentedPicker from '../SegmentedPicker';
import { formatLeft } from '../../utils/time-left';
import { assetUrl } from '../../utils/assetUrl';

// WIND_KANJI: the starting seats as the table shows them.
const WIND_KANJI = { east: '東', south: '南', west: '西', north: '北' };

// REFRESH_MS: how often the screen reloads the tour and the rating (it
// refreshes by itself, area 8); ALTERNATE_MS: how long "auto" shows the
// seating or the rating before switching.
const REFRESH_MS = 30_000;
const ALTERNATE_MS = 20_000;

type View = 'auto' | 'seating' | 'rating' | 'timer';

// ROW_EM: the height of one rating row; the columns are computed from it.
const ROW_EM = 1.75;
// RATING_MIN_PX: the smallest rating type the automatic fit shrinks to;
// RATING_STEP: how much one step of the fit shrinks the type.
const RATING_MIN_PX = 14;
const RATING_STEP = 0.05;

// useTourClock returns the live tour's time left, ticking with
// performance.now (which the device's clock changes don't affect). The
// countdown starts from the server's now in the tour state, not from the
// device's clock; give the component the key state.now so a fresh snapshot
// re-anchors it. null when there is no live tour with a countdown.
function useTourClock(state: TourState) {
  const tour = state.current;
  const endsAt =
    tour?.status === 'live' && tour.started_at && tour.minutes
      ? new Date(tour.started_at).getTime() + tour.minutes * 60_000
      : null;
  const [anchor] = useState(() => ({
    left: endsAt != null ? endsAt - new Date(state.now).getTime() : 0,
    at: performance.now(),
  }));
  const [tick, setTick] = useState(() => performance.now());
  useEffect(() => {
    if (endsAt == null) return;
    const id = window.setInterval(() => setTick(performance.now()), 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);
  if (endsAt == null) return null;
  const left = anchor.left - (tick - anchor.at);
  return { left, isUp: left <= 0 };
}

// TourLabel is the tour number and its state, e.g. "Тур 2 · идёт".
function TourLabel({
  state,
  className,
}: {
  state: TourState;
  className?: string;
}) {
  const { t } = useTranslation();
  const tour = state.current;
  if (!tour) return null;
  return (
    <span className={className}>
      {t('screen.tour', { n: tour.number })}
      <span className="font-normal text-muted">
        {' · '}
        {t(`screen.status.${tour.status}`)}
      </span>
    </span>
  );
}

// TourStatus is the tour's state in the top line: its number and status,
// or that the seating is being prepared / the tournament hasn't started.
function TourStatus({ state }: { state: TourState }) {
  const { t } = useTranslation();
  const tour = state.current;
  if (!tour) return <>{t('screen.noTours')}</>;
  if (tour.status === 'draft') {
    return <>{t('screen.preparing', { n: tour.number })}</>;
  }
  return <TourLabel state={state} />;
}

// TourTimer is the timer tab: the tour's countdown centered and very large,
// for the whole hall to see.
function TourTimer({ state }: { state: TourState }) {
  const { t } = useTranslation();
  const tour = state.current;
  const clock = useTourClock(state);

  if (!tour || tour.status === 'draft') {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center text-center">
        <p className="text-[2.5em] font-semibold">
          {tour
            ? t('screen.preparing', { n: tour.number })
            : t('screen.noTours')}
        </p>
      </div>
    );
  }

  if (!clock) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-[0.3em] text-center">
        <TourLabel state={state} className="text-[2.5em] font-semibold" />
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center text-center">
      <p
        className={`font-semibold leading-none tabular-nums ${
          clock.isUp ? 'text-[7em] text-danger' : 'text-[11em]'
        }`}
        aria-label={t('timer.left')}
      >
        {clock.isUp ? t('screen.timeUp') : formatLeft(clock.left)}
      </p>
    </div>
  );
}

// SeatingGrid lays the tables out in equal-width columns, picking the
// smallest number of columns with which all tables fit the available height
// (no scrolling on the hall screen).
function SeatingGrid({ state }: { state: TourState }) {
  const { t } = useTranslation();
  const tour = state.current;
  const listRef = useRef<HTMLUListElement>(null);
  const [cols, setCols] = useState(1);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const card = list.firstElementChild;
      if (!card) return;
      const height = list.getBoundingClientRect().height;
      const cardHeight = card.getBoundingClientRect().height;
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const rows = Math.max(1, Math.floor((height + gap) / (cardHeight + gap)));
      const nextCols = Math.max(1, Math.ceil(state.tables.length / rows));
      setCols((prev) => (prev === nextCols ? prev : nextCols));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    if (list.firstElementChild) observer.observe(list.firstElementChild);
    return () => observer.disconnect();
  }, [state.tables.length]);

  if (!tour) return null;
  return (
    <ul
      ref={listRef}
      aria-label={t('screen.seating')}
      className="grid min-h-0 flex-1 content-start gap-[0.5em] overflow-hidden"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {state.tables.map((table) => (
        <li
          key={table.table}
          className={`min-w-0 rounded-xl px-[0.6em] py-[0.4em] ${table.status === 'ended' ? 'bg-default/40 text-muted' : 'bg-surface'}`}
        >
          <p className="mb-[0.15em] flex justify-between gap-2 font-semibold leading-tight">
            <span>{t('tours.table', { n: table.table })}</span>
            <span className="font-normal text-muted">
              {tour.status === 'live' && table.status === 'ended'
                ? t('screen.tableEnded')
                : table.extra_minutes > 0
                  ? t('tours.extra', { n: table.extra_minutes })
                  : ''}
            </span>
          </p>
          <ul className="leading-tight">
            {table.seats.map((seat) => (
              <li
                key={seat.user_id}
                className="flex min-w-0 items-center gap-[0.5em]"
              >
                <span className="w-[1.2em] shrink-0 text-center">
                  {WIND_KANJI[seat.wind]}
                </span>
                <span className="w-[1.8em] shrink-0 text-end tabular-nums text-muted">
                  {seat.substitute ? '—' : seat.number}
                </span>
                <span className="min-w-0 truncate">
                  {seat.sitter ? seat.sitter.name : seat.name}
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// Seating is the tour's tables, so players find their table: the four seats
// east first, with participant numbers; during the tour also which tables
// have ended and the time added to a table.
function Seating({ state }: { state: TourState }) {
  const tour = state.current;
  if (!tour || tour.status === 'draft' || state.tables.length === 0) {
    return null;
  }
  return <SeatingGrid state={state} />;
}

// Standings is the rating after the last finished tour: place, name, TP,
// GP. All players stay on one screen without scrolling: the columns fill the
// available height, and when names don't fit their columns the type is
// shrunk step by step (down to RATING_MIN_PX), giving the rows more room
// per column and reducing the number of columns until the names fit.
function Standings({ rating }: { rating: TourRating }) {
  const { t } = useTranslation();
  const last = rating.tours[rating.tours.length - 1];
  const ranked = rating.rows.filter((row) => row.rank != null);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [grid, setGrid] = useState({ rows: 1, cols: 1 });
  const [scale, setScale] = useState(1);
  const [layoutTick, setLayoutTick] = useState(0);

  // Re-measure when the screen changes size (window resize, full screen),
  // starting again from the base size so a larger screen gets larger type.
  const boxRef = useRef<{ width: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new ResizeObserver(([entry]) => {
      const box = {
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      };
      const prev = boxRef.current;
      boxRef.current = box;
      if (!prev) return;
      if (prev.width === box.width && prev.height === box.height) return;
      setScale(1);
      setLayoutTick((tick) => tick + 1);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;
    const baseFont = parseFloat(getComputedStyle(section).fontSize) || 16;
    const fontSize = parseFloat(getComputedStyle(list).fontSize) || baseFont;
    const height = list.getBoundingClientRect().height;
    const rowHeight = fontSize * ROW_EM;
    const rows = Math.max(1, Math.floor(height / rowHeight));
    const cols = Math.max(1, Math.ceil(ranked.length / rows));
    if (grid.rows !== rows || grid.cols !== cols) {
      setGrid({ rows, cols });
      return;
    }
    const names = list.querySelectorAll<HTMLElement>('[data-rating-name]');
    const isCut = [...names].some(
      (name) => name.scrollWidth > name.clientWidth + 0.5
    );
    if (!isCut) return;
    const minScale = Math.min(1, Math.max(0.35, RATING_MIN_PX / baseFont));
    if (scale > minScale + 0.001) {
      setScale(Math.max(minScale, scale - RATING_STEP));
    }
  }, [ranked.length, grid.rows, grid.cols, scale, layoutTick]);

  if (last == null) return null;
  return (
    <section ref={sectionRef} className="flex min-h-0 flex-1 flex-col">
      <ol
        ref={listRef}
        aria-label={t('events.rating')}
        className="grid min-h-0 flex-1 content-start gap-x-[1em] overflow-hidden tabular-nums"
        style={{
          fontSize: `${scale}em`,
          gridAutoFlow: 'column',
          gridTemplateRows: `repeat(${grid.rows}, ${ROW_EM}em)`,
          gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`,
        }}
      >
        {ranked.map((row) => (
          <li
            key={row.player_id}
            className="flex min-w-0 items-center gap-[0.4em] border-b border-border"
          >
            <span className="w-[1.6em] shrink-0 text-end text-muted">
              {row.rank}
            </span>
            <span
              data-rating-name
              className="min-w-0 flex-1 truncate"
              title={row.name}
            >
              {row.name}
            </span>
            <span className="w-[2.2em] shrink-0 text-end font-semibold">
              {row.tp}
            </span>
            <span className="w-[2.8em] shrink-0 text-end text-muted">
              {row.gp}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

// TournamentScreen is /event/:eventId/screen, the common screen for the
// hall (projector, TV), for the tournament's staff: the current tour's
// seating, its countdown and the rating. Unlike the rest of the app it
// refreshes by itself (area 8), and "auto" alternates the seating and the
// rating. "Full screen" leaves out the app's header.
export default function TournamentScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { eventId, event, canView } = useEventPage('view_tournament');
  const tours = useFetchTours(canView ? eventId : null);
  const rating = useFetchTourRating(canView ? eventId : null);
  const screen = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>('auto');
  const [now, setNow] = useState(() => Date.now());

  // The countdown ticks every second; the data reloads every REFRESH_MS.
  const { refetch: refetchTours } = tours;
  const { refetch: refetchRating } = rating;
  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 1000);
    const reload = window.setInterval(() => {
      refetchTours();
      refetchRating();
    }, REFRESH_MS);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(reload);
    };
  }, [refetchTours, refetchRating]);

  const state = tours.data;
  const hasSeating =
    !!state?.current &&
    state.current.status !== 'draft' &&
    state.tables.length > 0;
  const hasRating = (rating.data?.tours.length ?? 0) > 0;
  // "auto" alternates when there are both, else shows what there is.
  const autoShowsRating =
    hasRating && (!hasSeating || Math.floor(now / ALTERNATE_MS) % 2 === 1);
  const showRating = view === 'rating' || (view === 'auto' && autoShowsRating);
  const showTimer = view === 'timer';

  const fullScreen = () => {
    screen.current?.requestFullscreen?.().catch(() => undefined);
  };

  return (
    <LoadingTemplate
      isLoading={tours.isLoading || rating.isLoading}
      isError={tours.isError || rating.isError}
      isForbidden={!canView}
      onRefresh={() => Promise.all([refetchTours(), refetchRating()])}
      onGoHome={() => navigate(`/event/${eventId}`)}
    >
      {event && state && (
        <div className="flex h-[calc(100dvh-4rem)] min-h-0 w-full min-w-0 flex-col gap-3 px-3 py-3 md:px-6">
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <SegmentedPicker
              ariaLabel={t('screen.viewLabel')}
              options={(['auto', 'seating', 'rating', 'timer'] as const).map(
                (value) => ({ value, label: t(`screen.view.${value}`) })
              )}
              selectedKey={view}
              onSelectionChange={setView}
            />
            <Button variant="tertiary" onPress={fullScreen}>
              {t('screen.fullScreen')}
            </Button>
          </div>

          {/* The part that goes full screen: sized by the screen's width
              and height, so a TV gets big type and the content fits the
              window without scrolling. */}
          <div
            ref={screen}
            className="flex min-h-0 flex-1 flex-col gap-[1em] overflow-hidden bg-background p-[1em] text-[clamp(14px,min(1.35vw,2.6vh),40px)]"
          >
            <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[0.8em] text-[1.4em] font-semibold leading-tight">
              <p className="min-w-0 truncate" title={event.name}>
                {event.name}
              </p>
              <img
                src={assetUrl('makura.png')}
                alt="MaCRa"
                className="h-[1.1em] w-[1.1em] object-contain"
              />
              <p className="min-w-0 justify-self-end truncate text-end">
                <TourStatus state={state} />
              </p>
            </div>
            {showTimer ? (
              <TourTimer key={state.now} state={state} />
            ) : showRating && rating.data ? (
              <Standings key={rating.data.rows.length} rating={rating.data} />
            ) : hasSeating ? (
              <Seating state={state} />
            ) : (
              <p className="text-muted">{t('screen.nothingYet')}</p>
            )}
          </div>
        </div>
      )}
    </LoadingTemplate>
  );
}
