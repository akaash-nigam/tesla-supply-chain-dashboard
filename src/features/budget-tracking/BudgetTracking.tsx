import { useMemo } from 'react'
import { projects, getProjectColor } from '@/data/projects'
import { getAllBudgetSummaries, budgetEntries, getMonthlySpendByProject } from '@/data/budgets'
import { formatCurrency, formatPercentage, formatMonth } from '@/lib/formatters'
import { cn } from '@/lib/utils'
import ScrollableTable from '@/components/shared/ScrollableTable'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area, PieChart, Pie, Cell,
} from 'recharts'
import { chartTheme } from '@/config/chartTheme'

export default function BudgetTracking() {
  const summaries = useMemo(() => getAllBudgetSummaries(), [])
  const { totalBudget, totalSpent } = useMemo(() => ({
    totalBudget: summaries.reduce((s, b) => s + b.totalBudget, 0),
    totalSpent: summaries.reduce((s, b) => s + b.totalSpent, 0),
  }), [summaries])

  // Budget vs Actual per project
  const budgetVsActual = useMemo(() => summaries.map((s) => {
    const project = projects.find((p) => p.id === s.projectId)
    return {
      name: project?.shortName ?? s.projectId,
      Budget: s.totalBudget,
      Actual: s.totalSpent,
      color: getProjectColor(s.projectId),
    }
  }), [summaries])

  // Monthly spend data
  const monthlySpend = useMemo(() => getMonthlySpendByProject(), [])

  // Category breakdown (aggregate)
  const categoryData = useMemo(() => {
    const categoryTotals: Record<string, number> = {}
    for (const entry of budgetEntries) {
      categoryTotals[entry.category] = (categoryTotals[entry.category] || 0) + entry.actualSpend
    }
    return Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value], i) => ({ name, value, color: chartTheme.colors[i % chartTheme.colors.length] }))
  }, [])

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {summaries.map((s) => {
          const project = projects.find((p) => p.id === s.projectId)
          return (
            <div key={s.projectId} className="rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: getProjectColor(s.projectId) }} />
                <p className="text-xs font-semibold text-text-primary">{project?.shortName}</p>
              </div>
              <p className="tabular-nums mt-2 text-lg font-semibold text-text-primary">{formatCurrency(s.totalSpent)}</p>
              <p className="text-[10px] text-text-muted">of {formatCurrency(s.totalBudget)} budget</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, (s.totalSpent / s.totalBudget) * 100)}%`,
                    backgroundColor: s.variance >= 0 ? '#22c55e' : '#ef4444',
                  }}
                />
              </div>
              <p className={cn('tabular-nums mt-1 text-[10px] font-medium', s.variance >= 0 ? 'text-status-green' : 'text-status-red')}>
                {s.variance >= 0 ? 'Under budget' : 'Over budget'} by {formatPercentage(Math.abs(s.variancePercentage))}
              </p>
            </div>
          )
        })}
      </div>

      {/* Overall Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm">
          <p className="text-xs text-text-muted">Total Budget</p>
          <p className="tabular-nums mt-1 text-2xl font-semibold text-text-primary">{formatCurrency(totalBudget)}</p>
        </div>
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm">
          <p className="text-xs text-text-muted">Total Spent</p>
          <p className="tabular-nums mt-1 text-2xl font-semibold text-text-primary">{formatCurrency(totalSpent)}</p>
        </div>
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm">
          <p className="text-xs text-text-muted">Remaining</p>
          <p className="tabular-nums mt-1 text-2xl font-semibold text-status-green">{formatCurrency(totalBudget - totalSpent)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Budget vs Actual Bar Chart */}
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Budget vs Actual Spend</h3>
          <div className="h-72" role="img" aria-label="Budget versus actual spend bar chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetVsActual} barGap={4}>
                <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
                <XAxis dataKey="name" {...chartTheme.axis.tick} axisLine={chartTheme.axis.line} tickLine={false} />
                <YAxis {...chartTheme.axis.tick} tickFormatter={(v: number) => formatCurrency(v)} axisLine={chartTheme.axis.line} tickLine={false} />
                <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} formatter={(v) => formatCurrency(Number(v), false)} />
                <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{v}</span>} />
                <Bar dataKey="Budget" fill="#3b82f6" opacity={0.3} radius={[4, 4, 0, 0]} />
                <Bar dataKey="Actual" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Allocation Donut */}
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Spend by Category</h3>
          <div className="h-72" role="img" aria-label="Spend by category donut chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={chartTheme.tooltip.contentStyle}
                  formatter={(value) => formatCurrency(Number(value), false)}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  formatter={(value: string) => <span className="text-xs text-text-secondary">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Burn Rate Area Chart */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Monthly Burn Rate by Project</h3>
        <div className="h-72" role="img" aria-label="Monthly burn rate by project area chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlySpend}>
              <defs>
                {projects.map((p) => (
                  <linearGradient key={p.id} id={`burn-${p.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={getProjectColor(p.id)} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={getProjectColor(p.id)} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
              <XAxis dataKey="month" {...chartTheme.axis.tick} tickFormatter={formatMonth} axisLine={chartTheme.axis.line} tickLine={false} />
              <YAxis {...chartTheme.axis.tick} tickFormatter={(v: number) => formatCurrency(v)} axisLine={chartTheme.axis.line} tickLine={false} />
              <Tooltip contentStyle={chartTheme.tooltip.contentStyle} labelStyle={chartTheme.tooltip.labelStyle} labelFormatter={(label) => formatMonth(String(label))}
                formatter={(value, name) => [formatCurrency(Number(value), false), projects.find((p) => p.id === String(name))?.shortName ?? String(name)]}
              />
              <Legend formatter={(v: string) => <span className="text-xs text-text-secondary">{projects.find((p) => p.id === v)?.shortName ?? v}</span>} />
              {projects.map((p) => (
                <Area key={p.id} type="monotone" dataKey={p.id} stroke={getProjectColor(p.id)} fill={`url(#burn-${p.id})`} strokeWidth={1.5} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cost Breakdown Table */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Cost Breakdown by Project & Category</h3>
        <ScrollableTable>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="pb-3 font-medium text-text-muted">Project</th>
                <th className="pb-3 font-medium text-text-muted">Category</th>
                <th className="pb-3 text-right font-medium text-text-muted">Budgeted</th>
                <th className="pb-3 text-right font-medium text-text-muted">Actual</th>
                <th className="pb-3 text-right font-medium text-text-muted">Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projects.map((project) => {
                const categories: Record<string, { budgeted: number; actual: number }> = {}
                for (const e of budgetEntries.filter((b) => b.projectId === project.id)) {
                  if (!categories[e.category]) categories[e.category] = { budgeted: 0, actual: 0 }
                  categories[e.category].budgeted += e.budgetedAmount
                  categories[e.category].actual += e.actualSpend
                }
                return Object.entries(categories).map(([cat, data], i) => (
                  <tr key={`${project.id}-${cat}`} className="transition-colors hover:bg-background-hover">
                    <td className="py-2.5 text-text-primary">{i === 0 ? project.shortName : ''}</td>
                    <td className="py-2.5 text-text-secondary">{cat}</td>
                    <td className="tabular-nums py-2.5 text-right text-text-secondary">{formatCurrency(data.budgeted)}</td>
                    <td className="tabular-nums py-2.5 text-right text-text-secondary">{formatCurrency(data.actual)}</td>
                    <td className={cn('tabular-nums py-2.5 text-right', data.budgeted - data.actual >= 0 ? 'text-status-green' : 'text-status-red')}>
                      {formatCurrency(Math.abs(data.budgeted - data.actual))}
                    </td>
                  </tr>
                ))
              })}
            </tbody>
          </table>
        </ScrollableTable>
      </div>
    </div>
  )
}
