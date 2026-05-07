'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const CATEGORY_STYLES = {
  kimia:   { bg: 'bg-orange-50', border: 'border-orange-200', pill: 'bg-orange-100 text-orange-700', label: '⚗️ Kimia',   numColor: 'text-orange-200' },
  fisika:  { bg: 'bg-teal-50',   border: 'border-teal-200',   pill: 'bg-teal-100 text-teal-700',     label: '⚡ Fisika',  numColor: 'text-teal-200'   },
  biologi: { bg: 'bg-green-50',  border: 'border-green-200',  pill: 'bg-green-100 text-green-700',   label: '🌿 Biologi', numColor: 'text-green-200'  },
  bumi:    { bg: 'bg-purple-50', border: 'border-purple-200', pill: 'bg-purple-100 text-purple-700', label: '🌍 Bumi',    numColor: 'text-purple-200' },
}

const DIFFICULTY_STYLES = {
  mudah:  'bg-emerald-100 text-emerald-700',
  sedang: 'bg-amber-100 text-amber-700',
  sulit:  'bg-red-100 text-red-700',
}

const TABS = [
  { id: 'semua',   label: 'Semua' },
  { id: 'selesai', label: '✅ Selesai' },
  { id: 'belum',   label: '🔘 Belum Dicoba' },
]

const CATEGORY_FILTERS = [
  { id: 'semua',   label: 'Semua',   emoji: '🔬' },
  { id: 'kimia',   label: 'Kimia',   emoji: '⚗️' },
  { id: 'fisika',  label: 'Fisika',  emoji: '⚡' },
  { id: 'biologi', label: 'Biologi', emoji: '🌿' },
  { id: 'bumi',    label: 'Bumi',    emoji: '🌍' },
]

