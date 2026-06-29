'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import { X, Search, CheckCircle2, ChevronDown } from 'lucide-react'
import { SUGGESTED_DISHES, SuggestedDish, SuggestedDishCategory, SuggestedMealFit, MealType } from '@/lib/data'
import { useApp } from '@/lib/store'

const ALL_CATEGORIES: SuggestedDishCategory[] = [
  'Dips', 'Challah', 'Fish/Appetizer', 'Soup', 'Main',
  'Side/Kugel', 'Side', 'Salad', 'Cholent/Lunch',
  'Kids/Easy', 'Dessert', 'Seudah Shlishis', 'Simcha',
]

const MEAL_FITS: SuggestedMealFit[] = [
  'Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov', 'Simcha',
]

const CATEGORY_EMOJI: Partial<Record<SuggestedDishCategory, string>> = {
  Dips: '🥙',
  Challah: '🍞',
  'Fish/Appetizer': '🐟',
  Soup: '🍲',
  Main: '🍗',
  'Side/Kugel': '🥔',
  Side: '🥦',
  Salad: '🥗',
  'Cholent/Lunch': '♨️',
  'Kids/Easy': '👧',
  Dessert: '🍫',
  'Seudah Shlishis': '🌅',
  Simcha: '🎉',
}

const MEAL_TO_MEALTYPE: Record<SuggestedMealFit, MealType> = {
  'Friday Night': 'Friday Night',
  'Shabbos Lunch': 'Shabbos Lunch',
  'Seudah Shlishis': 'Seudah Shlishis',
  'Yom Tov': 'Friday Night',
  'Simcha': 'Friday Night',
  'Shalom Zachar': 'Friday Night',
}

interface Props {
  planId: string
  onClose: () => void
}

