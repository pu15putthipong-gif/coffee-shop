
import { Hono } from 'hono'
import { coffeesRoute } from './routes/coffees.ts'

export const app = new Hono()
  .get('/api/hello', (c) => c.json({ message: 'Hello Hono server' }))
  .route('/api/coffees', coffeesRoute)

export type AppType = typeof app
