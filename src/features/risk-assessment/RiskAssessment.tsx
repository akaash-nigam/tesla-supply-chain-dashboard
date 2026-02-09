import { useState, useMemo, useCallback } from 'react'
import { risks, getCriticalRisks } from '@/data/risks'
import { projects, getProjectColor } from '@/data/projects'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/formatters'
import { AlertCircle, Shield, ShieldCheck, ShieldAlert } from 'lucide-react'
import MetricCard from '@/components/shared/MetricCard'
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceArea, Cell, BarChart, Bar,
} from 'recharts'
import { chartTheme } from '@/config/chartTheme'
import ScrollableTable from '@/components/shared/ScrollableTable'

const statusColors: Record<string, string> = {
  open: 'text-status-red bg-status-red/10',
  mitigating: 'text-status-amber bg-status-amber/10',
  resolved: 'text-status-green bg-status-green/10',
  accepted: 'text-status-blue bg-status-blue/10',
}

export default function RiskAssessment() {
  const [selectedProject, setSelectedProject] = useState<string>('all')

  const handleSelectProject = useCallback((id: string) => {
    setSelectedProject(id)
  }, [])

  const filteredRisks = useMemo(
    () => (selectedProject === 'all' ? risks : risks.filter((r) => r.projectId === selectedProject)),
    [selectedProject]
  )
  const openRisks = useMemo(() => filteredRisks.filter((r) => r.status !== 'resolved'), [filteredRisks])
  const criticalRisks = useMemo(
    () => getCriticalRisks().filter((r) => selectedProject === 'all' || r.projectId === selectedProject),
    [selectedProject]
  )
  const mitigatingCount = useMemo(() => filteredRisks.filter((r) => r.status === 'mitigating').length, [filteredRisks])

  // Scatter data for risk matrix
  const scatterData = useMemo(
    () =>
      openRisks.map((r) => ({
        x: r.likelihood,
        y: r.severity,
        z: r.riskScore,
        name: r.title,
        project: r.projectId,
        color: getProjectColor(r.projectId),
      })),
    [openRisks]
  )

  // Category breakdown
  const categoryData = useMemo(() => {
    const categoryCount: Record<string, number> = {}
    for (const r of openRisks) {
      categoryCount[r.category] = (categoryCount[r.category] || 0) + 1
    }
    return Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count], i) => ({ name, count, fill: chartTheme.colors[i % chartTheme.colors.length] }))
  }, [openRisks])

  // Sorted risks for table
  const sortedRisks = useMemo(
    () => [...filteredRisks].sort((a, b) => b.riskScore - a.riskScore),
    [filteredRisks]
  )

  // Top 5 risks
  const top5Risks = useMemo(
    () => [...openRisks].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5),
    [openRisks]
  )

  return (
    <div className="space-y-6">
      {/* Project filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => handleSelectProject('all')} className={cn('shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors', selectedProject === 'all' ? 'bg-white/10 text-text-primary' : 'text-text-muted hover:bg-background-hover hover:text-text-secondary')}>All Projects</button>
        {projects.map((p) => (
          <button key={p.id} onClick={() => handleSelectProject(p.id)} className={cn('shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors', selectedProject === p.id ? 'bg-white/10 text-text-primary' : 'text-text-muted hover:bg-background-hover hover:text-text-secondary')}>{p.shortName}</button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Open Risks" value={String(openRisks.length)} icon={Shield} sparklineData={[12, 14, 13, 15, 16, 15, openRisks.length]} sparklineColor="#3b82f6" />
        <MetricCard title="Critical Risks" value={String(criticalRisks.length)} icon={AlertCircle} sparklineColor="#ef4444" subtitle="Score ≥ 15" />
        <MetricCard title="Under Mitigation" value={String(mitigatingCount)} icon={ShieldAlert} sparklineColor="#f59e0b" />
        <MetricCard title="Avg Risk Score" value={(openRisks.reduce((s, r) => s + r.riskScore, 0) / Math.max(openRisks.length, 1)).toFixed(1)} icon={ShieldCheck} sparklineColor="#8b5cf6" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Risk Matrix */}
        <div className="lg:col-span-2 rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Risk Matrix (Severity vs Likelihood)</h3>
          <div className="h-80" role="img" aria-label="Risk matrix scatter plot showing severity versus likelihood">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                {/* Background zones */}
                <ReferenceArea x1={0.5} x2={2.5} y1={0.5} y2={2.5} fill="#22c55e" fillOpacity={0.05} />
                <ReferenceArea x1={2.5} x2={3.5} y1={0.5} y2={3.5} fill="#f59e0b" fillOpacity={0.05} />
                <ReferenceArea x1={0.5} x2={2.5} y1={2.5} y2={3.5} fill="#f59e0b" fillOpacity={0.05} />
                <ReferenceArea x1={3.5} x2={5.5} y1={3.5} y2={5.5} fill="#ef4444" fillOpacity={0.1} />
                <ReferenceArea x1={3.5} x2={5.5} y1={0.5} y2={3.5} fill="#f59e0b" fillOpacity={0.07} />
                <ReferenceArea x1={0.5} x2={3.5} y1={3.5} y2={5.5} fill="#f59e0b" fillOpacity={0.07} />

                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
                <XAxis dataKey="x" type="number" domain={[0.5, 5.5]} ticks={[1, 2, 3, 4, 5]} name="Likelihood" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} label={{ value: 'Likelihood →', position: 'bottom', fill: '#737373', fontSize: 10 }} />
                <YAxis dataKey="y" type="number" domain={[0.5, 5.5]} ticks={[1, 2, 3, 4, 5]} name="Severity" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} label={{ value: 'Severity →', angle: -90, position: 'insideLeft', fill: '#737373', fontSize: 10 }} />
                <Tooltip
                  contentStyle={chartTheme.tooltip.contentStyle}
                  content={({ payload }) => {
                    if (!payload?.length) return null
                    const d = payload[0].payload
                    const proj = projects.find((p) => p.id === d.project)
                    return (
                      <div style={chartTheme.tooltip.contentStyle}>
                        <p className="text-xs font-semibold text-text-primary">{d.name}</p>
                        <p className="text-[10px] text-text-muted">{proj?.shortName} • Score: {d.z}</p>
                      </div>
                    )
                  }}
                />
                <Scatter data={scatterData}>
                  {scatterData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.8} r={Math.max(6, entry.z * 1.2)} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="mt-2 flex flex-wrap gap-3">
            {projects.map((p) => (
              <span key={p.id} className="flex items-center gap-1 text-[10px] text-text-muted">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: getProjectColor(p.id) }} />
                {p.shortName}
              </span>
            ))}
          </div>
        </div>

        {/* Top Risks + Category breakdown */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
            <h3 className="mb-3 text-sm font-semibold text-text-secondary">Top 5 Risks</h3>
            <div className="space-y-2">
              {top5Risks.map((risk) => {
                const project = projects.find((p) => p.id === risk.projectId)
                return (
                  <div key={risk.id} className="rounded-lg border border-white/5 bg-background-tertiary/50 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-medium text-text-primary leading-tight">{risk.title}</p>
                      <span className="tabular-nums shrink-0 rounded bg-status-red/10 px-1.5 py-0.5 text-[10px] font-bold text-status-red">
                        {risk.riskScore}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[9px] text-text-muted">{project?.shortName}</span>
                      <span className="text-[9px] text-text-muted">{risk.category}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
            <h3 className="mb-3 text-sm font-semibold text-text-secondary">Risks by Category</h3>
            <div className="h-40" role="img" aria-label="Risks by category bar chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical" margin={{ left: 60 }}>
                  <XAxis type="number" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                  <YAxis dataKey="name" type="category" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Register Table */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Risk Register</h3>
        <ScrollableTable>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="pb-3 font-medium text-text-muted">ID</th>
                <th className="pb-3 font-medium text-text-muted">Risk</th>
                <th className="pb-3 font-medium text-text-muted">Project</th>
                <th className="pb-3 font-medium text-text-muted">Category</th>
                <th className="pb-3 text-center font-medium text-text-muted">Severity</th>
                <th className="pb-3 text-center font-medium text-text-muted">Likelihood</th>
                <th className="pb-3 text-center font-medium text-text-muted">Score</th>
                <th className="pb-3 font-medium text-text-muted">Status</th>
                <th className="pb-3 font-medium text-text-muted">Owner</th>
                <th className="pb-3 font-medium text-text-muted">Identified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {sortedRisks.map((risk) => {
                const project = projects.find((p) => p.id === risk.projectId)
                return (
                  <tr key={risk.id} className="transition-colors hover:bg-background-hover">
                    <td className="tabular-nums py-2.5 text-text-muted">{risk.id}</td>
                    <td className="max-w-[240px] truncate py-2.5 text-text-primary">{risk.title}</td>
                    <td className="py-2.5 text-text-secondary">{project?.shortName}</td>
                    <td className="py-2.5 text-text-secondary">{risk.category}</td>
                    <td className="tabular-nums py-2.5 text-center text-text-secondary">{risk.severity}</td>
                    <td className="tabular-nums py-2.5 text-center text-text-secondary">{risk.likelihood}</td>
                    <td className="py-2.5 text-center">
                      <span className={cn('tabular-nums rounded px-1.5 py-0.5 text-[10px] font-bold',
                        risk.riskScore >= 15 ? 'bg-status-red/10 text-status-red' :
                        risk.riskScore >= 10 ? 'bg-status-amber/10 text-status-amber' :
                        'bg-status-green/10 text-status-green'
                      )}>{risk.riskScore}</span>
                    </td>
                    <td className="py-2.5">
                      <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium capitalize', statusColors[risk.status])}>
                        {risk.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-text-secondary">{risk.owner.split(' ')[1]}</td>
                    <td className="tabular-nums py-2.5 text-text-muted">{formatDate(risk.dateIdentified)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </ScrollableTable>
      </div>
    </div>
  )
}
