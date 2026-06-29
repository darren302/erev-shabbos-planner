'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MapPin, Search, X, Loader2 } from 'lucide-react'
import { getBrowserLocation } from '@/lib/location/getBrowserLocation'
import { reverseGeocode, geocodeQuery } from '@/lib/location/geocodeLocation'
import { UserLocation } from '@/lib/zmanim/zmanimSettings'

type Props = {
  onLocationSet: (loc: UserLocation) => void
  onDismiss: () => void
}

export default function LocationPermissionPrompt({ onLocationSet, onDismiss }: Props) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  const [mode, setMode] = useState<'prompt' | 'search' | 'loading' | 'error'>('prompt')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<UserLocation[]>([])
  const [errorMsg, setErrorMsg] = useState('')
  const [searching, setSearching] = useState(false)

  async function handleUseMyLocation() {
    setMode('loading')
    try {
      const coords = await getBrowserLocation()
      const loc = await reverseGeocode(coords.latitude, coords.longitude)
      onLocationSet({ ...loc, isDefault: true })
    } catch (err: unknown) {
      const e = err as { code?: number }
      if (e?.code === 1) {
        setErrorMsg('Location permission denied. Please enter your city manually.')
      } else {
        setErrorMsg('Could not get your location. Please enter your city manually.')
      }
      setMode('error')
    }
  }

  async function handleSearch() {
    if (!query.trim()) return
    setSearching(true)
    try {
      const res = await geocodeQuery(query)
      setResults(res)
    } catch {
      setResults([])
    } finally {
      setSearching(false)
    }
  }

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-6 pb-10 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="bg-gold-100 rounded-xl p-2">
              <MapPin size={18} className="text-gold-500" />
            </div>
            <h2 className="font-semibold text-charcoal-800 text-base">Set Your Location</h2>
          </div>
          <button onClick={onDismiss} className="text-charcoal-700/40 hover:text-charcoal-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        {mode === 'prompt' && (
          <>
            <p className="text-sm text-charcoal-700/70 mb-5 leading-relaxed">
              Allow Erev to use your location so we can show accurate candle lighting and Shabbos times.
            </p>
            <button
              onClick={handleUseMyLocation}
              className="w-full bg-charcoal-800 text-white font-semibold py-3.5 rounded-2xl text-sm mb-3 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <MapPin size={16} />
              Use My Location
            </button>
            <button
              onClick={() => setMode('search')}
              className="w-full bg-cream-100 text-charcoal-800 font-medium py-3.5 rounded-2xl text-sm active:scale-95 transition-transform"
            >
              Enter City Manually
            </button>
          </>
        )}

        {mode === 'loading' && (
          <div className="flex flex-col items-center py-8 gap-3">
            <Loader2 size={32} className="text-gold-400 animate-spin" />
            <p className="text-sm text-charcoal-700/60">Getting your location…</p>
          </div>
        )}

        {(mode === 'search' || mode === 'error') && (
          <>
            {mode === 'error' && (
              <p className="text-sm text-red-500 mb-4 bg-red-50 rounded-xl px-3 py-2">{errorMsg}</p>
            )}
            <div className="flex gap-2 mb-4">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-700/40" />
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                  placeholder="Lakewood, NJ or Jerusalem…"
                  className="w-full pl-8 pr-3 py-3 bg-cream-100 rounded-xl text-sm text-charcoal-800 placeholder-charcoal-700/40 outline-none focus:ring-2 focus:ring-gold-300"
                  autoFocus
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={searching}
                className="bg-gold-400 text-white px-4 rounded-xl text-sm font-medium active:scale-95 transition-transform disabled:opacity-50"
              >
                {searching ? <Loader2 size={14} className="animate-spin" /> : 'Search'}
              </button>
            </div>

            {results.length > 0 && (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {results.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => onLocationSet({ ...r, isDefault: true })}
                    className="w-full text-left px-4 py-3 bg-cream-50 rounded-xl border border-cream-200 hover:border-gold-300 transition-colors active:scale-[0.98]"
                  >
                    <div className="font-medium text-charcoal-800 text-sm">{r.city}</div>
                    <div className="text-xs text-charcoal-700/50">{[r.region, r.country].filter(Boolean).join(', ')}</div>
                  </button>
                ))}
              </div>
            )}

            {results.length === 0 && query && !searching && (
              <p className="text-sm text-charcoal-700/50 text-center py-4">No results found. Try a different search.</p>
            )}
          </>
        )}
      </div>
    </div>
  )

  if (!mounted) return null
  return createPortal(modal, document.body)
}
