import './GameInfo.css'

function GameInfo({ 
  currentPlayer, 
  winner, 
  isDraw, 
  isGameOver, 
  onReset, 
  onNewGame,
  loading,
  error 
}) {
  const getStatusMessage = () => {
    if (error) {
      return `Error: ${error}`
    }
    
    if (loading) {
      return 'Loading...'
    }
    
    if (winner) {
      return `Winner: ${winner}! 🎉`
    }
    
    if (isDraw) {
      return "It's a draw! 🤝"
    }
    
    return `Next player: ${currentPlayer}`
  }

  return (
    <div className="game-info">
      <div className="status">{getStatusMessage()}</div>
      <div className="game-controls">
        {isGameOver && (
          <button 
            className="button reset-button" 
            onClick={onReset}
            disabled={loading}
          >
            Play Again
          </button>
        )}
        <button 
          className="button new-game-button" 
          onClick={onNewGame}
          disabled={loading}
        >
          New Game
        </button>
      </div>
    </div>
  )
}

export default GameInfo