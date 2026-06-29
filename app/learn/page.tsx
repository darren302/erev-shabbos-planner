'use client'

import { useState } from 'react'
import { useApp } from '@/lib/store'
import { getPersonalizedLearningFeed } from '@/lib/learning/filterLearningContent'
import { LEARNING_CONTENT_SEED } from '@/data/learningContentSeed'
import LearningFeed from '@/components/LearningFeed'
import LearningPreferences from '@/components/LearningPreferences'
import { SlidersHorizontal, Bookmark } from 'lucide-react'

export default function LearnPage() {
  const { state, dispatch } = useApp()
  const { learningPreferences, savedLearningIds } = state
  const [showPreferences, setShowPreferences] = useState(false)
  const [activeTab, setActiveTab] = useState<'feed' | 'saved'>('feed')

  const personalizedFeed = getPersonalizedLearningFeed(LEARNING_CONTENT_SEED, learningPreferences)
  const savedItems = LEARNING_CONTENT_SEED.filter(item => savedLearningIds?.includes(item.id))

  return (
    <div className="px-4 pt-12 pb-28 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-charcoal-800">Your Shabbos Learning</h1>
            <p className="text-sm text-charcoal-700/50">Curated from trusted sources, organized for your Shabbos.</p>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <button
              onClick={() => setShowPreferences(true)}
              className="flex flex-col items-center gap-0.5 text-charcoal-700/60 active:scale-95 transition-transform"
              aria-label="Customize"
            >
              <SlidersHorizontal size={20} />
              <span className="text-[10px]">Customize</span>
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className="flex flex-col items-center gap-0.5 text-charcoal-700/60 active:scale-95 transition-transform"
              aria-label="Saved"
            >
              <Bookmark size={20} />
              <span className="text-[10px]">Saved</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab pills */}
      <div className="flex gap-6 border-b border-cream-200">
        <button
          onClick={() => setActiveTab('feed')}
          className={`pb-2 text-sm font-medium transition-colors ${
            activeTab === 'feed'
              ? 'text-charcoal-800 border-b-2 border-gold-400 -mb-px'
              : 'text-charcoal-700/50'
          }`}
        >
          For You
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`pb-2 text-sm font-medium transition-colors ${
            activeTab === 'saved'
              ? 'text-charcoal-800 border-b-2 border-gold-400 -mb-px'
              : 'text-charcoal-700/50'
          }`}
        >
          Saved
        </button>
      </div>

      {/* Tab content */}
      {activeTab === 'feed' && (
        <LearningFeed
          items={personalizedFeed}
          savedIds={savedLearningIds ?? []}
          onToggleSave={id => dispatch({ type: 'TOGGLE_SAVED_LEARNING', id })}
        />
      )}

      {activeTab === 'saved' && (
        savedItems.length > 0 ? (
          <LearningFeed
            items={savedItems}
            savedIds={savedLearningIds ?? []}
            onToggleSave={id => dispatch({ type: 'TOGGLE_SAVED_LEARNING', id })}
          />
        ) : (
          <p className="text-sm text-charcoal-700/50 text-center py-8">
            No saved items yet. Tap the bookmark on any card to save it.
          </p>
        )
      )}

      {/* Preferences sheet */}
      {showPreferences && (
        <LearningPreferences
          preferences={learningPreferences}
          onUpdate={(updated) =>
            dispatch({ type: 'UPDATE_LEARNING_PREFERENCES', preferences: updated })
          }
          onClose={() => setShowPreferences(false)}
        />
      )}

      {/* Disclaimer */}
      <p className="text-[10px] text-charcoal-700/30 text-center px-4">
        Learning links are curated from selected trusted sources. For practical halacha, ask your rav.
      </p>
    </div>
  )
}
