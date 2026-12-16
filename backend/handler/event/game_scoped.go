package event

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/importandrew/MaCRa/handler/httperr"
	"github.com/importandrew/MaCRa/handler/reqctx"
	"github.com/importandrew/MaCRa/models"
)

type GameService interface {
	Now(ctx context.Context, playerID, eventID int) (models.GameNow, error)
	LastGameResult(ctx context.Context, playerID, eventID int) (models.GameResult, error)
	EnterRound(ctx context.Context, playerID int, outcome models.Outcome, value, winnerID, loserID, eventID int, seenLogSize int) (models.GameNow, error)
	Penalty(ctx context.Context, penaltyType models.Outcome, playerID, penalizedID, value int, forceNextRound bool, eventID int, seenLogSize int) (models.GameNow, error)
	PenaltyInGame(ctx context.Context, penaltyType models.Outcome, gameID, refereeID, penalizedID, value int, forceNextRound bool, seenLogSize int) (models.GameView, error)
	CurrentGameID(ctx context.Context, playerID, eventID int) (int, error)
	Finish(ctx context.Context, gameID int) error
	FinishStoppedAtTime(ctx context.Context, gameID int) error
	ViewLive(ctx context.Context, gameID int) (models.GameView, error)
	GameResult(ctx context.Context, gameID int) (models.GameResult, error)
	Players(ctx context.Context, gameID int) (models.GamePlayers, error)
	Logs(ctx context.Context, gameID int) (models.GameLog, error)
	HUD(ctx context.Context, gameID int, linger int) (models.GameHUD, error)
	Status(ctx context.Context, gameID int) (models.GameStatus, error)
	EventID(ctx context.Context, gameID int) (int, error)
	SeatSitter(ctx context.Context, seat models.SeatChange) error
}

func (h Handler) GameViewLive(c *gin.Context) {
	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.event.HasCapability(c.Request.Context(), eventID, userID, gameID, models.CapWatchLive); err != nil {
		httperr.Error(c, err)
		return
	}

	view, err := h.game.ViewLive(c.Request.Context(), gameID)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, view)
}

func (h Handler) GameResult(c *gin.Context) {
	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.event.HasCapability(c.Request.Context(), eventID, userID, gameID, models.CapWatchResults); err != nil {
		httperr.Error(c, err)
		return
	}

	result, err := h.game.GameResult(c.Request.Context(), gameID)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, result)
}

func (h Handler) GamePlayers(c *gin.Context) {
	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.canWatchGame(c.Request.Context(), eventID, userID, gameID); err != nil {
		httperr.Error(c, err)
		return
	}

	players, err := h.game.Players(c.Request.Context(), gameID)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, players)
}

func (h Handler) GameLogs(c *gin.Context) {
	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.canWatchGame(c.Request.Context(), eventID, userID, gameID); err != nil {
		httperr.Error(c, err)
		return
	}

	logs, err := h.game.Logs(c.Request.Context(), gameID)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, logs)
}

// canWatchGame checks that the caller may see the game: their own always,
// others' by the games reach (view_game).
func (h Handler) canWatchGame(ctx context.Context, eventID, userID, gameID int) error {
	return h.event.HasCapability(ctx, eventID, userID, gameID, models.CapViewGame)
}

func (h Handler) GameHUD(c *gin.Context) {
	var req struct {
		linger int `form:"linger"`
	}

	if err := c.ShouldBindQuery(&req); err != nil {
		httperr.InvalidRequest(c, err)
		return
	}

	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.event.HasCapability(c.Request.Context(), eventID, userID, gameID, models.CapWatchLive); err != nil {
		httperr.Error(c, err)
		return
	}

	hud, err := h.game.HUD(c.Request.Context(), gameID, req.linger)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, hud)
}

// TimeUp applies the time-up rule to a game whose time is up with "the game
// ends at once": a stopped live game is ended and its result finalized as if
// its time had been noticed by the server; any other game is left as it is
// (POST /event/:id/game/:gameId/time-up). It needs models.CapViewGame:
// whoever may open the game may ask for the time to be checked, so the game
// ends by the clock, not by a Finish.
func (h Handler) TimeUp(c *gin.Context) {
	userID := reqctx.GetUserID(c)
	eventID := reqctx.GetEventID(c)
	gameID := reqctx.GetGameID(c)

	if err := h.event.HasCapability(c.Request.Context(), eventID, userID, gameID, models.CapViewGame); err != nil {
		httperr.Error(c, err)
		return
	}

	if err := h.game.FinishStoppedAtTime(c.Request.Context(), gameID); err != nil {
		httperr.Error(c, err)
		return
	}

	c.Status(http.StatusNoContent)
}

// GameStatus is open to anyone who can open the event: the frontend needs it to
// pick the game page before it knows what the caller may watch.
func (h Handler) GameStatus(c *gin.Context) {
	gameID := reqctx.GetGameID(c)

	status, err := h.game.Status(c.Request.Context(), gameID)
	if err != nil {
		httperr.Error(c, err)
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"id":     gameID,
		"status": status,
	})
}
