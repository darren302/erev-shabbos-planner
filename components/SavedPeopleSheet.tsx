'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Users, Check } from 'lucide-react'
import { useApp } from '@/lib/store'
import { SavedPerson, PersonGroup } from '@/lib/data'

interface Props {
  planId: string
  existingGuestNames: Set<string>
  onDismiss: () => void
}

const GROUP_ORDER: PersonGroup[] = ['Family', 'Friends']

export default function SavedPeopleSheet({ planId, existingGuestNames, onDismiss }: Props) {
  const { state, dispatch } = useApp()
  const [mounted, setMounted] = useState(false)
  const [selected, setSelected] = useState<Set<string>>(new Set())

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  const groups = GROUP_ORDER.reduce<Record<PersonGroup, SavedPerson[]>>(
    (acc, g) => {
      acc[g] = state.savedPeople.filter(p => p.group === g)
      return acc
    },
    { Family: [], Friends: [] }
  )

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const confirm = () => {
    if (selected.size === 0) return
    dispatch({ type: 'ADD_GUESTS_FROM_SAVED', planId, personIds: Array.from(selected) })
    onDismiss()
  }

  const hasPeople = state.savedPeople.length > 0

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50" onClick={onDismiss}>
      <div
        className="bg-white w-full max-w-md rounded-t-3xl p-6 max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-charcoal-800">Add from Saved People</h3>
          <button onClick={onDismiss} className="p-1 text-charcoal-700/40 hover:text-charcoal-700">
            <X size={20} />
          </button>
        </div>

        {!hasPeople ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8 gap-3">
            <Users size={32} className="text-charcoal-700/20" />
            <p className="text-sm text-charcoal-700/50 leading-relaxed">
              No saved people yet.<br />Add family members and friends in the People tab.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-5">
            {GROUP_ORDER.map(group => {
              const people = groups[group]
              if (people.length === 0) return null
              return (
                <div key={group}>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal-700/40 mb-2">{group}</p>
                  <div className="bg-cream-50 rounded-2xl border border-cream-200 overflow-hidden">
                    {people.map((person, idx) => {
                      const alreadyAdded = existingGuestNames.has(person.name.toLowerCase())
                      const isSelected = selected.has(person.id)
                      return (
                        <button
                          key={person.id}
                          disabled={alreadyAdded}
                          onClick={() => toggle(person.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                            idx < people.length - 1 ? 'border-b border-cream-100' : ''
                          } ${alreadyAdded ? 'opacity-40' : 'active:bg-cream-100'}`}
                        >
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                            isSelected ? 'bg-gold-400 text-white' : 'bg-gold-100 text-gold-600'
                          }`}>
                            {isSelected ? <Check size={16} /> : person.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-charcoal-800">{person.name}</p>
                            <p className="text-xs text-charcoal-700/40">
                              {person.role} · {person.isAdult ? 'Adult' : 'Child'}
                              {person.dietaryNotes ? ` · ${person.dietaryNotes}` : ''}
                            </p>
                          </div>
                          {alreadyAdded && (
                            <span className="text-[10px] text-charcoal-700/30 font-medium">Added</span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {hasPeople && (
          <div className="pt-4 flex gap-2">
            <button
              onClick={onDismiss}
              className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-3 rounded-2xl text-sm"
            >
              Cancel
            </button>
            <button
              onClick={confirm}
              disabled={selected.size === 0}
              className="flex-1 bg-gold-400 text-white font-semibold py-3 rounded-2xl text-sm disabled:opacity-40"
            >
              Add {selected.size > 0 ? `${selected.size} ` : ''}Guest{selected.size !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
