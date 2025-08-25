import Square from './Square'
import './Board.css'

function Board({ board, onSquareClick, winner }) {
  const renderSquare = (i) => {
    const isWinning = winner && isWinningSquare(i, board, winner)
    return (
      <Square
        key={i}
        value={board[i]}
        onClick={() => onSquareClick(i)}
        isWinning={isWinning}
      />
    )
  }

  return (
    <div className="board">
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  )
}

// Helper function to determine if a square is part of winning combination
function isWinningSquare(index, board, winner) {
  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ]

  return winningCombinations.some(combination => {
    const [a, b, c] = combination
    return board[a] === winner && 
           board[b] === winner && 
           board[c] === winner &&
           combination.includes(index)
  })
}

export default Board