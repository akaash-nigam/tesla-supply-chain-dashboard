import type { Risk } from './types'

export const risks: Risk[] = [
  // Battery Supply Chain
  {
    id: 'RSK-001', projectId: 'battery-supply-chain', title: 'CATL cell supply concentration risk',
    description: 'Over-reliance on single Chinese supplier for 40% of cell volume. Geopolitical tensions could disrupt supply.',
    category: 'Geopolitical', severity: 4, likelihood: 3, riskScore: 12,
    status: 'mitigating', owner: 'Sarah Chen',
    mitigationPlan: 'Diversifying to Samsung SDI and BYD Blade as secondary sources. Target: reduce CATL dependency to 25% by Q3 2026.',
    dateIdentified: '2025-02-15',
  },
  {
    id: 'RSK-002', projectId: 'battery-supply-chain', title: 'Cobalt price volatility (DRC disruption)',
    description: 'DRC cobalt supply instability due to regulatory changes. Could increase cathode costs by 15-20%.',
    category: 'Supply', severity: 4, likelihood: 2, riskScore: 8,
    status: 'mitigating', owner: 'Sarah Chen',
    mitigationPlan: 'Accelerating LFP (cobalt-free) chemistry adoption. 60% of new cells to be LFP by end of 2026.',
    dateIdentified: '2025-03-10',
  },
  {
    id: 'RSK-003', projectId: 'battery-supply-chain', title: '4680 cell yield rate below target',
    description: 'Current yield at 82%, target is 92%. Impacting production volume and unit economics.',
    category: 'Technical', severity: 3, likelihood: 3, riskScore: 9,
    status: 'open', owner: 'Sarah Chen',
    mitigationPlan: 'Engineering team working on dry electrode process optimization. Weekly yield reviews with Panasonic.',
    dateIdentified: '2025-05-20',
  },

  // Drivetrain Components
  {
    id: 'RSK-004', projectId: 'drivetrain-components', title: 'Nidec motor delivery delays',
    description: 'Nidec facing capacity constraints at Dalian plant. 6-week lead time extension on permanent magnet motors.',
    category: 'Supply', severity: 3, likelihood: 4, riskScore: 12,
    status: 'open', owner: 'Marcus Rodriguez',
    mitigationPlan: 'Negotiating priority allocation. Evaluating backup from LG Magna e-Powertrain.',
    dateIdentified: '2025-07-01',
  },
  {
    id: 'RSK-005', projectId: 'drivetrain-components', title: 'SiC chip shortage for inverters',
    description: 'Global SiC wafer supply tight. STMicroelectronics reduced allocation by 20% for Q1 2026.',
    category: 'Supply', severity: 4, likelihood: 3, riskScore: 12,
    status: 'mitigating', owner: 'Marcus Rodriguez',
    mitigationPlan: 'Signed LOI with Wolfspeed for additional SiC supply. Exploring Si IGBT fallback for standard range vehicles.',
    dateIdentified: '2025-08-15',
  },
  {
    id: 'RSK-006', projectId: 'drivetrain-components', title: 'In-house motor thermal performance issue',
    description: 'Prototype motor overheating during sustained high-load testing. May delay transition from Nidec.',
    category: 'Technical', severity: 3, likelihood: 2, riskScore: 6,
    status: 'mitigating', owner: 'Marcus Rodriguez',
    mitigationPlan: 'Revised cooling channel design in progress. Target fix validation by March 2026.',
    dateIdentified: '2025-09-22',
  },

  // Body Panels
  {
    id: 'RSK-007', projectId: 'body-panels', title: 'Aluminum tariff increase (EU trade policy)',
    description: 'Proposed EU carbon border adjustment could add 8-12% to aluminum import costs from UAE/India suppliers.',
    category: 'Geopolitical', severity: 3, likelihood: 3, riskScore: 9,
    status: 'open', owner: 'Yuki Tanaka',
    mitigationPlan: 'Evaluating Novelis North American recycled aluminum supply to reduce EU dependency.',
    dateIdentified: '2025-04-18',
  },
  {
    id: 'RSK-008', projectId: 'body-panels', title: 'Giga Press die fatigue earlier than expected',
    description: 'Die showing micro-cracks after 85K shots vs expected 120K lifespan. May need replacement 4 months early.',
    category: 'Technical', severity: 2, likelihood: 3, riskScore: 6,
    status: 'accepted', owner: 'Yuki Tanaka',
    mitigationPlan: 'Ordered replacement die. Current die can operate with increased inspection frequency until replacement arrives.',
    dateIdentified: '2025-10-05',
  },

  // Electronics & Chips
  {
    id: 'RSK-009', projectId: 'electronics-chips', title: 'TSMC allocation cut for HW5 chip',
    description: 'TSMC reduced N4P allocation by 15% due to competing demand from Apple and NVIDIA. Critical path item.',
    category: 'Supply', severity: 5, likelihood: 4, riskScore: 20,
    status: 'open', owner: 'David Okafor',
    mitigationPlan: 'Escalated to CEO level. Exploring Samsung Foundry as alternative fab for HW5.1 revision.',
    dateIdentified: '2025-06-12',
  },
  {
    id: 'RSK-010', projectId: 'electronics-chips', title: 'Infineon power chip supply constraint',
    description: 'Infineon IGBT7 modules on 28-week lead time. Affecting inverter and charger production planning.',
    category: 'Supply', severity: 4, likelihood: 4, riskScore: 16,
    status: 'mitigating', owner: 'David Okafor',
    mitigationPlan: 'Placed advanced orders for 18 months of inventory. Qualifying ON Semiconductor as backup.',
    dateIdentified: '2025-07-20',
  },
  {
    id: 'RSK-011', projectId: 'electronics-chips', title: 'China export control on rare earth magnets',
    description: 'Potential export restrictions on NdFeB magnets from China could impact sensor and motor production.',
    category: 'Geopolitical', severity: 4, likelihood: 2, riskScore: 8,
    status: 'open', owner: 'David Okafor',
    mitigationPlan: 'Evaluating Lynas (Australia) rare earth supply. Building 6-month strategic inventory buffer.',
    dateIdentified: '2025-09-01',
  },
  {
    id: 'RSK-012', projectId: 'electronics-chips', title: 'PCB assembly quality issues (Flex Ltd)',
    description: 'Solder joint defect rate at 2.3% vs target 0.5%. Root cause: new lead-free solder paste formulation.',
    category: 'Quality', severity: 3, likelihood: 3, riskScore: 9,
    status: 'mitigating', owner: 'David Okafor',
    mitigationPlan: 'Flex implementing corrective action. Reverting to previous solder paste supplier. Re-audit scheduled.',
    dateIdentified: '2025-10-15',
  },

  // Charging Infrastructure
  {
    id: 'RSK-013', projectId: 'charging-infrastructure', title: 'Supercharger permitting delays (Northeast)',
    description: '18 of 50 Northeast corridor sites facing 4-6 month permitting delays due to local zoning challenges.',
    category: 'Logistics', severity: 3, likelihood: 4, riskScore: 12,
    status: 'open', owner: 'Emily Larsson',
    mitigationPlan: 'Hired regional permitting consultants. Prioritizing sites with existing commercial zoning approval.',
    dateIdentified: '2025-06-30',
  },
  {
    id: 'RSK-014', projectId: 'charging-infrastructure', title: 'ABB charger firmware compatibility issue',
    description: 'V4 charger firmware v2.3 causing intermittent session drops with non-Tesla NACS vehicles.',
    category: 'Technical', severity: 3, likelihood: 3, riskScore: 9,
    status: 'mitigating', owner: 'Emily Larsson',
    mitigationPlan: 'ABB releasing firmware v2.4 patch. Field testing with Ford and GM vehicles scheduled for January.',
    dateIdentified: '2025-11-10',
  },
  {
    id: 'RSK-015', projectId: 'charging-infrastructure', title: 'Grid connection capacity in rural corridors',
    description: 'Several rural Supercharger sites require grid upgrades costing $200-500K each. Utility lead times 8-12 months.',
    category: 'Logistics', severity: 2, likelihood: 3, riskScore: 6,
    status: 'accepted', owner: 'Emily Larsson',
    mitigationPlan: 'Deploying Megapack battery buffers at 12 sites to reduce peak grid demand. Long-term utility upgrade requests filed.',
    dateIdentified: '2025-08-05',
  },

  // Additional cross-project risks
  {
    id: 'RSK-016', projectId: 'battery-supply-chain', title: 'Lithium carbonate price spike',
    description: 'Spot lithium carbonate prices up 25% in Q4. Could impact battery cell costs across all vehicle lines.',
    category: 'Supply', severity: 3, likelihood: 3, riskScore: 9,
    status: 'open', owner: 'Sarah Chen',
    mitigationPlan: 'Activated long-term supply agreements with Albemarle and SQM. Hedging additional 6 months of supply.',
    dateIdentified: '2025-11-01',
  },
  {
    id: 'RSK-017', projectId: 'drivetrain-components', title: 'Rare earth magnet price escalation',
    description: 'Neodymium prices increased 18%. Affects both motor and sensor production costs.',
    category: 'Supply', severity: 3, likelihood: 3, riskScore: 9,
    status: 'open', owner: 'Marcus Rodriguez',
    mitigationPlan: 'Accelerating ferrite magnet motor design for standard range models. Timeline: Q2 2026.',
    dateIdentified: '2025-10-20',
  },
]

export function getRisksByProject(projectId: string): Risk[] {
  return risks.filter((r) => r.projectId === projectId)
}

export function getCriticalRisks(): Risk[] {
  return risks.filter((r) => r.riskScore >= 15 && r.status !== 'resolved')
}

export function getOpenRisksCount(): number {
  return risks.filter((r) => r.status !== 'resolved').length
}
