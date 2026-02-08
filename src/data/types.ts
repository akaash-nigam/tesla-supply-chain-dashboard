export type RAGStatus = 'red' | 'amber' | 'green'
export type MilestoneStatus = 'completed' | 'in-progress' | 'upcoming' | 'at-risk' | 'delayed'

export interface Project {
  id: string
  name: string
  shortName: string
  description: string
  owner: string
  ragStatus: RAGStatus
  overallProgress: number
  startDate: string
  targetEndDate: string
  tags: string[]
}

export interface Milestone {
  id: string
  projectId: string
  name: string
  startDate: string
  endDate: string
  status: MilestoneStatus
  progress: number
  phase: string
}

export interface BudgetEntry {
  projectId: string
  category: string
  budgetedAmount: number
  actualSpend: number
  month: string
}

export interface BudgetSummary {
  projectId: string
  totalBudget: number
  totalSpent: number
  burnRate: number
  variance: number
  variancePercentage: number
}

export interface Risk {
  id: string
  projectId: string
  title: string
  description: string
  category: string
  severity: number
  likelihood: number
  riskScore: number
  status: 'open' | 'mitigating' | 'resolved' | 'accepted'
  owner: string
  mitigationPlan: string
  dateIdentified: string
}

export interface Supplier {
  id: string
  name: string
  projectIds: string[]
  category: string
  country: string
  overallScore: number
  onTimeDelivery: number
  qualityScore: number
  costCompetitiveness: number
  responsiveness: number
  defectRate: number
  contractStatus: 'active' | 'under-review' | 'expiring'
  monthlyData: SupplierMonthlyData[]
}

export interface SupplierMonthlyData {
  month: string
  onTimeDelivery: number
  defectRate: number
  orderVolume: number
}

export interface KPIDataPoint {
  month: string
  projectId: string
  leadTimeDays: number
  inventoryTurnover: number
  costSavingsPercent: number
  defectRatePPM: number
  orderFillRate: number
  supplierOTIF: number
}

export interface Alert {
  id: string
  projectId: string
  message: string
  severity: 'info' | 'warning' | 'critical'
  date: string
}
