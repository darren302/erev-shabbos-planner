'use client'

import { useState, useEffect, useCallback } from 'react'
import { MapPin, Settings, ChevronRight, Loader2, AlertCircle, BookOpen } from 'lucide-react'
import { useApp } from '@/lib/store'
import { getShabbosTimes } from '@/lib/zmanim/getShabbosTimes'
import { getParshaInfo } from '@/lib/zmanim/getParshaInfo'
import { ShabbosTimes, ParshaInfo } from '@/lib/zmanim/zmanimSettings'
import LocationPermissionPrompt from './LocationPermissionPrompt'
import ZmanimSettings from './ZmanimSettings'
import ParshaDetailsDrawer from './ParshaDetailsDrawer'

export default function ShabbosTimesCard() {
  const { state, dispatch } = useApp()
  const { userLocation, zmanimSettings } = state

  const [times, setTimes] = useState<ShabbosTimes | null>(null)
  const [parsha, setParsha] = useState<ParshaInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [showLocationPrompt, setShowLocationPrompt] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showParshaDrawer, setShowParshaDrawer] = useState(false)

  const fetchTimes = useCallback(async () => {
    if (!userLocation) return
    setLoading(true)
    try {
      const [t, p] = await Promise.all([
        getShabbosTimes({
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          timezone: userLocation.timezone,
          locationLabel: userLocation.city,
          settings: zmanimSettings,
        }),
        getParshaInfo({
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          timezone: userLocation.timezone,
        }),
      ])
      setTimes(t)
      setParsha(p)
    } finally {
      setLoading(false)
    }
  }, [userLocation, zmanimSettings])

  useEffect(() => {
    fetchTimes()
  }, [fetchTimes])

  // No location set
  if (!userLocation) {
    return (
      <>
        <button
          onClick={() => setShowLocationPrompt(true)}
          className="w-full bg-charcoal-800 rounded-2xl p-5 text-left mb-4 active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={14} className="text-gold-300" />
            <span className="text-gold-300 text-xs font-semibold uppercase tracking-widest">This Shabbos</span>
          </div>
          <p className="text-white/80 text-sm mb-3 leading-relaxed">
            Set your location to see candle lighting times, Shabbos end, and the weekly parsha.
          </p>
          <div className="flex items-center gap-1 text-gold-400 text-sm font-medium">
            Set location <ChevronRight size={14} />
          </div>
        </button>

        {showLocationPrompt && (
          <LocationPermissionPrompt
            onLocationSet={loc => {
              dispatch({ type: 'SET_LOCATION', location: loc })
              setShowLocationPrompt(false)
            }}
            onDismiss={() => setShowLocationPrompt(false)}
          />
        )}
      </>
    )
  }

  return (
    <>
      <div className="bg-charcoal-800 rounded-2xl p-5 mb-4">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gold-300" />
            <span className="text-gold-300 text-xs font-semibold uppercase tracking-widest">This Shabbos</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(true)}
              className="text-white/30 hover:text-white/60 transition-colors"
              aria-label="Time settings"
            >
              <Settings size={15} />
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-white/50 text-sm py-2">
            <Loader2 size={14} className="animate-spin" />
            Loading times for {userLocation.city}…
          </div>
        )}

        {!loading && times?.error && (
          <div className="flex items-center gap-2 text-amber-400 text-xs mb-3">
            <AlertCircle size={12} />
            {times.error}
          </div>
        )}

        {!loading && times && (
          <>
            {/* Parsha */}
            {(times.parshaEnglish || parsha) && (
              <button
                onClick={() => parsha && setShowParshaDrawer(true)}
                className="w-full text-left mb-4 group"
              >
                <p className="text-white text-lg font-bold leading-tight group-active:opacity-80">
                  Parshas {parsha?.parshaNameAshkenazi || parsha?.parshaNameEnglish || times.parshaEnglish}
                </p>
                {parsha?.torahReading.fullRef && (
                  <p className="text-white/50 text-xs mt-0.5">{parsha.torahReading.fullRef}</p>
                )}
                {parsha && (
                  <div className="flex items-center gap-1 mt-1.5 text-gold-400 text-xs">
                    <BookOpen size={11} />
                    <span>View details</span>
                    <ChevronRight size={11} />
                  </div>
                )}
              </button>
            )}

            {/* Candle lighting */}
            <div className="mb-3">
              <div className="flex items-baseline justify-between">
                <span className="text-white/50 text-xs">🕯️ Candle Lighting</span>
                <span className="text-white text-sm font-semibold">{times.candleLighting.display}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 mb-3" />

            {/* Shabbos ends */}
            {times.shabbosEnds.standard && (
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-white/50 text-xs">{times.shabbosEnds.standard.label}</span>
                <span className="text-white text-sm font-semibold">{times.shabbosEnds.standard.display}</span>
              </div>
            )}

            {times.shabbosEnds.hebcal_default && !times.shabbosEnds.standard && (
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-white/50 text-xs">{times.shabbosEnds.hebcal_default.label}</span>
                <span className="text-white text-sm font-semibold">{times.shabbosEnds.hebcal_default.display}</span>
              </div>
            )}

            {zmanimSettings.showMultipleHavdalahOptions && times.shabbosEnds.rabbeinu_tam && (
              <div className="flex items-baseline justify-between">
                <span className="text-white/50 text-xs">{times.shabbosEnds.rabbeinu_tam.label}</span>
                <span className="text-white/70 text-sm font-medium">{times.shabbosEnds.rabbeinu_tam.display}</span>
              </div>
            )}

            {/* Location + settings link */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setShowLocationPrompt(true)}
                className="flex items-center gap-1 text-white/30 hover:text-white/50 transition-colors text-xs"
              >
                <MapPin size={10} />
                {userLocation.city}{userLocation.region ? `, ${userLocation.region}` : ''}
              </button>
              <p className="text-white/20 text-[10px]">
                {times.candleLighting.offsetMinutesBeforeSunset} min before sunset
              </p>
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      {showLocationPrompt && (
        <LocationPermissionPrompt
          onLocationSet={loc => {
            dispatch({ type: 'SET_LOCATION', location: loc })
            setShowLocationPrompt(false)
          }}
          onDismiss={() => setShowLocationPrompt(false)}
        />
      )}

      {showSettings && (
        <ZmanimSettings
          onClose={() => setShowSettings(false)}
          onChangeLocation={() => {
            setShowSettings(false)
            setShowLocationPrompt(true)
          }}
        />
      )}

      {showParshaDrawer && parsha && (
        <ParshaDetailsDrawer
          parsha={parsha}
          onClose={() => setShowParshaDrawer(false)}
        />
      )}
    </>
  )
}
