import Link from 'next/link'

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

function getRiskColor(score: number) {
  if (score >= 8) return { border: 'border-red-700', bg: 'bg-red-950/20', score: 'text-red-400', badge: 'bg-red-900 text-red-200' }
  if (score >= 6) return { border: 'border-orange-700', bg: 'bg-orange-950/20', score: 'text-orange-400', badge: 'bg-orange-900 text-orange-200' }
  if (score >= 4) return { border: 'border-yellow-700', bg: 'bg-yellow-950/20', score: 'text-yellow-400', badge: 'bg-yellow-900 text-yellow-200' }
  return { border: 'border-green-700', bg: 'bg-green-950/20', score: 'text-green-400', badge: 'bg-green-900 text-green-200' }
}

const sensitivityColors: Record<string, string> = {
  critical: 'bg-red-800 text-red-200',
  high: 'bg-orange-800 text-orange-200',
  medium: 'bg-yellow-800 text-yellow-200',
  low: 'bg-green-800 text-green-200',
}

export default function RegionCard({ region }: { region: Region }) {
  const colors = getRiskColor(region.risk_score)
  const trendArrow = region.delta > 0 ? '▲' : region.delta < 0 ? '▼' : '→'
  const trendColor = region.delta > 0 ? 'text-red-400' : region.delta < 0 ? 'text-green-400' : 'text-gray-400'

  return (
    <div className={`rounded-lg border ${colors.border} ${colors.bg} p-5 hover:opacity-90 transition-opacity`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-white text-lg">{region.name}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{region.main_conflict}</p>
        </div>
        <div className="text-right">
          <p className={`text-4xl font-black ${colors.score}`}>{region.risk_score.toFixed(1)}</p>
          <p className={`text-sm font-bold ${trendColor}`}>{trendArrow} {Math.abs(region.delta).toFixed(1)}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${sensitivityColors[region.market_sensitivity] || 'bg-gray-700 text-gray-300'}`}>
          Market: {region.market_sensitivity}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${region.trend === 'worsening' ? 'bg-red-900 text-red-200' : 'bg-gray-700 text-gray-300'}`}>
          {region.trend}
        </span>
      </div>
      <p className="text-xs text-gray-300 mb-2">{region.key_risk}</p>
      <div className="flex flex-wrap gap-1 mb-3">
        {region.affected_markets.slice(0,3).map(m => (
          <span key={m} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">{m}</span>
        ))}
      </div>
      <Link href={`/regions/${region.slug}`} className="text-xs text-blue-400 hover:underline">
        Full analysis →
      </Link>
    </div>
  )
}
