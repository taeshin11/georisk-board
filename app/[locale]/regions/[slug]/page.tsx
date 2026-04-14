'use client'
import { useEffect, useState } from 'react'
import { use } from 'react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface Region {
  id: string; name: string; slug: string; risk_score: number; prev_score: number; delta: number
  trend: string; market_sensitivity: string; key_risk: string; main_conflict: string
  affected_markets: string[]; description: string; last_updated: string
}

interface Event {
  id: number; date: string; title: string; impact: string; market_impact: string
  region_slug: string; description: string; source: string; source_url: string
}

export default function RegionDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = use(params)
  const [region, setRegion] = useState<Region | null>(null)
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    fetch('/data/regions.json').then(r => r.json()).then((regions: Region[]) => {
      setRegion(regions.find(r => r.slug === slug) || null)
    })
    fetch('/data/events.json').then(r => r.json()).then((evts: Event[]) => {
      setEvents(evts.filter(e => e.region_slug === slug))
    })
  }, [slug])

  if (!region) return <div className="text-slate-400 p-8">Loading...</div>

  const radarData = [
    { subject: 'Military', A: region.risk_score * 0.9 },
    { subject: 'Economic', A: region.risk_score * 0.8 },
    { subject: 'Political', A: region.risk_score * 0.85 },
    { subject: 'Humanitarian', A: region.risk_score * 0.7 },
    { subject: 'Regional', A: region.risk_score * 0.75 },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold text-slate-900">{region.name}</h1>
        <span className="text-4xl font-black text-red-500">{region.risk_score.toFixed(1)}/10</span>
      </div>
      <p className="text-slate-600">{region.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Risk Breakdown</h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
              <Radar dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h2 className="text-lg font-semibold text-slate-800 mb-3">Market Impact</h2>
          <p className="text-sm text-slate-600 mb-3">Sensitivity: <strong className="text-slate-900">{region.market_sensitivity}</strong></p>
          <p className="text-sm text-slate-500 mb-2">Affected markets:</p>
          <div className="flex flex-wrap gap-2">
            {region.affected_markets.map(m => (
              <span key={m} className="bg-slate-100 text-slate-700 px-3 py-1 rounded text-sm">{m}</span>
            ))}
          </div>
          <div className="mt-4 p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-400">Key Risk:</p>
            <p className="text-sm text-slate-800">{region.key_risk}</p>
          </div>
        </div>
      </div>

      {events.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Region Events</h2>
          <div className="space-y-3">
            {events.map(e => (
              <div key={e.id} className="bg-white rounded-2xl border border-slate-100 p-4">
                <div className="flex gap-2 items-center mb-1">
                  <span className="text-xs text-slate-400">{e.date}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${e.impact === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>{e.impact}</span>
                  <strong className="text-slate-900 text-sm">{e.title}</strong>
                </div>
                <p className="text-xs text-violet-600 mb-1">Market: {e.market_impact}</p>
                <p className="text-sm text-slate-600">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
