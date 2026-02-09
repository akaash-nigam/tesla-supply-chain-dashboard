import { useMemo } from 'react'
import { projects, getProjectColor } from '@/data/projects'
import { kpiData, getAverageKPI } from '@/data/kpis'
import { formatPercentage, formatMonth } from '@/lib/formatters'
import MetricCard from '@/components/shared/MetricCard'
import { Clock, RefreshCw, PiggyBank, Bug, Package, Truck } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, Cell, ReferenceLine, LineChart, Line,
} from 'recharts'
import { chartTheme } from '@/config/chartTheme'
import ScrollableTable from '@/components/shared/ScrollableTable'

export default function KPIDashboard() {
  const avgLeadTime = useMemo(() => getAverageKPI('leadTimeDays'), [])
  const avgTurnover = useMemo(() => getAverageKPI('inventoryTurnover'), [])
  const avgCostSavings = useMemo(() => getAverageKPI('costSavingsPercent'), [])
  const avgDefectRate = useMemo(() => getAverageKPI('defectRatePPM'), [])
  const avgFillRate = useMemo(() => getAverageKPI('orderFillRate'), [])
  const avgOTIF = useMemo(() => getAverageKPI('supplierOTIF'), [])

  const months = useMemo(() => [...new Set(kpiData.map((k) => k.month))].sort(), [])

  // Per-project sparklines for latest KPIs
  const projectKPIs = useMemo(
    () =>
      projects.map((p) => {
        const data = kpiData.filter((k) => k.projectId === p.id)
        return { project: p, data, latest: data.at(-1) }
      }),
    []
  )

  // Aggregate sparklines (avg across all projects per month)
  const avgSparkline = useMemo(
    () => (field: keyof typeof kpiData[0]) =>
      months.map((month) => {
        const points = kpiData.filter((k) => k.month === month)
        return points.length > 0
          ? points.reduce((sum, k) => sum + Number(k[field]), 0) / points.length
          : 0
      }),
    [months]
  )

  const leadTimeTrend = useMemo(
    () =>
      months.map((month) => {
        const row: Record<string, string | number> = { month }
        for (const p of projects) {
          const point = kpiData.find((k) => k.month === month && k.projectId === p.id)
          if (point) row[p.shortName] = point.leadTimeDays
        }
        return row
      }),
    [months]
  )

  const defectTrend = useMemo(
    () =>
      months.map((month) => {
        const row: Record<string, string | number> = { month }
        for (const p of projects) {
          const point = kpiData.find((k) => k.month === month && k.projectId === p.id)
          if (point) row[p.shortName] = point.defectRatePPM
        }
        return row
      }),
    [months]
  )

  // Inventory turnover by project (latest)
  const turnoverData = useMemo(
    () =>
      projectKPIs.map(({ project, latest }) => ({
        name: project.shortName,
        value: latest?.inventoryTurnover ?? 0,
        color: getProjectColor(project.id),
      })),
    [projectKPIs]
  )

  return (
    <div className="space-y-6">
      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <MetricCard
          title="Avg Lead Time"
          value={`${avgLeadTime.toFixed(0)} days`}
          icon={Clock}
          trend={-4.2}
          trendSuffix="%"
          invertTrend
          sparklineData={avgSparkline('leadTimeDays')}
          sparklineColor="#3b82f6"
          subtitle="Target: 25 days"
        />
        <MetricCard
          title="Inventory Turnover"
          value={avgTurnover.toFixed(1)}
          icon={RefreshCw}
          trend={2.8}
          sparklineData={avgSparkline('inventoryTurnover')}
          sparklineColor="#22c55e"
          subtitle="Target: 7.0"
        />
        <MetricCard
          title="Cost Savings"
          value={formatPercentage(avgCostSavings)}
          icon={PiggyBank}
          trend={1.5}
          sparklineData={avgSparkline('costSavingsPercent')}
          sparklineColor="#f59e0b"
          subtitle="vs baseline"
        />
        <MetricCard
          title="Defect Rate"
          value={`${avgDefectRate.toFixed(0)} PPM`}
          icon={Bug}
          trend={-8.5}
          trendSuffix="%"
          invertTrend
          sparklineData={avgSparkline('defectRatePPM')}
          sparklineColor="#ef4444"
          subtitle="Target: 500 PPM"
        />
        <MetricCard
          title="Order Fill Rate"
          value={formatPercentage(avgFillRate)}
          icon={Package}
          trend={1.2}
          sparklineData={avgSparkline('orderFillRate')}
          sparklineColor="#8b5cf6"
          subtitle="Target: 98%"
        />
        <MetricCard
          title="Supplier OTIF"
          value={formatPercentage(avgOTIF)}
          icon={Truck}
          trend={1.8}
          sparklineData={avgSparkline('supplierOTIF')}
          sparklineColor="#ec4899"
          subtitle="Target: 95%"
        />
      </div>

      {/* Lead Time Trend */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Lead Time Trend (Days)</h3>
          <div className="h-72" role="img" aria-label="Lead time trend area chart in days">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={leadTimeTrend}>
                <defs>
                  {projects.map((p) => (
                    <linearGradient key={p.id} id={`lt-${p.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={getProjectColor(p.id)} stopOpacity={0.2} />
                      <stop offset="100%" stopColor={getProjectColor(p.id)} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
                <XAxis dataKey="month" {...chartTheme.axis.tick} tickFormatter={formatMonth} axisLine={chartTheme.axis.line} tickLine={false} />
                <YAxis {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                <ReferenceLine y={25} stroke="#22c55e" strokeDasharray="3 3" label={{ value: 'Target', fill: '#22c55e', fontSize: 9, position: 'right' }} />
                <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} labelFormatter={(label) => formatMonth(String(label))} />
                <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{v}</span>} />
                {projects.map((p) => (
                  <Area key={p.id} type="monotone" dataKey={p.shortName} stroke={getProjectColor(p.id)} fill={`url(#lt-${p.id})`} strokeWidth={1.5} />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory Turnover */}
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Inventory Turnover by Project</h3>
          <div className="h-72" role="img" aria-label="Inventory turnover by project bar chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={turnoverData}>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
                <XAxis dataKey="name" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                <YAxis {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                <ReferenceLine y={7} stroke="#22c55e" strokeDasharray="3 3" label={{ value: 'Target: 7.0', fill: '#22c55e', fontSize: 9, position: 'top' }} />
                <Tooltip contentStyle={chartTheme.tooltip.contentStyle} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {turnoverData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Defect Rate Trend */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Defect Rate Trend (PPM)</h3>
        <div className="h-72" role="img" aria-label="Defect rate trend line chart in parts per million">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={defectTrend}>
              <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
              <XAxis dataKey="month" {...chartTheme.axis.tick} tickFormatter={formatMonth} axisLine={chartTheme.axis.line} tickLine={false} />
              <YAxis {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
              <ReferenceLine y={500} stroke="#22c55e" strokeDasharray="3 3" label={{ value: 'Target: 500 PPM', fill: '#22c55e', fontSize: 9, position: 'right' }} />
              <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} labelFormatter={(label) => formatMonth(String(label))} />
              <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{v}</span>} />
              {projects.map((p) => (
                <Line key={p.id} type="monotone" dataKey={p.shortName} stroke={getProjectColor(p.id)} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* KPI Summary Table */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">KPI Summary by Project (Latest Month)</h3>
        <ScrollableTable>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="pb-3 font-medium text-text-muted">Project</th>
                <th className="pb-3 text-center font-medium text-text-muted">Lead Time</th>
                <th className="pb-3 text-center font-medium text-text-muted">Inventory Turn.</th>
                <th className="pb-3 text-center font-medium text-text-muted">Cost Savings</th>
                <th className="pb-3 text-center font-medium text-text-muted">Defect Rate</th>
                <th className="pb-3 text-center font-medium text-text-muted">Fill Rate</th>
                <th className="pb-3 text-center font-medium text-text-muted">OTIF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projectKPIs.map(({ project, latest }) => (
                <tr key={project.id} className="transition-colors hover:bg-background-hover">
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: getProjectColor(project.id) }} />
                      <span className="font-medium text-text-primary">{project.shortName}</span>
                    </div>
                  </td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest?.leadTimeDays ?? '-'} days</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest?.inventoryTurnover ?? '-'}</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest ? formatPercentage(latest.costSavingsPercent) : '-'}</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest?.defectRatePPM ?? '-'} PPM</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest ? formatPercentage(latest.orderFillRate) : '-'}</td>
                  <td className="tabular-nums py-2.5 text-center text-text-secondary">{latest ? formatPercentage(latest.supplierOTIF) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollableTable>
      </div>
    </div>
  )
}
