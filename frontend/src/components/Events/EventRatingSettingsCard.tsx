import { useTranslation } from 'react-i18next';
import { Form } from '@heroui/react';
import { type FormEvent, useState } from 'react';
import type { Event } from '../../models/Event';
import {
  MAX_MIN_RATING_GAMES,
  MIN_MIN_RATING_GAMES,
} from '../../models/EventSettings';
import ValueStepper from '../ValueStepper';
import { updateEventSettings } from '../../providers/event/eventApi';
import { useSubmitOnce } from '../../hooks/useSubmitOnce';
import PendingButton from '../PendingButton';
import { showToast } from '../Toast';

// EventRatingSettingsCard is the Rating block of a regular event in Manage →
// Settings: the minimum number of ended games for a place in the rating.
export default function EventRatingSettingsCard({
  event,
  onSaved,
}: {
  event: Event;
  onSaved: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<number | null>(null);
  const minGames = draft ?? event.settings.min_rating_games;
  const { isPending, run } = useSubmitOnce();
  const isFinished = Boolean(event.finished_at);
  const isChanged = minGames !== event.settings.min_rating_games;
  const inRange =
    minGames >= MIN_MIN_RATING_GAMES && minGames <= MAX_MIN_RATING_GAMES;

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(async () => {
      // The permissions come from the event as it is now: their own block
      // may have been saved since this draft was made.
      const ok = await updateEventSettings(event.id, {
        ...event.settings,
        min_rating_games: minGames,
      });
      if (ok) {
        showToast({ title: t('eventSettings.saved'), variant: 'success' });
        await onSaved();
        setDraft(null);
      }
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-muted">{t('eventSettings.ratingHint')}</p>
        <Form
          id="event-rating-form"
          onSubmit={handleSave}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <p className="text-sm">{t('eventSettings.minRatingGames')}</p>
            {isFinished ? (
              <p>{minGames}</p>
            ) : (
              <>
                <ValueStepper
                  label={t('eventSettings.minRatingGames')}
                  value={minGames}
                  min={MIN_MIN_RATING_GAMES}
                  onChange={setDraft}
                />
                <p
                  className={`text-xs text-center ${
                    minGames > MAX_MIN_RATING_GAMES
                      ? 'text-danger'
                      : 'text-muted'
                  }`}
                >
                  {t('eventSettings.minRatingGamesRange', {
                    min: MIN_MIN_RATING_GAMES,
                    max: MAX_MIN_RATING_GAMES,
                  })}
                </p>
              </>
            )}
          </div>
        </Form>
      </div>
      {!isFinished && (
        <PendingButton
          type="submit"
          form="event-rating-form"
          variant="primary"
          isPending={isPending}
          isDisabled={!isChanged || !inRange}
          className="w-3/4 self-center"
        >
          {t('eventSettings.save')}
        </PendingButton>
      )}
    </>
  );
}
