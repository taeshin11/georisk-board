import fs from 'fs'
import path from 'path'
import RegionCard from '@/components/RegionCard'
import RiskBarChart from '@/components/RiskBarChart'

export const metadata = {
  title: 'GeoRisk Board — Global Geopolitical Risk Dashboard for Investors',
  description: 'Real-time geopolitical risk scores for 10 world regions. Market sensitivity analysis, conflict tracking, and event feed.',
}

export default function HomePage() {
  const regions = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/regions.json'), 'utf8'))
  const events = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/events.json'), 'utf8'))
  const sorted = [...regions].sort((a: any, b: any) => b.risk_score - a.risk_score)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">GeoRisk Board</h1>
        <p className="text-gray-400">Geopolitical risk dashboard for investors. Regional risk scores + market sensitivity. Updated 2026-04-14.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Regions Tracked', value: regions.length, color: 'text-blue-400' },
          { label: 'Critical Market Risk', value: regions.filter((r: any) => r.market_sensitivity === 'critical').length, color: 'text-red-400' },
          { label: 'Worsening Trend', value: regions.filter((r: any) => r.trend === 'worsening').length, color: 'text-orange-400' },
          { label: 'Avg Risk Score', value: (regions.reduce((s: number, r: any) => s + r.risk_score, 0) / regions.length).toFixed(1), color: 'text-yellow-400' },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 rounded-lg p-4">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 rounded-lg p-4">
        <h2 className="text-lg font-semibold text-white mb-4">Risk Score by Region</h2>
        <RiskBarChart regions={regions} />
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Top Risk Regions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((r: any) => <RegionCard key={r.id} region={r} />)}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Recent Events</h2>
          <a href="/events" className="text-sm text-blue-400 hover:underline">All events →</a>
        </div>
        <div className="space-y-3">
          {events.slice(0, 5).map((e: any) => (
            <div key={e.id} className="bg-gray-900 rounded-lg p-4">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs text-gray-500">{e.date}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${e.impact === 'high' ? 'bg-red-900 text-red-200' : e.impact === 'medium' ? 'bg-orange-900 text-orange-200' : 'bg-gray-700 text-gray-300'}`}>
                  {e.impact}
                </span>
                <h3 className="font-semibold text-white">{e.title}</h3>
              </div>
              <p className="text-xs text-orange-300 mb-1">Market: {e.market_impact}</p>
              <p className="text-sm text-gray-300">{e.description}</p>
              <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">Source: {e.source}</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
