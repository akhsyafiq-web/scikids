import type { Metadata } from 'next'
import { Fredoka, Nunito } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SciKids — Eksperimen Sains untuk Anak',
  description:
    'Koleksi 100+ eksperimen sains seru yang bisa dilakukan anak-anak di rumah bersama orang tua. Belajar sains dengan cara yang menyenangkan!',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="min-h-screen" style={{ background: '#FFF8E7' }}>
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="text-2xl font-bold text-orange-500"
              style={{ fontFamily: 'var(--font-fredoka)' }}
            >
              🔬 SciKids
            </Link>
            <Link
              href="/"
              className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  )
}
