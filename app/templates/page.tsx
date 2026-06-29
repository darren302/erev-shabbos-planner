'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LayoutTemplate, Plus } from 'lucide-react'
import { useApp } from '@/lib/store'
import TemplateCard from '@/components/TemplateCard'

export default function TemplatesPage() {
  const { state, dispatch } = useApp()
  const router = useRouter()

  function handleUse(templateId: string) {
    dispatch({ type: 'CREATE_PLAN_FROM_TEMPLATE', templateId })
    router.push('/')
  }

  return (
    <div className="px-4 pt-12 pb-6">
      <div className="mb-6">
        <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">Erev</p>
        <h1 className="text-2xl font-bold text-charcoal-800 leading-tight">Templates</h1>
        <p className="text-charcoal-700/50 text-sm mt-0.5">Saved Shabbos plans you can reuse</p>
      </div>

      {state.templates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center px-6">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-lg font-semibold text-charcoal-800 mb-2">No templates yet</h2>
          <p className="text-charcoal-700/50 text-sm leading-relaxed mb-6">
            After Shabbos, save your plan as a template. Then reuse it in seconds the following week.
          </p>
          <button
            onClick={() => router.push('/')}
            className="bg-gold-400 text-white font-semibold px-6 py-3 rounded-2xl text-sm active:scale-95 transition-transform"
          >
            Go to My Plan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {state.templates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              onUse={() => handleUse(template.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
