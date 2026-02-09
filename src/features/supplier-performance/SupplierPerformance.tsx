import { useState, useMemo, useCallback } from 'react'
import { suppliers } from '@/data/suppliers'
import { cn } from '@/lib/utils'
import { formatPercentage, formatMonth } from '@/lib/formatters'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, Cell, ReferenceLine,
} from 'recharts'
import { chartTheme } from '@/config/chartTheme'
import ScrollableTable from '@/components/shared/ScrollableTable'

export default function SupplierPerformance() {
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>(['sup-001', 'sup-003', 'sup-006'])

  const toggleSupplier = useCallback((id: string) => {
    setSelectedSuppliers((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : prev.length < 4 ? [...prev, id] : prev
    )
  }, [])

  // Radar comparison data
  const radarData = useMemo(
    () =>
      [
        { metric: 'On-Time Delivery' },
        { metric: 'Quality' },
        { metric: 'Cost' },
        { metric: 'Responsiveness' },
        { metric: 'Reliability' },
      ].map((d) => {
        const result: Record<string, string | number> = { ...d }
        for (const id of selectedSuppliers) {
          const s = suppliers.find((sup) => sup.id === id)
          if (!s) continue
          const vals: Record<string, number> = {
            'On-Time Delivery': s.onTimeDelivery,
            Quality: s.qualityScore,
            Cost: s.costCompetitiveness,
            Responsiveness: s.responsiveness,
            Reliability: 100 - s.defectRate * 20,
          }
          result[s.name] = vals[d.metric] ?? 0
        }
        return result
      }),
    [selectedSuppliers]
  )

  // Delivery trend data (merged monthly)
  const deliveryTrend = useMemo(() => {
    const months = suppliers[0].monthlyData.map((m) => m.month)
    return months.map((month) => {
      const row: Record<string, string | number> = { month }
      for (const s of suppliers) {
        const md = s.monthlyData.find((m) => m.month === month)
        if (md) row[s.name] = md.onTimeDelivery
      }
      return row
    })
  }, [])

  // Defect rate bar data
  const defectData = useMemo(
    () =>
      [...suppliers]
        .sort((a, b) => b.defectRate - a.defectRate)
        .map((s) => ({
          name: s.name.length > 15 ? s.name.substring(0, 15) + '...' : s.name,
          fullName: s.name,
          defectRate: s.defectRate,
          fill: s.defectRate > 2 ? '#ef4444' : s.defectRate > 1 ? '#f59e0b' : '#22c55e',
        })),
    []
  )

  return (
    <div className="space-y-6">
      {/* Supplier Scorecards */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-text-secondary">Supplier Scorecards</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {suppliers.map((s) => {
            const isSelected = selectedSuppliers.includes(s.id)
            return (
              <button
                key={s.id}
                onClick={() => toggleSupplier(s.id)}
                className={cn(
                  'rounded-xl border p-4 text-left transition-all',
                  isSelected
                    ? 'border-accent/30 bg-accent/5'
                    : 'border-white/5 bg-background-secondary/80 hover:border-white/10 hover:bg-background-tertiary'
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-text-primary">{s.name}</p>
                    <p className="text-[10px] text-text-muted">{s.category} • {s.country}</p>
                  </div>
                  <div className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold',
                    s.overallScore >= 90 ? 'bg-status-green/10 text-status-green' :
                    s.overallScore >= 80 ? 'bg-status-amber/10 text-status-amber' :
                    'bg-status-red/10 text-status-red'
                  )}>
                    {s.overallScore}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[10px]">
                  <div>
                    <span className="text-text-muted">OTD</span>
                    <p className="tabular-nums font-medium text-text-secondary">{formatPercentage(s.onTimeDelivery)}</p>
                  </div>
                  <div>
                    <span className="text-text-muted">Quality</span>
                    <p className="tabular-nums font-medium text-text-secondary">{s.qualityScore}/100</p>
                  </div>
                  <div>
                    <span className="text-text-muted">Defect Rate</span>
                    <p className={cn('tabular-nums font-medium', s.defectRate > 2 ? 'text-status-red' : s.defectRate > 1 ? 'text-status-amber' : 'text-status-green')}>{formatPercentage(s.defectRate)}</p>
                  </div>
                  <div>
                    <span className="text-text-muted">Contract</span>
                    <p className={cn('font-medium capitalize', s.contractStatus === 'active' ? 'text-status-green' : s.contractStatus === 'expiring' ? 'text-status-amber' : 'text-status-red')}>{s.contractStatus}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
        <p className="mt-2 text-[10px] text-text-muted">Click to select up to 4 suppliers for comparison (selected: {selectedSuppliers.length})</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Radar Comparison */}
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Supplier Comparison</h3>
          <div className="h-72" role="img" aria-label="Supplier comparison radar chart">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#262626" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#a3a3a3', fontSize: 10 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#737373', fontSize: 9 }} />
                {selectedSuppliers.map((id, i) => {
                  const s = suppliers.find((sup) => sup.id === id)
                  if (!s) return null
                  return (
                    <Radar
                      key={id}
                      name={s.name}
                      dataKey={s.name}
                      stroke={chartTheme.colors[i]}
                      fill={chartTheme.colors[i]}
                      fillOpacity={0.1}
                      strokeWidth={2}
                    />
                  )
                })}
                <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{v}</span>} />
                <Tooltip contentStyle={chartTheme.tooltip.contentStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Defect Rate Bar */}
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Defect Rate by Supplier</h3>
          <div className="h-72" role="img" aria-label="Defect rate by supplier bar chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={defectData} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
                <XAxis type="number" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
                <YAxis dataKey="name" type="category" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} width={100} />
                <ReferenceLine x={1} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Target: 1%', fill: '#f59e0b', fontSize: 9, position: 'top' }} />
                <Tooltip contentStyle={chartTheme.tooltip.contentStyle} formatter={(v) => [`${v}%`, 'Defect Rate']} labelFormatter={(label) => defectData.find((d) => d.name === String(label))?.fullName ?? String(label)} />
                <Bar dataKey="defectRate" radius={[0, 4, 4, 0]}>
                  {defectData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* On-Time Delivery Trend */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">On-Time Delivery Trend</h3>
        <div className="h-72" role="img" aria-label="On-time delivery trend line chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={deliveryTrend}>
              <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
              <XAxis dataKey="month" {...chartTheme.axis.tick} tickFormatter={formatMonth} axisLine={chartTheme.axis.line} tickLine={false} />
              <YAxis domain={[70, 100]} {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
              <ReferenceLine y={95} stroke="#22c55e" strokeDasharray="3 3" label={{ value: 'Target: 95%', fill: '#22c55e', fontSize: 9, position: 'right' }} />
              <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} labelFormatter={(label) => formatMonth(String(label))} formatter={(v) => [`${Number(v).toFixed(1)}%`, '']} />
              <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{v.length > 20 ? v.substring(0, 20) + '...' : v}</span>} />
              {selectedSuppliers.map((id, i) => {
                const s = suppliers.find((sup) => sup.id === id)
                if (!s) return null
                return (
                  <Line key={id} type="monotone" dataKey={s.name} stroke={chartTheme.colors[i]} strokeWidth={2} dot={false} />
                )
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full Supplier Table */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Supplier Data</h3>
        <ScrollableTable>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="pb-3 font-medium text-text-muted">Supplier</th>
                <th className="pb-3 font-medium text-text-muted">Category</th>
                <th className="pb-3 font-medium text-text-muted">Country</th>
                <th className="pb-3 text-center font-medium text-text-muted">Score</th>
                <th className="pb-3 text-center font-medium text-text-muted">OTD %</th>
                <th className="pb-3 text-center font-medium text-text-muted">Quality</th>
                <th className="pb-3 text-center font-medium text-text-muted">Cost</th>
                <th className="pb-3 text-center font-medium text-text-muted">Defect %</th>
                <th className="pb-3 font-medium text-text-muted">Contract</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {suppliers.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-background-hover">
                  <td className="py-2.5 font-medium text-text-primary">{s.name}</td>
                  <td className="py-2.5 text-text-secondary">{s.category}</td>
                  <td className="py-2.5 text-text-secondary">{s.country}</td>
                  <td className="py-2.5 text-center">
                    <span className={cn('tabular-nums rounded px-1.5 py-0.5 text-[10px] font-bold',
                      s.overallScore >= 90 ? 'bg-status-green/10 text-status-green' :
                      s.overallScore >= 80 ? 'bg-status-amber/10 text-status-amber' :
                      'bg-status-red/10 text-status-red'
                    )}>{s.overallScore}</span>
                  </td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{formatPercentage(s.onTimeDelivery)}</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{s.qualityScore}</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{s.costCompetitiveness}</td>
                  <td className={cn('tabular-nums py-2.5 text-center', s.defectRate > 2 ? 'text-status-red' : s.defectRate > 1 ? 'text-status-amber' : 'text-status-green')}>
                    {formatPercentage(s.defectRate)}
                  </td>
                  <td className="py-2.5">
                    <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium capitalize',
                      s.contractStatus === 'active' ? 'bg-status-green/10 text-status-green' :
                      s.contractStatus === 'expiring' ? 'bg-status-amber/10 text-status-amber' :
                      'bg-status-red/10 text-status-red'
                    )}>{s.contractStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollableTable>
      </div>
    </div>
  )
}
