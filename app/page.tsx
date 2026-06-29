'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Flame, CheckSquare, ShoppingCart, ChevronRight, Plus } from 'lucide-react'
import { useApp, useActivePlan } from '@/lib/store'
import { format, parseISO, differenceInDays } from 'date-fns'
import { Task, TaskTiming } from '@/lib/data'
import ShabbosTimesCard from '@/components/ShabbosTimesCard'
import WeeklyResetCard from '@/components/WeeklyResetCard'
import { hasShabbosPassed, hasUpcomingActivePlan } from '@/lib/plans/weeklyReset'

function CandleLightingCard({ candleTime, shabbosDate }: { candleTime: string; shabbosDate: string }) {
  const [countdown, setCountdown] = useState('')

  useEffect(() => {
    function update() {
      const now = new Date()
      let shabbos: Date
      try {
        shabbos = parseISO(shabbosDate)
      } catch {
        setCountdown('')
        return
      }
      const days = differenceInDays(shabbos, now)
      if (days > 1) setCountdown(`${days} days until Shabbos`)
      else if (days === 1) setCountdown('Tomorrow is Shabbos!')
      else if (days === 0) setCountdown('Shabbos is today!')
      else setCountdown('Shabbat Shalom!')
    }
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [shabbosDate])

  let displayDate = ''
  try {
    displayDate = format(parseISO(shabbosDate), 'EEEE, MMMM d, yyyy')
  } catch {}

  return (
    <div className="bg-charcoal-800 rounded-2xl p-5 text-white mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Flame size={16} className="text-gold-300" />
        <span className="text-gold-300 text-xs font-semibold uppercase tracking-widest">Candle Lighting</span>
      </div>
      <div className="text-4xl font-bold tracking-tight mb-1">{candleTime}</div>
      <div className="text-white/50 text-sm">{countdown}</div>
      {displayDate && (
        <div className="mt-3 pt-3 border-t border-white/10 text-white/40 text-xs">{displayDate}</div>
      )}
    </div>
  )
}

const TIMING_ORDER: TaskTiming[] = ['Early Week', 'Wednesday', 'Thursday', 'Friday Morning', 'Last Hour']

function getRecommendedTasks(tasks: Task[]): Task[] {
  const day = new Date().getDay()
  let timing: TaskTiming = 'Early Week'
  if (day === 3) timing = 'Wednesday'
  else if (day === 4) timing = 'Thursday'
  else if (day === 5) timing = 'Friday Morning'
  else if (day === 6) timing = 'Last Hour'

  const forTiming = tasks.filter(t => !t.completed && t.timing === timing)
  if (forTiming.length > 0) return forTiming.slice(0, 3)
  // fallback to any incomplete
  return tasks.filter(t => !t.completed).slice(0, 3)
}

export default function Dashboard() {
  const { state, dispatch } = useApp()
  const plan = useActivePlan()
  const router = useRouter()
  const [showReset, setShowReset] = useState(false)
  const [resetClearGuests, setResetClearGuests] = useState(true)
  const [resetClearMenu, setResetClearMenu] = useState(false)

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="text-6xl mb-5">🕯️</div>
        <h1 className="text-2xl font-bold text-charcoal-800 mb-2">Welcome to Erev</h1>
        <p className="text-charcoal-700/60 mb-8 text-sm leading-relaxed">
          From chaos to candle lighting.<br />Start by creating your first Shabbos plan.
        </p>
        <button
          onClick={() => router.push('/create')}
          className="bg-gold-400 text-white font-semibold px-8 py-3.5 rounded-2xl text-sm shadow-md active:scale-95 transition-transform"
        >
          Create My First Plan
        </button>
      </div>
    )
  }

  const shabbosPassed = hasShabbosPassed(plan, state.zmanimSettings)
  const hasNextWeekPlan = hasUpcomingActivePlan(state.plans)

  // Auto-archive the completed plan once once Shabbos has passed
  useEffect(() => {
    if (shabbosPassed && plan.status === 'active') {
      dispatch({ type: 'ARCHIVE_PLAN', planId: plan.id })
    }
  }, [shabbosPassed, plan.id, plan.status, dispatch])

  const completedTasks = plan.tasks.filter(t => t.completed).length
  const totalTasks = plan.tasks.length
  const checkedGrocery = plan.groceryList.filter(g => g.checked).length
  const totalGrocery = plan.groceryList.length
  const recommended = getRecommendedTasks(plan.tasks)
  const adults = plan.guests.filter(g => g.isAdult).length
  const kids = plan.guests.filter(g => !g.isAdult).length

  let displayDate = ''
  try {
    displayDate = format(parseISO(plan.shabbosDate), 'MMM d')
  } catch {}

  return (
    <div className="px-4 pt-12 pb-6">
      {/* Brand header */}
      <div className="mb-6">
        <p className="text-gold-500 text-xs font-semibold uppercase tracking-widest mb-1">Erev</p>
        <h1 className="text-2xl font-bold text-charcoal-800 leading-tight">
          {plan.template || 'Your Shabbos'}
        </h1>
        <p className="text-charcoal-700/50 text-sm mt-0.5">
          {displayDate} · 🕯️ {plan.candleLightingTime}
        </p>
      </div>

      {/* Post-Shabbos reset card */}
      {shabbosPassed && !hasNextWeekPlan && (
        <WeeklyResetCard lastPlan={plan} />
      )}

      {/* Shabbos times + parsha */}
      <ShabbosTimesCard />

      {/* Plan candle lighting (plan-specific override) */}
      {!shabbosPassed && (
        <CandleLightingCard candleTime={plan.candleLightingTime} shabbosDate={plan.shabbosDate} />
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          className="bg-white rounded-2xl p-4 border border-cream-200 text-left active:scale-[0.97] transition-transform"
          onClick={() => router.push(`/plans/${plan.id}?tab=tasks`)}
        >
          <CheckSquare size={18} className="text-gold-400 mb-2" />
          <div className="text-xl font-bold text-charcoal-800">{completedTasks}/{totalTasks}</div>
          <div className="text-xs text-charcoal-700/50 mt-0.5">Tasks done</div>
          <div className="mt-2.5 h-1.5 bg-cream-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-400 rounded-full transition-all"
              style={{ width: totalTasks ? `${Math.round((completedTasks / totalTasks) * 100)}%` : '0%' }}
            />
          </div>
        </button>

        <button
          className="bg-white rounded-2xl p-4 border border-cream-200 text-left active:scale-[0.97] transition-transform"
          onClick={() => router.push(`/plans/${plan.id}?tab=grocery`)}
        >
          <ShoppingCart size={18} className="text-gold-400 mb-2" />
          <div className="text-xl font-bold text-charcoal-800">{checkedGrocery}/{totalGrocery}</div>
          <div className="text-xs text-charcoal-700/50 mt-0.5">Grocery items</div>
          <div className="mt-2.5 h-1.5 bg-cream-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-400 rounded-full transition-all"
              style={{ width: totalGrocery ? `${Math.round((checkedGrocery / totalGrocery) * 100)}%` : '0%' }}
            />
          </div>
        </button>
      </div>

      {/* Recommended tasks */}
      {recommended.length > 0 && (
        <div className="bg-white rounded-2xl border border-cream-200 p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-charcoal-800 text-sm">Up Next</h2>
            <button
              onClick={() => router.push(`/plans/${plan.id}?tab=tasks`)}
              className="flex items-center gap-0.5 text-gold-500 text-xs font-medium"
            >
              All tasks <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-2.5">
            {recommended.map(task => (
              <div key={task.id} className="flex items-center gap-3">
                <button
                  onClick={() => dispatch({ type: 'TOGGLE_TASK', planId: plan.id, taskId: task.id })}
                  className="w-5 h-5 rounded-full border-2 border-gold-300 flex-shrink-0 active:scale-90 transition-transform"
                />
                <span className="text-sm text-charcoal-800">{task.title}</span>
                <span className="text-[10px] text-charcoal-700/30 ml-auto whitespace-nowrap">{task.timing}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Guests summary */}
      {plan.guests.length > 0 && (
        <button
          className="w-full bg-white rounded-2xl border border-cream-200 p-4 mb-4 text-left active:scale-[0.97] transition-transform"
          onClick={() => router.push(`/plans/${plan.id}?tab=guests`)}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-charcoal-800 text-sm mb-0.5">Guests</h2>
              <p className="text-xs text-charcoal-700/50">
                {adults} adult{adults !== 1 ? 's' : ''}{kids > 0 ? ` · ${kids} kid${kids !== 1 ? 's' : ''}` : ''}
              </p>
            </div>
            <div className="flex -space-x-2">
              {plan.guests.slice(0, 4).map(g => (
                <div
                  key={g.id}
                  className="w-8 h-8 rounded-full bg-gold-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gold-600"
                >
                  {g.name.charAt(0)}
                </div>
              ))}
              {plan.guests.length > 4 && (
                <div className="w-8 h-8 rounded-full bg-cream-200 border-2 border-white flex items-center justify-center text-xs text-charcoal-700/60">
                  +{plan.guests.length - 4}
                </div>
              )}
            </div>
          </div>
        </button>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => router.push(`/plans/${plan.id}`)}
          className="flex-1 bg-gold-400 text-white font-semibold py-3.5 rounded-2xl text-sm active:scale-95 transition-transform shadow-sm"
        >
          View Full Plan
        </button>
        <button
          onClick={() => router.push('/create')}
          className="bg-white border border-cream-200 text-charcoal-800 font-medium py-3.5 px-4 rounded-2xl text-sm active:scale-95 transition-transform flex items-center"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Reset link */}
      <button
        onClick={() => setShowReset(true)}
        className="w-full text-center text-xs text-charcoal-700/30 pt-4 pb-1 active:text-charcoal-700/50 transition-colors"
      >
        Reset this week's plan
      </button>

      {/* Reset confirmation sheet */}
      {showReset && (
        <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-charcoal-800">Reset this week?</h3>
            <p className="text-sm text-charcoal-700/50 leading-relaxed">
              All tasks and grocery items will be unchecked. Your plan dates and candle lighting time stay the same.
            </p>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resetClearGuests}
                  onChange={e => setResetClearGuests(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A84C]"
                />
                <span className="text-sm text-charcoal-800">Clear guest list</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resetClearMenu}
                  onChange={e => setResetClearMenu(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A84C]"
                />
                <span className="text-sm text-charcoal-800">Clear menu</span>
              </label>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setShowReset(false)}
                className="flex-1 border border-cream-200 text-charcoal-700/60 font-medium py-3 rounded-2xl text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  dispatch({ type: 'RESET_PLAN', planId: plan.id, clearGuests: resetClearGuests, clearMenu: resetClearMenu })
                  setShowReset(false)
                }}
                className="flex-1 bg-charcoal-800 text-white font-semibold py-3 rounded-2xl text-sm"
              >
                Reset Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
