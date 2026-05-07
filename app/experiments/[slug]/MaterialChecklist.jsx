'use client'

import { useState } from 'react'

export default function MaterialChecklist({ materials }) {
  const [checked, setChecked] = useState(new Set())

  const toggle = (i) =>
    setChecked(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  const allDone = materials.length > 0 && checked.size === materials.length

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {materials.map((m, i) => {
          const done = checked.has(i)
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all duration-150 ${
                done
                  ? 'border-emerald-400 bg-emerald-50'
                  : 'border-gray-200 bg-white hover:border-orange-300'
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
      {allDone && (
        <p className="text-center text-emerald-600 font-semibold text-sm mt-3">
          🎉 Semua bahan sudah siap! Yuk mulai eksperimen!
        </p>
      )}
    </div>
  )
}
