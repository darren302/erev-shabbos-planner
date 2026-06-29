'use client'

import { useState } from 'react'
import { LEARN_CONTENT, LearnCategory } from '@/lib/data'
import { ExternalLink } from 'lucide-react'

const CATEGORIES: LearnCategory[] = [
  'Cooking',
  'Hosting',
  'Table Setup',
  'Erev Shabbos Logistics',
  'Simchas',
  'Yom Tov',
]

const CATEGORY_EMOJI: Record<LearnCategory, string> = {
  Cooking: '🍲',
  Hosting: '🫶',
  'Table Setup': '🕯️',
  'Erev Shabbos Logistics': '📋',
  Simchas: '🎉',
  'Yom Tov': '✨',
}

const TYPE_LABEL: Record<string, string> = {
  article: 'Article',
  video: 'Video',
  podcast: 'Podcast',
  recipe: 'Recipe',
}

export default function LearnPage() {
  const [activeCategory, setActiveCategory] = useState<LearnCategory | 'All'>('All')

  const featured = LEARN_CONTENT.filter(c => c.featured)
  const allFiltered =
    activeCategory === 'All'
      ? LEARN_CONTENT
      : LEARN_CONTENT.filter(c => c.category === activeCategory)

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="px-4 pt-12 pb-4">
        <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">Learn</p>
        <h1 className="text-2xl font-bold text-charcoal-800">Learning Hub</h1>
        <p className="text-charcoal-700/50 text-sm mt-0.5">Inspiration for every Shabbos</p>
      </div>

      {/* Featured section */}
      {activeCategory === 'All' && (
        <div className="px-4 mb-6">
          <h2 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide mb-3">Featured</h2>
          <div className="space-y-3">
            {featured.map(content => (
              <a
                key={content.id}
                href={content.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-charcoal-800 rounded-2xl p-4 text-white active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-gold-300 text-[10px] font-semibold uppercase tracking-wide">
                    {CATEGORY_EMOJI[content.category]} {content.category}
                  </span>
                </div>
                <h3 className="font-semibold text-white text-sm leading-snug mb-1">{content.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed line-clamp-2">{content.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs bg-white/10 text-white/60 px-2 py-0.5 rounded-full">
                    {TYPE_LABEL[content.type]}
                  </span>
                  {content.duration && <span className="text-xs text-white/40">{content.duration}</span>}
                  <ExternalLink size={10} className="text-white/30 ml-auto" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Category filter */}
      <div className="overflow-x-auto no-scrollbar px-4 mb-5">
        <div className="flex gap-2 w-max pb-1">
          {(['All', ...CATEGORIES] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as LearnCategory | 'All')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-charcoal-800 text-white'
                  : 'bg-white text-charcoal-700/60 border border-cream-200'
              }`}
            >
              {cat !== 'All' ? `${CATEGORY_EMOJI[cat as LearnCategory]} ${cat}` : 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Content by category */}
      <div className="px-4 space-y-6">
        {CATEGORIES.filter(c => activeCategory === 'All' || c === activeCategory).map(category => {
          const items = allFiltered.filter(c => c.category === category)
          if (items.length === 0) return null
          return (
            <div key={category}>
              <h2 className="text-xs font-semibold text-charcoal-700/50 uppercase tracking-wide mb-3">
                {CATEGORY_EMOJI[category]} {category}
              </h2>
              <div className="space-y-2">
                {items.map(content => (
                  <a
                    key={content.id}
                    href={content.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white rounded-2xl border border-cream-200 p-4 active:scale-[0.98] transition-transform"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-charcoal-800 text-sm leading-snug">{content.title}</h3>
                        <p className="text-charcoal-700/50 text-xs mt-1 leading-relaxed line-clamp-2">
                          {content.description}
                        </p>
                      </div>
                      <ExternalLink size={14} className="text-charcoal-700/30 flex-shrink-0 mt-0.5" />
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] bg-cream-100 text-charcoal-700/60 px-2 py-0.5 rounded-full font-medium capitalize">
                        {TYPE_LABEL[content.type]}
                      </span>
                      {content.duration && (
                        <span className="text-xs text-charcoal-700/40">{content.duration}</span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
