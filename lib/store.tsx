'use client'

import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import {
  Plan,
  GroceryItem,
  GroceryCategory,
  MenuItem,
  Guest,
  Task,
  TaskTiming,
  MealType,
  SuggestedDish,
  SavedPerson,
  buildSamplePlan,
  createNewPlan,
  MENU_TEMPLATES,
  DEFAULT_TASKS,
} from './data'
import { guessCategory } from './categorize'
import { UserLocation, ZmanimSettings, DEFAULT_ZMANIM_SETTINGS } from './zmanim/zmanimSettings'
import { PlanTemplate } from './templates/templateTypes'
import { savePlanAsTemplate, } from './templates/savePlanAsTemplate'
import { SaveTemplateOptions } from './templates/templateTypes'
import { createPlanFromTemplate } from './templates/createPlanFromTemplate'
import { duplicatePlanForNextWeek } from './plans/duplicatePlan'
import { LearningPreference } from '@/lib/learning/learningTypes'
import { DEFAULT_LEARNING_PREFERENCES } from '@/lib/learning/trustedSources'

interface AppState {
  plans: Plan[]
  activePlanId: string | null
  userLocation: UserLocation | null
  zmanimSettings: ZmanimSettings
  templates: PlanTemplate[]
  learningPreferences: LearningPreference
  savedLearningIds: string[]
  savedPeople: SavedPerson[]
}

type Action =
  | { type: 'CREATE_PLAN'; shabbosDate: string; candleLightingTime: string; templateIds?: string[] }
  | { type: 'SET_ACTIVE_PLAN'; id: string }
  | { type: 'DUPLICATE_PLAN'; id: string }
  | { type: 'DELETE_PLAN'; id: string }
  | { type: 'UPDATE_PLAN'; plan: Plan }
  | { type: 'TOGGLE_GROCERY'; planId: string; itemId: string }
  | { type: 'TOGGLE_TASK'; planId: string; taskId: string }
  | { type: 'ADD_GUEST'; planId: string; guest: Omit<Guest, 'id'> }
  | { type: 'REMOVE_GUEST'; planId: string; guestId: string }
  | { type: 'ADD_MENU_ITEM'; planId: string; item: { name: string; mealType: MealType } }
  | { type: 'ADD_SUGGESTED_DISH'; planId: string; dish: SuggestedDish; mealType: MealType }
  | { type: 'REMOVE_MENU_ITEM'; planId: string; itemId: string }
  | { type: 'ADD_GROCERY_ITEM'; planId: string; item: { name: string; category: GroceryCategory; quantity?: string } }
  | { type: 'ADD_TASK'; planId: string; task: { title: string; timing: TaskTiming } }
  | { type: 'UPDATE_MEAL_COUNTS'; planId: string; mealId: string; adultCount: number; kidCount: number }
  | { type: 'SET_LOCATION'; location: UserLocation }
  | { type: 'CLEAR_LOCATION' }
  | { type: 'UPDATE_ZMANIM_SETTINGS'; settings: Partial<ZmanimSettings> }
  | { type: 'ARCHIVE_PLAN'; planId: string }
  | { type: 'SAVE_TEMPLATE'; planId: string; options: SaveTemplateOptions }
  | { type: 'DELETE_TEMPLATE'; templateId: string }
  | { type: 'UPDATE_TEMPLATE'; template: PlanTemplate }
  | { type: 'CREATE_PLAN_FROM_TEMPLATE'; templateId: string }
  | { type: 'DUPLICATE_PLAN_FOR_NEXT_WEEK'; planId: string; includeGuests: boolean }
  | { type: 'UPDATE_LEARNING_PREFERENCES'; preferences: Partial<LearningPreference> }
  | { type: 'TOGGLE_SAVED_LEARNING'; id: string }
  | { type: 'RESET_PLAN'; planId: string; clearGuests: boolean; clearMenu: boolean }
  | { type: 'ADD_SAVED_PERSON'; person: Omit<SavedPerson, 'id'> }
  | { type: 'UPDATE_SAVED_PERSON'; person: SavedPerson }
  | { type: 'DELETE_SAVED_PERSON'; personId: string }
  | { type: 'ADD_GUESTS_FROM_SAVED'; planId: string; personIds: string[] }

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

