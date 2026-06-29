'use client'

import { useEffect, useState } from 'react'
import { Plan } from './data'
import { ZmanimSettings } from './zmanim/zmanimSettings'
import { getShabbosEndTime } from './plans/weeklyReset'

// Parse a time string like "7:45 PM" or "20:11" into {hour, minute}
function parseTimeString(t: string): { hour: number; minute: number } | null {
  if (!t) return null
  const pm = /pm/i.test(t)
  const am = /am/i.test(t)
  const digits = t.replace(/[^\d:]/g, '')
  const [hStr, mStr] = digits.split(':')
  let hour = parseInt(hStr, 10)
  const minute = parseInt(mStr ?? '0', 10)
  if (isNaN(hour) || isNaN(minute)) return null
  if (pm && hour !== 12) hour += 12
  if (am && hour === 12) hour = 0
  return { hour, minute }
}

// Returns true if `now` is between candle lighting on Friday and havdalah on Saturday.
function computeIsShabbos(plan: Plan | null, settings: ZmanimSettings, now: Date): boolean {
  if (!plan) return false

  try {
    // Parse the Friday date
    const friday = new Date(plan.shabbosDate + 'T00:00:00')
    if (isNaN(friday.getTime())) return false

    // Build candle-lighting start time
    let start: Date
    const parsed = parseTimeString(plan.candleLightingTime)
    if (parsed) {
      start = new Date(friday)
      start.setHours(parsed.hour, parsed.minute, 0, 0)
    } else {
      // Fallback: Friday 6 PM
      start = new Date(friday)
      start.setHours(18, 0, 0, 0)
    }

    const end = getShabbosEndTime(plan, settings)

    return now >= start && now < end
  } catch {
    return false
  }
}

export function useIsShabbos(plan: Plan | null, settings: ZmanimSettings) {
  const [isShabbos, setIsShabbos] = useState(false)

  useEffect(() => {
    function check() {
      setIsShabbos(computeIsShabbos(plan, settings, new Date()))
    }
    check()
    // Re-check every 60 seconds so the screen appears/disappears automatically
    const id = setInterval(check, 60_000)
    return () => clearInterval(id)
  }, [plan, settings])

  return isShabbos
}
