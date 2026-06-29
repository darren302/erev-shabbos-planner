'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/store'
import { MENU_TEMPLATES } from '@/lib/data'
import { ChevronLeft, Check } from 'lucide-react'

const TEMPLATES = Object.keys(MENU_TEMPLATES)

const TEMPLATE_DESC: Record<string, string> = {
  'Simple Shabbos': 'Roast chicken, soup, kugel, challah. Easy and classic.',
  'Standard Shabbos': 'Gefilte fish, brisket, salads, cholent. The full spread.',
  'Last-Minute Shabbos': 'Rotisserie chicken, deli, store-bought. Ready fast.',
}

export default function CreatePlan() {
  const router = useRouter()
  const { dispatch } = useApp()
  const [shabbosDate, setShabbosDate] = useState('')
  const [candleTime, setCandleTime] = useState('7:45 PM')
  const [template, setTemplate] = useState<string | undefined>('Standard Shabbos')
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!shabbosDate) return
    setSubmitting(true)
    dispatch({ type: 'CREATE_PLAN', shabbosDate, candleLightingTime: candleTime, template })
    setTimeout(() => router.push('/'), 300)
  }

  return (
    <div className="px-4 pt-12 pb-8">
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
            required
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

        {/* Template */}
        <div>
          <label className="block text-xs font-semibold text-charcoal-700/70 uppercase tracking-wide mb-2">
            Menu Template
          </label>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setTemplate(undefined)}
              className={`w-full text-left bg-white border rounded-2xl px-4 py-3.5 transition-all ${
                template === undefined
                  ? 'border-gold-400 ring-2 ring-gold-200'
                  : 'border-cream-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-charcoal-800">Start from Scratch</div>
                  <div className="text-xs text-charcoal-700/50 mt-0.5">Build your own menu</div>
                </div>
                {template === undefined && <Check size={16} className="text-gold-500" />}
              </div>
            </button>

            {TEMPLATES.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setTemplate(t)}
                className={`w-full text-left bg-white border rounded-2xl px-4 py-3.5 transition-all ${
                  template === t
                    ? 'border-gold-400 ring-2 ring-gold-200'
                    : 'border-cream-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-charcoal-800">{t}</div>
                    <div className="text-xs text-charcoal-700/50 mt-0.5">{TEMPLATE_DESC[t]}</div>
                  </div>
                  {template === t && <Check size={16} className="text-gold-500" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!shabbosDate || submitting}
          className="w-full bg-gold-400 disabled:opacity-50 text-white font-semibold py-4 rounded-2xl text-sm shadow-md active:scale-95 transition-all"
        >
          {submitting ? 'Creating…' : 'Create Plan'}
        </button>
      </form>
    </div>
  )
}
