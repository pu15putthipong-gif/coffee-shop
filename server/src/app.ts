import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const coffees: Coffee[] = [
  {
    id: 1,
    name: 'Espresso',
    price: 50,
    type: 'hot',
    description: 'Rich, concentrated coffee',
    available: true,
  },
  {
    id: 2,
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'Espresso with chilled milk',
    available: true,
  },
  {
    id: 3,
    name: 'Mocha Frappe',
    price: 75,
    type: 'frappe',
    description: 'Blended coffee with chocolate',
    available: true,
  },
]

let nextId = 4

export const app = new Hono()
  .get('/', (c) => c.json({ message: 'Coffee Shop API is running' }))
  .get('/api/coffees', (c) => c.json(coffees))
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.json(coffee)
  })
  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()

    if (
      typeof body.name !== 'string' ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      !['hot', 'iced', 'frappe'].includes(body.type ?? '')
    ) {
      return c.json({ error: 'name, numeric price, and valid type are required' }, 400)
    }

    const newCoffee: Coffee = {
      id: nextId++,
      name: body.name,
      price: body.price,
      type: body.type as CoffeeType,
      description: body.description ?? '',
      available: body.available ?? true,
    }

    coffees.push(newCoffee)
    return c.json(newCoffee, 201)
  })
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    const body = await c.req.json<Partial<Coffee>>()

    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available

    return c.json(coffee)
  })
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)

    if (index === -1) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app
