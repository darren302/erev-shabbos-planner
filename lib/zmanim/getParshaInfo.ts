import { ParshaInfo } from './zmanimSettings'
import { matchParshaByName } from '@/data/parshaMetadata'

type HebcalItem = {
  title: string
  date: string
  category: string
  hebrew?: string
  leyning?: Record<string, string>
  memo?: string
  link?: string
}

export async function getParshaInfo(input: {
  latitude: number
  longitude: number
  timezone: string
  date?: string
}): Promise<ParshaInfo | null> {
  const url = new URL('https://www.hebcal.com/shabbat')
  url.searchParams.set('cfg', 'json')
  url.searchParams.set('latitude', String(input.latitude))
  url.searchParams.set('longitude', String(input.longitude))
  url.searchParams.set('tzid', input.timezone)
  url.searchParams.set('a', 'on')
  if (input.date) url.searchParams.set('date', input.date)

  try {
    const res = await fetch(url.toString())
    if (!res.ok) return null
    const data: { items: HebcalItem[] } = await res.json()

    const parashaItem = data.items.find(i => i.category === 'parashat')
    if (!parashaItem) return null

    const parshaName = parashaItem.title.replace(/^Parashat\s+/i, '').replace(/^Parasha\s+/i, '')
    const metadata = matchParshaByName(parshaName)

    const hebrewDateItem = data.items.find(i => i.category === 'hebdate' && new Date(i.date).getDay() === 6)

    const aliyot = parashaItem.leyning
      ? Object.entries(parashaItem.leyning)
          .filter(([k]) => /^\d+$/.test(k))
          .map(([k, v]) => ({
            number: parseInt(k),
            label: `Aliyah ${k}`,
            ref: v,
          }))
      : undefined

    return {
      slug: metadata?.slug || parshaName.toLowerCase().replace(/\s+/g, '-'),
      parshaNameEnglish: metadata?.names.english || parshaName,
      parshaNameHebrew: metadata?.names.hebrew || parashaItem.hebrew,
      parshaNameAshkenazi: metadata?.names.ashkenazi,
      dateGregorian: parashaItem.date.split('T')[0],
      dateHebrew: hebrewDateItem?.hebrew,
      torahReading: metadata?.torah
        ? {
            book: metadata.torah.bookEnglish,
            bookHebrew: metadata.torah.bookHebrew,
            startRef: metadata.torah.start,
            endRef: metadata.torah.end,
            fullRef: metadata.torah.fullRef,
            totalPesukim: metadata.torah.totalPesukim,
          }
        : {
            book: '',
            startRef: '',
            endRef: '',
            fullRef: parashaItem.leyning?.['summary'] || '',
          },
      haftarah: {
        fullRef: metadata?.haftarahDefault?.fullRef || '',
        totalPesukim: metadata?.haftarahDefault?.totalPesukim,
        notes: metadata?.haftarahDefault?.notes,
        alternateRefs: metadata?.haftarahAlternates?.map(a => a.fullRef),
      },
      aliyot,
      summaryShort: metadata?.summaryShort,
      sourceUrl: parashaItem.link,
    }
  } catch {
    return null
  }
}
