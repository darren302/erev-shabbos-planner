import { GroceryCategory, MealType, TaskTiming } from '@/lib/data'

export type TemplateIngredient = {
  name: string
  category: GroceryCategory
  quantity?: string
  checked: boolean
}

export type TemplateMenuItem = {
  name: string
  mealType: MealType
  ingredients: TemplateIngredient[]
}

export type TemplateGroceryItem = {
  name: string
  category: GroceryCategory
  quantity?: string
  fromMenuItem?: string
}

export type TemplateTask = {
  title: string
  timing: TaskTiming
  isDefault?: boolean
}

export type TemplateMeal = {
  type: MealType
  adultCount: number
  kidCount: number
}

export type TemplateGuest = {
  name: string
  isAdult: boolean
  dietaryNotes?: string
}

export type PlanTemplate = {
  id: string
  name: string
  description?: string
  sourcePlanId?: string
  style?: string
  createdAt: string
  updatedAt: string
  lastUsedAt?: string
  includeGuests: boolean
  includeGroceryList: boolean
  includeTasks: boolean
  includeMenu: boolean
  meals: TemplateMeal[]
  menuItems: TemplateMenuItem[]
  groceryItems: TemplateGroceryItem[]
  tasks: TemplateTask[]
  guests: TemplateGuest[]
}

export type SaveTemplateOptions = {
  name: string
  description?: string
  includeGuests: boolean
  includeGroceryList: boolean
  includeTasks: boolean
  includeMenu: boolean
}
