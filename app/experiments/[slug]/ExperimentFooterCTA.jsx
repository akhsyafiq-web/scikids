'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import confetti from 'canvas-confetti'

export default function ExperimentFooterCTA({ slug, next }) {
  const [allChecked, setAllChecked] = useState(false)
  const [isDone, setIsDone]         = useState(false)
  const [info, setInfo]             = useState({ count: 0, total: 0 })

  useEffect(() => {
    // Baca status selesai dari localStorage
    try {
      const saved = JSON.parse(localStorage.getItem('scikids_done') || '[]')
      if (saved.includes(slug)) setIsDone(true)
    } catch {}

    // Dengarkan event dari ExperimentCTA (checklist)
    const handler = (e) => {
      const { count, total } = e.detail
      setInfo({ count, total })
      setAllChecked(count === total && total > 0)
    }
    window.addEventListener('scikids:checklist', handler)
    return () => window.removeEventListener('scikids:checklist', handler)
  }, [slug])

  const handleDone = () => {
    if (!allChecked || isDone) return
    setIsDone(true)
    try {
      const saved   = JSON.parse(localStorage.getItem('scikids_done') || '[]')
      localStorage.setItem('scikids_done', JSON.stringify([...new Set([...saved, slug])]))
    } catch {}

    const fire = (opts) => confetti({ ...opts, disableForReducedMotion: true })
    fire({ particleCount: 80, angle: 60,  spread: 55, origin: { x: 0,   y: 0.8 }, colors: ['#FF6B35','#FFD43B','#4ECDC4'] })
    fire({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1,   y: 0.8 }, colors: ['#9775FA','#51CF66','#FF6B35'] })
    fire({ particleCount: 60, angle: 90,  spread: 80, origin: { x: 0.5, y: 0.7 }, colors: ['#FFD43B','#FF6B35','#4ECDC4'] })
  }

  return (
    <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">

      {/* Hint state */}
      <div className="text-center text-sm text-gray-400">
        {isDone
          ? '🎊 Kamu sudah menyelesaikan eksperimen ini!'
          : allChecked
          ? '✅ Bahan lengkap! Klik tombol di bawah untuk menandai selesai.'
          : info.total > 0
          ? `Centang ${info.total - info.count} bahan lagi di atas untuk melanjutkan`
          : 'Centang semua bahan di atas untuk mengaktifkan tombol ini'}
      </div>

      {/* Tandai Selesai */}
      <button
        onClick={handleDone}
        disabled={!allChecked || isDone}
        className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
          isDone
            ? 'bg-emerald-500 text-white cursor-default'
            : allChecked
            ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
        style={{ fontFamily: 'var(--font-fredoka)' }}
      >
        {isDone ? '🎊 Eksperimen Berhasil!' : allChecked ? '✅ Tandai Selesai' : '🔒 Tandai Selesai'}
      </button>

      {/* Ke Eksperimen Selanjutnya */}
      {next ? (
        isDone ? (
          <Link href={`/experiments/${next.slug}`} className="block">
            <div
              className="w-full py-4 rounded-2xl font-bold text-base bg-linear-to-r from-orange-500 to-orange-400 text-white text-center shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              style={{ fontFamily: 'var(--font-fredoka)' }}
            >
              Ke Eksperimen Selanjutnya →
              <span className="block text-xs font-normal text-orange-100 mt-0.5">
                #{next.number} — {next.title}
              </span>
            </div>
          </Link>
        ) : (
          <div
            className="w-full py-4 rounded-2xl font-bold text-base bg-gray-100 text-gray-400 text-center cursor-not-allowed"
            style={{ fontFamily: 'var(--font-fredoka)' }}
          >
            🔒 Ke Eksperimen Selanjutnya
            <span className="block text-xs font-normal mt-0.5">#{next.number} — {next.title}</span>
          </div>
        )
      ) : isDone ? (
        <div
          className="w-full py-4 rounded-2xl font-bold text-base bg-linear-to-r from-purple-500 to-purple-400 text-white text-center"
          style={{ fontFamily: 'var(--font-fredoka)' }}
        >
          🏆 Semua eksperimen selesai!
        </div>
      ) : null}

    </div>
  )
}
