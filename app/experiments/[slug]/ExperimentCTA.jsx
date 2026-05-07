'use client'

import { useState, useEffect } from 'react'

function MaterialChecklist({ materials, onProgress }) {
  const [checked, setChecked] = useState(new Set())

  useEffect(() => {
    onProgress(checked.size)
  }, [checked])

  const toggle = (i) => {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      {materials.map((m, i) => {
        const done = checked.has(i)
        return (
          <button
            key={i}
            onClick={() => toggle(i)}
            className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all duration-150 ${
              done ? 'border-emerald-400 bg-emerald-50' : 'border-gray-200 bg-white hover:border-orange-300'
            }`}
          >
            <div className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
              done ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'
            }`}>
              {done && <span className="text-white text-xs leading-none">✓</span>}
            </div>
            <span className="text-lg leading-none">{m.icon}</span>
            <span className={`text-xs font-medium leading-snug ${done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
              {m.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default function ExperimentCTA({ materials, slug }) {
  const [checkedCount, setCheckedCount] = useState(0)
  const total    = materials.length
  const allReady = checkedCount === total && total > 0
  const pct      = total > 0 ? Math.round((checkedCount / total) * 100) : 0

  // Broadcast checklist state ke ExperimentFooterCTA via custom event
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('scikids:checklist', {
        detail: { count: checkedCount, total, slug },
      })
    )
  }, [checkedCount, total, slug])

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

      {/* Header + counter */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'var(--font-fredoka)' }}>
          🛒 Bahan &amp; Alat
        </h2>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
          allReady ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-600'
        }`}>
          {checkedCount}/{total} siap
        </span>
      </div>

      {/* Checklist */}
      <MaterialChecklist materials={materials} onProgress={setCheckedCount} />

      {/* Progress bar */}
      <div className="mt-4">
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, background: allReady ? '#10b981' : '#FF6B35' }}
          />
        </div>
      </div>

      {/* Sign / hint */}
      <p className={`mt-3 text-center text-sm font-medium transition-colors duration-300 ${
        allReady       ? 'text-orange-500' :
        checkedCount > 0 ? 'text-gray-500'  : 'text-gray-400'
      }`}>
        {allReady
          ? '🚀 Semua bahan siap! Scroll ke bawah dan tandai selesai!'
          : checkedCount > 0
          ? `${total - checkedCount} bahan lagi — terus semangat! 💪`
          : '👆 Centang semua bahan sebelum mulai eksperimen'}
      </p>

    </div>
  )
}
