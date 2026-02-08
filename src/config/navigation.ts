import { LayoutDashboard, FolderKanban, DollarSign, ShieldAlert, Truck, BarChart3 } from 'lucide-react'

export const navigation = [
  { name: 'Executive Overview', path: '/', icon: LayoutDashboard },
  { name: 'Project Status', path: '/projects', icon: FolderKanban },
  { name: 'Budget Tracking', path: '/budget', icon: DollarSign },
  { name: 'Risk Assessment', path: '/risks', icon: ShieldAlert },
  { name: 'Supplier Performance', path: '/suppliers', icon: Truck },
  { name: 'KPI Dashboard', path: '/kpis', icon: BarChart3 },
] as const
