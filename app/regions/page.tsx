import fs from 'fs'
import path from 'path'
import RegionCard from '@/components/RegionCard'

export const metadata = {
  title: 'All Regions — GeoRisk Board',
  description: 'All 10 world regions ranked by geopolitical risk score.',
}

export default function RegionsPage() {
  const regions = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/regions.json'), 'utf8'))
  const sorted = [...regions].sort((a: any, b: any) => b.risk_score - a.risk_score)
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">All Regions — Risk Ranking</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((r: any, i: number) => (
          <div key={r.id} className="relative">
            <span className="absolute top-3 left-3 text-gray-600 font-bold text-lg z-10">#{i+1}</span>
            <div className="pl-8"><RegionCard region={r} /></div>
          </div>
        ))}
      </div>
    </div>
  )
}
