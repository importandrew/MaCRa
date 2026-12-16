package game

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"

	"github.com/importandrew/MaCRa/models"
)

func TestFinish(t *testing.T) {
	testData := map[string]struct {
		gameID      int
		mockSetup   func(*MockGameRepo, int)
		expectedErr assert.ErrorAssertionFunc
	}{
		"ok": {
			gameID: 100,
			mockSetup: func(m *MockGameRepo, gameID int) {
				expectLiveGame(m, gameID, nil)
				m.EXPECT().Finalize(mock.Anything, mock.AnythingOfType("models.FinalGameData")).Return(nil)
			},
			expectedErr: assert.NoError,
		},
		"repo finalize error": {
			gameID: 100,
			mockSetup: func(m *MockGameRepo, gameID int) {
				expectLiveGame(m, gameID, nil)
				m.EXPECT().Finalize(mock.Anything, mock.AnythingOfType("models.FinalGameData")).Return(errors.New("database error"))
			},
			expectedErr: assert.Error,
		},
		"game not live": {
			gameID: 999,
			mockSetup: func(m *MockGameRepo, gameID int) {
				m.EXPECT().Status(mock.Anything, gameID).Return(models.GameEnded, nil)
			},
			expectedErr: assert.Error,
		},
	}

	for name, testCase := range testData {
		t.Run(name, func(t *testing.T) {
			mockGameRepo := NewMockGameRepo(t)
			mockGameRepo.EXPECT().TimeLimit(mock.Anything, mock.Anything).Return(nil, nil).Maybe()
			mockPlayerRepo := NewMockPlayerRepo(t)
			service := NewService(mockGameRepo, mockPlayerRepo)

			testCase.mockSetup(mockGameRepo, testCase.gameID)

			err := service.Finish(context.Background(), testCase.gameID)
			testCase.expectedErr(t, err)
		})
	}
}

func TestFinishTimedOut(t *testing.T) {
	mockGameRepo := NewMockGameRepo(t)
	endsAt := time.Now().Add(-time.Hour)
	mockGameRepo.EXPECT().TimedOutGames(mock.Anything, mock.Anything).Return([]int{100, 101, 102}, nil)
	// 100: stopped at its time in the replay: finalized.
	expectLiveGame(mockGameRepo, 100, drawsAt(endsAt.Add(-time.Minute)))
	mockGameRepo.EXPECT().TimeLimit(mock.Anything, 100).Return(&models.GameTimeLimit{
		EndsAt: endsAt, TimeUp: models.TimeUpStopNow,
	}, nil)
	mockGameRepo.EXPECT().Finalize(mock.Anything, mock.MatchedBy(func(data models.FinalGameData) bool {
		return data.GameID == 100
	})).Return(nil)
	// 101: a referee added time meanwhile: the game is left to play.
	expectLiveGame(mockGameRepo, 101, nil)
	mockGameRepo.EXPECT().TimeLimit(mock.Anything, 101).Return(&models.GameTimeLimit{
		EndsAt: time.Now().Add(time.Hour), TimeUp: models.TimeUpStopNow,
	}, nil)
	// 102: finished meanwhile: skipped.
	mockGameRepo.EXPECT().Status(mock.Anything, 102).Return(models.GameEnded, nil)

	finished, err := NewService(mockGameRepo, NewMockPlayerRepo(t)).FinishTimedOut(context.Background())

	assert.NoError(t, err)
	assert.Equal(t, 1, finished)
}

func TestFinishStoppedAtTime(t *testing.T) {
	endsAt := time.Now().Add(-time.Hour)
	testData := map[string]struct {
		mockSetup func(*MockGameRepo)
	}{
		"stopped at its time: finished": {
			mockSetup: func(m *MockGameRepo) {
				expectLiveGame(m, 100, drawsAt(endsAt.Add(-time.Minute)))
				m.EXPECT().TimeLimit(mock.Anything, 100).Return(&models.GameTimeLimit{
					EndsAt: endsAt, TimeUp: models.TimeUpStopNow,
				}, nil)
				m.EXPECT().Finalize(mock.Anything, mock.MatchedBy(func(data models.FinalGameData) bool {
					return data.GameID == 100
				})).Return(nil)
			},
		},
		"time not up: nothing happens": {
			mockSetup: func(m *MockGameRepo) {
				expectLiveGame(m, 100, nil)
				m.EXPECT().TimeLimit(mock.Anything, 100).Return(&models.GameTimeLimit{
					EndsAt: time.Now().Add(time.Hour), TimeUp: models.TimeUpStopNow,
				}, nil)
			},
		},
		"finished already: nothing happens": {
			mockSetup: func(m *MockGameRepo) {
				m.EXPECT().Status(mock.Anything, 100).Return(models.GameEnded, nil)
			},
		},
	}

	for name, testCase := range testData {
		t.Run(name, func(t *testing.T) {
			mockGameRepo := NewMockGameRepo(t)
			testCase.mockSetup(mockGameRepo)

			err := NewService(mockGameRepo, NewMockPlayerRepo(t)).FinishStoppedAtTime(context.Background(), 100)

			assert.NoError(t, err)
		})
	}
}
