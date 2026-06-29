'use client'

import { createPortal } from 'react-dom'
import { X, LayoutTemplate, ChevronRight } from 'lucide-react'
import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'

type Props = {
  onSelect: (templateId: string) => void
  onDismiss: () => void
}

export default function TemplatePicker({ onSelect, onDismiss }: Props) {
  const { state } = useApp()
  const router = useRouter()

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-cream-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-gold-100 rounded-xl p-2">
              <LayoutTemplate size={16} className="text-gold-500" />
            </div>
            <h2 className="font-semibold text-charcoal-800 text-base">Use a Template</h2>
          </div>
          <button onClick={onDismiss} className="text-charcoal-700/40">
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-4 pb-10">
          {state.templates.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-charcoal-800 font-medium mb-1">No templates yet</p>
              <p className="text-charcoal-700/50 text-sm mb-5 leading-relaxed">
                Save any Shabbos plan as a template to reuse it next time.
              </p>
              <button
                onClick={() => { onDismiss(); router.push('/templates') }}
                className="text-gold-500 text-sm font-medium"
              >
                Go to Templates →
              </button>
            </div>
          ) : (
            <div className="space-y-2.5 mt-1">
              {state.templates.map(tmpl => (
                <button
                  key={tmpl.id}
                  onClick={() => onSelect(tmpl.id)}
                  className="w-full text-left bg-cream-50 rounded-2xl border border-cream-200 p-4 hover:border-gold-300 transition-colors active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-charcoal-800 text-sm">{tmpl.name}</p>
                      {tmpl.description && (
                        <p className="text-xs text-charcoal-700/50 mt-0.5 truncate">{tmpl.description}</p>
                      )}
                      <div className="flex gap-3 mt-1.5 text-[10px] text-charcoal-700/40">
                        {tmpl.includeMenu && <span>{tmpl.menuItems.length} dishes</span>}
                        {tmpl.includeTasks && <span>{tmpl.tasks.length} tasks</span>}
                        {tmpl.lastUsedAt && (
                          <span>Last used {new Date(tmpl.lastUsedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        )}
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-charcoal-700/30 ml-3 flex-shrink-0" />
                  </div>
                </button>
              ))}

              <button
                onClick={() => { onDismiss(); router.push('/templates') }}
                className="w-full text-center text-gold-500 text-sm font-medium py-3"
              >
                Manage templates →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
