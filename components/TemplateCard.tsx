'use client'

import { useState } from 'react'
import { Trash2, Copy, Play, Edit2, Check } from 'lucide-react'
import { useApp } from '@/lib/store'
import { PlanTemplate } from '@/lib/templates/templateTypes'
import { format } from 'date-fns'

type Props = {
  template: PlanTemplate
  onUse: () => void
}

export default function TemplateCard({ template, onUse }: Props) {
  const { dispatch } = useApp()
  const [editingName, setEditingName] = useState(false)
  const [name, setName] = useState(template.name)
  const [confirmDelete, setConfirmDelete] = useState(false)

  function handleRename() {
    if (name.trim() && name !== template.name) {
      dispatch({ type: 'UPDATE_TEMPLATE', template: { ...template, name: name.trim(), updatedAt: new Date().toISOString() } })
    }
    setEditingName(false)
  }

  function handleDuplicate() {
    const dup: PlanTemplate = {
      ...template,
      id: Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2),
      name: `${template.name} (copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastUsedAt: undefined,
    }
    dispatch({ type: 'UPDATE_TEMPLATE', template: dup }) // re-use UPDATE to add
  }

  function handleDelete() {
    if (confirmDelete) {
      dispatch({ type: 'DELETE_TEMPLATE', templateId: template.id })
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-cream-200 p-4">
      {/* Title row */}
      <div className="flex items-start justify-between mb-2">
        {editingName ? (
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={e => e.key === 'Enter' && handleRename()}
            className="flex-1 text-sm font-semibold text-charcoal-800 bg-cream-100 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-gold-300 mr-2"
            autoFocus
          />
        ) : (
          <h3 className="font-semibold text-charcoal-800 text-sm flex-1">{template.name}</h3>
        )}
        <button onClick={() => setEditingName(!editingName)} className="text-charcoal-700/30 hover:text-gold-500 transition-colors ml-2 flex-shrink-0">
          <Edit2 size={13} />
        </button>
      </div>

      {template.description && (
        <p className="text-xs text-charcoal-700/50 mb-3 leading-relaxed">{template.description}</p>
      )}

      {/* Stats chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {template.includeMenu && template.menuItems.length > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cream-100 text-charcoal-700/60">
            🍽 {template.menuItems.length} dishes
          </span>
        )}
        {template.includeTasks && template.tasks.length > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cream-100 text-charcoal-700/60">
            ✓ {template.tasks.length} tasks
          </span>
        )}
        {template.includeGroceryList && template.groceryItems.length > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cream-100 text-charcoal-700/60">
            🛒 {template.groceryItems.length} items
          </span>
        )}
        {template.includeGuests && template.guests.length > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cream-100 text-charcoal-700/60">
            👥 {template.guests.length} guests
          </span>
        )}
        {template.meals.length > 0 && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-cream-100 text-charcoal-700/60">
            {template.meals.length} meals
          </span>
        )}
      </div>

      {template.lastUsedAt && (
        <p className="text-[10px] text-charcoal-700/30 mb-3">
          Last used {format(new Date(template.lastUsedAt), 'MMM d, yyyy')}
        </p>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onUse}
          className="flex-1 flex items-center justify-center gap-1.5 bg-gold-400 text-white font-semibold py-2.5 rounded-xl text-xs active:scale-95 transition-transform"
        >
          <Play size={12} />
          Use Template
        </button>
        <button
          onClick={handleDuplicate}
          className="px-3 py-2.5 bg-cream-100 text-charcoal-700/60 rounded-xl text-xs active:scale-95 transition-transform"
          title="Duplicate"
        >
          <Copy size={13} />
        </button>
        <button
          onClick={handleDelete}
          className={`px-3 py-2.5 rounded-xl text-xs active:scale-95 transition-all ${
            confirmDelete ? 'bg-red-500 text-white' : 'bg-cream-100 text-charcoal-700/60'
          }`}
          title={confirmDelete ? 'Tap again to confirm' : 'Delete'}
        >
          {confirmDelete ? <Check size={13} /> : <Trash2 size={13} />}
        </button>
      </div>
    </div>
  )
}
