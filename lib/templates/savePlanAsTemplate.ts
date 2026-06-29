import { Plan } from '@/lib/data'
import { PlanTemplate, SaveTemplateOptions, TemplateIngredient } from './templateTypes'

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

export function savePlanAsTemplate(plan: Plan, options: SaveTemplateOptions): PlanTemplate {
  const now = new Date().toISOString()

  return {
    id: genId(),
    name: options.name,
    description: options.description,
    sourcePlanId: plan.id,
    style: plan.template,
    createdAt: now,
    updatedAt: now,
    includeGuests: options.includeGuests,
    includeGroceryList: options.includeGroceryList,
    includeTasks: options.includeTasks,
    includeMenu: options.includeMenu,
    meals: plan.meals.map(({ type, adultCount, kidCount }) => ({ type, adultCount, kidCount })),
    menuItems: options.includeMenu
      ? plan.menuItems.map(({ name, mealType, ingredients }) => ({
          name,
          mealType,
          ingredients: ingredients.map(({ name: n, category, quantity }): TemplateIngredient => ({
            name: n,
            category,
            quantity,
            checked: false,
          })),
        }))
      : [],
    groceryItems: options.includeGroceryList
      ? plan.groceryList.map(({ name, category, quantity, fromMenuItem }) => ({
          name,
          category,
          quantity,
          fromMenuItem,
        }))
      : [],
    tasks: options.includeTasks
      ? plan.tasks.map(({ title, timing, isDefault }) => ({ title, timing, isDefault }))
      : [],
    guests: options.includeGuests
      ? plan.guests.map(({ name, isAdult, dietaryNotes }) => ({ name, isAdult, dietaryNotes }))
      : [],
  }
}
