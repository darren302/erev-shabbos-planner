'use client'

import { useState } from 'react'
import { Check, Star, Zap, Heart, Globe } from 'lucide-react'

const FREE_FEATURES = [
  'Create unlimited Shabbos plans',
  'Default menu templates (Simple, Standard, Last-Minute)',
  'Grocery list organized by category',
  'Task checklist with timing groups',
  'Guest tracking with adult/kid counts',
  'Curated learning content library',
]

const PLUS_FEATURES = [
  'Everything in Free, always',
  'Sync across devices (coming soon)',
  'Custom candle lighting push alerts',
  'AI-powered menu suggestions',
  'Export grocery list to PDF',
  'Yom Tov planning mode',
  'Recurring weekly Shabbos templates',
  'Dietary restriction tracking',
  'Priority support',
]

export default function PlusPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual')

  return (
    <div className="px-4 pt-12 pb-10">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 bg-gold-100 text-gold-600 px-3 py-1.5 rounded-full text-xs font-semibold mb-4">
          <Star size={11} /> Erev Plus
        </div>
        <h1 className="text-2xl font-bold text-charcoal-800 mb-2 leading-tight">
          Shabbos planning,<br />elevated.
        </h1>
        <p className="text-charcoal-700/50 text-sm leading-relaxed">
          Everything you need for a beautiful,<br />organized Shabbos — every week.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-2 mb-5">
        <button
          onClick={() => setBilling('monthly')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${billing === 'monthly' ? 'bg-charcoal-800 text-white' : 'text-charcoal-700/50'}`}
        >Monthly</button>
        <button
          onClick={() => setBilling('annual')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${billing === 'annual' ? 'bg-charcoal-800 text-white' : 'text-charcoal-700/50'}`}
        >
          Annual
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${billing === 'annual' ? 'bg-gold-400 text-white' : 'bg-gold-100 text-gold-600'}`}>
            −25%
          </span>
        </button>
      </div>

      {/* Pricing card */}
      <div className="bg-charcoal-800 rounded-3xl p-6 text-white mb-6">
        <div className="flex items-end gap-1 mb-1">
          <span className="text-4xl font-bold">{billing === 'annual' ? '$3' : '$4'}</span>
          <span className="text-white/50 mb-1.5 text-sm">/month</span>
        </div>
        {billing === 'annual' && (
          <p className="text-white/40 text-xs mb-1">Billed annually as $36/year</p>
        )}
        <p className="text-white/40 text-xs mb-6">Cancel anytime · no contracts</p>

        <button className="w-full bg-gold-400 text-white font-bold py-4 rounded-2xl text-sm active:scale-95 transition-transform shadow-lg mb-3">
          Start Free 14-Day Trial
        </button>
        <p className="text-center text-white/40 text-xs">No credit card required to start</p>
      </div>

      {/* Feature comparison */}
      <div className="space-y-3 mb-8">
        <div className="bg-white rounded-2xl border border-cream-200 p-4">
          <h3 className="font-semibold text-charcoal-800 text-sm mb-3">Free — Always Free</h3>
          <div className="space-y-2.5">
            {FREE_FEATURES.map(f => (
              <div key={f} className="flex items-start gap-2.5">
                <Check size={13} className="text-charcoal-700/40 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-charcoal-700/70">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-gold-300 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Star size={14} className="text-gold-500" />
            <h3 className="font-semibold text-charcoal-800 text-sm">Erev Plus</h3>
          </div>
          <div className="space-y-2.5">
            {PLUS_FEATURES.map(f => (
              <div key={f} className="flex items-start gap-2.5">
                <Check size={13} className="text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-charcoal-700">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-white rounded-2xl border border-cream-200 p-3 text-center">
          <Zap size={18} className="text-gold-400 mx-auto mb-1.5" />
          <p className="text-xs font-semibold text-charcoal-800">Fast</p>
          <p className="text-[10px] text-charcoal-700/50 mt-0.5">Plan in minutes</p>
        </div>
        <div className="bg-white rounded-2xl border border-cream-200 p-3 text-center">
          <Heart size={18} className="text-gold-400 mx-auto mb-1.5" />
          <p className="text-xs font-semibold text-charcoal-800">Thoughtful</p>
          <p className="text-[10px] text-charcoal-700/50 mt-0.5">Built for families</p>
        </div>
        <div className="bg-white rounded-2xl border border-cream-200 p-3 text-center">
          <Globe size={18} className="text-gold-400 mx-auto mb-1.5" />
          <p className="text-xs font-semibold text-charcoal-800">Offline</p>
          <p className="text-[10px] text-charcoal-700/50 mt-0.5">Works anywhere</p>
        </div>
      </div>

      {/* Early access */}
      <div className="bg-cream-200 rounded-2xl p-5 text-center">
        <p className="text-sm font-bold text-charcoal-800 mb-1">🌟 Founding Member Offer</p>
        <p className="text-xs text-charcoal-700/60 mb-4 leading-relaxed">
          Be among the first 500 members and lock in the founding rate forever — even as we add more features.
        </p>

        {submitted ? (
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm font-semibold text-gold-600">You&apos;re on the list! 🕯️</p>
            <p className="text-xs text-charcoal-700/50 mt-1">We&apos;ll reach out when your spot is ready.</p>
          </div>
        ) : (
          <>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white border border-cream-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300 mb-3"
            />
            <button
              onClick={() => { if (email) setSubmitted(true) }}
              className="w-full bg-charcoal-800 text-white font-semibold py-3.5 rounded-xl text-sm active:scale-95 transition-transform"
            >
              Join Early Access
            </button>
          </>
        )}
      </div>
    </div>
  )
}
