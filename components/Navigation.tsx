'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Calendar, BookOpen, LayoutTemplate, Users } from 'lucide-react'

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/create', icon: Calendar, label: 'Plan' },
  { href: '/templates', icon: LayoutTemplate, label: 'Templates' },
  { href: '/learn', icon: BookOpen, label: 'Learn' },
  { href: '/people', icon: Users, label: 'People' },
]

export default function Navigation() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-cream-200 z-50">
      <div className="flex items-center justify-around px-2 py-2" style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                active ? 'text-gold-500' : 'text-charcoal-700 opacity-40 hover:opacity-70'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className={`text-[10px] ${active ? 'font-semibold' : 'font-normal'}`}>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
