export type LearningContentType =
  | 'article'
  | 'audio'
  | 'video'
  | 'source_sheet'
  | 'recipe'
  | 'halacha_q_and_a'
  | 'printable'

export type LearningCategory =
  | 'weekly_parsha'
  | 'shabbos_halacha'
  | 'erev_shabbos_prep'
  | 'shabbos_table_divrei_torah'
  | 'kids_family'
  | 'inspiration_hashkafa'
  | 'zemiros'
  | 'hachnasas_orchim'
  | 'yom_tov'
  | 'simcha_planning'
  | 'recipes'
  | 'halacha_q_and_a'

export type LearningDepth = 'quick' | 'standard' | 'in_depth' | 'family_friendly' | 'advanced'

export type TrustedLearningSource = {
  id: string
  name: string
  domain: string
  description: string
  allowedContentTypes: LearningContentType[]
  defaultEnabled: boolean
  sourceCategory: 'torah' | 'halacha' | 'parsha' | 'recipes' | 'audio_video' | 'general'
}

export type LearningPreference = {
  enabledSourceIds: string[]
  enabledCategories: LearningCategory[]
  enabledContentTypes: LearningContentType[]
  preferredDepth: LearningDepth
  showWeeklyParshaContent: boolean
  showShabbosHalacha: boolean
  showKidsContent: boolean
  showRecipes: boolean
  updatedAt: string
}

export type LearningContentItem = {
  id: string
  title: string
  sourceName: string
  sourceDomain: string
  url: string
  description: string
  contentType: LearningContentType
  category: LearningCategory
  tags: string[]
  parshaSlug?: string
  parshaName?: string
  estimatedMinutes?: number
  authorOrSpeaker?: string
  isFeatured?: boolean
  createdAt?: string
}
