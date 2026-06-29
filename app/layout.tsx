import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from '@/lib/store'
import Navigation from '@/components/Navigation'
import ShabbosGuard from '@/components/ShabbosGuard'

export const metadata: Metadata = {
  title: 'Erev — From chaos to candle lighting.',
  description: 'Shabbos prep planner for Jewish families',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream-100 min-h-screen font-sans">
        <AppProvider>
          <ShabbosGuard>
            <div className="max-w-md mx-auto min-h-screen flex flex-col bg-cream-100 relative">
              <main className="flex-1 pb-24">{children}</main>
              <Navigation />
            </div>
          </ShabbosGuard>
        </AppProvider>
      </body>
    </html>
  )
}
