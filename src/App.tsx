import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'

const ExecutiveOverview = lazy(() => import('@/features/executive-overview/ExecutiveOverview'))
const ProjectStatus = lazy(() => import('@/features/project-status/ProjectStatus'))
const BudgetTracking = lazy(() => import('@/features/budget-tracking/BudgetTracking'))
const RiskAssessment = lazy(() => import('@/features/risk-assessment/RiskAssessment'))
const SupplierPerformance = lazy(() => import('@/features/supplier-performance/SupplierPerformance'))
const KPIDashboard = lazy(() => import('@/features/kpis/KPIDashboard'))

function PageLoader() {
  return (
    <div className="flex h-64 items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Suspense fallback={<PageLoader />}><ExecutiveOverview /></Suspense>} />
          <Route path="/projects" element={<Suspense fallback={<PageLoader />}><ProjectStatus /></Suspense>} />
          <Route path="/budget" element={<Suspense fallback={<PageLoader />}><BudgetTracking /></Suspense>} />
          <Route path="/risks" element={<Suspense fallback={<PageLoader />}><RiskAssessment /></Suspense>} />
          <Route path="/suppliers" element={<Suspense fallback={<PageLoader />}><SupplierPerformance /></Suspense>} />
          <Route path="/kpis" element={<Suspense fallback={<PageLoader />}><KPIDashboard /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
