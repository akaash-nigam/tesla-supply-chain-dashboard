import type { BudgetEntry, BudgetSummary } from './types'

const months = ['2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12']

function generateMonthlyBudget(projectId: string, category: string, monthlyBudget: number, spendMultipliers: number[]): BudgetEntry[] {
  return months.map((month, i) => ({
    projectId,
    category,
    budgetedAmount: monthlyBudget,
    actualSpend: Math.round(monthlyBudget * spendMultipliers[i]),
    month,
  }))
}

export const budgetEntries: BudgetEntry[] = [
  // Battery Supply Chain ($4.2B total / 12 months ≈ $350M/mo across categories)
  ...generateMonthlyBudget('battery-supply-chain', 'Raw Materials', 150_000_000, [0.85, 0.90, 0.95, 1.00, 1.02, 1.05, 1.03, 0.98, 0.97, 1.01, 1.04, 1.06]),
  ...generateMonthlyBudget('battery-supply-chain', 'Manufacturing', 100_000_000, [0.70, 0.80, 0.88, 0.92, 0.95, 1.00, 1.02, 1.01, 0.99, 1.03, 1.05, 1.04]),
  ...generateMonthlyBudget('battery-supply-chain', 'Labor', 60_000_000, [0.95, 0.97, 1.00, 1.00, 1.02, 1.02, 1.03, 1.03, 1.01, 1.01, 1.00, 1.00]),
  ...generateMonthlyBudget('battery-supply-chain', 'Logistics', 40_000_000, [0.88, 0.92, 0.95, 1.00, 1.08, 1.12, 1.05, 0.98, 0.95, 0.97, 1.00, 1.02]),

  // Drivetrain Components ($1.8B / 12 ≈ $150M/mo)
  ...generateMonthlyBudget('drivetrain-components', 'Raw Materials', 55_000_000, [0.80, 0.85, 0.90, 0.95, 1.00, 1.05, 1.10, 1.08, 1.05, 1.02, 1.00, 0.98]),
  ...generateMonthlyBudget('drivetrain-components', 'Manufacturing', 45_000_000, [0.60, 0.70, 0.78, 0.85, 0.90, 0.95, 1.00, 1.05, 1.08, 1.10, 1.12, 1.15]),
  ...generateMonthlyBudget('drivetrain-components', 'R&D', 30_000_000, [1.20, 1.15, 1.10, 1.05, 1.00, 0.95, 0.90, 0.88, 0.85, 0.82, 0.80, 0.78]),
  ...generateMonthlyBudget('drivetrain-components', 'Logistics', 20_000_000, [0.85, 0.90, 0.95, 1.00, 1.05, 1.10, 1.08, 1.05, 1.00, 0.98, 0.95, 0.92]),

  // Body Panels ($2.1B / 12 ≈ $175M/mo)
  ...generateMonthlyBudget('body-panels', 'Raw Materials', 80_000_000, [0.92, 0.95, 0.97, 1.00, 0.98, 0.96, 0.95, 0.97, 1.00, 1.02, 1.01, 0.99]),
  ...generateMonthlyBudget('body-panels', 'Manufacturing', 55_000_000, [0.88, 0.92, 0.95, 0.98, 1.00, 1.00, 1.02, 1.01, 0.99, 0.98, 0.97, 0.96]),
  ...generateMonthlyBudget('body-panels', 'Equipment', 25_000_000, [1.40, 1.20, 1.00, 0.80, 0.60, 0.50, 0.45, 0.40, 0.38, 0.35, 0.30, 0.28]),
  ...generateMonthlyBudget('body-panels', 'Logistics', 15_000_000, [0.90, 0.92, 0.95, 0.98, 1.00, 1.02, 1.05, 1.03, 1.00, 0.98, 0.97, 0.95]),

  // Electronics & Chips ($1.5B / 12 ≈ $125M/mo)
  ...generateMonthlyBudget('electronics-chips', 'Semiconductors', 60_000_000, [0.40, 0.45, 0.50, 0.55, 0.58, 0.60, 0.55, 0.50, 0.48, 0.45, 0.42, 0.40]),
  ...generateMonthlyBudget('electronics-chips', 'PCBs & Sensors', 30_000_000, [0.50, 0.55, 0.60, 0.65, 0.60, 0.58, 0.55, 0.52, 0.50, 0.48, 0.45, 0.42]),
  ...generateMonthlyBudget('electronics-chips', 'R&D', 25_000_000, [1.10, 1.05, 1.00, 0.98, 0.95, 0.92, 0.90, 0.88, 0.85, 0.82, 0.80, 0.78]),
  ...generateMonthlyBudget('electronics-chips', 'Labor', 10_000_000, [0.95, 0.98, 1.00, 1.00, 1.02, 1.02, 1.01, 1.00, 0.98, 0.97, 0.95, 0.95]),

  // Charging Infrastructure ($950M / 12 ≈ $79M/mo)
  ...generateMonthlyBudget('charging-infrastructure', 'Equipment', 35_000_000, [0.70, 0.80, 0.90, 0.95, 1.00, 1.05, 1.10, 1.15, 1.12, 1.08, 1.05, 1.02]),
  ...generateMonthlyBudget('charging-infrastructure', 'Construction', 25_000_000, [0.50, 0.60, 0.70, 0.80, 0.90, 1.00, 1.10, 1.15, 1.20, 1.18, 1.15, 1.10]),
  ...generateMonthlyBudget('charging-infrastructure', 'Permitting & Legal', 10_000_000, [1.20, 1.15, 1.10, 1.05, 1.00, 0.95, 0.90, 0.88, 0.85, 0.82, 0.80, 0.78]),
  ...generateMonthlyBudget('charging-infrastructure', 'Logistics', 9_000_000, [0.80, 0.85, 0.90, 0.95, 1.00, 1.05, 1.08, 1.10, 1.05, 1.00, 0.98, 0.95]),
]

export function getBudgetByProject(projectId: string): BudgetEntry[] {
  return budgetEntries.filter((b) => b.projectId === projectId)
}

export function getBudgetSummary(projectId: string): BudgetSummary {
  const entries = getBudgetByProject(projectId)
  const totalBudget = entries.reduce((sum, e) => sum + e.budgetedAmount, 0)
  const totalSpent = entries.reduce((sum, e) => sum + e.actualSpend, 0)
  const variance = totalBudget - totalSpent
  const recentEntries = entries.filter((e) => e.month >= '2025-10')
  const burnRate = recentEntries.length > 0
    ? recentEntries.reduce((sum, e) => sum + e.actualSpend, 0) / (new Set(recentEntries.map((e) => e.month)).size)
    : 0

  return {
    projectId,
    totalBudget,
    totalSpent,
    burnRate,
    variance,
    variancePercentage: totalBudget > 0 ? (variance / totalBudget) * 100 : 0,
  }
}

export function getAllBudgetSummaries(): BudgetSummary[] {
  const projectIds = [...new Set(budgetEntries.map((b) => b.projectId))]
  return projectIds.map(getBudgetSummary)
}

export function getMonthlySpendByProject(): { month: string; [key: string]: number | string }[] {
  const monthlyData: Record<string, Record<string, number>> = {}

  for (const entry of budgetEntries) {
    if (!monthlyData[entry.month]) monthlyData[entry.month] = {}
    monthlyData[entry.month][entry.projectId] = (monthlyData[entry.month][entry.projectId] || 0) + entry.actualSpend
  }

  return months.map((month) => ({
    month,
    ...monthlyData[month],
  }))
}
