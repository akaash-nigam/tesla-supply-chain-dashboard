import type { RAGStatus } from '@/data/types'
import { cn } from '@/lib/utils'

const statusConfig: Record<RAGStatus, { label: string; dotClass: string; bgClass: string }> = {
  green: { label: 'On Track', dotClass: 'bg-status-green', bgClass: 'bg-status-green/10 text-status-green' },
  amber: { label: 'At Risk', dotClass: 'bg-status-amber', bgClass: 'bg-status-amber/10 text-status-amber' },
  red: { label: 'Critical', dotClass: 'bg-status-red', bgClass: 'bg-status-red/10 text-status-red' },
}

export default function RAGStatusBadge({ status, size = 'md' }: { status: RAGStatus; size?: 'sm' | 'md' | 'lg' }) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        config.bgClass,
        size === 'sm' && 'px-2 py-0.5 text-[10px]',
        size === 'md' && 'px-2.5 py-1 text-xs',
        size === 'lg' && 'px-3 py-1.5 text-sm'
      )}
    >
      <span className={cn('rounded-full', config.dotClass, size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2')} />
      {config.label}
    </span>
  )
}
