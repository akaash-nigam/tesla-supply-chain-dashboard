import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'battery-supply-chain',
    name: 'Battery Supply Chain',
    shortName: 'Battery',
    description: 'Gigafactory cell production sourcing & 4680 cell ramp. Managing Panasonic and CATL partnerships for next-gen battery supply.',
    owner: 'Sarah Chen',
    ragStatus: 'green',
    overallProgress: 72,
    startDate: '2025-01-15',
    targetEndDate: '2026-06-30',
    tags: ['Gigafactory', 'Cell Production', '4680'],
  },
  {
    id: 'drivetrain-components',
    name: 'Drivetrain Components',
    shortName: 'Drivetrain',
    description: 'Motors, gearboxes, and inverter sourcing for Model Y refresh and Cybertruck ramp. Nidec & in-house motor transition.',
    owner: 'Marcus Rodriguez',
    ragStatus: 'amber',
    overallProgress: 58,
    startDate: '2025-03-01',
    targetEndDate: '2026-08-15',
    tags: ['Motors', 'Gearboxes', 'Inverters'],
  },
  {
    id: 'body-panels',
    name: 'Body Panels',
    shortName: 'Body',
    description: 'Stamped body panel sourcing, Giga Press die-cast components, and aluminum/steel supply chain for all vehicle lines.',
    owner: 'Yuki Tanaka',
    ragStatus: 'green',
    overallProgress: 81,
    startDate: '2024-11-01',
    targetEndDate: '2026-03-31',
    tags: ['Stamping', 'Giga Press', 'Aluminum'],
  },
  {
    id: 'electronics-chips',
    name: 'Electronics & Chips',
    shortName: 'Electronics',
    description: 'Semiconductor procurement, HW5 Autopilot chip supply, PCB sourcing, and sensor integration across vehicle platforms.',
    owner: 'David Okafor',
    ragStatus: 'red',
    overallProgress: 34,
    startDate: '2025-02-01',
    targetEndDate: '2026-09-30',
    tags: ['Semiconductors', 'Autopilot HW5', 'Sensors'],
  },
  {
    id: 'charging-infrastructure',
    name: 'Charging Infrastructure',
    shortName: 'Charging',
    description: 'Supercharger V4 network expansion, NACS adapter rollout, and third-party charging partnerships across North America & Europe.',
    owner: 'Emily Larsson',
    ragStatus: 'amber',
    overallProgress: 65,
    startDate: '2025-01-01',
    targetEndDate: '2026-12-31',
    tags: ['Supercharger V4', 'NACS', 'Network'],
  },
]

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export function getProjectColor(id: string): string {
  const colors: Record<string, string> = {
    'battery-supply-chain': '#3b82f6',
    'drivetrain-components': '#22c55e',
    'body-panels': '#f59e0b',
    'electronics-chips': '#8b5cf6',
    'charging-infrastructure': '#ec4899',
  }
  return colors[id] ?? '#6b7280'
}
