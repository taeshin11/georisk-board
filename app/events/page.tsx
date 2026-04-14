import fs from 'fs'
import path from 'path'

export const metadata = {
  title: 'Geopolitical Events Feed — GeoRisk Board',
  description: 'Latest geopolitical events with market impact analysis.',
}

const impactColors: Record<string, string> = {
  high: 'bg-red-900 text-red-200',
  medium: 'bg-orange-900 text-orange-200',
  low: 'bg-gray-700 text-gray-300',
}

export default function EventsPage() {
  const events = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/events.json'), 'utf8'))
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Geopolitical Events Feed</h1>
      <div className="space-y-4">
        {events.map((e: any) => (
          <div key={e.id} className="bg-gray-900 rounded-lg p-5 border border-gray-800">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs text-gray-500">{e.date}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${impactColors[e.impact]}`}>{e.impact}</span>
              <h3 className="font-semibold text-white">{e.title}</h3>
            </div>
            <p className="text-sm text-orange-300 mb-2">📊 Market: {e.market_impact}</p>
            <p className="text-sm text-gray-300 mb-2">{e.description}</p>
            <a href={e.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
              Source: {e.source}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
