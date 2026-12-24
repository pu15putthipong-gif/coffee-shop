
import type { Coffee } from './coffee.ts'
import { findById, orderTotal } from './menu-functions.ts'

export class CoffeeMenu {
  #items: Coffee[]

  constructor(initialMenu: Coffee[]) {
    this.#items = initialMenu.map((coffee) => ({ ...coffee }))
  }

  getAll(): Coffee[] {
    return this.#items.map((coffee) => ({ ...coffee }))
  }

  find(id: number): Coffee | undefined {
    return findById(this.#items, id)
  }

  add(coffee: Coffee): void {
    if (this.find(coffee.id)) {
      throw new Error(`มีเมนู ID ${coffee.id} อยู่แล้ว`)
    }

    this.#items.push({ ...coffee })
  }

  remove(id: number): boolean {
    const index = this.#items.findIndex((coffee) => coffee.id === id)

    if (index === -1) {
      return false
    }

    this.#items.splice(index, 1)
    return true
  }

  orderTotal(ids: number[]): number {
    return orderTotal(this.#items, ids)
  }
    count(): number {
    return this.#items.length
  }

  averagePrice(): number {
    if (this.#items.length === 0) {
      return 0
    }

    const total = this.#items.reduce(
      (sum, coffee) => sum + coffee.price,
      0,
    )

    return total / this.#items.length
  }
}
