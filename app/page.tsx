import { supabase } from '@/lib/supabase'
import ExperimentList from './ExperimentList'

export const revalidate = 3600

export default async function Home() {
  const { data: experiments, error } = await supabase
    .from('experiments')
    .select('slug, number, title, subtitle, category, age_min, duration_minutes, difficulty')
    .order('number')

  if (error) {
    console.error('Supabase error:', error.message)
  }

  return (
    <main className="min-h-screen">
      <ExperimentList experiments={experiments ?? []} />
    </main>
  )
}
