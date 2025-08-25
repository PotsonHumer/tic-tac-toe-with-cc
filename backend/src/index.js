import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import gameRoutes from './routes/game.js'

const app = new Hono()

// Enable CORS for frontend
app.use('*', cors())

// Routes
app.get('/', (c) => c.text('Tic-tac-toe API Server'))
app.route('/api', gameRoutes)

const port = 3004
console.log(`Server is running on port ${port}`)

serve({
  fetch: app.fetch,
  port
})