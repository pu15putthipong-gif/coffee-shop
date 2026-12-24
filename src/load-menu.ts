
import { readFile } from 'node:fs/promises'
import type { Coffee } from './coffee.ts'

export function isCoffee(value: unknown): value is Coffee {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const coffee = value as Record<string, unknown>

  return (
    typeof coffee.id === 'number' &&
    typeof coffee.name === 'string' &&
    (coffee.type === 'hot' ||
      coffee.type === 'iced' ||
      coffee.type === 'frappe') &&
    typeof coffee.price === 'number' &&
    typeof coffee.available === 'boolean'
  )
}

export async function loadMenu(path: string): Promise<Coffee[]> {
  const content = await readFile(path, 'utf-8')
  const data: unknown = JSON.parse(content)

  if (!Array.isArray(data)) {
    throw new Error('ข้อมูลเมนูต้องอยู่ในรูปแบบ Array')
  }

  const menu: Coffee[] = []

  data.forEach((item: unknown, index: number) => {
    if (isCoffee(item)) {
      menu.push(item)
    } else {
      console.warn(`คำเตือน: ข้อมูลเมนูลำดับที่ ${index + 1} ไม่ถูกต้อง`)
    }
  })

  return menu
}
