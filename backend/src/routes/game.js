import { Hono } from 'hono'
import { TicTacToeGame, games } from '../models/game.js'

const gameRoutes = new Hono()

// Create a new game
gameRoutes.post('/game', (c) => {
  const gameId = Date.now().toString()
  const game = new TicTacToeGame()
  games.set(gameId, game)
  
  return c.json({
    gameId,
    ...game.getState()
  })
})

// Get game state
gameRoutes.get('/game/:id', (c) => {
  const gameId = c.req.param('id')
  const game = games.get(gameId)
  
  if (!game) {
    return c.json({ error: 'Game not found' }, 404)
  }
  
  return c.json({
    gameId,
    ...game.getState()
  })
})

// Make a move
gameRoutes.put('/game/:id/move', async (c) => {
  const gameId = c.req.param('id')
  const game = games.get(gameId)
  
  if (!game) {
    return c.json({ error: 'Game not found' }, 404)
  }
  
  try {
    const { position } = await c.req.json()
    
    if (typeof position !== 'number') {
      return c.json({ error: 'Position must be a number' }, 400)
    }
    
    game.makeMove(position)
    
    return c.json({
      gameId,
      ...game.getState()
    })
  } catch (error) {
    return c.json({ error: error.message }, 400)
  }
})

// Reset game
gameRoutes.delete('/game/:id', (c) => {
  const gameId = c.req.param('id')
  const game = games.get(gameId)
  
  if (!game) {
    return c.json({ error: 'Game not found' }, 404)
  }
  
  game.reset()
  
  return c.json({
    gameId,
    ...game.getState()
  })
})

export default gameRoutes