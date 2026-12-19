package event

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"

	"github.com/importandrew/MaCRa/models"
)

// Finish marks the event finished. It returns models.ErrEventAlreadyFinished
// if it already is, and models.ErrEventHasOngoingGames if a game in it is
// live. A tournament can't be finished while a tour is published or live
// (models.ErrTourOpen): finish or abort it first. A drafted seating (seen by
// the staff only) is dropped.
//
// The event row is locked FOR UPDATE before the live games are checked. Game
// creation and the undo that revives an ended game lock the same row FOR
// SHARE, so a game can't become live while the event is being finished.
func (r *Repo) Finish(ctx context.Context, eventID int) error {
	return r.InTx(ctx, func(tx *Repo) error {
		rows, err := tx.db.Query(ctx, `SELECT type, finished_at FROM events WHERE id = $1 FOR UPDATE`, eventID)
		if err != nil {
			return fmt.Errorf("lock event: %w", err)
		}
		type eventRow struct {
			Type       models.EventType `db:"type"`
			FinishedAt *time.Time       `db:"finished_at"`
		}
		event, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[eventRow])
		switch {
		case errors.Is(err, pgx.ErrNoRows):
			return models.ErrEventNotFound
		case err != nil:
			return fmt.Errorf("lock event: %w", err)
		case event.FinishedAt != nil:
			return models.ErrEventAlreadyFinished
		}

		if event.Type == models.EventTournament {
			if err := tx.closeToursForFinish(ctx, eventID); err != nil {
				return err
			}
		}

		rows, err = tx.db.Query(ctx, `
			SELECT EXISTS (SELECT 1 FROM games WHERE event_id = $1 AND status = $2)`,
			eventID, models.GameLive,
		)
		if err != nil {
			return fmt.Errorf("check live games: %w", err)
		}
		hasLive, err := pgx.CollectOneRow(rows, pgx.RowTo[bool])
		if err != nil {
			return fmt.Errorf("check live games: %w", err)
		}
		if hasLive {
			return models.ErrEventHasOngoingGames
		}

		if _, err := tx.db.Exec(ctx, `UPDATE events SET finished_at = $1 WHERE id = $2`,
			time.Now().UTC(), eventID); err != nil {
			return fmt.Errorf("finish event: %w", err)
		}

		return nil
	})
}

// closeToursForFinish drops the tournament's drafted seating and refuses to
// finish while a tour is published or live (models.ErrTourOpen). Call it on
// a Repo from InTx, after the event row is locked.
func (r *Repo) closeToursForFinish(ctx context.Context, eventID int) error {
	rows, err := r.db.Query(ctx, `
		SELECT EXISTS (SELECT 1 FROM tours
			WHERE event_id = $1 AND status IN ($2, $3))`,
		eventID, models.TourPublished, models.TourLive)
	if err != nil {
		return fmt.Errorf("check open tours: %w", err)
	}
	open, err := pgx.CollectOneRow(rows, pgx.RowTo[bool])
	if err != nil {
		return fmt.Errorf("check open tours: %w", err)
	}
	if open {
		return models.ErrTourOpen
	}
	// A draft is seen by the staff only; its games go with it (ON DELETE
	// CASCADE).
	if _, err := r.db.Exec(ctx, `
		DELETE FROM tours WHERE event_id = $1 AND status = $2`,
		eventID, models.TourDraft); err != nil {
		return fmt.Errorf("drop draft: %w", err)
	}
	return nil
}
