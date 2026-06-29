'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import {
  LearningPreference,
  LearningCategory,
  LearningContentType,
  LearningDepth,
} from '@/lib/learning/learningTypes'
import { TRUSTED_SOURCES } from '@/lib/learning/trustedSources'

const CATEGORY_LABELS: Record<LearningCategory, string> = {
  weekly_parsha: 'Weekly Parsha',
  shabbos_halacha: 'Shabbos Halacha',
  erev_shabbos_prep: 'Erev Shabbos Prep',
  shabbos_table_divrei_torah: 'Shabbos Table',
  kids_family: 'Kids & Family',
  inspiration_hashkafa: 'Inspiration',
  zemiros: 'Zemiros',
  hachnasas_orchim: 'Hosting / Guests',
  yom_tov: 'Yom Tov',
  simcha_planning: 'Simcha Planning',
  recipes: 'Recipes',
  halacha_q_and_a: 'Halacha Q&A',
}

const ALL_CATEGORIES: LearningCategory[] = [
  'weekly_parsha',
  'shabbos_halacha',
  'erev_shabbos_prep',
  'shabbos_table_divrei_torah',
  'kids_family',
  'inspiration_hashkafa',
  'zemiros',
  'hachnasas_orchim',
  'yom_tov',
  'simcha_planning',
  'recipes',
  'halacha_q_and_a',
]

const CONTENT_TYPE_LABELS: Record<LearningContentType, string> = {
  article: 'Articles',
  audio: 'Audio',
  video: 'Video',
  source_sheet: 'Source Sheets',
  recipe: 'Recipes',
  halacha_q_and_a: 'Halacha Q&A',
  printable: 'Printable',
}

const ALL_CONTENT_TYPES: LearningContentType[] = [
  'article',
  'audio',
  'video',
  'source_sheet',
  'recipe',
  'halacha_q_and_a',
  'printable',
]

const DEPTH_LABELS: Record<LearningDepth, string> = {
  quick: 'Quick · 2–5 min',
  standard: 'Standard · 5–15 min',
  in_depth: 'In-depth · 15+ min',
  family_friendly: 'Family-friendly',
  advanced: 'Advanced',
}

const ALL_DEPTHS: LearningDepth[] = ['quick', 'standard', 'in_depth', 'family_friendly', 'advanced']

interface LearningPreferencesProps {
  preferences: LearningPreference
  onUpdate: (patch: Partial<LearningPreference>) => void
  onClose: () => void
}

