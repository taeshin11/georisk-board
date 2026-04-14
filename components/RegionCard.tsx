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

function scoreColor(score: number) {
  if (score > 8) return 'text-red-600'
  if (score > 6) return 'text-orange-500'
  if (score > 4) return 'text-yellow-600'
  return 'text-green-600'
}

function riskGradient(score: number) {
  if (score > 8) return 'from-red-400 to-red-500'
  if (score > 6) return 'from-orange-400 to-orange-500'
  if (score > 4) return 'from-yellow-400 to-yellow-500'
  return 'from-green-400 to-green-500'
}

const trendColors: Record<string, string> = {
  worsening: 'text-red-600',
  stable: 'text-slate-600',
  improving: 'text-green-600',
}

const sensitivityBadge: Record<string, string> = {
  critical: 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  high: 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  medium: 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
  low: 'bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20',
}

export default function RegionCard({ region, locale }: { region: Region; locale?: string }) {
  const deltaColor = region.delta > 0 ? 'text-red-500' : region.delta < 0 ? 'text-green-500' : 'text-slate-400'
  const href = locale ? `/${locale}/regions/${region.slug}` : `/regions/${region.slug}`

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 p-6 group">
      {/* Score prominence */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-black text-slate-900 text-lg group-hover:text-violet-700 transition-colors">{region.name}</h3>
          <p className="text-slate-500 text-sm mt-0.5 line-clamp-1">{region.key_risk}</p>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <div className={`text-4xl font-black ${scoreColor(region.risk_score)}`}>{region.risk_score.toFixed(1)}</div>
          <div className={`text-xs font-bold mt-0.5 flex items-center gap-0.5 justify-end ${deltaColor}`}>
            {region.delta > 0 ? '↑' : region.delta < 0 ? '↓' : '→'} {Math.abs(region.delta).toFixed(1)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-slate-50 rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-slate-500">Trend</div>
          <div className={`text-sm font-bold mt-0.5 capitalize ${trendColors[region.trend] ?? 'text-slate-600'}`}>{region.trend}</div>
        </div>
        <div className="bg-slate-50 rounded-lg px-3 py-2 text-center">
          <div className="text-xs text-slate-500">Market Sensitivity</div>
          <div className="mt-1">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${sensitivityBadge[region.market_sensitivity] ?? 'bg-slate-100 text-slate-600'}`}>
              {region.market_sensitivity}
            </span>
          </div>
        </div>
      </div>

      {/* Risk score bar */}
      <div className="mb-4">
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full rounded-full bg-gradient-to-r ${riskGradient(region.risk_score)}`} style={{ width: `${region.risk_score * 10}%` }}></div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-4">
        {region.affected_markets.slice(0, 3).map(m => (
          <span key={m} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">{m}</span>
        ))}
      </div>

      <Link href={href} className="text-xs text-violet-600 hover:text-violet-800 font-semibold transition-colors">
        Full analysis →
      </Link>
    </div>
  )
}
