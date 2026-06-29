'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/store'
import { PLAN_TEMPLATES, TEMPLATE_GROUPS } from '@/lib/data'
import { ChevronLeft, Check } from 'lucide-react'

function nextFriday(): string {
  const d = new Date()
  const day = d.getDay()
  const daysUntilFriday = day <= 5 ? 5 - day : 6
  d.setDate(d.getDate() + (daysUntilFriday === 0 ? 7 : daysUntilFriday))
  return d.toISOString().slice(0, 10)
}

export default function CreatePlan() {
  const router = useRouter()
  const { dispatch } = useApp()
  const [shabbosDate, setShabbosDate] = useState(nextFriday)
  const [candleTime, setCandleTime] = useState('7:45 PM')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(['standard_shabbos']))
  const [submitting, setSubmitting] = useState(false)

  function toggle(id: string) {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (id === 'start_scratch') {
        // scratch clears everything and selects only itself
        return next.has('start_scratch') && next.size === 1 ? new Set() : new Set(['start_scratch'])
      }
      // selecting any real template deselects scratch
      next.delete('start_scratch')
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    const templateIds = selectedIds.has('start_scratch') || selectedIds.size === 0
      ? undefined
      : Array.from(selectedIds)
    dispatch({ type: 'CREATE_PLAN', shabbosDate, candleLightingTime: candleTime, templateIds })
    setTimeout(() => router.push('/'), 300)
  }

  const count = selectedIds.has('start_scratch') ? 0 : selectedIds.size

  return (
    <div className="px-4 pt-12 pb-28">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1 text-charcoal-700/50 text-sm mb-6"
      >
        <ChevronLeft size={16} /> Back
      </button>

      <div className="mb-8">
        <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">New Plan</p>
        <h1 className="text-2xl font-bold text-charcoal-800">Plan Your Shabbos</h1>
        <p className="text-charcoal-700/50 text-sm mt-1">From chaos to candle lighting.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date */}
        <div>
          <label className="block text-xs font-semibold text-charcoal-700/70 uppercase tracking-wide mb-2">
            Shabbos Date
          </label>
          <input
            type="date"
            value={shabbosDate}
            onChange={e => setShabbosDate(e.target.value)}
            className="w-full bg-white border border-cream-200 rounded-2xl px-4 py-3 text-charcoal-800 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
        </div>

        {/* Candle lighting */}
        <div>
          <label className="block text-xs font-semibold text-charcoal-700/70 uppercase tracking-wide mb-2">
            Candle Lighting Time
          </label>
          <input
            type="text"
            value={candleTime}
            onChange={e => setCandleTime(e.target.value)}
            placeholder="e.g. 7:45 PM"
            className="w-full bg-white border border-cream-200 rounded-2xl px-4 py-3 text-charcoal-800 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
          />
          <p className="text-xs text-charcoal-700/40 mt-1.5 px-1">Enter your local candle lighting time</p>
        </div>

        {/* Template multi-picker */}
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <label className="text-xs font-semibold text-charcoal-700/70 uppercase tracking-wide">
              Menu Templates
            </label>
            {count > 0 && (
              <span className="text-xs text-gold-500 font-semibold">
                {count} selected — menus will be combined
              </span>
            )}
          </div>

          <div className="space-y-5">
            {TEMPLATE_GROUPS.map(group => {
              const groupTemplates = PLAN_TEMPLATES.filter(t => t.category === group.id)
              if (!groupTemplates.length) return null
              return (
                <div key={group.id}>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-charcoal-700/40 mb-2 px-1">
                    {group.label}
                  </p>
                  <div className="space-y-2">
                    {groupTemplates.map(t => {
                      const selected = selectedIds.has(t.id)
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => toggle(t.id)}
                          className={`w-full text-left bg-white border rounded-2xl px-4 py-3.5 transition-all ${
                            selected
                              ? 'border-gold-400 ring-2 ring-gold-200'
                              : 'border-cream-200 active:border-gold-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-charcoal-800 leading-snug">
                                {t.name}
                              </div>
                              <div className="text-xs text-charcoal-700/50 mt-0.5 leading-snug">
                                {t.subtitle}
                              </div>
                            </div>
                            <div className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              selected
                                ? 'bg-gold-400 border-gold-400'
                                : 'border-cream-300'
                            }`}>
                              {selected && <Check size={11} className="text-white" strokeWidth={3} />}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gold-400 disabled:opacity-50 text-white font-semibold py-4 rounded-2xl text-sm shadow-md active:scale-95 transition-all"
        >
          {submitting ? 'Creating…' : count > 1 ? `Create Plan (${count} templates)` : 'Create Plan'}
        </button>
      </form>
    </div>
  )
}
