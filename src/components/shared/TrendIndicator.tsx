import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TrendIndicatorProps {
  value: number
  suffix?: string
  invertColors?: boolean
}

export default function TrendIndicator({ value, suffix = '%', invertColors = false }: TrendIndicatorProps) {
  const isPositive = value > 0
  const isNeutral = value === 0

  const colorClass = isNeutral
    ? 'text-text-muted'
    : (isPositive && !invertColors) || (!isPositive && invertColors)
      ? 'text-status-green'
      : 'text-status-red'

  const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown

  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium', colorClass)}>
      <Icon className="h-3 w-3" />
      {isPositive ? '+' : ''}{value.toFixed(1)}{suffix}
    </span>
  )
}
