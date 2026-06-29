import { ShabbosTimes, ZmanimSettings } from './zmanimSettings'

type HebcalItem = {
  title: string
  date: string
  category: string
  hebrew?: string
  subcat?: string
  memo?: string
}

type HebcalResponse = {
  items: HebcalItem[]
  location?: {
    city?: string
    tzid?: string
    latitude?: number
    longitude?: number
  }
}

function formatTime(isoDate: string, use24h: boolean): string {
  try {
    const d = new Date(isoDate)
    return d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: !use24h,
    })
  } catch {
    return isoDate
  }
}

function addMinutes(isoDate: string, minutes: number): string {
  const d = new Date(isoDate)
  d.setMinutes(d.getMinutes() + minutes)
  return d.toISOString()
}

export async function getShabbosTimes(input: {
  latitude: number
  longitude: number
  timezone: string
  locationLabel: string
  date?: string
  settings: ZmanimSettings
}): Promise<ShabbosTimes> {
  const { latitude, longitude, timezone, locationLabel, settings } = input

  const url = new URL('https://www.hebcal.com/shabbat')
  url.searchParams.set('cfg', 'json')
  url.searchParams.set('latitude', String(latitude))
  url.searchParams.set('longitude', String(longitude))
  url.searchParams.set('tzid', timezone)
  url.searchParams.set('b', String(settings.candleLightingOffsetMinutes))
  url.searchParams.set('M', String(settings.havdalahStandardOffsetMinutes))
  url.searchParams.set('a', 'on')
  if (input.date) url.searchParams.set('date', input.date)

  let data: HebcalResponse

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 3600 } } as RequestInit)
    if (!res.ok) throw new Error(`Hebcal API error: ${res.status}`)
    data = await res.json()
  } catch {
    return buildFallback(locationLabel, timezone, settings)
  }

  const items = data.items || []

  const candleItem = items.find(i => i.category === 'candles')
  const havdalahItem = items.find(i => i.category === 'havdalah')
  const parashaItem = items.find(i => i.category === 'parashat')
  const hebDateFri = items.find(i => i.category === 'hebdate' && new Date(i.date).getDay() === 5)
  const hebDateSat = items.find(i => i.category === 'hebdate' && new Date(i.date).getDay() === 6)

  const weekOf = candleItem ? candleItem.date.split('T')[0] : new Date().toISOString().split('T')[0]

  const candleDisplay = candleItem
    ? formatTime(candleItem.date, settings.use24HourTime)
    : 'Unavailable'

  // Build standard & Rabbeinu Tam times off Hebcal's havdalah (which is already offset M minutes)
  // We need to know the "actual" havdalah base — Hebcal's /shabbat endpoint returns havdalah at M min.
  // Compute RT by subtracting M and adding 72.
  let standardEnd: ShabbosTimes['shabbosEnds']['standard'] | undefined
  let rtEnd: ShabbosTimes['shabbosEnds']['rabbeinu_tam'] | undefined
  let hebcalDefault: ShabbosTimes['shabbosEnds']['hebcal_default'] | undefined

  if (havdalahItem) {
    const hebcalTime = havdalahItem.date
    hebcalDefault = {
      time: hebcalTime,
      display: formatTime(hebcalTime, settings.use24HourTime),
      label: `Havdalah (${settings.havdalahStandardOffsetMinutes} min)`,
    }

    if (settings.havdalahStandardOffsetMinutes !== settings.havdalahStrictOffsetMinutes) {
      // Reconstruct sunset: hebcal gave us havdalah at M min after sunset
      // So sunset ≈ havdalah - M
      const sunsetApprox = addMinutes(hebcalTime, -settings.havdalahStandardOffsetMinutes)
      const rtTime = addMinutes(sunsetApprox, settings.havdalahStrictOffsetMinutes)
      rtEnd = {
        time: rtTime,
        display: formatTime(rtTime, settings.use24HourTime),
        label: `Rabbeinu Tam / ${settings.havdalahStrictOffsetMinutes} min`,
      }

      standardEnd = {
        time: hebcalTime,
        display: formatTime(hebcalTime, settings.use24HourTime),
        label: `Standard / ${settings.havdalahStandardOffsetMinutes} min`,
        offsetMinutesAfterSunset: settings.havdalahStandardOffsetMinutes,
      }
    }
  }

  const havdalahOptions: ShabbosTimes['havdalahOptions'] = []
  if (hebcalDefault) {
    havdalahOptions.push({
      id: 'standard',
      label: hebcalDefault.label,
      time: hebcalDefault.time,
      display: hebcalDefault.display,
      method: 'hebcal_default',
      offsetMinutesAfterSunset: settings.havdalahStandardOffsetMinutes,
    })
  }
  if (rtEnd && settings.showMultipleHavdalahOptions) {
    havdalahOptions.push({
      id: 'rt',
      label: rtEnd.label,
      time: rtEnd.time,
      display: rtEnd.display,
      method: 'minutes_after_sunset',
      offsetMinutesAfterSunset: settings.havdalahStrictOffsetMinutes,
    })
  }

  return {
    weekOf,
    locationLabel,
    timezone,
    hebrewDateFriday: hebDateFri?.hebrew,
    hebrewDateShabbos: hebDateSat?.hebrew,
    candleLighting: {
      time: candleItem?.date || '',
      display: candleDisplay,
      offsetMinutesBeforeSunset: settings.candleLightingOffsetMinutes,
    },
    shabbosEnds: {
      standard: standardEnd,
      rabbeinu_tam: rtEnd,
      hebcal_default: hebcalDefault,
    },
    havdalahOptions,
    parshaEnglish: parashaItem ? extractParshaName(parashaItem.title) : undefined,
    parshaHebrew: parashaItem?.hebrew,
  }
}

function extractParshaName(title: string): string {
  // Hebcal titles like "Parashat Korach" → "Korach"
  return title.replace(/^Parashat\s+/i, '').replace(/^Parasha\s+/i, '')
}

function buildFallback(locationLabel: string, timezone: string, settings: ZmanimSettings): ShabbosTimes {
  return {
    weekOf: new Date().toISOString().split('T')[0],
    locationLabel,
    timezone,
    candleLighting: {
      time: '',
      display: 'Unavailable',
      offsetMinutesBeforeSunset: settings.candleLightingOffsetMinutes,
    },
    shabbosEnds: {},
    havdalahOptions: [],
    error: 'Could not fetch Shabbos times. Check your connection.',
    isStale: true,
  }
}
