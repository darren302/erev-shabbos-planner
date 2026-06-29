'use client'

import { useState } from 'react'
import { Plus, Trash2, Pencil, X, Check, Users, Heart } from 'lucide-react'
import { useApp } from '@/lib/store'
import { SavedPerson, PersonGroup, FAMILY_ROLES, FRIEND_ROLES } from '@/lib/data'

type FormMode = { type: 'add'; group: PersonGroup } | { type: 'edit'; person: SavedPerson } | null

function PersonForm({
  mode,
  onDone,
}: {
  mode: Exclude<FormMode, null>
  onDone: () => void
}) {
  const { dispatch } = useApp()
  const initial = mode.type === 'edit' ? mode.person : null
  const group: PersonGroup = mode.type === 'edit' ? mode.person.group : mode.group

  const [name, setName] = useState(initial?.name ?? '')
  const [role, setRole] = useState(initial?.role ?? (group === 'Family' ? 'Father' : 'Friend'))
  const [isAdult, setIsAdult] = useState(initial?.isAdult ?? true)
  const [dietaryNotes, setDietaryNotes] = useState(initial?.dietaryNotes ?? '')

  const roles = group === 'Family' ? FAMILY_ROLES : FRIEND_ROLES

  const submit = () => {
    if (!name.trim()) return
    if (mode.type === 'add') {
      dispatch({ type: 'ADD_SAVED_PERSON', person: { name: name.trim(), group, role, isAdult, dietaryNotes: dietaryNotes.trim() || undefined } })
    } else {
      dispatch({ type: 'UPDATE_SAVED_PERSON', person: { ...mode.person, name: name.trim(), role, isAdult, dietaryNotes: dietaryNotes.trim() || undefined } })
    }
    onDone()
  }

  return (
    <div className="bg-white rounded-2xl border border-cream-200 p-4 space-y-3">
      <p className="text-xs font-semibold text-gold-500 uppercase tracking-widest">
        {mode.type === 'add' ? `Add ${group} Member` : 'Edit Person'}
      </p>

      <input
        placeholder="Full name"
        value={name}
        onChange={e => setName(e.target.value)}
        autoFocus
        className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
      />

      <div>
        <p className="text-xs text-charcoal-700/50 mb-1.5">Role</p>
        <div className="flex flex-wrap gap-1.5">
          {roles.map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                role === r ? 'bg-gold-400 text-white' : 'bg-cream-100 text-charcoal-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setIsAdult(true)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${isAdult ? 'bg-gold-400 text-white' : 'bg-cream-100 text-charcoal-700'}`}
        >
          Adult
        </button>
        <button
          type="button"
          onClick={() => setIsAdult(false)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${!isAdult ? 'bg-gold-400 text-white' : 'bg-cream-100 text-charcoal-700'}`}
        >
          Child
        </button>
      </div>

      <input
        placeholder="Dietary notes (optional)"
        value={dietaryNotes}
        onChange={e => setDietaryNotes(e.target.value)}
        className="w-full border border-cream-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
      />

      <div className="flex gap-2 pt-1">
        <button
          onClick={onDone}
          className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-2.5 rounded-xl text-sm"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          disabled={!name.trim()}
          className="flex-1 bg-gold-400 text-white font-semibold py-2.5 rounded-xl text-sm disabled:opacity-40"
        >
          {mode.type === 'add' ? 'Save' : 'Update'}
        </button>
      </div>
    </div>
  )
}

function GroupSection({
  group,
  people,
  formMode,
  setFormMode,
  onDelete,
  icon,
}: {
  group: PersonGroup
  people: SavedPerson[]
  formMode: FormMode
  setFormMode: (m: FormMode) => void
  onDelete: (id: string) => void
  icon: React.ReactNode
}) {
  const isAdding = formMode?.type === 'add' && formMode.group === group

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="font-semibold text-charcoal-800 text-sm">{group}</h2>
          {people.length > 0 && (
            <span className="text-xs text-charcoal-700/40">({people.length})</span>
          )}
        </div>
        <button
          onClick={() => setFormMode(isAdding ? null : { type: 'add', group })}
          className="flex items-center gap-1 text-gold-500 text-xs font-semibold"
        >
          {isAdding ? <X size={14} /> : <Plus size={14} />}
          {isAdding ? 'Cancel' : `Add ${group === 'Family' ? 'member' : 'friend'}`}
        </button>
      </div>

      {isAdding && (
        <div className="mb-3">
          <PersonForm mode={{ type: 'add', group }} onDone={() => setFormMode(null)} />
        </div>
      )}

      {people.length === 0 && !isAdding ? (
        <div className="bg-white rounded-2xl border border-cream-200 border-dashed p-5 text-center text-sm text-charcoal-700/30">
          No {group.toLowerCase()} saved yet
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
          {people.map((person, idx) => {
            const isEditing = formMode?.type === 'edit' && formMode.person.id === person.id
            return (
              <div key={person.id}>
                <div className={`flex items-center gap-3 px-4 py-3.5 ${idx < people.length - 1 ? 'border-b border-cream-100' : ''}`}>
                  <div className="w-9 h-9 rounded-full bg-gold-100 flex items-center justify-center text-sm font-bold text-gold-600 flex-shrink-0">
                    {person.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal-800 truncate">{person.name}</p>
                    <p className="text-xs text-charcoal-700/40">
                      {person.role} · {person.isAdult ? 'Adult' : 'Child'}
                      {person.dietaryNotes ? ` · ${person.dietaryNotes}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => setFormMode(isEditing ? null : { type: 'edit', person })}
                      className="p-1.5 text-charcoal-700/30 hover:text-gold-500 transition-colors"
                    >
                      {isEditing ? <X size={15} /> : <Pencil size={15} />}
                    </button>
                    <button
                      onClick={() => onDelete(person.id)}
                      className="p-1.5 text-charcoal-700/30 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                {isEditing && (
                  <div className="px-4 py-3 border-t border-cream-100 bg-cream-50">
                    <PersonForm mode={{ type: 'edit', person }} onDone={() => setFormMode(null)} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function PeoplePage() {
  const { state, dispatch } = useApp()
  const [formMode, setFormMode] = useState<FormMode>(null)

  const family = state.savedPeople.filter(p => p.group === 'Family')
  const friends = state.savedPeople.filter(p => p.group === 'Friends')

  const onDelete = (id: string) => {
    dispatch({ type: 'DELETE_SAVED_PERSON', personId: id })
    setFormMode(null)
  }

  return (
    <div className="px-4 pt-12 pb-6 space-y-6">
      <div className="mb-2">
        <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">Erev</p>
        <h1 className="text-2xl font-bold text-charcoal-800 leading-tight">My People</h1>
        <p className="text-charcoal-700/50 text-sm mt-0.5">Save family and friends to add them quickly when planning Shabbos.</p>
      </div>

      <GroupSection
        group="Family"
        people={family}
        formMode={formMode}
        setFormMode={setFormMode}
        onDelete={onDelete}
        icon={<Heart size={16} className="text-gold-400" />}
      />

      <GroupSection
        group="Friends"
        people={friends}
        formMode={formMode}
        setFormMode={setFormMode}
        onDelete={onDelete}
        icon={<Users size={16} className="text-gold-400" />}
      />
    </div>
  )
}
