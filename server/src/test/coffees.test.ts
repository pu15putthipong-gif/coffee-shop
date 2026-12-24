
import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

// ฟังก์ชันช่วยส่ง JSON
function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('/api/coffees', () => {
  it('GET คืนรายการกาแฟเป็น array', async () => {
    const res = await app.request('/api/coffees')

    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('สร้างและอ่านเมนูกาแฟได้', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Americano',
      price: 60,
      type: 'hot',
      description: 'กาแฟอเมริกาโน่',
    })

    expect(created.status).toBe(201)

    const coffee = await created.json()

    expect(coffee).toMatchObject({
      name: 'Americano',
      price: 60,
      type: 'hot',
      description: 'กาแฟอเมริกาโน่',
      available: true,
    })

    const found = await app.request(`/api/coffees/${coffee.id}`)

    expect(found.status).toBe(200)
    expect(await found.json()).toMatchObject({
      name: 'Americano',
    })
  })

  it('POST ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', {
      name: 'Test Coffee',
    })

    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('PATCH แก้ไข available เป็น false ได้', async () => {
    const updated = await sendJson('PATCH', '/api/coffees/1', {
      available: false,
    })

    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({
      available: false,
    })
  })

  it('GET เมนูที่ไม่มีอยู่ได้ 404', async () => {
    const res = await app.request('/api/coffees/999')

    expect(res.status).toBe(404)
    expect(await res.json()).toHaveProperty('error')
  })

  it('DELETE เมนูที่ไม่มีอยู่ได้ 404', async () => {
    const res = await app.request('/api/coffees/999', {
      method: 'DELETE',
    })

    expect(res.status).toBe(404)
  })
})
