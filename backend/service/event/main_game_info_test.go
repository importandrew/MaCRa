package event

import (
	"errors"
	"fmt"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"

	"github.com/importandrew/MaCRa/models"
)

func TestGameFound(t *testing.T) {
	dbErr := errors.New("database error")

	testData := map[string]struct {
		err           error
		expectedFound bool
		expectedErr   error
	}{
		"found":              {err: nil, expectedFound: true},
		"not found":          {err: models.ErrGameNotFound},
		"wrapped not found":  {err: fmt.Errorf("get current game: %w", models.ErrGameNotFound)},
		"other error passed": {err: dbErr, expectedErr: dbErr},
	}

	for name, testCase := range testData {
		t.Run(name, func(t *testing.T) {
			found, err := gameFound(testCase.err)

			assert.Equal(t, testCase.expectedFound, found)
			assert.ErrorIs(t, err, testCase.expectedErr)
		})
	}
}

func TestTournamentNoGame(t *testing.T) {
	now := time.Now()
	player := []models.EventRole{models.EventPlayer}
	referee := []models.EventRole{models.EventReferee}
	finishedTour := &models.Tour{Number: 2, Status: models.TourFinished}
	liveTour := &models.Tour{Number: 1, Status: models.TourLive}
	publishedTour := &models.Tour{Number: 1, Status: models.TourPublished}
	draftTour := &models.Tour{Number: 1, Status: models.TourDraft}
	liveSeat := func(sitter *models.Player, status models.GameStatus) models.TourState {
		return models.TourState{
			Current: liveTour,
			Tables: []models.TourTable{{
				Table: 1, GameID: 77, Status: status,
				Seats: []models.Seat{{UserID: 5, Sitter: sitter}, {UserID: 6}},
			}},
		}
	}

	testData := map[string]struct {
		event        models.Event
		roles        []models.EventRole
		state        models.TourState
		participants []models.TournamentParticipant
		reason       string
		sitter       string
		gameID       int
	}{
		"finished tournament": {
			event: models.Event{Type: models.EventTournament, FinishedAt: &now}, roles: player,
			reason: models.NoGameFinished,
		},
		"not a player": {
			event: models.Event{Type: models.EventTournament}, roles: referee,
			reason: models.NoGameNotPlayer,
		},
		"withdrawn": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			participants: []models.TournamentParticipant{{UserID: 5, Withdrawn: true}},
			reason:       models.NoGameWithdrawn,
		},
		"no tour yet": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			reason: models.NoGameWaiting,
		},
		"drafted seating": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state:  models.TourState{Current: draftTour},
			reason: models.NoGameWaiting,
		},
		"between tours": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state:  models.TourState{Current: finishedTour, Next: 3},
			reason: models.NoGameBetweenTours,
		},
		"all tours played": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state:  models.TourState{Current: finishedTour, Next: 0},
			reason: models.NoGameAllTours,
		},
		"replaced by a substitute": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state:  liveSeat(&models.Player{ID: 9, Name: "Sub One"}, models.GameLive),
			reason: models.NoGameReplaced, sitter: "Sub One", gameID: 77,
		},
		"own game ended in the live tour": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state:  liveSeat(nil, models.GameEnded),
			reason: models.NoGameTourGameOver, gameID: 77,
		},
		"own game in a published tour is the current game": {
			event: models.Event{Type: models.EventTournament}, roles: player,
			state: models.TourState{Current: publishedTour, Tables: []models.TourTable{{
				GameID: 77, Status: models.GameCreated, Seats: []models.Seat{{UserID: 5}},
			}}},
			reason: models.NoGameWaiting,
		},
	}

	for name, testCase := range testData {
		t.Run(name, func(t *testing.T) {
			reason, sitter, gameID := tournamentNoGame(testCase.event, testCase.roles, testCase.state, testCase.participants, 5)
			assert.Equal(t, testCase.reason, reason)
			assert.Equal(t, testCase.sitter, sitter)
			assert.Equal(t, testCase.gameID, gameID)
		})
	}
}
