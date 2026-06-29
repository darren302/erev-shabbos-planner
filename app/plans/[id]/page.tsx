'use client'

import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { useApp } from '@/lib/store'
import {
  GROCERY_CATEGORIES,
  TASK_TIMINGS,
  GroceryCategory,
  TaskTiming,
  MealType,
  LEARN_CONTENT,
} from '@/lib/data'
import SuggestDishSheet from '@/components/SuggestDishSheet'
import SaveTemplateModal from '@/components/SaveTemplateModal'
import SavedPeopleSheet from '@/components/SavedPeopleSheet'
import {
  Check,
  Plus,
  Trash2,
  ChevronLeft,
  Users,
  UtensilsCrossed,
  ShoppingCart,
  CheckSquare,
  BookOpen,
  LayoutGrid,
  ExternalLink,
  Flame,
} from 'lucide-react'
import { format, parseISO } from 'date-fns'

type Tab = 'overview' | 'menu' | 'grocery' | 'tasks' | 'guests' | 'learn'

const TABS: { id: Tab; label: string; Icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', Icon: LayoutGrid },
  { id: 'menu', label: 'Menu', Icon: UtensilsCrossed },
  { id: 'grocery', label: 'Grocery', Icon: ShoppingCart },
  { id: 'tasks', label: 'Tasks', Icon: CheckSquare },
  { id: 'guests', label: 'Guests', Icon: Users },
  { id: 'learn', label: 'Learn', Icon: BookOpen },
]

const MEAL_TYPES: MealType[] = ['Friday Night', 'Shabbos Lunch', 'Seuda Shlishit']

