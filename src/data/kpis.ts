import type { KPIDataPoint } from './types'

const months = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12']

export const kpiData: KPIDataPoint[] = [
  // Battery Supply Chain - steadily improving
  ...months.map((month, i) => ({
    month, projectId: 'battery-supply-chain',
    leadTimeDays: Math.round(32 - i * 0.8 + Math.sin(i) * 2),
    inventoryTurnover: +(6.2 + i * 0.15 + Math.cos(i) * 0.3).toFixed(1),
    costSavingsPercent: +(2.1 + i * 0.4 + Math.sin(i * 0.5) * 0.5).toFixed(1),
    defectRatePPM: Math.round(850 - i * 35 + Math.sin(i) * 40),
    orderFillRate: +(94.5 + i * 0.3 + Math.cos(i) * 0.5).toFixed(1),
    supplierOTIF: +(91.0 + i * 0.25 + Math.sin(i * 0.7) * 0.8).toFixed(1),
  })),

  // Drivetrain - moderate improvement with volatility
  ...months.map((month, i) => ({
    month, projectId: 'drivetrain-components',
    leadTimeDays: Math.round(38 - i * 0.5 + Math.sin(i * 1.2) * 3),
    inventoryTurnover: +(5.0 + i * 0.1 + Math.cos(i * 0.8) * 0.4).toFixed(1),
    costSavingsPercent: +(1.5 + i * 0.3 + Math.sin(i * 0.6) * 0.8).toFixed(1),
    defectRatePPM: Math.round(680 - i * 20 + Math.cos(i) * 50),
    orderFillRate: +(92.0 + i * 0.35 + Math.sin(i) * 0.8).toFixed(1),
    supplierOTIF: +(89.0 + i * 0.3 + Math.cos(i * 0.5) * 1.0).toFixed(1),
  })),

  // Body Panels - strong performer
  ...months.map((month, i) => ({
    month, projectId: 'body-panels',
    leadTimeDays: Math.round(22 - i * 0.3 + Math.sin(i * 0.9) * 1.5),
    inventoryTurnover: +(7.5 + i * 0.12 + Math.cos(i) * 0.2).toFixed(1),
    costSavingsPercent: +(3.5 + i * 0.35 + Math.sin(i * 0.4) * 0.4).toFixed(1),
    defectRatePPM: Math.round(420 - i * 15 + Math.sin(i * 0.7) * 25),
    orderFillRate: +(96.5 + i * 0.15 + Math.cos(i) * 0.3).toFixed(1),
    supplierOTIF: +(93.5 + i * 0.2 + Math.sin(i * 0.6) * 0.5).toFixed(1),
  })),

  // Electronics - struggling, slow improvement
  ...months.map((month, i) => ({
    month, projectId: 'electronics-chips',
    leadTimeDays: Math.round(55 - i * 0.3 + Math.sin(i * 1.5) * 5),
    inventoryTurnover: +(3.2 + i * 0.05 + Math.cos(i * 0.9) * 0.3).toFixed(1),
    costSavingsPercent: +(-1.2 + i * 0.2 + Math.sin(i * 0.3) * 0.6).toFixed(1),
    defectRatePPM: Math.round(1200 - i * 25 + Math.cos(i) * 60),
    orderFillRate: +(85.0 + i * 0.4 + Math.sin(i) * 1.2).toFixed(1),
    supplierOTIF: +(82.0 + i * 0.35 + Math.cos(i * 0.4) * 1.5).toFixed(1),
  })),

  // Charging Infrastructure - steady
  ...months.map((month, i) => ({
    month, projectId: 'charging-infrastructure',
    leadTimeDays: Math.round(28 - i * 0.4 + Math.sin(i * 0.8) * 2),
    inventoryTurnover: +(4.8 + i * 0.08 + Math.cos(i) * 0.2).toFixed(1),
    costSavingsPercent: +(1.8 + i * 0.25 + Math.sin(i * 0.5) * 0.4).toFixed(1),
    defectRatePPM: Math.round(580 - i * 18 + Math.sin(i * 0.6) * 30),
    orderFillRate: +(93.0 + i * 0.2 + Math.cos(i) * 0.6).toFixed(1),
    supplierOTIF: +(90.0 + i * 0.22 + Math.sin(i * 0.8) * 0.7).toFixed(1),
  })),
]

export function getKPIsByProject(projectId: string): KPIDataPoint[] {
  return kpiData.filter((k) => k.projectId === projectId)
}

export function getLatestKPIs(projectId: string): KPIDataPoint | undefined {
  const data = getKPIsByProject(projectId)
  return data[data.length - 1]
}

export function getAverageKPI(field: keyof Omit<KPIDataPoint, 'month' | 'projectId'>): number {
  const latestMonth = '2025-12'
  const latestData = kpiData.filter((k) => k.month === latestMonth)
  if (latestData.length === 0) return 0
  return latestData.reduce((sum, k) => sum + (k[field] as number), 0) / latestData.length
}
