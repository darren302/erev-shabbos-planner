'use client'

// Shown when it is currently Shabbos. No interactivity — just calm and beautiful.
export default function ShabbosScreen({ havdalahTime }: { havdalahTime?: string }) {
  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-charcoal-900 text-white px-8 text-center select-none">
      {/* Candle flame emoji pair */}
      <div className="text-5xl mb-6 tracking-widest">🕯️🕯️</div>

      <h1 className="text-3xl font-bold mb-2">Shabbat Shalom</h1>
      <p className="text-white/50 text-sm mb-8 leading-relaxed max-w-xs">
        Erev is resting for Shabbos.{'\n'}
        The app will reopen after Havdalah.
      </p>

      {havdalahTime && (
        <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
          <p className="text-[10px] uppercase tracking-widest text-white/30 mb-0.5">Estimated Havdalah</p>
          <p className="text-base font-semibold text-white/80">{havdalahTime}</p>
        </div>
      )}

      <p className="absolute bottom-10 text-[10px] text-white/20">
        A good Shabbos to you and your family.
      </p>
    </div>
  )
}
