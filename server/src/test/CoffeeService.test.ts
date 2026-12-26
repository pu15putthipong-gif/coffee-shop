
import { describe, it, expect } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'

describe('CoffeeService (in-memory)', () => {
  it('รับข้อมูลเริ่มต้นผ่าน constructor และกำหนด id อัตโนมัติ', async () => {
    const service = new CoffeeService([
      {
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'Coffee',
        available: true,
      },
    ])

    expect(await service.findAll()).toEqual([
      {
        id: 1,
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'Coffee',
        available: true,
      },
    ])
  })

  it('create แล้ว findById เจอ', async () => {
    const service = new CoffeeService()

    const coffee = await service.create({
      name: 'Latte',
      price: 60,
      type: 'iced',
      description: 'Milk coffee',
      available: true,
    })

    expect(await service.findById(coffee.id)).toEqual(coffee)
  })

  it('update เปลี่ยนเฉพาะฟิลด์ที่ส่งมา', async () => {
    const service = new CoffeeService([
      {
        name: 'Espresso',
        price: 50,
        type: 'hot',
        description: 'Coffee',
        available: true,
      },
    ])

    expect(await service.update(1, { available: false }))
      .toMatchObject({
        name: 'Espresso',
        available: false,
      })
  })

  it('update คืน undefined เมื่อไม่พบข้อมูล', async () => {
    const service = new CoffeeService()

    expect(await service.update(99, { name: 'Test' }))
      .toBeUndefined()
  })

  it('remove คืน true เมื่อลบได้ และ false เมื่อไม่พบ', async () => {
    const service = new CoffeeService([
      {
        name: 'Mocha',
        price: 75,
        type: 'frappe',
        description: 'Chocolate coffee',
        available: true,
      },
    ])

    expect(await service.remove(1)).toBe(true)
    expect(await service.remove(1)).toBe(false)
  })
})
