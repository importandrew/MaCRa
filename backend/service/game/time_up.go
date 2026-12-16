package game

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/importandrew/MaCRa/logger"
	"github.com/importandrew/MaCRa/models"
)

// TimeUpCheckInterval is how often the server finishes the tournament games
// stopped at their tour's time.
const TimeUpCheckInterval = 15 * time.Second

// FinishStoppedAtTime finalizes a live game that has ended in the replay
// because its tour's time is up with the rule "the game ends at once"; any
// other game (not a live tournament game, or its time not up) is left as it
// is. A refresh of a stopped game applies the rule of time through it: the
// game is ended by the clock, not by anyone finishing it.
func (s *Service) FinishStoppedAtTime(ctx context.Context, gameID int) error {
	_, err := s.finishStopped(ctx, gameID)
	return err
}

// FinishTimedOut finishes the tournament games whose time is up with the
// rule "the game ends at once" (they have ended in the replay) and returns
// how many it finished. A game whose time was extended meanwhile or that was
// finished already is skipped.
func (s *Service) FinishTimedOut(ctx context.Context) (int, error) {
	gameIDs, err := s.gameRepo.TimedOutGames(ctx, time.Now().UTC())
	if err != nil {
		return 0, fmt.Errorf("timed-out games: %w", err)
	}

	finished := 0
	var errs []error
	for _, gameID := range gameIDs {
		one, err := s.finishStopped(ctx, gameID)
		switch {
		case err != nil:
			errs = append(errs, fmt.Errorf("finish game %d: %w", gameID, err))
		case one:
			finished++
		}
	}
	return finished, errors.Join(errs...)
}

// finishStopped finalizes the game if it is live and its replay has ended it
// at its tour's time (models.TimeUpStopNow); it reports whether it did.
func (s *Service) finishStopped(ctx context.Context, gameID int) (bool, error) {
	game, _, err := s.LiveGame(ctx, gameID)
	switch {
	case errors.Is(err, models.ErrGameNotLive), errors.Is(err, models.ErrGameNotFound):
		return false, nil
	case err != nil:
		return false, err
	}
	if !game.StoppedAtTime() {
		return false, nil
	}
	if err := s.finalize(ctx, gameID, game.Score(), game.Players()); err != nil {
		return false, err
	}
	return true, nil
}

// RunTimeUpChecks calls FinishTimedOut every interval until ctx is done, so
// a stopped game ends without anyone looking at it. It also catches up on
// what was missed while the server was down: each check finds every such
// game.
func (s *Service) RunTimeUpChecks(ctx context.Context, interval time.Duration) {
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		finished, err := s.FinishTimedOut(ctx)
		if err != nil {
			logger.Errorf("time-up check: %v", err)
		}
		if finished > 0 {
			logger.Infof("time-up check: %d games finished", finished)
		}

		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
		}
	}
}
