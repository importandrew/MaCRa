import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@heroui/react';
import { useState } from 'react';
import type { Substitute, TourTable } from '../../models/Tour';
import { useSubmitOnce } from '../../hooks/useSubmitOnce';
import { penalize, seatSitter } from '../../providers/event/tournamentApi';
import PendingButton from '../PendingButton';
import SegmentedPicker from '../SegmentedPicker';
import { showToast } from '../Toast';

// LATE_PENALTIES: the official fines for being late (MCR 2021: up to 10
// minutes −10, 11–15 minutes −20); 0 is none.
const LATE_PENALTIES = ['0', '10', '20'] as const;
type LatePenalty = (typeof LATE_PENALTIES)[number];

// WIND_KANJI: the starting seats as the table shows them.
const WIND_KANJI = { east: '東', south: '南', west: '西', north: '北' };

// SeatModal is a referee's change at a seat of a tournament table (area 8,
// "Substitutes"): the seat and who sits there from the next hand — a
// substitute, choosing what the seat's player gets for the tour (the seat's
// result as usual, or 0 / 0), or the seat's player back, with a fine for
// being late if the game is live.
export default function SeatModal({
  eventId,
  table,
  substitutes,
  onClose,
  onDone,
}: {
  eventId: number;
  // table: the table to change a seat at; null while the modal is closed.
  table: TourTable | null;
  substitutes: Substitute[];
  onClose: () => void;
  onDone: () => Promise<unknown>;
}) {
  const { t } = useTranslation();
  const { isPending, run } = useSubmitOnce();
  const [seatId, setSeatId] = useState<number | null>(null);
  // sitter: who is to sit there (a substitute's ID, or the seat's player's
  // to seat them back); null until picked.
  const [sitter, setSitter] = useState<number | null>(null);
  const [forfeit, setForfeit] = useState(false);
  const [penalty, setPenalty] = useState<LatePenalty>('0');

  const close = () => {
    setSeatId(null);
    setSitter(null);
    setForfeit(false);
    setPenalty('0');
    onClose();
  };

  const seat = table?.seats.find((s) => s.user_id === seatId) ?? null;
  const isBack = seat != null && sitter === seat.user_id;
  const seatOptions = (table?.seats ?? []).map((s) => ({
    value: String(s.user_id),
    label: t('seat.seatOption', {
      wind: WIND_KANJI[s.wind],
      number: s.substitute ? '—' : String(s.number),
      name: s.sitter ? s.sitter.name : s.name,
    }),
  }));
  const options = [
    // The player, when someone else sits there now.
    ...(seat?.sitter
      ? [
          {
            value: String(seat.user_id),
            label: t('seat.back', { name: seat.name }),
          },
        ]
      : []),
    ...substitutes
      .filter((sub) => sub.id !== seat?.sitter?.id)
      .map((sub) => ({
        value: String(sub.id),
        label:
          sub.table > 0
            ? t('seat.busy', { name: sub.name, table: sub.table })
            : sub.name,
        isDisabled: sub.table > 0,
      })),
  ];

  const save = () =>
    run(async () => {
      if (!seat || !table || sitter == null) return;
      const ok = await seatSitter(eventId, table.game_id, {
        seat: seat.user_id,
        sitter,
        forfeit: !isBack && forfeit,
        log_size: table.log_size,
      });
      if (!ok) return;
      let fineFailed = false;
      if (isBack && penalty !== '0' && table.status === 'live') {
        fineFailed = !(await penalize(
          eventId,
          table.game_id,
          seat.user_id,
          Number(penalty),
          table.log_size
        ));
      }
      // The seat change is done even if the fine wasn't entered (the error
      // toast says why); don't report the fine as done.
      showToast(
        fineFailed
          ? {
              title: t('seat.backNoFine', { name: seat.name }),
              variant: 'warning',
            }
          : {
              title: isBack
                ? t('seat.backDone', { name: seat.name })
                : t('seat.seated', { table: table.table }),
              variant: 'success',
            }
      );
      await onDone();
      close();
    });

  return (
    <Modal.Backdrop
      isOpen={table != null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <Modal.Container placement="center" scroll="inside">
        <Modal.Dialog>
          <Modal.CloseTrigger aria-label={t('common.close')} />
          <Modal.Header>
            <Modal.Heading>
              {t('seat.title', { table: table?.table ?? 0 })}
            </Modal.Heading>
          </Modal.Header>
          <Modal.Body className="flex flex-col gap-3">
            <SegmentedPicker
              label={t('seat.seatLabel')}
              orientation="vertical"
              options={seatOptions}
              selectedKey={seatId != null ? String(seatId) : null}
              onSelectionChange={(id) => {
                setSeatId(Number(id));
                setSitter(null);
                setForfeit(false);
                setPenalty('0');
              }}
            />
            {seat?.sitter && (
              <p className="text-sm">
                {t('seat.sitsNow', { name: seat.sitter.name })}
              </p>
            )}
            {seat != null && options.length === 0 && (
              <p className="text-sm text-muted">{t('seat.noSubstitutes')}</p>
            )}
            {seat != null && options.length > 0 && (
              <SegmentedPicker
                label={t('seat.who')}
                orientation="vertical"
                options={options}
                selectedKey={sitter != null ? String(sitter) : null}
                onSelectionChange={(id) => setSitter(Number(id))}
              />
            )}
            {sitter != null && !isBack && (
              <>
                <SegmentedPicker
                  label={t('seat.outcome', { name: seat?.name })}
                  options={[
                    { value: 'usual', label: t('seat.usual') },
                    { value: 'forfeit', label: t('seat.forfeit') },
                  ]}
                  selectedKey={forfeit ? 'forfeit' : 'usual'}
                  onSelectionChange={(value) => setForfeit(value === 'forfeit')}
                />
                <p className="text-sm text-muted">
                  {forfeit ? t('seat.forfeitHint') : t('seat.usualHint')}
                </p>
              </>
            )}
            {isBack && table?.status === 'live' && (
              <SegmentedPicker
                label={t('seat.latePenalty')}
                options={LATE_PENALTIES.map((value) => ({
                  value,
                  label: value === '0' ? t('seat.noPenalty') : `−${value}`,
                }))}
                selectedKey={penalty}
                onSelectionChange={setPenalty}
              />
            )}
            {seat != null && (
              <p className="text-sm text-muted">{t('seat.fromNextHand')}</p>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button slot="close" variant="tertiary">
              {t('common.cancel')}
            </Button>
            <PendingButton
              variant="primary"
              isPending={isPending}
              isDisabled={seat == null || sitter == null}
              onPress={save}
            >
              {isBack ? t('seat.backButton') : t('seat.seat')}
            </PendingButton>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
