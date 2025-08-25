class TicTacToeGame {
  constructor() {
    this.board = Array(9).fill(null)
    this.currentPlayer = 'X'
    this.winner = null
    this.isDraw = false
    this.isGameOver = false
  }

  makeMove(position) {
    // Validate move
    if (position < 0 || position > 8) {
      throw new Error('Invalid position')
    }
    
    if (this.board[position] !== null) {
      throw new Error('Position already occupied')
    }

    if (this.isGameOver) {
      throw new Error('Game is already over')
    }

    // Make the move
    this.board[position] = this.currentPlayer
    
    // Check for winner
    this.winner = this.checkWinner()
    if (this.winner) {
      this.isGameOver = true
      return
    }

    // Check for draw
    if (this.board.every(cell => cell !== null)) {
      this.isDraw = true
      this.isGameOver = true
      return
    }

    // Switch player
    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X'
  }

  checkWinner() {
    const winningCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns  
      [0, 4, 8], [2, 4, 6] // diagonals
    ]

    for (const [a, b, c] of winningCombinations) {
      if (this.board[a] && 
          this.board[a] === this.board[b] && 
          this.board[a] === this.board[c]) {
        return this.board[a]
      }
    }

    return null
  }

  reset() {
    this.board = Array(9).fill(null)
    this.currentPlayer = 'X'
    this.winner = null
    this.isDraw = false
    this.isGameOver = false
  }

  getState() {
    return {
      board: this.board,
      currentPlayer: this.currentPlayer,
      winner: this.winner,
      isDraw: this.isDraw,
      isGameOver: this.isGameOver
    }
  }
}

// In-memory storage for games
const games = new Map()

export { TicTacToeGame, games }