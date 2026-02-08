import type { Project } from '@/data/types'
import RAGStatusBadge from '@/components/shared/RAGStatusBadge'
import { getRisksByProject } from '@/data/risks'
import { getBudgetSummary } from '@/data/budgets'
import { formatCurrency, formatPercentage } from '@/lib/formatters'

export default function ProjectSummaryCard({ project }: { project: Project }) {
  const risks = getRisksByProject(project.id).filter((r) => r.status !== 'resolved')
  const budget = getBudgetSummary(project.id)

  return (
    <div className="group rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm transition-all hover:border-white/10 hover:bg-background-tertiary">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-text-primary">{project.shortName}</h4>
        <RAGStatusBadge status={project.ragStatus} size="sm" />
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[10px] text-text-muted">Progress</span>
          <span className="tabular-nums text-xs font-medium text-text-secondary">{project.overallProgress}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${project.overallProgress}%`,
              backgroundColor: project.ragStatus === 'green' ? '#22c55e' : project.ragStatus === 'amber' ? '#f59e0b' : '#ef4444',
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-1.5 text-[11px]">
        <div className="flex justify-between">
          <span className="text-text-muted">Budget</span>
          <span className="tabular-nums text-text-secondary">{formatCurrency(budget.totalBudget)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">Variance</span>
          <span className={`tabular-nums ${budget.variance >= 0 ? 'text-status-green' : 'text-status-red'}`}>
            {budget.variance >= 0 ? '+' : ''}{formatPercentage(budget.variancePercentage)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">Open Risks</span>
          <span className="text-text-secondary">{risks.length}</span>
        </div>
      </div>

      {/* Owner */}
      <div className="mt-3 border-t border-white/5 pt-2">
        <p className="text-[10px] text-text-muted">
          PM: <span className="text-text-secondary">{project.owner}</span>
        </p>
      </div>
    </div>
  )
}