export default function LearningPreferences({
  preferences,
  onUpdate,
  onClose,
}: LearningPreferencesProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  function toggleSource(id: string) {
    const current = preferences.enabledSourceIds
    const next = current.includes(id) ? current.filter(s => s !== id) : [...current, id]
    onUpdate({ enabledSourceIds: next })
  }

  function toggleCategory(cat: LearningCategory) {
    const current = preferences.enabledCategories
    const next = current.includes(cat) ? current.filter(c => c !== cat) : [...current, cat]
    onUpdate({ enabledCategories: next })
  }

  function toggleContentType(ct: LearningContentType) {
    const current = preferences.enabledContentTypes
    const next = current.includes(ct) ? current.filter(c => c !== ct) : [...current, ct]
    onUpdate({ enabledContentTypes: next })
  }

  function setDepth(depth: LearningDepth) {
    onUpdate({ preferredDepth: depth })
  }

  if (!mounted) return null

  const sheet = (
    <div
      className="fixed inset-0 z-[9999] flex items-end"
      style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="w-full overflow-y-auto"
        style={{
          maxHeight: '92vh',
          backgroundColor: '#fdf8f0',
          borderTopLeftRadius: '1.25rem',
          borderTopRightRadius: '1.25rem',
          paddingBottom: 'env(safe-area-inset-bottom, 1.5rem)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 pt-5 pb-3"
          style={{ borderBottom: '1px solid #e8dfc8' }}
        >
          <h2
            className="text-lg font-semibold"
            style={{ color: '#3b2a1a', fontFamily: 'Georgia, serif' }}
          >
            Learning Preferences
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-full"
            style={{ backgroundColor: '#e8dfc8', color: '#7a5c3a' }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 pt-5 space-y-8 pb-2">
          {/* Section 1: Learning Sources */}
          <section>
            <h3
              className="text-sm font-semibold uppercase tracking-wide mb-3"
              style={{ color: '#9a7a52' }}
            >
              Learning Sources
            </h3>
            <div className="space-y-3">
              {TRUSTED_SOURCES.map(source => {
                const enabled = preferences.enabledSourceIds.includes(source.id)
                return (
                  <div
                    key={source.id}
                    className="flex items-center justify-between gap-3"
                    style={{
                      backgroundColor: '#fff',
                      borderRadius: '0.75rem',
                      padding: '0.75rem 1rem',
                      border: '1px solid #e8dfc8',
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{ color: '#3b2a1a' }}
                      >
                        {source.name}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: '#9a7a52', lineHeight: '1.4' }}
                      >
                        {source.description}
                      </p>
                    </div>
                    {/* Toggle switch */}
                    <button
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => toggleSource(source.id)}
                      className="relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none"
                      style={{
                        backgroundColor: enabled ? '#c9a84c' : '#d1c9b8',
                      }}
                    >
                      <span
                        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                        style={{
                          transform: enabled ? 'translateX(1.25rem)' : 'translateX(0)',
                        }}
                      />
                    </button>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Section 2: Topics */}
          <section>
            <h3
              className="text-sm font-semibold uppercase tracking-wide mb-3"
              style={{ color: '#9a7a52' }}
            >
              Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_CATEGORIES.map(cat => {
                const selected = preferences.enabledCategories.includes(cat)
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 focus:outline-none"
                    style={{
                      backgroundColor: selected ? '#c9a84c' : '#ede5d4',
                      color: selected ? '#fff' : '#7a5c3a',
                      border: selected ? '1px solid #b8963a' : '1px solid #d8cfb8',
                    }}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                )
              })}
            </div>
          </section>

          {/* Section 3: Format */}
          <section>
            <h3
              className="text-sm font-semibold uppercase tracking-wide mb-3"
              style={{ color: '#9a7a52' }}
            >
              Format
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_CONTENT_TYPES.map(ct => {
                const selected = preferences.enabledContentTypes.includes(ct)
                return (
                  <button
                    key={ct}
                    onClick={() => toggleContentType(ct)}
                    className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 focus:outline-none"
                    style={{
                      backgroundColor: selected ? '#c9a84c' : '#ede5d4',
                      color: selected ? '#fff' : '#7a5c3a',
                      border: selected ? '1px solid #b8963a' : '1px solid #d8cfb8',
                    }}
                  >
                    {CONTENT_TYPE_LABELS[ct]}
                  </button>
                )
              })}
            </div>
          </section>

          {/* Section 4: Learning Depth */}
          <section>
            <h3
              className="text-sm font-semibold uppercase tracking-wide mb-3"
              style={{ color: '#9a7a52' }}
            >
              Learning Depth
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_DEPTHS.map(depth => {
                const selected = preferences.preferredDepth === depth
                return (
                  <button
                    key={depth}
                    onClick={() => setDepth(depth)}
                    className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 focus:outline-none"
                    style={{
                      backgroundColor: selected ? '#c9a84c' : '#ede5d4',
                      color: selected ? '#fff' : '#7a5c3a',
                      border: selected ? '1px solid #b8963a' : '1px solid #d8cfb8',
                    }}
                  >
                    {DEPTH_LABELS[depth]}
                  </button>
                )
              })}
            </div>
          </section>
        </div>

        {/* Done button + disclaimer */}
        <div className="px-5 pt-4 pb-5 space-y-3">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl text-base font-semibold text-white transition-opacity duration-150 active:opacity-80 focus:outline-none"
            style={{ backgroundColor: '#c9a84c' }}
          >
            Done
          </button>
          <p
            className="text-center text-xs"
            style={{ color: '#9a7a52' }}
          >
            For practical halacha, always ask your rav.
          </p>
        </div>
      </div>
    </div>
  )

  return createPortal(sheet, document.body)
}
