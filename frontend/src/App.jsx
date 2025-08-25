import { useGame } from './hooks/useGame'
import Board from './components/Board'
import GameInfo from './components/GameInfo'
import './App.css'

function App() {
  const { 
    gameState, 
    loading, 
    error, 
    makeMove, 
    resetGame, 
    createNewGame 
  } = useGame()

  const handleSquareClick = (position) => {
    if (gameState.board[position] || gameState.isGameOver || loading) {
      return
    }
    makeMove(position)
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Tic-Tac-Toe</h1>
      </div>
      <div className="game">
        <div className="game-board">
          <Board
            board={gameState.board}
            onSquareClick={handleSquareClick}
            winner={gameState.winner}
          />
        </div>
        <GameInfo
          currentPlayer={gameState.currentPlayer}
          winner={gameState.winner}
          isDraw={gameState.isDraw}
          isGameOver={gameState.isGameOver}
          onReset={resetGame}
          onNewGame={createNewGame}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  )
}

export default App
