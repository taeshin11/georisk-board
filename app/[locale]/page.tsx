import fs from 'fs'
import path from 'path'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import RegionCard from '@/components/RegionCard'
import RiskBarChart from '@/components/RiskBarChart'
import Link from 'next/link'

export const metadata = {
  title: 'GeoRisk Board | Real-Time Conflict Intelligence',
  description: 'Geopolitical risk scores, country stability ratings, and political risk analysis for global investors and analysts',
  keywords: 'geopolitical risk, country risk, political risk, stability index, sovereign risk, country ratings',
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const regions = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/regions.json'), 'utf8'))
  const events = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/events.json'), 'utf8'))
  const sorted = [...regions].sort((a: { risk_score: number }, b: { risk_score: number }) => b.risk_score - a.risk_score)
  const avgScore = (regions.reduce((s: number, r: { risk_score: number }) => s + r.risk_score, 0) / regions.length).toFixed(1)
  const criticalCount = regions.filter((r: { market_sensitivity: string }) => r.market_sensitivity === 'critical').length
  const highSensitivity = regions.filter((r: { market_sensitivity: string }) => r.market_sensitivity === 'critical' || r.market_sensitivity === 'high').length

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-xs font-mono uppercase tracking-widest mb-3">◈ GEOPOLITICAL INTELLIGENCE</p>
          <div className="flex flex-col lg:flex-row lg:items-end gap-8">
            <div className="flex-1">
              <h1 className="text-5xl font-extrabold mb-4">GeoRisk <span className="text-violet-400">Board</span></h1>
              <p className="text-slate-300 text-lg max-w-2xl">{t('home.subtitle')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-violet-400">{regions.length}</div>
                <div className="text-xs text-slate-400 mt-1">Regions Tracked</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-yellow-400">{avgScore}</div>
                <div className="text-xs text-slate-400 mt-1">Avg Risk Score</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-red-400">{criticalCount}</div>
                <div className="text-xs text-slate-400 mt-1">Critical Markets</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-orange-400">{highSensitivity}</div>
                <div className="text-xs text-slate-400 mt-1">High Sensitivity</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Risk Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Risk Score by Region</h2>
          <RiskBarChart regions={regions} />
        </div>

        {/* Region Cards */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-5">Top Risk Regions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sorted.map((r: { id: string; name: string; slug: string; risk_score: number; prev_score: number; delta: number; trend: string; market_sensitivity: string; key_risk: string; main_conflict: string; affected_markets: string[]; last_updated: string }) => (
              <RegionCard key={r.id} region={r} locale={locale} />
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-slate-900">Recent Events</h2>
            <Link href={`/${locale}/events`} className="text-violet-600 hover:text-violet-800 text-sm font-medium">All events →</Link>
          </div>
          <div className="space-y-3">
            {events.slice(0, 5).map((e: { id: string; date: string; title: string; description: string; impact: string; market_impact: string; source: string; source_url: string }) => (
              <div key={e.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs text-slate-400 font-mono">{e.date}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                    e.impact === 'high' ? 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20' :
                    e.impact === 'medium' ? 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20' :
                    'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20'
                  }`}>
                    {e.impact}
                  </span>
                  <h3 className="font-semibold text-slate-900">{e.title}</h3>
                </div>
                <p className="text-xs text-violet-600 font-medium mb-2">Market: {e.market_impact}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
                <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-violet-600 mt-2 inline-block">Source: {e.source} ↗</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
