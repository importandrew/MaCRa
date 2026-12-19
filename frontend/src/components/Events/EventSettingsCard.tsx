import { useTranslation } from 'react-i18next';
import { Form, Label, Radio, RadioGroup } from '@heroui/react';
import { type FormEvent, useState } from 'react';
import type { Event } from '../../models/Event';
import {
  ABORT_GAME_OPTIONS,
  type EventSettings,
  FINISH_GAME_OPTIONS,
  PENALTIES_OPTIONS,
  UNDO_ROUND_OPTIONS,
} from '../../models/EventSettings';
import { updateEventSettings } from '../../providers/event/eventApi';
import { useSubmitOnce } from '../../hooks/useSubmitOnce';
import PendingButton from '../PendingButton';
import { showToast } from '../Toast';

// SettingRadios is one setting: a vertical list of its options (the labels
// are too long for a SegmentedPicker on a phone).
export function SettingRadios<T extends string>({
  label,
  options,
  value,
  onChange,
  isDisabled,
  optionLabel,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
  isDisabled: boolean;
  optionLabel: (option: T) => string;
}) {
  return (
    // secondary: the grey controls HeroUI uses on a card's surface.
    <RadioGroup
      variant="secondary"
      value={value}
      onChange={(v) => onChange(v as T)}
      isDisabled={isDisabled}
    >
      <Label>{label}</Label>
      {options.map((option) => (
        <Radio key={option} value={option}>
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            {optionLabel(option)}
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}

// EventSettingsCard is the Permissions block in Manage → Settings: who may
// finish or abort a game, undo the last round and enter penalties. They can
// change at any time, except in a finished event.
export default function EventSettingsCard({
  event,
  onSaved,
}: {
  event: Event;
  onSaved: () => Promise<void>;
}) {
  const { t } = useTranslation();
  // draft holds the owner's edits; until there are any (and again after a
  // save), the form shows the event's settings.
  const [draft, setDraft] = useState<EventSettings | null>(null);
  const settings = draft ?? event.settings;
  const { isPending, run } = useSubmitOnce();
  const isFinished = Boolean(event.finished_at);
  const isTournament = event.type === 'tournament';
  const isChanged =
    settings.finish_game !== event.settings.finish_game ||
    settings.abort_game !== event.settings.abort_game ||
    settings.undo_round !== event.settings.undo_round ||
    settings.penalties !== event.settings.penalties;

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void run(async () => {
      // The other settings (min_rating_games) come from the event as it is
      // now: its own block may have been saved since this draft was made.
      const ok = await updateEventSettings(event.id, {
        ...event.settings,
        finish_game: settings.finish_game,
        abort_game: settings.abort_game,
        undo_round: settings.undo_round,
        penalties: settings.penalties,
      });
      if (ok) {
        showToast({ title: t('eventSettings.saved'), variant: 'success' });
        // The edits stay on screen until the event has reloaded with them:
        // clearing them first would show the old values for a moment.
        await onSaved();
        setDraft(null);
      }
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-muted">
          {isFinished
            ? t('eventSettings.finishedReadOnly')
            : t('eventSettings.hint')}
        </p>
        <p className="text-sm text-muted">
          {isTournament
            ? t('eventSettings.permissionsHintTournament')
            : t('eventSettings.permissionsHint')}
        </p>
        <Form
          id="event-settings-form"
          onSubmit={handleSave}
          className="flex flex-col gap-4"
        >
          {/* No one finishes or aborts a single game in a tournament:
              referees abort whole tours. */}
          {!isTournament && (
            <>
              <SettingRadios
                label={t('eventSettings.finishGame')}
                options={FINISH_GAME_OPTIONS}
                value={settings.finish_game}
                onChange={(finish_game) =>
                  setDraft({ ...settings, finish_game })
                }
                isDisabled={isFinished}
                optionLabel={(option) => t(`eventSettings.finish.${option}`)}
              />
              <SettingRadios
                label={t('eventSettings.abortGame')}
                options={ABORT_GAME_OPTIONS}
                value={settings.abort_game}
                onChange={(abort_game) => setDraft({ ...settings, abort_game })}
                isDisabled={isFinished}
                optionLabel={(option) => t(`eventSettings.abort.${option}`)}
              />
            </>
          )}
          <SettingRadios
            label={t('eventSettings.undoRound')}
            options={UNDO_ROUND_OPTIONS}
            value={settings.undo_round}
            onChange={(undo_round) => setDraft({ ...settings, undo_round })}
            isDisabled={isFinished}
            optionLabel={(option) => t(`eventSettings.undo.${option}`)}
          />
          <SettingRadios
            label={t('eventSettings.penalties')}
            options={PENALTIES_OPTIONS}
            value={settings.penalties}
            onChange={(penalties) => setDraft({ ...settings, penalties })}
            isDisabled={isFinished}
            optionLabel={(option) => t(`eventSettings.penaltiesBy.${option}`)}
          />
        </Form>
      </div>
      {!isFinished && (
        <PendingButton
          type="submit"
          form="event-settings-form"
          variant="primary"
          isPending={isPending}
          isDisabled={!isChanged}
          className="w-3/4 self-center"
        >
          {t('eventSettings.save')}
        </PendingButton>
      )}
    </>
  );
}