const samplePlan = buildSamplePlan()

const initialState: AppState = {
  plans: [samplePlan],
  activePlanId: samplePlan.id,
  userLocation: null,
  zmanimSettings: DEFAULT_ZMANIM_SETTINGS,
  templates: [],
  learningPreferences: DEFAULT_LEARNING_PREFERENCES,
  savedLearningIds: [],
  savedPeople: [],
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'CREATE_PLAN': {
      const plan = createNewPlan(action.shabbosDate, action.candleLightingTime, action.templateIds)
      return { ...state, plans: [plan, ...state.plans], activePlanId: plan.id }
    }
    case 'SET_ACTIVE_PLAN':
      return { ...state, activePlanId: action.id }
    case 'DUPLICATE_PLAN': {
      const src = state.plans.find(p => p.id === action.id)
      if (!src) return state
      const dup: Plan = { ...src, id: genId(), createdAt: new Date().toISOString() }
      return { ...state, plans: [dup, ...state.plans], activePlanId: dup.id }
    }
    case 'DELETE_PLAN': {
      const plans = state.plans.filter(p => p.id !== action.id)
      return { ...state, plans, activePlanId: plans[0]?.id || null }
    }
    case 'UPDATE_PLAN':
      return { ...state, plans: state.plans.map(p => p.id === action.plan.id ? action.plan : p) }
    case 'TOGGLE_GROCERY':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            groceryList: p.groceryList.map(item =>
              item.id === action.itemId ? { ...item, checked: !item.checked } : item
            ),
          }
        ),
      }
    case 'TOGGLE_TASK':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            tasks: p.tasks.map(t => t.id === action.taskId ? { ...t, completed: !t.completed } : t),
          }
        ),
      }
    case 'ADD_GUEST':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            guests: [...p.guests, { ...action.guest, id: genId() }],
          }
        ),
      }
    case 'REMOVE_GUEST':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            guests: p.guests.filter(g => g.id !== action.guestId),
          }
        ),
      }
    case 'ADD_MENU_ITEM': {
      const newItem: MenuItem = {
        id: genId(),
        name: action.item.name,
        mealType: action.item.mealType,
        ingredients: [],
      }
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            menuItems: [...p.menuItems, newItem],
          }
        ),
      }
    }
    case 'ADD_SUGGESTED_DISH': {
      const { dish, mealType } = action
      const ingredients = dish.ingredients.map(name => ({
        id: genId(),
        name,
        category: guessCategory(name),
        checked: false,
      }))
      const newItem: MenuItem = {
        id: genId(),
        name: dish.name,
        mealType,
        ingredients,
      }
      const newGroceryItems: GroceryItem[] = ingredients.map(ing => ({
        id: genId(),
        name: ing.name,
        category: ing.category,
        checked: false,
        fromMenuItem: dish.name,
      }))
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            menuItems: [...p.menuItems, newItem],
            groceryList: [...p.groceryList, ...newGroceryItems],
          }
        ),
      }
    }
    case 'REMOVE_MENU_ITEM':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            menuItems: p.menuItems.filter(m => m.id !== action.itemId),
          }
        ),
      }
    case 'ADD_GROCERY_ITEM':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            groceryList: [...p.groceryList, { ...action.item, id: genId(), checked: false }],
          }
        ),
      }
    case 'ADD_TASK':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            tasks: [...p.tasks, { ...action.task, id: genId(), completed: false }],
          }
        ),
      }
    case 'UPDATE_MEAL_COUNTS':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id !== action.planId ? p : {
            ...p,
            meals: p.meals.map(m =>
              m.id !== action.mealId ? m : { ...m, adultCount: action.adultCount, kidCount: action.kidCount }
            ),
          }
        ),
      }
    case 'SET_LOCATION':
      return { ...state, userLocation: action.location }
    case 'CLEAR_LOCATION':
      return { ...state, userLocation: null }
    case 'UPDATE_ZMANIM_SETTINGS':
      return { ...state, zmanimSettings: { ...state.zmanimSettings, ...action.settings } }
    case 'ARCHIVE_PLAN':
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id === action.planId
            ? { ...p, status: 'completed', completedAt: new Date().toISOString() }
            : p
        ),
      }
    case 'SAVE_TEMPLATE': {
      const src = state.plans.find(p => p.id === action.planId)
      if (!src) return state
      const template = savePlanAsTemplate(src, action.options)
      return { ...state, templates: [template, ...state.templates] }
    }
    case 'DELETE_TEMPLATE':
      return { ...state, templates: state.templates.filter(t => t.id !== action.templateId) }
    case 'UPDATE_TEMPLATE':
      return {
        ...state,
        templates: state.templates.map(t => t.id === action.template.id ? action.template : t),
      }
    case 'CREATE_PLAN_FROM_TEMPLATE': {
      const tmpl = state.templates.find(t => t.id === action.templateId)
      if (!tmpl) return state
      const newPlan = createPlanFromTemplate(tmpl)
      const updatedTemplate = { ...tmpl, lastUsedAt: new Date().toISOString() }
      return {
        ...state,
        plans: [newPlan, ...state.plans],
        activePlanId: newPlan.id,
        templates: state.templates.map(t => t.id === tmpl.id ? updatedTemplate : t),
      }
    }
    case 'DUPLICATE_PLAN_FOR_NEXT_WEEK': {
      const src = state.plans.find(p => p.id === action.planId)
      if (!src) return state
      const newPlan = duplicatePlanForNextWeek(src, { includeGuests: action.includeGuests })
      return { ...state, plans: [newPlan, ...state.plans], activePlanId: newPlan.id }
    }
    case 'UPDATE_LEARNING_PREFERENCES':
      return {
        ...state,
        learningPreferences: {
          ...state.learningPreferences,
          ...action.preferences,
          updatedAt: new Date().toISOString(),
        },
      }
    case 'TOGGLE_SAVED_LEARNING': {
      const saved = state.savedLearningIds.includes(action.id)
        ? state.savedLearningIds.filter(id => id !== action.id)
        : [...state.savedLearningIds, action.id]
      return { ...state, savedLearningIds: saved }
    }
    case 'RESET_PLAN': {
      return {
        ...state,
        plans: state.plans.map(p => {
          if (p.id !== action.planId) return p
          return {
            ...p,
            guests: action.clearGuests ? [] : p.guests,
            menuItems: action.clearMenu ? [] : p.menuItems,
            tasks: p.tasks.map(t => ({ ...t, completed: false })),
            groceryList: p.groceryList.map(g => ({ ...g, checked: false })),
          }
        }),
      }
    }
    case 'ADD_SAVED_PERSON':
      return { ...state, savedPeople: [...state.savedPeople, { ...action.person, id: genId() }] }
    case 'UPDATE_SAVED_PERSON':
      return { ...state, savedPeople: state.savedPeople.map(p => p.id === action.person.id ? action.person : p) }
    case 'DELETE_SAVED_PERSON':
      return { ...state, savedPeople: state.savedPeople.filter(p => p.id !== action.personId) }
    case 'ADD_GUESTS_FROM_SAVED': {
      const plan = state.plans.find(p => p.id === action.planId)
      if (!plan) return state
      const existingNames = new Set(plan.guests.map(g => g.name.toLowerCase()))
      const toAdd = state.savedPeople
        .filter(p => action.personIds.includes(p.id) && !existingNames.has(p.name.toLowerCase()))
        .map(p => ({ id: genId(), name: p.name, isAdult: p.isAdult, dietaryNotes: p.dietaryNotes }))
      return {
        ...state,
        plans: state.plans.map(p =>
          p.id === action.planId ? { ...p, guests: [...p.guests, ...toAdd] } : p
        ),
      }
    }
    default:
      return state
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export function useActivePlan() {
  const { state } = useApp()
  return state.plans.find(p => p.id === state.activePlanId) || null
}
