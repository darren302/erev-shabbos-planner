'use client'

import { X, MapPin, Trash2 } from 'lucide-react'
import { useApp } from '@/lib/store'
import { ZmanimSettings as ZSettings } from '@/lib/zmanim/zmanimSettings'

type Props = {
  onClose: () => void
  onChangeLocation: () => void
}

const CANDLE_OPTIONS = [18, 20, 30, 40] as const
const HAVDALAH_OPTIONS = [42, 50, 60, 72] as const

export default function ZmanimSettings({ onClose, onChangeLocation }: Props) {
  const { state, dispatch } = useApp()
  const settings = state.zmanimSettings
  const location = state.userLocation

  function update(partial: Partial<ZSettings>) {
    dispatch({ type: 'UPDATE_ZMANIM_SETTINGS', settings: partial })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-cream-200 flex-shrink-0">
          <h2 className="font-semibold text-charcoal-800 text-base">Time Settings</h2>
          <button onClick={onClose} className="text-charcoal-700/40 hover:text-charcoal-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 pb-10">
          {/* Location */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-3">Location</p>
            {location ? (
              <div className="flex items-center justify-between bg-cream-50 rounded-2xl p-4 border border-cream-200">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-gold-400" />
                  <div>
                    <p className="font-medium text-charcoal-800 text-sm">{location.city}</p>
                    <p className="text-xs text-charcoal-700/50">{[location.region, location.country].filter(Boolean).join(', ')}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={onChangeLocation}
                    className="text-xs text-gold-500 font-medium"
                  >
                    Change
                  </button>
                  <button
                    onClick={() => dispatch({ type: 'CLEAR_LOCATION' })}
                    className="text-charcoal-700/40 hover:text-red-500 transition-colors ml-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onChangeLocation}
                className="w-full flex items-center gap-3 bg-cream-50 rounded-2xl p-4 border border-dashed border-cream-300 text-sm text-charcoal-700/60 hover:border-gold-300 transition-colors"
              >
                <MapPin size={16} className="text-charcoal-700/30" />
                Set your location for accurate times
              </button>
            )}
          </div>

          {/* Candle lighting */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-1">Candle Lighting</p>
            <p className="text-xs text-charcoal-700/40 mb-3">Minutes before sunset</p>
            <div className="grid grid-cols-4 gap-2">
              {CANDLE_OPTIONS.map(min => (
                <button
                  key={min}
                  onClick={() => update({ candleLightingOffsetMinutes: min })}
                  className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    settings.candleLightingOffsetMinutes === min
                      ? 'bg-charcoal-800 text-white'
                      : 'bg-cream-100 text-charcoal-800 hover:bg-cream-200'
                  }`}
                >
                  {min} min
                </button>
              ))}
            </div>
          </div>

          {/* Shabbos ends */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-1">Standard Shabbos End</p>
            <p className="text-xs text-charcoal-700/40 mb-3">Minutes after sunset</p>
            <div className="grid grid-cols-4 gap-2">
              {HAVDALAH_OPTIONS.map(min => (
                <button
                  key={min}
                  onClick={() => update({ havdalahStandardOffsetMinutes: min })}
                  className={`py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    settings.havdalahStandardOffsetMinutes === min
                      ? 'bg-charcoal-800 text-white'
                      : 'bg-cream-100 text-charcoal-800 hover:bg-cream-200'
                  }`}
                >
                  {min} min
                </button>
              ))}
            </div>
          </div>

          {/* Rabbeinu Tam */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50">Rabbeinu Tam</p>
                <p className="text-xs text-charcoal-700/40 mt-0.5">72 min after sunset</p>
              </div>
              <button
                onClick={() => update({ showMultipleHavdalahOptions: !settings.showMultipleHavdalahOptions })}
                className={`relative w-10 h-6 rounded-full transition-colors ${
                  settings.showMultipleHavdalahOptions ? 'bg-gold-400' : 'bg-cream-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    settings.showMultipleHavdalahOptions ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Diaspora */}
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50">Diaspora</p>
                <p className="text-xs text-charcoal-700/40 mt-0.5">Outside of Israel</p>
              </div>
              <button
                onClick={() => update({ diaspora: !settings.diaspora })}
                className={`relative w-10 h-6 rounded-full transition-colors ${
                  settings.diaspora ? 'bg-gold-400' : 'bg-cream-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    settings.diaspora ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          <p className="text-[11px] text-charcoal-700/40 text-center leading-relaxed px-2">
            Times are estimates based on your location and selected settings. Follow your local rav/minhag for practical halacha.
          </p>
        </div>
      </div>
    </div>
  )
}
