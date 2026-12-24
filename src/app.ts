
import { initialMenu } from './coffee.ts'
import { CoffeeMenu } from './coffee-menu.ts'
import {
  findById,
  availableMenu,
  orderTotal,
  addCoffee,
  removeById,
  averagePrice,
} from './menu-functions.ts'

// ฟังก์ชันแสดงเมนู
function displayMenu(menu: typeof initialMenu): void {
  menu.forEach((coffee) => {
    const status = coffee.available ? '' : ' (หมด)'
    console.log(
      `  ${coffee.id}. ${coffee.name.padEnd(12)} ${coffee.type.padEnd(6)} ${coffee.price} บาท${status}`,
    )
  })
}

// ส่วนที่ 1: ฟังก์ชัน
console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')

let menu = initialMenu.map((coffee) => ({ ...coffee }))

console.log('เมนูที่พร้อมขาย:')
displayMenu(availableMenu(menu))

console.log('ค้นหา id 2:', findById(menu, 2)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 9:', findById(menu, 9)?.name ?? 'ไม่พบ')

try {
  console.log('ออร์เดอร์ [1, 2, 2]:', orderTotal(menu, [1, 2, 2]), 'บาท')
} catch (error) {
  console.log('ออร์เดอร์ [1, 2, 2]: ไม่สำเร็จ -', (error as Error).message)
}

try {
  console.log('ออร์เดอร์ [3]:', orderTotal(menu, [3]), 'บาท')
} catch (error) {
  console.log('ออร์เดอร์ [3]: ไม่สำเร็จ -', (error as Error).message)
}

try {
  console.log('ออร์เดอร์ [9]:', orderTotal(menu, [9]), 'บาท')
} catch (error) {
  console.log('ออร์เดอร์ [9]: ไม่สำเร็จ -', (error as Error).message)
}

const matcha = {
  id: 6,
  name: 'Matcha',
  type: 'frappe' as const,
  price: 75,
  available: true,
}

try {
  addCoffee(menu, matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch (error) {
  console.log('เพิ่ม Matcha: ไม่สำเร็จ -', (error as Error).message)
}

try {
  addCoffee(menu, matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log('เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ -', (error as Error).message)
}

console.log(
  'ลบ id 1:',
  removeById(menu, 1),
  '| ลบ id 1 ซ้ำ:',
  removeById(menu, 1),
)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
displayMenu(menu)
console.log('ราคาเฉลี่ย:', averagePrice(menu).toFixed(2), 'บาท')

// ส่วนที่ 2: คลาส CoffeeMenu
console.log('\n===== ส่วนที่ 2: คลาส CoffeeMenu =====')

const coffeeMenu = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
displayMenu(coffeeMenu.getAll().filter((coffee) => coffee.available))

console.log('เมนูแบบเย็น:')
displayMenu(coffeeMenu.getAll().filter((coffee) => coffee.type === 'iced'))

console.log('ค้นหา id 4:', coffeeMenu.find(4)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 9:', coffeeMenu.find(9)?.name ?? 'ไม่พบ')

try {
  console.log('ออร์เดอร์ [2, 4, 4]:', coffeeMenu.orderTotal([2, 4, 4]), 'บาท')
} catch (error) {
  console.log('ออร์เดอร์ [2, 4, 4]: ไม่สำเร็จ -', (error as Error).message)
}

try {
  coffeeMenu.orderTotal([3, 9])
} catch (error) {
  console.log('ออร์เดอร์ [3, 9]: ไม่สำเร็จ -', (error as Error).message)
}

try {
  coffeeMenu.add(matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch (error) {
  console.log('เพิ่ม Matcha: ไม่สำเร็จ -', (error as Error).message)
}

console.log('มี', coffeeMenu.count(), 'เมนู')

try {
  coffeeMenu.add(matcha)
} catch (error) {
  console.log('เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ -', (error as Error).message)
}

console.log(
  'ลบ id 3:',
  coffeeMenu.remove(3),
  '| ลบ id 3 ซ้ำ:',
  coffeeMenu.remove(3),
  '| เหลือ',
  coffeeMenu.count(),
  'เมนู',
)

console.log('ราคาเฉลี่ย:', coffeeMenu.averagePrice().toFixed(2), 'บาท')
console.log('initialMenu ยังมี', initialMenu.length, 'เมนู (ไม่ถูกแก้ไข)')

import { loadMenu } from './load-menu.ts'

// ส่วนที่ 3: ทดสอบการอ่านไฟล์ JSON
console.log('\n========== ส่วนที่ 3: Load Menu from JSON ==========')

const loadedMenu = await loadMenu('data/menu.json')

console.log('เมนูที่ผ่านการตรวจสอบ:', loadedMenu)

console.log(
  'เมนูราคา 50-75 บาท:',
  loadedMenu.filter(
    (item) => item.price >= 50 && item.price <= 75,
  ),
)

console.log(
  'จำนวนเมนูแต่ละประเภท:',
  loadedMenu.reduce(
    (counts, item) => {
      counts[item.type]++
      return counts
    },
    { hot: 0, iced: 0, frappe: 0 },
  ),
)
