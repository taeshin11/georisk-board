'use client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from 'recharts'

interface Region {
  name: string
  risk_score: number
}

function getColor(score: number) {
  if (score >= 8) return '#ef4444'
  if (score >= 6) return '#f97316'
  if (score >= 4) return '#eab308'
  return '#22c55e'
}

export default function RiskBarChart({ regions }: { regions: Region[] }) {
  const sorted = [...regions].sort((a, b) => b.risk_score - a.risk_score)
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={sorted} layout="vertical" margin={{ left: 120, right: 20, top: 10, bottom: 10 }}>
        <XAxis type="number" domain={[0, 10]} tick={{ fill: '#9ca3af', fontSize: 12 }} />
        <YAxis type="category" dataKey="name" tick={{ fill: '#d1d5db', fontSize: 12 }} width={110} />
        <Tooltip
          contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: 6 }}
          labelStyle={{ color: '#f9fafb' }}
          formatter={(v: any) => [typeof v === 'number' ? v.toFixed(1) : String(v ?? ''), 'Risk Score']}
        />
        <Bar dataKey="risk_score" radius={[0, 4, 4, 0]}>
          {sorted.map((entry, i) => <Cell key={i} fill={getColor(entry.risk_score)} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
