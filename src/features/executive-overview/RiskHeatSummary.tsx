import type { Risk } from '@/data/types'
import { cn } from '@/lib/utils'

function getCellColor(severity: number, likelihood: number): string {
  const score = severity * likelihood
  if (score >= 15) return 'bg-status-red/30 border-status-red/20'
  if (score >= 10) return 'bg-status-amber/25 border-status-amber/20'
  if (score >= 5) return 'bg-status-amber/10 border-status-amber/10'
  return 'bg-status-green/10 border-status-green/10'
}

export default function RiskHeatSummary({ risks }: { risks: Risk[] }) {
  const openRisks = risks.filter((r) => r.status !== 'resolved')

  // Build 5x5 grid counts
  const grid: number[][] = Array.from({ length: 5 }, () => Array(5).fill(0))
  for (const risk of openRisks) {
    grid[5 - risk.severity][risk.likelihood - 1]++
  }

  const severityLabels = ['Critical', 'High', 'Medium', 'Low', 'Minimal']
  const likelihoodLabels = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Very Likely']

  return (
    <div className="flex h-72 flex-col" role="img" aria-label="Risk heat map showing severity versus likelihood distribution">
      <div className="flex flex-1 gap-1">
        {/* Y-axis labels */}
        <div className="flex flex-col justify-between pr-2 pt-0 pb-6">
          {severityLabels.map((label) => (
            <span key={label} className="text-[9px] text-text-muted leading-none">{label}</span>
          ))}
        </div>

        {/* Grid */}
        <div className="flex flex-1 flex-col gap-1">
          {grid.map((row, si) => (
            <div key={si} className="flex flex-1 gap-1">
              {row.map((count, li) => (
                <div
                  key={`${si}-${li}`}
                  className={cn(
                    'flex flex-1 items-center justify-center rounded-md border text-xs font-semibold transition-colors',
                    getCellColor(5 - si, li + 1),
                    count > 0 ? 'text-text-primary' : 'text-transparent'
                  )}
                >
                  {count > 0 ? count : ''}
                </div>
              ))}
            </div>
          ))}

          {/* X-axis labels */}
          <div className="flex justify-between px-1 pt-1">
            {likelihoodLabels.map((label) => (
              <span key={label} className="text-[9px] text-text-muted">{label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-text-muted">
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-status-green/30" />Low</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-status-amber/25" />Medium</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-status-amber/50" />High</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-status-red/40" />Critical</span>
      </div>
    </div>
  )
}
