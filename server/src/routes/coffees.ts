
import { Hono } from 'hono'
import {
  CoffeeService,
  type CoffeeRepository,
  type NewCoffee,
} from '../services/CoffeeService.ts'

const initialCoffees: NewCoffee[] = [
  {
    name: 'Espresso',
    price: 50,
    type: 'hot',
    description: 'Rich, concentrated coffee',
    available: true,
  },
  {
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'Espresso with chilled milk',
    available: true,
  },
  {
    name: 'Mocha Frappe',
    price: 75,
    type: 'frappe',
    description: 'Blended coffee with chocolate',
    available: true,
  },
]

const coffeeService: CoffeeRepository = new CoffeeService(initialCoffees)

export const coffeesRoute = new Hono()
  .get('/', async (c) => {
    return c.json(await coffeeService.findAll())
  })

  .get('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = await coffeeService.findById(id)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.json(coffee)
  })

  .post('/', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()

    if (
      typeof body.name !== 'string' ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      !['hot', 'iced', 'frappe'].includes(body.type ?? '')
    ) {
      return c.json({
        error: 'name, numeric price, and valid type are required',
      }, 400)
    }

    const coffee = await coffeeService.create({
      name: body.name,
      price: body.price,
      type: body.type as NewCoffee['type'],
      description: body.description ?? '',
      available: body.available ?? true,
    })

    return c.json(coffee, 201)
  })

  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.json<Partial<NewCoffee>>()
    const coffee = await coffeeService.update(id, body)

    if (!coffee) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.json(coffee)
  })

  .delete('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const removed = await coffeeService.remove(id)

    if (!removed) {
      return c.json({ error: 'Coffee not found' }, 404)
    }

    return c.body(null, 204)
  })
