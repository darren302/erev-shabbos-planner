'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Bookmark } from 'lucide-react'
import { useApp } from '@/lib/store'
import { Plan } from '@/lib/data'

const EXAMPLE_NAMES = [
  'Simple Family Shabbos',
  'Big Friday Night Hosting',
  'Working Friday Plan',
  'Standard Lunch with Guests',
  'Last-Minute Shabbos',
  'Yom Tov-Style Friday Night',
]

type Props = {
  plan: Plan
  onSaved: () => void
  onDismiss: () => void
}

export default function SaveTemplateModal({ plan, onSaved, onDismiss }: Props) {
  const { dispatch } = useApp()
  const [name, setName] = useState(plan.template || '')
  const [description, setDescription] = useState('')
  const [includeMenu, setIncludeMenu] = useState(true)
  const [includeTasks, setIncludeTasks] = useState(true)
  const [includeGroceryList, setIncludeGroceryList] = useState(true)
  const [includeGuests, setIncludeGuests] = useState(false)
  const [mounted, setMounted] = useState(true)

  function handleSave() {
    if (!name.trim()) return
    dispatch({
      type: 'SAVE_TEMPLATE',
      planId: plan.id,
      options: { name: name.trim(), description: description.trim() || undefined, includeMenu, includeTasks, includeGroceryList, includeGuests },
    })
    onSaved()
  }

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-cream-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-gold-100 rounded-xl p-2">
              <Bookmark size={16} className="text-gold-500" />
            </div>
            <h2 className="font-semibold text-charcoal-800 text-base">Save as Template</h2>
          </div>
          <button onClick={onDismiss} className="text-charcoal-700/40 hover:text-charcoal-800">
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5 pb-10">
          {/* Name */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 block mb-2">
              Template Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Simple Family Shabbos"
              className="w-full px-4 py-3 bg-cream-100 rounded-xl text-sm text-charcoal-800 placeholder-charcoal-700/40 outline-none focus:ring-2 focus:ring-gold-300"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {EXAMPLE_NAMES.map(n => (
                <button
                  key={n}
                  onClick={() => setName(n)}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-cream-100 text-charcoal-700/60 border border-cream-200 hover:border-gold-300 transition-colors"
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 block mb-2">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="When do you use this plan?"
              rows={2}
              className="w-full px-4 py-3 bg-cream-100 rounded-xl text-sm text-charcoal-800 placeholder-charcoal-700/40 outline-none focus:ring-2 focus:ring-gold-300 resize-none"
            />
          </div>

          {/* Toggles */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-3">Include</p>
            <div className="space-y-3">
              {[
                { key: 'menu', label: 'Menu & dishes', value: includeMenu, set: setIncludeMenu },
                { key: 'tasks', label: 'Task list', value: includeTasks, set: setIncludeTasks },
                { key: 'grocery', label: 'Grocery list', value: includeGroceryList, set: setIncludeGroceryList },
                { key: 'guests', label: 'Guests', value: includeGuests, set: setIncludeGuests },
              ].map(({ key, label, value, set }) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-charcoal-800">{label}</span>
                  <button
                    onClick={() => set(!value)}
                    className={`relative w-10 h-6 rounded-full transition-colors ${value ? 'bg-gold-400' : 'bg-cream-300'}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? 'translate-x-5' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-cream-50 rounded-xl p-4 border border-cream-200">
            <p className="text-xs text-charcoal-700/50 mb-2">This template will include:</p>
            <div className="grid grid-cols-2 gap-y-1 text-xs text-charcoal-800">
              {includeMenu && <span>• {plan.menuItems.length} menu items</span>}
              {includeTasks && <span>• {plan.tasks.length} tasks</span>}
              {includeGroceryList && <span>• {plan.groceryList.length} grocery items</span>}
              {includeGuests && <span>• {plan.guests.length} guests</span>}
              <span>• {plan.meals.length} meals</span>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={!name.trim()}
            className="w-full bg-gold-400 text-white font-semibold py-3.5 rounded-2xl text-sm active:scale-95 transition-transform disabled:opacity-40"
          >
            Save Template
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
