'use client'

import { X, BookOpen, ExternalLink } from 'lucide-react'
import { ParshaInfo } from '@/lib/zmanim/zmanimSettings'

type Props = {
  parsha: ParshaInfo
  onClose: () => void
}

export default function ParshaDetailsDrawer({ parsha, onClose }: Props) {
  const aliyahLabels = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', 'Maftir']

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl max-h-[88vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-cream-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-gold-100 rounded-xl p-2">
              <BookOpen size={16} className="text-gold-500" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal-800 text-base">Parsha Details</h2>
              {parsha.dateHebrew && (
                <p className="text-xs text-charcoal-700/50">{parsha.dateHebrew}</p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="text-charcoal-700/40 hover:text-charcoal-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto px-6 py-4 space-y-5 pb-10">
          {/* Parsha name */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-500 mb-1">This Week</p>
            <h3 className="text-xl font-bold text-charcoal-800">
              Parshas {parsha.parshaNameAshkenazi || parsha.parshaNameEnglish}
            </h3>
            {parsha.parshaNameHebrew && (
              <p className="text-charcoal-700/60 text-base mt-0.5" dir="rtl">{parsha.parshaNameHebrew}</p>
            )}
          </div>

          {/* Torah reading */}
          {parsha.torahReading.fullRef && (
            <div className="bg-cream-50 rounded-2xl p-4 border border-cream-200">
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-2">Torah Reading</p>
              <p className="font-medium text-charcoal-800">{parsha.torahReading.fullRef}</p>
              {parsha.torahReading.totalPesukim && (
                <p className="text-xs text-charcoal-700/50 mt-1">{parsha.torahReading.totalPesukim} pesukim</p>
              )}
            </div>
          )}

          {/* Haftarah */}
          {parsha.haftarah.fullRef && (
            <div className="bg-cream-50 rounded-2xl p-4 border border-cream-200">
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-2">Haftarah</p>
              <p className="font-medium text-charcoal-800">{parsha.haftarah.fullRef}</p>
              {parsha.haftarah.totalPesukim && (
                <p className="text-xs text-charcoal-700/50 mt-1">{parsha.haftarah.totalPesukim} pesukim</p>
              )}
              {parsha.haftarah.alternateRefs && parsha.haftarah.alternateRefs.length > 0 && (
                <p className="text-xs text-charcoal-700/40 mt-1.5">
                  Alt: {parsha.haftarah.alternateRefs.join('; ')}
                </p>
              )}
              {parsha.haftarah.notes && (
                <p className="text-xs text-charcoal-700/50 italic mt-1.5">{parsha.haftarah.notes}</p>
              )}
            </div>
          )}

          {/* Aliyot */}
          {parsha.aliyot && parsha.aliyot.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal-700/50 mb-3">Aliyos</p>
              <div className="space-y-2">
                {parsha.aliyot.map(a => (
                  <div key={a.number} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-gold-600">{aliyahLabels[a.number - 1] || a.number}</span>
                    </div>
                    <span className="text-sm text-charcoal-800">{a.ref}</span>
                    {a.pesukim && <span className="text-xs text-charcoal-700/40 ml-auto">{a.pesukim}p</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          {parsha.summaryShort && (
            <div className="bg-charcoal-800 rounded-2xl p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-2">Summary</p>
              <p className="text-sm text-white/80 leading-relaxed">{parsha.summaryShort}</p>
            </div>
          )}

          {/* Source link */}
          {parsha.sourceUrl && (
            <a
              href={parsha.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-cream-200 text-sm text-charcoal-700/60 hover:text-gold-500 hover:border-gold-300 transition-colors"
            >
              <ExternalLink size={14} />
              Open full reading on Hebcal
            </a>
          )}

          {/* Disclaimer */}
          <p className="text-[11px] text-charcoal-700/40 text-center leading-relaxed px-2">
            Times and readings are estimates. Follow your local rav/minhag for practical halacha.
          </p>
        </div>
      </div>
    </div>
  )
}
