import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import type { GameTimer } from '../models/GameTimer';
import { formatLeft } from '../utils/time-left';

// HAND_WINDS: the round wind of hands 1–4, 5–8, 9–12, 13–16.
const HAND_WINDS = ['東', '南', '西', '北'];

// handKanji names a hand as the table does, e.g. hand 6 → 南2.
function handKanji(hand: number): string {
  return `${HAND_WINDS[Math.floor((hand - 1) / 4) % 4]}${((hand - 1) % 4) + 1}`;
}

// TourTimer is a tournament game's countdown on its table and view. It is
// the one thing on a table screen that changes by itself (area 8): it ticks
// every second. The time left comes from the server (its now and ends_at),
// so a device clock that is off doesn't change the countdown; it then ticks
// with performance.now(), which the device's clock changes don't affect
// either. Once the time is up it says what's left to play: the last hand from
// the timer (sent even before the signal), or just that the time is up. Give
// it the key [timer.ends_at, timer.now] so a fresh server snapshot re-anchors
// the countdown.
export default function TourTimer({ timer }: { timer: GameTimer }) {
  const { t } = useTranslation();
  const [anchor] = useState(() => ({
    left: Math.max(
      0,
      new Date(timer.ends_at).getTime() - new Date(timer.now).getTime()
    ),
    at: performance.now(),
  }));
  const [now, setNow] = useState(() => performance.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(performance.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = anchor.left - (now - anchor.at);
  if (left > 0) {
    return (
      <p className="text-lg tabular-nums" aria-label={t('timer.left')}>
        {formatLeft(left)}
      </p>
    );
  }

  return (
    <p className="text-center text-sm font-medium text-danger">
      {timer.last_hand
        ? t('timer.lastHand', { hand: handKanji(timer.last_hand) })
        : t('timer.up')}
    </p>
  );
}