export default function PlanDetail() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const { state, dispatch } = useApp()

  const planId = params.id as string
  const plan = state.plans.find(p => p.id === planId)

  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [showAddGuest, setShowAddGuest] = useState(false)
  const [showSavedPeople, setShowSavedPeople] = useState(false)
  const [showAddTask, setShowAddTask] = useState(false)
  const [showAddGrocery, setShowAddGrocery] = useState(false)
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [showDishPicker, setShowDishPicker] = useState(false)
  const [showSaveTemplate, setShowSaveTemplate] = useState(false)
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [resetClearGuests, setResetClearGuests] = useState(true)
  const [resetClearMenu, setResetClearMenu] = useState(false)

  const [newGuestName, setNewGuestName] = useState('')
  const [newGuestIsAdult, setNewGuestIsAdult] = useState(true)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskTiming, setNewTaskTiming] = useState<TaskTiming>('Friday Morning')
  const [newGroceryName, setNewGroceryName] = useState('')
  const [newGroceryCategory, setNewGroceryCategory] = useState<GroceryCategory>('Other')
  const [newMenuName, setNewMenuName] = useState('')
  const [newMenuMeal, setNewMenuMeal] = useState<MealType>('Friday Night')

  useEffect(() => {
    const tab = searchParams.get('tab') as Tab | null
    if (tab && TABS.some(t => t.id === tab)) setActiveTab(tab)
  }, [searchParams])

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <p className="text-charcoal-700/50 mb-4">Plan not found.</p>
        <button onClick={() => router.push('/plans')} className="text-gold-500 text-sm font-medium">
          View all plans
        </button>
      </div>
    )
  }

  let displayDate = plan.shabbosDate
  try {
    displayDate = format(parseISO(plan.shabbosDate), 'MMM d, yyyy')
  } catch {}

  // ---- Tab: Overview ----
  const overviewTab = (
    <div className="space-y-4">
      <div className="bg-charcoal-800 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Flame size={14} className="text-gold-300" />
          <span className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Candle Lighting</span>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-3xl font-bold">{plan.candleLightingTime}</span>
          <span className="text-white/40 text-xs">{displayDate}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-cream-200 p-4">
        <h3 className="font-semibold text-charcoal-800 text-sm mb-3">Meals</h3>
        <div className="space-y-4">
          {plan.meals.map(meal => (
            <div key={meal.id}>
              <p className="text-xs text-charcoal-700/50 mb-1.5">{meal.type}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch({ type: 'UPDATE_MEAL_COUNTS', planId: plan.id, mealId: meal.id, adultCount: Math.max(0, meal.adultCount - 1), kidCount: meal.kidCount })}
                    className="w-7 h-7 rounded-full bg-cream-200 text-charcoal-800 font-bold text-sm flex items-center justify-center"
                  >−</button>
                  <span className="text-sm font-semibold text-charcoal-800 w-6 text-center">{meal.adultCount}</span>
                  <button
                    onClick={() => dispatch({ type: 'UPDATE_MEAL_COUNTS', planId: plan.id, mealId: meal.id, adultCount: meal.adultCount + 1, kidCount: meal.kidCount })}
                    className="w-7 h-7 rounded-full bg-cream-200 text-charcoal-800 font-bold text-sm flex items-center justify-center"
                  >+</button>
                  <span className="text-xs text-charcoal-700/50">adults</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch({ type: 'UPDATE_MEAL_COUNTS', planId: plan.id, mealId: meal.id, adultCount: meal.adultCount, kidCount: Math.max(0, meal.kidCount - 1) })}
                    className="w-7 h-7 rounded-full bg-cream-200 text-charcoal-800 font-bold text-sm flex items-center justify-center"
                  >−</button>
                  <span className="text-sm font-semibold text-charcoal-800 w-6 text-center">{meal.kidCount}</span>
                  <button
                    onClick={() => dispatch({ type: 'UPDATE_MEAL_COUNTS', planId: plan.id, mealId: meal.id, adultCount: meal.adultCount, kidCount: meal.kidCount + 1 })}
                    className="w-7 h-7 rounded-full bg-cream-200 text-charcoal-800 font-bold text-sm flex items-center justify-center"
                  >+</button>
                  <span className="text-xs text-charcoal-700/50">kids</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl border border-cream-200 p-3">
          <p className="text-xs text-charcoal-700/50 mb-1">Tasks</p>
          <p className="font-bold text-charcoal-800 text-lg">{plan.tasks.filter(t => t.completed).length}/{plan.tasks.length}</p>
          <div className="mt-1.5 h-1.5 bg-cream-200 rounded-full overflow-hidden">
            <div className="h-full bg-gold-400 rounded-full" style={{ width: plan.tasks.length ? `${Math.round((plan.tasks.filter(t => t.completed).length / plan.tasks.length) * 100)}%` : '0%' }} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-cream-200 p-3">
          <p className="text-xs text-charcoal-700/50 mb-1">Grocery</p>
          <p className="font-bold text-charcoal-800 text-lg">{plan.groceryList.filter(g => g.checked).length}/{plan.groceryList.length}</p>
          <div className="mt-1.5 h-1.5 bg-cream-200 rounded-full overflow-hidden">
            <div className="h-full bg-gold-400 rounded-full" style={{ width: plan.groceryList.length ? `${Math.round((plan.groceryList.filter(g => g.checked).length / plan.groceryList.length) * 100)}%` : '0%' }} />
          </div>
        </div>
      </div>

      {plan.guests.length > 0 && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4">
          <h3 className="font-semibold text-charcoal-800 text-sm mb-2">Guests ({plan.guests.length})</h3>
          <div className="flex flex-wrap gap-2">
            {plan.guests.map(g => (
              <span key={g.id} className="text-xs bg-cream-100 text-charcoal-700 px-2.5 py-1 rounded-full">
                {g.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-cream-200 p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-charcoal-700/50">Template</p>
          <p className="font-semibold text-charcoal-800 text-sm mt-0.5 truncate">
            {plan.template ?? 'Custom plan'}
          </p>
        </div>
        <button
          onClick={() => setShowSaveTemplate(true)}
          className="shrink-0 text-xs font-semibold text-gold-500 border border-gold-300 rounded-xl px-3 py-1.5 active:scale-95 transition-all"
        >
          Save as Template
        </button>
      </div>

      {/* Reset week */}
      <button
        onClick={() => setShowResetConfirm(true)}
        className="w-full text-xs text-charcoal-700/40 py-2 active:text-charcoal-700/60 transition-colors"
      >
        Reset this week's plan
      </button>
    </div>
  )

  // ---- Tab: Menu ----
  const menuTab = (
    <div className="space-y-4">
      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowDishPicker(true)}
          className="flex-1 bg-charcoal-800 text-white font-semibold py-3 rounded-2xl text-sm flex items-center justify-center gap-2"
        >
          <span>✨</span> Browse Dishes
        </button>
        <button
          onClick={() => setShowAddMenu(!showAddMenu)}
          className="bg-gold-50 border border-gold-200 text-gold-600 font-semibold py-3 px-4 rounded-2xl text-sm flex items-center gap-1.5"
        >
          <Plus size={15} /> Custom
        </button>
      </div>

      {showAddMenu && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4 space-y-3">
          <input
            placeholder="Dish name"
            value={newMenuName}
            onChange={e => setNewMenuName(e.target.value)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
          <select
            value={newMenuMeal}
            onChange={e => setNewMenuMeal(e.target.value as MealType)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white"
          >
            {MEAL_TYPES.map(m => <option key={m}>{m}</option>)}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddMenu(false)}
              className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-2 rounded-xl text-sm"
            >Cancel</button>
            <button
              onClick={() => {
                if (!newMenuName.trim()) return
                dispatch({ type: 'ADD_MENU_ITEM', planId: plan.id, item: { name: newMenuName.trim(), mealType: newMenuMeal } })
                setNewMenuName('')
                setShowAddMenu(false)
              }}
              className="flex-1 bg-gold-400 text-white font-semibold py-2 rounded-xl text-sm"
            >Add Dish</button>
          </div>
        </div>
      )}

      {MEAL_TYPES.map(mealType => {
        const items = plan.menuItems.filter(m => m.mealType === mealType)
        if (items.length === 0) return null
        return (
          <div key={mealType}>
            <h3 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide mb-2 px-1">{mealType}</h3>
            <div className="space-y-2">
              {items.map(item => (
                <div key={item.id} className="bg-white rounded-2xl border border-cream-200 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-charcoal-800 text-sm">{item.name}</p>
                      {item.ingredients.length > 0 && (
                        <p className="text-xs text-charcoal-700/40 mt-0.5">
                          {item.ingredients.length} ingredient{item.ingredients.length !== 1 ? 's' : ''}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_MENU_ITEM', planId: plan.id, itemId: item.id })}
                      className="text-red-300 p-1 -mt-1 -mr-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {item.ingredients.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.ingredients.map(ing => (
                        <span key={ing.id} className="text-[10px] bg-cream-100 text-charcoal-700/60 px-2 py-0.5 rounded-full">
                          {ing.name}{ing.quantity ? ` · ${ing.quantity}` : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {plan.menuItems.length === 0 && (
        <div className="text-center py-10 text-charcoal-700/40 text-sm">
          No dishes yet. Add a dish or pick a template when creating a plan.
        </div>
      )}
    </div>
  )

  // ---- Tab: Grocery ----
  const groceryTab = (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-charcoal-700/60">
          {plan.groceryList.filter(g => g.checked).length} of {plan.groceryList.length} checked
        </span>
        <button
          onClick={() => setShowAddGrocery(!showAddGrocery)}
          className="bg-gold-400 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1"
        >
          <Plus size={12} /> Add Item
        </button>
      </div>

      {showAddGrocery && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4 space-y-3">
          <input
            placeholder="Item name"
            value={newGroceryName}
            onChange={e => setNewGroceryName(e.target.value)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
          <select
            value={newGroceryCategory}
            onChange={e => setNewGroceryCategory(e.target.value as GroceryCategory)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white"
          >
            {GROCERY_CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddGrocery(false)}
              className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-2 rounded-xl text-sm"
            >Cancel</button>
            <button
              onClick={() => {
                if (!newGroceryName.trim()) return
                dispatch({ type: 'ADD_GROCERY_ITEM', planId: plan.id, item: { name: newGroceryName.trim(), category: newGroceryCategory } })
                setNewGroceryName('')
                setShowAddGrocery(false)
              }}
              className="flex-1 bg-gold-400 text-white font-semibold py-2 rounded-xl text-sm"
            >Add Item</button>
          </div>
        </div>
      )}

      {GROCERY_CATEGORIES.map(category => {
        const items = plan.groceryList.filter(g => g.category === category)
        if (items.length === 0) return null
        return (
          <div key={category}>
            <h3 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide mb-2 px-1">{category}</h3>
            <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer active:bg-cream-50 ${idx < items.length - 1 ? 'border-b border-cream-100' : ''}`}
                  onClick={() => dispatch({ type: 'TOGGLE_GROCERY', planId: plan.id, itemId: item.id })}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${item.checked ? 'bg-gold-400 border-gold-400' : 'border-gold-300'}`}>
                    {item.checked && <Check size={10} className="text-white" strokeWidth={3} />}
                  </div>
                  <span className={`text-sm flex-1 ${item.checked ? 'line-through text-charcoal-700/30' : 'text-charcoal-800'}`}>
                    {item.name}
                  </span>
                  {item.quantity && (
                    <span className="text-xs text-charcoal-700/40">{item.quantity}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {plan.groceryList.length === 0 && (
        <div className="text-center py-10 text-charcoal-700/40 text-sm">
          No grocery items yet. Add dishes with ingredients to auto-populate.
        </div>
      )}
    </div>
  )

  // ---- Tab: Tasks ----
  const tasksTab = (
    <div className="space-y-4">
      <button
        onClick={() => setShowAddTask(!showAddTask)}
        className="w-full bg-gold-50 border border-gold-200 text-gold-600 font-semibold py-3 rounded-2xl text-sm flex items-center justify-center gap-2"
      >
        <Plus size={15} /> Add Task
      </button>

      {showAddTask && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4 space-y-3">
          <input
            placeholder="Task name"
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
          <select
            value={newTaskTiming}
            onChange={e => setNewTaskTiming(e.target.value as TaskTiming)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white"
          >
            {TASK_TIMINGS.map(t => <option key={t}>{t}</option>)}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddTask(false)}
              className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-2 rounded-xl text-sm"
            >Cancel</button>
            <button
              onClick={() => {
                if (!newTaskTitle.trim()) return
                dispatch({ type: 'ADD_TASK', planId: plan.id, task: { title: newTaskTitle.trim(), timing: newTaskTiming } })
                setNewTaskTitle('')
                setShowAddTask(false)
              }}
              className="flex-1 bg-gold-400 text-white font-semibold py-2 rounded-xl text-sm"
            >Add Task</button>
          </div>
        </div>
      )}

      {TASK_TIMINGS.map(timing => {
        const tasks = plan.tasks.filter(t => t.timing === timing)
        if (tasks.length === 0) return null
        const done = tasks.filter(t => t.completed).length
        return (
          <div key={timing}>
            <div className="flex items-center justify-between mb-2 px-1">
              <h3 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide">{timing}</h3>
              <span className="text-xs text-charcoal-700/40">{done}/{tasks.length}</span>
            </div>
            <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
              {tasks.map((task, idx) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer active:bg-cream-50 ${idx < tasks.length - 1 ? 'border-b border-cream-100' : ''}`}
                  onClick={() => dispatch({ type: 'TOGGLE_TASK', planId: plan.id, taskId: task.id })}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${task.completed ? 'bg-gold-400 border-gold-400' : 'border-gold-300'}`}>
                    {task.completed && <Check size={10} className="text-white" strokeWidth={3} />}
                  </div>
                  <span className={`text-sm flex-1 leading-snug ${task.completed ? 'line-through text-charcoal-700/30' : 'text-charcoal-800'}`}>
                    {task.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )

  // ---- Tab: Guests ----
  const existingGuestNames = new Set(plan.guests.map(g => g.name.toLowerCase()))

  const guestsTab = (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setShowSavedPeople(true)}
          className="flex-1 bg-cream-100 border border-cream-200 text-charcoal-700 font-medium py-3 rounded-2xl text-sm flex items-center justify-center gap-2"
        >
          <Users size={15} /> From saved
        </button>
        <button
          onClick={() => setShowAddGuest(!showAddGuest)}
          className="flex-1 bg-gold-50 border border-gold-200 text-gold-600 font-semibold py-3 rounded-2xl text-sm flex items-center justify-center gap-2"
        >
          <Plus size={15} /> Add manually
        </button>
      </div>

      {showSavedPeople && (
        <SavedPeopleSheet
          planId={plan.id}
          existingGuestNames={existingGuestNames}
          onDismiss={() => setShowSavedPeople(false)}
        />
      )}

      {showAddGuest && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4 space-y-3">
          <input
            placeholder="Guest name"
            value={newGuestName}
            onChange={e => setNewGuestName(e.target.value)}
            className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setNewGuestIsAdult(true)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${newGuestIsAdult ? 'bg-gold-400 text-white' : 'bg-cream-100 text-charcoal-700'}`}
            >Adult</button>
            <button
              type="button"
              onClick={() => setNewGuestIsAdult(false)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${!newGuestIsAdult ? 'bg-gold-400 text-white' : 'bg-cream-100 text-charcoal-700'}`}
            >Child</button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddGuest(false)}
              className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-2 rounded-xl text-sm"
            >Cancel</button>
            <button
              onClick={() => {
                if (!newGuestName.trim()) return
                dispatch({ type: 'ADD_GUEST', planId: plan.id, guest: { name: newGuestName.trim(), isAdult: newGuestIsAdult } })
                setNewGuestName('')
                setShowAddGuest(false)
              }}
              className="flex-1 bg-gold-400 text-white font-semibold py-2 rounded-xl text-sm"
            >Add Guest</button>
          </div>
        </div>
      )}

      {plan.guests.length > 0 && (
        <>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white rounded-2xl border border-cream-200 p-3">
              <p className="text-2xl font-bold text-charcoal-800">{plan.guests.filter(g => g.isAdult).length}</p>
              <p className="text-xs text-charcoal-700/50 mt-0.5">Adults</p>
            </div>
            <div className="bg-white rounded-2xl border border-cream-200 p-3">
              <p className="text-2xl font-bold text-charcoal-800">{plan.guests.filter(g => !g.isAdult).length}</p>
              <p className="text-xs text-charcoal-700/50 mt-0.5">Children</p>
            </div>
            <div className="bg-white rounded-2xl border border-cream-200 p-3">
              <p className="text-2xl font-bold text-charcoal-800">{plan.guests.length}</p>
              <p className="text-xs text-charcoal-700/50 mt-0.5">Total</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
            {plan.guests.map((guest, idx) => (
              <div
                key={guest.id}
                className={`flex items-center gap-3 px-4 py-3.5 ${idx < plan.guests.length - 1 ? 'border-b border-cream-100' : ''}`}
              >
                <div className="w-9 h-9 rounded-full bg-gold-100 flex items-center justify-center text-sm font-bold text-gold-600 flex-shrink-0">
                  {guest.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-charcoal-800">{guest.name}</p>
                  <p className="text-xs text-charcoal-700/40">{guest.isAdult ? 'Adult' : 'Child'}</p>
                </div>
                <button
                  onClick={() => dispatch({ type: 'REMOVE_GUEST', planId: plan.id, guestId: guest.id })}
                  className="text-red-300 p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {plan.guests.length === 0 && !showAddGuest && (
        <div className="text-center py-10 text-charcoal-700/40 text-sm">
          No guests yet. Who is joining you for Shabbos?
        </div>
      )}
    </div>
  )

  // ---- Tab: Learn ----
  const learnTab = (
    <div className="space-y-3">
      <p className="text-xs text-charcoal-700/50 mb-1">Featured for this Shabbos</p>
      {LEARN_CONTENT.filter(c => c.featured).slice(0, 4).map(content => (
        <a
          key={content.id}
          href={content.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-charcoal-800 rounded-2xl p-4 text-white active:scale-[0.98] transition-transform"
        >
          <span className="text-[10px] text-gold-300 font-semibold uppercase tracking-wide">{content.category}</span>
          <h3 className="font-semibold text-white text-sm mt-0.5 leading-snug">{content.title}</h3>
          <p className="text-white/50 text-xs mt-1 leading-relaxed line-clamp-2">{content.description}</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full capitalize">{content.type}</span>
            {content.duration && <span className="text-xs text-white/40">{content.duration}</span>}
            <ExternalLink size={10} className="text-white/30 ml-auto" />
          </div>
        </a>
      ))}
      <a
        href="/learn"
        className="block text-center text-gold-500 text-sm font-medium py-3"
      >
        Browse all learning content →
      </a>
    </div>
  )

  const tabContent: Record<Tab, React.ReactNode> = {
    overview: overviewTab,
    menu: menuTab,
    grocery: groceryTab,
    tasks: tasksTab,
    guests: guestsTab,
    learn: learnTab,
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="px-4 pt-12 pb-3">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-charcoal-700/50 text-sm mb-3"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <h1 className="text-xl font-bold text-charcoal-800">{displayDate}</h1>
        <p className="text-xs text-charcoal-700/50 mt-0.5">
          🕯️ {plan.candleLightingTime} · {plan.template || 'Custom Plan'}
        </p>
      </div>

      {/* Tab bar */}
      <div className="overflow-x-auto no-scrollbar px-4 mb-4">
        <div className="flex gap-2 w-max pb-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-charcoal-800 text-white'
                  : 'bg-white text-charcoal-700/60 border border-cream-200'
              }`}
            >
              <tab.Icon size={12} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-6">
        {tabContent[activeTab]}
      </div>

      {/* Dish picker sheet */}
      {showDishPicker && (
        <SuggestDishSheet
          planId={plan.id}
          onClose={() => setShowDishPicker(false)}
        />
      )}

      {showSaveTemplate && (
        <SaveTemplateModal
          plan={plan}
          onSaved={() => setShowSaveTemplate(false)}
          onDismiss={() => setShowSaveTemplate(false)}
        />
      )}

      {showResetConfirm && (
        <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-charcoal-800">Reset this week's plan?</h3>
            <p className="text-sm text-charcoal-700/50 leading-relaxed">
              All tasks and grocery items will be unchecked and the plan will be ready for a fresh week.
            </p>
            {/* Options */}
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resetClearGuests}
                  onChange={e => setResetClearGuests(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A84C]"
                />
                <span className="text-sm text-charcoal-800">Clear guest list</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resetClearMenu}
                  onChange={e => setResetClearMenu(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A84C]"
                />
                <span className="text-sm text-charcoal-800">Clear menu items</span>
              </label>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-3 rounded-2xl text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  dispatch({ type: 'RESET_PLAN', planId: plan.id, clearGuests: resetClearGuests, clearMenu: resetClearMenu })
                  setShowResetConfirm(false)
                }}
                className="flex-1 bg-charcoal-800 text-white font-semibold py-3 rounded-2xl text-sm"
              >
                Reset Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
