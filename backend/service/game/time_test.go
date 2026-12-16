package game

import (
	"context"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"
	"github.com/stretchr/testify/require"

	"github.com/importandrew/MaCRa/models"
)

// drawsAt returns draw entries, one per time, hand by hand.
func drawsAt(times ...time.Time) []models.RoundLog {
	logs := make([]models.RoundLog, 0, len(times))
	for i, at := range times {
		logs = append(logs, models.RoundLog{ID: i + 1, Round: i + 1, EventSequence: 1, Outcome: models.Draw, CreatedAt: at})
	}
	return logs
}

// repeatTime returns n copies of t, for hand times.
func repeatTime(t time.Time, n int) []time.Time {
	times := make([]time.Time, n)
	for i := range times {
		times[i] = t
	}
	return times
}

func TestLoad_timeUp(t *testing.T) {
	endsAt := time.Now().Add(-time.Hour)
	before, after := endsAt.Add(-time.Minute), endsAt.Add(time.Minute)

	testData := map[string]struct {
		rule       string
		extraHands int
		logs       []models.RoundLog
		status     models.GameStatus
		lastHand   int
		stopped    bool
		// applied is how many log entries the game counts.
		applied int
	}{
		"hand in progress finished after the time": {
			rule: models.TimeUpFinishHand, logs: drawsAt(before, before, after),
			status: models.GameEnded, lastHand: 3, applied: 3,
		},
		"hand in progress still to play": {
			rule: models.TimeUpFinishHand, logs: drawsAt(before, before),
			status: models.GameLive, lastHand: 3, applied: 2,
		},
		"entries after the last hand don't count": {
			rule: models.TimeUpFinishHand, logs: drawsAt(before, after, after),
			status: models.GameEnded, lastHand: 2, applied: 2,
		},
		"one more hand": {
			rule: models.TimeUpExtraHands, extraHands: 1, logs: drawsAt(before, before, after),
			status: models.GameLive, lastHand: 4, applied: 3,
		},
		"one more hand played": {
			rule: models.TimeUpExtraHands, extraHands: 1, logs: drawsAt(before, before, after, after),
			status: models.GameEnded, lastHand: 4, applied: 4,
		},
		"the game ends at once": {
			rule: models.TimeUpStopNow, logs: drawsAt(before, before),
			status: models.GameEnded, lastHand: 16, stopped: true, applied: 2,
		},
		"the game ends at once: an entry after the time doesn't count": {
			rule: models.TimeUpStopNow, logs: drawsAt(before, after),
			status: models.GameEnded, lastHand: 16, stopped: true, applied: 1,
		},
	}

	for name, testCase := range testData {
		t.Run(name, func(t *testing.T) {
			repo := NewMockGameRepo(t)
			expectLoadGame(repo, 100, testCase.logs)
			repo.EXPECT().TimeLimit(mock.Anything, 100).Return(&models.GameTimeLimit{
				EndsAt: endsAt, TimeUp: testCase.rule, ExtraHands: testCase.extraHands,
			}, nil)

			game, logs, err := NewService(repo, NewMockPlayerRepo(t)).load(context.Background(), 100)

			require.NoError(t, err)
			assert.Equal(t, testCase.status, game.Status())
			assert.Equal(t, testCase.lastHand, game.LastHand())
			assert.Equal(t, testCase.stopped, game.StoppedAtTime())
			assert.Len(t, logs, testCase.applied)
			assert.Equal(t, testCase.applied, game.LogSize())
		})
	}
}

func TestLoad_beforeTheTimeIsUp(t *testing.T) {
	repo := NewMockGameRepo(t)
	expectLoadGame(repo, 100, drawsAt(time.Now().Add(-time.Minute)))
	repo.EXPECT().TimeLimit(mock.Anything, 100).Return(&models.GameTimeLimit{
		EndsAt: time.Now().Add(time.Hour), TimeUp: models.TimeUpStopNow,
	}, nil)

	game, _, err := NewService(repo, NewMockPlayerRepo(t)).load(context.Background(), 100)

	require.NoError(t, err)
	assert.Equal(t, models.GameLive, game.Status())
	assert.Equal(t, 16, game.LastHand())
	assert.Nil(t, gameTimer(game, nil))
}

func TestGameTimer(t *testing.T) {
	endsAt := time.Now().Add(time.Hour)
	for name, testCase := range map[string]struct {
		rule       string
		extraHands int
		logs       []time.Time
		wantLast   int
	}{
		"finish hand: the hand in progress": {
			rule: models.TimeUpFinishHand, logs: []time.Time{time.Now().Add(-time.Minute), time.Now().Add(-time.Minute)}, wantLast: 3,
		},
		"extra hands: the hand in progress and one more": {
			rule: models.TimeUpExtraHands, extraHands: 1, logs: []time.Time{time.Now().Add(-time.Minute)}, wantLast: 3,
		},
		"extra hands: never beyond the game's hands": {
			rule: models.TimeUpExtraHands, extraHands: 3,
			// 14 hands played: the next is 15, plus 3 is 18, capped at 16.
			logs: repeatTime(time.Now().Add(-time.Minute), 14), wantLast: 16,
		},
		"stop now: no last hand": {
			rule: models.TimeUpStopNow, logs: []time.Time{time.Now().Add(-time.Minute)}, wantLast: 0,
		},
	} {
		t.Run(name, func(t *testing.T) {
			repo := NewMockGameRepo(t)
			expectLoadGame(repo, 100, drawsAt(testCase.logs...))
			limit := &models.GameTimeLimit{EndsAt: endsAt, TimeUp: testCase.rule, ExtraHands: testCase.extraHands}
			repo.EXPECT().TimeLimit(mock.Anything, 100).Return(limit, nil)

			game, _, err := NewService(repo, NewMockPlayerRepo(t)).load(context.Background(), 100)
			require.NoError(t, err)
			timer := gameTimer(game, limit)
			require.NotNil(t, timer)
			assert.WithinDuration(t, time.Now(), timer.Now, time.Second, "the server's time")
			assert.Equal(t, testCase.wantLast, timer.LastHand)
			assert.False(t, timer.Stopped)
		})
	}
}
