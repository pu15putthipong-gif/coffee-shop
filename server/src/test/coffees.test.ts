
import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

// ส่ง Request เข้า app โดยตรง ไม่ต้องเปิด server จริง
function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('GET /api/hello', () => {
  it('ตอบข้อความทักทาย', async () => {
    const res = await app.request('/api/hello')
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({
      message: 'Hello Coffee Shop API',
    })
  })
})

describe('/api/coffees', () => {
  it('GET คืนรายการกาแฟเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)

    const coffees = await res.json()
    expect(Array.isArray(coffees)).toBe(true)
    expect(coffees.length).toBeGreaterThan(0)
  })

  it('สร้าง อ่าน แก้ไข และลบกาแฟได้', async () => {
    // POST เพิ่มกาแฟ
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Mocha Test',
      price: 70,
      description: 'กาแฟมอคค่าทดสอบ',
    })

    expect(created.status).toBe(201)

    const coffee = await created.json()
    expect(coffee).toMatchObject({
      name: 'Mocha Test',
      price: 70,
    })

    // GET อ่านกาแฟตาม ID
    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)
    expect(await found.json()).toMatchObject({
      name: 'Mocha Test',
    })

    // PATCH แก้ไขราคา
    const updated = await sendJson(
      'PATCH',
      `/api/coffees/${coffee.id}`,
      { price: 80 }
    )

    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({
      name: 'Mocha Test',
      price: 80,
    })

    // DELETE ลบกาแฟ
    const deleted = await app.request(
      `/api/coffees/${coffee.id}`,
      { method: 'DELETE' }
    )

    expect(deleted.status).toBe(204)

    // GET ตรวจสอบว่าลบแล้ว
    const missing = await app.request(`/api/coffees/${coffee.id}`)
    expect(missing.status).toBe(404)
  })

  it('POST ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', {
      name: 'Mocha',
    })

    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('GET กาแฟที่ไม่มีอยู่ได้ 404', async () => {
    const res = await app.request('/api/coffees/999')
    expect(res.status).toBe(404)
  })

  it('PATCH และ DELETE กาแฟที่ไม่มีอยู่ได้ 404', async () => {
    const updated = await sendJson(
      'PATCH',
      '/api/coffees/999',
      { name: 'Test' }
    )

    expect(updated.status).toBe(404)

    const deleted = await app.request(
      '/api/coffees/999',
      { method: 'DELETE' }
    )

    expect(deleted.status).toBe(404)
  })
})
