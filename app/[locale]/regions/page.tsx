import fs from 'fs'
import path from 'path'
import { setRequestLocale } from 'next-intl/server'
import RegionCard from '@/components/RegionCard'

export const metadata = {
  title: 'All Regions — GeoRisk Board',
  description: 'All 10 world regions ranked by geopolitical risk score.',
}

interface Region {
  id: string
  name: string
  slug: string
  risk_score: number
  prev_score: number
  delta: number
  trend: string
  market_sensitivity: string
  key_risk: string
  main_conflict: string
  affected_markets: string[]
  last_updated: string
}

export default async function RegionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const regions = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/regions.json'), 'utf8'))
  const sorted = [...regions].sort((a: Region, b: Region) => b.risk_score - a.risk_score)

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-xs font-mono uppercase tracking-widest mb-2">◈ GEOPOLITICAL INTELLIGENCE</p>
          <h1 className="text-4xl font-extrabold mb-2">All Regions</h1>
          <p className="text-slate-300 text-base max-w-2xl">All {regions.length} world regions ranked by geopolitical risk score.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((r: Region, i: number) => (
            <div key={r.id} className="relative">
              <span className="absolute top-4 left-4 text-slate-300 font-black text-lg z-10 bg-white rounded-full w-7 h-7 flex items-center justify-center text-sm shadow border border-slate-100">#{i+1}</span>
              <div className="pl-2"><RegionCard region={r} locale={locale} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
