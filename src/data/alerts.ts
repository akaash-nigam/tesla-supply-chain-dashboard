import type { Alert } from './types'

export const alerts: Alert[] = [
  { id: 'alt-01', projectId: 'electronics-chips', message: 'TSMC allocation reduced by 15% for Q1 2026 — escalated to executive team', severity: 'critical', date: '2025-12-15' },
  { id: 'alt-02', projectId: 'battery-supply-chain', message: 'Panasonic 4680 ramp ahead of schedule — Line 8 hitting 95% capacity', severity: 'info', date: '2025-12-12' },
  { id: 'alt-03', projectId: 'charging-infrastructure', message: '5 Northeast corridor sites received permitting approval — construction starting Jan', severity: 'info', date: '2025-12-10' },
  { id: 'alt-04', projectId: 'electronics-chips', message: 'Flex Ltd PCB defect rate spiked to 2.8% — corrective action meeting scheduled', severity: 'critical', date: '2025-12-08' },
  { id: 'alt-05', projectId: 'drivetrain-components', message: 'SiC chip LOI signed with Wolfspeed — secures 30% of 2026 inverter demand', severity: 'info', date: '2025-12-05' },
  { id: 'alt-06', projectId: 'body-panels', message: 'Giga Press die inspection complete — approved for continued operation until Q2 replacement', severity: 'info', date: '2025-12-03' },
  { id: 'alt-07', projectId: 'battery-supply-chain', message: 'Lithium carbonate spot price up 25% — hedging strategy activated', severity: 'warning', date: '2025-12-01' },
  { id: 'alt-08', projectId: 'charging-infrastructure', message: 'ABB firmware v2.4 beta testing positive — full rollout planned for January', severity: 'info', date: '2025-11-28' },
  { id: 'alt-09', projectId: 'drivetrain-components', message: 'Nidec Dalian plant capacity review — potential 4-week delay on Q1 orders', severity: 'warning', date: '2025-11-25' },
  { id: 'alt-10', projectId: 'electronics-chips', message: 'Infineon IGBT7 lead time extended to 28 weeks — advance inventory order placed', severity: 'warning', date: '2025-11-20' },
]
