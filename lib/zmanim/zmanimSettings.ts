export type UserLocation = {
  id: string
  label: string
  city: string
  region?: string
  country: string
  latitude: number
  longitude: number
  timezone: string
  isDefault: boolean
  createdAt: string
}

export type ZmanimSettings = {
  candleLightingOffsetMinutes: number
  havdalahStandardOffsetMinutes: number
  havdalahStrictOffsetMinutes: number
  showMultipleHavdalahOptions: boolean
  use24HourTime: boolean
  diaspora: boolean
}

export const DEFAULT_ZMANIM_SETTINGS: ZmanimSettings = {
  candleLightingOffsetMinutes: 18,
  havdalahStandardOffsetMinutes: 50,
  havdalahStrictOffsetMinutes: 72,
  showMultipleHavdalahOptions: true,
  use24HourTime: false,
  diaspora: true,
}

export type HavdalahOption = {
  id: string
  label: string
  time: string
  display: string
  method: 'minutes_after_sunset' | 'hebcal_default' | 'tzeit'
  offsetMinutesAfterSunset?: number
}

export type ShabbosTimes = {
  weekOf: string
  locationLabel: string
  timezone: string
  hebrewDateFriday?: string
  hebrewDateShabbos?: string
  candleLighting: {
    time: string
    display: string
    offsetMinutesBeforeSunset: number
  }
  sunsetFriday?: {
    time: string
    display: string
  }
  shabbosEnds: {
    standard?: {
      time: string
      display: string
      label: string
      offsetMinutesAfterSunset: number
    }
    rabbeinu_tam?: {
      time: string
      display: string
      label: string
    }
    hebcal_default?: {
      time: string
      display: string
      label: string
    }
  }
  havdalahOptions: HavdalahOption[]
  parshaHebrew?: string
  parshaEnglish?: string
  error?: string
  isStale?: boolean
}

export type ParshaInfo = {
  slug: string
  parshaNameEnglish: string
  parshaNameHebrew?: string
  parshaNameAshkenazi?: string
  dateGregorian: string
  dateHebrew?: string
  torahReading: {
    book: string
    bookHebrew?: string
    startRef: string
    endRef: string
    fullRef: string
    totalPesukim?: number
  }
  haftarah: {
    fullRef: string
    totalPesukim?: number
    alternateRefs?: string[]
    notes?: string
  }
  aliyot?: Array<{
    number: number
    label: string
    ref: string
    pesukim?: number
  }>
  summaryShort?: string
  sourceUrl?: string
}
