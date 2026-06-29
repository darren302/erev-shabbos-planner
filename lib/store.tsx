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
  buildSamplePlan,
  createNewPlan,
  MENU_TEMPLATES,
  DEFAULT_TASKS,
} from './data'
import { guessCategory } from './categorize'
import { UserLocation, ZmanimSettings, DEFAULT_ZMANIM_SETTINGS } from './zmanim/zmanimSettings'

interface AppState {
  plans: Plan[]
  activePlanId: string | null
  userLocation: UserLocation | null
  zmanimSettings: ZmanimSettings
}

type Action =
  | { type: 'CREATE_PLAN'; shabbosDate: string; candleLightingTime: string; template?: string }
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

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

const samplePlan = buildSamplePlan()

const initialState: AppState = {
  plans: [samplePlan],
  activePlanId: samplePlan.id,
  userLocation: null,
  zmanimSettings: DEFAULT_ZMANIM_SETTINGS,
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'CREATE_PLAN': {
      const plan = createNewPlan(action.shabbosDate, action.candleLightingTime, action.template)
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
