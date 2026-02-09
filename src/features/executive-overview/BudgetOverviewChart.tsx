import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { chartTheme } from '@/config/chartTheme'
import { projects, getProjectColor } from '@/data/projects'
import { formatMonth, formatCurrency } from '@/lib/formatters'

interface BudgetOverviewChartProps {
  data: { month: string; [key: string]: number | string }[]
}

export default function BudgetOverviewChart({ data }: BudgetOverviewChartProps) {
  return (
    <div className="h-72" role="img" aria-label="Monthly spend by project area chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            {projects.map((p) => (
              <linearGradient key={p.id} id={`budget-${p.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={getProjectColor(p.id)} stopOpacity={0.3} />
                <stop offset="100%" stopColor={getProjectColor(p.id)} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke={chartTheme.grid.stroke} strokeDasharray={chartTheme.grid.strokeDasharray} />
          <XAxis dataKey="month" {...chartTheme.axis.tick} tickFormatter={formatMonth} axisLine={chartTheme.axis.line} tickLine={false} />
          <YAxis {...chartTheme.axis.tick} tickFormatter={(v: number) => formatCurrency(v)} axisLine={chartTheme.axis.line} tickLine={false} />
          <Tooltip
            contentStyle={chartTheme.tooltip.contentStyle}
            labelStyle={chartTheme.tooltip.labelStyle}
            labelFormatter={(label) => formatMonth(String(label))}
            formatter={(value, name) => {
              const project = projects.find((p) => p.id === String(name))
              return [formatCurrency(Number(value), false), project?.shortName ?? String(name)]
            }}
          />
          <Legend
            formatter={(value: string) => {
              const project = projects.find((p) => p.id === value)
              return <span className="text-xs text-text-secondary">{project?.shortName ?? value}</span>
            }}
          />
          {projects.map((p) => (
            <Area
              key={p.id}
              type="monotone"
              dataKey={p.id}
              stackId="1"
              stroke={getProjectColor(p.id)}
              fill={`url(#budget-${p.id})`}
              strokeWidth={1.5}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
