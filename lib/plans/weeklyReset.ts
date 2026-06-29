import { Plan } from '@/lib/data'
import { ZmanimSettings } from '@/lib/zmanim/zmanimSettings'

// Returns the estimated Date when Shabbos ends for a given plan.
// shabbosDate is the Friday (e.g. "2026-07-04"). Shabbos ends Saturday night.
export function getShabbosEndTime(plan: Plan, settings: ZmanimSettings): Date {
  try {
    const friday = new Date(plan.shabbosDate + 'T00:00:00')
    if (isNaN(friday.getTime())) throw new Error('invalid date')

    // Saturday = friday + 1 day
    const saturday = new Date(friday)
    saturday.setDate(saturday.getDate() + 1)

    // Approximate sunset on Saturday: late June ~8:30 PM, late Dec ~4:30 PM.
    // Use a simple heuristic: 7:30 PM year-round as conservative base.
    // This is only a fallback — real times come from Hebcal in ShabbosTimesCard.
    const month = saturday.getMonth() // 0-11
    const approxSunsetHour = month >= 3 && month <= 8 ? 20 : 17 // 8 PM summer, 5 PM winter

    const sunset = new Date(saturday)
    sunset.setHours(approxSunsetHour, 30, 0, 0)

    const offsetMinutes = settings.showMultipleHavdalahOptions
      ? settings.havdalahStrictOffsetMinutes
      : settings.havdalahStandardOffsetMinutes

    return new Date(sunset.getTime() + offsetMinutes * 60 * 1000)
  } catch {
    // Fallback: Sunday 9 AM
    const friday = new Date(plan.shabbosDate + 'T00:00:00')
    const sunday = new Date(friday)
    sunday.setDate(sunday.getDate() + 2)
    sunday.setHours(9, 0, 0, 0)
    return sunday
  }
}

// True if the plan's Shabbos has already ended.
export function hasShabbosPassed(plan: Plan, settings: ZmanimSettings, now = new Date()): boolean {
  if (plan.status === 'completed' || plan.status === 'archived') return true
  const end = getShabbosEndTime(plan, settings)
  return now > end
}

// Find the next upcoming Friday date string (YYYY-MM-DD).
export function nextFridayDate(from = new Date()): string {
  const d = new Date(from)
  const day = d.getDay() // 0=Sun,1=Mon,...,5=Fri,6=Sat
  const daysUntilFriday = day <= 5 ? 5 - day : 6 // if today is Sat, next Fri is 6 days
  d.setDate(d.getDate() + (daysUntilFriday === 0 && day === 5 ? 7 : daysUntilFriday))
  return d.toISOString().split('T')[0]
}

// Check if an active plan already exists for the upcoming Shabbos week.
export function hasUpcomingActivePlan(plans: Plan[]): boolean {
  const nextFri = nextFridayDate()
  return plans.some(p =>
    (p.status === 'active' || p.status === 'draft') &&
    p.shabbosDate >= nextFri
  )
}
