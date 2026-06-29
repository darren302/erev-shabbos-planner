'use client'

import { groupBySection } from '@/lib/learning/filterLearningContent'
import { LearningContentItem } from '@/lib/learning/learningTypes'
import LearningContentCard from './LearningContentCard'

interface LearningFeedProps {
  items: LearningContentItem[]
  savedIds: string[]
  onToggleSave: (id: string) => void
}

const SECTIONS = [
  { key: 'parsha', label: "This Week's Parsha", emoji: '📖' },
  { key: 'table', label: 'Shabbos Table', emoji: '🕯️' },
  { key: 'halacha', label: 'Shabbos Halacha', emoji: '⚖️' },
  { key: 'erevPrep', label: 'Erev Shabbos Prep', emoji: '📋' },
  { key: 'kids', label: 'For the Kids', emoji: '✨' },
  { key: 'other', label: 'Yom Tov & Simchos', emoji: '🎉' },
] as const

export default function LearningFeed({ items, savedIds, onToggleSave }: LearningFeedProps) {
  const grouped = groupBySection(items)

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center gap-4">
        <p className="text-charcoal-700/40 text-sm">
          Choose your favorite sources to start building your Shabbos learning feed.
        </p>
        <button className="border border-gold-500 text-gold-500 text-sm px-4 py-2 rounded-md hover:bg-gold-500/10 transition-colors">
          Customize Learning
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {SECTIONS.map(({ key, label, emoji }) => {
        const sectionItems = grouped[key]
        if (!sectionItems || sectionItems.length === 0) return null

        return (
          <section key={key}>
            <h2 className="text-xs uppercase tracking-widest text-charcoal-700/50 mb-3 px-4">
              {emoji} {label}
            </h2>
            <div className="overflow-x-auto">
              <div className="flex gap-3 snap-x snap-mandatory px-4 pb-2">
                {sectionItems.map((item) => (
                  <div key={item.id} className="w-72 shrink-0 snap-start">
                    <LearningContentCard
                      item={item}
                      isSaved={savedIds.includes(item.id)}
                      onToggleSave={() => onToggleSave(item.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
