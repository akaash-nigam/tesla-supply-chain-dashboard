import type { Alert } from '@/data/types'
import { getProjectById } from '@/data/projects'
import { AlertTriangle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

const severityConfig = {
  critical: { icon: AlertCircle, color: 'text-status-red', bg: 'bg-status-red/10' },
  warning: { icon: AlertTriangle, color: 'text-status-amber', bg: 'bg-status-amber/10' },
  info: { icon: Info, color: 'text-status-blue', bg: 'bg-status-blue/10' },
}

export default function AlertsFeed({ alerts }: { alerts: Alert[] }) {
  return (
    <div className="space-y-2 max-h-60 overflow-y-auto">
      {alerts.map((alert) => {
        const config = severityConfig[alert.severity]
        const project = getProjectById(alert.projectId)
        return (
          <div
            key={alert.id}
            className="flex items-start gap-3 rounded-lg border border-white/5 bg-background-tertiary/50 px-4 py-3 transition-colors hover:bg-background-hover"
          >
            <div className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md', config.bg)}>
              <config.icon className={cn('h-3.5 w-3.5', config.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-primary leading-relaxed">{alert.message}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-[10px] font-medium text-text-muted">{alert.date}</span>
                {project && (
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-text-muted">
                    {project.shortName}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
