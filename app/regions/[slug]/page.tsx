'use client'
import { useEffect, useState } from 'react'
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

export default function RegionDetailPage({ params }: { params: { slug: string } }) {
  const [region, setRegion] = useState<Region | null>(null)
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    fetch('/data/regions.json').then(r => r.json()).then((regions: Region[]) => {
      setRegion(regions.find(r => r.slug === params.slug) || null)
    })
    fetch('/data/events.json').then(r => r.json()).then((evts: Event[]) => {
      setEvents(evts.filter(e => e.region_slug === params.slug))
    })
  }, [params.slug])

  if (!region) return <div className="text-gray-400 p-8">Loading...</div>

  const radarData = [
    { subject: 'Military', A: region.risk_score * 0.9 },
    { subject: 'Economic', A: region.risk_score * 0.8 },
    { subject: 'Political', A: region.risk_score * 0.85 },
    { subject: 'Humanitarian', A: region.risk_score * 0.7 },
    { subject: 'Regional', A: region.risk_score * 0.75 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold text-white">{region.name}</h1>
        <span className="text-4xl font-black text-red-400">{region.risk_score.toFixed(1)}/10</span>
      </div>
      <p className="text-gray-300">{region.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-2">Risk Breakdown</h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Radar dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
              <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-gray-900 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3">Market Impact</h2>
          <p className="text-sm text-gray-300 mb-3">Sensitivity: <strong className="text-white">{region.market_sensitivity}</strong></p>
          <p className="text-sm text-gray-400 mb-2">Affected markets:</p>
          <div className="flex flex-wrap gap-2">
            {region.affected_markets.map(m => (
              <span key={m} className="bg-gray-800 text-gray-200 px-3 py-1 rounded text-sm">{m}</span>
            ))}
          </div>
          <div className="mt-4 p-3 bg-gray-800 rounded">
            <p className="text-xs text-gray-400">Key Risk:</p>
            <p className="text-sm text-white">{region.key_risk}</p>
          </div>
        </div>
      </div>

      {events.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-3">Region Events</h2>
          <div className="space-y-3">
            {events.map(e => (
              <div key={e.id} className="bg-gray-900 rounded-lg p-4">
                <div className="flex gap-2 items-center mb-1">
                  <span className="text-xs text-gray-500">{e.date}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${e.impact === 'high' ? 'bg-red-900 text-red-200' : 'bg-orange-900 text-orange-200'}`}>{e.impact}</span>
                  <strong className="text-white text-sm">{e.title}</strong>
                </div>
                <p className="text-xs text-orange-300 mb-1">Market: {e.market_impact}</p>
                <p className="text-sm text-gray-300">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
