import fs from 'fs'
import path from 'path'
import { setRequestLocale } from 'next-intl/server'

export const metadata = {
  title: 'Geopolitical Events Feed — GeoRisk Board',
  description: 'Latest geopolitical events with market impact analysis.',
}

const impactBadge: Record<string, string> = {
  high: 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  medium: 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  low: 'bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20',
}

interface GeoEvent {
  id: string
  date: string
  title: string
  description: string
  impact: string
  market_impact: string
  source: string
  source_url: string
}

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const events: GeoEvent[] = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/events.json'), 'utf8'))

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900 text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-violet-400 text-xs font-mono uppercase tracking-widest mb-2">◈ GEOPOLITICAL INTELLIGENCE</p>
          <h1 className="text-4xl font-extrabold mb-2">Events Feed</h1>
          <p className="text-slate-300 text-base max-w-2xl">Latest geopolitical events with market impact analysis.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-4">
        {events.map((e) => (
          <div key={e.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow p-5">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs text-slate-400 font-mono">{e.date}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${impactBadge[e.impact] ?? impactBadge.low}`}>{e.impact}</span>
              <h3 className="font-bold text-slate-900">{e.title}</h3>
            </div>
            <p className="text-sm text-violet-600 font-medium mb-2">Market: {e.market_impact}</p>
            <p className="text-sm text-slate-600 leading-relaxed mb-2">{e.description}</p>
            <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-violet-600 transition-colors">
              Source: {e.source} ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
