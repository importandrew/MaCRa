package event

import (
	"context"
	"errors"
	"fmt"
	"slices"

	"github.com/importandrew/MaCRa/models"
)

func (s *Service) MainGameInfo(ctx context.Context, eventID, userID int) (models.MainGameInfo, error) {
	_, err := s.gameService.LastGameID(ctx, userID, eventID)
	hasLast, err := gameFound(err)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("last game: %w", err)
	}

	// A published tour's game counts: the player sees their table.
	_, err = s.gameService.SeatedGameID(ctx, userID, eventID)
	hasCurrent, err := gameFound(err)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("current game: %w", err)
	}

	info := models.MainGameInfo{HasLast: hasLast, HasCurrent: hasCurrent}
	if hasCurrent {
		return info, nil
	}
	event, err := s.repo.Get(ctx, eventID)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("event: %w", err)
	}
	if event.Type != models.EventTournament {
		return info, nil
	}
	roles, err := s.repo.GetMemberRoles(ctx, eventID, userID)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("member roles: %w", err)
	}
	state, err := s.repo.TourState(ctx, eventID)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("tour state: %w", err)
	}
	participants, err := s.repo.ListParticipants(ctx, eventID)
	if err != nil {
		return models.MainGameInfo{}, fmt.Errorf("participants: %w", err)
	}
	info.NoGame, info.Sitter, info.GameID = tournamentNoGame(event, roles, state, participants.Participants, userID)
	return info, nil
}

// tournamentNoGame returns why a player has no current game in a tournament:
// the NoGame* value, the substitute sitting at their seat (NoGameReplaced)
// and their game in the current tour (NoGameReplaced, NoGameTourGameOver).
func tournamentNoGame(
	event models.Event,
	roles []models.EventRole,
	state models.TourState,
	participants []models.TournamentParticipant,
	userID int,
) (string, string, int) {
	if event.FinishedAt != nil {
		return models.NoGameFinished, "", 0
	}
	if !slices.Contains(roles, models.EventPlayer) {
		return models.NoGameNotPlayer, "", 0
	}
	if withdrawn(participants, userID) {
		return models.NoGameWithdrawn, "", 0
	}
	return noGameForTour(state, userID)
}

// withdrawn reports whether the player withdrew from the tournament.
func withdrawn(participants []models.TournamentParticipant, userID int) bool {
	for _, p := range participants {
		if p.UserID == userID && p.Withdrawn {
			return true
		}
	}
	return false
}

// noGameForTour returns the reason a player has no current game by the
// tournament's current tour: waiting for a seating, between tours, or the
// player's seat in the current tour (replaced, own game ended).
func noGameForTour(state models.TourState, userID int) (string, string, int) {
	tour := state.Current
	if tour == nil || tour.Status == models.TourDraft {
		return models.NoGameWaiting, "", 0
	}
	if tour.Status == models.TourFinished {
		if state.Next > 0 {
			return models.NoGameBetweenTours, "", 0
		}
		return models.NoGameAllTours, "", 0
	}
	reason, sitter, gameID, found := seatNoGame(state.Tables, userID)
	if !found || reason == "" {
		return models.NoGameWaiting, "", 0
	}
	return reason, sitter, gameID
}

// seatNoGame describes the player's seat in the tour's tables: a substitute
// sitting there (NoGameReplaced) or their ended game (NoGameTourGameOver).
// found is false when the player has no seat in the tour.
func seatNoGame(tables []models.TourTable, userID int) (string, string, int, bool) {
	for _, table := range tables {
		for _, seat := range table.Seats {
			if seat.UserID != userID {
				continue
			}
			if seat.Sitter != nil && seat.Sitter.ID != userID {
				return models.NoGameReplaced, seat.Sitter.Name, table.GameID, true
			}
			if table.Status == models.GameEnded {
				return models.NoGameTourGameOver, "", table.GameID, true
			}
			return "", "", 0, true
		}
	}
	return "", "", 0, false
}

// gameFound turns the error of a game lookup into whether the game exists:
// models.ErrGameNotFound means it doesn't, any other error is passed on.
func gameFound(err error) (bool, error) {
	switch {
	case err == nil:
		return true, nil
	case errors.Is(err, models.ErrGameNotFound):
		return false, nil
	default:
		return false, err
	}
}