export default function SuggestDishSheet({ planId, onClose }: Props) {
  const { state, dispatch } = useApp()
  const plan = state.plans.find(p => p.id === planId)

  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<SuggestedDishCategory | 'All'>('All')
  const [activeMealFit, setActiveMealFit] = useState<SuggestedMealFit | 'All'>('All')
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set())
  const [expandedDish, setExpandedDish] = useState<string | null>(null)
  const [mealTypeFor, setMealTypeFor] = useState<Record<string, MealType>>({})
  const sheetRef = useRef<HTMLDivElement>(null)

  // Close on backdrop tap
  function handleBackdrop(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose()
  }

  const alreadyAdded = useMemo(() => {
    if (!plan) return new Set<string>()
    return new Set(plan.menuItems.map(m => m.name))
  }, [plan])

  const filtered = useMemo(() => {
    return SUGGESTED_DISHES.filter(dish => {
      if (activeCategory !== 'All' && dish.category !== activeCategory) return false
      if (activeMealFit !== 'All' && !dish.mealFit.includes(activeMealFit)) return false
      if (query) {
        const q = query.toLowerCase()
        if (!dish.name.toLowerCase().includes(q) && !dish.description.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [query, activeCategory, activeMealFit])

  // Which categories have 0 dishes for the current meal filter (ignoring category selection)
  const emptyCategoriesForMeal = useMemo(() => {
    const empty = new Set<SuggestedDishCategory>()
    for (const cat of ALL_CATEGORIES) {
      const hasMatch = SUGGESTED_DISHES.some(
        d => d.category === cat && (activeMealFit === 'All' || d.mealFit.includes(activeMealFit))
      )
      if (!hasMatch) empty.add(cat)
    }
    return empty
  }, [activeMealFit])

  function getMealType(dish: SuggestedDish): MealType {
    if (mealTypeFor[dish.name]) return mealTypeFor[dish.name]
    // Default to first mealFit that maps to a known MealType
    const fit = dish.mealFit.find(f => MEAL_TO_MEALTYPE[f])
    return fit ? MEAL_TO_MEALTYPE[fit] : 'Friday Night'
  }

  function handleAdd(dish: SuggestedDish) {
    const mealType = getMealType(dish)
    dispatch({ type: 'ADD_SUGGESTED_DISH', planId, dish, mealType })
    setAddedIds(prev => { const next = new Set(prev); next.add(dish.name); return next })
  }

  const grouped = useMemo(() => {
    const map: Partial<Record<SuggestedDishCategory, SuggestedDish[]>> = {}
    for (const dish of filtered) {
      if (!map[dish.category]) map[dish.category] = []
      map[dish.category]!.push(dish)
    }
    return map
  }, [filtered])

  const showGrouped = activeCategory === 'All' && !query
  const categories = (Object.keys(grouped) as SuggestedDishCategory[]).sort(
    (a, b) => ALL_CATEGORIES.indexOf(a) - ALL_CATEGORIES.indexOf(b)
  )

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end"
      style={{ background: 'rgba(0,0,0,0.45)' }}
      onClick={handleBackdrop}
    >
      <div
        ref={sheetRef}
        className="bg-cream-100 rounded-t-3xl flex flex-col"
        style={{ maxHeight: '92vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-charcoal-700/20 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-4 pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-charcoal-800">Browse Dishes</h2>
            <p className="text-xs text-charcoal-700/50">{filtered.length} dishes · tap to add</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-charcoal-800/10 flex items-center justify-center"
          >
            <X size={15} className="text-charcoal-800" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 mb-3">
          <div className="flex items-center gap-2 bg-white rounded-2xl px-3 py-2.5 border border-cream-200">
            <Search size={15} className="text-charcoal-700/40 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search dishes…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="flex-1 text-sm bg-transparent focus:outline-none text-charcoal-800 placeholder:text-charcoal-700/30"
            />
            {query && (
              <button onClick={() => setQuery('')}>
                <X size={13} className="text-charcoal-700/40" />
              </button>
            )}
          </div>
        </div>

        {/* Meal filter */}
        <div className="overflow-x-auto no-scrollbar px-4 mb-2">
          <div className="flex gap-2 w-max">
            {(['All', ...MEAL_FITS] as const).map(fit => (
              <button
                key={fit}
                onClick={() => {
                  const newFit = fit as SuggestedMealFit | 'All'
                  setActiveMealFit(newFit)
                  // If current category would be empty with this meal filter, reset it
                  if (activeCategory !== 'All' && newFit !== 'All') {
                    const stillHasMatches = SUGGESTED_DISHES.some(
                      d => d.category === activeCategory && d.mealFit.includes(newFit as SuggestedMealFit)
                    )
                    if (!stillHasMatches) setActiveCategory('All')
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeMealFit === fit
                    ? 'bg-gold-400 text-white'
                    : 'bg-white text-charcoal-700/60 border border-cream-200'
                }`}
              >
                {fit}
              </button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="overflow-x-auto no-scrollbar px-4 mb-3">
          <div className="flex gap-2 w-max">
            {(['All', ...ALL_CATEGORIES] as const).map(cat => {
              const isDisabled = cat !== 'All' && emptyCategoriesForMeal.has(cat as SuggestedDishCategory)
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  disabled={isDisabled}
                  onClick={() => {
                    if (!isDisabled) setActiveCategory(cat as SuggestedDishCategory | 'All')
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isDisabled
                      ? 'bg-white text-charcoal-700/25 border border-cream-200 cursor-not-allowed line-through'
                      : isActive
                        ? 'bg-charcoal-800 text-white'
                        : 'bg-white text-charcoal-700/60 border border-cream-200'
                  }`}
                >
                  {cat !== 'All' ? `${CATEGORY_EMOJI[cat as SuggestedDishCategory]} ${cat}` : 'All'}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dish list */}
        <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-5">
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center gap-3">
              <div className="text-3xl">🔍</div>
              <p className="text-sm font-semibold text-charcoal-800">No dishes match these filters</p>
              <p className="text-xs text-charcoal-700/50 leading-relaxed max-w-[220px]">
                {activeCategory !== 'All' && activeMealFit !== 'All'
                  ? `There are no ${activeCategory} dishes for ${activeMealFit}. Try a different category or meal.`
                  : query
                    ? `No dishes found for "${query}". Try a different search.`
                    : 'Try changing your filters.'}
              </p>
              <button
                onClick={() => { setActiveCategory('All'); setActiveMealFit('All'); setQuery('') }}
                className="mt-1 bg-gold-400 text-white font-semibold px-5 py-2 rounded-xl text-xs"
              >
                Clear all filters
              </button>
            </div>
          )}

          {showGrouped
            ? categories.map(category => (
                <div key={category}>
                  <h3 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide mb-2">
                    {CATEGORY_EMOJI[category]} {category}
                  </h3>
                  <div className="space-y-2">
                    {grouped[category]!.map(dish => (
                      <DishCard
                        key={dish.name}
                        dish={dish}
                        isAdded={alreadyAdded.has(dish.name) || addedIds.has(dish.name)}
                        expanded={expandedDish === dish.name}
                        mealType={getMealType(dish)}
                        onExpand={() => setExpandedDish(expandedDish === dish.name ? null : dish.name)}
                        onMealTypeChange={(mt) => setMealTypeFor(prev => ({ ...prev, [dish.name]: mt }))}
                        onAdd={() => handleAdd(dish)}
                      />
                    ))}
                  </div>
                </div>
              ))
            : (
              <div className="space-y-2">
                {filtered.map(dish => (
                  <DishCard
                    key={dish.name}
                    dish={dish}
                    isAdded={alreadyAdded.has(dish.name) || addedIds.has(dish.name)}
                    expanded={expandedDish === dish.name}
                    mealType={getMealType(dish)}
                    onExpand={() => setExpandedDish(expandedDish === dish.name ? null : dish.name)}
                    onMealTypeChange={(mt) => setMealTypeFor(prev => ({ ...prev, [dish.name]: mt }))}
                    onAdd={() => handleAdd(dish)}
                  />
                ))}
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

const MEAL_TYPE_OPTIONS: MealType[] = ['Friday Night', 'Shabbos Lunch', 'Seuda Shlishit']

interface DishCardProps {
  dish: SuggestedDish
  isAdded: boolean
  expanded: boolean
  mealType: MealType
  onExpand: () => void
  onMealTypeChange: (mt: MealType) => void
  onAdd: () => void
}

function DishCard({ dish, isAdded, expanded, mealType, onExpand, onMealTypeChange, onAdd }: DishCardProps) {
  return (
    <div className={`bg-white rounded-2xl border transition-all ${isAdded ? 'border-gold-300' : 'border-cream-200'}`}>
      {/* Main row */}
      <div className="flex items-start gap-3 p-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <p className="font-semibold text-charcoal-800 text-sm leading-tight">{dish.name}</p>
            {isAdded && (
              <span className="text-[10px] bg-gold-100 text-gold-600 px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0">
                Added ✓
              </span>
            )}
          </div>
          <p className="text-xs text-charcoal-700/50 leading-snug">{dish.description}</p>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {dish.mealFit.slice(0, 3).map(fit => (
              <span key={fit} className="text-[9px] bg-cream-100 text-charcoal-700/50 px-1.5 py-0.5 rounded-full">
                {fit}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <button
            onClick={onAdd}
            disabled={isAdded}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              isAdded
                ? 'bg-gold-100 text-gold-400 cursor-default'
                : 'bg-gold-400 text-white active:scale-95'
            }`}
          >
            {isAdded ? '✓' : '+ Add'}
          </button>
          <button
            onClick={onExpand}
            className="flex items-center gap-0.5 text-[10px] text-charcoal-700/40"
          >
            {dish.ingredients.length} ingr.
            <ChevronDown
              size={11}
              className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-cream-100 pt-3 space-y-3">
          {/* Meal type selector */}
          <div>
            <p className="text-[10px] font-semibold text-charcoal-700/50 uppercase tracking-wide mb-1.5">Add to meal</p>
            <div className="flex gap-2 flex-wrap">
              {MEAL_TYPE_OPTIONS.map(mt => (
                <button
                  key={mt}
                  onClick={() => onMealTypeChange(mt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    mealType === mt
                      ? 'bg-charcoal-800 text-white'
                      : 'bg-cream-100 text-charcoal-700/60'
                  }`}
                >
                  {mt}
                </button>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <p className="text-[10px] font-semibold text-charcoal-700/50 uppercase tracking-wide mb-1.5">
              Ingredients ({dish.ingredients.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {dish.ingredients.map(ing => (
                <span
                  key={ing}
                  className="text-[10px] bg-cream-100 text-charcoal-700 px-2 py-1 rounded-full"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <p className="text-[10px] font-semibold text-charcoal-700/50 uppercase tracking-wide mb-1.5">
              Steps
            </p>
            <ol className="space-y-1">
              {dish.steps.map((step, i) => (
                <li key={i} className="text-xs text-charcoal-700/70 flex gap-2">
                  <span className="text-gold-400 font-bold flex-shrink-0">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {!isAdded && (
            <button
              onClick={onAdd}
              className="w-full bg-gold-400 text-white font-semibold py-2.5 rounded-xl text-sm active:scale-95 transition-transform"
            >
              Add to {mealType}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
