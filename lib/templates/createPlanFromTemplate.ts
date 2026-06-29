import { Plan, MenuItem, GroceryItem, Task, Guest, DEFAULT_TASKS } from '@/lib/data'
import { PlanTemplate } from './templateTypes'
import { nextFridayDate } from '@/lib/plans/weeklyReset'

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

export function createPlanFromTemplate(template: PlanTemplate): Plan {
  const shabbosDate = nextFridayDate()
  const now = new Date().toISOString()

  const menuItems: MenuItem[] = template.includeMenu
    ? template.menuItems.map(item => ({
        id: genId(),
        name: item.name,
        mealType: item.mealType,
        ingredients: item.ingredients.map(ing => ({
          id: genId(),
          name: ing.name,
          category: ing.category,
          quantity: ing.quantity,
          checked: false,
        })),
      }))
    : []

  const groceryList: GroceryItem[] = template.includeGroceryList
    ? template.groceryItems.map(item => ({
        id: genId(),
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        checked: false,
        fromMenuItem: item.fromMenuItem,
      }))
    : []

  const tasks: Task[] = template.includeTasks
    ? template.tasks.map(t => ({
        id: genId(),
        title: t.title,
        timing: t.timing,
        completed: false,
        isDefault: t.isDefault,
      }))
    : DEFAULT_TASKS.map(t => ({ id: genId(), ...t, completed: false }))

  const guests: Guest[] = template.includeGuests
    ? template.guests.map(g => ({ id: genId(), ...g }))
    : []

  return {
    id: genId(),
    shabbosDate,
    candleLightingTime: '',
    createdAt: now,
    template: template.style || template.name,
    notes: '',
    meals: template.meals.map(m => ({ id: genId(), ...m })),
    guests,
    menuItems,
    groceryList,
    tasks,
    status: 'active',
  }
}
