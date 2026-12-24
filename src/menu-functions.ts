
import type { Coffee } from './coffee.ts'

// 1. ค้นหาเมนูจาก ID
export function findById(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((coffee) => coffee.id === id)
}

// 2. กรองเมนูตามประเภท
export function filterByType(menu: Coffee[], type: Coffee['type']): Coffee[] {
  return menu.filter((coffee) => coffee.type === type)
}

// 3. เรียงเมนูตามราคา
export function sortByPrice(menu: Coffee[]): Coffee[] {
  return [...menu].sort((a, b) => a.price - b.price)
}

// 4. แสดงเมนูที่พร้อมขาย
export function availableMenu(menu: Coffee[]): Coffee[] {
  return menu.filter((coffee) => coffee.available)
}

// 5. คำนวณราคารวมจาก ID
export function orderTotal(menu: Coffee[], ids: number[]): number {
  return ids.reduce((total, id) => {
    const coffee = findById(menu, id)

    if (!coffee) {
      throw new Error(`ไม่มีเมนู id ${id}`)
    }

    if (!coffee.available) {
      throw new Error(`${coffee.name} หมดชั่วคราว`)
    }

    return total + coffee.price
  }, 0)
}

// 6. เพิ่มเมนู
export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findById(menu, coffee.id)) {
    throw new Error(`id ${coffee.id} ซ้ำ`)
  }

  menu.push({ ...coffee })
}

// 7. ลบเมนูจาก ID
export function removeById(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((coffee) => coffee.id === id)

  if (index === -1) {
    return false
  }

  menu.splice(index, 1)
  return true
}

// 8. คำนวณราคาเฉลี่ย
export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) {
    return 0
  }

  const total = menu.reduce((sum, coffee) => sum + coffee.price, 0)

  return total / menu.length
}

// 9. ค้นหาตามช่วงราคา
export function listByPriceRange(
  menu: Coffee[],
  min: number,
  max: number,
): Coffee[] {
  return menu
    .filter((coffee) => coffee.price >= min && coffee.price <= max)
    .sort((a, b) => a.price - b.price)
}

// 10. นับจำนวนเมนูแต่ละประเภท
export function countByType(menu: Coffee[]): {
  hot: number
  iced: number
  frappe: number
} {
  return {
    hot: menu.filter((coffee) => coffee.type === 'hot').length,
    iced: menu.filter((coffee) => coffee.type === 'iced').length,
    frappe: menu.filter((coffee) => coffee.type === 'frappe').length,
  }
}
