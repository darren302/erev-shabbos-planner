import { Plan, MenuItem, GroceryItem, Task, Guest } from '@/lib/data'
import { nextFridayDate } from './weeklyReset'

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

export type DuplicateOptions = {
  includeGuests: boolean
}

export function duplicatePlanForNextWeek(src: Plan, options: DuplicateOptions): Plan {
  const newShabbosDate = nextFridayDate()

  const menuItems: MenuItem[] = src.menuItems.map(item => ({
    ...item,
    id: genId(),
    ingredients: item.ingredients.map(ing => ({ ...ing, id: genId(), checked: false })),
  }))

  const groceryList: GroceryItem[] = src.groceryList.map(item => ({
    ...item,
    id: genId(),
    checked: false,
  }))

  const tasks: Task[] = src.tasks.map(t => ({
    ...t,
    id: genId(),
    completed: false,
  }))

  const guests: Guest[] = options.includeGuests
    ? src.guests.map(g => ({ ...g, id: genId() }))
    : []

  return {
    id: genId(),
    shabbosDate: newShabbosDate,
    candleLightingTime: src.candleLightingTime, // placeholder — ShabbosTimesCard will show live time
    createdAt: new Date().toISOString(),
    template: src.template,
    notes: '',
    meals: src.meals.map(m => ({ ...m, id: genId() })),
    guests,
    menuItems,
    groceryList,
    tasks,
    status: 'active',
  }
}
