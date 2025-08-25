import { useState, useEffect } from 'react'

const API_BASE_URL = 'http://localhost:3004/api'

export function useGame() {
  const [gameState, setGameState] = useState({
    gameId: null,
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isDraw: false,
    isGameOver: false
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const createNewGame = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`${API_BASE_URL}/game`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to create game')
      }
      
      const data = await response.json()
      setGameState(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const makeMove = async (position) => {
    if (!gameState.gameId || loading) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`${API_BASE_URL}/game/${gameState.gameId}/move`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ position })
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to make move')
      }
      
      const data = await response.json()
      setGameState(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const resetGame = async () => {
    if (!gameState.gameId || loading) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`${API_BASE_URL}/game/${gameState.gameId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to reset game')
      }
      
      const data = await response.json()
      setGameState(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Create a game on component mount
  useEffect(() => {
    createNewGame()
  }, [])

  return {
    gameState,
    loading,
    error,
    makeMove,
    resetGame,
    createNewGame
  }
}