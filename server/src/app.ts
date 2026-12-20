
import { Hono } from 'hono'

// รูปแบบข้อมูลกาแฟ
interface Coffee {
  id: number
  name: string
  price: number
  description: string
}

// ข้อมูลกาแฟเริ่มต้น
const coffees: Coffee[] = [
  { id: 1, name: 'Americano', price: 50, description: 'กาแฟอเมริกาโน่' },
  { id: 2, name: 'Latte', price: 60, description: 'กาแฟลาเต้' },
  { id: 3, name: 'Cappuccino', price: 65, description: 'กาแฟคาปูชิโน่' },
]

let nextId = 4

// สร้าง API ด้วย Hono
export const app = new Hono()

  // ทดสอบ Server
  .get('/api/hello', (c) => {
    return c.json({ message: 'Hello Coffee Shop API' })
  })

  // อ่านรายการกาแฟทั้งหมด
  .get('/api/coffees', (c) => {
    return c.json(coffees)
  })

  // อ่านข้อมูลกาแฟตาม ID
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)

    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    }

    return c.json(coffee)
  })

  // เพิ่มเมนูกาแฟใหม่
  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()

    if (
      typeof body.name !== 'string' ||
      !body.name.trim() ||
      typeof body.price !== 'number' ||
      !Number.isFinite(body.price) ||
      body.price <= 0 ||
      typeof body.description !== 'string' ||
      !body.description.trim()
    ) {
      return c.json(
        { error: 'กรุณาส่ง name, price และ description ให้ถูกต้อง' },
        400
      )
    }

    const coffee: Coffee = {
      id: nextId++,
      name: body.name.trim(),
      price: body.price,
      description: body.description.trim(),
    }

    coffees.push(coffee)

    return c.json(coffee, 201)
  })

  // แก้ไขข้อมูลกาแฟ
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)

    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    }

    const body = await c.req.json<Partial<Coffee>>()

    if (body.name !== undefined) {
      if (typeof body.name !== 'string' || !body.name.trim()) {
        return c.json({ error: 'name ไม่ถูกต้อง' }, 400)
      }
      coffee.name = body.name.trim()
    }

    if (body.price !== undefined) {
      if (
        typeof body.price !== 'number' ||
        !Number.isFinite(body.price) ||
        body.price <= 0
      ) {
        return c.json({ error: 'price ไม่ถูกต้อง' }, 400)
      }
      coffee.price = body.price
    }

    if (body.description !== undefined) {
      if (
        typeof body.description !== 'string' ||
        !body.description.trim()
      ) {
        return c.json({ error: 'description ไม่ถูกต้อง' }, 400)
      }
      coffee.description = body.description.trim()
    }

    return c.json(coffee)
  })

  // ลบเมนูกาแฟ
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)

    if (index === -1) {
      return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    }

    coffees.splice(index, 1)

    return c.body(null, 204)
  })

// ใช้สำหรับ Hono RPC และการทดสอบ
export type AppType = typeof app
