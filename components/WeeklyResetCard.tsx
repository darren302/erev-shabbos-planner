'use client'

import { useState } from 'react'
import { Sparkles, Copy, LayoutTemplate, Bookmark, ChevronRight } from 'lucide-react'
import { useApp } from '@/lib/store'
import { Plan } from '@/lib/data'
import { createNewPlan } from '@/lib/data'
import { nextFridayDate } from '@/lib/plans/weeklyReset'
import SaveTemplateModal from './SaveTemplateModal'
import TemplatePicker from './TemplatePicker'

type Props = {
  lastPlan: Plan
}

export default function WeeklyResetCard({ lastPlan }: Props) {
  const { dispatch } = useApp()
  const [showSaveTemplate, setShowSaveTemplate] = useState(false)
  const [showTemplatePicker, setShowTemplatePicker] = useState(false)
  const [showGuestPrompt, setShowGuestPrompt] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleStartFresh() {
    const nextFriday = nextFridayDate()
    const newPlan = createNewPlan(nextFriday, '')
    dispatch({ type: 'CREATE_PLAN', shabbosDate: nextFriday, candleLightingTime: '' })
  }

  function handleDuplicatePrompt() {
    setShowGuestPrompt(true)
  }

  function handleDuplicate(includeGuests: boolean) {
    dispatch({ type: 'DUPLICATE_PLAN_FOR_NEXT_WEEK', planId: lastPlan.id, includeGuests })
    setShowGuestPrompt(false)
    dispatch({ type: 'ARCHIVE_PLAN', planId: lastPlan.id })
  }

  return (
    <>
      <div className="bg-charcoal-800 rounded-2xl p-5 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-gold-300" />
          <span className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Shavua Tov!</span>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight mb-1">
          Ready to plan next Shabbos?
        </h2>
        <p className="text-white/50 text-sm mb-5 leading-relaxed">
          Start fresh, duplicate last week, or use a saved template.
        </p>

        <div className="space-y-2.5">
          <button
            onClick={handleStartFresh}
            className="w-full flex items-center gap-3 bg-gold-400 text-white font-semibold py-3.5 px-4 rounded-2xl text-sm active:scale-95 transition-transform"
          >
            <Sparkles size={16} />
            <span className="flex-1 text-left">Start Fresh</span>
            <ChevronRight size={14} className="opacity-70" />
          </button>

          <button
            onClick={handleDuplicatePrompt}
            className="w-full flex items-center gap-3 bg-white/10 text-white font-medium py-3.5 px-4 rounded-2xl text-sm active:scale-95 transition-transform"
          >
            <Copy size={16} className="text-gold-300" />
            <span className="flex-1 text-left">Duplicate Last Week</span>
            <ChevronRight size={14} className="opacity-40" />
          </button>

          <button
            onClick={() => setShowTemplatePicker(true)}
            className="w-full flex items-center gap-3 bg-white/10 text-white font-medium py-3.5 px-4 rounded-2xl text-sm active:scale-95 transition-transform"
          >
            <LayoutTemplate size={16} className="text-gold-300" />
            <span className="flex-1 text-left">Use a Template</span>
            <ChevronRight size={14} className="opacity-40" />
          </button>

          <button
            onClick={() => setShowSaveTemplate(true)}
            className="w-full flex items-center gap-3 bg-white/5 text-white/60 font-medium py-3 px-4 rounded-2xl text-sm active:scale-95 transition-transform border border-white/10"
          >
            <Bookmark size={14} className="text-white/40" />
            <span className="flex-1 text-left text-xs">Save last week as template</span>
          </button>
        </div>
      </div>

      {/* Guest include prompt */}
      {showGuestPrompt && (
        <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-6 pb-10 shadow-2xl">
            <h3 className="font-semibold text-charcoal-800 text-base mb-1">Duplicate Last Week</h3>
            <p className="text-sm text-charcoal-700/60 mb-5">Include guests from last Shabbos?</p>
            <div className="space-y-2.5">
              <button
                onClick={() => handleDuplicate(true)}
                className="w-full bg-gold-400 text-white font-semibold py-3.5 rounded-2xl text-sm active:scale-95 transition-transform"
              >
                Yes, include guests
              </button>
              <button
                onClick={() => handleDuplicate(false)}
                className="w-full bg-cream-100 text-charcoal-800 font-medium py-3.5 rounded-2xl text-sm active:scale-95 transition-transform"
              >
                No, start with an empty guest list
              </button>
              <button
                onClick={() => setShowGuestPrompt(false)}
                className="w-full text-charcoal-700/40 text-sm py-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showSaveTemplate && (
        <SaveTemplateModal
          plan={lastPlan}
          onSaved={() => setShowSaveTemplate(false)}
          onDismiss={() => setShowSaveTemplate(false)}
        />
      )}

      {showTemplatePicker && (
        <TemplatePicker
          onSelect={templateId => {
            dispatch({ type: 'CREATE_PLAN_FROM_TEMPLATE', templateId })
            dispatch({ type: 'ARCHIVE_PLAN', planId: lastPlan.id })
            setShowTemplatePicker(false)
          }}
          onDismiss={() => setShowTemplatePicker(false)}
        />
      )}
    </>
  )
}
