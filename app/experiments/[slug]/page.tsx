import { notFound } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import MaterialChecklist from './MaterialChecklist'

export const revalidate = 3600

const CATEGORY_THEME = {
  kimia:   { gradient: 'from-orange-400 to-orange-600', emoji: '⚗️',  pill: 'bg-orange-100 text-orange-700' },
  fisika:  { gradient: 'from-teal-400 to-teal-600',    emoji: '⚡',   pill: 'bg-teal-100 text-teal-700'    },
  biologi: { gradient: 'from-green-400 to-green-600',  emoji: '🌿',   pill: 'bg-green-100 text-green-700'  },
  bumi:    { gradient: 'from-purple-400 to-purple-600',emoji: '🌍',   pill: 'bg-purple-100 text-purple-700'},
}

const DIFFICULTY_STYLES = {
  mudah:  'bg-emerald-100 text-emerald-700',
  sedang: 'bg-amber-100 text-amber-700',
  sulit:  'bg-red-100 text-red-700',
}

export async function generateStaticParams() {
  const { data } = await supabase.from('experiments').select('slug')
  return (data ?? []).map(e => ({ slug: e.slug }))
}

async function getExperiment(slug: string) {
  const { data } = await supabase
    .from('experiments')
    .select('*')
    .eq('slug', slug)
    .single()
  return data
}

async function getNeighbors(number: number) {
  const [prev, next] = await Promise.all([
    supabase.from('experiments').select('slug, number, title').eq('number', number - 1).single(),
    supabase.from('experiments').select('slug, number, title').eq('number', number + 1).single(),
  ])
  return { prev: prev.data, next: next.data }
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h2 className="text-lg font-bold text-gray-800 mb-4" style={{ fontFamily: 'var(--font-fredoka)' }}>
        {title}
      </h2>
      {children}
    </div>
  )
}

export default async function ExperimentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const exp = await getExperiment(slug)
  if (!exp) notFound()

  const { prev, next } = await getNeighbors(exp.number)
  const theme = CATEGORY_THEME[exp.category as keyof typeof CATEGORY_THEME] ?? CATEGORY_THEME.kimia

  return (
    <main className="max-w-[480px] mx-auto px-4 py-6 flex flex-col gap-4">

      {/* Back */}
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1">
        ← Kembali ke semua eksperimen
      </Link>

      {/* 1. Header */}
      <div>
        <p className="text-sm font-semibold text-gray-400 mb-1">Eksperimen #{exp.number}</p>
        <h1 className="text-3xl font-bold text-gray-800 leading-tight mb-1" style={{ fontFamily: 'var(--font-fredoka)' }}>
          {exp.title}
        </h1>
        <p className="text-gray-500 text-sm">{exp.subtitle}</p>
      </div>

      {/* 2. Hero */}
      <div className={`bg-gradient-to-br ${theme.gradient} rounded-2xl h-40 flex items-center justify-center`}>
        <span className="text-7xl drop-shadow-lg">{theme.emoji}</span>
      </div>

      {/* 3. Badge row */}
      <div className="flex flex-wrap gap-2">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${theme.pill}`}>
          {theme.emoji} {exp.category.charAt(0).toUpperCase() + exp.category.slice(1)}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
          👶 {exp.age_min}+ tahun
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
          ⏱ {exp.duration_minutes} menit
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${DIFFICULTY_STYLES[exp.difficulty as keyof typeof DIFFICULTY_STYLES]}`}>
          {exp.difficulty}
        </span>
      </div>

      {/* 4. Apa yang Terjadi */}
      <SectionCard title="🔍 Apa yang Terjadi?">
        <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
      </SectionCard>

      {/* 5. Bahan & Alat */}
      <SectionCard title="🛒 Bahan & Alat">
        <MaterialChecklist materials={exp.materials ?? []} />
      </SectionCard>

      {/* 6. Langkah-Langkah */}
      <SectionCard title="📋 Langkah-Langkah">
        <ol className="flex flex-col gap-0">
          {(exp.steps ?? []).map((step: { text: string }, i: number) => (
            <li key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </div>
                {i < exp.steps.length - 1 && (
                  <div className="w-0.5 bg-orange-200 flex-1 my-1" />
                )}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed pb-4">{step.text}</p>
            </li>
          ))}
        </ol>
      </SectionCard>

      {/* 7. Kok Bisa? */}
      <SectionCard title="🧠 Kok Bisa?">
        <p className="text-sm text-gray-600 leading-relaxed mb-3">{exp.science_explanation}</p>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <p className="text-xs font-bold text-emerald-700 mb-1">💡 Fun Fact</p>
          <p className="text-sm text-emerald-800 leading-relaxed">{exp.fun_fact}</p>
        </div>
      </SectionCard>

      {/* 8. Tantangan Extra */}
      <SectionCard title="🌟 Tantangan Extra!">
        <div className="flex flex-col gap-3">
          {(exp.challenges ?? []).map((c: { stars: number; text: string }, i: number) => (
            <div key={i} className="flex gap-3 items-start p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <span className="text-base leading-none shrink-0">
                {'⭐'.repeat(c.stars)}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* 9. Catatan Keamanan */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-red-700 mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-fredoka)' }}>
          ⚠️ Catatan Keamanan
        </h2>
        <p className="text-sm text-red-700 leading-relaxed">{exp.safety_note}</p>
      </div>

      {/* 10. Prev / Next nav */}
      <div className="grid grid-cols-2 gap-3 mt-2">
        {prev ? (
          <Link href={`/experiments/${prev.slug}`} className="group">
            <div className="bg-white border border-gray-200 rounded-xl p-4 h-full hover:border-orange-300 hover:shadow-sm transition-all">
              <p className="text-xs text-gray-400 mb-1">← Sebelumnya</p>
              <p className="text-sm font-semibold text-gray-700 leading-snug group-hover:text-orange-500 transition-colors">
                #{prev.number} {prev.title}
              </p>
            </div>
          </Link>
        ) : <div />}

        {next ? (
          <Link href={`/experiments/${next.slug}`} className="group">
            <div className="bg-white border border-gray-200 rounded-xl p-4 h-full text-right hover:border-orange-300 hover:shadow-sm transition-all">
              <p className="text-xs text-gray-400 mb-1">Selanjutnya →</p>
              <p className="text-sm font-semibold text-gray-700 leading-snug group-hover:text-orange-500 transition-colors">
                #{next.number} {next.title}
              </p>
            </div>
          </Link>
        ) : <div />}
      </div>

    </main>
  )
}
