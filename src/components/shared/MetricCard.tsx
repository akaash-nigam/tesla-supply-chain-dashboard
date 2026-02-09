import { cn } from '@/lib/utils'
import TrendIndicator from './TrendIndicator'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string
  trend?: number
  trendSuffix?: string
  invertTrend?: boolean
  sparklineData?: number[]
  sparklineColor?: string
  icon?: LucideIcon
  subtitle?: string
  className?: string
}

export default function MetricCard({
  title,
  value,
  trend,
  trendSuffix,
  invertTrend,
  sparklineData,
  sparklineColor = '#3b82f6',
  icon: Icon,
  subtitle,
  className,
}: MetricCardProps) {
  const chartData = sparklineData?.map((v, i) => ({ i, v }))

  return (
    <div
      className={cn(
        'rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm transition-colors hover:bg-background-tertiary',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {Icon && (
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                <Icon className="h-4 w-4 text-text-muted" />
              </div>
            )}
            <p className="text-xs font-medium text-text-muted">{title}</p>
          </div>
          <p className="tabular-nums mt-2 text-2xl font-semibold tracking-tight text-text-primary">{value}</p>
          <div className="mt-1 flex items-center gap-2">
            {trend !== undefined && <TrendIndicator value={trend} suffix={trendSuffix} invertColors={invertTrend} />}
            {subtitle && <span className="text-[10px] text-text-muted">{subtitle}</span>}
          </div>
        </div>

        {chartData && chartData.length > 0 && (
          <div className="h-12 w-20" role="img" aria-label={`${title} trend sparkline`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id={`spark-${title.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={sparklineColor} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={sparklineColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke={sparklineColor}
                  strokeWidth={1.5}
                  fill={`url(#spark-${title.replace(/\s/g, '')})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  )
}
