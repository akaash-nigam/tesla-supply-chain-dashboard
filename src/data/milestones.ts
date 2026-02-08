import type { Milestone } from './types'

export const milestones: Milestone[] = [
  // Battery Supply Chain
  { id: 'bat-1', projectId: 'battery-supply-chain', name: 'Panasonic 4680 cell qualification', startDate: '2025-01-15', endDate: '2025-04-30', status: 'completed', progress: 100, phase: 'Sourcing' },
  { id: 'bat-2', projectId: 'battery-supply-chain', name: 'CATL contract negotiation & signing', startDate: '2025-02-01', endDate: '2025-05-15', status: 'completed', progress: 100, phase: 'Sourcing' },
  { id: 'bat-3', projectId: 'battery-supply-chain', name: 'Gigafactory Nevada Line 8 ramp', startDate: '2025-04-01', endDate: '2025-09-30', status: 'completed', progress: 100, phase: 'Manufacturing' },
  { id: 'bat-4', projectId: 'battery-supply-chain', name: 'Cathode material supply diversification', startDate: '2025-06-01', endDate: '2025-12-31', status: 'in-progress', progress: 68, phase: 'Sourcing' },
  { id: 'bat-5', projectId: 'battery-supply-chain', name: 'Battery module assembly QA validation', startDate: '2025-09-01', endDate: '2026-01-31', status: 'in-progress', progress: 45, phase: 'QA' },
  { id: 'bat-6', projectId: 'battery-supply-chain', name: 'Full production ramp (10K cells/day)', startDate: '2026-01-01', endDate: '2026-06-30', status: 'upcoming', progress: 0, phase: 'Manufacturing' },

  // Drivetrain Components
  { id: 'drv-1', projectId: 'drivetrain-components', name: 'Nidec motor evaluation & selection', startDate: '2025-03-01', endDate: '2025-06-15', status: 'completed', progress: 100, phase: 'Sourcing' },
  { id: 'drv-2', projectId: 'drivetrain-components', name: 'In-house motor prototype testing', startDate: '2025-05-01', endDate: '2025-10-31', status: 'completed', progress: 100, phase: 'R&D' },
  { id: 'drv-3', projectId: 'drivetrain-components', name: 'Gearbox supplier audit (ZF & BorgWarner)', startDate: '2025-07-01', endDate: '2025-11-30', status: 'in-progress', progress: 72, phase: 'QA' },
  { id: 'drv-4', projectId: 'drivetrain-components', name: 'Inverter SiC chip procurement', startDate: '2025-09-01', endDate: '2026-02-28', status: 'at-risk', progress: 35, phase: 'Sourcing' },
  { id: 'drv-5', projectId: 'drivetrain-components', name: 'Drivetrain integration testing', startDate: '2026-01-01', endDate: '2026-05-31', status: 'upcoming', progress: 0, phase: 'QA' },
  { id: 'drv-6', projectId: 'drivetrain-components', name: 'Mass production line setup', startDate: '2026-04-01', endDate: '2026-08-15', status: 'upcoming', progress: 0, phase: 'Manufacturing' },

  // Body Panels
  { id: 'bod-1', projectId: 'body-panels', name: 'Giga Press die design finalization', startDate: '2024-11-01', endDate: '2025-03-31', status: 'completed', progress: 100, phase: 'R&D' },
  { id: 'bod-2', projectId: 'body-panels', name: 'Novelis aluminum supply agreement', startDate: '2025-01-15', endDate: '2025-04-30', status: 'completed', progress: 100, phase: 'Sourcing' },
  { id: 'bod-3', projectId: 'body-panels', name: 'Stamping line commissioning (Austin)', startDate: '2025-03-01', endDate: '2025-08-31', status: 'completed', progress: 100, phase: 'Manufacturing' },
  { id: 'bod-4', projectId: 'body-panels', name: 'Quality certification (crash testing)', startDate: '2025-07-01', endDate: '2025-12-31', status: 'completed', progress: 100, phase: 'QA' },
  { id: 'bod-5', projectId: 'body-panels', name: 'Rear underbody single-piece casting ramp', startDate: '2025-10-01', endDate: '2026-02-28', status: 'in-progress', progress: 60, phase: 'Manufacturing' },
  { id: 'bod-6', projectId: 'body-panels', name: 'Full model line panel supply readiness', startDate: '2025-12-01', endDate: '2026-03-31', status: 'in-progress', progress: 30, phase: 'Logistics' },

  // Electronics & Chips
  { id: 'elc-1', projectId: 'electronics-chips', name: 'TSMC HW5 chip design tape-out', startDate: '2025-02-01', endDate: '2025-06-30', status: 'completed', progress: 100, phase: 'R&D' },
  { id: 'elc-2', projectId: 'electronics-chips', name: 'Semiconductor allocation agreement (TSMC)', startDate: '2025-04-01', endDate: '2025-09-30', status: 'delayed', progress: 55, phase: 'Sourcing' },
  { id: 'elc-3', projectId: 'electronics-chips', name: 'Infineon power electronics procurement', startDate: '2025-06-01', endDate: '2025-12-31', status: 'at-risk', progress: 40, phase: 'Sourcing' },
  { id: 'elc-4', projectId: 'electronics-chips', name: 'PCB assembly line validation', startDate: '2025-10-01', endDate: '2026-03-31', status: 'upcoming', progress: 0, phase: 'Manufacturing' },
  { id: 'elc-5', projectId: 'electronics-chips', name: 'Sensor suite integration testing', startDate: '2026-01-01', endDate: '2026-06-30', status: 'upcoming', progress: 0, phase: 'QA' },
  { id: 'elc-6', projectId: 'electronics-chips', name: 'Full electronics BOM readiness', startDate: '2026-04-01', endDate: '2026-09-30', status: 'upcoming', progress: 0, phase: 'Logistics' },

  // Charging Infrastructure
  { id: 'chg-1', projectId: 'charging-infrastructure', name: 'Supercharger V4 cabinet design approval', startDate: '2025-01-01', endDate: '2025-04-15', status: 'completed', progress: 100, phase: 'R&D' },
  { id: 'chg-2', projectId: 'charging-infrastructure', name: 'ABB charger hardware procurement', startDate: '2025-03-01', endDate: '2025-08-31', status: 'completed', progress: 100, phase: 'Sourcing' },
  { id: 'chg-3', projectId: 'charging-infrastructure', name: 'Northeast corridor site permitting (50 sites)', startDate: '2025-05-01', endDate: '2025-12-31', status: 'at-risk', progress: 52, phase: 'Logistics' },
  { id: 'chg-4', projectId: 'charging-infrastructure', name: 'NACS adapter manufacturing ramp', startDate: '2025-07-01', endDate: '2026-01-31', status: 'in-progress', progress: 70, phase: 'Manufacturing' },
  { id: 'chg-5', projectId: 'charging-infrastructure', name: 'European expansion (200 sites)', startDate: '2025-10-01', endDate: '2026-08-31', status: 'in-progress', progress: 25, phase: 'Logistics' },
  { id: 'chg-6', projectId: 'charging-infrastructure', name: 'Full V4 network operational (500 sites)', startDate: '2026-06-01', endDate: '2026-12-31', status: 'upcoming', progress: 0, phase: 'Deployment' },
]

export function getMilestonesByProject(projectId: string): Milestone[] {
  return milestones.filter((m) => m.projectId === projectId)
}
