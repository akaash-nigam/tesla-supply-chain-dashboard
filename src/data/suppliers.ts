import type { Supplier } from './types'

const months = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12']

function generateMonthly(baseOTD: number, baseDefect: number, baseVolume: number, volatility = 0.03) {
  return months.map((month, i) => ({
    month,
    onTimeDelivery: Math.min(100, Math.max(70, baseOTD + (Math.sin(i * 0.8) * volatility * 100) + (i * 0.2))),
    defectRate: Math.max(0.1, baseDefect + (Math.cos(i * 0.6) * volatility * 2) - (i * 0.02)),
    orderVolume: Math.round(baseVolume * (0.9 + Math.random() * 0.2 + i * 0.02)),
  }))
}

export const suppliers: Supplier[] = [
  {
    id: 'sup-001', name: 'Panasonic Energy', projectIds: ['battery-supply-chain'], category: 'Battery Cells',
    country: 'Japan', overallScore: 91, onTimeDelivery: 92.4, qualityScore: 96, costCompetitiveness: 82,
    responsiveness: 88, defectRate: 0.8, contractStatus: 'active',
    monthlyData: generateMonthly(91, 0.9, 45000),
  },
  {
    id: 'sup-002', name: 'CATL', projectIds: ['battery-supply-chain'], category: 'Battery Cells',
    country: 'China', overallScore: 85, onTimeDelivery: 87.1, qualityScore: 93, costCompetitiveness: 92,
    responsiveness: 78, defectRate: 1.4, contractStatus: 'active',
    monthlyData: generateMonthly(86, 1.5, 38000, 0.04),
  },
  {
    id: 'sup-003', name: 'Nidec Corporation', projectIds: ['drivetrain-components'], category: 'Electric Motors',
    country: 'Japan', overallScore: 89, onTimeDelivery: 94.2, qualityScore: 95, costCompetitiveness: 80,
    responsiveness: 85, defectRate: 0.6, contractStatus: 'active',
    monthlyData: generateMonthly(93, 0.7, 12000),
  },
  {
    id: 'sup-004', name: 'ZF Friedrichshafen', projectIds: ['drivetrain-components'], category: 'Gearboxes',
    country: 'Germany', overallScore: 86, onTimeDelivery: 90.5, qualityScore: 94, costCompetitiveness: 76,
    responsiveness: 82, defectRate: 0.9, contractStatus: 'active',
    monthlyData: generateMonthly(89, 1.0, 8000),
  },
  {
    id: 'sup-005', name: 'Novelis Inc', projectIds: ['body-panels'], category: 'Aluminum',
    country: 'USA', overallScore: 87, onTimeDelivery: 89.3, qualityScore: 93, costCompetitiveness: 85,
    responsiveness: 84, defectRate: 1.1, contractStatus: 'active',
    monthlyData: generateMonthly(88, 1.2, 25000),
  },
  {
    id: 'sup-006', name: 'TSMC', projectIds: ['electronics-chips'], category: 'Semiconductors',
    country: 'Taiwan', overallScore: 78, onTimeDelivery: 78.2, qualityScore: 99, costCompetitiveness: 70,
    responsiveness: 65, defectRate: 0.1, contractStatus: 'under-review',
    monthlyData: generateMonthly(77, 0.12, 5000, 0.05),
  },
  {
    id: 'sup-007', name: 'Infineon Technologies', projectIds: ['electronics-chips', 'drivetrain-components'], category: 'Power Electronics',
    country: 'Germany', overallScore: 83, onTimeDelivery: 85.1, qualityScore: 97, costCompetitiveness: 78,
    responsiveness: 76, defectRate: 0.4, contractStatus: 'active',
    monthlyData: generateMonthly(84, 0.45, 15000, 0.04),
  },
  {
    id: 'sup-008', name: 'ABB E-mobility', projectIds: ['charging-infrastructure'], category: 'Charger Hardware',
    country: 'Switzerland', overallScore: 88, onTimeDelivery: 91.0, qualityScore: 94, costCompetitiveness: 79,
    responsiveness: 86, defectRate: 0.7, contractStatus: 'active',
    monthlyData: generateMonthly(90, 0.8, 3000),
  },
  {
    id: 'sup-009', name: 'Flex Ltd', projectIds: ['electronics-chips'], category: 'PCB Assembly',
    country: 'Singapore', overallScore: 79, onTimeDelivery: 88.0, qualityScore: 85, costCompetitiveness: 88,
    responsiveness: 72, defectRate: 2.3, contractStatus: 'under-review',
    monthlyData: generateMonthly(87, 2.4, 20000, 0.04),
  },
  {
    id: 'sup-010', name: 'Albemarle Corporation', projectIds: ['battery-supply-chain'], category: 'Lithium',
    country: 'USA', overallScore: 84, onTimeDelivery: 86.5, qualityScore: 92, costCompetitiveness: 81,
    responsiveness: 80, defectRate: 0.5, contractStatus: 'active',
    monthlyData: generateMonthly(85, 0.6, 10000),
  },
  {
    id: 'sup-011', name: 'BorgWarner', projectIds: ['drivetrain-components'], category: 'Inverters',
    country: 'USA', overallScore: 82, onTimeDelivery: 87.8, qualityScore: 91, costCompetitiveness: 83,
    responsiveness: 79, defectRate: 1.2, contractStatus: 'expiring',
    monthlyData: generateMonthly(87, 1.3, 7000),
  },
  {
    id: 'sup-012', name: 'Delta Electronics', projectIds: ['charging-infrastructure'], category: 'Power Modules',
    country: 'Taiwan', overallScore: 85, onTimeDelivery: 89.5, qualityScore: 93, costCompetitiveness: 87,
    responsiveness: 81, defectRate: 0.9, contractStatus: 'active',
    monthlyData: generateMonthly(88, 1.0, 6000),
  },
]

export function getSuppliersByProject(projectId: string): Supplier[] {
  return suppliers.filter((s) => s.projectIds.includes(projectId))
}

export function getSupplierById(id: string): Supplier | undefined {
  return suppliers.find((s) => s.id === id)
}
