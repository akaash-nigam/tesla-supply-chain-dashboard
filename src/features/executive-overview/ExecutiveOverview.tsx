import { useMemo } from 'react'
import MetricCard from '@/components/shared/MetricCard'
import { projects } from '@/data/projects'
import { risks, getOpenRisksCount, getCriticalRisks } from '@/data/risks'
import { getAllBudgetSummaries, getMonthlySpendByProject } from '@/data/budgets'
import { suppliers } from '@/data/suppliers'
import { alerts } from '@/data/alerts'
import { formatCurrency } from '@/lib/formatters'
import { FolderKanban, DollarSign, ShieldAlert, Truck } from 'lucide-react'
import ProjectSummaryCard from './ProjectSummaryCard'
import BudgetOverviewChart from './BudgetOverviewChart'
import RiskHeatSummary from './RiskHeatSummary'
import AlertsFeed from './AlertsFeed'

export default function ExecutiveOverview() {
  const budgetSummaries = useMemo(() => getAllBudgetSummaries(), [])
  const { totalBudget, totalSpent, variancePct } = useMemo(() => {
    const totalBudget = budgetSummaries.reduce((s, b) => s + b.totalBudget, 0)
    const totalSpent = budgetSummaries.reduce((s, b) => s + b.totalSpent, 0)
    const totalVariance = totalBudget - totalSpent
    const variancePct = (totalVariance / totalBudget) * 100
    return { totalBudget, totalSpent, variancePct }
  }, [budgetSummaries])

  const openRisks = useMemo(() => getOpenRisksCount(), [])
  const criticalRisks = useMemo(() => getCriticalRisks(), [])
  const avgSupplierScore = useMemo(
    () => Math.round(suppliers.reduce((s, sup) => s + sup.overallScore, 0) / suppliers.length),
    []
  )

  const monthlySpend = useMemo(() => getMonthlySpendByProject(), [])

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Active Projects"
          value={String(projects.length)}
          icon={FolderKanban}
          subtitle={`${projects.filter((p) => p.ragStatus === 'green').length} on track, ${projects.filter((p) => p.ragStatus === 'red').length} critical`}
          sparklineData={[3, 4, 4, 5, 5, 5]}
          sparklineColor="#22c55e"
        />
        <MetricCard
          title="Total Budget"
          value={formatCurrency(totalBudget)}
          icon={DollarSign}
          trend={variancePct}
          trendSuffix="% under"
          subtitle={`${formatCurrency(totalSpent)} spent`}
          sparklineData={budgetSummaries.map((b) => b.totalSpent)}
          sparklineColor="#3b82f6"
        />
        <MetricCard
          title="Open Risks"
          value={String(openRisks)}
          icon={ShieldAlert}
          subtitle={`${criticalRisks.length} critical`}
          sparklineData={[12, 14, 13, 15, 16, 15, 17]}
          sparklineColor="#ef4444"
        />
        <MetricCard
          title="Avg Supplier Score"
          value={`${avgSupplierScore}/100`}
          icon={Truck}
          trend={2.3}
          subtitle="vs last quarter"
          sparklineData={[80, 82, 81, 83, 84, 85]}
          sparklineColor="#f59e0b"
        />
      </div>

      {/* Project RAG Cards */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-text-secondary">Project Health</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {projects.map((project) => (
            <ProjectSummaryCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Monthly Spend by Project</h3>
          <BudgetOverviewChart data={monthlySpend} />
        </div>
        <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
          <h3 className="mb-4 text-sm font-semibold text-text-secondary">Risk Distribution</h3>
          <RiskHeatSummary risks={risks} />
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Recent Alerts</h3>
        <AlertsFeed alerts={alerts} />
      </div>
    </div>
  )
}
