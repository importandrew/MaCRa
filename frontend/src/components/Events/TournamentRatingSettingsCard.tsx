import { useTranslation } from 'react-i18next';
import { Form } from '@heroui/react';
import { type FormEvent, useState } from 'react';
import type { Event } from '../../models/Event';
import {
  TIES_CHOICES,
  type TournamentSettings,
  tiesChoice,
  withTies,
} from '../../models/TournamentSettings';
import { updateTournament } from '../../providers/event/eventApi';
import { useSubmitOnce } from '../../hooks/useSubmitOnce';
import PendingButton from '../PendingButton';
import { showToast } from '../Toast';
import { SettingRadios } from './EventSettingsCard';

// TournamentRatingSettingsCard is the Rating block of a tournament in Manage
// → Settings: what decides between players equal in TP and GP — they share
// the place, or the chosen tie-break criteria order them (then the lower
// draw number).
export default function TournamentRatingSettingsCard({
  event,
  onSaved,
}: {
  event: Event;
  onSaved: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const saved = event.tournament;
  const [draft, setDraft] = useState<TournamentSettings | null>(null);
  const settings = draft ?? saved;
  const { isPending, run } = useSubmitOnce();
  const isFinished = Boolean(event.finished_at);

  if (!saved || !settings) return null;

  const normalized = (s: TournamentSettings) =>
    JSON.stringify({
      ties: s.ties,
      tie_breakers: s.tie_breakers ?? [],
    });
  const isChanged = normalized(settings) !== normalized(saved);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(async () => {
      // The rest of the tournament settings come from the event as it is
      // now: their own block may have been saved since this draft was made.
      const ok = await updateTournament(event.id, {
        ...saved,
        ties: settings.ties,
        tie_breakers: settings.tie_breakers,
      });
      if (ok) {
        showToast({ title: t('tournament.saved'), variant: 'success' });
        await onSaved();
        setDraft(null);
      }
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <Form
          id="tournament-rating-form"
          onSubmit={handleSave}
          className="flex flex-col gap-4"
        >
          <SettingRadios
            label={t('tournament.tiesLabel')}
            options={TIES_CHOICES}
            value={tiesChoice(settings)}
            onChange={(choice) => setDraft(withTies(settings, choice))}
            isDisabled={isFinished}
            optionLabel={(option) => t(`tournament.ties.${option}`)}
          />
          {settings.ties === 'break' && (
            <p className="text-xs text-muted">{t('tournament.tiesHint')}</p>
          )}
        </Form>
      </div>
      {!isFinished && (
        <PendingButton
          type="submit"
          form="tournament-rating-form"
          variant="primary"
          isPending={isPending}
          isDisabled={!isChanged}
          className="w-3/4 self-center"
        >
          {t('tournament.save')}
        </PendingButton>
      )}
    </>
  );
}
