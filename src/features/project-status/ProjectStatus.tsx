import { useState, useMemo, useCallback } from 'react'
import { projects, getProjectColor } from '@/data/projects'
import { milestones, getMilestonesByProject } from '@/data/milestones'
import type { MilestoneStatus } from '@/data/types'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/formatters'
import { CheckCircle2, Clock, AlertTriangle, Circle, XCircle } from 'lucide-react'
import ScrollableTable from '@/components/shared/ScrollableTable'
import { useIsMobile } from '@/hooks/useIsMobile'

const statusConfig: Record<MilestoneStatus, { icon: typeof CheckCircle2; color: string; label: string }> = {
  completed: { icon: CheckCircle2, color: 'text-status-green', label: 'Completed' },
  'in-progress': { icon: Clock, color: 'text-status-blue', label: 'In Progress' },
  'at-risk': { icon: AlertTriangle, color: 'text-status-amber', label: 'At Risk' },
  delayed: { icon: XCircle, color: 'text-status-red', label: 'Delayed' },
  upcoming: { icon: Circle, color: 'text-text-muted', label: 'Upcoming' },
}

export default function ProjectStatus() {
  const isMobile = useIsMobile()
  const [selectedProject, setSelectedProject] = useState<string>('all')

  const handleSelectProject = useCallback((id: string) => {
    setSelectedProject(id)
  }, [])

  const filteredMilestones = useMemo(
    () => (selectedProject === 'all' ? milestones : getMilestonesByProject(selectedProject)),
    [selectedProject]
  )

  // Timeline bounds
  const { timelineStart, timelineRange, todayPosition } = useMemo(() => {
    const allDates = filteredMilestones.flatMap((m) => [new Date(m.startDate).getTime(), new Date(m.endDate).getTime()])
    const timelineStart = Math.min(...allDates)
    const timelineEnd = Math.max(...allDates)
    const timelineRange = timelineEnd - timelineStart
    const today = new Date('2026-01-15').getTime()
    const todayPosition = ((today - timelineStart) / timelineRange) * 100
    return { timelineStart, timelineRange, todayPosition }
  }, [filteredMilestones])

  // Group milestones by project
  const grouped = useMemo(
    () =>
      selectedProject === 'all'
        ? projects.map((p) => ({ project: p, milestones: getMilestonesByProject(p.id) }))
        : [{ project: projects.find((p) => p.id === selectedProject)!, milestones: filteredMilestones }],
    [selectedProject, filteredMilestones]
  )

  // Phase progress for single project view
  const phaseProgress = useMemo(() => {
    if (selectedProject === 'all') return []
    const phases = [...new Set(filteredMilestones.map((m) => m.phase))]
    return phases.map((phase) => {
      const phaseMilestones = filteredMilestones.filter((m) => m.phase === phase)
      const avgProgress = Math.round(phaseMilestones.reduce((s, m) => s + m.progress, 0) / phaseMilestones.length)
      return { phase, avgProgress }
    })
  }, [selectedProject, filteredMilestones])

  return (
    <div className="space-y-6">
      {/* Project tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => handleSelectProject('all')}
          className={cn(
            'shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
            selectedProject === 'all' ? 'bg-white/10 text-text-primary' : 'text-text-muted hover:bg-background-hover hover:text-text-secondary'
          )}
        >
          All Projects
        </button>
        {projects.map((p) => (
          <button
            key={p.id}
            onClick={() => handleSelectProject(p.id)}
            className={cn(
              'shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              selectedProject === p.id ? 'bg-white/10 text-text-primary' : 'text-text-muted hover:bg-background-hover hover:text-text-secondary'
            )}
          >
            {p.shortName}
          </button>
        ))}
      </div>

      {/* Phase Progress Summary */}
      {selectedProject !== 'all' && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {phaseProgress.map(({ phase, avgProgress }) => (
            <div key={phase} className="rounded-xl border border-white/5 bg-background-secondary/80 p-4 backdrop-blur-sm">
              <p className="text-xs text-text-muted">{phase}</p>
              <p className="tabular-nums mt-1 text-lg font-semibold text-text-primary">{avgProgress}%</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full bg-status-blue transition-all" style={{ width: `${avgProgress}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Gantt Timeline (desktop) / Card view (mobile) */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Timeline</h3>

        {isMobile ? (
          /* Mobile: Card-based milestone view */
          <div className="space-y-3">
            {grouped.map(({ project, milestones: ms }) => (
              <div key={project.id}>
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: getProjectColor(project.id) }} />
                  <span className="text-xs font-semibold text-text-primary">{project.shortName}</span>
                </div>
                <div className="space-y-2">
                  {ms.map((milestone) => {
                    const config = statusConfig[milestone.status]
                    const StatusIcon = config.icon
                    return (
                      <div key={milestone.id} className="rounded-lg border border-white/5 bg-background-tertiary/50 p-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] font-medium leading-tight text-text-primary">{milestone.name}</p>
                          <span className={cn('inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium', config.color)}>
                            <StatusIcon className="h-3 w-3" />
                            {config.label}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-3 text-[10px] text-text-muted">
                          <span className="tabular-nums">{formatDate(milestone.startDate)} - {formatDate(milestone.endDate)}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{ width: `${milestone.progress}%`, backgroundColor: getProjectColor(project.id) }}
                            />
                          </div>
                          <span className="tabular-nums text-[10px] font-medium text-text-secondary">{milestone.progress}%</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop: Gantt chart */
          <div className="relative overflow-x-auto" role="img" aria-label="Project timeline Gantt chart">
            <div className="min-w-[800px]">
              {/* Today marker */}
              {todayPosition > 0 && todayPosition < 100 && (
                <div
                  className="absolute top-0 bottom-0 z-10 w-px border-l border-dashed border-accent/50"
                  style={{ left: `calc(200px + ${todayPosition}% * (100% - 200px) / 100)` }}
                >
                  <span className="absolute -top-0 left-1 text-[9px] font-medium text-accent">Today</span>
                </div>
              )}

              {grouped.map(({ project, milestones: ms }) => (
                <div key={project.id} className="mb-4">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: getProjectColor(project.id) }} />
                    <span className="text-xs font-semibold text-text-primary">{project.shortName}</span>
                  </div>
                  {ms.map((milestone) => {
                    const start = ((new Date(milestone.startDate).getTime() - timelineStart) / timelineRange) * 100
                    const width = ((new Date(milestone.endDate).getTime() - new Date(milestone.startDate).getTime()) / timelineRange) * 100
                    const config = statusConfig[milestone.status]

                    return (
                      <div key={milestone.id} className="mb-1 flex items-center gap-2">
                        <div className="w-[200px] shrink-0 truncate pr-2 text-right text-[11px] text-text-secondary">
                          {milestone.name}
                        </div>
                        <div className="relative h-6 flex-1">
                          <div
                            className="absolute h-full rounded-md transition-all"
                            style={{
                              left: `${start}%`,
                              width: `${Math.max(width, 1)}%`,
                              backgroundColor: getProjectColor(project.id),
                              opacity: milestone.status === 'upcoming' ? 0.2 : milestone.status === 'completed' ? 0.6 : 0.4,
                            }}
                          >
                            {milestone.progress > 0 && milestone.status !== 'completed' && (
                              <div
                                className="h-full rounded-md"
                                style={{
                                  width: `${milestone.progress}%`,
                                  backgroundColor: getProjectColor(project.id),
                                  opacity: 0.8,
                                }}
                              />
                            )}
                          </div>
                        </div>
                        <div className="w-16 shrink-0">
                          <span className={cn('text-[10px] font-medium', config.color)}>
                            {milestone.progress}%
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Milestone Table */}
      <div className="rounded-xl border border-white/5 bg-background-secondary/80 p-5 backdrop-blur-sm">
        <h3 className="mb-4 text-sm font-semibold text-text-secondary">Milestone Details</h3>
        <ScrollableTable>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="pb-3 font-medium text-text-muted">Milestone</th>
                <th className="pb-3 font-medium text-text-muted">Project</th>
                <th className="pb-3 font-medium text-text-muted">Phase</th>
                <th className="pb-3 font-medium text-text-muted">Start</th>
                <th className="pb-3 font-medium text-text-muted">End</th>
                <th className="pb-3 font-medium text-text-muted">Status</th>
                <th className="pb-3 font-medium text-text-muted">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredMilestones.map((m) => {
                const config = statusConfig[m.status]
                const project = projects.find((p) => p.id === m.projectId)
                return (
                  <tr key={m.id} className="transition-colors hover:bg-background-hover">
                    <td className="py-2.5 text-text-primary">{m.name}</td>
                    <td className="py-2.5 text-text-secondary">{project?.shortName}</td>
                    <td className="py-2.5 text-text-secondary">{m.phase}</td>
                    <td className="tabular-nums py-2.5 text-text-secondary">{formatDate(m.startDate)}</td>
                    <td className="tabular-nums py-2.5 text-text-secondary">{formatDate(m.endDate)}</td>
                    <td className="py-2.5">
                      <span className={cn('inline-flex items-center gap-1', config.color)}>
                        <config.icon className="h-3 w-3" /> {config.label}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/5">
                          <div className="h-full rounded-full bg-status-blue" style={{ width: `${m.progress}%` }} />
                        </div>
                        <span className="tabular-nums text-text-secondary">{m.progress}%</span>
                      </div>
                    </td>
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
