import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import ExecutiveOverview from '@/features/executive-overview/ExecutiveOverview'
import ProjectStatus from '@/features/project-status/ProjectStatus'
import BudgetTracking from '@/features/budget-tracking/BudgetTracking'
import RiskAssessment from '@/features/risk-assessment/RiskAssessment'
import SupplierPerformance from '@/features/supplier-performance/SupplierPerformance'
import KPIDashboard from '@/features/kpis/KPIDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<ExecutiveOverview />} />
          <Route path="/projects" element={<ProjectStatus />} />
          <Route path="/budget" element={<BudgetTracking />} />
          <Route path="/risks" element={<RiskAssessment />} />
          <Route path="/suppliers" element={<SupplierPerformance />} />
          <Route path="/kpis" element={<KPIDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
