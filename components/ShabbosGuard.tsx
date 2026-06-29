'use client'

import { useApp } from '@/lib/store'
import { useIsShabbos } from '@/lib/useIsShabbos'
import { getShabbosEndTime } from '@/lib/plans/weeklyReset'
import ShabbosScreen from './ShabbosScreen'

export default function ShabbosGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp()
  const activePlan = state.plans.find(p => p.id === state.activePlanId) ?? null
  const isShabbos = useIsShabbos(activePlan, state.zmanimSettings)

  if (isShabbos) {
    // Format the havdalah end time for display
    let havdalahStr: string | undefined
    if (activePlan) {
      try {
        const end = getShabbosEndTime(activePlan, state.zmanimSettings)
        havdalahStr = end.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      } catch {}
    }
    return <ShabbosScreen havdalahTime={havdalahStr} />
  }

  return <>{children}</>
}
