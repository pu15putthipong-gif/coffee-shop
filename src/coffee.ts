
export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  type: CoffeeType
  price: number
  available: boolean
}

export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', type: 'hot', price: 50, available: true },
  { id: 2, name: 'Latte', type: 'iced', price: 65, available: true },
  { id: 3, name: 'Mocha', type: 'frappe', price: 70, available: false },
  { id: 4, name: 'Americano', type: 'iced', price: 55, available: true },
  { id: 5, name: 'Cappuccino', type: 'hot', price: 60, available: true }
]

