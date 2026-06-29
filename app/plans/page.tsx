'use client'

import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/store'
import { format, parseISO } from 'date-fns'
import { Copy, Trash2, ChevronRight, Plus } from 'lucide-react'

export default function SavedPlans() {
  const { state, dispatch } = useApp()
  const router = useRouter()

  return (
    <div className="px-4 pt-12 pb-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">Plans</p>
          <h1 className="text-2xl font-bold text-charcoal-800">Saved Plans</h1>
          <p className="text-charcoal-700/50 text-sm mt-0.5">
            {state.plans.length} plan{state.plans.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => router.push('/create')}
          className="bg-gold-400 text-white p-2.5 rounded-xl mt-1"
        >
          <Plus size={18} />
        </button>
      </div>

      {state.plans.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">📋</div>
          <p className="text-charcoal-700/50 text-sm mb-4">No plans yet.</p>
          <button
            onClick={() => router.push('/create')}
            className="bg-gold-400 text-white font-semibold px-6 py-3 rounded-2xl text-sm"
          >
            Create First Plan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {state.plans.map(plan => {
            const done = plan.tasks.filter(t => t.completed).length
            const total = plan.tasks.length
            const grocDone = plan.groceryList.filter(g => g.checked).length
            const grocTotal = plan.groceryList.length
            const isActive = plan.id === state.activePlanId

            let dateLabel = plan.shabbosDate
            try {
              dateLabel = format(parseISO(plan.shabbosDate), 'MMMM d, yyyy')
            } catch {}

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl border p-4 ${
                  isActive ? 'border-gold-300 ring-1 ring-gold-200' : 'border-cream-200'
                }`}
              >
                <div
                  className="cursor-pointer"
                  onClick={() => {
                    dispatch({ type: 'SET_ACTIVE_PLAN', id: plan.id })
                    router.push(`/plans/${plan.id}`)
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-charcoal-800 text-sm">{dateLabel}</h3>
                        {isActive && (
                          <span className="text-[10px] bg-gold-100 text-gold-600 px-2 py-0.5 rounded-full font-semibold">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-charcoal-700/50 mt-0.5">
                        {plan.template || 'Custom'} · 🕯️ {plan.candleLightingTime}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-charcoal-700/30 mt-0.5 flex-shrink-0" />
                  </div>

                  <div className="flex gap-3 text-xs text-charcoal-700/50 mb-2.5">
                    <span>{plan.guests.length} guests</span>
                    <span>{plan.menuItems.length} dishes</span>
                    <span>{done}/{total} tasks</span>
                    <span>{grocDone}/{grocTotal} grocery</span>
                  </div>

                  {total > 0 && (
                    <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-400 rounded-full"
                        style={{ width: `${Math.round((done / total) * 100)}%` }}
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-3 pt-3 border-t border-cream-100">
                  <button
                    onClick={() => {
                      dispatch({ type: 'DUPLICATE_PLAN', id: plan.id })
                      router.push('/')
                    }}
                    className="flex items-center gap-1.5 text-xs text-charcoal-700/60 bg-cream-100 px-3 py-1.5 rounded-lg"
                  >
                    <Copy size={12} /> Duplicate
                  </button>
                  <button
                    onClick={() => {
                      if (typeof window !== 'undefined' && window.confirm('Delete this plan?')) {
                        dispatch({ type: 'DELETE_PLAN', id: plan.id })
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs text-red-400 bg-red-50 px-3 py-1.5 rounded-lg ml-auto"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
