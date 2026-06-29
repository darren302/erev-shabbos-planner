import { LearningContentItem, LearningPreference } from './learningTypes'
import { TRUSTED_SOURCES, TRUSTED_DOMAINS } from './trustedSources'

export function getPersonalizedLearningFeed(
  contentItems: LearningContentItem[],
  preferences: LearningPreference,
  currentParshaSlug?: string
): LearningContentItem[] {
  const enabledSourceDomains = new Set(
    TRUSTED_SOURCES
      .filter(s => preferences.enabledSourceIds.includes(s.id))
      .map(s => s.domain)
  )

  return contentItems.filter(item => {
    const isTrustedDomain = TRUSTED_DOMAINS.has(item.sourceDomain)
    if (!isTrustedDomain) return false

    const sourceAllowed = enabledSourceDomains.has(item.sourceDomain)
    if (!sourceAllowed) return false

    const categoryAllowed = preferences.enabledCategories.includes(item.category)
    if (!categoryAllowed) return false

    const typeAllowed = preferences.enabledContentTypes.includes(item.contentType)
    if (!typeAllowed) return false

    if (item.category === 'weekly_parsha' && currentParshaSlug) {
      if (item.parshaSlug && item.parshaSlug !== currentParshaSlug) return false
    }

    return true
  })
}

export function groupBySection(items: LearningContentItem[]) {
  return {
    parsha: items.filter(i => i.category === 'weekly_parsha'),
    table: items.filter(i => ['shabbos_table_divrei_torah', 'inspiration_hashkafa', 'zemiros'].includes(i.category)),
    halacha: items.filter(i => ['shabbos_halacha', 'halacha_q_and_a'].includes(i.category)),
    erevPrep: items.filter(i => ['erev_shabbos_prep', 'hachnasas_orchim', 'recipes'].includes(i.category)),
    kids: items.filter(i => i.category === 'kids_family'),
    other: items.filter(i => ['yom_tov', 'simcha_planning'].includes(i.category)),
  }
}

export function getSourceById(id: string) {
  return TRUSTED_SOURCES.find(s => s.id === id)
}