function Badge({ className, children }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium ${className}`}>
      {children}
    </span>
  )
}

function ProgressBar({ value, max }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  const msg =
    pct === 0   ? 'Yuk mulai eksperimen pertamamu! 🚀' :
    pct < 30    ? 'Awal yang bagus, terus semangat! 💪' :
    pct < 60    ? 'Sudah setengah jalan, keren! 🌟' :
    pct < 100   ? 'Hampir selesai semua, luar biasa! 🔥' :
                  '🎉 Semua eksperimen sudah selesai!'

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="font-bold text-gray-800 text-lg leading-tight" style={{ fontFamily: 'var(--font-fredoka)' }}>
            Progress Eksperimen 🏆
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">{msg}</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-orange-500" style={{ fontFamily: 'var(--font-fredoka)' }}>
            {pct}%
          </span>
          <p className="text-xs text-gray-400">{value}/{max}</p>
        </div>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5">
        <div
          className="bg-gradient-to-r from-orange-400 to-orange-500 h-2.5 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default function ExperimentList({ experiments }) {
  const [completedSlugs, setCompletedSlugs] = useState(new Set())
  const [activeTab, setActiveTab]         = useState('semua')
  const [activeCategory, setActiveCategory] = useState('semua')
  const [search, setSearch]               = useState('')

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('scikids_done') || '[]')
      setCompletedSlugs(new Set(saved))
    } catch {}
  }, [])

  const toggleDone = (e, slug) => {
    e.preventDefault()
    e.stopPropagation()
    setCompletedSlugs(prev => {
      const next = new Set(prev)
      next.has(slug) ? next.delete(slug) : next.add(slug)
      localStorage.setItem('scikids_done', JSON.stringify([...next]))
      return next
    })
  }

  const sorted      = [...experiments].sort((a, b) => a.number - b.number)
  const nextExp     = sorted.find(e => !completedSlugs.has(e.slug))
  const completedCount = completedSlugs.size

  const filtered = experiments.filter(e => {
    const matchSearch   = e.title.toLowerCase().includes(search.toLowerCase())
    const matchTab      = activeTab === 'semua'   ? true
                        : activeTab === 'selesai' ? completedSlugs.has(e.slug)
                        : !completedSlugs.has(e.slug)
    const matchCategory = activeCategory === 'semua' ? true : e.category === activeCategory
    return matchSearch && matchTab && matchCategory
  })

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 animate-fadeIn">

      {/* Hero title */}
      <div className="text-center mb-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'var(--font-fredoka)' }}>
          Eksperimen Sains Seru! 🧪
        </h1>
        <p className="text-gray-400 text-sm">{experiments.length} eksperimen yang bisa kamu coba di rumah</p>
      </div>

      {/* Gamification progress */}
      <ProgressBar value={completedCount} max={experiments.length} />

      {/* CTA — next experiment */}
      {nextExp && (
        <Link href={`/experiments/${nextExp.slug}`} className="block mb-5 group">
          <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl p-4 flex items-center justify-between hover:shadow-lg transition-all duration-200">
            <div>
              <p className="text-orange-100 text-xs font-semibold uppercase tracking-wider mb-1">
                {completedCount === 0 ? '🚀 Mulai sekarang' : '▶️ Lanjutkan'}
              </p>
              <p className="text-white font-bold text-base" style={{ fontFamily: 'var(--font-fredoka)' }}>
                #{nextExp.number} — {nextExp.title}
              </p>
              <p className="text-orange-100 text-xs mt-0.5">{nextExp.subtitle}</p>
            </div>
            <span className="text-white text-xl shrink-0 ml-4 group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </Link>
      )}

      {/* Search */}
      <input
        type="text"
        placeholder="Cari eksperimen..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full px-4 py-2.5 mb-4 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition"
      />

      {/* Tab bar */}
      <div className="flex gap-2 mb-3 flex-wrap">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-orange-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORY_FILTERS.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat.id
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Result count */}
      {(search || activeTab !== 'semua' || activeCategory !== 'semua') && (
        <p className="text-xs text-gray-400 mb-3">{filtered.length} eksperimen ditemukan</p>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(exp => {
          const cat  = CATEGORY_STYLES[exp.category] ?? CATEGORY_STYLES.kimia
          const done = completedSlugs.has(exp.slug)
          return (
            <Link key={exp.slug} href={`/experiments/${exp.slug}`} className="group block p-3">
              <div className={`relative rounded-xl border ${cat.border} ${cat.bg} p-3 h-full flex flex-col gap-3 transition-all duration-150 group-hover:shadow-md group-hover:-translate-y-0.5 ${done ? 'opacity-75' : ''}`}>

                {/* Done badge overlay */}
                {done && (
                  <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    ✓ Selesai
                  </div>
                )}

                {/* Top: number + category */}
                <div className="flex items-center justify-between">
                  <span className={`text-5xl font-bold leading-none select-none ${cat.numColor}`} style={{ fontFamily: 'var(--font-fredoka)' }}>
                    {exp.number}
                  </span>
                  <Badge className={cat.pill}>{cat.label}</Badge>
                </div>

                {/* Title + subtitle */}
                <div className="flex flex-col gap-1 flex-1">
                  <h2 className="text-lg font-bold text-gray-800 leading-snug" style={{ fontFamily: 'var(--font-fredoka)' }}>
                    {exp.title}
                  </h2>
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{exp.subtitle}</p>
                </div>

                {/* Meta badges + toggle */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-black/5">
                  <Badge className="bg-white/70 text-gray-500 border border-gray-200">👶 {exp.age_min}+ thn</Badge>
                  <Badge className="bg-white/70 text-gray-500 border border-gray-200">⏱ {exp.duration_minutes} mnt</Badge>
                  <Badge className={DIFFICULTY_STYLES[exp.difficulty]}>{exp.difficulty}</Badge>
                  <button
                    onClick={e => toggleDone(e, exp.slug)}
                    className={`ml-auto shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      done
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-gray-300 bg-white hover:border-emerald-400'
                    }`}
                    title={done ? 'Tandai belum selesai' : 'Tandai selesai'}
                  >
                    {done && <span className="text-xs leading-none">✓</span>}
                  </button>
                </div>

              </div>
            </Link>
          )
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-3">🔬</p>
          <p className="text-base font-semibold text-gray-500">Tidak ada eksperimen yang cocok.</p>
          <p className="text-sm mt-1">Coba ubah filter atau kata kunci pencarian.</p>
        </div>
      )}
    </div>
  )
}
